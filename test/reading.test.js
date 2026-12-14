const assert = require('node:assert/strict');
const { test } = require('node:test');
const { once } = require('node:events');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { scryptSync } = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

test('reading checkpoints are private, editable, separate from TBR and survive restart', async t => {
  const directory = mkdtempSync(path.join(tmpdir(), 'reader-checkpoint-'));
  const dbPath = path.join(directory, 'reader.db');
  const probe = require('node:net').createServer();
  probe.listen(0, '127.0.0.1'); await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const origin = `http://127.0.0.1:${port}`;
  let child, db;
  async function stop() { if (child && child.exitCode === null && child.signalCode === null) { const exited = once(child, 'exit'); child.kill(); await exited; } }
  t.after(async () => { await stop(); db?.close(); rmSync(directory, { recursive: true, force: true }); });
  async function start() {
    child = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: {
      PATH: process.env.PATH, NODE_ENV: 'test', HOST: '127.0.0.1', PORT: String(port), APP_URL: origin,
      READER_DB_PATH: dbPath, SESSION_SECRET: 'isolated checkpoint test secret, never use in production',
      SMTP_USER: '', SMTP_PASS: '', GOOGLE_CLIENT_ID: '', GOOGLE_CLIENT_SECRET: '', TRUST_PROXY: '',
      TWILIO_ACCOUNT_SID: '', TWILIO_AUTH_TOKEN: '', TWILIO_VERIFY_SERVICE_SID: '' } });
    await new Promise((resolve, reject) => {
      let output = ''; const timer = setTimeout(() => reject(Error('Server startup timed out: ' + output)), 20000);
      child.stdout.on('data', chunk => { output += chunk; if (output.includes('Server running')) { clearTimeout(timer); resolve(); } });
      child.stderr.on('data', chunk => { output += chunk; });
      child.once('error', error => { clearTimeout(timer); reject(error); });
      child.once('exit', code => { clearTimeout(timer); reject(Error(`Server exited ${code}: ${output}`)); });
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
      if (route.startsWith('/api/reading')) assert.equal(response.headers.get('cache-control'), 'no-store');
      return data;
    };
  }
  await start(); db = new DatabaseSync(dbPath);
  const password = 'isolated password', salt = 'checkpoint-fixture-salt';
  const hash = `scrypt$${salt}$${scryptSync(password, salt, 64).toString('hex')}`;
  const insert = db.prepare("INSERT INTO users (email, password_hash, email_verified_at) VALUES (?, ?, datetime('now'))");
  insert.run('one@example.com', hash); insert.run('two@example.com', hash);
  const bookId = db.prepare('SELECT id FROM books ORDER BY id LIMIT 1').get().id;
  const guest = client(), one = client(), two = client();
  await guest('/api/reading', 'GET', undefined, 401);
  await guest(`/api/reading/${bookId}`, 'PUT', {positionType:null, positionValue:'', edition:''}, 401);
  await one('/api/login', 'POST', {email:'one@example.com',password});
  await two('/api/login', 'POST', {email:'two@example.com',password});
  assert.deepEqual((await one('/api/reading')).books, []);
  await one(`/api/reading/${bookId}`, 'PUT', {positionType:null,positionValue:'',edition:''}, 403, 'https://other.example');
  for (const [positionType, positionValue] of [['page','0'],['page','2.5'],['chapter',''],['section','x'.repeat(121)]]) {
    await one(`/api/reading/${bookId}`, 'PUT', {positionType,positionValue,edition:''}, 400);
  }
  await one('/api/reading/999999999', 'PUT', {positionType:null,positionValue:'',edition:''}, 404);
  let checkpoint = (await one(`/api/reading/${bookId}`, 'PUT', {positionType:null,positionValue:'',edition:''}, 201)).checkpoint;
  assert.equal(checkpoint.positionType, null);
  assert.equal(checkpoint.edition, null);
  assert.equal((await two(`/api/reading/${bookId}`)).checkpoint, null);
  checkpoint = (await one(`/api/reading/${bookId}`, 'PUT', {positionType:'page',positionValue:'42',edition:'My 2018 paperback'})).checkpoint;
  assert.equal(checkpoint.positionValue, '42');
  assert.equal(checkpoint.edition, 'My 2018 paperback');
  checkpoint = (await one(`/api/reading/${bookId}`, 'PUT', {positionType:'section',positionValue:'Part II',edition:''})).checkpoint;
  assert.equal(checkpoint.positionValue, 'Part II');
  assert.equal(checkpoint.edition, null);
  assert.equal((await one('/api/reading')).books.length, 1);
  assert.deepEqual((await one('/api/tbr')).books, []);
  await stop(); await start();
  assert.equal((await one(`/api/reading/${bookId}`)).checkpoint.positionValue, 'Part II');
  await two(`/api/reading/${bookId}`, 'DELETE', undefined, 204);
  assert.equal((await one('/api/reading')).books.length, 1);
  await one(`/api/reading/${bookId}`, 'DELETE', undefined, 204);
  assert.deepEqual((await one('/api/reading')).books, []);
});
