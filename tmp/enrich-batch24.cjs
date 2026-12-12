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
  'Austerlitz (W. G. Sebald)': {
    description: 'An unnamed narrator meets Jacques Austerlitz, an architectural historian whose conversations range across Europe’s stations, fortresses, and institutions. As Austerlitz tries to understand his own past, Sebald’s image-rich, digressive narrative follows the fragile links between personal memory, displacement, and the histories that places preserve.',
    note: 'First published in German in 2001, Austerlitz blends fiction, historical reflection, architectural observation, and photographs. The English edition was translated by Anthea Bell. Its shifting frame and documentary-looking images are part of the novel’s design; they do not make it a straightforward memoir.',
    noteSource: source('Penguin, Austerlitz', 'https://www.penguin.co.uk/books/26636/austerlitz-by-sebald-w-g/9780241984482'),
    pending: 'Quotation pending: the catalog does not specify a translation, and the English editions use translated wording.'
  },
  'The Rings of Saturn (W. G. Sebald)': {
    description: 'After a walking tour through Suffolk, a first-person narrator lets the county’s coast, villages, and buildings open into stories of natural history, empire, literature, and loss. Part travel narrative and part meditation, the book follows the associations of a solitary walk rather than a conventional plot.',
    note: 'The German subtitle Eine englische Wallfahrt means “An English Pilgrimage.” Sebald’s 1995 book is organized around a walk in Suffolk, but its digressions travel across centuries and continents; it combines travel writing, historical reflection, photographs, and essayistic prose. The English translation is by Michael Hulse.',
    noteSource: source('Cambridge University Press, “East Anglia” in W. G. Sebald in Context', 'https://www.cambridge.org/core/books/abs/w-g-sebald-in-context/east-anglia/0C3054865B0DAE5CFDD89A765A6089D4'),
    pending: 'Quotation pending: the catalog does not identify an English translation; the original is German.'
  },
  'Berlin Alexanderplatz (Alfred Döblin)': {
    description: 'Freshly released from prison in Weimar Berlin, Franz Biberkopf resolves to live honestly, but the city’s noise, temptations, and shifting alliances repeatedly test that promise. Döblin makes Berlin itself a force in the story, using street speech, headlines, advertisements, songs, and abrupt changes of voice to build a restless urban panorama.',
    note: 'Published in 1929 with the subtitle Die Geschichte vom Franz Biberkopf (“The Story of Franz Biberkopf”), the novel helped renew the German city novel. Döblin drew on montage and multiple registers—street talk, journalism, popular songs, and biblical material—to make the metropolis part of the book’s form. English translations differ, and the catalog does not specify an edition, so the quote remains pending.',
    noteSource: source('German Historical Museum, LeMO, “Alfred Döblin: Berlin Alexanderplatz”', 'https://www.dhm.de/lemo/kapitel/weimarer-republik/kunst-und-kultur/alfred-doeblin-berlin-alexanderplatz'),
    pending: 'Quotation pending: the catalog does not specify which English translation or German edition to quote.'
  }
};

const changed = [];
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
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['W. G. Sebald'] = {
  born: 'Born 18 May 1944 in Wertach, Bavaria · died 14 December 2001 in Norfolk, England.',
  lifeNote: 'Winfried Georg Sebald was born in postwar Germany and moved to England in 1966. He taught German and European literature at the University of East Anglia in Norwich from 1970, and in 1989 founded its British Centre for Literary Translation. After years of literary scholarship, he became widely known for prose works that move between fiction, travel, biography, photographs, and historical inquiry. The Emigrants, The Rings of Saturn, and Austerlitz trace how displacement and inherited violence shape what can be remembered or told.',
  funFacts: [
    { kind: 'A scholar and translator’s advocate', text: 'Sebald taught at the University of East Anglia and founded the British Centre for Literary Translation there in 1989, later serving as its director.', source: source('Deutsche Biographie, W. G. Sebald', 'https://www.deutsche-biographie.de/gnd119310007.html') },
    { kind: 'A late turn to literary prose', text: 'Sebald’s work as a critic and academic continued alongside his fiction; his prose books deliberately cross familiar boundaries among essay, biography, travel writing, and novel.', source: source('University of Washington, Sebald biography and symposium archive', 'https://courses.washington.edu/sebald/SebaldBiography/SebaldBiography.html') },
    { kind: 'A final novel published in 2001', text: 'Austerlitz appeared in 2001, the year Sebald died. It brought together his recurring attention to exile, European places, and the difficult recovery of personal and collective memory.', source: source('Deutsche Biographie, W. G. Sebald', 'https://www.deutsche-biographie.de/gnd119310007.html') }
  ],
  influenceNote: 'Sebald’s distinctive prose combines patient observation with documentary-looking images and long associative histories. Writers and critics have drawn on his way of connecting an individual life to Europe’s histories of exile, violence, and forgetting, while the hybrid form of his books continues to resist easy genre labels.',
  signatureTerm: { term: 'Documentary fiction', summary: 'Fiction that borrows the appearance or materials of documentary records.', text: 'Sebald’s photographs and factual references create a documentary texture, while his books remain literary constructions whose narrators and characters should not simply be equated with the author.' }
};

authors['Alfred Döblin'] = {
  born: 'Born 10 August 1878 in Stettin, Prussia · died 26 June 1957 in Emmendingen, West Germany.',
  lifeNote: 'Alfred Döblin was a physician as well as a novelist, and practiced as a neurologist in Berlin while writing fiction. His early work made him a leading figure in German Expressionism, but Berlin Alexanderplatz (1929) became his best-known achievement: a modern city novel whose montage of voices and media captures the unstable life of Weimar Berlin. After Hitler came to power in 1933, Döblin fled into exile, became a French citizen, and later escaped to the United States. He returned to Europe after the war, carrying a literary career shaped by political upheaval, migration, and formal experiment.',
  funFacts: [
    { kind: 'A practicing neurologist', text: 'Döblin trained in medicine and worked as a physician specializing in nervous diseases in Berlin while establishing himself as a writer.', source: source('German Historical Museum, LeMO, Alfred Döblin biography', 'https://www.dhm.de/lemo/biografie/alfred-doeblin') },
    { kind: 'Exile across Europe and the United States', text: 'Döblin fled Germany in 1933, became a French citizen in 1936, and escaped to the United States in 1940 before returning to Europe after the war.', source: source('German Historical Museum, LeMO, Alfred Döblin biography', 'https://www.dhm.de/lemo/biografie/alfred-doeblin') },
    { kind: 'Montage in the modern city novel', text: 'Berlin Alexanderplatz layers street speech, advertisements, news, songs, and literary language; this collage-like form helped make the novel a landmark of German modernism.', source: source('German Historical Museum, LeMO, “Alfred Döblin: Berlin Alexanderplatz”', 'https://www.dhm.de/lemo/kapitel/weimarer-republik/kunst-und-kultur/alfred-doeblin-berlin-alexanderplatz') }
  ],
  influenceNote: 'Döblin expanded the modern novel through montage, polyphony, and the treatment of the city as a shaping force. Berlin Alexanderplatz became a key work of literary modernism and influenced later writers interested in fractured urban experience and the collision of everyday speech with mass media.',
  signatureTerm: { term: 'Montage', summary: 'A compositional method that places distinct fragments or registers beside one another.', text: 'Berlin Alexanderplatz assembles headlines, songs, street talk, documents, and narration so that Berlin’s competing voices enter the novel directly.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 24: updated ${changed.length} books and 2 author profiles.`);
