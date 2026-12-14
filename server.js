const path = require("path");
const fs = require("fs");
const express = require("express");
const rateLimit = require("express-rate-limit");
const session = require("express-session");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const bookEditorial = require("./db/book-editorial.js");
const authorNotes = require("./db/author-notes.json");
const { promisify } = require("util");
const scrypt = promisify(crypto.scrypt);

function loadLocalEnvironment() {
  if (process.env.NODE_ENV === "test") return;
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const equalsAt = trimmed.indexOf("=");
    if (equalsAt < 1) continue;
    const name = trimmed.slice(0, equalsAt).trim();
    let value = trimmed.slice(equalsAt + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"'))
      || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[name] === undefined) process.env[name] = value;
  }
}

loadLocalEnvironment();

const db = require("./db/index.js");
db.function('reader_normalize', { deterministic: true }, require('./db/catalog').normalize);
db.function('reader_catalog_description', { deterministic: true }, (title, author, description) =>
  selectBookDescription(bookEditorial(title, author)?.synopsis, description));
const SqliteSessionStore = require("./db/session-store.js");
const recordFeedback = require("./db/feedback.js");
const getRecommendation = require("./db/recommend.js");
const trails = require("./db/trails.js");
const createCompanion = require("./db/companion.js");

const GENERIC_BOOK_COPY = /^(?:a widely read work by\b|a defining play by\b|a landmark poetry collection by\b|a major work by\b|a classic work by\b)/i;
const GENERIC_AUTHOR_COPY = /(?:writer represented in this canon through selected works from|^a distinctive voice shaped by language, place, and history\.?$|^these works offer a route into the literary history and cultural life of|literary voice represented here by works spanning|belongs in a global reading map because these works show how literature from .+ has shaped its language, memory, and public imagination\.?$)/i;

function selectBookDescription(...candidates) {
  return candidates
    .map((value) => String(value || "").trim())
    .find((value) => value && !GENERIC_BOOK_COPY.test(value)) || null;
}

function selectAuthorText(value) {
  const text = String(value || "").trim();
  return text && !GENERIC_AUTHOR_COPY.test(text) ? text : null;
}

function selectSupplementalAuthorText(profile, ...keys) {
  for (const key of keys) {
    const value = profile?.[key];
    const text = selectAuthorText(Array.isArray(value) ? value.join(", ") : value);
    if (text) return text;
  }
  return null;
}

function authorProfileFor(name, fields = {}, { biographyFallbackToLifeNote = false } = {}) {
  const supplemental = authorNotes[name] || {};
  const choose = (field, ...supplementalKeys) => {
    const snakeField = field.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
    return selectSupplementalAuthorText(supplemental, ...supplementalKeys)
      || selectAuthorText(fields[field])
      || selectAuthorText(fields[snakeField]);
  };
  const biography = choose("biography", "biography")
    || (biographyFallbackToLifeNote
      ? selectAuthorText(supplemental.lifeNote)
      : null);
  const majorThemes = choose("majorThemes", "majorThemes", "signatureThemes");
  const themeList = [supplemental.majorThemes, supplemental.signatureThemes].find((value) =>
    Array.isArray(value) && selectAuthorText(value.join(", ")) === majorThemes);

  return {
    biography,
    literaryPeriod: choose("literaryPeriod", "literaryPeriod", "period"),
    literaryStyle: choose("literaryStyle", "literaryStyle", "style"),
    influences: choose("influences", "influences"),
    majorThemes,
    majorThemeItems: themeList?.map(selectAuthorText).filter(Boolean) || [],
    historicalContext: choose("historicalContext", "historicalContext"),
    whyTheyMatter: choose("whyTheyMatter", "whyTheyMatter", "literarySignificance"),
    whereToStart: choose("whereToStart", "whereToStart", "readingStart"),
    dossier: supplemental.dossier || null,
  };
}

const app = express();

require("./db/seed.js");
const companion = createCompanion(db, trails);

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === "production";

if (IS_PRODUCTION && (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32)) {
  throw new Error("SESSION_SECRET must contain at least 32 characters in production.");
}

if (IS_PRODUCTION && !process.env.APP_URL) {
  throw new Error("APP_URL must be set to the public HTTPS origin in production.");
}

if (IS_PRODUCTION && new URL(process.env.APP_URL).protocol !== "https:") {
  throw new Error("APP_URL must use HTTPS in production.");
}

function localSessionSecret() {
  const existing = db.prepare("SELECT value FROM local_app_settings WHERE name = 'session_secret'").get();
  if (existing) return existing.value;
  db.prepare("INSERT INTO local_app_settings (name, value) VALUES ('session_secret', ?) ON CONFLICT DO NOTHING")
    .run(crypto.randomBytes(32).toString('hex'));
  return db.prepare("SELECT value FROM local_app_settings WHERE name = 'session_secret'").get().value;
}

const SESSION_SECRET = process.env.SESSION_SECRET || localSessionSecret();

const trustProxy = process.env.TRUST_PROXY;
if (trustProxy === "true" || (trustProxy && /^\d+$/.test(trustProxy))) {
  throw new Error("TRUST_PROXY must list the trusted proxy IP addresses or CIDRs.");
}
if (trustProxy) app.set("trust proxy", trustProxy);

app.use(express.json({ limit: "16kb", inflate: false }));
app.use((req, res, next) => {
  if (req.body === undefined) req.body = {};
  next();
});

// =========================
// RATE LIMITING
// =========================

const authLimitOptions = {
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many authentication attempts. Please try again later.",
  },
};
const authLimiter = rateLimit(authLimitOptions);
const emailLinkLimiter = rateLimit(authLimitOptions);
const googleLimiter = rateLimit(authLimitOptions);
const googleCallbackLimiter = rateLimit(authLimitOptions);
const phoneLimiter = rateLimit(authLimitOptions);

const smsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many code requests. Please wait before requesting another code.",
  },
});

const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many requests. Please try again later.",
  },
});

// =========================
// SESSION
// =========================

app.use(
  session({
    secret: SESSION_SECRET,
    store: new SqliteSessionStore(db),
    resave: false,
    rolling: true,
    saveUninitialized: false,

    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PRODUCTION,
    },
  }),
);

app.use((req, res, next) => {
  if (/^\/(?:auth\/|api\/(?:auth\/|login\/?$|signup\/?$|logout\/?$|me\/?$))/i.test(req.path)) {
    res.set({ "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" });
  }
  if (!req.session.userId) return next();
  const user = db.prepare("SELECT email_verified_at, auth_version FROM users WHERE id = ?")
    .get(req.session.userId);
  if (user?.email_verified_at && user.auth_version === (req.session.authVersion ?? 0)) return next();
  req.session.regenerate(next);
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/book/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "book.html"));
});

app.get("/tbr", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "tbr.html"));
});

app.get("/reading", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "reading.html"));
});

app.get(["/trails", "/trails/:slug"], (req, res) => {
  res.sendFile(path.join(__dirname, "public", "trails.html"));
});

app.get('/companion', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'companion.html'));
});

app.post('/api/companion/ask', writeLimiter, requireSameOrigin, (req, res) => {
  res.set('Cache-Control', 'no-store');
  try {
    const { question, bookId } = req.body || {};
    if (bookId !== undefined && (typeof bookId !== 'number' || !Number.isSafeInteger(bookId))) {
      return res.status(400).json({ error: 'Invalid book context.' });
    }
    res.json(companion.answer({ question, bookId: bookId ?? null, userId: req.session.userId || null }));
  } catch (error) {
    if (error.status === 400) return res.status(400).json({ error: error.message });
    console.error(error);
    res.status(500).json({ error: 'Could not answer right now. Please try again.' });
  }
});

const trailBook = db.prepare(`SELECT b.id, b.title, a.name AS author FROM books b
  JOIN authors a ON a.id = b.author_id WHERE b.title = ? AND a.name = ?`);
function hydrateTrail(trail) {
  const expand = item => {
    const { bookKey, ...content } = item;
    const book = trailBook.get(...bookKey);
    if (!book) throw new Error(`Trail ${trail.slug} references missing book ${bookKey.join(' by ')}`);
    return { ...content, bookId: book.id, book };
  };
  return { ...trail, steps: trail.steps.map(expand), alternatives: trail.alternatives.map(expand) };
}

app.get("/api/trails", (req, res) => {
  res.json({ trails: trails.map(({ slug, kind, title, audience, introduction, steps }) =>
    ({ slug, kind, title, audience, introduction, stepCount: steps.length })) });
});

