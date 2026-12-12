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
  'Cassandra (Christa Wolf)': {
    description: 'In the final hours before Troy falls, the prophet Cassandra looks back on the choices that have brought her to the city’s gates. Wolf retells the myth from the woman whose warnings are dismissed, using her inward monologue to examine war, power, patriarchy, and the pressure to speak honestly inside a compromised society.',
    quote: null,
    note: 'Wolf’s 1983 novel retells the Trojan War from Cassandra’s point of view. The first English volume includes the novel and four accompanying essays about its making, drawing on Wolf’s travels in Greece and research into the myth. Because the catalog does not specify an edition, no translated quotation is supplied.',
    noteSource: source('Farrar, Straus and Giroux, Cassandra, translated by Jan Van Heurck', 'https://us.macmillan.com/books/9780374519049/cassandra/'),
    pending: 'Quotation pending: the catalog does not specify an English edition; the novel’s English wording is translated.'
  },
  'The Man Without Qualities (Robert Musil)': {
    description: 'In Vienna in 1913, mathematician and former soldier Ulrich is drawn into an official effort to plan a grand celebration for Emperor Franz Joseph’s approaching jubilee. As aristocrats, officials, and intellectuals debate the meaning of their age, Musil’s unfinished novel turns the committee into a sharp, comic lens on a society nearing the end of its imperial world.',
    quote: null,
    note: 'Musil worked on Der Mann ohne Eigenschaften from the 1920s until his death; the large novel remained unfinished, and later volumes appeared posthumously from his papers. The English title can refer to different translations; Pan Macmillan’s edition is translated by Sophie Wilkins, but the catalog does not identify that edition, so its quote remains pending.',
    noteSource: source('Pan Macmillan, The Man Without Qualities, translated by Sophie Wilkins', 'https://www.panmacmillan.com/authors/robert-musil/the-man-without-qualities/9781509818198'),
    pending: 'Quotation pending: the catalog does not specify which of the available English translations to quote.'
  },
  'Beware of Pity (Stefan Zweig)': {
    description: 'At a military post on the eve of the First World War, young cavalry officer Anton Hofmiller makes a social mistake that draws him into the household of a wealthy family. His sympathy for Edith, the daughter who lives with a disability, gradually entangles him in questions of pride, responsibility, and the difference between compassion and pity.',
    quote: null,
    note: 'Zweig’s 1939 novel was published in German as Ungeduld des Herzens, literally “Impatience of the Heart,” and is the only full-length novel he published during his lifetime. English editions use different renderings of the title and text; the catalog does not name one, so a quotation is not added.',
    noteSource: source('New York Review Books, Stefan Zweig', 'https://www.nyrb.com/blogs/nyrb-news/19315841-stefan-zweig'),
    pending: 'Quotation pending: no translation or edition is identified in the catalog.'
  },
  'The World of Yesterday (Stefan Zweig)': {
    description: 'Writing in exile, Stefan Zweig recalls the secure, cosmopolitan Vienna of his youth and follows its transformation through war, political upheaval, and the collapse of the world he had known. The memoir joins a personal life story to a witness’s account of European culture and the forces that shattered it.',
    quote: { text: 'So verschieden ist mein Heute von jedem meiner Gestern', attribution: 'Opening of “Die Welt von Gestern,” Chapter 2; original German', source: source('Projekt Gutenberg, Stefan Zweig, Die Welt von Gestern', 'https://projekt-gutenberg.org/authors/stefan-zweig/books/die-welt-von-gestern/chapter/2/') },
    note: 'Zweig wrote this memoir in exile as Europe was again at war. Die Welt von Gestern was published after his death in 1942; its account of prewar Vienna is a retrospective memoir and a shaped literary narrative, not a neutral chronicle of every social experience in the city.',
    noteSource: source('Stefan Zweig digital, University of Graz', 'https://gams.uni-graz.at/o%3Aszd.lebenskalender/sdef%3ATEI/get?locale=en')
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

authors['Christa Wolf'] = {
  born: 'Born 18 March 1929 in Landsberg an der Warthe · died 1 December 2011 in Berlin.',
  lifeNote: 'Christa Wolf was one of the most influential writers of the former German Democratic Republic. After studying German literature at Jena and Leipzig, she worked as an editor and literary critic before becoming known for fiction that scrutinized recent German history and the pressures of life in a socialist state. Divided Heaven, The Quest for Christa T., Cassandra, and Patterns of Childhood use intimate perspectives to examine political ideals, memory, and responsibility. Wolf’s public and literary relationship with the GDR was complicated, and her later disclosure of past contact with the Stasi prompted debate about surveillance, compromise, and intellectual independence.',
  funFacts: [
    { kind: 'A literary life inside East Germany', text: 'Wolf studied German literature at Jena and Leipzig and became one of the best-known writers working in the GDR; her novels often placed personal decisions against the country’s political divisions.', source: source('LeMO, Christa Wolf biography', 'https://www.hdg.de/lemo/biografie/christa-wolf/') },
    { kind: 'A myth retold through a woman’s voice', text: 'For Cassandra, Wolf combined literary work with travel and research in Greece; the English edition pairs the novel with four essays tracing its genesis.', source: source('Farrar, Straus and Giroux, Cassandra', 'https://us.macmillan.com/books/9780374519049/cassandra/') },
    { kind: 'A contested archive and public debate', text: 'After reunification, Wolf’s Stasi file and her earlier contacts with the security service became public subjects of debate. The records and Wolf’s own account should be read together rather than reduced to a simple label.', source: source('LeMO, Christa Wolf biography', 'https://www.hdg.de/lemo/biografie/christa-wolf/') }
  ],
  influenceNote: 'Wolf’s work made memory, political responsibility, and the moral strain of public life central to postwar German literature. Her practice of reworking myth and history through an intimate, self-questioning voice influenced readers and writers across the former East-West divide.',
  signatureTerm: { term: 'Retelling myth', summary: 'Recasting a familiar traditional story from a changed point of view.', text: 'Cassandra gives a canonical Trojan War story to the woman whose warnings are disbelieved, turning myth into a way to question authority and war.' }
};

authors['Robert Musil'] = {
  born: 'Born 6 November 1880 in Klagenfurt, Austria-Hungary · died 15 April 1942 in Geneva, Switzerland.',
  lifeNote: 'Robert Musil trained first in military schools and then as a mechanical engineer, before studying philosophy and experimental psychology in Berlin. His technical and intellectual interests informed fiction marked by analytical precision and philosophical doubt. The Confusions of Young Törless established his literary reputation, while The Man Without Qualities became his unfinished, expansive portrait of Austria-Hungary on the eve of the First World War. After the Nazi annexation of Austria, Musil and his wife fled to Switzerland, where he continued working under severe financial strain.',
  funFacts: [
    { kind: 'An engineer turned novelist', text: 'Musil completed engineering studies and passed the state engineering examination before turning to philosophy, experimental psychology, and literature.', source: source('Austrian National Library, Robert Musil', 'https://www.onb.ac.at/sammlungen/literaturarchiv/bestaende/personen/musil-robert-1880-1942') },
    { kind: 'An unfinished modernist project', text: 'Musil continued revising The Man Without Qualities until his death; the novel’s unfinished state is part of its publication history, not a resolved ending he planned.', source: source('Pan Macmillan, The Man Without Qualities', 'https://www.panmacmillan.com/authors/robert-musil/the-man-without-qualities/9781509818198') },
    { kind: 'Forced into Swiss exile', text: 'After the Nazi annexation of Austria, Musil and his wife left for Switzerland. In Geneva he returned to his novel while facing difficult financial circumstances.', source: source('Austrian National Library, Robert Musil', 'https://www.onb.ac.at/sammlungen/literaturarchiv/bestaende/personen/musil-robert-1880-1942') }
  ],
  influenceNote: 'Musil’s work tests the categories people use to explain character, morality, and society. The Man Without Qualities remains a landmark of modernist fiction for its open structure, essayistic thought, and unsparing account of a culture unable to understand its own crisis.',
  signatureTerm: { term: 'Essayistic novel', summary: 'A novel that makes room for argument and reflection alongside character and plot.', text: 'Musil repeatedly pauses the action to test ideas, using Ulrich’s story as a framework for inquiry into a society short of settled values.' }
};

authors['Stefan Zweig'] = {
  born: 'Born 28 November 1881 in Vienna · died 22 February 1942 in Petrópolis, Brazil.',
  lifeNote: 'Stefan Zweig was an Austrian writer whose novellas, biographies, essays, and portraits of historical figures made him one of the most widely read German-language authors of his era. Raised in a Jewish family in Vienna, he built a cosmopolitan literary life through travel and friendships across Europe. The rise of Nazism forced him from Austria and into exile; he eventually settled in Brazil. Beware of Pity examines the moral risks of compassion, while The World of Yesterday preserves his elegiac account of the European world lost to war and authoritarianism.',
  funFacts: [
    { kind: 'A celebrated European man of letters', text: 'Before exile, Zweig was widely known for short fiction, biographies, and literary essays; his work circulated internationally in translation.', source: source('Stefan Zweig digital, University of Graz', 'https://gams.uni-graz.at/o%3Aszd.lebenskalender/sdef%3ATEI/get?locale=en') },
    { kind: 'Pressure and exile in Salzburg', text: 'Zweig faced antisemitic attacks while living in Salzburg, and a police search of his villa in 1934 deepened his sense that he was no longer safe there.', source: source('City of Salzburg, Stefan Zweig', 'https://www.stadt-salzburg.at/archiv/juedische-geschichte-salzburgs/praegende-juedische-persoenlichkeiten/stefan-zweig') },
    { kind: 'Memoir written in exile', text: 'Zweig wrote The World of Yesterday while in exile during the Second World War; the memoir was published posthumously in 1942.', source: source('Projekt Gutenberg, Die Welt von Gestern', 'https://projekt-gutenberg.org/authors/stefan-zweig/books/die-welt-von-gestern/chapter/2/') }
  ],
  influenceNote: 'Zweig’s psychologically acute fiction and graceful biographies helped make German-language literature accessible to a broad international readership. His exile-era memoir remains a major literary witness to the loss of cosmopolitan Central European life under nationalism and war, though it is also one individual’s carefully shaped memory.',
  signatureTerm: { term: 'Psychological novella', summary: 'A compact story driven by a character’s inner conflict and changing self-understanding.', text: 'In Beware of Pity, a small act of social embarrassment grows into a sustained moral and psychological crisis.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 25: updated ${changed.length} books and 3 author profiles.`);
