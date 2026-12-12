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
  'Poems New and Collected (Wisława Szymborska)': {
    description: 'This expanded English selection gathers poems from Szymborska’s *View with a Grain of Sand* alongside sixty-four additional translations and her Nobel Prize acceptance speech. Her poems begin with ordinary objects, everyday encounters, or apparently simple questions, then use wit and irony to unsettle easy certainties about history, chance, nature, and human behavior. The collection’s translators, Stanisław Barańczak and Clare Cavanagh, are central to its English-language voice.',
    context: 'Faber’s *Poems, New and Collected* expands *View with a Grain of Sand* with sixty-four additional translations and includes Szymborska’s Nobel lecture. The English translations are by Stanisław Barańczak and Clare Cavanagh.',
    src: source('Hachette India / Faber Poetry, Poems, New and Collected', 'https://www.hachetteindia.com/Home/bookdetails/Info/9780571196685/poems_-new-and-collected'),
    fact: 'Szymborska spent decades editing poetry and writing short reviews in Kraków; her 1996 Nobel Prize citation praised the precision with which her poems reveal historical and biological contexts in fragments of human life.',
    factSrc: source('Wisława Szymborska Foundation, chronology', 'https://www.szymborska.org.pl/en/wislawa/chronology/'),
    pending: 'Quotation pending: the English translators are identified, but check the text and page in this collected edition before adding a poem excerpt.'
  },
  'Out of Africa (Karen Blixen)': {
    description: 'In this memoir, Karen Blixen recalls the years she spent managing a coffee farm in colonial Kenya, describing its landscape, work, and the relationships that shaped her life there. Written after the farm’s failure and her return to Denmark, the book looks back on a lost home through a lyrical, highly composed voice. Its beauty and intimacy sit within the unequal colonial world of the settler plantation, a context that matters when reading Blixen’s remembered portrait of East Africa.',
    context: 'Blixen lived in Kenya from 1914 to 1931 and published the memoir in 1937; its Danish title is *Den afrikanske Farm*. It is a settler’s memoir about life on a coffee plantation under British colonial rule, not a neutral or comprehensive account of Kenya.',
    src: source('Penguin Classics, Out of Africa; Karen Blixen Museum, Den Afrikanske Farm', 'https://www.penguin.co.uk/books/25162/out-of-africa-by-blixen-karen/9780241951439'),
    fact: 'Blixen first wrote and published *Seven Gothic Tales* in English under the name Isak Dinesen; her next book, *Out of Africa*, appeared under the same American pen name while using Karen Blixen in Denmark.',
    factSrc: source('Karen Blixen Museum, Seven Gothic Tales; Penguin Classics, Out of Africa', 'https://blixen.dk/en/karen-blixen/authorship/seven-gothic-tales'),
    pending: 'Quotation pending: identify the intended English edition and verify a short passage against its text and page.'
  },
  'Seven Gothic Tales (Karen Blixen)': {
    description: 'In seven ornate, unpredictable tales, Karen Blixen uses Gothic materials—old estates, monasteries, secrets, and people constrained by inherited roles—to explore identity, desire, art, and fate. The stories move between realism and the fantastic, often making a confident narrator or a familiar moral judgment feel less secure than it first appears. Blixen wrote this first book in English under her pseudonym Isak Dinesen, then rewrote it in Danish as *Syv fantastiske Fortællinger* (“Seven Fantastic Tales”).',
    context: 'First published in the United States in 1934 under the name Isak Dinesen, the collection was rewritten in Danish for a 1935 edition. The Karen Blixen Museum notes that she adapted Gothic conventions rather than simply reproducing the genre.',
    src: source('Karen Blixen Museum, Seven Gothic Tales', 'https://blixen.dk/en/karen-blixen/authorship/seven-gothic-tales'),
    fact: 'The book reached American readers through the Book-of-the-Month Club before Blixen was well established in Denmark; she continued using Isak Dinesen for US publications.',
    factSrc: source('Karen Blixen Museum, Seven Gothic Tales', 'https://blixen.dk/en/karen-blixen/authorship/seven-gothic-tales'),
    pending: 'Quotation pending: the collection appeared under different author names and was rewritten in Danish; verify the passage in the intended edition before quoting.'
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
  if (item.quote && !record.quote?.source?.url) record.quote = item.quote;
  if (item.pending && !record.quote?.source?.url) record.notes.push({ label: 'Quotation status', text: item.pending });
  updated++;
}
if (updated !== Object.keys(entries).length) throw new Error(`Updated ${updated}/${Object.keys(entries).length} books`);