app.get("/api/trails/:slug", (req, res) => {
  const trail = trails.find(item => item.slug === req.params.slug);
  if (!trail) return res.status(404).json({ error: "Trail not found." });
  res.json({ trail: hydrateTrail(trail) });
});

app.get(["/login", "/signup", "/forgot-password", "/books"], (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get(["/auth/verify", "/auth/reset-password", "/auth/resend-verification"], (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =========================
// HELPERS
// =========================

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({
      error: "You must be logged in.",
    });
  }

  next();
}

function requireSameOrigin(req, res, next) {
  const origin = req.get("origin");

  if (!origin) {
    return next();
  }

  const expectedOrigin = process.env.APP_URL
    ? new URL(process.env.APP_URL).origin
    : `${req.protocol}://${req.get("host")}`;

  if (origin !== expectedOrigin) {
    return res.status(403).json({
      error: "Cross-origin request blocked.",
    });
  }

  next();
}

// A personal reading list, independent of recommendation feedback and preferences.
app.use("/api/tbr", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  requireAuth(req, res, next);
});

const tbrBookSelect = `SELECT b.id, b.title, a.name AS author, t.created_at AS savedAt
  FROM user_tbr t JOIN books b ON b.id = t.book_id
  JOIN authors a ON a.id = b.author_id WHERE t.user_id = ?`;

app.get("/api/tbr", (req, res) => {
  const books = db.prepare(tbrBookSelect + " ORDER BY t.created_at DESC, b.id DESC")
    .all(req.session.userId);
  res.json({ books });
});

app.post("/api/tbr/roll", writeLimiter, requireSameOrigin, (req, res) => {
  const { count } = db.prepare("SELECT COUNT(*) AS count FROM user_tbr WHERE user_id = ?")
    .get(req.session.userId);
  if (!count) return res.status(409).json({ error: "Add a book to your TBR before rolling." });
  const book = db.prepare(tbrBookSelect + " ORDER BY b.id LIMIT 1 OFFSET ?")
    .get(req.session.userId, crypto.randomInt(count));
  res.json({ book });
});

function validateTbrBook(req, res, next) {
  const id = Number(req.params.bookId);
  if (!/^[1-9]\d*$/.test(req.params.bookId) || !Number.isSafeInteger(id)) {
    return res.status(400).json({ error: "Invalid book." });
  }
  req.tbrBookId = id;
  next();
}

app.put("/api/tbr/:bookId", writeLimiter, requireSameOrigin, validateTbrBook, (req, res) => {
  if (!db.prepare("SELECT id FROM books WHERE id = ?").get(req.tbrBookId)) {
    return res.status(404).json({ error: "Book not found." });
  }
  const result = db.prepare("INSERT INTO user_tbr (user_id, book_id) VALUES (?, ?) ON CONFLICT DO NOTHING")
    .run(req.session.userId, req.tbrBookId);
  res.status(result.changes ? 201 : 200).json({ saved: true });
});

app.delete("/api/tbr/:bookId", writeLimiter, requireSameOrigin, validateTbrBook, (req, res) => {
  db.prepare("DELETE FROM user_tbr WHERE user_id = ? AND book_id = ?")
    .run(req.session.userId, req.tbrBookId);
  res.sendStatus(204);
});

// Reading checkpoints are independent of the to-be-read list.
app.use("/api/reading", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  requireAuth(req, res, next);
});

const checkpointSelect = `SELECT b.id AS bookId, b.title, a.name AS author,
  c.position_type AS positionType, c.position_value AS positionValue,
  c.edition, c.updated_at AS updatedAt
  FROM reading_checkpoints c JOIN books b ON b.id = c.book_id
  JOIN authors a ON a.id = b.author_id WHERE c.user_id = ?`;

function validateCheckpointBook(req, res, next) {
  const id = Number(req.params.bookId);
  if (!/^[1-9]\d*$/.test(req.params.bookId) || !Number.isSafeInteger(id)) {
    return res.status(400).json({ error: "Invalid book." });
  }
  req.checkpointBookId = id;
  next();
}

app.get("/api/reading", (req, res) => {
  const books = db.prepare(checkpointSelect + " ORDER BY c.updated_at DESC, b.id DESC")
    .all(req.session.userId);
  res.json({ books });
});

app.get("/api/reading/:bookId", validateCheckpointBook, (req, res) => {
  const checkpoint = db.prepare(checkpointSelect + " AND b.id = ?")
    .get(req.session.userId, req.checkpointBookId);
  res.json({ checkpoint: checkpoint || null });
});

app.put("/api/reading/:bookId", writeLimiter, requireSameOrigin, validateCheckpointBook, (req, res) => {
  if (!db.prepare("SELECT id FROM books WHERE id = ?").get(req.checkpointBookId)) {
    return res.status(404).json({ error: "Book not found." });
  }
  const { positionType, positionValue, edition } = req.body || {};
  if (positionType !== null && !["chapter", "page", "section"].includes(positionType)) {
    return res.status(400).json({ error: "Choose a chapter, page, section, or no position yet." });
  }
  if (typeof positionValue !== "string" || typeof edition !== "string") {
    return res.status(400).json({ error: "Position and edition must be text." });
  }
  const value = positionValue.trim();
  const editionValue = edition.trim();
  if (value.length > 120 || editionValue.length > 160 ||
      (positionType === null && value) || (positionType !== null && !value) ||
      (positionType === "page" && (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))))) {
    return res.status(400).json({ error: "Enter a valid position and edition within the field limits." });
  }
  const existing = db.prepare("SELECT 1 FROM reading_checkpoints WHERE user_id = ? AND book_id = ?")
    .get(req.session.userId, req.checkpointBookId);
  db.prepare(`INSERT INTO reading_checkpoints (user_id, book_id, position_type, position_value, edition)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id, book_id) DO UPDATE SET
      position_type = excluded.position_type, position_value = excluded.position_value,
      edition = excluded.edition, updated_at = datetime('now')`)
    .run(req.session.userId, req.checkpointBookId, positionType, value || null, editionValue || null);
  const checkpoint = db.prepare(checkpointSelect + " AND b.id = ?")
    .get(req.session.userId, req.checkpointBookId);
  res.status(existing ? 200 : 201).json({ checkpoint });
});

app.delete("/api/reading/:bookId", writeLimiter, requireSameOrigin, validateCheckpointBook, (req, res) => {
  db.prepare("DELETE FROM reading_checkpoints WHERE user_id = ? AND book_id = ?")
    .run(req.session.userId, req.checkpointBookId);
  res.sendStatus(204);
});

function normalizeEmail(email) {
  return String(email || "")
    .trim()
    .toLowerCase();
}

function isValidEmail(email) {
  if (email.length > 254) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  const labels = domain.split(".");
  return local.length <= 64
    && /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*$/i.test(local)
    && labels.length >= 2
    && labels.at(-1).length >= 2
    && labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

function isValidPhone(phone) {
  return /^\+[1-9]\d{7,14}$/.test(String(phone || ""));
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function createAuthToken(userId, purpose, expiresInMs) {
  return db.transaction(() => storeAuthToken(userId, purpose, expiresInMs));
}

function storeAuthToken(userId, purpose, expiresInMs) {
  const token = crypto.randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + expiresInMs).toISOString();

  db.prepare("DELETE FROM auth_tokens WHERE user_id = ? AND purpose = ?").run(userId, purpose);
  db.prepare(`
    INSERT INTO auth_tokens (token_hash, user_id, purpose, expires_at)
    VALUES (?, ?, ?, ?)
  `).run(hashToken(token), userId, purpose, expiresAt);

  return token;
}

function findAuthToken(token, purpose) {
  return db.prepare(`
    SELECT user_id FROM auth_tokens
    WHERE token_hash = ? AND purpose = ? AND expires_at > ?
  `).get(hashToken(token), purpose, new Date().toISOString());
}

function consumeAuthToken(token, purpose) {
  return db.prepare(`
    DELETE FROM auth_tokens
    WHERE token_hash = ? AND purpose = ? AND expires_at > ?
    RETURNING user_id
  `).get(hashToken(token), purpose, new Date().toISOString());
}

function getAppOrigin() {
  const configured = process.env.APP_URL;

  if (configured) {
    const parsed = new URL(configured);
    if (IS_PRODUCTION && parsed.protocol !== "https:") {
      throw new Error("APP_URL must use HTTPS in production.");
    }
    return parsed.origin;
  }

  if (IS_PRODUCTION) {
    throw new Error("APP_URL must be configured in production.");
  }

  return `http://localhost:${PORT}`;
}

let mailTransport;

function getMailTransport() {
  const username = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS;
  if (!username || !password) return null;

  if (!mailTransport) {
    const port = Number(process.env.SMTP_PORT || 465);
    mailTransport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE.toLowerCase() === "true"
        : port === 465,
      auth: { user: username, pass: password },
    });
  }

  return mailTransport;
}

