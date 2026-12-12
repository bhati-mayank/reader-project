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

setQuote('The Misanthrope (Molière)', {
  text: 'Je veux qu’on soit sincère, et qu’en homme d’honneur / On ne lâche aucun mot qui ne parte du cœur.',
  attribution: 'Alceste, Act I, scene 1; original French',
  source: {
    label: 'Project Gutenberg, Œuvres de Molière, tome III, Le Misanthrope',
    url: 'https://www.gutenberg.org/cache/epub/50173/pg50173-images.html'
  }
});

setQuote('Candide (Voltaire)', {
  text: 'Cela est bien dit, répondit Candide, mais il faut cultiver notre jardin.',
  attribution: 'Candide, chapter 30; original French',
  source: {
    label: 'Project Gutenberg, Candide, ou l’optimisme, chapter 30',
    url: 'https://www.gutenberg.org/cache/epub/4650/pg4650-images.html'
  }
});

setQuote('Zadig (Voltaire)', {
  text: 'Self-love is like a Bladder full blown, which when once prick’d, discharges a kind of petty Tempest.',
  attribution: 'Narrator, reporting Zadig’s lesson from Zoroaster; translator not credited in the 1749 edition',
  source: {
    label: 'Project Gutenberg, Zadig; or the Book of Fate (1749), chapter 1',
    url: 'https://www.gutenberg.org/files/18972/18972-h/18972-h.htm'
  }
});

fs.writeFileSync(file, JSON.stringify(db, null, 2) + '\n');
