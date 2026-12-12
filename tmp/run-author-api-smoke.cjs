const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const { spawn } = require('node:child_process');

const root = process.cwd();
const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'reader-api-smoke-'));
fs.cpSync(path.join(root, 'db'), path.join(fixture, 'db'), { recursive: true });
fs.cpSync(path.join(root, 'public'), path.join(fixture, 'public'), { recursive: true });
fs.copyFileSync(path.join(root, 'server.js'), path.join(fixture, 'server.js'));

function reservePort() {
  return new Promise((resolve, reject) => {
    const listener = net.createServer();
    listener.once('error', reject);
    listener.listen(0, '127.0.0.1', () => {
      const port = listener.address().port;
      listener.close(error => error ? reject(error) : resolve(port));
    });
  });
}

async function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

(async () => {
  const port = await reservePort();
  const errors = [];
  const server = spawn(process.execPath, [path.join(fixture, 'server.js')], {
    cwd: fixture,
    env: { ...process.env, PORT: String(port), NODE_PATH: path.join(root, 'node_modules') },
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  server.stderr.on('data', chunk => errors.push(chunk.toString()));
  try {
    let response;
    for (let attempt = 0; attempt < 60; attempt++) {
      if (server.exitCode !== null) throw new Error(`Server exited: ${errors.join('')}`);
      try {
        response = await fetch(`http://127.0.0.1:${port}/api/authors`);
        if (response.ok) break;
      } catch {}
      await sleep(250);
    }
    assert(response?.ok, `Author API did not become ready: ${errors.join('')}`);
    const authors = await response.json();
    const subramani = authors.find(author => author.name === 'Subramani');
    assert(subramani, 'Subramani missing from author directory');
    assert.match(subramani.profile.biography, /Indo-Fijian writer/);
    assert.match(subramani.profile.literaryPeriod, /Indo-Fijian and Pacific/);
    assert.match(subramani.profile.literaryStyle, /Experimental short fiction/);
    assert.match(subramani.profile.majorThemes, /Indenture and its afterlives/);
    assert.match(subramani.profile.whyTheyMatter, /influential Indo-Fijian prose writer/);
    assert.match(subramani.profile.whereToStart, /The Fantasy Eaters/);

    const detail = await fetch(`http://127.0.0.1:${port}/api/author/${subramani.id}`).then(r => r.json());
    assert.equal(detail.profile.biography, null, 'Generic placeholder biography should be filtered');
    assert.match(detail.profile.historicalContext, /multilingual society/);
    assert.match(detail.profile.lifeNote, /Indo-Fijian writer/);

    const books = await fetch(`http://127.0.0.1:${port}/api/books`).then(r => r.json());
    const leopard = books.find(book => book.title === 'The Leopard');
    assert(leopard, 'The Leopard missing from book catalog');
    assert.match(leopard.description, /Sicilian prince/);
    assert(!/^A widely read work by/i.test(leopard.description));

    console.log(JSON.stringify({
      authorDirectory: 'supplemental profile fields visible',
      authorDetail: 'generic placeholder filtered; life and context visible',
      bookDetail: 'specific synopsis visible',
      authors: authors.length,
      books: books.length,
    }, null, 2));
  } finally {
    server.kill();
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
