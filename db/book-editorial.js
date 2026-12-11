const bookNotes = require("./book-notes.json");

function bookEditorial(title, authorName) {
  const normalizedTitle = title.replace(/[‘’]/g, "'");
  return bookNotes[`${title} (${authorName})`]
    || bookNotes[`${normalizedTitle} (${authorName})`]
    || bookNotes[title]
    || bookNotes[normalizedTitle]
    || null;
}

module.exports = bookEditorial;
