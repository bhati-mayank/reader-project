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

const updates = {
  'Jane Eyre (Charlotte Brontë)': {
    description: 'Orphaned Jane Eyre grows up under the control of unkind relatives and a harsh school before becoming governess at Thornfield Hall. Her growing attachment to its master tests the independence she has fought to build, in a first-person novel about conscience, class, gender, and the right to be treated as an equal.',
    quote: { text: 'There was no possibility of taking a walk that day.', attribution: 'Chapter I, opening sentence; original English', source: source('Project Gutenberg, Jane Eyre', 'https://www.gutenberg.org/files/1260/1260-h/1260-h.htm') },
    note: 'Jane’s first-person voice was unusual in its time for placing a woman’s inner life, anger, and moral judgment at the center of the novel. Brontë first published the book in 1847 as Currer Bell; the pseudonym was shared with her sisters’ gender-neutral Bell names.',
    noteSource: source('Academy of American Poets, Charlotte Brontë', 'https://poets.org/poet/charlotte-bronte')
  },
  'Middlemarch (George Eliot)': {
    description: 'In the fictional English town of Middlemarch, Dorothea Brooke, Dr. Tertius Lydgate, and a wide circle of neighbors pursue marriage, vocation, reform, money, and recognition. Eliot interweaves their private choices into a whole community, creating a searching portrait of sympathy, ambition, and the limits people place on one another.',
    quote: { text: 'Miss Brooke had that kind of beauty which seems to be thrown into relief by poor dress.', attribution: 'Opening sentence; original English', source: source('Project Gutenberg, Middlemarch', 'https://www.gutenberg.org/files/145/145-h/145-h.htm') },
    note: 'Middlemarch appeared in eight installments from 1871 to 1872 and is often read as one of the great Victorian social novels. Eliot’s panoramic form connects intimate moral choices to larger questions about reform, science, religion, and provincial life.',
    noteSource: source('Stanford Encyclopedia of Philosophy, George Eliot', 'https://plato.stanford.edu/entries/george-eliot/')
  },
  'The Lord of the Rings (J. R. R. Tolkien)': {
    description: 'When Frodo inherits a ring that Sauron is seeking, he leaves the Shire with a small fellowship charged with carrying it toward Mordor and destroying it. The journey ranges across Middle-earth and tests how friendship, courage, pity, and resistance hold up against the lure of power.',
    quote: null,
    note: 'Tolkien spent twelve years writing The Lord of the Rings. What began as a sequel to The Hobbit expanded into an epic connected to his longer legendarium, and it was published in three volumes from 1954 to 1955. These are publication volumes of one novel, not three separately planned novels.',
    noteSource: source('The Tolkien Estate, biography', 'https://www.tolkienestate.com/life/biography/')
  }
};
const changed = [];
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = updates[key];
  if (!d) continue;
  book.description = d.description;
  const note = books[key] || (books[key] = {});
  note.synopsis = d.description;
  if (Object.hasOwn(d, 'quote')) { if (d.quote) note.quote = d.quote; else delete note.quote; }
  note.notes = (note.notes || []).filter(n => !['Description context and source', 'Quotation status', 'The first sentence closes a door', 'The novel begins with a person, then widens'].includes(n.label));
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  if (!d.quote) note.notes.unshift({ label: 'Quotation status', text: 'A sourced quotation is still pending. The text and wording should be checked against a named edition before a line is added; do not use a film line or a quotation from memory.' });
  changed.push(key);
}
if (changed.length !== Object.keys(updates).length) throw new Error(`Updated ${changed.length}/${Object.keys(updates).length}: ${changed.join('; ')}`);

authors['Charlotte Brontë'] = {
  born: 'Born 21 April 1816 in Thornton, Yorkshire · died 31 March 1855 in Haworth, Yorkshire.',
  lifeNote: 'Charlotte Brontë grew up in Haworth, where the surrounding moors and her family’s imaginative life shaped her early writing. She worked as a governess, then studied and taught in Brussels; that experience later informed her fiction. In 1846 she and her sisters published poems under the names Currer, Ellis, and Acton Bell. Jane Eyre, published the next year as Currer Bell, made her famous for a compelling first-person woman narrator. Her career was cut short by illness and death during pregnancy.',
  funFacts: [
    { kind: 'The Bell names', text: 'Charlotte published Jane Eyre as Currer Bell, while Emily and Anne used Ellis and Acton Bell. Their shared pseudonyms concealed their identities while preserving initials associated with their own names.', source: source('Academy of American Poets, Charlotte Brontë', 'https://poets.org/poet/charlotte-bronte') },
    { kind: 'A family of storytellers', text: 'Charlotte, Emily, Anne, and Branwell created poems and stories from childhood, including a family magazine. Their early collaborative play with imagined worlds preceded their separate careers as writers.', source: source('Academy of American Poets, Charlotte Brontë', 'https://poets.org/poet/charlotte-bronte') },
    { kind: 'Brussels and the novels', text: 'Brontë briefly studied and taught in Brussels before returning to Haworth in 1844. The experience informed Villette, while her employment as a governess also fed her sustained attention to women’s work and dependence.', source: source('Oxford Dictionary of National Biography, Charlotte Brontë', 'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/579678618') }
  ],
  influenceNote: 'Brontë’s fiction gives a woman’s first-person voice intellectual and moral authority in a society that restricts women’s choices. Jane Eyre helped establish the force of the psychological novel and continues to shape debates about gender, class, religion, and narrative independence.',
  signatureTerm: { term: 'Governess novel', summary: 'A novel centered on a woman employed to educate children in a household outside her own family.', text: 'Jane Eyre uses the governess’s constrained social position to examine work, intimacy, education, and the unequal power between women and their employers.' }
};

