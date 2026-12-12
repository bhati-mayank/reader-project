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

setQuote('Germinal (Émile Zola)', {
  text: 'Dans la plaine rase, sous la nuit sans étoiles, d\'une obscurité et d\'une épaisseur d\'encre.',
  attribution: 'Narrator, Part I, chapter I; original French',
  source: {
    label: 'Project Gutenberg, Germinal, Part I, chapter I (French original)',
    url: 'https://www.gutenberg.org/cache/epub/5711/pg5711-images.html'
  }
});

setQuote('Nana (Émile Zola)', {
  text: 'Nana est une invention de Bordenave.',
  attribution: 'Fauchery, chapter I; original French',
  source: {
    label: 'Project Gutenberg, Nana, chapter I (French original)',
    url: 'https://www.gutenberg.org/cache/epub/5250/pg5250-images.html'
  }
});

setQuote('Thérèse Raquin (Émile Zola)', {
  text: 'Ce passage a trente pas de long et deux de large, au plus; il est pavé de dalles jaunâtres, usées, descellées, suant toujours une humidité acre.',
  attribution: 'Narrator, chapter I; original French',
  source: {
    label: 'Project Gutenberg, Thérèse Raquin, chapter I (French original)',
    url: 'https://www.gutenberg.org/cache/epub/7461/pg7461-images.html'
  }
});

fs.writeFileSync(file, JSON.stringify(db, null, 2) + '\n');