function authEmailContent(purpose, link) {
  const verification = purpose === "email_verification";
  const action = verification ? "verify your email address" : "reset your password";
  return {
    subject: verification ? "Verify your Reader account" : "Reset your Reader password",
    text: `Use this link to ${action}: ${link}\n\nIf you did not request this, you can ignore this email.`,
    html: `<p>Use this link to ${action}:</p><p><a href="${link}">${link}</a></p><p>If you did not request this, you can ignore this email.</p>`,
  };
}

function allowsDevelopmentLinks(req) {
  if (IS_PRODUCTION || process.env.DEV_AUTH_LINKS !== "true") return false;
  const origin = new URL(getAppOrigin());
  return ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname)
    && req.get("host") === origin.host
    && ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress);
}

async function deliverAuthLink(req, email, purpose, token) {
  const path = purpose === "email_verification"
    ? "/auth/verify"
    : "/auth/reset-password";
  const link = new URL(path, getAppOrigin());
  link.searchParams.set("token", token);
  const content = authEmailContent(purpose, link.href);
  const transport = getMailTransport();

  if (!transport) {
    if (allowsDevelopmentLinks(req)) return link.href;
    throw new Error("Email delivery is not configured.");
  }

  await transport.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: { address: email },
    subject: content.subject,
    text: content.text,
    html: content.html,
  });
  return null;
}

function getTwilioConfig() {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_VERIFY_SERVICE_SID } = process.env;
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_VERIFY_SERVICE_SID) {
    return null;
  }
  return { accountSid: TWILIO_ACCOUNT_SID, authToken: TWILIO_AUTH_TOKEN, serviceSid: TWILIO_VERIFY_SERVICE_SID };
}

async function twilioVerifyRequest(action, fields) {
  const config = getTwilioConfig();
  if (!config) throw new Error("Phone verification is not configured.");

  const endpoint = `https://verify.twilio.com/v2/Services/${config.serviceSid}/${action}`;
  const authorization = Buffer.from(`${config.accountSid}:${config.authToken}`).toString("base64");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Basic ${authorization}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(fields),
    signal: AbortSignal.timeout(10000),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error("The SMS provider could not process the request.");
    error.providerStatus = response.status;
    throw error;
  }
  return result;
}

async function verifyPassword(user, password) {
  if (!user) return false;
  const parts = String(user.password_hash || "").split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;

  const stored = Buffer.from(parts[2], "hex");
  if (!stored.length) return false;

  const derived = await scrypt(password, parts[1], stored.length);
  return stored.length === derived.length && crypto.timingSafeEqual(stored, derived);
}

async function createPasswordHash(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = await scrypt(password, salt, 64);
  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

function googleIsConfigured() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

let googleJwks = { keys: [], expiresAt: 0 };

async function verifyGoogleIdToken(idToken, expectedNonce) {
  const parts = String(idToken || "").split(".");
  if (parts.length !== 3) throw new Error("Invalid Google ID token.");

  const header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
  const claims = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  if (header.alg !== "RS256" || !header.kid) throw new Error("Invalid Google ID token.");

  if (googleJwks.expiresAt <= Date.now()) {
    const response = await fetch("https://www.googleapis.com/oauth2/v3/certs", {
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Could not validate Google sign-in.");
    const cacheControl = response.headers.get("cache-control") || "";
    const maxAge = Number(cacheControl.match(/max-age=(\d+)/)?.[1] || 3600);
    googleJwks = {
      keys: (await response.json()).keys || [],
      expiresAt: Date.now() + Math.min(maxAge, 86400) * 1000,
    };
  }

  const jwk = googleJwks.keys.find((key) => key.kid === header.kid);
  if (!jwk) throw new Error("Could not validate Google sign-in.");
  const publicKey = crypto.createPublicKey({ key: jwk, format: "jwk" });
  const signedData = Buffer.from(`${parts[0]}.${parts[1]}`);
  const signature = Buffer.from(parts[2], "base64url");
  if (!crypto.verify("RSA-SHA256", signedData, publicKey, signature)) {
    throw new Error("Invalid Google ID token signature.");
  }

  const audience = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  const issuerIsValid = ["accounts.google.com", "https://accounts.google.com"].includes(claims.iss);
  const issuedAt = claims.iat;
  const now = Math.floor(Date.now() / 1000);
  if (!issuerIsValid
    || !audience.includes(process.env.GOOGLE_CLIENT_ID)
    || ((audience.length > 1 || claims.azp !== undefined) && claims.azp !== process.env.GOOGLE_CLIENT_ID)
    || !Number.isSafeInteger(claims.exp)
    || claims.exp <= now
    || !Number.isSafeInteger(issuedAt)
    || issuedAt > now + 60
    || now - issuedAt > 10 * 60
    || typeof claims.sub !== "string"
    || !claims.sub
    || claims.nonce !== expectedNonce
    || claims.email_verified !== true) {
    throw new Error("Google sign-in could not be verified.");
  }
  return claims;
}

function regenerateSession(req, userId, callback) {
  const user = db.prepare("SELECT auth_version FROM users WHERE id = ?").get(userId);
  req.session.regenerate((error) => {
    if (error) {
      return callback(error);
    }

    req.session.userId = userId;
    req.session.authVersion = user.auth_version;
    req.session.skippedBooks = [];

    req.session.save(callback);
  });
}

// =========================
// SIGN UP
// =========================

app.post("/api/signup", authLimiter, requireSameOrigin, async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || "");
    const passwordConfirmation = String(req.body.confirmPassword || "");
    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required.",
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        error: "Please enter a valid email address.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        error: "Password must be at least 8 characters.",
      });
    }

    if (password.length > 256) {
      return res.status(400).json({
        error: "Password must be 256 characters or fewer.",
      });
    }

    if (password !== passwordConfirmation) {
      return res.status(400).json({ error: "Passwords do not match." });
    }

    if (!getMailTransport() && !allowsDevelopmentLinks(req)) {
      return res.status(503).json({
        error: "Email verification is temporarily unavailable. Please try again later.",
      });
    }

    const passwordHash = await createPasswordHash(password);
    const token = db.transaction(() => {
      const result = db.prepare(`
        INSERT INTO users (email, password_hash) VALUES (?, ?)
        ON CONFLICT(email) DO NOTHING
      `).run(email, passwordHash);
      if (!result.changes) return null;
      return storeAuthToken(Number(result.lastInsertRowid), "email_verification", 24 * 60 * 60 * 1000);
    });
    if (!token) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    let verificationLink = null;

    try {
      verificationLink = await deliverAuthLink(req, email, "email_verification", token);
    } catch (deliveryError) {
      console.error("Could not send account verification email.");
      return res.status(201).json({
        message: "Your account was created, but the verification email could not be sent. Try sending it again.",
        verificationEmailSent: false,
      });
    }

    res.status(201).json({
      message: verificationLink
        ? "Account created. Open the local link to verify your email address."
        : "Account created. Check your email to verify your address before logging in.",
      verificationEmailSent: Boolean(getMailTransport()),
      ...(verificationLink ? { developmentLink: verificationLink } : {}),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not create the account.",
    });
  }
});

// =========================
// LOGIN
// =========================

app.post("/api/login", authLimiter, requireSameOrigin, async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required.",
      });
    }

    if (password.length > 256) {
      return res.status(400).json({
        error: "Password must be 256 characters or fewer.",
      });
    }

    const user = db
      .prepare("SELECT id, email, password_hash, email_verified_at FROM users WHERE email = ?")
      .get(email);

    const passwordValid = await verifyPassword(user, password);

    if (!passwordValid || user.password_hash !== db.prepare("SELECT password_hash FROM users WHERE id = ?").get(user.id)?.password_hash) {
      return res.status(401).json({
        error: "Invalid email or password.",
      });
    }

    if (!user.email_verified_at) {
      let verificationLink = null;
      try {
        const token = createAuthToken(user.id, "email_verification", 24 * 60 * 60 * 1000);
        verificationLink = await deliverAuthLink(req, user.email, "email_verification", token);
      } catch {
        // Keep the login response useful without exposing delivery or account details.
      }

      return res.status(403).json({
        code: "EMAIL_NOT_VERIFIED",
        error: "Verify your email address before logging in. Check your inbox or request another link.",
        ...(verificationLink ? { developmentLink: verificationLink } : {}),
      });
    }

    regenerateSession(req, user.id, (error) => {
      if (error) {
        console.error(error);

        return res.status(500).json({
          error: "Could not create the session.",
        });
      }

      res.json({
        message: "Logged in.",
      });
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not log in.",
    });
  }
});

