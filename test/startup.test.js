const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');

test('an occupied port reports startup failure instead of false success', async t => {
  const listener=require('node:net').createServer();
  listener.listen(0,'127.0.0.1');await once(listener,'listening');
  t.after(()=>new Promise(resolve=>listener.close(resolve)));
  const port=listener.address().port;
  const child=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{
    PATH:process.env.PATH,NODE_ENV:'test',HOST:'127.0.0.1',PORT:String(port),
    APP_URL:`http://127.0.0.1:${port}`,READER_DB_PATH:':memory:',SESSION_SECRET:'isolated startup regression test'
  }});
  t.after(()=>{if(child.exitCode===null && child.signalCode===null)child.kill();});
  let output='',errors='';
  child.stdout.on('data',chunk=>output+=chunk);child.stderr.on('data',chunk=>errors+=chunk);
  const timer=setTimeout(()=>child.kill(),15000);t.after(()=>clearTimeout(timer));
  const [code]=await once(child,'exit');
  assert.equal(code,1,errors);
  assert.match(errors,new RegExp(`port ${port} is already in use`));
  assert.doesNotMatch(output,/Server running/);
});
