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
  'A Clockwork Orange (Anthony Burgess)': {
    description: 'Alex, a teenage narrator in a near-future city, recounts his gang’s violence and the state’s attempt to make him harmless through behavioral conditioning. Burgess’s invented slang, Nadsat, lets readers hear Alex’s world from inside while the novel weighs freedom, punishment, and the possibility of moral choice.',
    quote: { text: '“What’s it going to be then, eh?”', attribution: 'Alex, opening line; original English', source: source('International Anthony Burgess Foundation, A Clockwork Orange', 'https://www.anthonyburgess.org/a-clockwork-orange/') },
    note: 'The title’s familiar explanation comes from Burgess himself: he said an older East London phrase, “as queer as a clockwork orange,” inspired it, then gave it an added organic-mechanical meaning. The foundation notes that the older phrase is difficult to substantiate independently, so this is Burgess’s reported account, not an established etymology.',
    noteSource: source('International Anthony Burgess Foundation, A Clockwork Orange', 'https://www.anthonyburgess.org/a-clockwork-orange/')
  },
  'The Drowned World (J. G. Ballard)': {
    description: 'In a future where rising temperatures have flooded much of the world, biologist Robert Kerans joins a small scientific team in a partly submerged London. As the landscape turns tropical and their mission grows less certain, Ballard makes ecological catastrophe a setting for questions about memory, adaptation, and the pull of deep time.',
    quote: null,
    note: 'Published in 1962, the novel was one of Ballard’s early catastrophe fictions. Its speculative climate is a narrative device, not a forecast with a single real-world date; the book is also concerned with how environmental change alters human perception.',
    noteSource: source('The Encyclopedia of Science Fiction, J. G. Ballard', 'https://sf-encyclopedia.com/entry/ballard_j_g')
  },
  'Crash (J. G. Ballard)': {
    description: 'After a serious car accident, a film producer named James Ballard becomes entangled with Vaughan, a former television scientist who studies and reenacts crashes. The novel turns the modern car and its engineered violence into an unsettling inquiry into technology, desire, celebrity, and the stories people build around injury.',
    quote: { text: 'Vaughan died yesterday in his last car crash.', attribution: 'Opening sentence; original English', source: source('North Carolina State University repository, study quoting Crash, p. 7', 'https://repository.lib.ncsu.edu/server/api/core/bitstreams/b9536b1e-22b0-4b87-a575-eae9117edc60/content') },
    note: 'Ballard described Crash as a novel about the car crash as a new psychological event, and its publication provoked strong reactions. It is fiction; the narrator’s shared name with the author does not make the events autobiographical.',
    noteSource: source('Oxford Dictionary of National Biography, J. G. Ballard', 'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/579326253')
  },
  'Wolf Hall (Hilary Mantel)': {
    description: 'Set in the court of Henry VIII, the novel follows Thomas Cromwell’s rise from a violent childhood into the center of English political life. Mantel filters the Reformation and the king’s effort to end his first marriage through Cromwell’s quick, watchful consciousness, giving familiar history the pace and uncertainty of lived experience.',
    quote: { text: '“So now get up.”', attribution: 'Walter Cromwell speaking to young Thomas, opening of Part One; original English', source: source('Macmillan, Wolf Hall excerpt', 'https://us.macmillan.com/books/9781250774033/wolfhall/') },
    note: 'The title refers to the Seymour family seat, but Mantel also chose it because it seemed an apt name for wherever Henry VIII’s court resided. Her present-tense, close third-person narration is part of the novel’s distinctive historical method.',
    noteSource: source('The Booker Prizes, Hilary Mantel on how she came to write Wolf Hall', 'https://thebookerprizes.com/the-booker-library/features/hilary-mantel-how-i-came-to-write-wolf-hall')
  },
  'Bring Up the Bodies (Hilary Mantel)': {
    description: 'In this sequel to Wolf Hall, Thomas Cromwell remains at the center of Henry VIII’s court as the king’s marriage and the question of succession become matters of state. Mantel follows the machinery of political favor and accusation through Cromwell’s perspective, where intimate knowledge and strategic calculation are hard to separate.',
    quote: { text: '“His voice is cold; he hears it himself”', attribution: 'Cromwell, opening passage; original English', source: source('The New York Review of Books, excerpt from Bring Up the Bodies', 'https://www.nybooks.com/articles/2012/07/12/bring-bodies-inquisition/') },
    note: 'The second volume of the Thomas Cromwell trilogy won the 2012 Booker Prize, making Mantel the first woman to win the prize twice. Its title draws on the period’s language for producing bodies for judicial examination; the novel’s historical scenes remain imaginative reconstruction.',
    noteSource: source('The Booker Prizes, Bring Up the Bodies', 'https://thebookerprizes.com/the-booker-library/books/bring-up-the-bodies')
  }
};