// =========================
// EMAIL VERIFICATION / PASSWORD RECOVERY
// =========================

app.post("/api/auth/verify-email", emailLinkLimiter, requireSameOrigin, (req, res) => {
  const token = String(req.body.token || "");
  if (token.length < 32 || token.length > 128) {
    return res.status(400).json({ error: "This verification link is invalid or expired." });
  }

  const verified = db.transaction(() => {
    const user = consumeAuthToken(token, "email_verification");
    if (!user) return false;
    db.prepare("UPDATE users SET email_verified_at = COALESCE(email_verified_at, datetime('now')) WHERE id = ?")
      .run(user.user_id);
    return true;
  });
  if (!verified) return res.status(400).json({ error: "This verification link is invalid or expired." });

  res.json({ message: "Email verified. You can now log in." });
});

app.post("/api/auth/resend-verification", emailLinkLimiter, requireSameOrigin, async (req, res) => {
  const email = normalizeEmail(req.body.email);
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  const user = db.prepare("SELECT id, email_verified_at FROM users WHERE email = ?").get(email);
  let developmentLink = null;
  if (user && !user.email_verified_at) {
    try {
      const token = createAuthToken(user.id, "email_verification", 24 * 60 * 60 * 1000);
      developmentLink = await deliverAuthLink(req, email, "email_verification", token);
    } catch {
      // Return the same response for known and unknown addresses.
    }
  }

  res.json({
    message: "If an unverified account exists for that email, a verification link has been sent.",
    ...(developmentLink ? { developmentLink } : {}),
  });
});

app.post("/api/auth/request-password-reset", emailLinkLimiter, requireSameOrigin, async (req, res) => {
  const email = normalizeEmail(req.body.email);
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  const user = db.prepare("SELECT id, email_verified_at FROM users WHERE email = ?").get(email);
  let developmentLink = null;
  if (user?.email_verified_at) {
    try {
      const token = createAuthToken(user.id, "password_reset", 60 * 60 * 1000);
      developmentLink = await deliverAuthLink(req, email, "password_reset", token);
    } catch {
      // Do not reveal whether an address exists or whether email delivery failed.
    }
  }

  res.json({
    message: "If a verified account exists for that email, password reset instructions have been sent.",
    ...(developmentLink ? { developmentLink } : {}),
  });
});

app.post("/api/auth/reset-password", emailLinkLimiter, requireSameOrigin, async (req, res) => {
  try {
    const token = String(req.body.token || "");
    const password = String(req.body.password || "");
    const passwordConfirmation = String(req.body.confirmPassword || "");
    if (token.length < 32 || token.length > 128) {
      return res.status(400).json({ error: "This password reset link is invalid or expired." });
    }
    if (password.length < 8 || password.length > 256) {
      return res.status(400).json({ error: "Password must be 8 to 256 characters long." });
    }
    if (password !== passwordConfirmation) {
      return res.status(400).json({ error: "Passwords do not match." });
    }

    if (!findAuthToken(token, "password_reset")) {
      return res.status(400).json({ error: "This password reset link is invalid or expired." });
    }
    const passwordHash = await createPasswordHash(password);
    const reset = db.transaction(() => {
      const user = consumeAuthToken(token, "password_reset");
      if (!user) return false;
      db.prepare("UPDATE users SET password_hash = ?, auth_version = auth_version + 1 WHERE id = ?")
        .run(passwordHash, user.user_id);
      db.prepare("UPDATE sessions SET sess = 'null' WHERE json_extract(sess, '$.userId') = ?").run(user.user_id);
      return true;
    });
    if (!reset) return res.status(400).json({ error: "This password reset link is invalid or expired." });
    res.json({ message: "Password updated. You can now log in." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not update the password." });
  }
});

// =========================
// GOOGLE SIGN-IN (OIDC)
// =========================

app.get("/auth/google", googleLimiter, (req, res) => {
  if (!googleIsConfigured()) return res.redirect("/login?authError=google_unavailable");

  try {
    const state = crypto.randomBytes(32).toString("base64url");
    const nonce = crypto.randomBytes(32).toString("base64url");
    const verifier = crypto.randomBytes(32).toString("base64url");
    const challenge = crypto.createHash("sha256").update(verifier).digest("base64url");
    req.session.googleOAuth = {
      state, nonce, verifier, createdAt: Date.now(), linkUserId: req.session.userId ?? null,
    };
    const callbackUrl = `${getAppOrigin()}/auth/google/callback`;
    const authorizationUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    authorizationUrl.search = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      redirect_uri: callbackUrl,
      response_type: "code",
      scope: "openid email profile",
      state,
      nonce,
      code_challenge: challenge,
      code_challenge_method: "S256",
      prompt: "select_account",
    }).toString();

    req.session.save((error) => {
      if (error) return res.redirect("/login?authError=google_failed");
      res.redirect(authorizationUrl.href);
    });
  } catch {
    res.redirect("/login?authError=google_failed");
  }
});

app.get("/auth/google/callback", googleCallbackLimiter, async (req, res) => {
  const pending = req.session.googleOAuth;
  if (!pending
    || Date.now() - pending.createdAt > 10 * 60 * 1000
    || typeof req.query.state !== "string"
    || req.query.state !== pending.state) {
    return res.redirect("/login?authError=google_failed");
  }

  delete req.session.googleOAuth;
  if (req.query.error || typeof req.query.code !== "string" || !req.query.code) {
    return res.redirect("/login?authError=google_failed");
  }
  try {
    await promisify(req.session.save.bind(req.session))();
    const callbackUrl = `${getAppOrigin()}/auth/google/callback`;
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: String(req.query.code || ""),
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: callbackUrl,
        grant_type: "authorization_code",
        code_verifier: pending.verifier,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!tokenResponse.ok) throw new Error("Google token exchange failed.");
    const tokenData = await tokenResponse.json();
    const claims = await verifyGoogleIdToken(tokenData.id_token, pending.nonce);
    const email = normalizeEmail(claims.email);
    if (!claims.sub || !isValidEmail(email)) throw new Error("Google profile is incomplete.");

    const existingLink = db.prepare(`
      SELECT user_id FROM oauth_accounts WHERE provider = 'google' AND subject = ?
    `).get(claims.sub);
    const passwordHash = existingLink ? null : await createPasswordHash(crypto.randomBytes(48).toString("hex"));
    const userId = db.transaction(() => {
      const linked = db.prepare(`
        SELECT user_id FROM oauth_accounts WHERE provider = 'google' AND subject = ?
      `).get(claims.sub);
      if (pending.linkUserId) {
        const linkingUser = db.prepare("SELECT auth_version FROM users WHERE id = ?").get(pending.linkUserId);
        if (linkingUser?.auth_version !== (req.session.authVersion ?? 0)) return null;
      }
      if (linked) return !pending.linkUserId || pending.linkUserId === linked.user_id ? linked.user_id : null;

      let user = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
      if (pending.linkUserId && user?.id !== pending.linkUserId) return null;
      if (user && user.id !== req.session.userId) return null;
      if (!user) {
        // New accounts can trust Google for Gmail and managed Workspace addresses only.
        if (!email.endsWith("@gmail.com") && !(typeof claims.hd === "string" && claims.hd)) return null;
        const created = db.prepare(`
          INSERT INTO users (email, password_hash, email_verified_at)
          VALUES (?, ?, datetime('now'))
        `).run(email, passwordHash);
        user = { id: Number(created.lastInsertRowid) };
      }

      db.prepare(`
        INSERT INTO oauth_accounts (provider, subject, user_id) VALUES ('google', ?, ?)
      `).run(claims.sub, user.id);
      return user.id;
    });
    if (!userId) return res.redirect("/login?authError=google_link_required");

    regenerateSession(req, userId, (error) => {
      if (error) {
        console.error("Could not create a Google sign-in session.");
        return res.redirect("/login?authError=google_failed");
      }
      res.redirect("/");
    });
  } catch (error) {
    console.error("Google sign-in failed:", error.message);
    res.redirect("/login?authError=google_failed");
  }
});

// =========================
// PHONE OTP (TWILIO VERIFY)
// =========================