authors['George Eliot'] = {
  born: 'Mary Ann Evans was born 22 November 1819 in Nuneaton, Warwickshire · died 22 December 1880 in London.',
  lifeNote: 'Mary Ann Evans grew up in rural Warwickshire and educated herself widely before moving to London, where she became an editor, translator, and critic. She adopted the pen name George Eliot in 1857 and developed a major career as a novelist, writing with unusual breadth about provincial life, ethics, religion, politics, and social change. Her long partnership with writer and philosopher George Henry Lewes challenged Victorian conventions; after his death, she married John Cross. Middlemarch remains central to the history of the realist and philosophical novel.',
  funFacts: [
    { kind: 'A translator and editor before novelist', text: 'Before publishing fiction as George Eliot, Evans translated important German works and became closely involved with the Westminster Review, a leading intellectual periodical.', source: source('Stanford Encyclopedia of Philosophy, George Eliot', 'https://plato.stanford.edu/entries/george-eliot/') },
    { kind: 'A name chosen for fiction', text: 'Evans adopted the name George Eliot in 1857, shortly before her first fiction appeared. The pseudonym let the work meet readers on its own terms amid public scrutiny of her private life.', source: source('Stanford Encyclopedia of Philosophy, George Eliot', 'https://plato.stanford.edu/entries/george-eliot/') },
    { kind: 'An unconventional partnership', text: 'Eliot lived for many years with George Henry Lewes, who was separated but could not obtain a divorce under the law of the time. Their partnership exposed her to social censure but also formed an important intellectual and personal bond.', source: source('National Portrait Gallery, George Eliot', 'https://www.npg.org.uk/collections/search/person/mp01124/george-eliot-mary-ann-cross-nee-evans') }
  ],
  influenceNote: 'Eliot expanded the Victorian novel’s ability to model whole communities and to explore the ethical consequences of attention, sympathy, and self-deception. Her combination of social realism and philosophical inquiry influenced writers including Virginia Woolf and Henry James.',
  signatureTerm: { term: 'Realist social novel', summary: 'A novel that represents ordinary social life in detail and links personal choices to institutions and historical change.', text: 'Middlemarch gives many people and households narrative weight, showing how individual aims are shaped by a shared town and its changing institutions.' }
};

authors['J. R. R. Tolkien'] = {
  born: 'Born 3 January 1892 in Bloemfontein, Orange Free State · died 2 September 1973 in Bournemouth, England.',
  lifeNote: 'John Ronald Reuel Tolkien moved with his mother and brother to England as a child and studied languages at Oxford. He served in the First World War, where many of his closest friends were killed, and later became a professor of English language and literature at Oxford. His academic work in Old and Middle English, Old Norse, and philology accompanied a lifelong project of inventing languages, histories, and legends. The Hobbit and The Lord of the Rings grew from that imaginative world; the latter took twelve years to write and appeared in three volumes between 1954 and 1955.',
  funFacts: [
    { kind: 'A philologist who invented languages', text: 'Tolkien’s professional work centered on language and medieval literature. His invented languages were connected to histories and cultures he developed in great detail, rather than being isolated word lists.', source: source('The Tolkien Estate, biography', 'https://www.tolkienestate.com/life/biography/') },
    { kind: 'The Inklings', text: 'At Oxford, Tolkien and C. S. Lewis shared an interest in northern myth and took part in the Inklings, a group of friends who met to read works in progress and discuss literature.', source: source('The Tolkien Estate, biography', 'https://www.tolkienestate.com/life/biography/') },
    { kind: 'A story that outgrew its sequel', text: 'Asked for more about hobbits after the success of The Hobbit, Tolkien began a sequel that grew into an epic linked to his wider legendarium. It took twelve years to complete and was published in three volumes in 1954–55.', source: source('The Tolkien Estate, biography', 'https://www.tolkienestate.com/life/biography/') }
  ],
  influenceNote: 'Tolkien’s scholarship in philology and medieval literature helped him build a secondary world with its own languages, legends, and historical depth. The Lord of the Rings helped establish modern high fantasy as a popular literary form and remains influential in fantasy fiction, role-playing, and worldbuilding.',
  signatureTerm: { term: 'Secondary world', summary: 'An imagined world with its own histories, languages, geography, and internal cultural logic.', text: 'Tolkien’s Middle-earth feels historically deep because its present events emerge from languages, legends, and long histories created beyond the immediate plot.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 21: refined ${changed.length} books and added 3 author profiles.`);
