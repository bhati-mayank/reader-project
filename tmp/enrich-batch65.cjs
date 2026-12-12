const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const nobel={label:'Swedish Academy, Han Kang biobibliography',url:'https://www.nobelprize.org/uploads/2024/10/bio-bibliography-literatureprize2024.pdf'};
const booker={label:'The Booker Prizes, The White Book',url:'https://thebookerprizes.com/the-booker-library/books/the-white-book'};
const data={
 'Human Acts (Han Kang)':{
  description:'Set in Gwangju during and after the 1980 uprising, *Human Acts* follows a schoolboy’s death through the lives of people who encounter him and carry the violence forward in memory. Its linked voices move across decades, asking what it means to bear witness when the body and the historical record can no longer speak for the dead. Han’s restrained, shifting narration brings public atrocity close to intimate grief.',
  synopsis:'In the aftermath of the 1980 Gwangju uprising, a schoolboy’s death connects the lives of survivors and witnesses across several decades.',
  context:'The novel takes the 1980 Gwangju uprising as its historical foundation. Han grew up in Gwangju, and the Nobel Committee describes the book as an attempt to give voice to victims of history. The English translation is by Deborah Smith.',
  fact:'The Korean title, *Sonyeoni onda*, is rendered *Human Acts* in English; the novel’s linked sections extend beyond the uprising itself to examine how memory and trauma persist.',
  source:nobel
 },
 'The White Book (Han Kang)':{
  description:'Part elegy, part meditation, *The White Book* gathers short prose pieces around white objects and the memory of a sister who died in infancy before the narrator was born. Its fragments move between observation, mourning, and imagined address, using the color white to hold both absence and the possibility of beginning again. Han’s spare, lyrical form makes the book read like a sequence of notes rather than a conventional novel.',
  synopsis:'A narrator living in a European city reflects on an older sister who died shortly after birth, assembling a book of brief meditations around white objects, grief, and renewal.',
  context:'The English edition was translated from Korean by Deborah Smith and shortlisted for the 2018 International Booker Prize. The Nobel Committee describes it as an elegy built from short notes on white objects and the imagined elder sister who died in infancy.',
  fact:'The book begins from a list of white things and turns that organizing color into a way of approaching grief and the life that might have been.',
  source:booker,
  other:nobel
 }
};
for(const [key,x] of Object.entries(data)){
 const title=key.slice(0,key.indexOf(' (')); const group=c.library.find(g=>g.author?.name==='Han Kang'); const book=group.books.find(i=>i.title===title);
 book.description=x.description; book.content.about=x.description; book.content.historical_context=x.context; book.content.author_bio='Han Kang (born 1970 in Gwangju, South Korea) is a poet and novelist whose work often brings bodily experience into contact with personal and historical trauma. She received the 2024 Nobel Prize in Literature.';
 book.themes=[{theme:'Memory and testimony',description:'How private lives carry the record of historical violence.'},{theme:'The body and vulnerability',description:'The body as a site of pain, endurance, and human connection.'},{theme:'Grief and survival',description:'The difficult work of living with loss across time.'}];
 const rec=b[key]||(b[key]={}); rec.synopsis=x.synopsis; rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));
 rec.notes.push({label:'Description context and source',text:x.context,source:x.source}); rec.notes.push({label:'Quotation status',text:'Quotation pending: the catalog does not identify the intended English edition. Confirm the selected text and translator before adding a quotation.'}); rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.other||x.source});
 b[title]={synopsis:x.synopsis,notes:rec.notes};
}
a['Han Kang']={
 born:'Born 1970, Gwangju, South Korea.',
 lifeNote:'Han Kang was born in Gwangju and moved with her family to Seoul at age nine. She studied Korean literature at Yonsei University, published poems in the magazine *Literature and Society* in 1993, and made her prose debut with the short-story collection *Love of Yeosu* in 1995. Her novels and shorter works often examine the body, intimacy, grief, and the violence embedded in social norms. *Human Acts* addresses the 1980 Gwangju uprising in the city where she grew up; *The White Book* turns an imagined relationship with a sister who died in infancy into a sequence of meditations on mourning. In 2024 she received the Nobel Prize in Literature for prose that confronts historical trauma and human vulnerability.',
 funFacts:[
  {kind:'a career that began in poetry',text:'Han first published poems in 1993; her prose debut followed two years later with the short-story collection *Love of Yeosu*.',source:{label:'Nobel Prize, Han Kang biobibliography',url:nobel.url}},
  {kind:'a literary family',text:'Han’s father is the novelist Han Seung-won; the Swedish Academy notes her literary background and her engagement with art and music.',source:{label:'Swedish Academy, Han Kang biobibliography',url:nobel.url}},
  {kind:'a Nobel recognition',text:'Han received the 2024 Nobel Prize in Literature; the Swedish Academy highlighted her poetic prose and its attention to historical trauma and human fragility.',source:{label:'Nobel Prize, Han Kang',url:'https://www.nobelprize.org/prizes/literature/2024/summary/'} }
 ],
 factSources:[nobel,{label:'Penguin Random House, Han Kang',url:'https://www.penguinrandomhouse.com/authors/276047/han-kang/'}],
 influenceNote:'Han Kang is a major contemporary Korean writer whose formally daring prose has brought Korean histories and literature to a wide international readership. The 2024 Nobel Prize recognized work that joins poetic compression to bodily vulnerability and historical witness; her English-language reception has also depended on translators, especially Deborah Smith for several prominent novels.',
 signatureTerm:'poetic prose, historical witness, and bodily vulnerability'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated two Han Kang books and her author profile.');
