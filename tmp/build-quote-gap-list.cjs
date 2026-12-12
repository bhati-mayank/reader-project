const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const phases = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const bookNotes = require(path.join(root, 'db/book-notes.json'));
const db = require(path.join(root, 'db/index.js'));
const books = [];

function notesFor(book) {
  return bookNotes[`${book.title} (${book.author})`] || bookNotes[book.title] || null;
}

const phasePairs = new Set();
for (const phase of phases) {
  const catalog = require(path.join(root, `db/catalog-phase-${phase}.json`));
  for (const group of catalog.library || []) {
    for (const book of group.books || []) phasePairs.add(`${book.title}\u0000${group.author?.name || ''}`);
  }
}

for (const book of db.prepare(`
  SELECT b.title, a.name AS author
  FROM books b
  LEFT JOIN authors a ON a.id = b.author_id
  ORDER BY a.name, b.title
`).all()) {
  const entry = { title: book.title, author: book.author || 'Author not listed' };
  const quote = notesFor(entry)?.quote;
  if (!(quote?.text && quote?.source?.url)) books.push(entry);
}

const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
books.sort((a, b) => collator.compare(a.author, b.author) || collator.compare(a.title, b.title));
const unique = [...new Map(books.map(book => [`${book.title}\u0000${book.author}`, book])).values()];
const output = {
  runtimeCatalogEntries: db.prepare('SELECT COUNT(*) AS count FROM books').get().count,
  phaseCatalogEntries: phasePairs.size,
  missingCatalogEntries: books.length,
  uniqueTitleAuthorPairs: unique.length,
  duplicatesByCatalogEntry: books.length - unique.length,
  entries: unique
};
fs.writeFileSync(path.join(root, 'tmp/quote-gaps.json'), JSON.stringify(output, null, 2) + '\n');
console.log(JSON.stringify({
  runtimeCatalogEntries: output.runtimeCatalogEntries,
  phaseCatalogEntries: output.phaseCatalogEntries,
  missingCatalogEntries: output.missingCatalogEntries,
  uniqueTitleAuthorPairs: output.uniqueTitleAuthorPairs,
  duplicatesByCatalogEntry: output.duplicatesByCatalogEntry,
  sample: unique.slice(0, 5)
}, null, 2));
