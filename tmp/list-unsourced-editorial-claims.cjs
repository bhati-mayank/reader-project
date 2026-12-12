const phases=['one','two','three','four','five','six','seven','eight'];
const notes=require('../db/book-notes.json');
const rows=[];
function noteFor(title,author){return notes[`${title} (${author})`]||notes[title]||null;}
for(const phase of phases){
  const catalog=require(`../db/catalog-phase-${phase}.json`);
  for(const group of catalog.library||[])for(const book of group.books||[]){
    const note=noteFor(book.title,group.author?.name);
    if(!note)continue;
    const name=`${book.title} (${group.author?.name})`;
    if(note.titleNote?.text&&!note.titleNote?.source?.url)rows.push({name,field:'titleNote',text:note.titleNote.text});
    for(const item of note.notes||[])if(item.text&&!item.source?.url&&item.label!=='Quotation status')rows.push({name,field:item.label||'note',text:item.text});
  }
}
const unique=[...new Map(rows.map(x=>[`${x.name}\0${x.field}`,x])).values()];
console.log(JSON.stringify({count:unique.length,claims:unique},null,2));
