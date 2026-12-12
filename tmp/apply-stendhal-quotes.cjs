const fs = require('node:fs');
const file = 'db/book-notes.json';
const db = JSON.parse(fs.readFileSync(file, 'utf8'));

function setQuote(key, quote) {
  const entry = db[key];
  if (!entry) throw new Error(`Missing entry: ${key}`);
  entry.quote = quote;
  delete entry.quotePending;
  entry.notes = (entry.notes || []).filter(n => n.label !== 'Quotation status');
  if (!entry.notes.length) delete entry.notes;
}

setQuote('The Red and the Black (Stendhal)', {
  text: 'The little town of Verrières can pass for one of the prettiest in Franche-Comté.',
  attribution: 'Narrator; translated by Horace B. Samuel',
  source: {
    label: 'Project Gutenberg, The Red and the Black, trans. Horace B. Samuel (1916), ch. 1',
    url: 'https://www.gutenberg.org/cache/epub/44747/pg44747-images.html'
  }
});

setQuote('The Charterhouse of Parma (Stendhal)', {
  text: 'Fabrizio’s soul could not resist this sublime beauty.',
  attribution: 'Narrator; translated by C. K. Scott Moncrieff',
  source: {
    label: 'Project Gutenberg, The Charterhouse of Parma, vol. 1, trans. C. K. Scott Moncrieff (1925)',
    url: 'https://www.gutenberg.org/files/66374/66374-h/66374-h.htm'
  }
});

fs.writeFileSync(file, JSON.stringify(db, null, 2) + '\n');
