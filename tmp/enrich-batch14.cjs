const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const catalogPath = path.join(root, 'db/catalog-phase-seven.json');
const bookPath = path.join(root, 'db/book-notes.json');
const authorPath = path.join(root, 'db/author-notes.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const books = JSON.parse(fs.readFileSync(bookPath, 'utf8'));
const authors = JSON.parse(fs.readFileSync(authorPath, 'utf8'));
const source = (label, url) => ({ label, url });

const records = {
  'Robinson Crusoe (Daniel Defoe)': {
    description: 'A young Englishman’s refusal of a settled life leads to shipwreck and decades of self-reliance on a remote island. Told as Crusoe’s own account, the novel mixes practical survival detail with questions of providence, labor, and the colonial assumptions of its age.',
    quote: { text: 'I was born in the year 1632, in the city of York', attribution: 'Crusoe, Chapter I, “Start in Life”; original English', source: source('Project Gutenberg, The Life and Adventures of Robinson Crusoe', 'https://www.gutenberg.org/cache/epub/521/pg521-images.html') },
    note: 'The original first-edition title described the book as the “Life and Strange Surprizing Adventures” of its mariner narrator; early readers encountered it in the form of Crusoe’s own life story.',
    noteSource: source('Library of Congress, The Life and Strange Surprising Adventures of Robinson Crusoe', 'https://www.loc.gov/item/09028151/')
  },
  'Emma (Jane Austen)': {
    description: 'Comfortable in money and position, Emma Woodhouse treats matchmaking as an amusement and confidently interprets the lives around her. Austen’s close, ironic narration lets readers see how Emma’s flattering theories about other people can outpace what she actually knows.',
    quote: { text: 'Emma Woodhouse, handsome, clever, and rich', attribution: 'Opening sentence, Chapter 1; original English', source: source('Cambridge University Press, Emma, edited by Janet Todd', 'https://assets.cambridge.org/97810094/32719/excerpt/9781009432719_excerpt.pdf') },
    note: 'Austen published the novel anonymously as the “Author of Pride & Prejudice”; the title names a heroine whose wealth gives the courtship plot a different starting point from Austen’s other novels.',
    noteSource: source('Jane Austen’s House, “Emma”', 'https://janeaustens.house/jane-austen/novels/emma/')
  },
  'David Copperfield (Charles Dickens)': {
    description: 'David tells the story of his life from childhood into adulthood, moving through family loss, exploitative work, school, friendship, and the search for a vocation. Dickens balances comic characters and reversals with a sharp account of how money and status shape a child’s choices.',
    quote: { text: 'Whether I shall turn out to be the hero of my own life', attribution: 'David, Chapter 1, “I Am Born”; original English', source: source('Project Gutenberg, David Copperfield', 'https://www.gutenberg.org/files/766/766-h/766-h') },
    note: 'The novel was issued in monthly serial parts from 1849 to 1850. Its first-person life story draws on some of Dickens’s experiences, but the Library of Congress classifies it as autobiographical fiction, not memoir.',
    noteSource: source('Project Gutenberg, David Copperfield; Library of Congress catalog record', 'https://www.loc.gov/item/19001692/')
  },
  "Tess of the d'Urbervilles (Thomas Hardy)": {
    description: 'Tess Durbeyfield’s rural family sees a supposed aristocratic connection as a route to security, but class, gender, and unequal power shape what follows. Hardy sets her intimate story against the beauty and hardship of Wessex and challenges the moral judgments imposed on women.',
    quote: { text: 'A Pure Woman', attribution: 'Subtitle of the novel; original English', source: source('Project Gutenberg, Tess of the d’Urbervilles', 'https://www.gutenberg.org/files/110/110-h/110-h.htm') },
    note: 'Hardy added the subtitle “A Pure Woman” after reading the final proofs. His own preface records that this judgment was disputed more than anything else in the book.',
    noteSource: source('Project Gutenberg, Tess of the d’Urbervilles, first-edition explanatory note', 'https://www.gutenberg.org/files/110/110-h/110-h.htm')
  },
  'Jude the Obscure (Thomas Hardy)': {
    description: 'Jude Fawley, a working-class boy drawn to learning, imagines a future at Christminster, Hardy’s fictional Oxford. As adult responsibilities and social rules narrow that ambition, the novel tests the costs of class barriers and restrictive ideas about education, marriage, and respectability.',
    quote: { text: 'The schoolmaster was leaving the village, and everybody seemed sorry.', attribution: 'Opening sentence, Part First, Chapter I; original English', source: source('Project Gutenberg, Jude the Obscure', 'https://www.gutenberg.org/files/153/153-h/153-h.htm') },
    note: 'The book’s attack on social restrictions provoked a fierce response; after the controversy over its publication, Hardy turned from novel writing to poetry.',
    noteSource: source('King’s College London, Thomas Hardy profile', 'https://www.kcl.ac.uk/people/thomas-hardy')
  }
};

const changed = [];
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = records[key];
  if (!d) continue;
  book.description = d.description;
  const note = books[key] || (books[key] = {});
  note.synopsis = d.description;
  note.quote = d.quote;
  note.notes = note.notes || [];
  note.notes = note.notes.filter(n => n.label !== 'Description context and source');
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Daniel Defoe'] = {
  born: 'Born in London in 1660 or 1661 · died in 1731.',
  lifeNote: 'Defoe worked across journalism, political writing, trade, and fiction. His public career was shaped by religious and political conflict: a satirical pamphlet brought prosecution, imprisonment, and the pillory in 1703. Robinson Crusoe appeared late in his life, after decades of writing in many forms.',
  funFacts: [
    { kind: 'A writer before he was a novelist', text: 'Defoe was already known as a journalist and political writer before Robinson Crusoe made him famous as a novelist.', source: source('National Portrait Gallery, Daniel Defoe', 'https://www.npg.org.uk/collections/search/person/mp01230/daniel-defoe') },
    { kind: 'The pillory and prison', text: 'In 1703 he was sentenced to stand in the pillory and imprisoned after publishing the satirical pamphlet The Shortest-Way with the Dissenters; the case grew from the pamphlet’s attack on religious persecution.', source: source('Oxford Handbook of Daniel Defoe', 'https://doi.org/10.1093/oxfordhb/9780198827177.001.0001') },
    { kind: 'A late-blooming novelist', text: 'Robinson Crusoe appeared in 1719, when Defoe was about sixty, after a long career in journalism, political agency, and pamphleteering.', source: source('The Oxford Handbook of Daniel Defoe', 'https://doi.org/10.1093/oxfordhb/9780198827177.001.0001') }
  ],
  influenceNote: 'Defoe helped establish the English novel’s documentary-sounding first-person voice. His fiction keeps the texture of journalism and travel writing while examining commerce, conscience, empire, and survival.',
  signatureTerm: { term: 'Defoean realism', summary: 'A practical, report-like narrative voice.', text: 'Defoe’s narrators often present extraordinary events through concrete details of money, work, travel, and daily survival.' }
};

