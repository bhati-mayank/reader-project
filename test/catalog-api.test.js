const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');

test('books HTTP contract, validation, compact index and related results', async t => {
  const probe=require('node:net').createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');
  const port=probe.address().port;await new Promise(resolve=>probe.close(resolve));
  const child=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{PATH:process.env.PATH,NODE_ENV:'test',HOST:'127.0.0.1',PORT:String(port),APP_URL:`http://127.0.0.1:${port}`,READER_DB_PATH:':memory:',SESSION_SECRET:'isolated catalogue test secret'}});
  t.after(async()=>{if(child.exitCode===null && child.signalCode===null){const exit=once(child,'exit');child.kill();await exit;}});
  await new Promise((resolve,reject)=>{
    let output='';const timer=setTimeout(()=>reject(Error(output||'Startup timed out')),20000);
    child.stdout.on('data',chunk=>{output+=chunk;if(output.includes('Server running')){clearTimeout(timer);resolve();}});
    child.stderr.on('data',chunk=>output+=chunk);child.once('error',reject);
    child.once('exit',()=>{clearTimeout(timer);reject(Error(output));});
  });
  const get=async route=>{const response=await fetch(`http://127.0.0.1:${port}${route}`);return [response,await response.json()];};
  const [response,first]=await get('/api/books');assert.equal(response.status,200);assert.equal(first.books.length,24);assert.ok(first.total>24);assert.equal(first.pageSize,24);
  const [,next]=await get('/api/books?page=2');assert.equal(next.page,2);assert.ok(next.books.every(book=>!first.books.some(other=>other.id===book.id)));
  const [,accent]=await get('/api/books?q=Bolano');assert.ok(accent.total>0);assert.ok(accent.books.some(b=>b.author.name.includes('Bolaño')));
  const phrase=first.books[0].description.split(/\s+/).slice(-6).join(' ');
  const [,descriptionMatch]=await get('/api/books?q='+encodeURIComponent(phrase));
  assert.ok(descriptionMatch.books.some(book=>book.id===first.books[0].id),'Search includes the description actually displayed on the card');
  for(const query of ['page=0','sort=__proto__','genres=unknown','author=abc','q=a&q=b'])assert.equal((await get('/api/books?'+query))[0].status,400,query);
  const [,index]=await get('/api/catalog-index');assert.equal(index.length,first.total);assert.ok(!('description' in index[0]));
  const [,related]=await get(`/api/book/${first.books[0].id}/related`);assert.equal(related.length,3);assert.ok(related.every(b=>b.id!==first.books[0].id));
});
