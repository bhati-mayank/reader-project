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
  "Gulliver's Travels (Jonathan Swift)": {
    description: 'Ship’s surgeon Lemuel Gulliver recounts voyages that carry him among tiny Lilliputians, giants in Brobdingnag, philosophers in Laputa, and rational horses in the land of the Houyhnhnms. Swift turns the travel narrative into a widening satire on politics, science, status, and human self-regard.',
    quote: { text: 'My father had a small estate in Nottinghamshire; I was the third of five sons.', attribution: 'Lemuel Gulliver, Part I, Chapter I; original English', source: source('Project Gutenberg, Gulliver’s Travels', 'https://www.gutenberg.org/files/829/829-h/829-h.htm') },
    note: 'The complete title presents the book as Gulliver’s account of travels to remote nations, first as a surgeon and later as a ship captain. The voyages parody contemporary travel writing while their political and philosophical targets shift from part to part.',
    noteSource: source('Oxford Dictionary of National Biography, Jonathan Swift', 'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/582812782')
  },
  'The Picture of Dorian Gray (Oscar Wilde)': {
    description: 'When artist Basil Hallward paints the beautiful Dorian Gray, Dorian fears that age and experience will mark him while the portrait remains young. A wish gives that fear a disturbing form, and Wilde uses the Gothic premise to examine influence, beauty, art, pleasure, and responsibility.',
    quote: { text: 'The studio was filled with the rich odour of roses', attribution: 'Opening of Chapter I; original English', source: source('Project Gutenberg, The Picture of Dorian Gray (1891 book text)', 'https://www.gutenberg.org/files/174/174-h/174-h.htm') },
    note: 'The work first appeared in Lippincott’s Monthly Magazine in 1890. Wilde substantially revised and expanded it for the 1891 book edition after hostile reviews; the two texts differ, so quotations and plot details should name the edition when that distinction matters.',
    noteSource: source('British Library, The Picture of Dorian Gray', 'https://www.britishlibrary.cn/en/works/picture-of-dorian-gray/')
  },
  'The Importance of Being Earnest (Oscar Wilde)': {
    description: 'In Wilde’s comedy, Jack Worthing and Algernon Moncrieff each invent an alternate identity to escape social duties, only to find that their deceptions entangle courtship, family history, and the judgment of formidable Lady Bracknell. The play’s polished wordplay punctures Victorian ideas of respectability and romantic seriousness.',
    quote: { text: '“Did you hear what I was playing, Lane?”', attribution: 'Algernon, Act I; original English', source: source('Project Gutenberg, The Importance of Being Earnest', 'https://www.gutenberg.org/files/844/844-h/844-h.htm') },
    note: 'Wilde subtitled the play “A Trivial Comedy for Serious People.” It was first performed in 1895; the published text credits its author as “the Author of Lady Windermere’s Fan,” a reminder of Wilde’s public fame at the time.',
    noteSource: source('Oscar Wilde Society, The Importance of Being Earnest', 'https://oscarwilde.ie/works/the-importance-of-being-earnest/')
  },
  'Ulysses (James Joyce)': {
    description: 'On 16 June 1904, Leopold Bloom moves through Dublin’s streets while Stephen Dedalus searches for a place in the world; their paths eventually intersect. Joyce recasts the architecture of Homer’s Odyssey as one ordinary day, using radically different styles to make the city, its inhabitants, and their thoughts the novel’s epic scale.',
    quote: { text: 'Stately, plump Buck Mulligan came from the stairhead', attribution: 'Opening sentence, Episode 1, “Telemachus”; original English', source: source('Project Gutenberg, Ulysses', 'https://www.gutenberg.org/files/4300/old/ulyss10h.htm') },
    note: 'Joyce maps episodes of the novel onto Homer’s Odyssey, but the relationship is one of structural echo and transformation, not a direct retelling. Oxford’s Faculty of English gives a concise guide to the parallel and to Bloom’s day in Dublin.',
    noteSource: source('University of Oxford, Faculty of English, Ulysses', 'https://english.web.ox.ac.uk/ten-minute-book-club/joyce-ulysses')
  },
  'Dubliners (James Joyce)': {
    description: 'These fifteen stories follow people at different ages and stations in Dublin, from childhood and adolescence to family life, public politics, and death. Their small encounters and missed chances build a portrait of a city shaped by habit, memory, social pressure, and moments of recognition.',
    quote: { text: 'There was no hope for him this time: it was the third stroke.', attribution: 'Opening sentence of “The Sisters”; original English', source: source('Project Gutenberg, Dubliners', 'https://www.gutenberg.org/files/2814/2814-h/2814-h.htm') },
    note: 'Joyce wrote the stories between 1904 and 1907, but publication was delayed until 1914 amid disputes over the book’s treatment of Dublin life. The collection has fifteen stories, beginning with “The Sisters” and ending with “The Dead.”',
    noteSource: source('Project Gutenberg, Dubliners', 'https://www.gutenberg.org/files/2814/2814-h/2814-h.htm')
  },
  'A Portrait of the Artist as a Young Man (James Joyce)': {
    description: 'Stephen Dedalus grows from a child hearing family stories into a young man testing the claims of home, school, religion, and nation. Joyce lets the prose change with Stephen’s growing awareness, making the novel both a coming-of-age story and an experiment in how language shapes a self.',
    quote: { text: 'Once upon a time and a very good time it was there was a moocow', attribution: 'Opening of Chapter I, a story told by Stephen’s father; original English', source: source('Project Gutenberg, A Portrait of the Artist as a Young Man', 'https://www.gutenberg.org/cache/epub/4217/pg4217-images.html') },
    note: 'The novel’s form changes with Stephen’s development, from nursery rhythms to increasingly abstract reflection. Stephen is a fictional character and an authorial analogue, not a transparent record of Joyce’s life.',
    noteSource: source('Project Gutenberg, A Portrait of the Artist as a Young Man', 'https://www.gutenberg.org/cache/epub/4217/pg4217-images.html')
  },
  'Finnegans Wake (James Joyce)': {
    description: 'Across a night of dreamlike transformations, the novel circles Humphrey Chimpden Earwicker, his family, and the shifting stories of Dublin and human history. Joyce’s multilingual wordplay, portmanteaus, and recurring patterns make sound and association carry meaning alongside plot.',
    quote: null,
    note: 'Joyce’s last novel, published in 1939, uses the dream as an organizing device and repeatedly returns to Earwicker, his family, and the Liffey. Its language draws on multiple languages and allusion; a short quotation can be misleading without the surrounding passage and a checked edition.',
    noteSource: source('James Joyce Centre, Finnegans Wake', 'https://jamesjoyce.ie/work/')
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
  if (!d.quote) note.notes.unshift({ label: 'Quotation status', text: 'A sourced quotation is still pending. This work’s densely allusive language needs a checked passage and a named edition before a short line is added; do not substitute a remembered or unattributed fragment.' });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Jonathan Swift'] = {
  born: 'Born 30 November 1667 in Dublin · died 19 October 1745 in Dublin.',
  lifeNote: 'Jonathan Swift was an Anglo-Irish writer and Anglican clergyman who became Dean of St Patrick’s Cathedral in Dublin. He worked in English political circles before returning to Ireland, where he wrote with increasing force about Irish economic and political subordination. His fiction, pamphlets, and verse use satire to expose public hypocrisy and private vanity, though his sharpness should not be mistaken for a simple, consistent political program.',
  funFacts: [
    { kind: 'Dean and satirist', text: 'Swift was appointed Dean of St Patrick’s Cathedral in 1713 and remained closely associated with Dublin; his clerical office coexisted with a career in political writing and satire.', source: source('Oxford Dictionary of National Biography, Jonathan Swift', 'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/582812782') },
    { kind: 'Writing about Ireland', text: 'The Drapier’s Letters (1724–25) opposed a proposed copper coinage for Ireland and made Swift a prominent defender of Irish interests. His relation to Irish politics was complex, and he should not be cast as a modern nationalist without qualification.', source: source('Dictionary of Irish Biography, Jonathan Swift', 'https://www.dib.ie/biography/Swift-Jonathan-a8415') },
    { kind: 'A name kept secret', text: 'Gulliver’s Travels appeared anonymously in 1726, and Swift’s authorship was closely guarded at first; its invented traveler helped the satire circulate as an apparent travel account.', source: source('Trinity College Dublin, Jonathan Swift', 'https://www.tcd.ie/trinitywriters/draft/writers/jonathon-swift/') }
  ],
  influenceNote: 'Swift remains one of English-language satire’s central writers. His method combines fantasy, documentary detail, political argument, and moral discomfort, shaping later satirical fiction and political prose.',
  signatureTerm: { term: 'Menippean satire', summary: 'A form of satire that uses shifting voices, fantasy, and ideas to test human pretensions.', text: 'Gulliver’s Travels changes setting and scale from voyage to voyage so that political and philosophical assumptions can be examined from unfamiliar angles.' }
};