const changed = [];
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = records[key];
  if (!d) continue;
  book.description = d.description;
  const note = books[key] || (books[key] = {});
  note.synopsis = d.description;
  if (d.quote) note.quote = d.quote;
  else delete note.quote;
  note.notes = (note.notes || []).filter(n => n.label !== 'Description context and source' && n.label !== 'Quotation status');
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  if (!d.quote) note.notes.unshift({ label: 'Quotation status', text: 'A sourced quotation is still pending. The available snippets did not support a suitably checked line and textual location; leave this blank rather than rely on memory or an unstable transcription.' });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Anthony Burgess'] = {
  born: 'Born 25 February 1917 in Manchester · died 22 November 1993 in London.',
  lifeNote: 'John Anthony Burgess Wilson grew up in Manchester and studied English literature at the University of Manchester after failing to gain a place in its music department. He served in the Army Educational Corps during the Second World War, then taught for more than a decade, including in Malaya and Brunei. After a serious health scare in 1959, he returned to Britain and became a full-time writer, producing novels, criticism, journalism, plays, and music.',
  funFacts: [
    { kind: 'Writer and composer', text: 'Burgess studied English rather than music at Manchester, but continued composing throughout his life; the Burgess Foundation catalogues a substantial body of musical work.', source: source('International Anthony Burgess Foundation, About Anthony Burgess', 'https://www.anthonyburgess.org/about-anthony-burgess/') },
    { kind: 'A language shaped by Russia', text: 'A 1961 visit to Leningrad and Burgess’s Russian study helped shape Nadsat, the Russian-influenced slang of A Clockwork Orange. The International Anthony Burgess Foundation also traces its sound to voices he heard growing up in Manchester.', source: source('International Anthony Burgess Foundation, A Clockwork Orange', 'https://www.anthonyburgess.org/a-clockwork-orange/') },
    { kind: 'A vast body of work', text: 'Alongside novels, Burgess wrote criticism, journalism, screenplays, stage works, and music; describing him only as the author of A Clockwork Orange misses the range of his career.', source: source('International Anthony Burgess Foundation, About Anthony Burgess', 'https://www.anthonyburgess.org/about-anthony-burgess/') }
  ],
  influenceNote: 'Burgess’s literary legacy rests on linguistic invention, formal play, and a wide-ranging body of fiction and criticism. A Clockwork Orange remains influential, though he regarded it as one small part of his work.',
  signatureTerm: { term: 'Nadsat', summary: 'The Russian-influenced teenage slang invented for A Clockwork Orange.', text: 'Burgess uses Nadsat to make readers work through Alex’s language while keeping the violence and moral choices of the novel in view.' }
};

