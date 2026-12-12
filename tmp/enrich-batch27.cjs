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
  'The Divine Comedy (Dante Alighieri)': {
    description: 'During a journey through the Christian afterlife, Dante the pilgrim passes through Hell and Purgatory under Virgil’s guidance, then travels through Paradise with Beatrice. Across its three canticles, the poem joins personal reckoning to a vast account of love, justice, politics, and the order of the universe.',
    quote: { text: 'Nel mezzo del cammin di nostra vita', attribution: 'Opening line, Inferno, Canto I; original Italian', source: source('Princeton Dante Project, Inferno I, line 1', 'https://dante.princeton.edu/cgi-bin/dante/campuscgi/mpb/GetCantoSection.pl?INP_LEN=1&INP_POEM=Inf&INP_SECT=1&INP_START=1&LANG=2') },
    note: 'Dante called the poem Commedia; “Divine” was added later to its familiar title. Its 100 cantos divide into Inferno, Purgatorio, and Paradiso. Dante wrote in the Tuscan vernacular rather than Latin, and the poem’s influence helped establish Tuscan as a literary language across Italy.',
    noteSource: source('Princeton Dante Project, La Divina Commedia', 'https://dante.princeton.edu/pdp/commedia.html')
  },
  'The Decameron (Giovanni Boccaccio)': {
    description: 'As plague devastates Florence, seven young women and three young men leave the city and spend ten days at a country villa telling stories. Their hundred tales range from clever schemes and mistaken identities to romance, generosity, and religious hypocrisy, while the frame gives the collection a changing picture of life under crisis.',
    quote: { text: 'Quante volte noi ci vorrem ricordare', attribution: 'Introduction to Day I; original Italian', source: source('Brown University Decameron Web, Italian text', 'https://webhelper.brown.edu/decameron/texts/DecShowText.php?lang=it&myID=d01intro') },
    note: 'Boccaccio composed most of the Decameron around 1348–1351, in the wake of the Black Death in Florence. Ten storytellers each tell a tale over ten days, creating the collection’s hundred-story frame. The work draws on oral and written traditions but gives its storytellers distinct social roles and voices.',
    noteSource: source('Brown University Decameron Web, Boccaccio life and work', 'https://cds.library.brown.edu/projects/Decameron/boccaccio/life1_en.php')
  },
  'The Prince (Niccolò Machiavelli)': {
    description: 'Written for rulers navigating a fragmented and dangerous political landscape, Machiavelli’s short treatise examines how principalities are gained, held, and lost. Drawing on ancient examples and his own diplomatic experience, he asks what political action requires when a leader must contend with unstable fortune, rival powers, and human ambition.',
    quote: { text: 'All states, all powers', attribution: 'Opening of Chapter I; translated from Italian by W. K. Marriott', source: source('Project Gutenberg, The Prince, translated by W. K. Marriott', 'https://www.gutenberg.org/files/1232/1232-h/1232-h.htm') },
    note: 'Machiavelli began the work in 1513, after the Medici returned to power and he lost his Florentine government post. He called it De Principatibus (“On Principalities”); Il Principe appeared in print posthumously in 1532. It is a compact political treatise rather than a systematic account of all forms of government.',
    noteSource: source('Internet Encyclopedia of Philosophy, Niccolò Machiavelli', 'https://iep.utm.edu/machiave/')
  },
  'The Betrothed (Alessandro Manzoni)': {
    description: 'In seventeenth-century Lombardy, Renzo and Lucia hope to marry, but the local lord Don Rodrigo uses his power to obstruct them. Their struggle carries them through a society shaped by foreign rule, unequal justice, famine, and plague, while Manzoni follows both private endurance and the institutions that help or fail ordinary people.',
    quote: null,
    note: 'I promessi sposi first appeared in three volumes in 1827, then underwent extensive linguistic revision; the definitive edition was published in instalments from 1840 to 1842. Manzoni studied Tuscan usage and sought living speech in Florence as he revised the novel. A quotation remains pending because translations differ and the catalog does not identify an edition.',
    noteSource: source('Casa Manzoni, Works: The Betrothed', 'https://www.casadelmanzoni.it/works?language=en'),
    pending: 'Quotation pending: the catalog does not specify an English translation or an Italian edition.'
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
  note.notes = (note.notes || []).filter(n => !['Description context and source', 'Quotation status'].includes(n.label));
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  if (d.pending) note.notes.push({ label: 'Quotation status', text: d.pending });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Dante Alighieri'] = {
  born: 'Born around 1265 in Florence · died 14 September 1321 in Ravenna.',
  lifeNote: 'Dante Alighieri was a Florentine poet and political participant whose life was reshaped by the city’s factional conflicts. In 1302 he was condemned to exile and never returned to Florence; much of his major writing, including the Commedia, belongs to those years away from home. By choosing Tuscan vernacular rather than Latin for his largest poem, Dante gave the language a literary reach that helped shape the future of Italian writing.',
  funFacts: [
    { kind: 'A poet writing in exile', text: 'After being condemned in Florence in 1302, Dante lived under the protection of different patrons and died in Ravenna, still in exile.', source: source('Academy of American Poets, Dante Alighieri', 'https://poets.org/poet/dante-alighieri') },
    { kind: 'A vernacular epic', text: 'Dante wrote the Commedia in Tuscan Italian rather than Latin, a choice that helped make the poem foundational to later Italian literary culture.', source: source('Bibliothèque nationale de France, Dante bibliography', 'https://www.bnf.fr/sites/default/files/2022-02/Dante_biblio.pdf') },
    { kind: 'A journey in three canticles', text: 'The pilgrim is guided through Hell and Purgatory by Virgil, then through Paradise by Beatrice; the poem’s changing guides link classical poetry to Christian theology.', source: source('Princeton Dante Project, Dante biography and Commedia', 'https://dante.princeton.edu/pdp/commedia.html') }
  ],
  influenceNote: 'Dante’s Commedia shaped the history of Italian language and literature while giving later writers an enduring model for joining political history, personal experience, philosophy, and poetic invention. Its images and structure continue to influence literature, art, music, and popular culture.',
  signatureTerm: { term: 'Terza rima', summary: 'An interlocking rhyme pattern built from three-line stanzas.', text: 'Dante’s linked rhymes carry the reader through the three canticles, creating forward motion from stanza to stanza.' }
};

