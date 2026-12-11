const bookEditorial = require("./book-editorial.js");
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
  SELECT b.title, b.description, a.name AS author, r.name AS region
  FROM books b
  LEFT JOIN authors a ON a.id = b.author_id
  LEFT JOIN countries c ON c.id = a.country_id
  LEFT JOIN regions r ON r.id = c.region_id
  ORDER BY a.name, b.title
`).all();
const authors = new Set(books.map((book) => book.author).filter(Boolean));

function notesFor(book) {
  return bookEditorial(book.title, book.author);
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

const region = process.argv.slice(2).join(" ").trim();
if (!region) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const regionBooks = books.filter((book) => book.region?.toLowerCase() === region.toLowerCase());
  if (!regionBooks.length) {
    console.error(`No books found for "${region}". Seed the catalog and check the region name.`);
    process.exitCode = 1;
  } else {
    const authorGroups = Object.groupBy(regionBooks, (book) => book.author);
    const profiles = Object.entries(authorGroups).map(([name, titles]) => ({
      name,
      hasDossier: Boolean(authorNotes[name]?.dossier),
      books: titles.map((book) => {
        const editorial = notesFor(book);
        return {
          title: book.title,
          hasDescription: [editorial?.synopsis, book.description]
            .some((text) => Boolean(text?.trim()) && !genericDescription.test(text.trim())),
          hasDossier: Boolean(editorial?.dossier),
          hasNotes: Boolean(editorial?.notes?.length),
          hasReadingNote: Boolean(editorial?.dossier?.readingNote),
          hasCover: Boolean(editorial?.cover?.url && editorial?.cover?.source?.url),
          hasSourcedQuote: sourcedQuote(book),
        };
      }),
    }));
    console.log(JSON.stringify({
      region: regionBooks[0].region,
      bookCount: regionBooks.length,
      authorCount: profiles.length,
      authorsWithDossiers: profiles.filter((author) => author.hasDossier).length,
      booksWithDossiers: profiles.flatMap((author) => author.books).filter((book) => book.hasDossier).length,
      profiles,
    }, null, 2));
  }
}
