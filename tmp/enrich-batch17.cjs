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
  'Selected Poems (Robert Burns)': {
    description: 'Burns’s poems and songs move between love, work, friendship, satire, class, and Scottish identity, shifting between Scots and English. The exact contents depend on the edition, so this entry describes the poet’s range rather than implying a fixed anthology.',
    quote: null,
    note: 'Burns’s poetry survives in many selections with different contents. His 1786 Kilmarnock volume, Poems, Chiefly in the Scottish Dialect, was his first major collection, but it is not interchangeable with every modern book titled Selected Poems.',
    noteSource: source('National Museums Scotland, An introduction to Robert Burns', 'https://www.nms.ac.uk/discover-catalogue/an-introduction-to-robert-burns')
  },
  'Ivanhoe (Walter Scott)': {
    description: 'In medieval England, the knight Wilfred of Ivanhoe returns from the Crusades to a kingdom divided by conflict between Norman rulers and Saxon subjects. Scott mixes tournaments, romance, and political struggle, while using the imagined past to examine the history and identity of his own era.',
    quote: { text: 'In that pleasant district of merry England', attribution: 'Opening of Chapter I; original English', source: source('Project Gutenberg, Ivanhoe', 'https://www.gutenberg.org/files/82/82-h/82-h.htm') },
    note: 'Scott published Ivanhoe in 1819 as one of his Waverley novels, but set it in twelfth-century England rather than Scotland. He used historical fiction to bring together documented past events and invented characters; the book is not a history textbook.',
    noteSource: source('National Library of Scotland, Sir Walter Scott and his historical influences', 'https://www.nls.uk/collections/stories/literature-and-poetry/sir-walter-scott-and-his-historical-influences/')
  },
  'Treasure Island (Robert Louis Stevenson)': {
    description: 'When young Jim Hawkins comes into possession of a map, he joins a voyage in search of buried treasure. The expedition brings him into the company of Long John Silver, whose charm and shifting loyalties make the journey as much a test of judgment as an adventure at sea.',
    quote: { text: 'Squire Trelawney, Dr. Livesey, and some other gentlemen', attribution: 'Jim Hawkins, opening sentence; original English', source: source('Project Gutenberg, Treasure Island', 'https://www.gutenberg.org/files/120/120-h/120-h.htm') },
    note: 'Stevenson began the story after sketching a map with his stepson Lloyd Osbourne during a rainy stay in Scotland. The map helped generate the book’s fictional island and its buried-treasure plot.',
    noteSource: source('Robert Louis Stevenson Museum, The Works', 'https://stevensonmuseum.org/robert-louis-stevenson/the-works/')
  },
  'Strange Case of Dr Jekyll and Mr Hyde (Robert Louis Stevenson)': {
    description: 'Lawyer Gabriel Utterson investigates the troubling connection between his respectable friend Dr Henry Jekyll and the violent Edward Hyde. Stevenson’s compact mystery gradually turns the puzzle into a study of divided identity, secrecy, and the costs of trying to separate parts of the self.',
    quote: { text: 'Mr. Utterson the lawyer was a man of a rugged countenance', attribution: 'Opening sentence, Chapter I, “Story of the Door”; original English', source: source('Project Gutenberg, The Strange Case of Dr. Jekyll and Mr. Hyde', 'https://www.gutenberg.org/files/43/43-h/43-h.htm') },
    note: 'The original 1886 title included the definite article: Strange Case of Dr Jekyll and Mr Hyde. The narrative is framed through other people’s accounts before Jekyll’s own statement changes how readers understand the mystery.',
    noteSource: source('Project Gutenberg, The Strange Case of Dr. Jekyll and Mr. Hyde', 'https://www.gutenberg.org/files/43/43-h/43-h.htm')
  },
  'The Private Memoirs and Confessions of a Justified Sinner (James Hogg)': {
    description: 'An unnamed editor’s account of a Scottish family is followed by the supposed memoir of Robert Wringhim, whose strict religious beliefs lead him to view his actions as divinely justified. The two narratives conflict, leaving readers to weigh fanaticism, self-deception, and the possibility of a supernatural explanation.',
    quote: { text: '“My sorrows have all been for a slighted gospel”', attribution: 'Robert Wringhim, opening of his memoir; original English', source: source('Project Gutenberg, The Private Memoirs and Confessions of a Justified Sinner', 'https://www.gutenberg.org/cache/epub/2276/pg2276-images.html') },
    note: 'Hogg published the novel anonymously in 1824. Its subtitle promises “traditionary facts and other evidence,” playing with the authority of documentary accounts; modern editions differ in their treatment of the text, so the quoted wording here follows Project Gutenberg’s transcription.',
    noteSource: source('Project Gutenberg, The Private Memoirs and Confessions of a Justified Sinner', 'https://www.gutenberg.org/cache/epub/2276/pg2276-images.html')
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
  if (!d.quote) note.notes.unshift({ label: 'Quotation status', text: 'A sourced quotation is still pending. Selected Poems is an edition-dependent anthology and no poem can be assumed to appear in every edition; do not add a line until the specific contents or text are confirmed.' });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Robert Burns'] = {
  born: 'Born 25 January 1759 near Alloway, Ayrshire · died 21 July 1796 in Dumfries.',
  lifeNote: 'Robert Burns was born into a tenant-farming family and worked as a farmer before taking a position as an excise officer. He wrote in Scots and English, drawing on oral song, local speech, satire, and older Scottish verse. His first major volume, Poems, Chiefly in the Scottish Dialect, appeared in 1786 and made him a national literary figure. His poetry’s reputation has grown alongside scrutiny of his politics, relationships, and contradictions.',
  funFacts: [
    { kind: 'A first collection that traveled', text: 'Burns’s 1786 Kilmarnock edition helped establish his reputation; its publication grew from a local plan into a success that carried him to Edinburgh literary circles.', source: source('National Museums Scotland, An introduction to Robert Burns', 'https://www.nms.ac.uk/discover-catalogue/an-introduction-to-robert-burns') },
    { kind: 'Poet and song collector', text: 'Burns wrote and revised songs as well as poems, contributing to collections of Scottish song. Many pieces now treated as traditional have a known authorial history, while others remain connected to older oral traditions.', source: source('Poetry Foundation, Robert Burns', 'https://www.poetryfoundation.org/poets/robert-burns') },
    { kind: 'Scots on the page', text: 'Burns’s use of Scots helped bring regional language and working life into print for a wide readership; editions vary in how they gloss vocabulary and spelling.', source: source('Scottish Corpus, Poems, chiefly in the Scottish dialect', 'https://www.scottishcorpus.ac.uk/cmsw/burns/') }
  ],
  influenceNote: 'Burns is a central figure in Scottish literature and song. His work helped preserve and renew Scots-language writing while bringing ordinary speech, social satire, and rural labor into poetry with lasting influence.',
  signatureTerm: { term: 'Standard Habbie', summary: 'A six-line Scots stanza form often used by Burns.', text: 'Burns used the stanza for comic and satirical poems, adapting a form with a longer Scottish history.' }
};