authors['Wisława Szymborska'] = {
  born: '2 July 1923, Prowent, Poland · died 1 February 2012, Kraków, Poland.',
  lifeNote: 'Wisława Szymborska moved to Kraków as a child, studied Polish literature and sociology at Jagiellonian University, and published her first poem in 1945. She worked for the Kraków weekly *Życie Literackie* for decades as a poetry editor and columnist, alongside a deliberately small body of poetry. Her early work passed through the politics of postwar Poland; later she became known for poems that use plain speech, irony, and questioning to approach history, chance, and ordinary life. She received the Nobel Prize in Literature in 1996.',
  funFacts: [
    { kind: 'an editor who read widely', text: 'For decades she answered aspiring writers’ letters and manuscripts and later wrote short essays on books she felt had been overlooked by mainstream reviewers.', source: source('Wisława Szymborska Foundation, chronology', 'https://www.szymborska.org.pl/en/wislawa/chronology/') },
    { kind: 'a small body of poetry, many translators', text: 'Her poems have been translated into more than forty languages; she also translated poetry herself, mainly from French and German.', source: source('Wisława Szymborska Foundation, chronology', 'https://www.szymborska.org.pl/en/wislawa/chronology/') }
  ],
  factSources: [source('Wisława Szymborska Foundation, chronology', 'https://www.szymborska.org.pl/en/wislawa/chronology/'), source('Poetry Foundation, Wisława Szymborska', 'https://www.poetryfoundation.org/poets/wisaawa-szymborska')],
  influenceNote: 'Szymborska became one of the most widely read Polish poets through a deceptively conversational style that turns small details into challenges to certainty. Her irony and curiosity allowed poems to address war, ideology, and mortality without flattening individual experience into slogans.',
  signatureTerm: 'Polish poetry of irony and inquiry'
};
authors['Karen Blixen'] = {
  born: '17 April 1885, Rungstedlund, Denmark · died 7 September 1962, Rungstedlund, Denmark.',
  lifeNote: 'Karen Blixen, also known as Isak Dinesen, was a Danish writer who worked in both Danish and English. After marrying Bror von Blixen-Finecke, she moved to Kenya in 1914, where they established a coffee plantation; after their separation and divorce, she continued managing it before returning to Denmark when it failed in 1931. She then built a literary career whose first major success, *Seven Gothic Tales*, was published in English under the Dinesen pseudonym. Her stories draw on European literary traditions while her memoirs reflect on her years in colonial Kenya from the perspective of a settler and landowner.',
  funFacts: [
    { kind: 'two languages and two author names', text: 'Blixen first published *Seven Gothic Tales* in English as Isak Dinesen, rewrote it in Danish, and continued to use different author names in US and Danish publishing.', source: source('Karen Blixen Museum, Seven Gothic Tales', 'https://blixen.dk/en/karen-blixen/authorship/seven-gothic-tales') },
    { kind: 'writer after the farm', text: 'After returning to Denmark, Blixen lived at Rungstedlund and developed the writing career that brought her international recognition.', source: source('Penguin Classics, Out of Africa; Karen Blixen Museum, chronology', 'https://www.penguin.co.uk/books/25162/out-of-africa-by-blixen-karen/9780241951439') }
  ],
  factSources: [source('Karen Blixen Museum, Seven Gothic Tales', 'https://blixen.dk/en/karen-blixen/authorship/seven-gothic-tales'), source('Penguin Classics, Out of Africa', 'https://www.penguin.co.uk/books/25162/out-of-africa-by-blixen-karen/9780241951439'), source('Karen Blixen Museum, chronology', 'https://blixen.dk/en/karen-blixen/timeline')],
  influenceNote: 'Blixen’s international reputation rests on a distinctive storytelling voice that moves between the fantastic, the ironic, and the autobiographical. Her English and Danish work crossed national literary markets, while later readers have debated the colonial perspective and historical limits of her Kenyan memoir.',
  signatureTerm: 'Isak Dinesen and the modern Gothic tale'
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 2 author profiles.`);
