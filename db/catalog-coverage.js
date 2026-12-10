const bookNotes = require("./book-notes.json");
const authorNotes = require("./author-notes.json");
const db = require("./index.js");

const phases = ["one", "two", "three", "four", "five", "six", "seven", "eight"];
const phaseBooks = [];
const phaseAuthors = new Set();

for (const phase of phases) {
  const catalog = require(`./catalog-phase-${phase}.json`);
  for (const group of catalog.library || []) {
    if (group.author?.name) phaseAuthors.add(group.author.name);
    for (const book of group.books || []) {
      phaseBooks.push({ title: book.title, author: group.author?.name, description: book.description || "" });
    }
  }
}

const books = db.prepare(`
  SELECT b.title, b.description, a.name AS author
  FROM books b
  LEFT JOIN authors a ON a.id = b.author_id
  ORDER BY a.name, b.title
`).all();
const authors = new Set(books.map((book) => book.author).filter(Boolean));

function notesFor(book) {
  return bookNotes[`${book.title} (${book.author})`] || bookNotes[book.title] || null;
}

const genericDescription = /^(?:a widely read work by\b|a defining play by\b|a landmark poetry collection by\b|a major work by\b|a classic work by\b)/i;
const sourcedQuote = (book) => {
  const quote = notesFor(book)?.quote;
  return Boolean(quote?.text && quote?.source?.url);
};

const report = {
  catalogEntries: books.length,
  phaseCatalogEntries: phaseBooks.length,
  distinctBookTitles: new Set(books.map((book) => book.title)).size,
  catalogAuthors: authors.size,
  phaseSpecificDescriptions: phaseBooks.filter((book) => !genericDescription.test(book.description)).length,
  phaseGenericDescriptions: phaseBooks.filter((book) => genericDescription.test(book.description)).length,
  phaseAuthors: phaseAuthors.size,
  phaseAuthorsWithProfiles: [...phaseAuthors].filter((name) => authorNotes[name]).length,
  synopsisRecords: books.filter((book) => notesFor(book)?.synopsis).length,
  sourcedQuotes: books.filter(sourcedQuote).length,
  missingSourcedQuotes: books.filter((book) => !sourcedQuote(book)).length,
  supplementalAuthorProfiles: [...authors].filter((name) => authorNotes[name]).length,
  missingSupplementalProfiles: [...authors].filter((name) => !authorNotes[name]).length,
};

console.log(JSON.stringify(report, null, 2));
