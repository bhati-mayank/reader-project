const fs=require('node:fs');
const f='db/catalog-phase-seven.json',c=JSON.parse(fs.readFileSync(f,'utf8'));
for(const g of c.library||[])for(const b of g.books||[])if(g.author?.name==='Chingiz Aitmatov'&&b.title==='The Day Lasts More Than a Hundred Years')b.content.historical_context='First published in Russian in 1980, the novel takes its familiar English title from the Russian title, literally “And Longer Than a Century Lasts a Day.” It combines a single day’s burial journey in the steppe with memory, legend, and speculative scenes.';
fs.writeFileSync(f,JSON.stringify(c,null,2)+'\n');
const p='db/book-notes.json',n=JSON.parse(fs.readFileSync(p,'utf8'));
n['The Day Lasts More Than a Hundred Years (Chingiz Aitmatov)'].notes[0].text='First published in Russian in 1980 under a title literally meaning “And Longer Than a Century Lasts a Day.” The familiar English title preserves that sense; the novel’s narrative layers a burial journey with memory, legend, and speculative scenes.';
fs.writeFileSync(p,JSON.stringify(n,null,2)+'\n');
