const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const rma={label:'Ramon Magsaysay Award Foundation, Pramoedya Ananta Toer',url:'https://rmaward.asia/rmawardees/pramoedya-ananta-toer/'};
const prh={label:'Penguin Random House, This Earth of Mankind',url:'https://www.penguinrandomhouse.com/books/328806/this-earth-of-mankind-by-pramoedya-ananta-toer/paperback/'};
const gb={label:'Google Books, Child of All Nations',url:'https://books.google.com/books?id=0YSEAAAAIAAJ'};
const data={
 'This Earth of Mankind (Pramoedya Ananta Toer)':{
  description:'In late nineteenth-century Java, Minke, a gifted student educated in Dutch, moves between colonial society and the world of the colonized. His relationship with Annelies and her formidable mother, Nyai Ontosoroh, draws him into questions of law, class, race, and who has the right to speak for the people of the Indies. The first novel of the Buru Quartet, *This Earth of Mankind* traces the formation of political consciousness through an intimate coming-of-age story.',
  synopsis:'A Javanese student at the turn of the twentieth century navigates colonial institutions and personal loyalties as he begins to understand the unequal society around him.',
  context:'The first novel in the Buru Quartet, set in the Dutch East Indies, *This Earth of Mankind* was written by Pramoedya while imprisoned on Buru Island, where he initially told the story aloud to fellow prisoners because he was denied writing materials. The English translation is by Max Lane.',
  fact:'Pramoedya began composing the Buru Quartet orally to fellow prisoners while he was denied writing materials; the series follows the early growth of Indonesian national consciousness.',source:rma,other:prh
 },
 'Child of All Nations (Pramoedya Ananta Toer)':{
  description:'In the second book of the Buru Quartet, Minke continues trying to make sense of the colonial society that shaped his education and his losses. His encounters with people across the Dutch East Indies—including a young Chinese revolutionary, Javanese peasants, and those close to Annelies—push him beyond private grief toward a wider understanding of power, language, and political solidarity. The novel follows an awakening that remains unresolved rather than turning it into a simple conversion story.',
  synopsis:'The sequel follows Minke as he confronts injustice in the Dutch East Indies and encounters people whose experiences widen his sense of colonial power and shared struggle.',
  context:'*Child of All Nations* is the second volume of the Buru Quartet and continues Minke’s story from *This Earth of Mankind*. The Penguin English edition was translated by Max Lane.',
  fact:'The book’s title reflects its expanding frame: Minke’s story encounters not only Javanese society but also Chinese, European, and other communities within the colonial Indies.',source:gb,other:rma
 }
};
for(const [key,x] of Object.entries(data)){
 const title=key.slice(0,key.indexOf(' ('));const group=c.library.find(g=>g.author?.name==='Pramoedya Ananta Toer');const book=group.books.find(i=>i.title===title);
 book.description=x.description;book.content.about=x.description;book.content.historical_context=x.context;book.content.author_bio='Pramoedya Ananta Toer (1925–2006) was an Indonesian novelist whose historical fiction examined colonialism, class, political violence, and the formation of national identity. His Buru Quartet was composed orally while he was a political prisoner on Buru Island.';
 book.themes=[{theme:'Colonialism and social hierarchy',description:'How law, race, class, and education organize power in the Dutch East Indies.'},{theme:'Political awakening',description:'The beginnings of a shared national consciousness under colonial rule.'},{theme:'Voice and self-determination',description:'Who is able to speak, publish, and define their own identity.'}];
 const rec=b[key]||(b[key]={});rec.synopsis=x.synopsis;rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));rec.notes.push({label:'Description context and source',text:x.context,source:x.source});rec.notes.push({label:'Quotation status',text:'Quotation pending: the catalog does not name the English edition. Confirm Max Lane’s translation or another specific edition before quoting.'});rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.other});b[title]={synopsis:x.synopsis,notes:rec.notes};
}
a['Pramoedya Ananta Toer']={
 born:'Born 1925, Blora, Java, Indonesia · died 2006, Jakarta.',
 lifeNote:'Pramoedya Ananta Toer grew up in Java and began writing amid the upheavals of Japanese occupation and Indonesia’s revolution. Dutch forces imprisoned him during the independence struggle; after independence he wrote extensively about poverty, social change, and the new nation. Following the 1965 coup attempt, the Indonesian military detained him and eventually sent him to the Buru Island prison camp. Deprived of writing materials until 1975, he told the stories that became the Buru Quartet to fellow prisoners; they were later recorded and published. The novels examine colonial rule, feudal hierarchy, and the slow emergence of Indonesian national consciousness. His work was banned by the New Order government, translated widely, and recognized internationally, including with the 1995 Ramon Magsaysay Award.',
 funFacts:[
  {kind:'an oral beginning',text:'During his imprisonment on Buru Island, Pramoedya was denied writing materials and began the Buru Quartet by telling the story aloud to fellow prisoners.',source:rma},
  {kind:'banned books',text:'After publication, the Indonesian government banned *This Earth of Mankind* and the other Buru books, labeling them subversive.',source:rma},
  {kind:'a major regional award',text:'Pramoedya received the 1995 Ramon Magsaysay Award for Journalism, Literature, and Creative Communication Arts.',source:rma}
 ],
 factSources:[rma,prh],
 influenceNote:'Pramoedya is widely regarded as one of Indonesia’s major modern writers. His fiction brought Indonesian history and colonial experience into international literature while addressing the enduring effects of class, political repression, and unequal power. The Buru Quartet became his most influential work; its creation in prison and its later banning are inseparable from its literary history.',
 signatureTerm:'the Buru Quartet and Indonesian historical fiction'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated two Buru Quartet books and Pramoedya Ananta Toer profile.');