app.post("/api/auth/phone/start-enrollment", phoneLimiter, smsLimiter, requireSameOrigin, async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const password = String(req.body.password || "");
  const phone = String(req.body.phone || "").trim();
  if (!isValidEmail(email) || !isValidPhone(phone) || !password || password.length > 256) {
    return res.status(400).json({ error: "Enter a valid email, password, and phone number in international format (for example +14155552671)." });
  }
  if (!getTwilioConfig()) {
    return res.status(503).json({ error: "Phone verification is not configured yet." });
  }

  const user = db.prepare("SELECT id, password_hash, email_verified_at FROM users WHERE email = ?")
    .get(email);
  if (!await verifyPassword(user, password)) {
    return res.status(401).json({ error: "Invalid email or password." });
  }
  if (!user.email_verified_at) {
    return res.status(403).json({ error: "Verify your email before setting up phone sign-in." });
  }
  const phoneOwner = db.prepare("SELECT id FROM users WHERE phone = ?").get(phone);
  if (phoneOwner && phoneOwner.id !== user.id) {
    return res.status(409).json({ error: "That phone number is already linked to another account." });
  }

  try {
    const result = await twilioVerifyRequest("Verifications", { To: phone, Channel: "sms" });
    if (result.status !== "pending" || !result.sid) throw new Error("No pending verification.");
    if (user.password_hash !== db.prepare("SELECT password_hash FROM users WHERE id = ?").get(user.id)?.password_hash) {
      return res.status(401).json({ error: "Sign-in credentials changed. Please try again." });
    }
    req.session.phoneEnrollment = {
      userId: user.id, phone, sid: result.sid, expiresAt: Date.now() + 10 * 60 * 1000,
    };
    res.json({ message: "A verification code was sent to your phone." });
  } catch {
    res.status(503).json({ error: "Could not send a code. Check the SMS provider setup and try again." });
  }
});

app.post("/api/auth/phone/verify-enrollment", phoneLimiter, requireSameOrigin, async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const password = String(req.body.password || "");
  const phone = String(req.body.phone || "").trim();
  const code = String(req.body.code || "").trim();
  if (!isValidEmail(email) || !isValidPhone(phone) || !password || password.length > 256 || !/^\d{4,10}$/.test(code)) {
    return res.status(400).json({ error: "Enter the email, phone, and numeric verification code." });
  }

  const user = db.prepare("SELECT id, password_hash, email_verified_at FROM users WHERE email = ?")
    .get(email);
  if (!await verifyPassword(user, password)) {
    return res.status(401).json({ error: "Invalid email or password." });
  }
  if (!user.email_verified_at) {
    return res.status(403).json({ error: "Verify your email before setting up phone sign-in." });
  }
  const pending = req.session.phoneEnrollment;
  if (!pending || pending.userId !== user.id || pending.phone !== phone || pending.expiresAt <= Date.now()) {
    return res.status(400).json({ error: "That phone verification request has expired. Request a new code." });
  }

  try {
    const result = await twilioVerifyRequest("VerificationChecks", { VerificationSid: pending.sid, Code: code });
    if (result.status !== "approved") {
      return res.status(400).json({ error: "That verification code is invalid or expired." });
    }
    const updated = db.prepare(`
      UPDATE users SET phone = ?, phone_verified_at = datetime('now')
      WHERE id = ? AND password_hash = ? AND email_verified_at IS NOT NULL
        AND NOT EXISTS (SELECT 1 FROM users WHERE phone = ? AND id <> ?)
    `).run(phone, user.id, user.password_hash, phone, user.id);
    delete req.session.phoneEnrollment;
    if (!updated.changes) return res.status(409).json({ error: "Could not link that number. Start again." });
    res.json({ message: "Phone number verified. You can now log in with a code." });
  } catch {
    res.status(400).json({ error: "That verification code is invalid or expired." });
  }
});

app.post("/api/auth/phone/start-login", phoneLimiter, smsLimiter, requireSameOrigin, async (req, res) => {
  const phone = String(req.body.phone || "").trim();
  if (!isValidPhone(phone)) {
    return res.status(400).json({ error: "Enter a valid phone number in international format." });
  }
  if (!getTwilioConfig()) {
    return res.status(503).json({ error: "Phone verification is not configured yet." });
  }

  const user = db.prepare(`
    SELECT id, auth_version FROM users
    WHERE phone = ? AND phone_verified_at IS NOT NULL AND email_verified_at IS NOT NULL
  `).get(phone);
  delete req.session.phoneLogin;
  if (user) {
    try {
      const result = await twilioVerifyRequest("Verifications", { To: phone, Channel: "sms" });
      if (result.status === "pending" && result.sid) {
        req.session.phoneLogin = {
          phone, userId: user.id, authVersion: user.auth_version, sid: result.sid,
          expiresAt: Date.now() + 10 * 60 * 1000,
        };
      }
    } catch {
      console.error("Could not send a phone sign-in code.");
    }
  }
  res.json({ message: "If this verified number is linked to an account, a sign-in code has been sent." });
});

app.post("/api/auth/phone/complete-login", phoneLimiter, requireSameOrigin, async (req, res) => {
  const phone = String(req.body.phone || "").trim();
  const code = String(req.body.code || "").trim();
  if (!isValidPhone(phone) || !/^\d{4,10}$/.test(code)) {
    return res.status(400).json({ error: "Enter a valid phone number and numeric code." });
  }
  const user = db.prepare(`
    SELECT id, auth_version FROM users
    WHERE phone = ? AND phone_verified_at IS NOT NULL AND email_verified_at IS NOT NULL
  `).get(phone);
  const pending = req.session.phoneLogin;
  if (!user || !pending || pending.phone !== phone || pending.userId !== user.id
    || pending.authVersion !== user.auth_version || pending.expiresAt <= Date.now()) {
    return res.status(401).json({ error: "Invalid phone number or code." });
  }

  try {
    const result = await twilioVerifyRequest("VerificationChecks", { VerificationSid: pending.sid, Code: code });
    if (result.status !== "approved") {
      return res.status(401).json({ error: "Invalid phone number or code." });
    }
    const current = db.prepare("SELECT phone, auth_version FROM users WHERE id = ?").get(user.id);
    if (current?.phone !== phone || current.auth_version !== pending.authVersion) {
      return res.status(401).json({ error: "Invalid phone number or code." });
    }
    regenerateSession(req, user.id, (error) => {
      if (error) return res.status(500).json({ error: "Could not create the session." });
      res.json({ message: "Logged in." });
    });
  } catch {
    res.status(401).json({ error: "Invalid phone number or code." });
  }
});

// =========================
// LOGOUT
// =========================

app.post("/api/logout", requireSameOrigin, (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error(error);

      return res.status(500).json({
        error: "Could not log out.",
      });
    }

    res.clearCookie("connect.sid", {
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PRODUCTION,
    });

    res.json({
      message: "Logged out.",
    });
  });
});

// =========================
// CURRENT USER
// =========================

app.get("/api/me", (req, res) => {
  if (!req.session.userId) {
    return res.json({
      loggedIn: false,
      providers: { google: googleIsConfigured(), phone: Boolean(getTwilioConfig()) },
    });
  }

  const user = db
    .prepare("SELECT id, email, email_verified_at, phone, phone_verified_at FROM users WHERE id = ?")
    .get(req.session.userId);

  if (!user) {
    return res.json({
      loggedIn: false,
      providers: { google: googleIsConfigured(), phone: Boolean(getTwilioConfig()) },
    });
  }

  const preferenceCount = db
    .prepare(
      `
    SELECT (
      (SELECT COUNT(*)
       FROM user_genre_interest
       WHERE user_id = ?) +

      (SELECT COUNT(*)
       FROM user_author_interest
       WHERE user_id = ?) +

      (SELECT COUNT(*)
       FROM user_mood_interest
       WHERE user_id = ?)
    ) AS count
  `,
    )
    .get(user.id, user.id, user.id).count;

  res.json({
    loggedIn: true,
    providers: { google: googleIsConfigured(), phone: Boolean(getTwilioConfig()) },
    user,
    hasPreferences: preferenceCount > 0,
  });
});

// =========================
// OPTIONS
// =========================

app.get("/api/options", (req, res) => {
  res.json({
    genres: db
      .prepare(
        "SELECT id, name, parent_id AS parentId FROM genres ORDER BY name",
      )
      .all(),

    authors: db.prepare("SELECT id, name FROM authors ORDER BY name").all(),

    moods: db.prepare("SELECT id, name FROM moods ORDER BY name").all(),
  });
});