authors['J. G. Ballard'] = {
  born: 'Born 15 November 1930 in Shanghai, China · died 19 April 2009 in London.',
  lifeNote: 'James Graham Ballard was raised in Shanghai in an English expatriate family. During the Second World War, he and his family were interned by Japanese forces at the Lunghua civilian camp; he later drew on this experience in the semi-autobiographical Empire of the Sun. After moving to Britain, he briefly studied medicine and then English literature before becoming a full-time writer. His fiction turned catastrophe, technology, media, and urban landscapes into studies of the inner life.',
  funFacts: [
    { kind: 'Shanghai and internment', text: 'Ballard spent part of his childhood in the Lunghua internment camp. His archive at the British Library includes an early draft of Empire of the Sun, the novel inspired by those experiences.', source: source('British Library, J. G. Ballard archive acquisition', 'https://assets.publishing.service.gov.uk/media/5a75a658ed915d6faf2b49f3/1159.pdf') },
    { kind: 'Catastrophe as inner landscape', text: 'Ballard’s early fiction repeatedly uses floods, drought, and other disasters to unsettle familiar ways of thinking; The Encyclopedia of Science Fiction describes The Drowned World as a major early catastrophe novel.', source: source('The Encyclopedia of Science Fiction, J. G. Ballard', 'https://sf-encyclopedia.com/entry/ballard_j_g') },
    { kind: 'A deliberately disturbing novel', text: 'Crash is among Ballard’s most controversial works, joining technology, violence, and celebrity culture around the automobile. Critical descriptions are more accurate than reducing its subject to a simple warning about road safety.', source: source('Oxford Dictionary of National Biography, J. G. Ballard', 'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/579326253') }
  ],
  influenceNote: 'Ballard expanded science fiction by turning speculative disasters and engineered environments into psychological landscapes. His work influenced later writing about climate change, media, consumer culture, and urban space.',
  signatureTerm: { term: 'Inner space', summary: 'Ballard’s term for the psychological landscape explored through speculative settings.', text: 'His catastrophe fiction often asks less how survivors rebuild society than how altered environments expose hidden desires and patterns of thought.' }
};

authors['Hilary Mantel'] = {
  born: 'Born 6 July 1952 in Glossop, Derbyshire · died 22 September 2022 in Exeter, Devon.',
  lifeNote: 'Dame Hilary Mantel studied law at the London School of Economics and Sheffield University, worked as a social worker, and lived in Botswana and Saudi Arabia before returning to Britain. She wrote historical fiction, contemporary novels, memoir, short stories, and criticism. The Thomas Cromwell trilogy brought her broad recognition, but she had developed a wide-ranging career long before Wolf Hall. Her writing is noted for bringing historical figures close through their limited, shifting perspectives rather than presenting the past as settled spectacle.',
  funFacts: [
    { kind: 'A career before Wolf Hall', text: 'Mantel published several novels before Wolf Hall, including A Place of Greater Safety, her historical novel about the French Revolution; the Tudor trilogy grew from a career already spanning different settings and forms.', source: source('Royal Society of Literature, Hilary Mantel', 'https://rsliterature.org/fellows/dame-hilary-mantel/') },
    { kind: 'Two Booker wins', text: 'Wolf Hall and Bring Up the Bodies each won the Booker Prize. Mantel was the first woman to win it twice.', source: source('The Booker Prizes, Hilary Mantel author profile', 'https://thebookerprizes.com/the-booker-library/authors/hilary-mantel') },
    { kind: 'Life abroad and health', text: 'Mantel lived in Botswana and Saudi Arabia and wrote about the serious health effects of endometriosis. Her own reflections are valuable biographical evidence; they should not be turned into unsupported explanations of her fiction.', source: source('Royal Society of Literature, Hilary Mantel; The Booker Prizes, Hilary Mantel', 'https://rsliterature.org/fellows/dame-hilary-mantel/') }
  ],
  influenceNote: 'Mantel renewed the historical novel by joining archival research to psychologically intimate narration and sharp attention to political power. Her Booker-winning Cromwell books are among the most influential British historical novels of the twenty-first century.',
  signatureTerm: { term: 'Close historical perspective', summary: 'A method that makes the past felt through one character’s limited viewpoint.', text: 'Mantel’s present-tense narration lets readers inhabit Cromwell’s perceptions while leaving the record, and the motives of other people, uncertain.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 16: updated ${changed.length} books and 3 author profiles.`);
