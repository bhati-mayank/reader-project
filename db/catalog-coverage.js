const bookNotes = require("./book-notes.json");
const authorNotes = require("./author-notes.json");

const phases = ["one", "two", "three", "four", "five", "six", "seven", "eight"];
const books = [];
const authors = new Set();

for (const phase of phases) {
  const catalog = require(`./catalog-phase-${phase}.json`);
  for (const group of catalog.library || []) {
    if (group.author?.name) authors.add(group.author.name);
    for (const book of group.books || []) {
      books.push({ title: book.title, author: group.author?.name, description: book.description || "" });
    }
  }
}

function notesFor(book) {
  return bookNotes[`${book.title} (${book.author})`] || bookNotes[book.title] || null;
}

const genericDescription = /^A (?:widely read work|defining play|landmark poetry collection|major work|classic work) by/i;
const sourcedQuote = (book) => {
  const quote = notesFor(book)?.quote;
  return Boolean(quote?.text && quote?.source?.url);
};

const report = {
  catalogEntries: books.length,
  distinctBookTitles: new Set(books.map((book) => book.title)).size,
  catalogAuthors: authors.size,
  specificDescriptions: books.filter((book) => !genericDescription.test(book.description)).length,
  genericDescriptions: books.filter((book) => genericDescription.test(book.description)).length,
  synopsisRecords: books.filter((book) => notesFor(book)?.synopsis).length,
  sourcedQuotes: books.filter(sourcedQuote).length,
  missingSourcedQuotes: books.filter((book) => !sourcedQuote(book)).length,
  supplementalAuthorProfiles: [...authors].filter((name) => authorNotes[name]).length,
  missingSupplementalProfiles: [...authors].filter((name) => !authorNotes[name]).length,
};

console.log(JSON.stringify(report, null, 2));
