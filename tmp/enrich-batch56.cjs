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
  'Balyakalasakhi (Vaikom Muhammad Basheer)': {
    description: 'Majeed and Suhra are childhood companions whose affection deepens as they grow up in a society shaped by money, family expectations, and sharply unequal prospects. Their story moves from the ease of childhood toward harder questions of work, separation, and what love can survive. Basheer writes with an unadorned, conversational voice that gives the novel’s tenderness and hardship equal weight.',
    context: 'The Malayalam title is variously rendered “Childhood Companion” or “Childhood Friend.” English versions differ, including R. E. Asher’s translation, so a quotation needs the exact edition.',
    src: source('New Indian Express, “Vaikom Muhammed Basheer’s Balyakalasakhi turns 80”; Indulekha, Balyakalasakhi', 'https://www.newindianexpress.com/states/kerala/2024/May/24/vaikom-muhammed-basheers-balyakalasakhi-turns-80'),
    fact: 'The novel’s central pair, Majeed and Suhra, became among the best-known characters in Malayalam fiction.',
    factSrc: source('New Indian Express, “Vaikom Muhammed Basheer’s Balyakalasakhi turns 80”', 'https://www.newindianexpress.com/states/kerala/2024/May/24/vaikom-muhammed-basheers-balyakalasakhi-turns-80'),
    pending: 'Quotation pending: confirm which English translation the catalog uses.'
  },
  'Pathummayude Aadu (Vaikom Muhammad Basheer)': {
    description: 'At Basheer’s crowded family home, his sister Pathumma visits with her daughter and a goat that roams freely through the household. The animal’s appetite turns small domestic disputes into comic set pieces, while the family’s overlapping needs and affection emerge through a lively chorus of voices. Basheer presents the household with the looseness of conversation and the intimacy of lived experience, making an ordinary family comedy into a portrait of home.',
    context: 'The Malayalam title means “Pathumma’s Goat”; the English translation is usually titled *Pattumma’s Goat*. Basheer’s comic novel draws on his own family setting and is written in colloquial spoken Malayalam. The translated title and translator vary by edition.',
    src: source('DC Books, Pathummayude Aadu; Edgepedia, Pathummayude Aadu', 'https://dcbooks.ae/view_book.aspx?productid=9788171302093'),
    fact: 'Basheer submitted the manuscript in its original form without revising or making a clean copy; later collected editions do not always preserve the original preliminary matter.',
    factSrc: source('Edgepedia, Pathummayude Aadu', 'https://www.edgepedia.org/pathummayude-aadu'),
    pending: 'Quotation pending: identify the English translator and edition before quoting this colloquial prose.'
  },
  'Chemmeen (Thakazhi Sivasankara Pillai)': {
    description: 'Along Kerala’s coast, Karuthamma, daughter of a fisherman, loves Pareekkutty, a Muslim fish trader’s son, but community rules place their relationship under scrutiny. Her marriage to Palani brings the story into the daily risks of fishing life, where the sea and the moral code surrounding a fisherwoman’s fidelity are bound together. Thakazhi’s novel draws on coastal belief and social pressure to explore love, livelihood, and women’s constrained choices.',
    context: 'The Malayalam title *Chemmeen* means “prawn.” Published in 1956, the novel won the Sahitya Akademi Award in 1957. The cited English edition is translated by Anita Nair; other translations and film adaptations make wording and plot details edition-specific.',
    src: source('University of Chicago Press / Seagull Books, Chemmeen; Sahitya Akademi, Thakazhi chronology', 'https://press.uchicago.edu/ucp/books/book/distributed/C/bo25017152.html'),
    fact: 'The central sea-fidelity belief is part of the novel’s fisherfolk setting and gives a local moral code a direct bearing on the risks of working at sea.',
    factSrc: source('University of Chicago Press / Seagull Books, Chemmeen', 'https://press.uchicago.edu/ucp/books/book/distributed/C/bo25017152.html'),
    pending: 'Quotation pending: cite the Anita Nair translation only if the catalog is confirmed to use that edition.'
  },
  'The Legends of Khasak (O. V. Vijayan)': {
    description: 'Ravi, a young man burdened by guilt and restlessness, leaves his former life and arrives in Khasak, a remote village in Kerala, to teach at a makeshift school. There he encounters residents whose work, beliefs, stories, and local legends shape a world that feels at once everyday and mythic. Vijayan’s debut novel moves through Ravi’s unsettled perception, blending village life with philosophical and spiritual questions.',
    context: 'First published in Malayalam in 1969 as *Khasakkinte Itihasam*, the novel was translated into English by Vijayan himself as *The Legends of Khasak*. The author’s English version differs substantially from a literal rendering of the Malayalam, so quotations must name the language version and edition.',
    src: source('Penguin Random House India, The Legends of Khasak; O. V. Vijayan Memorial, Literary Works', 'https://www.penguin.co.in/book/the-legends-of-khasak/'),
    fact: 'The novel is often treated as a turning point in Malayalam fiction; its English version is a self-translation by Vijayan.',
    factSrc: source('Routledge Encyclopedia of Modernism, O. V. Vijayan; Penguin Random House India', 'https://www.rem.routledge.com/articles/vijayan-o-v-1930-2005'),
    pending: 'Quotation pending: the Malayalam original and author’s English re-creation have different wording.'
  },
  'Naalukettu (M. T. Vasudevan Nair)': {
    description: 'Appunni grows up outside the protection of his mother’s Nair matrilineal joint family, fascinated by the ancestral house from which she has been excluded. His childhood is marked by social vulnerability and longing for the prestige the household represents. Through his effort to claim a place in that history, M. T. Vasudevan Nair examines family hierarchy and the decline of a traditional order in Kerala.',
    context: 'The Malayalam word *naalukettu* refers to a traditional Kerala house arranged around a central courtyard; the English edition is titled *Naalukettu: The House Around the Courtyard*. The 1958 novel was translated by Gita Krishnankutty, whose edition also includes a perceptive introduction.',
    src: source('Oxford University Press India, Naalukettu', 'https://india.oup.com/product/naalukettu-9780195685961/'),
    fact: 'The Malayalam original has sold widely and has been translated into fourteen languages, according to Oxford University Press India.',
    factSrc: source('Oxford University Press India, Naalukettu', 'https://india.oup.com/product/naalukettu-9780195685961/'),
    pending: 'Quotation pending: verify a passage in Gita Krishnankutty’s translation before adding a translated quotation.'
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
authors['Vaikom Muhammad Basheer'] = {
  born: '21 January 1908, Thalayolaparambu, Kerala, British India',
  lifeNote: 'Basheer joined the Indian freedom struggle as a young man and was imprisoned for his political activity. His experiences as a traveler, activist, and observer of everyday life fed fiction written in a direct, colloquial Malayalam. Known affectionately as the Beypore Sultan, he wrote about love, poverty, family, and the absurdities of ordinary life with satire and compassion.',
  funFacts: [
    { kind: 'politics', text: 'He was drawn to Gandhian ideas and participated in the freedom struggle, for which he was imprisoned.', source: source('Kerala Tourism, Vaikom Muhammad Basheer', 'https://www.keralatourism.org/responsible-tourism/documents/tourism-resource-directory-pepper-vaikom.pdf#page=66') },
    { kind: 'style', text: 'His conversational prose, satire, sarcasm, and black humor helped create a distinctive voice in Malayalam fiction.', source: source('Kerala Tourism, Vaikom Muhammad Basheer', 'https://www.keralatourism.org/responsible-tourism/documents/tourism-resource-directory-pepper-vaikom.pdf#page=66') }
  ],
  factSources: [source('Kerala Tourism, Vaikom Muhammad Basheer', 'https://www.keralatourism.org/responsible-tourism/documents/tourism-resource-directory-pepper-vaikom.pdf#page=66'), source('Government of Kerala, Basheer author note', 'https://samagra.kite.kerala.gov.in/files/samagra-resource/uploads/tbookscmq/Class_V/English_Vol_II/English.pdf#page=85')],
  influenceNote: 'Basheer brought the speech rhythms and contradictions of everyday Malayali life into modern fiction. His humanist, formally unpretentious stories and novels widened Malayalam literature’s audience while making humor a vehicle for social observation.',
  signatureTerm: 'Colloquial Malayalam humanism'
};
authors['Thakazhi Sivasankara Pillai'] = {
  born: '17 April 1912, Thakazhy, Alappuzha district, Kerala, British India',
  lifeNote: 'Thakazhi studied law and practiced as a lawyer before devoting himself to fiction. A leading Malayalam novelist and short-story writer, he wrote extensively about laboring and oppressed communities and was associated with the Progressive Literature Movement. His long career included major literary honors and service as president of the Kerala Sahitya Akademi.',
  funFacts: [
    { kind: 'early career', text: 'His first short story appeared in 1930; his first novel followed in 1933, before he set up legal practice in 1935.', source: source('Sahitya Akademi, Thakazhi chronology', 'https://sahitya-akademi.gov.in/library/meettheauthor/thakazhi_sivasankara_pillai.pdf#page=6') },
    { kind: 'recognition', text: '*Chemmeen* received the Sahitya Akademi Award in 1957, and *Kayar* later brought him the Jnanpith Award.', source: source('Sahitya Akademi, Thakazhi chronology', 'https://sahitya-akademi.gov.in/library/meettheauthor/thakazhi_sivasankara_pillai.pdf#page=6') }
  ],
  factSources: [source('Sahitya Akademi, Thakazhi Sivasankara Pillai', 'https://sahitya-akademi.gov.in/library/meettheauthor/thakazhi_sivasankara_pillai.pdf')],
  influenceNote: 'Thakazhi helped establish social realism as a major current in Malayalam fiction, bringing workers, fisherfolk, and agrarian communities into novels that combine local life with structural critique. His work reached readers well beyond Malayalam through translations and film adaptations.',
  signatureTerm: 'Malayalam social realism'
};
authors['O. V. Vijayan'] = {
  born: '2 July 1930, Palakkad district, Kerala, British India',
  lifeNote: 'Ottupulackal Velukkuty Vijayan studied English literature and worked briefly as a lecturer before moving to Delhi in 1958. He built a second career as a political cartoonist and columnist while writing fiction that combined philosophical questioning with political dissent. His debut novel, *Khasakkinte Itihasam*, transformed Malayalam fiction; he later translated some of his own works into English.',
  funFacts: [
    { kind: 'two careers', text: 'He worked as a political cartoonist for newspapers and magazines including *The Hindu*, *The Statesman*, *Mathrubhumi*, and the *Far Eastern Economic Review*.', source: source('Penguin Random House India, O. V. Vijayan author profile', 'https://www.penguin.co.in/book_author/o-v-vijayan/') },
    { kind: 'recognition', text: 'His novel *Gurusagaram* received the National Sahitya Akademi Award as well as Kerala honors.', source: source('Penguin Random House India, O. V. Vijayan author profile', 'https://www.penguin.co.in/book_author/o-v-vijayan/') }
  ],
  factSources: [source('Penguin Random House India, O. V. Vijayan author profile', 'https://www.penguin.co.in/book_author/o-v-vijayan/'), source('Routledge Encyclopedia of Modernism, O. V. Vijayan', 'https://www.rem.routledge.com/articles/vijayan-o-v-1930-2005')],
  influenceNote: 'Vijayan was a defining modernist in Malayalam, using myth, philosophy, and experimentation to reimagine the novel. As a cartoonist and political commentator, he also developed a sharp public critique of power that ran alongside his fiction.',
  signatureTerm: 'Malayalam modernism and political satire'
};
authors['M. T. Vasudevan Nair'] = {
  born: '15 July 1933, Kudallur, Palakkad district, Kerala, British India',
  died: '25 December 2024, Kozhikode, Kerala, India',
  lifeNote: 'M. T. Vasudevan Nair began as a teacher and joined *Mathrubhumi* as a sub-editor in 1957, later becoming editor of its weekly. Across novels, short stories, screenplays, essays, and films, he repeatedly explored the decline of the Nair matrilineal joint-family system and the personal conflicts surrounding social change. He was also a major screenwriter and film director.',
  funFacts: [
    { kind: 'early recognition', text: 'In 1954 he won first prize in a New York Herald Tribune competition for a Malayalam short story; *Naalukettu* followed in 1958.', source: source('Government of India, Padma Vibhushan citation for M. T. Vasudevan Nair', 'https://www.padmaawards.gov.in/Document/pdf/CitationsForTickets/2025/20255.pdf#page=1') },
    { kind: 'cinema', text: 'He wrote more than fifty screenplays and directed the award-winning film *Nirmalyam*.', source: source('Penguin Random House India, M. T. Vasudevan Nair author profile', 'https://www.penguin.co.in/book_author/m-t-vasudevan-nair/') }
  ],
  factSources: [source('Government of India, Padma Vibhushan citation for M. T. Vasudevan Nair', 'https://www.padmaawards.gov.in/Document/pdf/CitationsForTickets/2025/20255.pdf#page=1'), source('Sahitya Akademi, condolence press release', 'https://www.culture.gov.in/files/press_release_document/02_English_Press_Release_on_26_12_2024.pdf')],
  influenceNote: 'M. T. Vasudevan Nair was one of the most influential Malayalam writers of the post-independence period. His psychological fiction, family histories, and screenplays helped define modern Malayalam literature and cinema.',
  signatureTerm: 'Malayalam psychological fiction and cinema'
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
