const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('../db/catalog');

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(fs.readFileSync(path.join(__dirname, '../db/schema.sql'), 'utf8'));
  db.function('reader_normalize', { deterministic: true }, catalog.normalize);
  db.function('reader_catalog_description', { deterministic: true }, (title, author, description) => description || '');
  db.exec(`INSERT INTO regions(id,name) VALUES(1,'Latin America'),(2,'Europe');
    INSERT INTO countries(id,name,region_id) VALUES(1,'Chile',1),(2,'France',2);
    INSERT INTO authors(id,name,country_id) VALUES(1,'Roberto Bolaño',1),(2,'Albert Camus',2);
    INSERT INTO genres(id,name) VALUES(1,'Fiction'),(2,'Poetry');
    INSERT INTO moods(id,name) VALUES(1,'Dark'),(2,'Hopeful');`);
  const insert = db.prepare('INSERT INTO books(id,title,author_id,description) VALUES(?,?,?,?)');
  for (let id=1; id<=55; id++) {
    insert.run(id, `Book ${String(id).padStart(2,'0')}`, id%2 ? 1:2, id===1 ? 'A café and memory' : 'Story');
    db.prepare('INSERT INTO book_genres VALUES(?,?)').run(id,id%2?1:2);
    db.prepare('INSERT INTO book_moods VALUES(?,?)').run(id,id%3?1:2);
  }
  return query => catalog(db, query, 'SELECT b.id,b.title,a.name AS authorName');
}

test('catalogue pages are bounded, disjoint and stable', t => {
  const run=fixture(t), first=run({}), second=run({page:'2'}), last=run({page:'999'});
  assert.equal(first.total,55); assert.equal(first.pageSize,24); assert.equal(first.pages,3);
  assert.equal(first.books.length,24); assert.equal(second.books.length,24); assert.equal(last.books.length,7);
  assert.equal(last.page,3); assert.equal(new Set([...first.books,...second.books].map(b=>b.id)).size,48);
});
test('search ignores accents and capitals and treats SQL metacharacters literally', t => {
  const run=fixture(t);
  assert.equal(run({q:'BOLANO'}).total,28);
  assert.equal(run({q:'CAFE'}).total,1);
  for(const q of ["' OR 1=1 --",'%', '_']) assert.equal(run({q}).total, q==='%'||q==='_' ? 55 : 0);
  assert.equal(run({q:'no such title'}).total,0);
});
test('different filter groups intersect, alternatives within a group combine', t => {
  const run=fixture(t), result=run({genres:'Fiction',moods:'Dark',region:'1',country:'1',author:'1'});
  assert.equal(result.total,19); assert.ok(result.books.every(b=>b.id%2 && b.id%3));
  assert.equal(run({genres:'Fiction,Poetry',moods:'Dark,Hopeful'}).total,55);
  assert.equal(run({author:'1',country:'2'}).total,0);
  assert.equal(run({genres:'fiction',q:'bolano'}).total,28);
});
test('sorts use stable title and author ordering', t => {
  const run=fixture(t);
  assert.equal(run({sort:'title-desc'}).books[0].id,55);
  assert.equal(run({sort:'author'}).books[0].authorName,'Albert Camus');
});
test('invalid paging, arrays, filters and injection-like sorts are rejected', t => {
  const run=fixture(t);
  for(const query of [{page:'0'},{page:'1.5'},{page:'Infinity'},{sort:'title; DROP TABLE books'},{genres:'unknown'},{country:'1 OR 1=1'},{q:['x']},{q:'x'.repeat(301)}])
    assert.throws(()=>run(query), e=>e.status===400);
  assert.equal(run({}).total,55);
});