authors['Oscar Wilde'] = {
  born: 'Born 16 October 1854 in Dublin · died 30 November 1900 in Paris.',
  lifeNote: 'Oscar Wilde studied classics at Trinity College Dublin and Oxford before establishing himself as a poet, critic, dramatist, and public personality. His society comedies made him one of London’s best-known playwrights, while The Picture of Dorian Gray extended his arguments about art, influence, and morality into fiction. In 1895 he was prosecuted for “gross indecency” under Victorian law, imprisoned for two years, and spent his final years in exile in France.',
  funFacts: [
    { kind: 'A Dublin education', text: 'Wilde studied Classics at Trinity College Dublin and Magdalen College, Oxford, winning academic recognition before building his literary career in London.', source: source('Trinity College Dublin, Oscar Wilde', 'https://www.tcd.ie/owc/history/oscar-wilde/') },
    { kind: 'Trial, imprisonment, exile', text: 'After his 1895 trials, Wilde was convicted of gross indecency and sentenced to two years’ hard labour. He was released in 1897 and lived in exile on the Continent; this history is central to his biography but should not be used to flatten the full range of his work.', source: source('The National Archives, The life and court trials of Oscar Wilde', 'https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-topic/identity-and-community/the-life-and-court-trials-of-oscar-wilde/') },
    { kind: 'An essayist as well as a wit', text: 'Wilde wrote poems, plays, fiction, essays, criticism, and fairy tales. His reputation for epigrams is only one part of a career that also made sustained arguments about art and society.', source: source('Academy of American Poets, Oscar Wilde', 'https://poets.org/poet/oscar-wilde') }
  ],
  influenceNote: 'Wilde helped redefine the stage comedy of manners and remains influential for his verbal precision, aesthetic criticism, and challenges to Victorian respectability. His imprisonment and exile are also central to modern histories of censorship and LGBTQ+ rights.',
  signatureTerm: { term: 'Comedy of manners', summary: 'A comedy that exposes social rules through polished dialogue and social misrecognition.', text: 'Wilde’s plays turn class expectations, courtship, and respectability into verbal games that reveal how arbitrary social conventions can be.' }
};

