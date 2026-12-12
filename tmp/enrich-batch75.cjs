const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const nobel={label:'Nobel Prize, Abdulrazak Gurnah biobibliography',url:'https://www.nobelprize.org/uploads/2021/10/bio-bibliography-literatureprize2021-2.pdf'};
const nobelBio={label:'Nobel Prize, Abdulrazak Gurnah biobibliography and 2021 prize citation',url:'https://www.nobelprize.org/prizes/literature/2021/gurnah/biographical/'};
const booker={label:'The Booker Prizes, Paradise',url:'https://thebookerprizes.com/the-booker-library/books/paradise'};
const bloomsbury={label:'Bloomsbury, By the Sea',url:'https://www.bloomsbury.com/uk/by-the-sea-9780747557852/'};
const afterlives={label:'Penguin Random House, Afterlives',url:'https://www.penguinrandomhouse.com/books/711635/afterlives-by-abdulrazak-gurnah/9780593541906/'};
const entries={
 'Paradise (Abdulrazak Gurnah)':{
  description:'Yusuf is sent away by his father to live with the wealthy merchant Aziz, ostensibly as a debt pledge. As he travels between the coast and the interior, the boy encounters a crowded trading world of languages, faiths, and loyalties already being reshaped by European colonial expansion. Gurnah joins Yusuf’s coming of age and an unfulfilled love story to a late nineteenth-century East Africa rendered from local perspectives.',
  synopsis:'Pledged by his father to a merchant, Yusuf grows up amid the trading networks and shifting allegiances of late nineteenth-century East Africa as colonial rule advances.',
  context:'First published in English in 1994, *Paradise* was shortlisted for the Booker Prize that year. The Nobel biobibliography describes it as Gurnah’s breakthrough, shaped by a research trip to East Africa, and discusses its Joseph narrative echoes and colonial setting. Gurnah wrote the novel in English; no translation is involved in the original text.',
  fact:'The Nobel biobibliography notes that the novel grew out of Gurnah’s research trip to East Africa around 1990 and became his breakthrough work.',source:booker,other:nobel
 },
 'By the Sea (Abdulrazak Gurnah)':{
  description:'At Gatwick, Saleh Omar arrives from Zanzibar seeking asylum, carrying an incense box and guarding the history behind his flight. In England, he encounters Latif Mahmud, a man bound to the past Saleh has kept quiet. Their alternating accounts gradually expose how family memory, old grievances, and colonial-era histories shape both men’s versions of home and exile.',
  synopsis:'A Zanzibari asylum seeker and a man connected to his past tell intersecting stories in England, where silence and memory complicate each account of home and exile.',
  context:'Published in English in 2001, the novel uses two first-person narrators whose memories and self-understandings conflict. The Nobel biobibliography identifies silence as both protection from prejudice and a way of avoiding the past; Bloomsbury’s description identifies Saleh’s arrival at Gatwick and the encounter with Latif in an English seaside town.',
  fact:'The narration changes hands: Saleh tells the first part and Latif the second, so the reader must weigh competing memories rather than rely on one authoritative account.',source:nobel,other:bloomsbury
 },
 'Afterlives (Abdulrazak Gurnah)':{
  description:'Set in German East Africa around the turn of the twentieth century, the novel follows lives altered by colonial rule and war. Ilyas is taken from his family by German troops; his sister Afiya faces another form of coercion, while Hamza returns from military service wounded and without a secure place in the world. Their paths and those of the next generation reveal how violence persists in family memory long after a conflict ends.',
  synopsis:'In German East Africa, the lives of siblings Ilyas and Afiya and returning soldier Hamza are shaped by colonial violence, war, and the fragile work of building a future.',
  context:'First published in English in 2020, *Afterlives* is set during German colonial rule in East Africa and follows several generations. The Nobel biobibliography says it takes up the historical moment where *Paradise* leaves off; the publisher’s synopsis identifies Ilyas, Afiya, and Hamza and situates the story before another European war.',
  fact:'The Nobel biobibliography links *Afterlives* to *Paradise*: both revisit the early twentieth-century transition from German colonial rule, with the later novel extending the view across generations.',source:nobel,other:afterlives
 }
};
const group=c.library.find(g=>g.author?.name==='Abdulrazak Gurnah');
group.author.biography='Abdulrazak Gurnah (born 1948) is a Zanzibar-born novelist who arrived in England as a refugee in the late 1960s. Writing in English, he examines displacement, colonial histories, memory, and the unsettled meanings of home across East Africa and exile. He received the 2021 Nobel Prize in Literature.';
group.author.literary_period='Contemporary Anglophone and postcolonial literature';
group.author.literary_style='Layered, psychologically attentive narratives that unsettle colonial viewpoints and trace how memory, silence, and migration shape identity.';
group.author.influences='Swahili and Indian Ocean cultural histories; Arabic and Persian poetry, including The Arabian Nights; Quranic narratives; and English-language writers from Shakespeare to V. S. Naipaul.';
group.author.major_themes='Displacement, refugee experience, colonial violence, memory, identity, silence, belonging, and the cultural complexity of East Africa.';
group.author.historical_context='Gurnah grew up in Zanzibar and fled to England as an eighteen-year-old amid post-revolutionary persecution of citizens of Arab origin. His novels revisit Zanzibar and the East African coast through histories of trade, slavery, and successive colonial powers, while resisting a nostalgic picture of a uniform precolonial past.';
group.author.why_they_matter='His fiction brings the histories and culturally diverse perspectives of East Africa into world literature, questioning imperial narrative conventions while giving displaced people complex inner lives. The 2021 Nobel Prize recognized his compassionate treatment of colonialism and the refugee experience.';
group.author.where_to_start='Paradise introduces Gurnah’s East African historical fiction; By the Sea centers exile and contested memory; Afterlives follows the long human aftermath of German colonial rule.';
for(const [key,x] of Object.entries(entries)){
 const title=key.slice(0,key.indexOf(' ('));const book=group.books.find(i=>i.title===title);book.description=x.description;book.content.about=x.description;book.content.historical_context=x.context;book.content.author_bio=group.author.biography;
 book.themes=title==='Paradise'?[{theme:'Coming of age and agency',description:'Yusuf’s growth takes place within obligations and power structures he did not choose.'},{theme:'Colonialism and trade',description:'Commercial networks and European expansion reshape the East African world.'},{theme:'Love and belonging',description:'Affection and loyalty are tested by unequal power and competing worlds.'}]:title==='By the Sea'?[{theme:'Exile and home',description:'Displacement makes belonging both necessary and difficult to define.'},{theme:'Memory and silence',description:'Withholding and revising the past protects the narrators while deepening estrangement.'},{theme:'History within family life',description:'Older political conflicts continue to shape intimate relationships.'}]:[{theme:'Colonial violence',description:'Military rule reaches into ordinary lives and family histories.'},{theme:'War and its aftermath',description:'Returning soldiers and civilians live with losses that outlast the battlefield.'},{theme:'Love and resilience',description:'The characters seek ordinary bonds and futures amid forces that repeatedly unsettle them.'}];
 const rec=b[key]||(b[key]={});rec.synopsis=x.synopsis;rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));rec.notes.push({label:'Description context and source',text:x.context,source:x.source});rec.notes.push({label:'Quotation status',text:'Quotation pending: the catalog does not specify an edition. The novels were written in English, but a text or publication source should still be identified before presenting an exact quotation.'});rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.other});b[title]={synopsis:x.synopsis,notes:rec.notes};
}
a['Abdulrazak Gurnah']={
 born:'Born 1948, Zanzibar, then a British protectorate · based in England from the late 1960s.',
 lifeNote:'Abdulrazak Gurnah grew up in Zanzibar and left for England as an eighteen-year-old refugee in the late 1960s, amid post-revolutionary persecution of citizens of Arab origin. He returned to Zanzibar in 1984, shortly before his father’s death. Swahili was his first language, but he began writing fiction in English while in exile. He later taught English and postcolonial literatures at the University of Kent. Across novels such as *Paradise*, *By the Sea*, and *Afterlives*, he revisits East African histories of migration, trade, and colonial rule, while making the refugee’s fractured relationship to memory and home central to his fiction. His work draws on Arabic and Persian poetry, Quranic narratives, and English literature, but challenges colonial conventions by keeping African characters and their histories at the center. In 2021 he received the Nobel Prize in Literature for writing that examines colonialism and the fate of refugees across cultures and continents.',
 funFacts:[
  {kind:'A language chosen in exile',text:'Swahili was Gurnah’s first language, but he began writing fiction in English after arriving in England as a refugee.',source:nobel},
  {kind:'Research behind Paradise',text:'The Nobel biobibliography connects *Paradise* to a research trip Gurnah made to East Africa around 1990.',source:nobel},
  {kind:'A return after exile',text:'Gurnah could not return to Zanzibar until 1984, when he saw his father shortly before his father died.',source:nobel},
  {kind:'Nobel recognition',text:'The 2021 Nobel Prize recognized his attention to colonialism and the refugee experience across cultures and continents.',source:nobelBio}
 ],
 factSources:[nobel,nobelBio,booker,bloomsbury,afterlives],
 influenceNote:'Gurnah is a major contemporary novelist of East African and refugee experience. His layered histories resist colonial adventure conventions and nostalgia alike, giving attention to the multilingual, connected societies of the Indian Ocean and to the ways migration reshapes identity. The 2021 Nobel Prize brought international recognition to this body of English-language writing.',
 signatureTerm:'East African histories, exile, memory, and colonialism'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated three Abdulrazak Gurnah novels and profile.');
