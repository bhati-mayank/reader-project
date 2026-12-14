const assert = require('node:assert/strict');
const {test} = require('node:test');
const {once} = require('node:events');
const {mkdtempSync,rmSync} = require('node:fs');
const {tmpdir} = require('node:os');
const path = require('node:path');
const {spawn} = require('node:child_process');
const {scryptSync} = require('node:crypto');
const {DatabaseSync} = require('node:sqlite');

test('recommendation API keeps today, skip, not now and dislike separate across accounts and restart', async t => {
  const dir=mkdtempSync(path.join(tmpdir(),'reader-recommend-api-')), dbPath=path.join(dir,'reader.db');
  const probe=require('node:net').createServer(); probe.listen(0,'127.0.0.1'); await once(probe,'listening');
  const port=probe.address().port; await new Promise(resolve=>probe.close(resolve));
  const origin=`http://127.0.0.1:${port}`;
  let child,db;
  async function stop(){if(child && child.exitCode===null && child.signalCode===null){const exited=once(child,'exit');child.kill();await exited;}}
  t.after(async()=>{await stop();db?.close();rmSync(dir,{recursive:true,force:true});});
  async function start(){
    child=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{PATH:process.env.PATH,NODE_ENV:'test',HOST:'127.0.0.1',PORT:String(port),APP_URL:origin,READER_DB_PATH:dbPath,SESSION_SECRET:'isolated recommendation test secret, never use in production',SMTP_USER:'',SMTP_PASS:'',GOOGLE_CLIENT_ID:'',GOOGLE_CLIENT_SECRET:'',TRUST_PROXY:'',TWILIO_ACCOUNT_SID:'',TWILIO_AUTH_TOKEN:'',TWILIO_VERIFY_SERVICE_SID:''}});
    await new Promise((resolve,reject)=>{let output='';const timer=setTimeout(()=>reject(Error('Startup timed out: '+output)),20000);
      child.stdout.on('data',chunk=>{output+=chunk;if(output.includes('Server running')){clearTimeout(timer);resolve();}});
      child.stderr.on('data',chunk=>{output+=chunk;});child.once('error',error=>{clearTimeout(timer);reject(error);});
      child.once('exit',code=>{clearTimeout(timer);reject(Error(`Server exited ${code}: ${output}`));});});
  }
  function client(){let cookie='';return async(route,method='GET',body,expected=200,requestOrigin=origin)=>{
    const response=await fetch(origin+route,{method,headers:{Cookie:cookie,Origin:requestOrigin,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
    if(response.headers.get('set-cookie'))cookie=response.headers.get('set-cookie').split(';')[0];
    const data=response.status===204?null:await response.json();
    assert.equal(response.status,expected,`${method} ${route}: ${JSON.stringify(data)}`);return data;};}
  await start(); db=new DatabaseSync(dbPath);
  const salt='recommend-fixture-salt',password='isolated password',hash=`scrypt$${salt}$${scryptSync(password,salt,64).toString('hex')}`;
  const insert=db.prepare("INSERT INTO users (email,password_hash,email_verified_at) VALUES (?,?,datetime('now'))");
  insert.run('recommend-one@example.com',hash);insert.run('recommend-two@example.com',hash);
  const guest=client(),one=client(),two=client();
  await guest('/api/recommendation', 'GET', undefined, 401);
  await one('/api/login','POST',{email:'recommend-one@example.com',password});
  await two('/api/login','POST',{email:'recommend-two@example.com',password});
  await one('/api/recommendation?effort=invalid','GET',undefined,400);
  await one('/api/recommendation?moodId=999999','GET',undefined,400);
  const moodId=db.prepare('SELECT id FROM moods ORDER BY id LIMIT 1').get().id;
  const today=await one(`/api/recommendation?moodId=${moodId}`);
  if (!today.contextMessage) assert(today.choices.every(choice=>choice.reasons.some(reason=>reason.includes('mood you chose today'))));
  const lighter=await one('/api/recommendation?effort=lighter');
  if (!lighter.contextMessage) assert(lighter.choices.every(choice=>choice.difficulty),'lighter choices need a specific reading note');
  const first=(await one('/api/recommendation')).choices[0];
  assert(first.reasons.length && first.label);
  const genreId=db.prepare('SELECT genre_id AS id FROM book_genres WHERE book_id=? LIMIT 1').get(first.id).id;
  await one('/api/preferences','POST',{genreIds:[genreId],authorIds:[],moodIds:[]});
  assert.deepEqual((await one('/api/preferences')).genreIds,[genreId]);
  assert.deepEqual((await two('/api/preferences')).genreIds,[]);
  await one('/api/skip','POST',{bookId:first.id});
  assert.notEqual((await one('/api/recommendation')).choices[0].id,first.id);
  await one('/api/skip/reset','POST');
  assert.equal((await one('/api/recommendation')).choices[0].id,first.id);
  await one(`/api/not-now/${first.id}`,'PUT',undefined,403,'https://other.example');
  await one(`/api/not-now/${first.id}`,'PUT');
  assert.notEqual((await one('/api/recommendation')).choices[0].id,first.id);
  assert.equal((await two('/api/recommendation')).choices[0].id,first.id);
  assert.deepEqual((await one('/api/not-now')).books.map(book=>book.id),[first.id]);
  assert.deepEqual((await two('/api/not-now')).books,[]);
  await stop();await start();
  assert.notEqual((await one('/api/recommendation')).choices[0].id,first.id,'deferral survives restart');
  assert.deepEqual((await one('/api/not-now')).books.map(book=>book.id),[first.id]);
  assert.deepEqual((await one('/api/preferences')).genreIds,[genreId],'selected interests survive restart');
  await two(`/api/not-now/${first.id}`,'DELETE',undefined,204);
  assert.notEqual((await one('/api/recommendation')).choices[0].id,first.id,'another account cannot remove deferral');
  await one(`/api/not-now/${first.id}`,'DELETE',undefined,204);
  assert.deepEqual((await one('/api/not-now')).books,[]);
  assert.equal((await one('/api/recommendation')).choices[0].id,first.id);
  await one('/api/feedback','POST',{bookId:first.id,rating:-1,reasonType:'overall'});
  assert.notEqual((await one('/api/recommendation')).choices[0].id,first.id,'dislike remains excluded');
  const scoreBefore=db.prepare('SELECT score FROM user_genre_interest WHERE user_id=(SELECT id FROM users WHERE email=?) AND genre_id=?').get('recommend-one@example.com',genreId).score;
  await one('/api/preferences','POST',{genreIds:[],authorIds:[],moodIds:[]});
  const scoreAfter=db.prepare('SELECT score FROM user_genre_interest WHERE user_id=(SELECT id FROM users WHERE email=?) AND genre_id=?').get('recommend-one@example.com',genreId).score;
  assert.equal(scoreAfter,scoreBefore-1,'editing explicit interests preserves feedback contribution');
  assert.deepEqual((await one('/api/preferences')).genreIds,[]);
});
