const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const catalogPath = path.join(root, 'db/catalog-phase-seven.json');
const notesPath = path.join(root, 'db/book-notes.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const notes = JSON.parse(fs.readFileSync(notesPath, 'utf8'));

const updates = {
  'Trilce (César Vallejo)': {
    description: 'In this 1922 collection, Vallejo bends Spanish grammar, spelling, and punctuation into poems about time, memory, family, and vulnerability. The reader’s disorientation is part of the subject: the language itself strains against inherited ways of making sense.',
    synopsis: 'In this 1922 collection, Vallejo bends Spanish grammar, spelling, and punctuation into poems about time, memory, family, and vulnerability. The reader’s disorientation is part of the subject: the language itself strains against inherited ways of making sense.',
    source: { label: 'Harvard Observatory of the Spanish Language and Hispanic Cultures, “The Avant-gardes of 1922”', url: 'https://cervantesobservatorio.fas.harvard.edu/sites/default/files/81_en_mazzotti_nov.28.pdf' },
    note: 'The title is an invented word whose meaning was never fixed by the poet; it suits a collection that makes language feel newly unstable.',
    noteSource: { label: 'Poetry Foundation, César Vallejo biography and literary overview', url: 'https://www.poetryfoundation.org/poets/cesar-vallejo' }
  },
  'The Black Heralds (César Vallejo)': {
    description: 'Vallejo’s first collection moves among family affection, religious doubt, loneliness, and the shocks of ordinary suffering. Its title poem gives those inexplicable blows a memorable image, while the poems keep asking what faith and language can do in their aftermath.',
    synopsis: 'Vallejo’s first collection moves among family affection, religious doubt, loneliness, and the shocks of ordinary suffering. Its title poem gives those inexplicable blows a memorable image, while the poems keep asking what faith and language can do in their aftermath.',
    source: { label: 'César Vallejo, “Los heraldos negros,” Ciudad Seva', url: 'https://ciudadseva.com/texto/los-heraldos-negros/' },
    note: 'The title comes from the opening poem, whose “heralds” figure the severe blows of life as messengers without a clear explanation.',
    noteSource: { label: 'César Vallejo, “Los heraldos negros,” Ciudad Seva', url: 'https://ciudadseva.com/texto/los-heraldos-negros/' }
  },
  'The Word of the Mute (Julio Ramón Ribeyro)': {
    description: 'This evolving collection gathers stories of people pushed to the edge of Peruvian social life: tenants, workers, children, and other figures whose private hopes rarely command public attention. Ribeyro’s restrained realism makes small reversals and humiliations carry lasting weight; contents vary across editions.',
    synopsis: 'This evolving collection gathers stories of people pushed to the edge of Peruvian social life: tenants, workers, children, and other figures whose private hopes rarely command public attention. Ribeyro’s restrained realism makes small reversals and humiliations carry lasting weight; contents vary across editions.',
    source: { label: 'Seix Barral / Planeta, press dossier for La palabra del mudo', url: 'https://proapi.planetadelibros.com.mx/descargas/sala-prensa-libro/sinopsis-y-biografia/142842/la-palabra-del-mudo.pdf?_locale=mx' },
    note: 'The Spanish title frames the stories as giving voice to people who are socially unheard. The collected contents have changed between editions, so a particular story list should be checked against the reader’s edition.',
    noteSource: { label: 'Seix Barral / Planeta, press dossier for La palabra del mudo', url: 'https://proapi.planetadelibros.com.mx/descargas/sala-prensa-libro/sinopsis-y-biografia/142842/la-palabra-del-mudo.pdf?_locale=mx' }
  },
  'Twenty Love Poems and a Song of Despair (Pablo Neruda)': {
    description: 'Across twenty poems and a concluding song, a youthful speaker moves through erotic desire, distance, memory, and loss. Natural images—night, wind, water, and landscape—are not scenery so much as the scale on which intimacy and heartbreak are felt.',
    synopsis: 'Across twenty poems and a concluding song, a youthful speaker moves through erotic desire, distance, memory, and loss. Natural images—night, wind, water, and landscape—are not scenery so much as the scale on which intimacy and heartbreak are felt.',
    source: { label: 'Nobel Prize, Pablo Neruda facts and bibliography', url: 'https://www.nobelprize.org/prizes/literature/1971/neruda/facts/' }
  },
  'Canto General (Pablo Neruda)': {
    description: 'Neruda’s fifteen-part poetic history ranges across the American continent, from Indigenous landscapes and conquest to labor, political struggle, and exile. Its famous Machu Picchu sequence turns toward the unnamed builders of the stone city and asks whose lives monumental history leaves out.',
    synopsis: 'Neruda’s fifteen-part poetic history ranges across the American continent, from Indigenous landscapes and conquest to labor, political struggle, and exile. Its famous Machu Picchu sequence turns toward the unnamed builders of the stone city and asks whose lives monumental history leaves out.',
    source: { label: 'University of California Press, Canto General', url: 'https://www.ucpress.edu/books/canto-general/paper' },
    note: 'Neruda wrote much of the work while in hiding after the Chilean government moved against him; the book appeared in Mexico in 1950, while a clandestine edition circulated in Chile.',
    noteSource: { label: 'Pablo Neruda, Canto General guide and poem index', url: 'https://pabloneruda.com/en/books/canto-general/' },
    quote: {
      text: 'Sube a nacer conmigo, hermano.',
      attribution: '“Alturas de Macchu Picchu,” XII; original Spanish',
      source: { label: 'Pablo Neruda, Canto General guide, “The Heights of Macchu Picchu”', url: 'https://pabloneruda.com/en/books/canto-general/' }
    }
  },
  'Desolation (Gabriela Mistral)': {
    description: 'Mistral’s debut collection joins poetry and poetic prose in an emotionally wide-ranging book about desire, grief, motherhood, childhood, nature, and spiritual searching. Its intensity comes from a voice that can sound at once intimate, prayerful, and unsparing.',
    synopsis: 'Mistral’s debut collection joins poetry and poetic prose in an emotionally wide-ranging book about desire, grief, motherhood, childhood, nature, and spiritual searching. Its intensity comes from a voice that can sound at once intimate, prayerful, and unsparing.',
    source: { label: 'Columbia University Press, Desolación: Centennial Edition', url: 'https://cup.columbia.edu/book/desolacion/9798987926437/' },
    note: 'Desolación was first published in New York in 1922 through Columbia’s Hispanic Institute; later English editions are translation-specific, so quotations should name their translator.',
    noteSource: { label: 'Columbia University Press, Desolación: Centennial Edition', url: 'https://cup.columbia.edu/book/desolacion/9798987926437/' }
  },
  'Tala (Gabriela Mistral)': {
    description: 'Mistral’s 1938 collection is deliberately varied: thirteen sections move among grief, spiritual reflection, song, and sharply imagined voices. Its “América” poems engage Indigenous American presence and landscape, while the book’s many forms resist a single, settled portrait of the poet.',
    synopsis: 'Mistral’s 1938 collection is deliberately varied: thirteen sections move among grief, spiritual reflection, song, and sharply imagined voices. Its “América” poems engage Indigenous American presence and landscape, while the book’s many forms resist a single, settled portrait of the poet.',
    source: { label: 'Memoria Chilena, Biblioteca Nacional de Chile, “Tala (1938)”', url: 'https://www.memoriachilena.gob.cl/602/w3-article-94085.html' },
    note: 'Mistral directed proceeds from the book toward children affected by the Spanish Civil War. The Chilean National Library documents this purpose alongside the book’s thirteen-section structure.',
    noteSource: { label: 'Memoria Chilena, Biblioteca Nacional de Chile, “Tala (1938)”', url: 'https://www.memoriachilena.gob.cl/602/w3-article-94085.html' }
  }
};

const changed = [];
for (const group of catalog.library || []) {
  for (const book of group.books || []) {
    const key = `${book.title} (${group.author?.name})`;
    const update = updates[key];
    if (!update) continue;
    book.description = update.description;
    const record = notes[key] || (notes[key] = {});
    record.synopsis = update.synopsis;
    if (update.source) {
      const old = record.notes || [];
      record.notes = old.filter(n => n.label !== 'Editorial context/source note');
      record.notes.unshift({ label: 'Editorial context/source note', text: update.note || 'Description is based on the cited publisher or institutional book record.', source: update.noteSource || update.source });
    }
    if (update.note && update.noteSource && !['Trilce (César Vallejo)','The Black Heralds (César Vallejo)','The Word of the Mute (Julio Ramón Ribeyro)','Canto General (Pablo Neruda)','Desolation (Gabriela Mistral)','Tala (Gabriela Mistral)'].includes(key)) {
      record.notes = record.notes || [];
      record.notes.unshift({ label: 'A detail behind the work', text: update.note, source: update.noteSource });
    }
    if (update.quote) record.quote = update.quote;
    changed.push(key);
  }
}

const expected = Object.keys(updates).sort();
if (changed.length !== expected.length || expected.some(key => !changed.includes(key))) {
  throw new Error(`Expected ${expected.length} records, updated ${changed.length}: ${changed.join(', ')}`);
}
fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
fs.writeFileSync(notesPath, `${JSON.stringify(notes, null, 2)}\n`);
console.log(`Updated ${changed.length} entries: ${changed.join('; ')}`);
