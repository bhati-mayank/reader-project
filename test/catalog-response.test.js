const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readerCatalogPage } = require('../public/catalog-controls');

test('an old server response explains that Reader needs restarting', () => {
  assert.throws(() => readerCatalogPage([{id:1,title:'Old response'}]), /Restart the local Reader server/);
});

test('invalid pages are rejected before the catalogue renderer receives them', () => {
  const empty={books:[],total:0,page:1,pages:0,pageSize:24};
  for (const value of [null, {}, {...empty,books:undefined}, {...empty,total:-1},
    {...empty,page:0}, {...empty,pages:NaN}, {...empty,pageSize:12}, {...empty,books:[null]}]) {
    assert.throws(()=>readerCatalogPage(value),/invalid book response/);
  }
});

test('valid populated and empty pages retain their results and pagination', () => {
  for(const page of [{books:[],total:0,page:1,pages:0,pageSize:24},
    {books:[{id:1,title:'Book',author:{id:1,name:'Author'}}],total:25,page:2,pages:2,pageSize:24}]) {
    assert.equal(readerCatalogPage(page),page);
  }
});
