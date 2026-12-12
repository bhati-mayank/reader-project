const db=require('../db/index.js');
const phases=['one','two','three','four','five','six','seven','eight'];
const notes=require('../db/book-notes.json');
const catalogPairs=new Set();
for(const phase of phases){
  const catalog=require(`../db/catalog-phase-${phase}.json`);
  for(const group of catalog.library||[])for(const book of group.books||[])catalogPairs.add(`${book.title}\0${group.author?.name||''}`);
}
const rows=db.prepare(`SELECT b.title,b.description,a.name AS author,a.biography,a.literary_period,a.literary_style,a.major_themes,a.historical_context,a.why_they_matter,a.where_to_start FROM books b LEFT JOIN authors a ON a.id=b.author_id ORDER BY a.name,b.title`).all();
const databasePairs=new Set(rows.map(row=>`${row.title}\0${row.author||''}`));
const extras=[...databasePairs].filter(key=>!catalogPairs.has(key)).map(key=>{
  const [title,author]=key.split('\0');
  const entry=notes[`${title} (${author})`]||notes[title]||{};
  const row=rows.find(x=>x.title===title&&x.author===author);
  const authorNote=require('../db/author-notes.json')[author]||{};
  return {title,author,hasSourcedQuote:Boolean(entry.quote?.text&&entry.quote?.source?.url),description:row?.description,hasSynopsis:Boolean(entry.synopsis),authorLifeNote:Boolean(authorNote.lifeNote),authorBiography:row?.biography};
});
const missing=[...catalogPairs].filter(key=>!databasePairs.has(key)).map(key=>{const [title,author]=key.split('\0');return {title,author};});
console.log(JSON.stringify({catalogPairs:catalogPairs.size,databaseRows:rows.length,databasePairs:databasePairs.size,extraDatabasePairs:extras.length,extras,missingFromDatabase:missing.length,missingFromDatabaseSample:missing.slice(0,10)},null,2));
