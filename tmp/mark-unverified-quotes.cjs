const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const bp=path.join(root,'db/book-notes.json');
const notes=JSON.parse(fs.readFileSync(bp,'utf8'));
const phases=['one','two','three','four','five','six','seven','eight'];
const missing=[];
for(const phase of phases){
  const catalog=JSON.parse(fs.readFileSync(path.join(root,'db',`catalog-phase-${phase}.json`),'utf8'));
  for(const group of catalog.library||[])for(const book of group.books||[]){
    const key=`${book.title} (${group.author?.name})`;
    const noteKey=notes[key]?key:(notes[book.title]?book.title:null);
    if(!noteKey)throw new Error(`No note record: ${key}`);
    const record=notes[noteKey];
    if(record.quote?.text&&record.quote?.source?.url)continue;
    record.notes ||= [];
    if(record.notes.some(n=>/quotation pending|quote pending|quotation status/i.test(`${n.label||''} ${n.text||''}`)))continue;
    record.notes.push({label:'Quotation status',text:'Quotation pending: verify exact wording, source, and any translator against a named edition before adding an excerpt.'});
    missing.push(key);
  }
}
fs.writeFileSync(bp,JSON.stringify(notes,null,2)+'\n');
console.log(`Added explicit pending status to ${missing.length} entries.`);
