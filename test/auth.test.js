const assert = require("node:assert/strict");
const { once } = require("node:events");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { createHash, scryptSync } = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");
const { test } = require("node:test");

const password = "a sample password";
const legacyEmail = "previous@example.com";
const phone = "+14155552671";
const testEnv = {
  PATH: process.env.PATH, NODE_ENV: "test", HOST: "127.0.0.1",
  DEV_AUTH_LINKS: "true", SESSION_SECRET: "fixed integration test secret, never use in production",
  SMTP_USER: "", SMTP_PASS: "", TRUST_PROXY: "",
  GOOGLE_CLIENT_ID: "fixture-client", GOOGLE_CLIENT_SECRET: "fixture-secret",
  TWILIO_ACCOUNT_SID: "fixture-account", TWILIO_AUTH_TOKEN: "fixture-token",
  TWILIO_VERIFY_SERVICE_SID: "fixture-service",
};

test("account sign-in and persistence", async (t) => {
  const directory = mkdtempSync(path.join(tmpdir(), "reader-auth-"));
  const dbPath = path.join(directory, "reader.db");
  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);
  const salt = "legacy-test-salt";
  const hash = scryptSync(password, salt, 64).toString("hex");
  db.prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)").run(legacyEmail, `scrypt$${salt}$${hash}`);

  // Allocate a free loopback port for the child process.
  const probe = require("node:net").createServer();
  probe.listen(0, "127.0.0.1");
  await once(probe, "listening");
  const port = probe.address().port;
  await new Promise((resolve) => probe.close(resolve));
  const origin = `http://127.0.0.1:${port}`;
  let child;

  async function stop() {
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    const exited = once(child, "exit");
    child.kill();
    await exited;
  }
  t.after(async () => {
    await stop();
    db.close();
    rmSync(directory, { recursive: true, force: true });
  });

  async function start() {
    child = spawn(process.execPath, ["--require", "./test/fixtures/auth-providers.cjs", "server.js"], {
      cwd: path.join(__dirname, ".."),
      env: { ...testEnv, PORT: String(port), APP_URL: origin, READER_DB_PATH: dbPath },
    });
    await new Promise((resolve, reject) => {
      let output = "";
      child.stdout.on("data", (chunk) => {
        output += chunk;
        if (output.includes("Server running")) resolve();
      });
      child.stderr.on("data", (chunk) => { output += chunk; });
      child.once("error", reject);
      child.once("exit", (code) => reject(new Error(`Server stopped (${code}): ${output}`)));
    });
  }

  function client(initialCookie = "") {
    let cookie = initialCookie;
    return {
      cookie: () => cookie,
      async request(route, body, expected = 200) {
        const response = await fetch(origin + route, {
          redirect: "manual",
          headers: { Cookie: cookie, ...(body ? { "Content-Type": "application/json", Origin: origin } : {}) },
          ...(body ? { method: "POST", body: JSON.stringify(body) } : {}),
        });
        const received = response.headers.get("set-cookie");
        if (received) cookie = received.split(";")[0];
        const data = response.headers.get("content-type")?.includes("json")
          ? await response.json() : await response.text();
        if (expected !== null) assert.equal(response.status, expected, `${route}: ${JSON.stringify(data)}`);
        return { data, response };
      },
    };
  }

  function token(data) {
    return new URL(data.developmentLink).searchParams.get("token");
  }
  await start();
  const email = "fresh@example.com";
  const app = client();
  let existingSession;

  await t.test("signup, legacy verification, and persistent sessions across a restart", async () => {
    const signup = { email, password, confirmPassword: password };
    await app.request("/api/signup", { ...signup, email: "invalid" }, 400);
    await app.request("/api/signup", { ...signup, confirmPassword: "different" }, 400);
    const created = await app.request("/api/signup", signup, 201);
    assert.equal(created.response.headers.get("cache-control"), "no-store");
    const signupToken = token(created.data);
    const refreshed = await app.request("/api/auth/resend-verification", { email });
    await app.request("/api/auth/verify-email", { token: signupToken }, 400);
    await app.request("/api/auth/verify-email", { token: token(refreshed.data) });
    await app.request("/api/auth/verify-email", { token: token(refreshed.data) }, 400);

    assert.equal(db.prepare("SELECT email_verified_at FROM users WHERE id = 1").get().email_verified_at, null);
    const unverified = await app.request("/api/login", { email: legacyEmail, password }, 403);
    await app.request("/api/auth/phone/start-enrollment", { email: legacyEmail, password, phone }, 403);
    await app.request("/api/auth/verify-email", { token: token(unverified.data) });
    const login = await app.request("/api/login", { email: legacyEmail, password });
    assert.match(login.response.headers.get("set-cookie"), /HttpOnly; SameSite=Lax/i);
    existingSession = app.cookie();
    await stop();
    await start();
    assert.equal((await app.request("/api/me")).data.user.email, legacyEmail);
  });

  await t.test("password reset is atomic, single-use, expiring, and revokes earlier sessions", async () => {
    const expired = token((await app.request("/api/auth/request-password-reset", { email: legacyEmail })).data);
    db.prepare("UPDATE auth_tokens SET expires_at = ? WHERE token_hash = ?")
      .run(new Date(0).toISOString(), createHash("sha256").update(expired).digest("hex"));
    const reset = (value) => ({ token: value, password: password + " new", confirmPassword: password + " new" });
    await app.request("/api/auth/reset-password", reset(expired), 400);
    const fresh = token((await app.request("/api/auth/request-password-reset", { email: legacyEmail })).data);
    const responses = await Promise.all([
      client().request("/api/auth/reset-password", reset(fresh), null),
      client().request("/api/auth/reset-password", reset(fresh), null),
    ]);
    assert.deepEqual(responses.map(({ response }) => response.status).sort(), [200, 400]);
    assert.equal((await client(existingSession).request("/api/me")).data.loggedIn, false);
    await app.request("/api/login", { email: legacyEmail, password }, 401);
    await app.request("/api/login", { email: legacyEmail, password: password + " new" });
  });

  await t.test("Google checks state, PKCE, signature, nonce, expiration and account linking", async () => {
    async function google(browser, { claims, tamper, wrongState } = {}) {
      const { response } = await browser.request("/auth/google", null, 302);
      const start = new URL(response.headers.get("location")).searchParams;
      assert.equal(start.get("code_challenge_method"), "S256");
      assert.notEqual(start.get("state"), start.get("nonce"));
      const query = new URLSearchParams({
        state: wrongState ? "wrong" : start.get("state"),
        code: JSON.stringify({
          verifierHash: start.get("code_challenge"), tamper,
          claims: { nonce: start.get("nonce"), ...claims },
        }),
      });
      const callback = "/auth/google/callback?" + query;
      const result = await browser.request(callback, null, 302);
      return { callback, location: result.response.headers.get("location") };
    }

    const googleBrowser = client();
    for (const options of [{ wrongState: true }, { tamper: true }, { claims: { nonce: "wrong" } }, { claims: { exp: "invalid" } }]) {
      assert.match((await google(googleBrowser, options)).location, /google_failed/);
    }
    assert.match((await google(googleBrowser, { claims: { email } })).location, /google_link_required/);
    const success = await google(googleBrowser);
    assert.equal(success.location, "/");
    assert.equal((await googleBrowser.request("/api/me")).data.user.email, "google-reader@gmail.com");
    const replay = await googleBrowser.request(success.callback, null, 302);
    assert.match(replay.response.headers.get("location"), /google_failed/);
    const emailBrowser = client();
    await emailBrowser.request("/api/login", { email, password });
    const link = { email, sub: "linked-reader" };
    assert.equal((await google(emailBrowser, { claims: link })).location, "/");
    const linkedBrowser = client();
    assert.equal((await google(linkedBrowser, { claims: link })).location, "/");
    assert.equal((await linkedBrowser.request("/api/me")).data.user.email, email);
  });

  await t.test("phone enrollment and sign-in require the originating browser and approved code", async () => {
    const enroll = { email, password, phone };
    const setup = client();
    await setup.request("/api/auth/phone/start-enrollment", enroll);
    await client().request("/api/auth/phone/verify-enrollment", { ...enroll, code: "123456" }, 400);
    await setup.request("/api/auth/phone/verify-enrollment", { ...enroll, code: "000000" }, 400);
    await setup.request("/api/auth/phone/verify-enrollment", { ...enroll, code: "123456" });
    const login = client();
    await login.request("/api/auth/phone/start-login", { phone });
    await client().request("/api/auth/phone/complete-login", { phone, code: "123456" }, 401);
    await login.request("/api/auth/phone/complete-login", { phone, code: "000000" }, 401);
    await login.request("/api/auth/phone/complete-login", { phone, code: "123456" });
    assert.equal((await login.request("/api/me")).data.user.phone, phone);
    const signedInCookie = login.cookie();
    await login.request("/api/logout", {});
    assert.equal((await client(signedInCookie).request("/api/me")).data.loggedIn, false);
  });
});

test("session touch preserves current data and cannot revive a destroyed session", () => {
  const SqliteSessionStore = require("../db/session-store.js");
  const db = new DatabaseSync(":memory:");
  try {
    db.exec("CREATE TABLE sessions (sid TEXT PRIMARY KEY, sess TEXT NOT NULL, expires_at INTEGER NOT NULL)");
    const store = new SqliteSessionStore(db);
    const expiry = new Date(Date.now() + 60_000).toISOString();
    const stale = { userId: 1, skippedBooks: [], cookie: { expires: expiry } };
    const updated = { ...stale, skippedBooks: [99] };
    const check = (error) => assert.ifError(error);
    store.set("active", updated, check);
    store.touch("active", stale, check);
    store.get("active", (error, session) => {
      check(error);
      assert.deepEqual(session, updated);
    });
    store.destroy("active", check);
    store.touch("active", stale, check);
    store.set("active", stale, check);
    store.get("active", (error, session) => {
      check(error);
      assert.equal(session, null);
    });
  } finally {
    db.close();
  }
});
