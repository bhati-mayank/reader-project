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
  "Zeno's Conscience (Italo Svevo)": {
    description: 'At his psychoanalyst’s urging, Zeno Cosini writes an account of his life that keeps exposing the gap between his explanations and his actions. His efforts to quit smoking, memories of his father, uneasy path to marriage, and role in a family business become episodes in a comic, self-questioning portrait of a man who cannot quite trust his own story.',
    note: 'Published in 1923, the novel presents Zeno’s memoir as part of a course of psychoanalysis. Its first-person account moves through episodes rather than a straightforward chronology, letting Zeno’s habits of rationalization and self-deception shape how readers see his life. The setting is Trieste, and recurring subjects include smoking, family, marriage, and business.',
    noteSource: source('Loescher, La coscienza di Zeno', 'https://www.loescher.it/dettaglio/opera/O_V243/La-coscienza-di-Zeno'),
    pending: 'Quotation pending: the catalog does not specify an edition or translator, and translated wording varies.'
  },
  'Invisible Cities (Italo Calvino)': {
    description: 'Marco Polo reports to Kublai Khan on fifty-five imagined cities, each rendered in a brief, luminous description. As their conversations return to themes such as memory, desire, signs, and exchange, the book turns the act of describing a place into a way of thinking about how people inhabit and remember cities.',
    note: 'Calvino’s 1972 book arranges its fifty-five city portraits into recurring thematic groups, interwoven with conversations between Marco Polo and Kublai Khan. Its frame is inspired by the historical traveler and ruler, but the cities themselves are inventions; a publisher’s description identifies Venice as the single city gradually emerging through Polo’s accounts.',
    noteSource: source('Penguin, Invisible Cities', 'https://www.penguin.co.uk/books/357001/invisible-cities-by-calvino-italo/9780099429838'),
    pending: 'Quotation pending: the catalog does not specify a translation; the English wording differs by edition.'
  },
  "If on a winter's night a traveler (Italo Calvino)": {
    description: 'You begin reading a new novel, only to find its text interrupted; searching for the rest draws you into the story of another reader and a succession of very different novel openings. Calvino makes the reader a character and turns the desire to finish a book into a playful investigation of storytelling, translation, publishing, and reading itself.',
    note: 'The novel alternates the second-person reader’s search for the continuation of a book with the opening chapters of several other, stylistically distinct novels. The interruptions are part of its design: the frame follows two readers trying to reach an ending while the book keeps opening new narrative possibilities. The cited English edition is translated by William Weaver.',
    noteSource: source('Penguin Random House, If on a Winter’s Night a Traveler', 'https://www.penguinrandomhouse.com/books/23123/if-on-a-winters-night-a-traveler-by-italo-calvino/'),
    pending: 'Quotation pending: the catalog does not specify an edition; the cited publisher lists William Weaver for one English edition.'
  },
  'Cosmicomics (Italo Calvino)': {
    description: 'Across twelve fantastical stories, the ancient narrator Qfwfq recounts episodes sparked by scientific ideas about the universe’s origins and development. Calvino turns abstract questions about cosmic expansion, matter, evolution, and life into intimate, often comic encounters, mixing speculative science with fable and human feeling.',
    note: 'The original Italian collection Le cosmicomiche appeared in 1965. Its stories take scientific propositions as imaginative starting points and place the recurring narrator Qfwfq within cosmic and evolutionary change. English-language collections can differ in contents and translation, so this note refers to the original collection rather than assuming a later expanded volume.',
    noteSource: source('Penguin, Cosmicomics', 'https://www.penguin.co.uk/books/451550/cosmicomics-by-calvino-italo/9780241573709'),
    pending: 'Quotation pending: the catalog does not specify the English edition or translator.'
  }
};
let changed = 0;
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = records[key];
  if (!d) continue;
  book.description = d.description;
  const note = books[key] || (books[key] = {});
  note.synopsis = d.description;
  note.quote = null;
  note.notes = (note.notes || []).filter(n => !['Description context and source', 'Quotation status'].includes(n.label));
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  note.notes.push({ label: 'Quotation status', text: d.pending });
  changed++;
}
if (changed !== Object.keys(records).length) throw new Error(`Updated ${changed}/${Object.keys(records).length}`);
authors['Italo Svevo'] = {
  born: 'Born 19 December 1861 in Trieste · died 13 September 1928 near Motta di Livenza.',
  lifeNote: 'Italo Svevo was the pen name of Ettore Schmitz, a Triestine writer whose life crossed Italian, German, and Central European cultures. After working in a bank, he joined his in-laws’ business; the poor reception of his first two novels led to a long pause in publishing fiction. He returned with Zeno’s Conscience in 1923. His friendship with James Joyce helped bring his writing to wider attention, and the novel’s comic, self-divided narrator made Svevo a major figure in Italian modernism.',
  funFacts: [
    { kind: 'A name that joins cultures', text: 'Svevo’s pen name combines “Italo” and “Svevo” (“Italian” and “Swabian”), reflecting the layered cultural setting of Trieste and his own background as Ettore Schmitz.', source: source('Penguin Classics, Zeno’s Conscience sample', 'https://cdn.penguin.co.uk/dam-assets/books/9780241372609/9780241372609-sample.pdf#page=2') },
    { kind: 'A long return to fiction', text: 'After his first two novels, Una vita (1892) and Senilità (1898), received little attention, Svevo largely stopped publishing fiction for about two decades before writing Zeno’s Conscience.', source: source('Loescher, La coscienza di Zeno', 'https://www.loescher.it/dettaglio/opera/O_V243/La-coscienza-di-Zeno') },
    { kind: 'Joyce as an early champion', text: 'Svevo met James Joyce in Trieste while taking English lessons. Joyce later helped direct French literary attention to Zeno’s Conscience.', source: source('Penguin Classics, Zeno’s Conscience sample', 'https://cdn.penguin.co.uk/dam-assets/books/9780241372609/9780241372609-sample.pdf#page=2') }
  ],
  influenceNote: 'Svevo brought psychoanalytic ideas, comic self-deception, and fractured first-person narration into the Italian novel. Zeno’s Conscience is now regarded as a landmark of European modernism, and its belated recognition helped recover Svevo’s earlier fiction for readers.',
  signatureTerm: { term: 'Unreliable narrator', summary: 'A narrator whose account readers have reason to question.', text: 'Zeno presents his memories as explanation and self-analysis, but the contradictions between his claims and conduct make his memoir part of the novel’s comedy and psychological insight.' }
};
authors['Italo Calvino'] = {
  born: 'Born 15 October 1923 in Santiago de las Vegas, Cuba · died 19 September 1985 in Siena, Italy.',
  lifeNote: 'Italo Calvino was born in Cuba to Italian parents and grew up in Sanremo after the family returned to Italy in 1925. During the Second World War he joined the Italian Resistance; afterward he settled in Turin, completed literary studies, and worked with the Einaudi publishing house. His fiction moved from stories shaped by the Resistance toward fables, speculative tales, and formally playful books that examine how stories organize experience.',
  funFacts: [
    { kind: 'Born in Cuba, formed in Liguria', text: 'Calvino was born near Havana in 1923; his family returned to Sanremo in 1925, where he spent much of his childhood.', source: source('Treccani, Italo Calvino', 'https://www.treccani.it/enciclopedia/italo-calvino_%28Enciclopedia-dell%27Italiano%29/') },
    { kind: 'Resistance experience', text: 'As a young man Calvino took part in the Italian partisan Resistance, an experience that informed his first novel, The Path to the Nest of Spiders (1947).', source: source('Treccani, Calvino, Italo', 'https://www.treccani.it/enciclopedia/italo-calvino_res-7bdda2ef-87e7-11dc-8e9d-0016357eee51_%28Enciclopedia-Italiana%29/') },
    { kind: 'Writer and editor', text: 'After moving to Turin, Calvino worked for Einaudi while developing his writing, a career that kept him close to contemporary Italian publishing and debate.', source: source('Treccani, Italo Calvino', 'https://www.treccani.it/enciclopedia/italo-calvino_%28Enciclopedia-dell%27Italiano%29/') }
  ],
  influenceNote: 'Calvino became one of the defining Italian writers of the twentieth century. His work connects postwar realism with fable, science, and formal experiment, while books such as Invisible Cities and If on a Winter’s Night a Traveler invite readers to notice the structures through which stories make worlds.',
  signatureTerm: { term: 'Metafiction', summary: 'Fiction that draws attention to its own construction and to the reader’s role.', text: 'In If on a Winter’s Night a Traveler, the act of reading becomes the plot, and interruptions and beginnings make the novel’s storytelling machinery visible.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${changed} books and 2 author profiles.`);