// =========================
// GET PREFERENCES
// =========================

function savedPreferenceIds(userId) {
  const saved = db.prepare('SELECT genre_ids, author_ids, mood_ids FROM user_saved_preferences WHERE user_id=?').get(userId);
  if (saved) return {genreIds:JSON.parse(saved.genre_ids),authorIds:JSON.parse(saved.author_ids),moodIds:JSON.parse(saved.mood_ids)};
  // Legacy accounts mixed selected interests with reactions; retain their existing visible selections.
  const read = (table,column) => db.prepare(`SELECT ${column} AS id FROM ${table} WHERE user_id=? AND score>0`).all(userId).map(row => row.id);
  return {genreIds:read('user_genre_interest','genre_id'),authorIds:read('user_author_interest','author_id'),moodIds:read('user_mood_interest','mood_id')};
}

app.get("/api/preferences", requireAuth, (req, res) => {
  res.json(savedPreferenceIds(req.session.userId));
});

// NEW PROFILE ENDPOINT
app.get("/api/profile", requireAuth, (req, res) => {
  const userId = req.session.userId;

  const user = db
    .prepare(
      `
    SELECT id, email, created_at
    FROM users
    WHERE id = ?
  `,
    )
    .get(userId);

  if (!user) {
    return res.status(404).json({ error: "User not found." });
  }

  const genres = db
    .prepare(
      `
  SELECT
    g.id,
    g.name,
    g.parent_id AS parentId,
    ugi.score
  FROM user_genre_interest ugi
  JOIN genres g ON g.id = ugi.genre_id
  WHERE ugi.user_id = ?
  ORDER BY ugi.score DESC, g.name ASC
`,
    )
    .all(userId);

  const authors = db
    .prepare(
      `
    SELECT a.id, a.name, uai.score
    FROM user_author_interest uai
    JOIN authors a ON a.id = uai.author_id
    WHERE uai.user_id = ?
    ORDER BY uai.score DESC, a.name ASC
  `,
    )
    .all(userId);

  const moods = db
    .prepare(
      `
    SELECT m.id, m.name, umi.score
    FROM user_mood_interest umi
    JOIN moods m ON m.id = umi.mood_id
    WHERE umi.user_id = ?
    ORDER BY umi.score DESC, m.name ASC
  `,
    )
    .all(userId);

  const feedback = db
    .prepare(
      `
    SELECT
      f.id,
      f.book_id,
      b.title,
      f.rating,
      f.reason_type,
      f.reason_genre_id,
      f.reason_mood_id,
      f.reason_author_id,
      f.created_at
    FROM feedback f
    JOIN books b ON b.id = f.book_id
    WHERE f.user_id = ?
    ORDER BY f.created_at DESC, f.id DESC
  `,
    )
    .all(userId);

  res.json({
    user,
    preferences: {
      genres,
      authors,
      moods,
    },
    feedback,
  });
});

// =========================
// SAVE PREFERENCES
// =========================

app.post(
  "/api/preferences",
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {
    try {
      const userId = req.session.userId;

      const genreIds = Array.isArray(req.body.genreIds)
        ? [...new Set(req.body.genreIds.map(Number).filter(Number.isInteger))]
        : [];

      const authorIds = Array.isArray(req.body.authorIds)
        ? [...new Set(req.body.authorIds.map(Number).filter(Number.isInteger))]
        : [];

      const moodIds = Array.isArray(req.body.moodIds)
        ? [...new Set(req.body.moodIds.map(Number).filter(Number.isInteger))]
        : [];

      function validIds(table, ids) {
        if (!ids.length) {
          return true;
        }

        const placeholders = ids.map(() => "?").join(",");

        const count = db
          .prepare(
            `
          SELECT COUNT(*) AS count
          FROM ${table}
          WHERE id IN (${placeholders})
        `,
          )
          .get(...ids).count;

        return count === ids.length;
      }

      if (
        !validIds("genres", genreIds) ||
        !validIds("authors", authorIds) ||
        !validIds("moods", moodIds)
      ) {
        return res.status(400).json({
          error: "One or more preferences are invalid.",
        });
      }

      const before = savedPreferenceIds(userId);
      db.transaction(() => {
        const adjust = (table,column,oldIds,newIds) => {
          const oldSet = new Set(oldIds), newSet = new Set(newIds);
          const statement = db.prepare(`INSERT INTO ${table} (user_id,${column},score) VALUES (?,?,?)
            ON CONFLICT(user_id,${column}) DO UPDATE SET score=score+excluded.score`);
          for (const id of oldSet) if (!newSet.has(id)) statement.run(userId,id,-1);
          for (const id of newSet) if (!oldSet.has(id)) statement.run(userId,id,1);
        };
        adjust('user_genre_interest','genre_id',before.genreIds,genreIds);
        adjust('user_author_interest','author_id',before.authorIds,authorIds);
        adjust('user_mood_interest','mood_id',before.moodIds,moodIds);
        db.prepare(`INSERT INTO user_saved_preferences (user_id,genre_ids,author_ids,mood_ids)
          VALUES (?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET genre_ids=excluded.genre_ids,
          author_ids=excluded.author_ids,mood_ids=excluded.mood_ids,updated_at=datetime('now')`)
          .run(userId,JSON.stringify(genreIds),JSON.stringify(authorIds),JSON.stringify(moodIds));
      });

      res.json({
        message: "Preferences saved.",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: "Could not save preferences.",
      });
    }
  },
);

// =========================
// RECOMMENDATION
// =========================

app.use(['/api/recommendation','/api/not-now'], (req,res,next) => { res.set('Cache-Control','no-store'); next(); });

app.get("/api/recommendation", requireAuth, (req, res) => {
  try {
    const moodId = req.query.moodId === undefined || req.query.moodId === '' ? null : Number(req.query.moodId);
    const effort = req.query.effort || 'any';
    if ((moodId !== null && (!Number.isSafeInteger(moodId) || moodId <= 0 || !db.prepare('SELECT 1 FROM moods WHERE id=?').get(moodId))) ||
        !['any','lighter','challenging'].includes(effort)) {
      return res.status(400).json({error:'Choose a valid mood and reading effort.'});
    }
    const result = getRecommendation.choices(req.session.userId, req.session.skippedBooks || [], {moodId, effort});

    if (!result.choices.length) {
      const availability = db.prepare(`SELECT COUNT(*) AS unrated,
        SUM(CASE WHEN NOT EXISTS (SELECT 1 FROM recommendation_deferrals d
          WHERE d.user_id=? AND d.book_id=b.id AND d.deferred_until>datetime('now'))
          THEN 1 ELSE 0 END) AS notDeferred
        FROM books b WHERE NOT EXISTS (SELECT 1 FROM feedback f WHERE f.user_id=? AND f.book_id=b.id)`)
        .get(req.session.userId, req.session.userId);
      const emptyReason = !availability.unrated ? 'rated' : !availability.notDeferred ? 'deferred' : 'skipped';
      const messages = {
        rated: 'You have rated every book currently in Reader. Browse the catalogue or return when new books are added.',
        deferred: 'Every unrated book is marked Not now. Restore one below or wait for its 30-day pause to end.',
        skipped: 'You have seen the available books in this session. Start a fresh set to see skipped books again.',
      };
      return res.status(404).json({
        error: messages[emptyReason], emptyReason,
      });
    }

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not generate recommendation.",
    });
  }
});

app.get('/api/not-now', requireAuth, (req,res) => {
  const books = db.prepare(`SELECT b.id, b.title, a.name AS author, d.deferred_until AS deferredUntil
    FROM recommendation_deferrals d JOIN books b ON b.id=d.book_id
    JOIN authors a ON a.id=b.author_id
    WHERE d.user_id=? AND d.deferred_until>datetime('now') ORDER BY d.deferred_until,b.id`)
    .all(req.session.userId);
  res.json({books});
});

app.put('/api/not-now/:bookId', requireAuth, writeLimiter, requireSameOrigin, validateCheckpointBook, (req,res) => {
  if (!db.prepare('SELECT 1 FROM books WHERE id=?').get(req.checkpointBookId)) return res.status(404).json({error:'Book not found.'});
  db.prepare(`INSERT INTO recommendation_deferrals (user_id, book_id, deferred_until) VALUES (?, ?, datetime('now', '+30 days'))
    ON CONFLICT(user_id,book_id) DO UPDATE SET deferred_until=datetime('now', '+30 days'), created_at=datetime('now')`)
    .run(req.session.userId,req.checkpointBookId);
  res.json({message:'This book is hidden from recommendations for 30 days.'});
});