authors['Thomas Hardy'] = {
  born: 'Born 2 June 1840 in Higher Bockhampton, Dorset · died 11 January 1928.',
  lifeNote: 'Hardy trained as an architect and spent his early adulthood working in London before returning to Dorset to write. Rural Wessex, social change, and the limits placed on people by class and custom recur through his novels. After the controversy surrounding Jude the Obscure, he stopped publishing novels and concentrated on poetry.',
  funFacts: [
    { kind: 'A Dorset childhood', text: 'Hardy grew up in Higher Bockhampton, a small Dorset hamlet whose rural landscape became central to his fictional Wessex.', source: source('Oxford Dictionary of National Biography, “Hardy, Thomas”', 'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article/580543641') },
    { kind: 'Architect before novelist', text: 'Before his literary career, Hardy trained and worked as an architect, including a period of study at King’s College London.', source: source('King’s College London, Thomas Hardy profile', 'https://www.kcl.ac.uk/people/thomas-hardy') },
    { kind: 'The last novel', text: 'The reception of Jude the Obscure was so hostile that Hardy abandoned novel writing and turned to poetry; the Pall Mall Gazette branded the book “Jude the Obscene.”', source: source('King’s College London, Thomas Hardy profile', 'https://www.kcl.ac.uk/people/thomas-hardy') }
  ],
  influenceNote: 'Hardy brought rural labor, class limits, gendered double standards, and the force of social convention into the center of the Victorian novel. His novels’ unsparing treatment of those pressures helped reshape later realist fiction; he then became a major twentieth-century poet.',
  signatureTerm: { term: 'Wessex', summary: 'Hardy’s fictionalized southwest England.', text: 'Hardy’s recurring Wessex setting turns local landscapes, dialects, and social histories into a connected imaginative region.' }
};

fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
fs.writeFileSync(bookPath, `${JSON.stringify(books, null, 2)}\n`);
fs.writeFileSync(authorPath, `${JSON.stringify(authors, null, 2)}\n`);
console.log(`Updated ${changed.length} entries and added profiles for Daniel Defoe and Thomas Hardy.`);