authors['Walter Scott'] = {
  born: 'Born 15 August 1771 in Edinburgh · died 21 September 1832 at Abbotsford, Scotland.',
  lifeNote: 'Sir Walter Scott trained as a lawyer and became a leading poet, novelist, and editor of Scottish historical materials. His narrative poems brought him early fame; he then helped make the historical novel a major popular form through works published under the “Author of Waverley” identity. Financial collapse among his publishers left him personally liable for large debts, which he worked to repay through writing. His fiction made the past vivid while also shaping public ideas about Scottish history.',
  funFacts: [
    { kind: 'Law and literature', text: 'Scott trained as a solicitor and advocate before establishing his literary career; he later drew on his legal knowledge in plots involving inheritance, evidence, and social obligation.', source: source('National Library of Scotland, Sir Walter Scott and his historical influences', 'https://www.nls.uk/collections/stories/literature-and-poetry/sir-walter-scott-and-his-historical-influences/') },
    { kind: 'The Waverley author', text: 'Scott published his early Waverley novels anonymously as works by the “Author of Waverley.” His identity became widely known after the books had already become popular.', source: source('National Library of Scotland, Sir Walter Scott and his historical influences', 'https://www.nls.uk/collections/stories/literature-and-poetry/sir-walter-scott-and-his-historical-influences/') },
    { kind: 'A debt paid in books', text: 'After the failure of publishing partners in 1826, Scott took responsibility for the debts and continued writing to repay them; his response became part of his public image as much as his fiction.', source: source('National Library of Scotland, Sir Walter Scott and his historical influences', 'https://www.nls.uk/collections/stories/literature-and-poetry/sir-walter-scott-and-his-historical-influences/') }
  ],
  influenceNote: 'Scott helped establish the historical novel as a form that could reach a mass readership. His books also influenced later historical fiction and shaped debates about nation, memory, and the uses of the past.',
  signatureTerm: { term: 'Historical novel', summary: 'Fiction that places invented characters within a researched past.', text: 'Scott’s work combines historical figures and events with invented protagonists, making social change and historical conflict part of the story.' }
};

