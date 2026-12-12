const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const loc={label:'Library of Congress, Kim Văn Kiều Ca manuscript',url:'https://www.loc.gov/item/2021667459/'};
const nom={label:'Vietnamese Nôm Preservation Foundation, Truyện Kiều introduction',url:'https://nomfoundation.org/nom-project/tale-of-kieu/kieu-introduction?uiLang=en'};
const data={
 'The Tale of Kiều (Nguyễn Du)':{
  description:'In this 3,254-line narrative poem, the gifted Thúy Kiều promises herself to Kim Trọng, then gives up her security to protect her family after her father is falsely accused. The years that follow take her through separation, exploitation, and repeated reversals, while the poem tests the pull between personal desire, family duty, social constraint, and spiritual belief. Nguyễn Du reshapes a Chinese prose romance into Vietnamese lục bát verse, giving the inherited plot a distinctive language and moral force.',
  synopsis:'After her family is disgraced, the talented Thúy Kiều sacrifices her own future to protect them; the poem follows her through years of separation and hardship as questions of duty, agency, and compassion remain in view.',
  context:'The work’s formal title is *Đoạn trường tân thanh* (“A New Cry from a Broken Heart”); it is widely known as *Truyện Kiều* or *The Tale of Kiều*. Nguyễn Du adapted a Chinese prose romance into 3,254 lines of Vietnamese lục bát (six-eight) verse, written in the chữ Nôm script. Yale’s bilingual edition is translated and annotated by Huỳnh Sanh Thông; quotations differ among English versions.',
  fact:'No single definitive early text survives: the Nôm Preservation Foundation has digitized six variant versions, ranging from an 1866 woodblock edition to the 1904 Imperial Edition.',
  source:loc,
  other:nom
 }
};
for(const [key,x] of Object.entries(data)){
 const title=key.slice(0,key.indexOf(' (')); const group=c.library.find(g=>g.author?.name==='Nguyễn Du'); const book=group.books.find(i=>i.title===title);
 book.description=x.description;book.content.about=x.description;book.content.historical_context=x.context;book.content.author_bio='Nguyễn Du (1765–1820) was a Vietnamese poet and court official whose *Truyện Kiều* became a defining work of Vietnamese literature. He adapted a Chinese narrative into Vietnamese Nôm verse and is remembered for his sympathy toward people caught between personal feeling and social obligation.';
 book.themes=[{theme:'Family duty and personal choice',description:'The obligations that constrain a person’s freedom and shape sacrifice.'},{theme:'Suffering and compassion',description:'How hardship can deepen empathy for people facing injustice.'},{theme:'Fate, agency, and moral life',description:'The tensions between spiritual belief, social pressures, and individual decisions.'}];
 const rec=b[key]||(b[key]={});rec.synopsis=x.synopsis;rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));rec.notes.push({label:'Description context and source',text:x.context,source:x.source});rec.notes.push({label:'Quotation status',text:'Quotation pending: multiple English translations are in circulation, including Huỳnh Sanh Thông’s bilingual edition. Confirm which translation the catalog intends before adding quoted wording.'});rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.other});b[title]={synopsis:x.synopsis,notes:rec.notes};
}
a['Nguyễn Du']={
 born:'1765–1820; born in Thăng Long (present-day Hanoi), Vietnam; died in Huế.',
 lifeNote:'Nguyễn Du was born into a powerful scholarly and official family during the late Lê period. Orphaned young, he lived through dynastic upheaval and spent years away from court service before entering the Nguyễn administration after its establishment. He later served in several government posts, including a diplomatic mission to Qing China. His writing moved between Chinese-language poetry and Vietnamese works in chữ Nôm. *Truyện Kiều*, his most enduring work, transforms a Chinese prose romance into a Vietnamese narrative poem whose attention to female suffering, family duty, and compassion has made it central to the country’s literary culture. UNESCO joined Vietnam’s 2015 commemoration of the 250th anniversary of his birth.',
 funFacts:[
  {kind:'written in chữ Nôm',text:'*Truyện Kiều* was written in chữ Nôm, a script used to write Vietnamese, and its 3,254 lines use the lục bát six-eight verse form.',source:nom},
  {kind:'a work with textual variants',text:'Because early copies circulated in manuscript and woodblock editions, no single definitive early text is known; digitized witnesses include six versions from 1866 to 1904.',source:nom},
  {kind:'an internationally recognized legacy',text:'UNESCO approved participation in the 2015 commemoration marking 250 years since Nguyễn Du’s birth.',source:{label:'Vietnam News Agency, Nguyễn Du biography',url:'https://nvsk.vnanet.vn/nguyen-du-6776.vna'}}
 ],
 factSources:[nom,loc,{label:'Vietnam News Agency, Nguyễn Du biography',url:'https://nvsk.vnanet.vn/nguyen-du-6776.vna'}],
 influenceNote:'Nguyễn Du is regarded as one of Vietnam’s greatest poets, and *Truyện Kiều* holds an exceptional place in the country’s literary and cultural life. Its adaptation of a Chinese story into Vietnamese Nôm verse and its enduring attention to injustice, suffering, and moral feeling have made it a touchstone for readers, reciters, and writers. English readers encounter multiple translations, each making different choices about the poem’s sound and form.',
 signatureTerm:'lục bát verse and Vietnamese Nôm literature'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated The Tale of Kiều and Nguyễn Du profile.');
