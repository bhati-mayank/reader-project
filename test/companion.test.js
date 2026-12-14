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

test('companion uses real catalogue routes and keeps personal answers account-owned', async t => {
  const dir = mkdtempSync(path.join(tmpdir(), 'reader-companion-'));
  const dbPath = path.join(dir, 'reader.db');
  const probe = createServer(); probe.listen(0, '127.0.0.1'); await once(probe, 'listening');
  const origin = `http://127.0.0.1:${probe.address().port}`;
  await new Promise(resolve => probe.close(resolve));
  let server, db;
  async function stop() { if (server && server.exitCode === null && server.signalCode === null) { const done=once(server,'exit'); server.kill(); await done; } }
  t.after(async () => { await stop(); db?.close(); rmSync(dir, {recursive:true,force:true}); });
  async function start() {
    server=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{
      PATH:process.env.PATH,NODE_ENV:'test',HOST:'127.0.0.1',PORT:new URL(origin).port,APP_URL:origin,READER_DB_PATH:dbPath,
      SMTP_USER:'',SMTP_PASS:'',GOOGLE_CLIENT_ID:'',GOOGLE_CLIENT_SECRET:'',TRUST_PROXY:'',
      TWILIO_ACCOUNT_SID:'',TWILIO_AUTH_TOKEN:'',TWILIO_VERIFY_SERVICE_SID:'',
    }});
    await new Promise((resolve,reject) => {let output=''; const timer=setTimeout(()=>reject(Error(output)),20000);
      server.stdout.on('data',chunk=>{output+=chunk;if(output.includes('Server running')){clearTimeout(timer);resolve();}});
      server.stderr.on('data',chunk=>{output+=chunk;});
      server.once('error',error=>{clearTimeout(timer);reject(error);});
      server.once('exit',code=>{clearTimeout(timer);reject(Error(`Server exited ${code}: ${output}`));});
    });
  }
  function client() {let cookie=''; return async (question, extra={},expected=200) => {
    const response=await fetch(origin+'/api/companion/ask',{method:'POST',headers:{Cookie:cookie,Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({question,...extra})});
    if(response.headers.get('set-cookie'))cookie=response.headers.get('set-cookie').split(';')[0];
    const data=await response.json(); assert.equal(response.status,expected,JSON.stringify(data)); return data;
  };}
  await start(); db=new DatabaseSync(dbPath);
  const guest=client();
  const page=await fetch(origin+'/companion'); assert.equal(page.status,200); assert((await page.text()).includes('Ask Reader'));
  const morrison=await guest('Is Toni Morrison in Reader?');
  assert.equal(morrison.kind,'author'); assert(morrison.links.some(item=>item.href==='/trails/toni-morrison'));
  const beloved=await guest('Do you have Beloved?');
  const belovedId=db.prepare("SELECT b.id FROM books b JOIN authors a ON a.id=b.author_id WHERE b.title='Beloved' AND a.name='Toni Morrison'").get().id;
  assert(beloved.links.some(item=>item.href===`/book/${belovedId}`));
  assert.equal((await guest('Is Unknown Example Writer in Reader library?')).kind,'not-found');
  assert.equal((await guest('Do you have mystery books?')).links[0].href,'/books?genres=Mystery#discover');
  assert.equal((await guest('How should I approach N.K. Jemisin?')).steps[0].title,'The Fifth Season');
  assert.equal((await guest('Explain chapter 3 of Beloved')).kind,'reading-help');
  assert.equal((await guest('Explain chapter 3',{bookId:belovedId})).kind,'reading-help');
  assert.equal((await guest('Is Unknown Example Writer in Reader library?',{bookId:belovedId})).kind,'not-found');
  assert.equal((await guest('How do I resume reading?')).kind,'guide');
  assert.equal((await guest('Where are my saved books?')).requiresLogin,true);
  await guest('',{},400); await guest('x'.repeat(241),{},400);
  await guest('Hello',{bookId:'1'},400);

  const salt='companion-fixture-salt', password='companion fixture password';
  const hash=`scrypt$${salt}$${scryptSync(password,salt,64).toString('hex')}`;
  db.prepare("INSERT INTO users (email,password_hash,email_verified_at) VALUES (?,?,datetime('now'))").run('guide-one@example.com',hash);
  db.prepare("INSERT INTO users (email,password_hash,email_verified_at) VALUES (?,?,datetime('now'))").run('guide-two@example.com',hash);
  async function login(email) {
    const response=await fetch(origin+'/api/login',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({email,password})});
    assert.equal(response.status,200); return response.headers.get('set-cookie').split(';')[0];
  }
  const cookieOne=await login('guide-one@example.com');
  const cookieTwo=await login('guide-two@example.com');
  async function privateAsk(cookie,question) {const response=await fetch(origin+'/api/companion/ask',{method:'POST',headers:{Origin:origin,Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify({question})});assert.equal(response.status,200);return response.json();}
  const idOne=db.prepare("SELECT id FROM users WHERE email='guide-one@example.com'").get().id;
  db.prepare('INSERT INTO user_tbr(user_id,book_id) VALUES(?,?)').run(idOne,belovedId);
  db.prepare("INSERT INTO reading_checkpoints(user_id,book_id,position_type,position_value,edition) VALUES(?,?,?,?,?)").run(idOne,belovedId,'chapter','Chapter 3','');
  const saved=await privateAsk(cookieOne,'Where are my saved books?');
  assert(saved.links.some(item=>item.href===`/book/${belovedId}`));
  assert(!JSON.stringify(await privateAsk(cookieTwo,'Where are my saved books?')).includes('Beloved'));
  const reading=await privateAsk(cookieOne,'Where are my checkpoints?');
  assert(reading.links.some(item=>item.href===`/book/${belovedId}#reading-checkpoint`));
  assert(!JSON.stringify(await privateAsk(cookieTwo,'Where are my checkpoints?')).includes('Chapter 3'));
  assert(!JSON.stringify(await guest('Where are my checkpoints?')).includes('Chapter 3'));
  await stop(); await start();
  assert((await privateAsk(cookieOne,'Where are my saved books?')).links.some(item=>item.href===`/book/${belovedId}`));
  const logout=await fetch(origin+'/api/logout',{method:'POST',headers:{Origin:origin,Cookie:cookieOne}});
  assert.equal(logout.status,200);
  const expired=await privateAsk(cookieOne,'Where are my saved books?');
  assert.equal(expired.requiresLogin,true);
  assert(!JSON.stringify(expired).includes('Beloved'));
});
