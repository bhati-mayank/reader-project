const fs = require('node:fs');
const path = require('node:path');
const file = path.join(process.cwd(), 'db/book-notes.json');
const bookNotes = JSON.parse(fs.readFileSync(file, 'utf8'));
const generic = /^A (?:widely read work|defining play|landmark poetry collection|major work|classic work) by/i;
const phases = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const fixed = [];
for (const phase of phases) {
  const catalog = require(`../db/catalog-phase-${phase}.json`);
  for (const group of catalog.library || []) {
    for (const book of group.books || []) {
      const key = `${book.title} (${group.author?.name})`;
      const note = bookNotes[key] || bookNotes[book.title];
      if (note?.synopsis && generic.test(note.synopsis) && book.description) {
        note.synopsis = book.description;
        fixed.push(key);
      }
    }
  }
}
fs.writeFileSync(file, JSON.stringify(bookNotes, null, 2) + '\n');
console.log(JSON.stringify({fixed: fixed.length, entries: fixed}, null, 2));
