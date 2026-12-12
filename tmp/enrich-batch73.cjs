const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const c=JSON.parse(fs.readFileSync(path.join(root,'db/catalog-phase-seven.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(root,'db/book-notes.json'),'utf8'));
const a=JSON.parse(fs.readFileSync(path.join(root,'db/author-notes.json'),'utf8'));
const ibsen={label:'University of Oslo, Virtual Ibsen Centre, A Doll’s House',url:'https://www.hf.uio.no/is/english/services/virtual-ibsen-centre/on-ibsen-s-work/du/'};
const unesco={label:'UNESCO Memory of the World, A Doll’s House',url:'https://www.unesco.org/en/memory-world/henrik-ibsen-dolls-house'};
const blood={label:'Bloomsbury, Blood Wedding',url:'https://www.bloomsbury.com/us/blood-wedding-9781350175280/'};
const bernarda={label:'Editorial Edaf, Blood Wedding / The House of Bernarda Alba',url:'https://www.edaf.net/libro/bodas-de-sangre-la-casa-de-bernarda-alba_88060/'};
const pf={label:'Poetry Foundation, Federico García Lorca',url:'https://www.poetryfoundation.org/poets/federico-garcia-lorca'};
const group=(name)=>c.library.find(g=>g.author?.name===name);
const entries={
 'A Doll\'s House (Henrik Ibsen)':{
  description:'Nora Helmer appears to be a carefree wife in a secure marriage, but she has secretly borrowed money to save her husband’s life and forged a signature to obtain it. When the secret threatens to surface, the household’s affectionate routines reveal a deeper struggle over law, money, gender, and who gets to decide what counts as moral. Ibsen’s 1879 play turns a domestic crisis into a searching drama of self-knowledge and freedom.',
  synopsis:'Nora’s concealed loan and forged signature put pressure on her marriage just as her husband’s new position makes the household seem secure.',
  context:'The original title, *Et dukkehjem*, is traditionally translated *A Doll’s House*. First published in 1879, the play was Ibsen’s first international success and became a landmark of modern realist drama. The Virtual Ibsen Centre notes that the Laura Kieler affair played a part in the play’s dramatic conflict, while the character Nora is not simply a portrait of Kieler.',
  fact:'The first edition of 8,000 copies sold out in less than a month, then unprecedented for Ibsen; the play became his first international success.',source:ibsen,other:unesco
 },
 'Blood Wedding (Federico García Lorca)':{
  description:'In a rural Andalusian community, a bride prepares to marry a man chosen within the expectations of family and village life, even as her attachment to Leonardo pulls her toward a different future. The wedding day gathers love, old family violence, and the force of social convention into a tragedy where desire feels both intimate and larger than the people who experience it. Lorca blends peasant realism with lyrical language and symbolic, almost ritual figures.',
  synopsis:'A bride’s arranged marriage is unsettled by her enduring passion for Leonardo, reopening a family feud and driving the play toward a tragic reckoning.',
  context:'Lorca’s *Bodas de sangre* (1933) is set in Andalusia and draws on rural life and Spanish popular tradition while using innovative dramatic techniques. Its English title *Blood Wedding* is not a quotation-level translation source; the catalog does not specify an edition.',
  fact:'Bloomsbury describes the play as joining innovative dramatic technique with Spanish popular tradition.',source:blood
 },
 'The House of Bernarda Alba (Federico García Lorca)':{
  description:'After her husband’s death, Bernarda Alba imposes an eight-year mourning period on her five daughters and demands that the household obey her rules. In the closed world of the house, a young man’s engagement to the eldest daughter sharpens rivalries among the sisters and puts Bernarda’s authority under pressure. Lorca’s final play turns a domestic space into an intense study of desire, repression, class, reputation, and the consequences of enforced silence.',
  synopsis:'A widowed matriarch enforces an eight-year mourning period on her five daughters, whose private desires strain the strict order of the household.',
  context:'Lorca completed *La casa de Bernarda Alba* in 1936, shortly before his death; it was first staged after his death. The play is often read alongside *Blood Wedding* and *Yerma*, although “rural trilogy” is a critical grouping rather than a title Lorca gave the three works.',
  fact:'The play’s action remains within the Alba household, where the domestic walls make Bernarda’s control and her daughters’ confinement visible.',source:bernarda
 }
};
for(const [key,x] of Object.entries(entries)){
 const match=key.match(/^(.*) \((.*)\)$/),title=match[1],author=match[2];const book=group(author).books.find(z=>z.title===title);book.description=x.description;book.content.about=x.description;book.content.historical_context=x.context;
 book.content.author_bio=author==='Henrik Ibsen'?'Henrik Ibsen (1828–1906) was a Norwegian playwright whose psychologically detailed dramas placed private crises within broader questions of social convention, responsibility, and freedom. *A Doll’s House* helped make him an international figure.':'Federico García Lorca (1898–1936) was a Spanish poet, playwright, and theater director associated with the Generation of ’27. His work joined Andalusian folklore and popular song with lyrical and experimental drama.';
 book.themes=author==='Henrik Ibsen'?[{theme:'Gender and social convention',description:'How marriage and law assign different freedoms and duties to women and men.'},{theme:'Truth and responsibility',description:'What people owe one another when private decisions come to light.'},{theme:'Self-knowledge',description:'The search for an independent moral judgment.'}]:[{theme:'Desire and repression',description:'The collision between personal longing and social rules.'},{theme:'Family honor and violence',description:'How inherited conflict and public reputation shape private choices.'},{theme:'Freedom and confinement',description:'The limits imposed by gender, class, and household authority.'}];
 const rec=b[key]||(b[key]={});rec.synopsis=x.synopsis;rec.notes=(rec.notes||[]).filter(n=>!['Description context and source','Quotation status','A detail behind the work'].includes(n.label));rec.notes.push({label:'Description context and source',text:x.context,source:x.source});rec.notes.push({label:'Quotation status',text:'Quotation pending: the catalog does not identify the English translation or edition. Verify the chosen wording before adding a quotation.'});rec.notes.push({label:'A detail behind the work',text:x.fact,source:x.other||x.source});b[title]={synopsis:x.synopsis,notes:rec.notes};
}
a['Federico García Lorca']={
 born:'Born 5 June 1898, Fuente Vaqueros, Granada, Spain · killed August 1936 near Granada.',
 lifeNote:'Federico García Lorca grew up near Granada and studied law at the University of Granada before moving to Madrid in 1919, where he joined a circle of avant-garde artists later associated with the Generation of ’27. He wrote poetry and plays that draw on Andalusian song, folklore, rural life, and surrealist experiment. His 1928 *Romancero gitano* brought him wide attention; after a 1929–30 stay in New York, his poetry and theater took on new forms. In 1932 he cofounded La Barraca, a traveling university theater group that brought classical Spanish drama to towns across the country. Lorca was arrested by Nationalist forces at the start of the Spanish Civil War and executed near Granada in August 1936; his body has never been found, and its burial place remains unknown. His writing on desire, authority, and social repression continues to shape his literary legacy.',
 funFacts:[
  {kind:'a traveling theater company',text:'Lorca cofounded La Barraca, which performed Spanish classics and his plays in town squares across Spain.',source:pf},
  {kind:'poet of duende',text:'In a 1933 lecture, Lorca explored duende, a Spanish idea of artistic force associated with deep song and performance.',source:pf},
  {kind:'a missing grave',text:'Lorca was executed by firing squad near Granada in August 1936, and his body was never found.',source:pf}
 ],
 factSources:[pf,{label:'Spanish Archives Portal, Federico García Lorca authority record',url:'https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/66752/imprimir'}],
 influenceNote:'Lorca is one of the central Spanish poets and playwrights of the twentieth century. His writing helped renew Spanish theater through a combination of popular traditions, poetic symbolism, social criticism, and formal experiment. His execution during the Civil War and the continued uncertainty surrounding his remains have made the history of his life and death inseparable from his literary legacy.',
 signatureTerm:'duende, Andalusian song, and poetic theater'
};
for(const [f,x] of [['catalog-phase-seven.json',c],['book-notes.json',b],['author-notes.json',a]])fs.writeFileSync(path.join(root,'db',f),JSON.stringify(x,null,2)+'\n');
console.log('Updated three plays by Ibsen and Lorca, and Lorca’s author profile.');
