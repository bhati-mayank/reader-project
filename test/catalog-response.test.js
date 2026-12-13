const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readerCatalogPage, readerCatalogOptions } = require('../public/catalog-controls');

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

test('preference and catalogue options include country and region lists together', async () => {
  const responses={
    '/api/options':{genres:[{id:1,name:'Adventure'}],moods:[],authors:[]},
    '/api/regions':[{id:36,name:'Asia'}],
    '/api/countries':[{id:72,name:'India',regionId:36}]
  };
  const requested=[];
  const result=await readerCatalogOptions(async path=>{requested.push(path);return responses[path];});
  assert.deepEqual(requested.sort(),Object.keys(responses).sort());
  assert.deepEqual(result.countries,responses['/api/countries']);
  assert.deepEqual(result.regions,responses['/api/regions']);
  assert.deepEqual(result.genres,responses['/api/options'].genres);
});

test('missing country options are reported as a load failure rather than an empty list', async () => {
  await assert.rejects(readerCatalogOptions(async path=>path==='/api/options'
    ? {genres:[],moods:[],authors:[]} : path==='/api/regions' ? [] : {}),/could not load the filter options/);
});