app.delete('/api/not-now/:bookId', requireAuth, writeLimiter, requireSameOrigin, validateCheckpointBook, (req,res) => {
  db.prepare('DELETE FROM recommendation_deferrals WHERE user_id=? AND book_id=?').run(req.session.userId,req.checkpointBookId);
  res.sendStatus(204);
});

// =========================
// BOOK LIST
// =========================

// Compact index for regional counts and book links; excludes book descriptions/profiles.
app.get('/api/catalog-index', (req, res) => {
  res.json(db.prepare('SELECT b.id, b.title, a.id AS authorId, c.id AS countryId, c.region_id AS regionId FROM books b JOIN authors a ON a.id=b.author_id LEFT JOIN countries c ON c.id=a.country_id ORDER BY b.title, b.id').all());
});

app.get('/api/book/:id/related', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({error:'Invalid book.'});
  res.json(db.prepare(`SELECT b.id, b.title FROM books b JOIN books current ON current.id=? WHERE b.id<>current.id ORDER BY (CASE WHEN b.author_id=current.author_id THEN 5 ELSE 0 END + 3*(SELECT count(*) FROM book_genres x JOIN book_genres y ON x.genre_id=y.genre_id WHERE x.book_id=b.id AND y.book_id=current.id) + 2*(SELECT count(*) FROM book_moods x JOIN book_moods y ON x.mood_id=y.mood_id WHERE x.book_id=b.id AND y.book_id=current.id)) DESC, b.id LIMIT 3`).all(id));
});

app.get("/api/books", (req, res) => {
  try {
    const catalog = require('./db/catalog');
    const selection = `
SELECT
        b.id,
        b.title,
        b.description,
        bc.about AS bookAbout,
        bc.story_behind AS bookStoryBehind,
        bc.historical_context AS bookHistoricalContext,
        a.id AS authorId,
        a.name AS authorName,
        a.biography AS authorBiography,
        a.literary_period AS authorLiteraryPeriod,
        a.literary_style AS authorLiteraryStyle,
        a.influences AS authorInfluences,
        a.major_themes AS authorMajorThemes,
        a.historical_context AS authorHistoricalContext,
        a.why_they_matter AS authorWhyTheyMatter,
        a.where_to_start AS authorWhereToStart,
        c.id AS countryId,
        c.name AS countryName,
        r.id AS regionId,
        r.name AS regionName`;
    const pageResult = catalog(db, req.query, selection);
    const books = pageResult.books;

    const getGenres = db.prepare(`
  SELECT
    g.id,
    g.name,
    g.parent_id AS parentId

  FROM book_genres bg

  JOIN genres g
    ON g.id = bg.genre_id

  WHERE bg.book_id = ?

  ORDER BY g.name
`);

    const getMoods = db.prepare(`
        SELECT
          m.id,
          m.name

        FROM book_moods bm

        JOIN moods m
          ON m.id = bm.mood_id

        WHERE bm.book_id = ?

        ORDER BY m.name
      `);

    const result = books.map((book) => {
      const editorial = bookEditorial(book.title, book.authorName);
      return {
      id: book.id,

      title: book.title,

      description: selectBookDescription(editorial?.synopsis, book.description),
      editorialHook: editorial?.notes?.find((note) => note.text)?.text
        || editorial?.titleNote?.text
        || selectBookDescription(book.bookStoryBehind, book.bookHistoricalContext, book.bookAbout),

      author: {
        id: book.authorId,
        name: book.authorName,

        country: book.countryId
          ? {
              id: book.countryId,
              name: book.countryName,
            }
          : null,

        region: book.regionId
          ? {
              id: book.regionId,
              name: book.regionName,
            }
          : null,

        profile: authorProfileFor(book.authorName, {
          biography: book.authorBiography,
          literaryPeriod: book.authorLiteraryPeriod,
          literaryStyle: book.authorLiteraryStyle,
          influences: book.authorInfluences,
          majorThemes: book.authorMajorThemes,
          historicalContext: book.authorHistoricalContext,
          whyTheyMatter: book.authorWhyTheyMatter,
          whereToStart: book.authorWhereToStart,
        }, { biographyFallbackToLifeNote: true }),
      },

      genres: getGenres.all(book.id),

      moods: getMoods.all(book.id),
    };
    });

    res.json({ ...pageResult, books: result });
  } catch (error) {
    if (!error.status) console.error(error);

    res.status(error.status || 500).json({
      error: error.status === 400 ? error.message : "Could not load books.",
    });
  }
});

// =========================
// BOOK DETAILS
// =========================

app.get("/api/book/:id", (req, res) => {
  const bookId = Number(req.params.id);

  if (!Number.isInteger(bookId) || bookId <= 0) {
    return res.status(400).json({
      error: "Invalid book ID.",
    });
  }

  const book = db
    .prepare(
      `
    SELECT
      b.id,
      b.title,
      b.description,

      a.id AS authorId,
      a.name AS authorName,

      a.biography AS authorBiography,
      a.literary_period AS authorLiteraryPeriod,
      a.literary_style AS authorLiteraryStyle,
      a.influences AS authorInfluences,
      a.major_themes AS authorMajorThemes,
      a.historical_context AS authorHistoricalContext,
      a.why_they_matter AS authorWhyTheyMatter,
      a.where_to_start AS authorWhereToStart,

      c.id AS countryId,
      c.name AS countryName,

      r.id AS regionId,
      r.name AS regionName

    FROM books b

    JOIN authors a
      ON a.id = b.author_id

    LEFT JOIN countries c
      ON a.country_id = c.id

    LEFT JOIN regions r
      ON c.region_id = r.id

    WHERE b.id = ?
  `,
    )
    .get(bookId);

  if (!book) {
    return res.status(404).json({
      error: "Book not found.",
    });
  }

  const content = db
    .prepare(
      `
      SELECT
        about,
        story_behind,
        historical_context,
        author_bio,
        atmosphere,
        pacing,
        difficulty,
        length
      FROM book_content
      WHERE book_id = ?
    `,
    )
    .get(bookId);

  const themes = db
    .prepare(
      `
      SELECT
        theme,
        description
      FROM book_themes
      WHERE book_id = ?
      ORDER BY id
    `,
    )
    .all(bookId);

  const genres = db
    .prepare(
      `
  SELECT
    g.id,
    g.name,
    g.parent_id AS parentId

  FROM genres g

  JOIN book_genres bg
    ON bg.genre_id = g.id

  WHERE bg.book_id = ?

  ORDER BY g.name
`,
    )
    .all(bookId);

  const moods = db
    .prepare(
      `
      SELECT
        m.id,
        m.name

      FROM moods m

      JOIN book_moods bm
        ON bm.mood_id = m.id

      WHERE bm.book_id = ?

      ORDER BY m.name
    `,
    )
    .all(bookId);

  const editorial = bookEditorial(book.title, book.authorName);

  res.json({
    id: book.id,

    title: book.title,

    description: selectBookDescription(editorial?.synopsis, book.description),

    author: {
      id: book.authorId,
      name: book.authorName,

      country: book.countryId
        ? {
            id: book.countryId,
            name: book.countryName,
          }
        : null,

      region: book.regionId
        ? {
            id: book.regionId,
            name: book.regionName,
          }
        : null,

      profile: authorProfileFor(book.authorName, {
        biography: book.authorBiography,
        literaryPeriod: book.authorLiteraryPeriod,
        literaryStyle: book.authorLiteraryStyle,
        influences: book.authorInfluences,
        majorThemes: book.authorMajorThemes,
        historicalContext: book.authorHistoricalContext,
        whyTheyMatter: book.authorWhyTheyMatter,
        whereToStart: book.authorWhereToStart,
      }, { biographyFallbackToLifeNote: true }),
    },

    genres,

    moods,

    content,

    editorial,

    themes,
  });
});

// NEW AUTHOR API ROUTE

