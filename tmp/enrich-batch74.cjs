const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const trilogy={label:'Penguin Random House, The Cairo Trilogy',url:'https://www.penguinrandomhouseretail.com/book/?isbn=9780375413315'};
const penguin={label:'Penguin Random House, Naguib Mahfouz',url:'https://www.penguinrandomhouse.com/authors/18698/naguib-mahfouz/'};
const auc={label:'American University in Cairo Press, Naguib Mahfouz and Children of the Alley',url:'https://aucpress.com/blog/2022/02/05/about-the-story-of-the-banned-book/'};
const ahram={label:'Al-Ahram Weekly, “The story of Children of the Alley”',url:'https://english.ahram.org.eg/NewsContent/50/1205/466389/AlAhram-Weekly/Culture/The-story-of-the-banned-book.aspx'};
const entries={
 'Cairo Trilogy (Naguib Mahfouz)':{
  description:'Across *Palace Walk*, *Palace of Desire*, and *Sugar Street*, Mahfouz follows the al-Jawad family through three generations of change in Cairo, from 1917 to 1952. The patriarch’s strict rule shapes a household in which women’s lives are closely confined and his sons and daughters encounter education, political movements, love, and new social possibilities beyond the family home. The trilogy makes domestic life a vivid scale model of Egypt’s changing public world.',
  synopsis:'Three novels follow the al-Jawad family across generations in Cairo, tracing how a strict patriarch’s household is transformed by social and political change from 1917 to 1952.',
  context:'The trilogy comprises *Palace Walk* (1956), *Palace of Desire* (1957), and *Sugar Street* (1957). The English *Everyman’s Library* edition translates the novels as a single volume and credits William Maynard; other editions and translators may differ. The family story spans Egypt’s British occupation, revolution, and political transition.',
  fact:'Mahfouz’s three-volume family chronicle ends in 1952, bringing its private story to the moment of a major political transition in Egypt.',source:trilogy
 },
 'Children of Gebelawi (Naguib Mahfouz)':{
  description:'In an old Cairo alley, successive generations live under the shadow of a powerful patriarch and the memory of an inheritance that promises justice. Mahfouz turns the neighborhood into an allegorical stage where stories of authority, rebellion, faith, and knowledge echo across time, while everyday struggles over power and dignity remain concrete. First serialized in 1959, the novel became one of his most contested works; its layered symbols have invited sharply different readings.',
  synopsis:'The lives of an alley community unfold under the shadow of a powerful patriarch and a remembered promise, in a novel that recasts questions of authority, justice, faith, and knowledge through allegory.',
  context:'The Arabic title *Awlād ḥāratinā* has appeared in English as *Children of Gebelawi* (Philip Stewart) and *Children of the Alley* (Peter Theroux). First serialized in *Al-Ahram* in 1959, the novel remained difficult to publish as a book in Egypt for decades amid controversy; it was published in Beirut in 1967. Avoid treating any single allegorical interpretation as definitive.',
  fact:'The novel’s publication history is unusual: it ran as a newspaper serial in Cairo, but local readers waited decades for free access to a book edition.',source:ahram,other:auc
 }
};
const group=c.library.find(g=>g.author?.name==='Naguib Mahfouz');
for(const [key,x] of Object.entries(entries)){
 const title=key.slice(0,key.indexOf(' ('));const book=group.books.find(i=>i.title===title);book.description=x.description;book.content.about=x.description;book.content.historical_context=x.context;book.content.author_bio='Naguib Mahfouz (1911–2006) was an Egyptian novelist whose fiction made Cairo a recurring literary world. He published nearly forty novels and hundreds of short stories and became the first writer in Arabic to receive the Nobel Prize in Literature, in 1988.';
 book.themes=title==='Cairo Trilogy'?[{theme:'Family and authority',description:'How a patriarch’s power shapes the lives and choices of his household.'},{theme:'Tradition and modernity',description:'The pressure of social change on inherited roles and expectations.'},{theme:'Private life and public history',description:'A family’s fortunes echo the political transformations around it.'}]:[{theme:'Justice and social power',description:'How unequal authority shapes the lives and hopes of a neighborhood.'},{theme:'Faith and knowledge',description:'How communities interpret religious inheritance and the promise of reason.'},{theme:'Memory and allegory',description:'The way stories from the past are retold as a lens on contemporary life.'}];
 const rec=b[key]||(b[key]={});rec.synopsis=x.synopsis;rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));rec.notes.push({label:'Description context and source',text:x.context,source:x.source});rec.notes.push({label:'Quotation status',text:'Quotation pending: the catalog does not identify an English translation. For *Children of Gebelawi*, at least two English translations use different titles; verify the intended edition before quoting.'});rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.other||x.source});b[title]={synopsis:x.synopsis,notes:rec.notes};
}
a['Naguib Mahfouz']={
 born:'Born 1911, Gamaliya district, Cairo, Egypt · died 2006, Cairo.',
 lifeNote:'Naguib Mahfouz was born in Gamaliya, an old Cairo district whose streets and social worlds later became central to his fiction. He began publishing in the 1930s. His long career moved from historical novels set in ancient Egypt to realist fiction about contemporary Cairo, then toward more compressed, symbolic forms. The Cairo Trilogy follows one family across three generations and helped establish his international reputation. His 1959 novel *Awlād ḥāratinā* (*Children of the Alley* / *Children of Gebelawi*) was serialized in *Al-Ahram* but remained difficult to publish as a book in Egypt for decades amid religious and political controversy; Mahfouz himself resisted making it a public battleground. In 1994 he survived a knife attack that left lasting injuries and severely limited his ability to write. In 1988 he became the first writer in Arabic to receive the Nobel Prize in Literature, a recognition of the range and human scope of his storytelling.',
 funFacts:[
  {kind:'Cairo as a lifelong setting',text:'Mahfouz was born in the Gamaliya district and made Cairo’s changing neighborhoods central to much of his fiction.',source:auc},
  {kind:'a long serial publication',text:'*Children of the Alley* first appeared in serialized form in *Al-Ahram* in 1959; despite the serial, book publication in Egypt was delayed for decades.',source:ahram},
  {kind:'the first Arabic Nobel laureate',text:'Mahfouz became the first writer in Arabic to receive the Nobel Prize in Literature in 1988.',source:penguin},
  {kind:'life after the 1994 attack',text:'A knife attack in 1994 left Mahfouz able to write only with difficulty for brief periods each day.',source:auc}
 ],
 factSources:[penguin,auc,ahram,trilogy],
 influenceNote:'Mahfouz is a foundational modern Arabic novelist whose work brought the rhythms and social transformations of Cairo into world literature. The Cairo Trilogy gave a family saga the scale of national history, while later symbolic works such as *Children of the Alley* brought him into public disputes about religion, censorship, and artistic freedom. His 1988 Nobel Prize marked a major international recognition of Arabic-language literature.',
 signatureTerm:'Cairo realism, family saga, and Arabic narrative art'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated the Cairo Trilogy, Children of Gebelawi, and Naguib Mahfouz profile.');
