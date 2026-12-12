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
  'Shekhar: Ek Jeevani (Agyeya)': {
    description: 'On the eve of his execution as a political prisoner, Shekhar revisits the experiences that formed him: childhood rebellion, first love, intellectual questioning, and the pull of revolutionary politics. The novel moves through memory rather than a straight chronology, asking how a person’s convictions are made and tested. Agyeya’s psychologically searching portrait draws on the pressures of colonial India while keeping its central concern with Shekhar’s developing consciousness.',
    context: 'The novel appeared in two volumes in 1941 and 1944; the announced third volume was never published. Agyeya began drafting it during imprisonment, but he resisted treating Shekhar as a simple portrait of himself. Penguin’s English edition, *Shekhar: A Life*, was translated by Snehal Shingavi and Vasudha Dalmia.',
    src: source('Penguin Random House India, Shekhar: A Life; Snehal Shingavi, South Asia', 'https://www.penguin.co.in/book/shekhar/'),
    fact: 'Agyeya described the character as developing according to literary plans distinct from the author’s own life, even though the novel drew on his prison experience.',
    factSrc: source('Penguin Random House India, On Translating Shekhar: A Life', 'https://www.penguin.co.in/on-translating-shekhar-a-life/'),
    pending: 'Quotation pending: the catalog entry does not confirm the Penguin translation or its wording.'
  },
  'Maila Anchal (Phanishwar Nath Renu)': {
    description: 'In Maryganj, a village in Bihar, a young doctor arrives just as residents face the upheavals of independence, Partition, and changes to the old land system. Renu follows the village as a many-voiced community, weaving together political argument, everyday work, local belief, humor, and private relationships. Its distinctive use of regional speech and social detail makes the village’s particular history central to the novel’s form.',
    context: 'Published in 1954, *Maila Anchal* is often identified as the first major “regional novel” in Hindi, though the label describes a literary movement rather than a strict category. The English translation by Indira Junghare is titled *The Soiled Border*; the translator’s introduction dates the story to 1946–48 and describes Maryganj as a collective portrait of village life.',
    src: source('Indira Junghare, introduction to The Soiled Border; Indian Novels Collective, Maila Anchal', 'https://franpritchett.com/01glossaries/smith/TheSoiledBorderIntro.pdf#page=3'),
    fact: 'Renu’s Hindi prose uses a range of local dialects and colloquial speech, a feature that makes the English translation’s rendering of voice a central editorial challenge.',
    factSrc: source('Indian Novels Collective, Maila Anchal', 'https://indiannovelscollective.com/book/maila-anchal/'),
    pending: 'Quotation pending: verify text and dialect choices in the Hindi catalog edition or a named English translation.'
  },
  'Ve Din (Nirmal Verma)': {
    description: 'In wintry Prague, an Indian student and Raina, an Austrian visitor, meet through a professional appointment and enter an intense relationship neither can assume will last. Their conversations and time together unfold against the city’s cold streets, with Verma attentive to the distance between a passing encounter and the life each person must return to. The novel turns its European setting into a quiet study of exile, intimacy, and emotional uncertainty.',
    context: 'First published in Hindi in 1964, *Ve Din* is translated into English as *Days of Longing*. It was written after Verma spent years in Prague, but the novel is fiction rather than a record of a single relationship. The English edition cited here is published by Penguin India.',
    src: source('Penguin Random House India, Days of Longing; Sahapedia, Nirmal Verma', 'https://www.penguin.co.in/book/days-of-longing/'),
    fact: 'Sahapedia describes *Ve Din* as the first Hindi novel to use Europe as its setting; Verma’s own decade in Prague informed his knowledge of the city without making the novel autobiographical.',
    factSrc: source('Sahapedia, Nirmal Verma: Remembrance of Things Past', 'https://www.sahapedia.org/nirmal-verma-remembrance-of-things-past'),
    pending: 'Quotation pending: identify the catalog’s English translation and confirm exact wording.'
  },
  'The Last Wilderness (Nirmal Verma)': {
    description: 'In a small Himalayan foothill town where the twilight of empire still lingers, an ageing civil servant lives through memory while an unusual circle of residents crosses his path. Among them are a German woman once suspected of espionage, a doctor who makes house calls on horseback, and a philosopher tending apple trees. Verma turns this gathering into a reflective novel about time, displacement, and the elusive inner lives people carry through a provincial landscape.',
    context: 'The Hindi novel *Antim Aranya* was translated as *The Last Wilderness* by Pratik Kanjilal. The publisher’s synopsis and contemporary review identify the Himalayan foothill setting and its ensemble of characters; this description follows that English edition’s framing.',
    src: source('Saujanya Books, The Last Wilderness; The Book Review, review by Girdhar Rathi', 'https://www.saujanyabooks.com/details.aspx?id=15367'),
    fact: 'The English edition is specifically credited to translator Pratik Kanjilal, whose translation was praised for preserving Verma’s Hindi idiom and syntax.',
    factSrc: source('The Book Review, “A Remarkable Work”', 'https://www.thebookreviewindia.org/wp-content/uploads/2021/01/Volume-XXVI-Number-8-August-2002.pdf#page=26'),
    pending: 'Quotation pending: confirm the passage against the Pratik Kanjilal edition.'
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
authors['Agyeya'] = {
  born: '7 March 1911, Kushinagar district, United Provinces (now Uttar Pradesh, India)',
  lifeNote: 'Sachchidananda Hirananda Vatsyayan joined the independence movement and was imprisoned by British authorities in the early 1930s. He began drafting *Shekhar: Ek Jeevani* while in custody, then worked as a journalist and editor after release. Writing as Agyeya, he became an influential poet, novelist, critic, translator, and editor who helped shape modernist and experimental Hindi literature.',
  funFacts: [
    { kind: 'publishing', text: 'His 1943 anthology *Tar Saptak* presented seven younger poets and became a landmark for experimental trends in modern Hindi poetry.', source: source('University of Lucknow, Agyeya biography', 'https://udrc.lkouniv.ac.in/Content/DepartmentContent/SM_fe24a3a0-f352-455b-a444-96cbbd33e061_6.pdf') },
    { kind: 'recognition', text: 'His career received the Sahitya Akademi and Jnanpith awards; Penguin identifies him as a pioneer across Hindi poetry, fiction, criticism, and journalism.', source: source('Penguin Random House India, Prison Days and Other Poems', 'https://www.penguin.co.in/book/prison-days-and-other-poems/') }
  ],
  factSources: [source('Penguin Random House India, Shekhar: A Life', 'https://www.penguin.co.in/book/shekhar/'), source('University of Lucknow, Agyeya biography', 'https://udrc.lkouniv.ac.in/Content/DepartmentContent/SM_fe24a3a0-f352-455b-a444-96cbbd33e061_6.pdf')],
  influenceNote: 'Agyeya was a leading modernist in Hindi whose fiction and poetry explored individual consciousness, freedom, and experiment in form. As editor of *Tar Saptak* and other journals, he also helped open a platform for younger writers and new poetic movements.',
  signatureTerm: 'Hindi modernism and experimentalism'
};
authors['Phanishwar Nath Renu'] = {
  born: '4 March 1921, Aurahi Hingna, Purnea district, Bihar, British India',
  lifeNote: 'Born Phanishwar Nath Mandal, Renu joined the 1942 Quit India campaign and later participated in socialist and peasant movements, including political activity in Nepal. His work grew from deep knowledge of Bihar’s village life and languages. He returned the Padma Shri in protest against the Emergency and the treatment of his political mentor Jayaprakash Narayan.',
  funFacts: [
    { kind: 'politics', text: 'After attending Banaras Hindu University, he left his studies to join the Quit India movement and was imprisoned for political activity.', source: source('Indira Junghare, introduction to The Soiled Border', 'https://franpritchett.com/01glossaries/smith/TheSoiledBorderIntro.pdf#page=4') },
    { kind: 'protest', text: 'He surrendered the Padma Shri, awarded in 1970, as a protest during the Emergency.', source: source('Literaturforum Indien, Phanishwarnath Renu', 'https://www.literaturforum-indien.de/en/autoren/phanishwarnath-renu.html') }
  ],
  factSources: [source('Indira Junghare, introduction to The Soiled Border', 'https://franpritchett.com/01glossaries/smith/TheSoiledBorderIntro.pdf#page=4'), source('Literaturforum Indien, Phanishwarnath Renu', 'https://www.literaturforum-indien.de/en/autoren/phanishwarnath-renu.html')],
  influenceNote: 'Renu made regional speech, folk practice, and village social change central to modern Hindi fiction. *Maila Anchal* is a landmark of the āñcalik or regional novel, notable for treating rural life as changing, politically engaged, and internally diverse.',
  signatureTerm: 'Hindi regional novel'
};
authors['Nirmal Verma'] = {
  born: '3 April 1929, Shimla, British India',
  lifeNote: 'After studying history at St. Stephen’s College in Delhi, Verma spent a decade in Prague from 1959, where he worked at the Oriental Institute and translated modern Czech writers into Hindi. He returned to India in 1968 and wrote fiction, essays, travel writing, and criticism. His time in Europe informed his settings and perspective, while his work remained rooted in the formal possibilities of Hindi.',
  funFacts: [
    { kind: 'translation', text: 'In Prague he translated Czech writers including Karel Čapek and Milan Kundera into Hindi.', source: source('Sahapedia, Nirmal Verma: Remembrance of Things Past', 'https://www.sahapedia.org/nirmal-verma-remembrance-of-things-past') },
    { kind: 'recognition', text: 'He received the Sahitya Akademi Award, the Jnanpith Award, and the Padma Bhushan.', source: source('Sahapedia, Nirmal Verma: Remembrance of Things Past', 'https://www.sahapedia.org/nirmal-verma-remembrance-of-things-past') }
  ],
  factSources: [source('Sahapedia, Nirmal Verma: Remembrance of Things Past', 'https://www.sahapedia.org/nirmal-verma-remembrance-of-things-past'), source('Penguin Random House India, Days of Longing', 'https://www.penguin.co.in/book/days-of-longing/')],
  influenceNote: 'A major Hindi writer associated with the Nai Kahani movement, Verma brought restrained psychological attention and European settings into fiction without losing the textures of Hindi language and memory. His essays and translations also shaped postwar literary exchange between India and Europe.',
  signatureTerm: 'Nai Kahani and psychological modernism'
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 3 author profiles.`);
