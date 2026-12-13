const assert = require('node:assert/strict');
const { test } = require('node:test');
const { once } = require('node:events');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { scryptSync } = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

test('personal TBR saves, ownership, rolling, and persistence', async t => {
  const directory = mkdtempSync(path.join(tmpdir(), 'reader-tbr-'));
  const dbPath = path.join(directory, 'reader.db');
  const probe = require('node:net').createServer();
  probe.listen(0, '127.0.0.1'); await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const origin = `http://127.0.0.1:${port}`;
  let child, db;
  async function stop() {
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    const exited = once(child, 'exit'); child.kill(); await exited;
  }
  t.after(async () => { await stop(); db?.close(); rmSync(directory, { recursive: true, force: true }); });
  async function start() {
    child = spawn(process.execPath, ['server.js'], {
      cwd: path.join(__dirname, '..'),
      env: { PATH: process.env.PATH, NODE_ENV: 'test', HOST: '127.0.0.1', PORT: String(port),
        APP_URL: origin, READER_DB_PATH: dbPath, SESSION_SECRET: 'isolated tbr test secret, never use in production',
        SMTP_USER: '', SMTP_PASS: '', GOOGLE_CLIENT_ID: '', GOOGLE_CLIENT_SECRET: '', TRUST_PROXY: '',
        TWILIO_ACCOUNT_SID: '', TWILIO_AUTH_TOKEN: '', TWILIO_VERIFY_SERVICE_SID: '' },
    });
    await new Promise((resolve, reject) => {
      let output = '';
      const timeout = setTimeout(() => reject(Error('Server startup timed out: ' + output)), 20000);
      child.stdout.on('data', chunk => { output += chunk; if (output.includes('Server running')) { clearTimeout(timeout); resolve(); } });
      child.stderr.on('data', chunk => { output += chunk; });
      child.once('error', error => { clearTimeout(timeout); reject(error); });
      child.once('exit', code => { clearTimeout(timeout); reject(Error(`Server exited ${code}: ${output}`)); });
    });
  }
  function client() {
    let cookie = '';
    return async (route, method = 'GET', body, expected = 200, requestOrigin = origin) => {
      const response = await fetch(origin + route, { method, headers: { Cookie: cookie, Origin: requestOrigin,
        ...(body ? { 'Content-Type': 'application/json' } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
      if (response.headers.get('set-cookie')) cookie = response.headers.get('set-cookie').split(';')[0];
      const data = response.status === 204 ? null : await response.json();
      assert.equal(response.status, expected, `${method} ${route}: ${JSON.stringify(data)}`);
      if (route.startsWith('/api/tbr')) assert.equal(response.headers.get('cache-control'), 'no-store');
      return data;
    };
  }
  await start();
  db = new DatabaseSync(dbPath);
  const password = 'an isolated test password', salt = 'tbr-fixture-salt';
  const passwordHash = `scrypt$${salt}$${scryptSync(password, salt, 64).toString('hex')}`;
  const insert = db.prepare("INSERT INTO users (email, password_hash, email_verified_at) VALUES (?, ?, datetime('now'))");
  insert.run('tbr-one@example.com', passwordHash); insert.run('tbr-two@example.com', passwordHash);
  const [first, second, third] = db.prepare('SELECT id FROM books ORDER BY id LIMIT 3').all().map(b => b.id);
  const guest = client(), one = client(), two = client();
  for (const [route, method] of [['/api/tbr','GET'],[`/api/tbr/${first}`,'PUT'],[`/api/tbr/${first}`,'DELETE'],['/api/tbr/roll','POST']]) await guest(route, method, undefined, 401);
  await one('/api/login', 'POST', { email: 'tbr-one@example.com', password });
  await two('/api/login', 'POST', { email: 'tbr-two@example.com', password });
  assert.deepEqual((await one('/api/tbr')).books, []);
  await one('/api/tbr/roll', 'POST', undefined, 409);
  for (const id of ['0','-1','abc','1.5','9007199254740992']) await one(`/api/tbr/${id}`, 'PUT', undefined, 400);
  await one('/api/tbr/999999999', 'PUT', undefined, 404);
  await one(`/api/tbr/${first}`, 'PUT', undefined, 403, 'https://other.example');
  await one(`/api/tbr/${first}`, 'PUT', undefined, 201);
  const savedAt = (await one('/api/tbr')).books[0].savedAt;
  await one(`/api/tbr/${first}`, 'PUT');
  assert.equal((await one('/api/tbr')).books.length, 1);
  assert.equal((await one('/api/tbr')).books[0].savedAt, savedAt);
  assert.equal((await one('/api/tbr/roll', 'POST')).book.id, first);
  assert.deepEqual((await two('/api/tbr')).books, []);
  await two(`/api/tbr/${first}`, 'DELETE', undefined, 204);
  assert.equal((await one('/api/tbr')).books.length, 1);
  await one(`/api/tbr/${second}`, 'PUT', undefined, 201);
  await two(`/api/tbr/${third}`, 'PUT', undefined, 201);
  for (let i = 0; i < 20; i++) {
    assert([first,second].includes((await one('/api/tbr/roll','POST')).book.id));
    assert.equal((await two('/api/tbr/roll','POST')).book.id, third);
  }
  assert.equal((await one('/api/tbr')).books.length, 2, 'Rolling must not remove books');
  for (const table of ['feedback','user_genre_interest','user_author_interest','user_mood_interest']) assert.equal(db.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n, 0);
  await stop(); await start();
  assert.equal((await one('/api/tbr')).books.length, 2, 'Saved list and session survive restart');
  await one(`/api/tbr/${first}`, 'DELETE', undefined, 204);
  assert.equal((await one('/api/tbr/roll', 'POST')).book.id, second);
  await one(`/api/tbr/${second}`, 'DELETE', undefined, 204);
  await one(`/api/tbr/${second}`, 'DELETE', undefined, 204);
  await one('/api/tbr/roll', 'POST', undefined, 409);
  assert.equal((await two('/api/tbr')).books.length, 1);
});
