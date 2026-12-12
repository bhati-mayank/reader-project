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

setQuote('Père Goriot (Honoré de Balzac)', {
  text: 'Our heart is a treasury; if you pour out all its wealth at once, you are bankrupt.',
  attribution: 'Mme. de Langeais, speaking about love and affection; translated by Ellen Marriage',
  source: {
    label: 'Project Gutenberg, Father Goriot, trans. Ellen Marriage',
    url: 'https://www.gutenberg.org/files/1237/1237-h/1237-h.htm'
  }
});

setQuote('Lost Illusions (Honoré de Balzac)', {
  text: 'My dear, poetry does not grow in M. de Rubempre’s head like grass in our courtyards.',
  attribution: 'Mme. de Bargeton; translated by Ellen Marriage',
  source: {
    label: 'Project Gutenberg, Lost Illusions, trans. Ellen Marriage',
    url: 'https://www.gutenberg.org/cache/epub/13159/pg13159.html'
  }
});

setQuote('Cousin Bette (Honoré de Balzac)', {
  text: 'Among the Paris crowd, who are supposed to be so clever, there are some men who fancy themselves infinitely more attractive in uniform than in their ordinary clothes.',
  attribution: 'Narrator; translated by James Waring',
  source: {
    label: 'Project Gutenberg, Cousin Betty, trans. James Waring',
    url: 'https://www.gutenberg.org/cache/epub/12900/pg12900-images.html'
  }
});

fs.writeFileSync(file, JSON.stringify(db, null, 2) + '\n');
