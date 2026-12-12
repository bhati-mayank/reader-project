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
  'The Prime of Miss Jean Brodie (Muriel Spark)': {
    description: 'In 1930s Edinburgh, charismatic teacher Jean Brodie selects a small group of pupils for an education shaped by her own tastes, romances, and political opinions. Spark’s shifting chronology and dry wit let readers see the girls’ memories alongside Brodie’s certainty, turning a school story into an inquiry into influence and loyalty.',
    quote: { text: '“Give me a girl at an impressionable age and she’ll be mine for life.”', attribution: 'Miss Jean Brodie, as quoted by the Birlinn edition; original English', source: source('Birlinn/Polygon, The Prime of Miss Jean Brodie', 'https://birlinn.co.uk/product/the-prime-of-miss-jean-brodie-2/') },
    note: 'Spark based aspects of Brodie on a teacher from her Edinburgh school, Christina Kay, but the fictional character is not a one-to-one portrait. The novel first appeared as a slightly abridged New Yorker issue in 1961 before publication as a book.',
    noteSource: source('National Library of Scotland, Muriel Spark: People-watcher, traveller, novelist', 'https://www.nls.uk/collections/stories/literature-and-poetry/muriel-spark-people-watcher-traveller-novelist/')
  },
  'How Late It Was, How Late (James Kelman)': {
    description: 'After a weekend he can barely remember, Glaswegian Sammy Samuels wakes in custody and discovers that he has been beaten and is blind. The novel follows his effort to make sense of what happened and navigate the systems that now govern his life, in a voice shaped by working-class Glasgow speech and an unbroken stream of thought.',
    quote: { text: '“There’s something wrong; there’s something far far wrong.”', attribution: 'Sammy’s narration, opening paragraph; original English/Glaswegian voice', source: source('The Independent, review identifying the opening of How Late It Was, How Late', 'https://www.independent.co.uk/arts-entertainment/books/book-review-ye-wind-up-making-a-mountain-how-late-it-was-how-late-james-kelman-secker-and-warburg-14-99-1367360.html') },
    note: 'Kelman’s Booker-winning novel uses Glasgow speech and an idiosyncratic first-person narration as central parts of its literary method. The novel’s reception exposed class assumptions about which voices and language varieties were considered fit for serious fiction.',
    noteSource: source('The Booker Prizes, James Kelman, the Booker Prize and the “battle of the F-word”', 'https://thebookerprizes.com/the-booker-library/features/james-kelman-how-late-it-was-how-late-30-years-on')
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
  note.notes = (note.notes || []).filter(n => n.label !== 'Description context and source' && n.label !== 'Quotation status');
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Muriel Spark'] = {
  born: 'Born 1 February 1918 in Edinburgh · died 13 April 2006 in Florence, Italy.',
  lifeNote: 'Muriel Spark was born Muriel Camberg and educated in Edinburgh. She traveled to Southern Rhodesia in 1937, later returned to Britain, and worked in military intelligence during the Second World War. Before her first novel, she edited Poetry Review and wrote biographies and criticism. She converted to Roman Catholicism in 1954; religious questions, irony, and the limits of human knowledge became enduring elements of her fiction.',
  funFacts: [
    { kind: 'A traveler’s life', text: 'Spark lived in Southern Rhodesia before returning to Britain during the Second World War, where she worked in military intelligence; later she settled in Italy.', source: source('Poetry Foundation, Muriel Spark', 'https://www.poetryfoundation.org/poets/muriel-spark') },
    { kind: 'Editor before novelist', text: 'Spark edited Poetry Review from 1947 to 1949 and published criticism and literary biographies before the novel The Comforters launched her fiction career in 1957.', source: source('National Library of Scotland, Muriel Spark: People-watcher, traveller, novelist', 'https://www.nls.uk/collections/stories/literature-and-poetry/muriel-spark-people-watcher-traveller-novelist/') },
    { kind: 'Catholic conversion', text: 'Spark became a Roman Catholic in 1954. Her faith informed her fiction, but the books keep moral questions alive through irony and ambiguity rather than reducing them to doctrine.', source: source('The Atlantic, The Judgments of Muriel Spark', 'https://www.theatlantic.com/magazine/archive/2025/09/muriel-spark-religion-writing/683550/') }
  ],
  influenceNote: 'Spark’s compact novels combine comedy, formal precision, and unsettling moral questions. Her control of chronology and selective disclosure influenced later writers and makes her an important modern Scottish and British novelist.',
  signatureTerm: { term: 'Selective disclosure', summary: 'A narrative method that controls what readers know and when.', text: 'Spark often lets the reader see consequences before characters understand them, using irony and time shifts to complicate judgments.' }
};

authors['James Kelman'] = {
  born: 'Born 9 June 1946 in Glasgow, Scotland.',
  lifeNote: 'James Kelman left school at fifteen and worked in printing and as a bus driver before beginning writing classes in Glasgow. His early short-story collection appeared in 1973. He has written novels, stories, plays, essays, and criticism, often centering working-class people and Scottish speech. How Late It Was, How Late won the 1994 Booker Prize and provoked arguments about language, class, and literary legitimacy that Kelman addressed directly in his acceptance speech.',
  funFacts: [
    { kind: 'Writing from Glasgow', text: 'Kelman began attending creative-writing night classes in 1971 after working in printing and as a bus driver; his first short-story collection appeared in 1973.', source: source('The Booker Prizes, James Kelman author profile', 'https://thebookerprizes.com/the-booker-library/authors/james-kelman') },
    { kind: 'A disputed Booker win', text: 'How Late It Was, How Late won the Booker Prize in 1994. Debate about the book’s language became a public argument over class and whose speech could be treated as literary English.', source: source('The Booker Prizes, James Kelman and the “battle of the F-word”', 'https://thebookerprizes.com/the-booker-library/features/james-kelman-how-late-it-was-how-late-30-years-on') },
    { kind: 'A broad body of work', text: 'Alongside fiction, Kelman has published essays and criticism and written for stage and radio, extending his attention to voice, class, and power across forms.', source: source('The Booker Prizes, James Kelman author profile', 'https://thebookerprizes.com/the-booker-library/authors/james-kelman') }
  ],
  influenceNote: 'Kelman expanded the range of voices accepted in contemporary British fiction by giving working-class Scottish speech sustained narrative authority. His work has influenced later writers and remains central to debates about dialect, class, and literary value.',
  signatureTerm: { term: 'Demotic narration', summary: 'Narration shaped by everyday speech rather than standard literary English.', text: 'Kelman’s voice follows the rhythms and grammar of Glasgow speech, asking readers to meet the narrator on his linguistic terms.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 18: updated ${changed.length} books and 2 author profiles.`);
