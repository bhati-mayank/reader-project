const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const catalogPath = path.join(root, 'db/catalog-phase-seven.json');
const notesPath = path.join(root, 'db/book-notes.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const notes = JSON.parse(fs.readFileSync(notesPath, 'utf8'));
const S = (label, url) => ({ label, url });
const data = {
  'I, the Supreme (Augusto Roa Bastos)': {
    description: 'Roa Bastos stages a fictional dialogue between Paraguay’s nineteenth-century ruler Dr. Francia and his secretary, then lets forged documents, marginal notes, and competing voices unsettle who controls the historical record. The result is a darkly comic meditation on dictatorship and the power of language.',
    source: S('Penguin Random House, I the Supreme', 'https://www.penguinrandomhouse.com/books/9446/i-the-supreme-by-augusto-roa-bastos/'),
    fact: 'The historical Francia is reimagined through a dialogue and an invented manuscript apparatus; the publisher notes that the opening decree is a forgery within the novel.',
    factSource: S('Penguin Random House, I the Supreme', 'https://www.penguinrandomhouse.com/books/9446/i-the-supreme-by-augusto-roa-bastos/')
  },
  'Son of Man (Augusto Roa Bastos)': {
    description: 'Nine linked stories and fragments follow Paraguayan lives across generations of upheaval, from the Francia dictatorship and the 1911 rebellion to the Chaco War. Recurring symbols connect otherwise separate voices, turning private endurance into a searching account of national history.',
    source: S('Los Angeles Times, review of Son of Man', 'https://www.latimes.com/archives/la-xpm-1989-01-15-bk-672-story.html'),
    fact: 'The English edition reviewed by the Los Angeles Times is Rachel Caffyn’s translation; the book’s nine-part structure should not be collapsed into a conventional single-protagonist plot.',
    factSource: S('Los Angeles Times, review of Son of Man', 'https://www.latimes.com/archives/la-xpm-1989-01-15-bk-672-story.html')
  },
  'Men of Maize (Miguel Ángel Asturias)': {
    description: 'Asturias fuses Indigenous Maya worldviews, myth, and shifting narrative voices in a novel about the clash between communities who regard maize as sacred and forces that treat land and crops as commodities. Its dreamlike form gives cultural memory and ecological loss equal weight.',
    source: S('Penguin Random House Higher Education, Men of Maize', 'https://penguinrandomhousehighereducation.com/book/?isbn=9780143138402'),
    fact: 'The English edition translated by Gerald Martin presents the novel as a warning about the loss of ancestral knowledge and environmental destruction under colonial and capitalist pressures.',
    factSource: S('Penguin Random House Higher Education, Men of Maize', 'https://penguinrandomhousehighereducation.com/book/?isbn=9780143138402')
  },
  'The President (Miguel Ángel Asturias)': {
    description: 'In an unnamed capital ruled by an unseen President, surveillance, rumor, and arbitrary violence shape the choices of citizens drawn into the regime’s orbit. Multiple viewpoints assemble the dictator indirectly, making fear itself the novel’s organizing atmosphere.',
    source: S('Penguin Random House Library Marketing, The President', 'https://penguinrandomhouselibrary.com/book/?isbn=9788420454436'),
    fact: 'Asturias drew on the final government of Manuel Estrada Cabrera, but the novel works through an unnamed ruler and city rather than functioning as a direct biography of the dictator.',
    factSource: S('Penguin Random House Library Marketing, The President', 'https://penguinrandomhouselibrary.com/book/?isbn=9788420454436')
  },
  'Complete Works and Other Stories (Augusto Monterroso)': {
    description: 'This English-language volume pairs two collections of Monterroso’s miniature fiction and essays, where fables, literary jokes, and surreal turns expose vanity in artistic and intellectual life. Its brevity is playful, but the humor often carries an unexpectedly humane edge.',
    source: S('University of Texas Press, Complete Works and Other Stories', 'https://utpress.utexas.edu/9780292751842/'),
    fact: 'The edition translated by Edith Grossman combines the 1959 collection Obras completas (y otros cuentos) with Perpetual Motion (1972); the contents therefore exceed the Spanish collection named in the first half of the English title.',
    factSource: S('University of Texas Press, Complete Works and Other Stories', 'https://utpress.utexas.edu/9780292751842/')
  },
  'País portátil (Adriano González León)': {
    description: 'Andrés Barazarte’s movement through 1960s Caracas carries him through three interwoven layers: the immediate city, his recent political past, and the family history rooted in Trujillo. The fragmented structure makes private memory and Venezuela’s cycles of violence feel inseparable.',
    source: S('Biblioteca Virtual Miguel de Cervantes, “Adriano González León: la historia se hace carne”', 'https://www.cervantesvirtual.com/obra-visor/adriano-gonzalez-leon-la-historia-se-hace-carne/html/63167af0-141a-42fe-b46d-f1da4690400f_2.html'),
    fact: 'The novel won Seix Barral’s Biblioteca Breve prize in 1968; a Cervantes Virtual study describes its three temporal and spatial planes and its movement between family history and contemporary Caracas.',
    factSource: S('Biblioteca Virtual Miguel de Cervantes, “Adriano González León: la historia se hace carne”', 'https://www.cervantesvirtual.com/obra-visor/adriano-gonzalez-leon-la-historia-se-hace-carne/html/63167af0-141a-42fe-b46d-f1da4690400f_2.html')
  },
  'Raza de bronce (Alcides Arguedas)': {
    description: 'Set around Lake Titicaca, this early Bolivian indigenista novel follows two Aymara young people whose hopes are constrained by the violence and exploitation of the hacienda system. Its landscape writing sits beside a stark account of colonial hierarchy; the title belongs to the period’s racialized vocabulary, not a neutral description of the people it depicts.',
    source: S('Universidad Mayor de San Francisco Xavier, study guide to Raza de bronce', 'https://admision.usfx.bo/documentos/guias/Lenguaje.pdf'),
    fact: 'The story’s opening landscape and first chapter are available in a University of Chile text edition; the novel is framed around Aymara life under white landowners in institutional Bolivian teaching materials.',
    factSource: S('Universidad de Chile, Raza de bronce text', 'https://web.uchile.cl/archivos/uchile/revistas/autor/arguedas/1-1.html'),
    quote: { text: 'El rojo dominaba en el paisaje.', attribution: 'Opening line, Book I, “El valle,” chapter I; original Spanish', source: S('Universidad de Chile, Raza de bronce text', 'https://web.uchile.cl/archivos/uchile/revistas/autor/arguedas/1-1.html') }
  },
  'Felipe Delgado (Jaime Sáenz)': {
    description: 'Across four parts, Felipe wanders through nighttime La Paz, pursuing a meaning that remains elusive as the city’s taverns, streets, and shadows become part of his inner life. Sáenz’s long novel turns the familiar capital into a setting for spiritual restlessness and estrangement.',
    source: S('Bolivian Ministry of Education library, Felipe Delgado', 'https://biblioteca.minedu.gob.bo/biblio/book/59171'),
    fact: 'The Bolivian Ministry of Education describes the 1979 novel as a four-part account of a man wandering La Paz at night over a period of years.',
    factSource: S('Bolivian Ministry of Education library, Felipe Delgado', 'https://biblioteca.minedu.gob.bo/biblio/book/59171')
  }
};

const changed = [];
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = data[key];
  if (!d) continue;
  book.description = d.description;
  const note = notes[key] || (notes[key] = {});
  note.synopsis = d.description;
  note.notes = note.notes || [];
  note.notes = note.notes.filter(n => !['Description context and source', 'Quotation status'].includes(n.label));
  note.notes.unshift({ label: 'Description context and source', text: d.fact, source: d.factSource });
  if (d.quote) note.quote = d.quote;
  else if (!note.quote?.source?.url) note.notes.push({ label: 'Quotation status', text: 'A sourced quotation is still pending: English wording depends on the edition and translator. Add one only after checking a named edition.' });
  changed.push(key);
}
if (changed.length !== Object.keys(data).length) throw new Error(`Updated ${changed.length}/${Object.keys(data).length}: ${changed.join('; ')}`);
fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
fs.writeFileSync(notesPath, `${JSON.stringify(notes, null, 2)}\n`);
console.log(`Updated ${changed.length}: ${changed.join('; ')}`);