app.get("/api/author/:id", (req, res) => {
  const authorId = Number(req.params.id);

  if (!Number.isInteger(authorId) || authorId <= 0) {
    return res.status(400).json({
      error: "Invalid author ID.",
    });
  }

  const author = db
    .prepare(
      `
      SELECT
        a.id,
        a.name,

        a.biography,
        a.literary_period,
        a.literary_style,
        a.influences,
        a.major_themes,
        a.historical_context,
        a.why_they_matter,
        a.where_to_start,

        c.id AS countryId,
        c.name AS countryName,

        r.id AS regionId,
        r.name AS regionName

      FROM authors a

      LEFT JOIN countries c
        ON a.country_id = c.id

      LEFT JOIN regions r
        ON c.region_id = r.id

      WHERE a.id = ?
    `,
    )
    .get(authorId);

  if (!author) {
    return res.status(404).json({
      error: "Author not found.",
    });
  }

  const books = db
    .prepare(
      `
      SELECT
        b.id,
        b.title,
        b.description

      FROM books b

      WHERE b.author_id = ?

      ORDER BY b.title
    `,
    )
    .all(authorId);

  for (const book of books) {
    book.genres = db
      .prepare(
        `
  SELECT
    g.id,
    g.name,
    g.parent_id AS parentId
  FROM genres g
  JOIN book_genres bg
    ON bg.genre_id = g.id
  WHERE bg.book_id = ?
  ORDER BY g.name
`,
      )
      .all(book.id);

    book.moods = db
      .prepare(
        `
      SELECT m.id, m.name
      FROM moods m
      JOIN book_moods bm
        ON bm.mood_id = m.id
      WHERE bm.book_id = ?
      ORDER BY m.name
    `,
      )
      .all(book.id);
  }

  res.json({
    id: author.id,

    name: author.name,

    country: author.countryId
      ? {
          id: author.countryId,
          name: author.countryName,
        }
      : null,

    region: author.regionId
      ? {
          id: author.regionId,
          name: author.regionName,
        }
      : null,

    profile: {
      ...authorProfileFor(author.name, author),
      born: authorNotes[author.name]?.born || null,
      lifeNote: authorNotes[author.name]?.lifeNote || null,
      funFacts: authorNotes[author.name]?.funFacts || [],
      factSources: authorNotes[author.name]?.factSources || [],
      signatureTerm: authorNotes[author.name]?.signatureTerm || null,
      influenceNote: authorNotes[author.name]?.influenceNote || null,
    },

    books,
  });
});

// =========================
// SKIP
// =========================

app.post('/api/skip/reset', requireAuth, writeLimiter, requireSameOrigin, (req,res) => {
  req.session.skippedBooks = [];
  req.session.save(error => error ? res.status(500).json({error:'Could not reset this set.'}) : res.json({message:'Fresh set ready.'}));
});

app.post(
  "/api/skip",
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {
    const bookId = Number(req.body.bookId);

    if (!Number.isInteger(bookId) || bookId <= 0) {
      return res.status(400).json({
        error: "Invalid book ID.",
      });
    }

    const book = db.prepare("SELECT id FROM books WHERE id = ?").get(bookId);

    if (!book) {
      return res.status(404).json({
        error: "Book not found.",
      });
    }

    req.session.skippedBooks = [
      ...new Set([...(req.session.skippedBooks || []), bookId]),
    ];

    req.session.save((error) => {
      if (error) {
        console.error(error);

        return res.status(500).json({
          error: "Could not save skipped book.",
        });
      }

      res.json({
        message: "Book skipped.",
      });
    });
  },
);

// =========================
// FEEDBACK
// =========================

app.post(
  "/api/feedback",
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {
    try {
      const bookId = Number(req.body.bookId);

      const rating = Number(req.body.rating);

      const reasonType = req.body.reasonType || "overall";

      const reasonValueId =
        req.body.reasonValueId == null ? null : Number(req.body.reasonValueId);

      if (!Number.isInteger(bookId) || bookId <= 0) {
        return res.status(400).json({
          error: "Invalid book ID.",
        });
      }

      if (![1, -1].includes(rating)) {
        return res.status(400).json({
          error: "Rating must be 1 or -1.",
        });
      }

      if (!["overall", "genre", "mood", "author"].includes(reasonType)) {
        return res.status(400).json({
          error: "Invalid feedback reason.",
        });
      }

      const book = db
        .prepare(
          `
        SELECT id, author_id
        FROM books
        WHERE id = ?
      `,
        )
        .get(bookId);

      if (!book) {
        return res.status(404).json({
          error: "Book not found.",
        });
      }

      // Prevent the same user from rating
      // the same book multiple times.
      const existingFeedback = db
        .prepare(
          `
        SELECT id
        FROM feedback
        WHERE user_id = ?
        AND book_id = ?
        LIMIT 1
      `,
        )
        .get(req.session.userId, bookId);

      if (existingFeedback) {
        return res.status(409).json({
          error: "You have already rated this book.",
        });
      }

      if (reasonType !== "overall") {
        if (!Number.isInteger(reasonValueId) || reasonValueId <= 0) {
          return res.status(400).json({
            error: "Choose a specific reason.",
          });
        }

        let valid = false;

        if (reasonType === "genre") {
          valid = !!db
            .prepare(
              `
            SELECT 1
            FROM book_genres
            WHERE book_id = ?
            AND genre_id = ?
          `,
            )
            .get(bookId, reasonValueId);
        }

        if (reasonType === "mood") {
          valid = !!db
            .prepare(
              `
            SELECT 1
            FROM book_moods
            WHERE book_id = ?
            AND mood_id = ?
          `,
            )
            .get(bookId, reasonValueId);
        }

        if (reasonType === "author") {
          valid = book.author_id === reasonValueId;
        }

        if (!valid) {
          return res.status(400).json({
            error: `That ${reasonType} does not apply to this book.`,
          });
        }
      }

      recordFeedback(
        req.session.userId,
        bookId,
        rating,
        reasonType,
        reasonValueId,
      );

      res.json({
        message: "Feedback recorded.",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: "Could not save feedback.",
      });
    }
  },
);

// =========================
// REGION / COUNTRY API
// =========================

app.get("/api/regions", (req, res) => {
  try {
    const regions = db
      .prepare(
        `
      SELECT
        id,
        name,
        description
      FROM regions
      ORDER BY name
    `,
      )
      .all();

    res.json(regions);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load regions.",
    });
  }
});

app.get("/api/countries", (req, res) => {
  try {
    const countries = db
      .prepare(
        `
      SELECT
        c.id,
        c.name,
        c.description,
        r.id AS regionId,
        r.name AS regionName
      FROM countries c
      JOIN regions r
        ON c.region_id = r.id
      ORDER BY r.name, c.name
    `,
      )
      .all();

    res.json(countries);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load countries.",
    });
  }
});

// =========================
// GENRE / MOOD API
// =========================

app.get("/api/genres", (req, res) => {
  try {
    const genres = db
      .prepare(
        `
  SELECT
    id,
    name,
    parent_id AS parentId
  FROM genres
  ORDER BY name
`,
      )
      .all();

    res.json(genres);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load genres.",
    });
  }
});

app.get("/api/moods", (req, res) => {
  try {
    const moods = db
      .prepare(
        `
      SELECT
        id,
        name
      FROM moods
      ORDER BY name
    `,
      )
      .all();

    res.json(moods);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load moods.",
    });
  }
});

// =========================
// AUTHORS API
// =========================

app.get("/api/authors", (req, res) => {
  try {
    const authors = db
      .prepare(
        `
      SELECT
        a.id,
        a.name,
        a.biography,
        a.literary_period,
        a.literary_style,
        a.influences,
        a.major_themes,
        a.historical_context,
        a.why_they_matter,
        a.where_to_start,

        c.id AS countryId,
        c.name AS countryName,

        r.id AS regionId,
        r.name AS regionName

      FROM authors a

      LEFT JOIN countries c
        ON a.country_id = c.id

      LEFT JOIN regions r
        ON c.region_id = r.id

      ORDER BY a.name
    `,
      )
      .all();

    res.json(
      authors.map((author) => ({
        id: author.id,
        name: author.name,

        country: author.countryId
          ? {
              id: author.countryId,
              name: author.countryName,
            }
          : null,

        region: author.regionId
          ? {
              id: author.regionId,
              name: author.regionName,
            }
          : null,

        profile: authorProfileFor(author.name, author, { biographyFallbackToLifeNote: true }),
      })),
    );
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load authors.",
    });
  }
});

// =========================
// START SERVER
// =========================

app.use((err, req, res, next) => {
  if (err.status === 400 || err.status === 413 || err.status === 415) {
    return res.status(err.status).json({ error: "Invalid or unsupported request body." });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong." });
});

app.listen(PORT, process.env.HOST || (process.env.DEV_AUTH_LINKS === "true" && !IS_PRODUCTION ? "localhost" : "0.0.0.0"), error => {
  if (error) {
    console.error(error.code === "EADDRINUSE"
      ? `Reader could not start: port ${PORT} is already in use. Stop the Reader process using that port, then run npm start again.`
      : `Reader could not start: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Server running on http://localhost:${PORT}`);
});
