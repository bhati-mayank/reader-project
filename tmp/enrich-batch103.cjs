const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const files = ['one','two','three','four','five','six','seven','eight'].map(n => path.join(root, 'db', `catalog-phase-${n}.json`));
const cats = files.map(f => ({ f, c: JSON.parse(fs.readFileSync(f, 'utf8')) }));
const bnPath = path.join(root, 'db/book-notes.json');
const anPath = path.join(root, 'db/author-notes.json');
const bn = JSON.parse(fs.readFileSync(bnPath, 'utf8'));
const an = JSON.parse(fs.readFileSync(anPath, 'utf8'));
const S = {
  bio: {label:'United Nations, Chingiz Aitmatov centenary observance',url:'https://documents.un.org/doc/undoc/gen/n19/013/18/pdf/n1901318.pdf'},
  heritage: {label:'Aitmatov International Foundation, The White Ship',url:'https://books.google.com/books?id=t_bQzgEACAAJ'},
  white: {label:'Kirkus Reviews, The White Ship',url:'https://www.kirkusreviews.com/book-reviews/a/chingiz-aitmatov/the-white-ship-2/'},
  day: {label:'Indiana University Press, The Day Lasts More Than a Hundred Years',url:'https://iupress.org/9780253058683/the-day-lasts-more-than-a-hundred-years/'},
  dayj: {label:'JSTOR, The Day Lasts More Than a Hundred Years',url:'https://www.jstor.org/stable/j.ctv1bxh668'},
  jamila: {label:'El País, “Jamila” by Chingiz Aitmatov',url:'https://elpais.com/quadern/2026-01-06/jamila-de-txinguiz-aitmatov-un-equilibri-entre-la-lleialtat-sovietica-i-el-poble-kirguis.html'}
};
const entries = {
  'Jamila': {
    desc:'During the Second World War, young Seit watches his sister-in-law Jamila and the quiet Daniyar haul grain from the fields to the railway station while the men of their Kyrgyz village are away at the front. Their growing closeness changes how Seit sees love, art, and the steppe. Told through his recollections as a painter, the novella makes a village story carry questions of personal freedom and cultural belonging.',
    syn:'A teenage narrator recalls how wartime work in a Kyrgyz village brings his sister-in-law Jamila and the reserved Daniyar together—and awakens his own artistic vision.',
    ctx:'First published in 1958, the novella frames its story through Seit’s later perspective as an artist. Its wartime rural setting and music of Daniyar’s singing connect an intimate love story with Kyrgyz landscape and cultural memory.',
    fact:'The novella’s early international reception was shaped by its French translation by Louis Aragon, who praised it in an influential preface; that praise helped introduce Aitmatov to readers beyond the Soviet Union.',
    themes:[['Art and perception','Seit’s account shows how an encounter with love and music alters the way he sees the world and imagines himself as an artist.'],['Freedom and social expectation','Jamila’s choices press against the roles assigned to her in a village shaped by wartime absence.'],['Place and memory','The steppe, harvest work, and songs make Kyrgyz everyday life central to the story’s emotional world.']], source:S.jamila
  },
  'The Day Lasts More Than a Hundred Years': {
    desc:'On the remote Boranly-Burannyi railway siding, track worker Edigei sets out to bury his friend Kazangap at the ancestral cemetery of Ana-Beyit. The journey through the steppe opens into memories, local legend, and a science-fiction strand that reaches beyond Earth. Aitmatov braids these scales to ask what happens to human memory and inherited identity when official power tries to erase them.',
    syn:'A railway worker’s journey to bury a friend unfolds alongside memories of steppe life, ancestral legend, and a speculative space-age plot.',
    ctx:'The novel first appeared in Russian in 1980 under the title *The Day Lasts More Than a Hundred Years*; an English edition uses the title *The Place of the Skull*. Its linked narrative layers local history and myth with Soviet-era futurism.',
    fact:'The novel made “mankurt”—a figure from the book’s Central Asian legend, stripped of memory and kinship—an influential literary image for coerced forgetting. The term is Aitmatov’s literary use of a legend, not a neutral historical category.',
    themes:[['Memory and belonging','The burial journey asks how family, place, and remembered history hold a community together.'],['Modernity and tradition','Railways, space programs, and bureaucracy meet older customs and stories without resolving their tension.'],['Power and forgetting','The mankurt legend gives the novel a stark metaphor for what happens when people are separated from memory and kin.']], source:S.day
  },
  'The White Ship': {
    desc:'A lonely boy lives at a remote forest outpost with his grandfather Momun, whose stories offer a larger world than the adults around them provide. The boy watches a white ship on Issyk-Kul Lake and dreams of joining the father he imagines aboard it, while the legend of the Horned Mother Deer shapes his sense of kinship and right conduct. Aitmatov’s compact novella brings a child’s imaginative life into painful contact with adult cruelty and environmental harm.',
    syn:'At a remote forest post, a boy’s stories about a white ship and the Horned Mother Deer sustain his bond with his grandfather and his hopes for escape.',
    ctx:'The novella was first published in Russian in 1970, under the title *The White Steamship* and also associated with the title *After the Tale*. Its oral legend and child-centered perspective draw on Kyrgyz cultural material while confronting the pressures of Soviet modernity.',
    fact:'The work’s alternative title, *After the Tale*, points to its structure: a folktale told by the grandfather becomes part of the boy’s attempt to understand the adult world.',
    themes:[['Imagination and survival','The boy’s private stories help him make meaning in a world where adults rarely explain themselves.'],['Tradition and responsibility','The Horned Mother Deer legend links cultural memory to choices about kinship and the natural world.'],['Childhood and power','The story exposes how little control a child has when adults treat his needs and beliefs as disposable.']], source:S.white
  }
};
for (const [title, x] of Object.entries(entries)) {
  const key = `${title} (Chingiz Aitmatov)`;
  let found = 0;
  for (const {f,c} of cats) for (const g of c.library || []) if (g.author?.name === 'Chingiz Aitmatov') for (const b of g.books || []) if (b.title === title) {
    found++; b.description=x.desc; b.content.about=x.desc; b.content.historical_context=x.ctx;
    b.themes=x.themes.map(([theme,description])=>({theme,description}));
  }
  if (found !== 1) throw new Error(`${title}: expected one catalog entry, found ${found}`);
  bn[key] = {synopsis:x.syn,notes:[{label:'Context and sourcing',text:x.ctx,source:x.source},{label:'Detail behind the work',text:x.fact,source:x.source},{label:'Quotation status',text:'Quotation pending: verify exact wording and translator against the selected edition before adding an excerpt.'}]};
}
const bio='Chingiz Aitmatov (1928–2008) was a Kyrgyz novelist and short-story writer who wrote in both Kyrgyz and Russian. Raised in Sheker, he worked in agriculture before developing his literary career; his father, a Kyrgyz Soviet official, was arrested during the Great Purge and executed in 1938, a family history that gave his later writing a keen awareness of political violence and interrupted memory. Stories such as *Jamila* brought international attention to Kyrgyz settings and oral traditions, while later fiction joined village life, legend, and speculative elements. He also served as a diplomat for the Soviet Union and independent Kyrgyzstan. His work made Central Asian experience legible to global readers without reducing it to regional color.';
an['Chingiz Aitmatov']={born:'1928–2008',lifeNote:bio,period:'Soviet and post-Soviet Kyrgyz literature; twentieth-century world literature',style:'Fiction that combines psychologically direct storytelling with Kyrgyz oral tradition, landscape, myth, and speculative or allegorical structures.',influences:'Kyrgyz language and oral culture, rural life in the Talas region, Soviet modernity, and the political violence surrounding his family.',signatureThemes:['Memory and inherited identity','Tradition and modernity','Freedom and social expectation','Human relationships with nature'],historicalContext:'Aitmatov wrote from within the Kyrgyz Soviet republic and continued publishing after Kyrgyzstan became independent. His father’s execution in 1938 belongs to the documented history of the Stalinist purges; claims about the particular effects of that event on individual works should be framed as literary interpretation.',literarySignificance:'Aitmatov became one of the most widely translated Kyrgyz writers. His fiction brought Kyrgyz settings, legends, and social experience into international literature while questioning the costs of state power and rapid modernization.',readingStart:'*Jamila* is an accessible early novella; *The Day Lasts More Than a Hundred Years* shows the breadth of his later narrative method.',factSources:[S.bio,S.jamila,S.day]};
for (const {f,c} of cats) { const n=JSON.stringify(c,null,2)+'\n'; if(n!==fs.readFileSync(f,'utf8'))fs.writeFileSync(f,n); }
fs.writeFileSync(bnPath,JSON.stringify(bn,null,2)+'\n'); fs.writeFileSync(anPath,JSON.stringify(an,null,2)+'\n');
console.log('Batch 103 complete: three Chingiz Aitmatov works and author profile.');
