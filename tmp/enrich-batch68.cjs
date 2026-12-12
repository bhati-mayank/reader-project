const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const loc={label:'Library of Congress, José Rizal research guide',url:'https://guides.loc.gov/world-of-1898/jose-rizal'};
const um={label:'University of Michigan Library, Rizal’s Noli and Fili',url:'https://apps.lib.umich.edu/online-exhibits/exhibits/show/translation-memory/rizals-noli-and-fili'};
const prh={label:'Penguin Random House, El Filibusterismo reader’s guide',url:'https://www.penguinrandomhouse.com/books/302595/el-filibusterismo-by-jose-rizal/readers-guide'};
const data={
 'Noli Me Tángere (José Rizal)':{
  description:'After years in Europe, Crisóstomo Ibarra returns to the Philippines hoping to build a school and improve life in his town. His plans collide with the power of colonial officials and friars, while his relationship with María Clara draws him deeper into a society structured by privilege and coercion. Written in Spanish and published in Berlin in 1887, Rizal’s first novel uses satire and intimate drama to expose abuses under Spanish colonial rule and imagine reform.',
  synopsis:'Crisóstomo Ibarra returns from Europe with plans for a school, but his hopes for reform meet the entrenched power of colonial authorities and religious orders.',
  context:'The title *Noli me tangere* is Latin for “touch me not.” First published in Berlin in 1887, the novel was written in Spanish and became a foundational work of Filipino nationalism. English editions use varying titles, including *Touch Me Not* and Charles Derbyshire’s *The Social Cancer*; this catalog entry does not identify a translation.',
  fact:'The oldest known English translation was an adaptation published in New York in 1900; many later English and Philippine-language versions followed.',source:um,other:loc
 },
 'El Filibusterismo (José Rizal)':{
  description:'Years after the events of *Noli Me Tángere*, Crisóstomo Ibarra has returned under the identity of Simoun, a wealthy jeweler whose plan is to provoke revolt against Spanish colonial rule. As he moves through Manila’s elite and student circles, the novel weighs revenge against reform and tests what violence can achieve in a society built on injustice. Rizal’s darker sequel, written in Spanish and published in Ghent in 1891, expands the first novel’s critique into a tense political tragedy.',
  synopsis:'In this darker sequel to *Noli Me Tángere*, Ibarra returns in disguise as Simoun and pursues a plan for revolt, drawing students and officials into a struggle over reform, revenge, and resistance.',
  context:'Published in Ghent in 1891, the novel continues *Noli Me Tángere* and was written in Spanish. Its title is often translated *The Subversive*; other English editions use titles such as *The Reign of Greed* and *The Revolution*, so quotations and wording depend on the selected edition.',
  fact:'Rizal dedicated the novel to the memory of the Filipino secular priests Mariano Gómez, José Burgos, and Jacinto Zamora, executed in 1872.',source:prh,other:um
 }
};
for(const [key,x] of Object.entries(data)){
 const title=key.slice(0,key.indexOf(' ('));const group=c.library.find(g=>g.author?.name==='José Rizal');const book=group.books.find(i=>i.title===title);
 book.description=x.description;book.content.about=x.description;book.content.historical_context=x.context;book.content.author_bio='José Rizal (1861–1896) was a Filipino physician, writer, and advocate for reform under Spanish colonial rule. His Spanish-language novels *Noli Me Tángere* and *El Filibusterismo* criticized colonial abuses and became foundational works of Filipino national literature.';
 book.themes=[{theme:'Colonial power and abuse',description:'The effects of political and religious authority on ordinary people.'},{theme:'Reform and resistance',description:'The possibilities and limits of gradual reform under colonial rule.'},{theme:'Identity and nationhood',description:'The emergence of shared identity amid unequal and divided society.'}];
 const rec=b[key]||(b[key]={});rec.synopsis=x.synopsis;rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));rec.notes.push({label:'Description context and source',text:x.context,source:x.source});rec.notes.push({label:'Quotation status',text:'Quotation pending: these novels have several English translations and variant English titles. Verify the specific edition and translator before adding quoted wording.'});rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.other});b[title]={synopsis:x.synopsis,notes:rec.notes};
}
a['José Rizal']={
 born:'Born 19 June 1861, Calamba, Laguna, Philippines · died 30 December 1896, Manila.',
 lifeNote:'José Rizal was born into a prosperous Filipino family in Calamba and studied in Manila before pursuing medicine and the liberal arts in Europe. There he became a leading figure in the Propaganda Movement, which pressed for political representation and equal rights within the Spanish empire. His novels *Noli Me Tángere* (1887) and *El Filibusterismo* (1891), both written in Spanish, attacked clerical abuse and colonial injustice and helped shape Filipino national consciousness. After returning to the Philippines in 1892, he founded the reform society La Liga Filipina and was exiled to Dapitan, where he practiced medicine, taught, and pursued scientific work. Rizal opposed the armed revolution begun in 1896, but Spanish authorities convicted him of sedition and executed him on 30 December that year. His death became a powerful symbol in the independence struggle and his novels remain central to Filipino literary history.',
 funFacts:[
  {kind:'two novels in Spanish',text:'Both *Noli Me Tángere* and *El Filibusterismo* were written in Spanish; the first appeared in Berlin in 1887 and its sequel in Ghent in 1891.',source:um},
  {kind:'physician and teacher in exile',text:'During exile in Dapitan, Rizal practiced medicine, taught students, conducted scientific work, and helped develop local public works.',source:loc},
  {kind:'many English titles',text:'Readers have encountered *Noli Me Tángere* as *Touch Me Not* or *The Social Cancer*, and *El Filibusterismo* as *The Subversive*, *The Reign of Greed*, or *The Revolution*; titles reflect translators’ choices.',source:um}
 ],
 factSources:[loc,um,prh],
 influenceNote:'Rizal’s two novels became foundational works of Filipino national literature and helped give literary form to criticism of colonial rule. His advocacy emphasized education and reform rather than armed revolt, while his execution became a rallying point in the independence struggle. The novels’ long afterlife has been shaped by translation: both circulated in Spanish, English, and several Philippine languages, with translators choosing different titles and registers.',
 signatureTerm:'Filipino reform writing and national novels'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated two José Rizal novels and his author profile.');
