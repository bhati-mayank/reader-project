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
  "Foucault's Pendulum (Umberto Eco)": {
    description: 'Three Milanese publishing editors grow tired of manuscripts about secret societies and invent a conspiracy of their own, connecting scattered historical details into “the Plan.” What begins as a private game becomes harder to control, as the novel explores how pattern-making can turn speculation into conviction and danger.',
    note: 'Eco’s 1988 novel follows three editors who build an elaborate fictional conspiracy from fragments drawn from occult manuscripts and historical references. Its puzzle-like form reflects on interpretation, secret histories, and the human urge to find meaningful patterns. The English translation by William Weaver appeared in 1989.',
    noteSource: source('Penguin, Foucault’s Pendulum', 'https://www.penguin.co.uk/books/355539/foucaults-pendulum-by-umberto-eco/9781448181988'),
    pending: 'Quotation pending: the catalog does not specify the English edition; translations differ.'
  },
  'If This Is a Man (Primo Levi)': {
    description: 'In this memoir, chemist and writer Primo Levi reconstructs the eleven months he endured as a Jewish prisoner in Auschwitz, following his deportation from occupied Italy in 1944 through the camp’s final days. With exact, restrained prose, he records daily survival and examines the pressures the camp placed on human dignity, memory, and moral judgment.',
    note: 'Levi wrote this account after surviving eleven months of imprisonment in Auschwitz. First published in Turin by De Silva in 1947, it was later reissued by Einaudi in a revised edition in 1958. The Italian title, Se questo è un uomo, is also published in the United States as Survival in Auschwitz; this catalog’s title follows the UK English title.',
    noteSource: source('International Primo Levi Studies Center, If This Is a Man, 1947 edition', 'https://www.primolevi.it/en/se-questo-uomo-edizione-1947'),
    pending: 'Quotation pending: the catalog does not specify which English translation or edition it uses.'
  },
  'The Periodic Table (Primo Levi)': {
    description: 'In twenty-one linked pieces named for chemical elements, Primo Levi moves between family history, the craft of chemistry, work under Fascism, and the experiences that shaped his life as a writer. Each element becomes a point of entry into a human story, making the collection at once memoir, literary portrait, and reflection on how matter can illuminate character and history.',
    note: 'Published in Italian in 1975, Il sistema periodico consists of twenty-one pieces, each titled after a chemical element. The International Primo Levi Studies Center describes the elements as more than subjects: at times they act as catalysts for the moral and narrative force of a chapter. Because contents and translations may vary by edition, the catalog entry should follow its stated edition if one is added.',
    noteSource: source('International Primo Levi Studies Center, Il sistema periodico', 'https://www.primolevi.it/en/sistema-periodico'),
    pending: 'Quotation pending: the catalog does not specify the English edition or translator.'
  },
  'The Name of the Rose (Umberto Eco)': {
    description: 'A Franciscan friar investigates a series of deaths in a medieval monastery whose library guards forbidden knowledge.',
    note: 'Eco combines a medieval murder investigation with close attention to monastic learning, manuscript culture, and the interpretation of signs. The novel’s detective structure grows from the investigative journey of the Franciscan William of Baskerville and his young companion Adso.',
    noteSource: source('University of Bologna, Umberto Eco', 'https://www.unibo.it/en/university/who-we-are/our-history/famous-people-and-students/umberto-eco-1'),
    pending: 'Quotation pending: the catalog does not specify which English translation or edition it uses.'
  }
};
let changed = 0;
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = records[key];
  if (!d) continue;
  book.description = d.description;
  const note = books[key] || (books[key] = {});
  note.synopsis = d.description;
  note.quote = null;
  note.notes = (note.notes || []).filter(n => !['Description context and source', 'Quotation status'].includes(n.label));
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  note.notes.push({ label: 'Quotation status', text: d.pending });
  changed++;
}
if (changed !== Object.keys(records).length) throw new Error(`Updated ${changed}/${Object.keys(records).length}`);
authors['Umberto Eco'] = {
  born: 'Born 5 January 1932 in Alessandria, Italy · died 19 February 2016 in Milan.',
  lifeNote: 'Umberto Eco was an Italian novelist, semiotician, medievalist, and professor. After studying philosophy at the University of Turin, he worked in cultural broadcasting and publishing before becoming a leading scholar of signs, media, and interpretation. From 1975 he taught semiotics at the University of Bologna. His novels brought that wide intellectual range to popular forms such as the historical mystery and conspiracy thriller, while remaining alert to how readers make meaning from texts.',
  funFacts: [
    { kind: 'A medievalist by training', text: 'Eco’s 1954 degree at the University of Turin was based on a thesis on the aesthetics of Thomas Aquinas; he later revised it into his first book.', source: source('University of Bologna, Umberto Eco', 'https://www.unibo.it/en/university/who-we-are/our-history/famous-people-and-students/umberto-eco-1') },
    { kind: 'A scholar of signs', text: 'Eco became a professor of semiotics at the University of Bologna in 1975, studying how signs and systems of communication shape interpretation.', source: source('Collège de France, Biography and publications', 'https://www.college-de-france.fr/en/chair/umberto-eco-european-chair-1989-2008-annual-chair/biography') },
    { kind: 'Academic and novelist', text: 'Eco combined university teaching and cultural criticism with fiction; The Name of the Rose and Foucault’s Pendulum bring questions about signs and interpretation into intricate popular narratives.', source: source('Collège de France, Biography and publications', 'https://www.college-de-france.fr/en/chair/umberto-eco-european-chair-1989-2008-annual-chair/biography') }
  ],
  influenceNote: 'Eco helped establish semiotics and communication studies as influential fields while also reaching a broad international readership as a novelist. His fiction and essays examine interpretation, popular culture, history, and the limits of the stories people tell about the world.',
  signatureTerm: { term: 'Semiotics', summary: 'The study of signs and how they create meaning.', text: 'Eco’s scholarship asks how signs work in language, images, media, and literature; his fiction often makes that interpretive process part of the reader’s experience.' }
};
authors['Primo Levi'] = {
  born: 'Born 31 July 1919 in Turin · died 11 April 1987 in Turin.',
  lifeNote: 'Primo Levi was an Italian Jewish chemist, writer, and Holocaust survivor. He graduated in chemistry from the University of Turin in 1941, joined the Resistance, and was arrested in 1943 and deported to Auschwitz in 1944. After returning to Turin, he worked for decades as an industrial chemist while writing memoir, fiction, and essays. His lucid testimony and reflections on memory, responsibility, and human behavior have become central to Holocaust literature.',
  funFacts: [
    { kind: 'Chemistry as a lifelong practice', text: 'Levi studied chemistry at the University of Turin and graduated in 1941; after the war and deportation, he returned to work in industry while continuing to write.', source: source('International Primo Levi Studies Center, Primo Levi as Chemist and Writer', 'https://www.primolevi.it/en/primo-levi-chemist-and-writer') },
    { kind: 'A book initially rejected', text: 'Einaudi declined the manuscript of If This Is a Man before the Turin publisher De Silva issued its first edition in 1947; Einaudi published a revised edition in 1958.', source: source('International Primo Levi Studies Center, If This Is a Man – The First-born Book', 'https://www.primolevi.it/en/se-questo-uomo-libro-primogenito') },
    { kind: 'Elements as literary structure', text: 'The Periodic Table is made up of twenty-one pieces named for chemical elements, which Levi uses as catalysts for stories about matter, work, family, and memory.', source: source('International Primo Levi Studies Center, Il sistema periodico', 'https://www.primolevi.it/en/sistema-periodico') }
  ],
  influenceNote: 'Levi’s writing joins eyewitness testimony to rigorous literary craft and scientific curiosity. If This Is a Man remains a major work of Holocaust literature, while The Periodic Table shows how his training in chemistry could become a precise and humane way of thinking about memory, work, and identity.',
  signatureTerm: { term: 'Witness literature', summary: 'Writing grounded in a firsthand account of historical violence.', text: 'Levi’s testimony records the conditions of Auschwitz while also examining the moral and psychological pressures those conditions imposed.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${changed} books and 2 author profiles.`);
