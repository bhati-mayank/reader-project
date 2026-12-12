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
const entries = {
  'Zorba the Greek (Nikos Kazantzakis)': {
    description: 'A bookish Greek narrator meets Alexis Zorba in a portside café and invites him to Crete, where they attempt to run a lignite mine. Their partnership becomes a lively exchange between the narrator’s habit of analyzing life and Zorba’s appetite for direct experience, set against the work, landscape, and social life of the island. The original Greek title, *Life and Times of Alexis Zorbas*, gives the novel the shape of a life story; its English title centers the companion whose energy unsettles the narrator.',
    context: 'Published in Greek in 1946 as *Víos kai politía tou Aléxi Zorbá* (often rendered *Life and Times of Alexis Zorbas*), the novel draws on Kazantzakis’s experience working a lignite mine with Giorgis Zorbas. Alexis is a literary character shaped by that acquaintance, not a documentary portrait. The 2014 English translation by Peter Bien was made directly from the Greek and offers a different text from Carl Wildman’s long-circulating 1952 version.',
    src: source('Simon & Schuster, Zorba the Greek (Peter Bien translation); Kazantzakis Publications', 'https://www.simonandschuster.net/books/Zorba-the-Greek/Nikos-Kazantzakis/9781476782812'),
    fact: 'Kazantzakis’s encounter with the mine worker Giorgis Zorbas helped inspire the novel, but the fictional Alexis Zorba is a crafted character rather than a direct biography.',
    factSrc: source('Kazantzakis Publications, biography and timeline', 'https://www.kazantzakispublications.org/en/kazantzakis.html'),
    pending: 'Quotation pending: the catalog does not specify an English translation; Carl Wildman (1952) and Peter Bien (2014) use different wording.'
  },
  'The Last Temptation of Christ (Nikos Kazantzakis)': {
    description: 'Kazantzakis’s novel follows Jesus as a figure who experiences the demands of an ordinary human life alongside his religious calling. Its imaginative retelling places bodily fear, attachment, and spiritual struggle in sustained tension, asking what sacrifice means when the life being surrendered is vividly imaginable. The title points to the novel’s central dramatic device; it is a work of literary fiction, not a historical or devotional account.',
    context: 'First published in Greek in 1955, *The Last Temptation* is one of Kazantzakis’s major religious novels. It imagines the inner conflict of Jesus in deliberately human terms; the novel’s interpretive and theological controversy is part of its reception, not evidence that its fictional episodes are historical claims.',
    src: source('Encyclopaedia Britannica, Nikos Kazantzakis; Kazantzakis Publications', 'https://www.britannica.com/biography/Nikos-Kazantzakis'),
    fact: 'The novel’s spiritual subject and its fictional treatment of Jesus drew strong controversy, and its author’s work was publicly contested by church authorities; the book should be read as a novel, not as a historical source.',
    factSrc: source('Encyclopaedia Britannica, Nikos Kazantzakis', 'https://www.britannica.com/biography/Nikos-Kazantzakis'),
    pending: 'Quotation pending: the catalog does not identify an English translation or edition; the novel has been translated and published under variant titles.'
  },
  'Collected Poems (C. P. Cavafy)': {
    description: 'Cavafy’s poems move between intimate encounters, remembered lives, and scenes drawn from Greek, Hellenistic, and Byzantine history. Their controlled, conversational voice often lets irony and hindsight complicate what a speaker believes about desire, power, or the past. *Collected Poems* is an edition-dependent title: Cavafy’s archive distinguishes the 154 poems in his established “canon” from early repudiated work, posthumously discovered poems, and unfinished drafts, so the contents of a particular English volume depend on its editor and translator.',
    context: 'Cavafy did not publish a conventional collected volume in his lifetime; he circulated work through separate printed sheets and pamphlets. The Cavafy Archive describes the established canon as 154 poems and separately records repudiated, hidden, and unfinished work. English collections differ in selection, ordering, and translation.',
    src: source('Onassis Cavafy Archive, C. P. Cavafy creator record', 'https://cavafy.onassis.org/creator/cavafy-c-p/'),
    fact: 'Cavafy managed his poems as a personal archive, circulating many in separately printed sheets and pamphlets; the surviving archive preserves manuscripts, corrected editions, notes, and correspondence.',
    factSrc: source('Onassis Cavafy Archive, Digital Collection', 'https://cavafy.onassis.org/'),
    pending: 'Quotation pending: the catalog does not name an editor, English translation, or included poems; no line is quoted until the edition can be identified.'
  }
};
let updated = 0;
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`;
  const item = entries[key];
  if (!item) continue;
  book.description = item.description;
  const record = books[key] || (books[key] = {});
  record.synopsis = item.description;
  record.notes = (record.notes || []).filter(n => !['Description context and source', 'Quotation status', 'A detail behind the work'].includes(n.label));
  record.notes.unshift({ label: 'Description context and source', text: item.context, source: item.src });
  record.notes.push({ label: 'A detail behind the work', text: item.fact, source: item.factSrc });
  if (item.pending && !record.quote?.source?.url) record.notes.push({ label: 'Quotation status', text: item.pending });
  updated++;
}
if (updated !== Object.keys(entries).length) throw new Error(`Updated ${updated}/${Object.keys(entries).length} books`);
authors['Nikos Kazantzakis'] = {
  born: 'Born 18 February 1883 in Heraklion, Crete · died 26 October 1957 in Freiburg im Breisgau, West Germany.',
  lifeNote: 'Nikos Kazantzakis grew up in Crete during the island’s struggle against Ottoman rule, an experience that shaped his sense of freedom and cultural identity. He studied law in Athens and philosophy in Paris, then worked across journalism, translation, travel writing, political service, poetry, drama, and fiction. His novels, including *Zorba the Greek* and *The Last Temptation*, join philosophical and spiritual questions to vivid narrative. Their challenges to conventional religious and social ideas made him both internationally influential and controversial. He was nominated for the Nobel Prize in Literature several times but never received it.',
  funFacts: [
    { kind: 'A real acquaintance behind Alexis Zorba', text: 'Kazantzakis worked at a lignite mine with Giorgis Zorbas, whose personality helped inspire Alexis; the novel transforms this experience rather than reproducing it as a literal memoir.', source: source('Kazantzakis Publications, biography and timeline', 'https://www.kazantzakispublications.org/en/kazantzakis.html') },
    { kind: 'A writer across forms and languages', text: 'His body of work includes novels, plays, poems, travel writing, translations, and a modern Greek version of the Odyssey that extends far beyond Homer’s return narrative.', source: source('Historical Museum of Crete, Nikos Kazantzakis Collection', 'https://www.historical-museum.gr/en/collections/nikos-kazantzakis') },
    { kind: 'A legacy held in Crete', text: 'Kazantzakis arranged for the Historical Museum of Crete to receive his study, library, manuscripts, personal objects, and editions; his grave is on Heraklion’s Venetian walls.', source: source('Historical Museum of Crete, Nikos Kazantzakis Collection', 'https://www.historical-museum.gr/en/collections/nikos-kazantzakis') }
  ],
  factSources: [source('Historical Museum of Crete, Nikos Kazantzakis Collection', 'https://www.historical-museum.gr/en/collections/nikos-kazantzakis'), source('Kazantzakis Publications, biography and timeline', 'https://www.kazantzakispublications.org/en/kazantzakis.html')],
  influenceNote: 'Kazantzakis became one of the most widely read modern Greek writers internationally. His fiction brings Greek history and landscape into conversation with existential, political, and religious questions, while its bold reinterpretations—especially of sacred subjects—continue to invite debate about belief, freedom, and the limits of literary imagination.',
  signatureTerm: { term: 'Spiritual struggle', summary: 'A sustained contest between bodily life, personal freedom, and the search for meaning.', text: 'Kazantzakis’s characters often pursue ideals without being able to escape desire, fear, history, or the demands of the body; the friction is the drama.' }
};
authors['C. P. Cavafy'] = {
  born: 'Born 29 April 1863 in Alexandria, Egypt · died 29 April 1933 in Alexandria.',
  lifeNote: 'Constantine P. Cavafy was born into a Greek family in Alexandria, the city that became inseparable from his poetic imagination. After his father’s death, the family spent years in Liverpool and London before returning to Alexandria. Cavafy worked for decades as a clerk in the Egyptian government’s Irrigation Service while developing a highly controlled body of poems, many of them circulated privately rather than in books. He wrote in Greek from a position shaped by diaspora, historical memory, and life at the edges of national centers. His poems move between contemporary urban experience and imagined scenes from ancient and Byzantine history; his international reputation grew especially through translations after his death.',
  funFacts: [
    { kind: 'A working life alongside poetry', text: 'Cavafy held a position in the Egyptian Ministry of Public Works’ Irrigation Service for about thirty years while continuing to write and circulate poems.', source: source('Academy of American Poets, C. P. Cavafy', 'https://poets.org/poet/c-p-cavafy') },
    { kind: 'A poet who edited his own legacy', text: 'The archive records Cavafy’s own categories of “canon,” “repudiated,” “hidden,” and “unfinished” poems, showing how carefully he managed the circulation and status of his work.', source: source('Onassis Cavafy Archive, C. P. Cavafy creator record', 'https://cavafy.onassis.org/creator/cavafy-c-p/') },
    { kind: 'Alexandria as a literary home', text: 'Cavafy’s poetry is often described through its Alexandrian vantage: Greek language and cultural memory encountered from a city shaped by multiple histories and communities.', source: source('Onassis Foundation, C. P. Cavafy', 'https://www.onassis.org/people/c-p-cavafy') }
  ],
  factSources: [source('Onassis Cavafy Archive, C. P. Cavafy creator record', 'https://cavafy.onassis.org/creator/cavafy-c-p/'), source('Academy of American Poets, C. P. Cavafy', 'https://poets.org/poet/c-p-cavafy')],
  influenceNote: 'Cavafy is a defining figure in modern Greek poetry and a major voice in world literature. His allusive historical poems and spare, ironic treatment of private desire have influenced poets across languages; careful translation remains central to how readers encounter his deliberate tonal shifts.',
  signatureTerm: { term: 'Historical irony', summary: 'A view of the past that lets hindsight complicate the confidence of people living through it.', text: 'Cavafy often stages a historical moment from close range, allowing the reader to notice the gap between a character’s expectations and the larger history that surrounds them.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 2 author profiles.`);
