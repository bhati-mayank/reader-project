const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { createServer } = require('node:net');
const { DatabaseSync } = require('node:sqlite');
const { scryptSync } = require('node:crypto');

test('literary trails stay public while checkpoint progress stays account-owned', async t => {
  const dir = mkdtempSync(path.join(tmpdir(), 'reader-trails-'));
  const dbPath = path.join(dir, 'reader.db');
  const probe = createServer(); probe.listen(0, '127.0.0.1'); await once(probe, 'listening');
  const origin = `http://127.0.0.1:${probe.address().port}`;
  await new Promise(resolve => probe.close(resolve));
  let server, db;
  async function stop() { if (server && server.exitCode === null && server.signalCode === null) { const done = once(server, 'exit'); server.kill(); await done; } }
  t.after(async () => { await stop(); db?.close(); rmSync(dir, { recursive:true, force:true }); });
  async function start() {
    server = spawn(process.execPath, ['server.js'], { cwd:path.join(__dirname, '..'), env: {
      PATH:process.env.PATH, NODE_ENV:'test', HOST:'127.0.0.1', PORT:new URL(origin).port, APP_URL:origin, READER_DB_PATH:dbPath,
      SMTP_USER:'', SMTP_PASS:'', GOOGLE_CLIENT_ID:'', GOOGLE_CLIENT_SECRET:'', TRUST_PROXY:'',
      TWILIO_ACCOUNT_SID:'', TWILIO_AUTH_TOKEN:'', TWILIO_VERIFY_SERVICE_SID:'',
    } });
    await new Promise((resolve,reject) => { let output=''; const timer=setTimeout(()=>reject(Error(output)),20000);
      server.stdout.on('data', chunk => { output+=chunk; if (output.includes('Server running')) { clearTimeout(timer); resolve(); } });
      server.stderr.on('data', chunk => { output+=chunk; });
      server.once('error', error => { clearTimeout(timer); reject(error); });
      server.once('exit', code => { clearTimeout(timer); reject(Error(`Server exited ${code}: ${output}`)); });
    });
  }
  function client() { let cookie=''; return async (route, method='GET', body, expected=200) => {
    const response = await fetch(origin+route, { method, headers:{Cookie:cookie, Origin:origin, ...(body ? {'Content-Type':'application/json'} : {})}, ...(body ? {body:JSON.stringify(body)} : {}) });
    if (response.headers.get('set-cookie')) cookie=response.headers.get('set-cookie').split(';')[0];
    const data=response.status===204 ? null : await response.json();
    assert.equal(response.status, expected, `${route}: ${JSON.stringify(data)}`);
    return data;
  }; }
  await start(); db = new DatabaseSync(dbPath);
  const guest=client(), one=client(), two=client();
  const { trails } = await guest('/api/trails');
  assert.deepEqual(trails.map(trail=>trail.kind), ['Author','Theme','Entry point','Region']);
  assert(trails.every(trail => trail.stepCount >= 3 && trail.audience && trail.introduction));
  const publicTrails=[];
  for (const summary of trails) {
    const { trail } = await guest(`/api/trails/${summary.slug}`);
    assert.equal(trail.steps.length, summary.stepCount);
    assert(trail.alternatives.length);
    assert(!JSON.stringify(trail).includes('checkpoint'));
    for (const step of [...trail.steps, ...trail.alternatives]) {
      const book=db.prepare('SELECT b.title, a.name AS author FROM books b JOIN authors a ON a.id=b.author_id WHERE b.id=?').get(step.bookId);
      assert.equal(step.book.title, book?.title);
      assert.equal(step.book.author, book?.author);
      assert(step.reason && step.source.url.startsWith('https://'));
    }
    assert(trail.steps.every(step=>step.connection));
    publicTrails.push(trail);
  }
  await guest('/api/trails/unknown', 'GET', undefined, 404);
  await guest('/api/reading', 'GET', undefined, 401);
  const salt='trail-test-salt', password='trail test password';
  const hash=`scrypt$${salt}$${scryptSync(password,salt,64).toString('hex')}`;
  db.prepare("INSERT INTO users (email,password_hash,email_verified_at) VALUES (?,?,datetime('now'))").run('trail-one@example.com',hash);
  db.prepare("INSERT INTO users (email,password_hash,email_verified_at) VALUES (?,?,datetime('now'))").run('trail-two@example.com',hash);
  await one('/api/login','POST',{email:'trail-one@example.com',password});
  await two('/api/login','POST',{email:'trail-two@example.com',password});
  const bookId=publicTrails[2].steps[0].bookId;
  await one(`/api/reading/${bookId}`,'PUT',{positionType:'chapter',positionValue:'Chapter 3',edition:''},201);
  assert.deepEqual((await two('/api/reading')).books,[]);
  assert.equal((await one('/api/reading')).books[0].bookId,bookId);
  assert.deepEqual((await one(`/api/trails/${publicTrails[2].slug}`)).trail,publicTrails[2]);
  assert.deepEqual((await two(`/api/trails/${publicTrails[2].slug}`)).trail,publicTrails[2]);
  await stop(); await start();
  assert.equal((await one('/api/reading')).books[0].positionValue,'Chapter 3');
  assert.deepEqual((await guest(`/api/trails/${publicTrails[2].slug}`)).trail,publicTrails[2]);
});