authors['Giovanni Boccaccio'] = {
  born: 'Born in 1313 in Tuscany, probably Florence or Certaldo · died 21 December 1375 in Certaldo.',
  lifeNote: 'Giovanni Boccaccio grew up in a Florentine mercantile family and spent his formative teenage and adult years in Naples, where banking work, court life, and literary study brought him into contact with different social worlds. He later returned to Florence, witnessed the plague of 1348, and composed the Decameron in the years that followed. He was also a scholar of classical literature, a civic envoy, and a devoted reader of Dante and friend of Petrarch.',
  funFacts: [
    { kind: 'Banking and court culture', text: 'Boccaccio went to Naples with his father, an agent of the Bardi bank, and spent thirteen formative years there among the business world, the royal court, and literary circles.', source: source('Brown University Decameron Web, Boccaccio life and work', 'https://cds.library.brown.edu/projects/Decameron/boccaccio/life1_en.php') },
    { kind: 'A witness to plague-era Florence', text: 'Boccaccio returned to Florence around the time of the 1348 plague. The Decameron’s frame places its storytellers in flight from a city under epidemic and social strain.', source: source('Brown University Decameron Web, Boccaccio life and work', 'https://cds.library.brown.edu/projects/Decameron/boccaccio/life1_en.php') },
    { kind: 'An early reader and biographer of Dante', text: 'Boccaccio wrote a life of Dante and later gave public readings of the Commedia in Florence, extending Dante’s reception to new audiences.', source: source('University of Toronto, Boccaccio bibliography', 'https://jacksonbibliography.library.utoronto.ca/author/details/boccaccio-giovanni/1420') }
  ],
  influenceNote: 'Boccaccio helped shape Italian prose and the European short-story tradition. The Decameron’s hundred tales combine comic invention, social range, and a carefully constructed frame, influencing writers from Chaucer onward.',
  signatureTerm: { term: 'Frame narrative', summary: 'A story structure in which an outer situation gives a reason for telling a set of inner stories.', text: 'The Decameron’s ten young storytellers create a social setting that links otherwise varied tales and gives readers a changing picture of life during plague.' }
};

