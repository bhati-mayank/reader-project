const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const catalogPath = path.join(root, 'db/catalog-phase-seven.json');
const notesPath = path.join(root, 'db/book-notes.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const notes = JSON.parse(fs.readFileSync(notesPath, 'utf8'));

const records = {
  '2666 (Roberto Bolaño)': {
    description: 'A circle of literary critics, a journalist, and others converge on Santa Teresa, a fictional Mexican border city where women have been murdered and the violence is barely acknowledged. Five linked sections move among literary obsession, power, and the difficulty of looking directly at atrocity.',
    source: ['Farrar, Straus and Giroux, 2666', 'https://us.macmillan.com/books/9781466804821/2666/'],
    fact: 'The novel is divided into five parts and its border-city setting draws on the real violence of Ciudad Juárez; Santa Teresa remains a fictional place, not a direct documentary account.',
    factSource: ['Farrar, Straus and Giroux, 2666', 'https://us.macmillan.com/books/9781466804821/2666/']
  },
  'The Savage Detectives (Roberto Bolaño)': {
    description: 'In 1970s Mexico City, young poets Arturo Belano and Ulises Lima set out to find a vanished writer. Their search becomes a sprawling, many-voiced account of literary ambition and exile, told through people whose lives cross theirs over decades and continents.',
    source: ['Farrar, Straus and Giroux, The Savage Detectives', 'https://us.macmillan.com/books/9781466804852/thesavagedetectives/'],
    fact: 'The book’s fragmented structure follows the poets through testimony from a wide circle of witnesses, making literary life itself part of the novel’s subject.',
    factSource: ['Farrar, Straus and Giroux, The Savage Detectives', 'https://us.macmillan.com/books/9781466804852/thesavagedetectives/'],
    quote: { text: "I've been cordially invited to join the visceral realists.", attribution: 'Juan García Madero, diary entry for November 2; translated from Spanish by Natasha Wimmer', source: { label: 'Farrar, Straus and Giroux, The Savage Detectives excerpt', url: 'https://us.macmillan.com/books/9781466804852/thesavagedetectives/' } }
  },
  'By Night in Chile (Roberto Bolaño)': {
    description: 'On his deathbed, a Chilean priest delivers a single feverish defense of his life to a silent listener. His recollections of literary salons, church circles, and political upheaval expose the gap between cultivated taste and moral responsibility.',
    source: ['The New Yorker, “Vagabonds”', 'https://www.newyorker.com/magazine/2007/03/26/vagabonds'],
    fact: 'Bolaño compresses the novel into a confession-like monologue, using its priest narrator to connect literary ambition with the Pinochet-era record.',
    factSource: ['The New Yorker, “Vagabonds”', 'https://www.newyorker.com/magazine/2007/03/26/vagabonds']
  },
  'The Obscene Bird of Night (José Donoso)': {
    description: 'Humberto Peñaloza recounts a world centered on a decaying mansion whose residents and patrons seem to remake one another through stories, rituals, and fear. Donoso lets voices, bodies, identities, and timelines blur, turning the Gothic house into a form for class power and unstable reality.',
    source: ['New Directions, The Obscene Bird of Night', 'https://www.ndbooks.com/book/the-obscene-bird-of-night/'],
    fact: 'New Directions’ 2024 Megan McDowell translation restores twenty pages omitted from the previous English translation, so English wording differs by edition.',
    factSource: ['New Directions, The Obscene Bird of Night', 'https://www.ndbooks.com/book/the-obscene-bird-of-night/']
  },
  'The Last Fog (María Luisa Bombal)': {
    description: 'A young woman in an emotionally barren marriage recounts an encounter that may belong to memory, dream, or lived experience. Fog, erotic longing, and an unsettled first-person voice keep the boundary between inward fantasy and external reality deliberately uncertain.',
    source: ['Memoria Chilena, Biblioteca Nacional de Chile, “La última niebla”', 'https://www.memoriachilena.gob.cl/602/w3-article-92552.html'],
    fact: 'Bombal later rewrote the novel in English as House of Mist; it is an authorial reworking rather than a word-for-word translation of La última niebla.',
    factSource: ['Memoria Chilena, Biblioteca Nacional de Chile, “La última niebla”', 'https://www.memoriachilena.gob.cl/602/w3-article-92552.html']
  },
  'The Shipyard (Juan Carlos Onetti)': {
    description: 'Larsen returns to the invented city of Santa María and takes charge of a bankrupt shipyard whose grand plans are visibly collapsing. The rusting workplace becomes a stage for his attempt to make a life from a project everyone half-knows is a fiction.',
    source: ['Ediciones Cátedra, El astillero', 'https://www.catedra.com/libro/letras-hispanicas/el-astillero-juan-carlos-onetti-9788437604336/'],
    fact: 'The novel belongs to Onetti’s Santa María cycle and follows Larsen, a recurring figure in that imagined city.',
    factSource: ['Ediciones Cátedra, El astillero', 'https://www.catedra.com/libro/letras-hispanicas/el-astillero-juan-carlos-onetti-9788437604336/']
  },
  'A Brief Life (Juan Carlos Onetti)': {
    description: 'While coping with a failing marriage and uncertain work, Brausen begins inventing another life; the imagined story expands until it has its own inhabitants and geography. The novel folds one act of creation inside another and gives birth to Santa María, the city Onetti revisits in later books.',
    source: ['Agencia Literaria Carmen Balcells, La vida breve', 'https://www.agenciabalcells.com/autores/obra/juan-carlos-onetti/la-vida-breve/'],
    fact: 'The literary agency describes the novel’s three interlocking levels of reality as the origin of Onetti’s Santa María world.',
    factSource: ['Agencia Literaria Carmen Balcells, La vida breve', 'https://www.agenciabalcells.com/autores/obra/juan-carlos-onetti/la-vida-breve/']
  },
  'The Truce (Mario Benedetti)': {
    description: 'In a diary that begins as he approaches retirement, widowed accountant Martín Santomé records the ordinary routines of work and family life. An unexpected new relationship interrupts his settled expectations and gives the novel its tender, provisional sense of reprieve.',
    source: ['Penguin Classics, The Truce, translated by Harry Morales', 'https://www.penguin.co.uk/books/273223/the-truce-by-benedetti-mario/9780141396859'],
    fact: 'Penguin’s English edition is translated by Harry Morales; quote wording should therefore be tied to that or another named edition.',
    factSource: ['Penguin Classics, The Truce, translated by Harry Morales', 'https://www.penguin.co.uk/books/273223/the-truce-by-benedetti-mario/9780141396859']
  },
  'The Flooded House (Felisberto Hernández)': {
    description: 'A drifting narrator rows around a small island of plants and enters the strange, flooded world of Señora Margarita. Memory, suspicion, and dreamlike observation take the place of a conventional mystery, as household objects and rooms seem to acquire lives of their own.',
    source: ['Instituto Cervantes, Centro Virtual Cervantes, “La casa inundada”', 'https://cvc.cervantes.es/literatura/escritores/fhernandez/obra/obra_01.htm'],
    fact: 'The story was selected for Ángel Rama’s Letras de Hoy collection in 1960 and later appeared in an Italian anthology; the Cervantes essay describes its narrator as deliberately dreamlike and uncertain.',
    factSource: ['Instituto Cervantes, Centro Virtual Cervantes, “La casa inundada”', 'https://cvc.cervantes.es/literatura/escritores/fhernandez/obra/obra_01.htm'],
    quote: { text: 'De esos días siempre recuerdo las vueltas en un bote', attribution: 'Opening paragraph of “La casa inundada”; original Spanish', source: { label: 'Instituto Cervantes, Centro Virtual Cervantes, “La casa inundada”', url: 'https://cvc.cervantes.es/literatura/escritores/fhernandez/obra/obra_01.htm' } }
  }
};

const changed = [];
for (const group of catalog.library || []) {
  for (const book of group.books || []) {
    const key = `${book.title} (${group.author?.name})`;
    const update = records[key];
    if (!update) continue;
    book.description = update.description;
    const record = notes[key] || (notes[key] = {});
    record.synopsis = update.description;
    record.notes = record.notes || [];
    record.notes = record.notes.filter(n => !['Description context and source', 'Quotation status'].includes(n.label));
    record.notes.unshift({ label: 'Description context and source', text: update.fact, source: { label: update.factSource[0], url: update.factSource[1] } });
    if (update.quote) record.quote = update.quote;
    else if (!record.quote?.source?.url) record.notes.push({ label: 'Quotation status', text: 'A sourced quotation is still pending: English wording depends on the edition and translator. Add one only after checking a named edition.' });
    changed.push(key);
  }
}

const expected = Object.keys(records).sort();
if (changed.length !== expected.length || expected.some(key => !changed.includes(key))) throw new Error(`Updated ${changed.length}/${expected.length}: ${changed.join('; ')}`);
fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
fs.writeFileSync(notesPath, `${JSON.stringify(notes, null, 2)}\n`);
console.log(`Updated ${changed.length} entries: ${changed.join('; ')}`);
