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
  'Steppenwolf (Hermann Hesse)': {
    description: 'Harry Haller, a solitary scholar who calls himself the Steppenwolf, keeps an editor’s account of his life beside his own unsettling notes. As his alienation from respectable bourgeois society deepens, the novel’s shifting voices and a mysterious “Magic Theater” challenge his belief that a person can be divided into only two selves.',
    quote: { text: 'This book contains the records left us', attribution: 'Opening of the editor’s preface; translated from German by Basil Creighton', source: source('Project Gutenberg, Steppenwolf, translated by Basil Creighton', 'https://www.gutenberg.org/cache/epub/75756/pg75756-images.html') },
    note: 'Published in 1927, Steppenwolf moves between an outer editor’s account and Harry Haller’s own writing. Its “Magic Theater” and divided-self imagery make psychological crisis a formal problem as well as a subject; the novel is fiction, not a clinical case history.',
    noteSource: source('Swiss National Library, Hermann Hesse in the SLA', 'https://www.nb.admin.ch/en/hermann-hesse-in-the-sla')
  },
  'Siddhartha (Hermann Hesse)': {
    description: 'In ancient India, Siddhartha leaves the secure world of his Brahmin upbringing to test competing paths to understanding, alongside his friend Govinda. He meets ascetic seekers, the Buddha, and people living an ordinary worldly life; Hesse’s novel asks what can be learned from experience that no teacher can simply hand down.',
    quote: { text: 'In the shade of the house', attribution: 'Opening of “The Son of the Brahman”; English translation by Gunther Olesch, Anke Dreher, Amy Coulter, Stefan Langer, and Semyon Chaichenets', source: source('Project Gutenberg, Siddhartha, English translation', 'https://www.gutenberg.org/files/2500/2500-h/2500-h.htm') },
    note: 'Hesse published Siddhartha in 1922 after settling in Ticino. Although it draws on Indian religious and philosophical traditions, the title character is a fictional seeker, distinct from the historical Buddha, whom the novel calls Gotama.',
    noteSource: source('Swiss National Library, Hermann Hesse in the SLA', 'https://www.nb.admin.ch/en/hermann-hesse-in-the-sla')
  },
  'The Glass Bead Game (Hermann Hesse)': {
    description: 'In a distant future, the secluded intellectual province of Castalia devotes itself to scholarship and to the Glass Bead Game, an ambitious art of joining ideas from music, mathematics, and other fields. The novel follows Joseph Knecht’s education and growing unease with a life of learning protected from the wider world.',
    quote: null,
    note: 'Hesse completed this final major novel during the Second World War; it was published in Switzerland in 1943. Its full German title, Das Glasperlenspiel, is literally rendered as The Glass Bead Game; some English editions instead use the Latin subtitle Magister Ludi (“Master of the Game”). A quotation remains pending until it can be tied to the catalog’s particular translation and edition.',
    noteSource: source('Swiss National Library, Hermann Hesse in the SLA', 'https://www.nb.admin.ch/en/hermann-hesse-in-the-sla'),
    pending: 'Quotation pending: the catalog does not specify an edition, and the checked English text identifies a copyrighted translation.'
  },
  'The Tin Drum (Günter Grass)': {
    description: 'Oskar Matzerath tells his story from a hospital institution, beginning with his decision as a child to stop growing and the tin drum he uses to answer the adult world. Through his deliberately unreliable voice, grotesque comedy, and the city of Danzig, Grass turns a family story into a jagged reckoning with German history and memory.',
    quote: { text: 'Zugegeben: ich bin Insasse', attribution: 'Opening words, narrated by Oskar Matzerath; original German', source: source('Günter Grass-Haus, opening page of Die Blechtrommel', 'https://grass-haus.de/digital-story---guenter-grass') },
    note: 'First published in German in 1959, Die Blechtrommel opens the Danzig Trilogy, followed by Cat and Mouse and Dog Years. Its English-language reception began with Ralph Manheim’s translation, published as The Tin Drum in 1961; the opening quotation here stays in German rather than silently substituting a translator’s wording.',
    noteSource: source('The Booker Prizes, Günter Grass', 'https://thebookerprizes.com/the-booker-library/authors/gunter-grass')
  },
  'The Lost Honour of Katharina Blum (Heinrich Böll)': {
    description: 'After a chance encounter draws housekeeper Katharina Blum into a tabloid’s orbit, reporters turn fragments of her private life into a public story. Böll’s tightly framed account examines how sensational reporting, political suspicion, and violations of privacy can distort a person’s reputation and choices.',
    quote: null,
    note: 'The 1974 Erzählung (a novella or extended story) carries the subtitle “How Violence Develops and Where It Can Lead.” Published amid a public argument about tabloid journalism, it is a pointed work of fiction, not a documentary account of a single real woman. The quote field remains pending until an exact text can be verified against a named edition or translation.',
    noteSource: source('Kiepenheuer & Witsch, Die verlorene Ehre der Katharina Blum', 'https://www.kiwi-verlag.de/buch/heinrich-boell-die-verlorene-ehre-der-katharina-blum-9783462300567'),
    pending: 'Quotation pending: no named translation or edition is specified in the catalog.'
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

authors['Hermann Hesse'] = {
  born: 'Born 2 July 1877 in Calw, Württemberg · died 9 August 1962 in Montagnola, Switzerland.',
  lifeNote: 'Hermann Hesse grew up in a family shaped by Protestant mission work and Asian languages, but resisted the clerical path expected of him. After an apprenticeship in bookselling and an early career as a writer in Germany, he settled in Ticino, Switzerland, where he wrote several of his best-known novels. Siddhartha, Steppenwolf, and The Glass Bead Game turn questions of spiritual seeking, psychological fracture, and intellectual life into different fictional forms. Awarded the Nobel Prize in Literature in 1946, Hesse became especially influential among later generations of readers drawn to his inward, questioning protagonists.',
  funFacts: [
    { kind: 'A bookseller before a novelist', text: 'Before his literary career took off, Hesse trained and worked in bookselling, first in Tübingen and later in Basel.', source: source('Swiss National Library, Hermann Hesse in the SLA', 'https://www.nb.admin.ch/en/hermann-hesse-in-the-sla') },
    { kind: 'A Swiss home and a major novel', text: 'Hesse made Montagnola in Ticino his home; after moving there he wrote Siddhartha, followed by Steppenwolf and The Glass Bead Game.', source: source('Swiss National Library, Hermann Hesse in the SLA', 'https://www.nb.admin.ch/en/hermann-hesse-in-the-sla') },
    { kind: 'Nobel recognition', text: 'Hesse received the 1946 Nobel Prize in Literature for his literary achievement; The Glass Bead Game had been published in Switzerland three years earlier.', source: source('Swiss National Library, Hermann Hesse in the SLA', 'https://www.nb.admin.ch/en/hermann-hesse-in-the-sla') }
  ],
  influenceNote: 'Hesse made inward crisis and the search for meaning central to twentieth-century German-language fiction. His novels continue to circulate widely because they treat spiritual and psychological questions as unsettled journeys rather than simple lessons.',
  signatureTerm: { term: 'Bildungsroman', summary: 'A novel centered on a young person’s formation through experience.', text: 'Siddhartha reworks the coming-of-age form as a spiritual quest in which a protagonist’s path cannot be replaced by someone else’s teaching.' }
};

authors['Günter Grass'] = {
  born: 'Born 16 October 1927 in Danzig · died 13 April 2015 in Lübeck, Germany.',
  lifeNote: 'Günter Grass was a German novelist, poet, playwright, and visual artist whose work repeatedly returned to Danzig, the city of his childhood. Trained as a stonemason and sculptor, he became internationally known with The Tin Drum (1959), a grotesque, formally inventive novel about German history and memory. Grass received the Nobel Prize in Literature in 1999. In 2006 he disclosed that, as a teenager near the end of the Second World War, he had served in the Waffen-SS; the late disclosure prompted a renewed debate about his public authority and the long silence around this part of his biography.',
  funFacts: [
    { kind: 'Writer and visual artist', text: 'Grass trained as a stonemason and sculptor and continued to work as an illustrator and graphic artist alongside his literary career.', source: source('The Booker Prizes, Günter Grass', 'https://thebookerprizes.com/the-booker-library/authors/gunter-grass') },
    { kind: 'The Danzig Trilogy', text: 'The Tin Drum is the first book of Grass’s Danzig Trilogy, followed by Cat and Mouse and Dog Years; the three works return to the city and its history from different angles.', source: source('The Booker Prizes, Günter Grass', 'https://thebookerprizes.com/the-booker-library/authors/gunter-grass') },
    { kind: 'A late biographical disclosure', text: 'Grass disclosed his wartime Waffen-SS service in 2006. The fact is established; the delayed disclosure became a subject of public debate because he had long written and spoken about Germany’s responsibility for its past.', source: source('The Booker Prizes, Günter Grass', 'https://thebookerprizes.com/the-booker-library/authors/gunter-grass') }
  ],
  influenceNote: 'Grass’s postwar fiction uses grotesque humor, unreliable narrators, and historical layering to challenge comfortable national memory. The Tin Drum became one of the defining German novels of the postwar period, while Grass’s public interventions made literature and political responsibility inseparable parts of his reputation.',
  signatureTerm: { term: 'Unreliable narrator', summary: 'A narrator whose account readers have reason to question.', text: 'Oskar Matzerath’s startling self-presentation in The Tin Drum makes the reader test his story against the historical world around him.' }
};

authors['Heinrich Böll'] = {
  born: 'Born 21 December 1917 in Cologne · died 16 July 1985 in Langenbroich, West Germany.',
  lifeNote: 'Heinrich Böll was a central West German writer of the postwar decades. He was drafted into the German army during the Second World War and was wounded several times; after the war, short stories about ordinary people living with its consequences established his reputation. Böll’s fiction and essays questioned social conformity, state power, and the treatment of outsiders. The Lost Honour of Katharina Blum (1974) brought those concerns to the contemporary media landscape, while his 1972 Nobel Prize recognized a body of work marked by a wide historical perspective and compassion for the powerless.',
  funFacts: [
    { kind: 'A postwar voice first known for stories', text: 'After the Second World War, Böll first became known as a writer of short stories before building a larger body of novels, essays, and public commentary.', source: source('LeMO, Heinrich Böll biography', 'https://www.hdg.de/lemo/biografie/heinrich-boell.html') },
    { kind: 'A writer active in public life', text: 'Böll repeatedly commented on current events and supported the peace movement; he also served as president of PEN International from 1971.', source: source('Heinrich Böll Foundation, Life and work chronicle', 'https://www.boell.de/en/2017/02/07/life-and-work-heinrich-boll-chronicle') },
    { kind: 'Nobel recognition', text: 'Böll received the 1972 Nobel Prize in Literature. His citation emphasized the historical reach and humane depiction of people in his prose.', source: source('LeMO, Heinrich Böll biography', 'https://www.hdg.de/lemo/biografie/heinrich-boell.html') }
  ],
  influenceNote: 'Böll helped define postwar German literature through spare, compassionate accounts of people caught in war’s aftermath and in the pressures of public life. His work also established the writer as an independent critic of media, authority, and public rhetoric.',
  signatureTerm: { term: 'Postwar literature', summary: 'Writing shaped by the social, political, and personal consequences of the Second World War.', text: 'Böll’s stories and novels connect the damaged private lives of ordinary people to the institutions and public language of postwar Germany.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 23: updated ${changed.length} books and 3 author profiles.`);
