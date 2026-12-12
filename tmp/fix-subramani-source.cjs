const fs=require('node:fs');
const p='db/author-notes.json',a=JSON.parse(fs.readFileSync(p,'utf8'));
a.Subramani.factSources.push({label:'Amit Ranjan, Encyclopedic Dictionary of Diasporic Indian English Writing (Springer Nature, 2025)',url:'https://doi.org/10.1007/978-981-96-0045-8_293'});
fs.writeFileSync(p,JSON.stringify(a,null,2)+'\n');