authors['Robert Louis Stevenson'] = {
  born: 'Born 13 November 1850 in Edinburgh · died 3 December 1894 in Vailima, Samoa.',
  lifeNote: 'Robert Louis Stevenson was raised in a family of Scottish lighthouse engineers but chose writing over the profession planned for him. Persistent ill health shaped his travel and daily life; he became a novelist, essayist, poet, and travel writer whose work moved between adventure, psychological fiction, and literary criticism. He spent his final years in Samoa, where he was known locally as Tusitala, “the teller of tales.”',
  funFacts: [
    { kind: 'A map became a story', text: 'A map that Stevenson drew with his stepson Lloyd Osbourne during a rainy Scottish summer helped spark Treasure Island; the fiction began in family play before becoming a serial and a book.', source: source('Robert Louis Stevenson Museum, The Works', 'https://stevensonmuseum.org/robert-louis-stevenson/the-works/') },
    { kind: 'A writer across genres', text: 'Stevenson’s work includes adventure fiction, psychological tales, poetry, essays, and travel writing. The enduring popularity of Treasure Island and Jekyll and Hyde can obscure that broader range.', source: source('Poetry Foundation, Robert Louis Stevenson', 'https://www.poetryfoundation.org/poets/robert-louis-stevenson') },
    { kind: 'Tusitala in Samoa', text: 'Stevenson lived in Samoa from 1890 until his death; “Tusitala,” commonly translated as “teller of tales,” became his Samoan name.', source: source('National Library of Scotland, Robert Louis Stevenson', 'https://www.nls.uk/collections/stories/literature-and-poetry/robert-louis-stevenson/') }
  ],
  influenceNote: 'Stevenson brought formal skill and psychological complexity to popular adventure and suspense fiction. His stories have become part of global popular culture while continuing to attract literary study for their narrative craft and moral ambiguity.',
  signatureTerm: { term: 'Adventure romance', summary: 'A fast-moving story of risk, travel, and tested character.', text: 'Stevenson’s adventure stories pair vivid action with questions about loyalty, fear, and the choices young protagonists make under pressure.' }
};

authors['James Hogg'] = {
  born: 'Born in November 1770 at Ettrick, Selkirkshire · died 21 November 1835 in Ettrick.',
  lifeNote: 'James Hogg, known as the Ettrick Shepherd, grew up in a tenant-farming family in the Scottish Borders and worked as a shepherd. His formal schooling was brief, but he became a poet, novelist, song-maker, and collector of oral traditions. Hogg contributed to the literary culture of Edinburgh and knew Walter Scott, yet his writing crossed between popular forms and experimental fiction. The later reputation of Justified Sinner has made him central to accounts of Scottish Gothic and nineteenth-century narrative innovation.',
  funFacts: [
    { kind: 'Oral tradition as a literary source', text: 'Hogg grew up amid a strong local culture of story and song, especially through his mother’s family; he later drew on oral tradition without simply transcribing it.', source: source('Oxford Dictionary of National Biography, James Hogg', 'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/580651277') },
    { kind: 'The Ettrick Shepherd', text: 'The nickname came from Hogg’s work as a shepherd in Ettrick Forest. He continued farming through much of his literary career, even as he published poetry, fiction, and periodical writing.', source: source('James Hogg Society, James Hogg', 'https://jameshogg.stir.ac.uk/james-hogg/') },
    { kind: 'A layered novel', text: 'Justified Sinner appeared anonymously in 1824 and plays with competing narratives and documentary claims. Its unusual structure helped secure its modern standing after a long period of relative neglect.', source: source('Project Gutenberg, The Private Memoirs and Confessions of a Justified Sinner', 'https://www.gutenberg.org/files/2276/2276-h/2276-h.htm') }
  ],
  influenceNote: 'Hogg’s fiction bridges Scots oral culture, Gothic convention, religious controversy, and experimental narration. Justified Sinner is now regarded as a major Scottish novel and an early exploration of unreliable testimony and fractured selfhood.',
  signatureTerm: { term: 'Unreliable narration', summary: 'A narrative where the account itself may be partial or mistaken.', text: 'Hogg stages conflicts between an editor’s history and a narrator’s memoir, leaving readers to judge what can be trusted.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 17: updated ${changed.length} books and 4 author profiles.`);