authors['Niccolò Machiavelli'] = {
  born: 'Born 3 May 1469 in Florence · died 21 June 1527 in Florence.',
  lifeNote: 'Niccolò Machiavelli served the Florentine Republic as a diplomat and government official, observing courts and political crises across Italy and Europe. When the Medici returned to power in 1512, he lost his post, was imprisoned and tortured on suspicion of conspiracy, and withdrew to his country property. There he wrote The Prince and other political works. His direct, historically grounded analysis of power became influential well beyond Renaissance Florence, though his arguments are often flattened into a stereotype of cynical manipulation.',
  funFacts: [
    { kind: 'A diplomat with firsthand political experience', text: 'From 1498 to 1512 Machiavelli held government office in Florence and undertook diplomatic missions to leading European courts.', source: source('Internet Encyclopedia of Philosophy, Niccolò Machiavelli', 'https://iep.utm.edu/machiave/') },
    { kind: 'Imprisoned after the Medici return', text: 'After losing office in 1512, Machiavelli was imprisoned and tortured under suspicion of involvement in a conspiracy, then released and sent away from public life.', source: source('Project Gutenberg, The Prince, W. K. Marriott introduction', 'https://www.gutenberg.org/files/1232/1232-h/1232-h.htm') },
    { kind: 'A treatise printed after his death', text: 'Machiavelli wrote The Prince in the 1510s, but the work first appeared in print in 1532, five years after his death.', source: source('Internet Encyclopedia of Philosophy, Niccolò Machiavelli', 'https://iep.utm.edu/machiave/') }
  ],
  influenceNote: 'Machiavelli helped establish political analysis as a field attentive to institutions, historical circumstance, and the practical limits on rulers. The term “Machiavellian” often obscures the range of his writing and the republican commitments visible elsewhere in his work.',
  signatureTerm: { term: 'Political realism', summary: 'An approach that studies political power as it operates under actual conditions.', text: 'The Prince asks how rulers can act amid conflict and uncertainty, drawing on examples from history and Machiavelli’s diplomatic service.' }
};

authors['Alessandro Manzoni'] = {
  born: 'Born 7 March 1785 in Milan · died 22 May 1873 in Milan, Italy.',
  lifeNote: 'Alessandro Manzoni was an Italian novelist, poet, and essayist who became a defining figure in the development of modern Italian literature. His historical novel I promessi sposi follows two ordinary people through seventeenth-century Lombardy while examining power, faith, injustice, famine, and plague. Manzoni revised the novel over many years, studying Tuscan speech in Florence as he sought a language that could reach readers across the Italian peninsula. His work later became an important cultural model during the formation of a unified Italy.',
  funFacts: [
    { kind: 'A novel rewritten for a living language', text: 'Manzoni revised The Betrothed after its 1827 publication, using research into Tuscan writers and spoken forms to shape the definitive 1840–42 edition.', source: source('Casa Manzoni, Works: The Betrothed', 'https://www.casadelmanzoni.it/works?language=en') },
    { kind: 'A historical novel with civic reach', text: 'Set in seventeenth-century Lombardy, The Betrothed drew readers into questions about power and justice through the lives of Renzo and Lucia.', source: source('Penguin Random House, The Betrothed', 'https://www.penguinrandomhouse.com/books/261066/the-betrothed-by-alessandro-manzoni-translated-with-an-introduction-by-bruce-penman/9780140442748/') },
    { kind: 'A major figure in Italian literary culture', text: 'Manzoni’s language and literary stature made him an important reference point in nineteenth-century debates about a shared Italian literary language.', source: source('Senate of the Italian Republic, Alessandro Manzoni', 'https://www.senato.it/relazioni-con-i-cittadini/biblioteca/pubblicazioni-testi/minervaweb/alessandro-manzoni') }
  ],
  influenceNote: 'Manzoni helped shape the Italian historical novel and gave literary force to the question of a common national language. The Betrothed remains central to Italian literary culture for its mixture of social panorama, moral inquiry, and linguistic revision.',
  signatureTerm: { term: 'Historical novel', summary: 'A novel that places fictional lives within a carefully researched historical period.', text: 'The Betrothed follows Renzo and Lucia through documented social crises in seventeenth-century Lombardy, using invented protagonists to examine how power affects ordinary people.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 27: updated ${changed.length} books and 4 author profiles.`);
