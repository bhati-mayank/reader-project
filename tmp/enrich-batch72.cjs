const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const gov={label:'South African Government, J. M. Coetzee',url:'https://www.gov.za/about-government/john-maxwell-coetzee-1940'};
const booker={label:'The Booker Prizes, Life and Times of Michael K',url:'https://thebookerprizes.com/the-booker-library/books/life-and-times-of-michael-k'};
const prh={label:'Penguin Random House, Life and Times of Michael K',url:'https://www.penguinrandomhouse.com/books/323846/life-and-times-of-michael-k-by-j-m-coetzee/'};
const data={
 'Waiting for the Barbarians (J. M. Coetzee)':{
  title:'Waiting for the Barbarians',
  description:'At an isolated frontier settlement of an unnamed empire, an aging magistrate has built a relatively quiet life among people his government calls “barbarians.” When imperial officers arrive to prepare for a supposed threat, their treatment of prisoners unsettles the magistrate’s confidence in his own role and the stories his society tells about danger. Coetzee’s spare allegory follows a man forced to confront how power turns fear into policy and makes moral neutrality impossible.',
  synopsis:'An aging magistrate in a remote imperial outpost confronts his government’s violence against people labeled “barbarians” and begins to question his place in its system.',
  context:'Published in 1980, the novel is set in an unnamed empire and its frontier settlement. Coetzee’s use of an unnamed political setting has often invited readings in relation to apartheid South Africa, though the novel’s allegory also reaches beyond any single historical parallel.',
  fact:'The novel was adapted into an opera by composer Philip Glass in 2005.',source:gov
 },
 'Life & Times of Michael K (J. M. Coetzee)':{
  title:'Life & Times of Michael K',
  description:'In a South Africa fractured by civil war, Michael K sets out to take his ill mother from Cape Town to the rural place where she grew up. After her death, he tries to live beyond the reach of armies, officials, and institutions that insist on interpreting his choices for him. Coetzee’s Booker Prize-winning novel is a spare, unsettling story of dignity, autonomy, and the struggle to preserve an inner life under political pressure.',
  synopsis:'Michael K attempts to carry his ill mother to her rural home in a country torn by civil war, then seeks a life beyond the authorities trying to contain him.',
  context:'The novel won the 1983 Booker Prize. Coetzee’s minimal prose keeps its focus close to Michael’s perceptions, while its civil-war setting gives his solitary journey a broader political frame.',
  fact:'Coetzee won his first Booker Prize for this novel; he later became the first author to win the prize twice.',source:booker,other:prh
 }
};
const group=c.library.find(g=>g.author?.name==='J. M. Coetzee');
for(const [key,x] of Object.entries(data)){
 const book=group.books.find(i=>i.title===x.title);book.description=x.description;book.content.about=x.description;book.content.historical_context=x.context;book.content.author_bio='J. M. Coetzee (born 1940 in Cape Town) is a South African-born novelist, essayist, and literary scholar who later became an Australian citizen. His spare, intellectually probing fiction often centers on outsiders confronting political power, moral responsibility, and the limits of representation.';
 book.themes=[{theme:'Power and dehumanization',description:'How political authority uses fear and labels to justify violence.'},{theme:'Moral responsibility',description:'The difficulty of remaining neutral when one benefits from an unjust system.'},{theme:'Autonomy and dignity',description:'An individual’s effort to retain control over a life defined by institutions.'}];
 const rec=b[key]||(b[key]={});rec.synopsis=x.synopsis;rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));rec.notes.push({label:'Description context and source',text:x.context,source:x.source});rec.notes.push({label:'Quotation status',text:'Quotation pending: the catalog does not specify the English edition. Verify the chosen text before adding exact wording.'});rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.other||x.source});b[x.title]={synopsis:x.synopsis,notes:rec.notes};
}
a['J. M. Coetzee']={
 born:'Born 9 February 1940, Cape Town, South Africa.',
 lifeNote:'John Maxwell Coetzee was born in Cape Town and studied at the University of Cape Town before completing graduate work in literature in the United States. He worked as a computer programmer in England, taught at the State University of New York at Buffalo, and returned to South Africa in 1972 to join the University of Cape Town. His fiction debut, *Dusklands*, appeared in 1974; *Waiting for the Barbarians* brought his work a wider international readership, and *Life & Times of Michael K* won the 1983 Booker Prize. Coetzee’s writing is marked by spare prose, allegory, attention to outsiders, and difficult questions about colonialism, violence, responsibility, and representation. He received a second Booker Prize for *Disgrace* and the 2003 Nobel Prize in Literature; he moved to Australia in 2002.',
 funFacts:[
  {kind:'a programmer before novelist',text:'Before becoming a full-time academic and novelist, Coetzee worked as a computer programmer in England in the early 1960s.',source:gov},
  {kind:'two Booker Prizes',text:'Coetzee won the Booker Prize for *Life & Times of Michael K* in 1983 and again for *Disgrace* in 1999, becoming the first writer to win it twice.',source:prh},
  {kind:'a Nobel citation focused on outsiders',text:'The Nobel Committee’s 2003 citation highlighted Coetzee’s portrayal of outsiders and his exploration of moral ambiguity, weakness, and defeat.',source:{label:'Nobel Prize, J. M. Coetzee',url:'https://www.nobelprize.org/prizes/literature/2003/summary/'} }
 ],
 factSources:[gov,booker,prh],
 influenceNote:'Coetzee is one of the most influential contemporary novelists in English. His work has been central to debates about apartheid, colonialism, ethical representation, and the responsibilities of the writer, though its oblique allegories have also drawn criticism from readers who wanted more direct political engagement. His Nobel and Booker recognition has secured a global readership for formally spare, morally challenging fiction.',
 signatureTerm:'allegory, the outsider, and moral responsibility'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated two J. M. Coetzee novels and his author profile.');