authors['James Joyce'] = {
  born: 'Born 2 February 1882 in Dublin · died 13 January 1941 in Zürich, Switzerland.',
  lifeNote: 'James Joyce grew up in Dublin, studied at University College Dublin, and left Ireland with Nora Barnacle in 1904. He spent most of his adult life in continental Europe, working in Trieste, Zürich, and Paris while remaining deeply engaged with Dublin in his fiction. His books range from the precise stories of Dubliners to the formal transformations of Ulysses and the multilingual wordplay of Finnegans Wake. His experiments reshaped modernist fiction and the possibilities of English prose.',
  funFacts: [
    { kind: 'An exile who kept returning to Dublin', text: 'Joyce left Ireland in 1904 and lived in several European cities, yet Dublin remained the setting and imaginative center of his major prose works.', source: source('James Joyce Centre, James Joyce', 'https://jamesjoyce.ie/james-joyce/') },
    { kind: 'One date across the books', text: 'Joyce met Nora Barnacle on 10 June 1904; their first outing was 16 June, the date later celebrated as Bloomsday and used for the action of Ulysses.', source: source('Cambridge University Press, Chronology of Joyce’s Life', 'https://assets.cambridge.org/97810095/68449/frontmatter/9781009568449_frontmatter.pdf') },
    { kind: 'Modernist language in many registers', text: 'Joyce’s fiction ranges from realistic Dublin speech to shifting interior styles and the multilingual, dreamlike language of Finnegans Wake. His formal experiments influenced writers and criticism far beyond Ireland.', source: source('Ireland.ie, James Joyce: A Global Odyssey', 'https://api.ireland.ie/en/james-joyce-a-global-odyssey/') }
  ],
  influenceNote: 'Joyce transformed modern fiction through close attention to ordinary urban life, free indirect style, interior monologue, and language as sound and association. His writing remains a major reference point for modernist literature and the novel’s formal possibilities.',
  signatureTerm: { term: 'Epiphany', summary: 'A brief moment when ordinary experience reveals a deeper significance.', text: 'Joyce’s fiction often turns a small observation or encounter into a moment of recognition, without requiring a conventional plot revelation.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 19: updated ${changed.length} books and 3 author profiles.`);
