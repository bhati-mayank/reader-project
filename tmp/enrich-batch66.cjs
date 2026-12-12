const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const lti={label:'Digital Library of Korean Literature, Hwang Sok-yong',url:'https://library.ltikorea.or.kr/writer/200290'};
const scribe={label:'Scribe Publications, At Dusk',url:'https://scribepublications.com/books/at-dusk'};
const guest={label:'Seven Stories Press, The Guest',url:'https://www.sevenstories.com/books/3658-the-guest'};
const data={
 'The Guest (Hwang Sok-yong)':{
  description:'When a Korean American minister returns to his North Korean home village, the journey brings him into contact with survivors and memories of a massacre during the Korean War. Through interwoven testimony and encounters with the dead, *The Guest* explores how a community can inherit violence, misremember its causes, and seek a form of reconciliation. Its twelve-part structure draws on the Hwanghae region’s shamanic exorcism tradition, giving the novel the shape of a ritual for the living and the dead.',
  synopsis:'A Korean American minister returns to his North Korean birthplace and confronts family memory and the legacy of a wartime massacre through the voices of survivors and the dead.',
  context:'The novel revisits a massacre in Sincheon, Hwanghae Province, during the Korean War. Hwang shaped its twelve chapters after a regional exorcism ritual; the English edition was translated by Chun Kyung-ja and Maya West.',
  fact:'The twelve chapters echo the twelve rounds of a Hwanghae Province exorcism ritual, as past and present alternate between the living and the dead.',source:guest
 },
 'At Dusk (Hwang Sok-yong)':{
  description:'A successful Seoul architect facing a corruption investigation receives a message from a woman he loved and betrayed decades earlier. As he revisits a childhood shaped by poverty and the city’s rapid modernization, his private memories expose the costs hidden inside his rise. *At Dusk* sets two lives and two generations against a changing Korea, asking what progress leaves behind and whether old choices can be faced honestly.',
  synopsis:'An architect whose career has ridden South Korea’s rapid modernization reconsiders his past after a corruption inquiry and a message from an old friend reconnect him to the life he left behind.',
  context:'Translated from Korean by Sora Kim-Russell, *At Dusk* was longlisted for the 2019 International Booker Prize and won the 2018 Emile Guimet Prize for Asian Literature.',
  fact:'The novel’s English translation was longlisted for both the 2019 International Booker Prize and the 2020 PEN Translation Prize.',source:scribe
 }
};
for(const [key,x] of Object.entries(data)){
 const title=key.slice(0,key.indexOf(' (')); const group=c.library.find(g=>g.author?.name==='Hwang Sok-yong'); const book=group.books.find(i=>i.title===title);
 book.description=x.description;book.content.about=x.description;book.content.historical_context=x.context;book.content.author_bio='Hwang Sok-yong (born 1943) is a South Korean novelist whose fiction engages the country’s divided history, labor, war, and political change. His life included exile and imprisonment after a 1989 visit to North Korea; he returned to fiction after his release in 1998.';
 book.themes=[{theme:'Memory and historical violence',description:'How a community remembers, suppresses, or inherits painful events.'},{theme:'Division and reconciliation',description:'The human consequences of Korea’s political division and unresolved conflicts.'},{theme:'Change and its costs',description:'The price individuals and communities pay during social transformation.'}];
 const rec=b[key]||(b[key]={});rec.synopsis=x.synopsis;rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));rec.notes.push({label:'Description context and source',text:x.context,source:x.source});rec.notes.push({label:'Quotation status',text:'Quotation pending: the catalog does not specify the English edition; verify the chosen translation before quoting.'});rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.source});b[title]={synopsis:x.synopsis,notes:rec.notes};
}
a['Hwang Sok-yong']={
 born:'Born 1943, Changchun (then Manchuria; now in China).',
 lifeNote:'Hwang Sok-yong spent his early childhood in Pyongyang before his family fled south during the Korean War. He made his literary debut in 1962 and later served in the Korean Marine Corps during the Vietnam War. His fiction drew on labor, war, and political life; while writing in the 1970s he also worked undercover at the Guro Industrial Complex and became active in opposition to military rule. After a 1989 visit to North Korea, he lived in exile in Berlin and New York. He returned to South Korea in 1993, was sentenced to seven years in prison, and was released by special pardon in 1998 after serving five years. Later works including *The Guest* and *At Dusk* helped establish a broad international readership for his writing on Korea’s divided history and rapid social change.',
 funFacts:[
  {kind:'experience across the peninsula',text:'Born in Changchun, Hwang spent his early childhood in Pyongyang before his family fled south during the Korean War.',source:lti},
  {kind:'fiction shaped by history',text:'Hwang’s military service took him to the Vietnam War; his novel *The Shadow of Arms* later drew on that experience and examined the war’s black-market economy.',source:lti},
  {kind:'exile and return',text:'After visiting North Korea in 1989, Hwang lived in exile in Berlin and New York, returned in 1993, and was pardoned and released in 1998.',source:lti}
 ],
 factSources:[lti,{label:'PEN America, Hwang Sok-yong',url:'https://pen.org/profile/hwang-sok-yong/'}],
 influenceNote:'Hwang is a major modern Korean novelist whose realist and historically engaged fiction addresses labor, war, dictatorship, division, and reconciliation. Exile and imprisonment interrupted his career but also became part of the history surrounding his public work; his novels have since circulated widely in translation.',
 signatureTerm:'historical realism and divided Korea'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated two Hwang Sok-yong books and his author profile.');
