const fs = require('node:fs');
const phases = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const bookNotes = require('../db/book-notes.json');
const authorNotes = require('../db/author-notes.json');
const books = [];
function noteFor(book) { return bookNotes[`${book.title} (${book.author})`] || bookNotes[book.title] || null; }
for (const phase of phases) {
  const catalog = require(`../db/catalog-phase-${phase}.json`);
  for (const group of catalog.library || []) for (const book of group.books || []) {
    books.push({ title: book.title, author: group.author?.name, description: book.description || '', note: noteFor({title: book.title, author: group.author?.name}) });
  }
}
const genericSynopsis = /^A (?:widely read work|defining play|landmark poetry collection|major work|classic work) by/i;
const generic = books.filter(b => genericSynopsis.test(b.note?.synopsis || ''));
const noSynopsis = books.filter(b => !b.note?.synopsis);
const sourceMissing = [];
for (const b of books) {
  const n = b.note;
  if (!n) continue;
  if (n.titleNote?.text && !n.titleNote?.source?.url) sourceMissing.push({book:`${b.title} (${b.author})`,field:'titleNote',text:n.titleNote.text});
  for (const x of n.notes || []) if (x.text && !x.source?.url) sourceMissing.push({book:`${b.title} (${b.author})`,field:`note:${x.label || 'unlabeled'}`,text:x.text});
}
const authorProblems = Object.entries(authorNotes).flatMap(([name, profile]) => {
  const problems=[];
  if (!profile.lifeNote) problems.push('missing lifeNote');
  if (!Array.isArray(profile.funFacts) || !profile.funFacts.length) problems.push('missing funFacts');
  for (const f of profile.funFacts || []) if (f.text && !f.source?.url) problems.push(`unsourced fact: ${f.kind || 'unlabeled'}`);
  return problems.length ? [{name,problems}] : [];
});
console.log(JSON.stringify({
  bookEntries: books.length,
  genericSynopsisCount: generic.length,
  genericSynopsis: generic.map(({title,author,description,note})=>({title,author,catalogDescription:description,synopsis:note.synopsis,titleNote:note.titleNote?.text})),
  missingSynopsisCount:noSynopsis.length,
  missingSynopsis:noSynopsis.slice(0,10).map(({title,author})=>({title,author})),
  unsourcedSupplementalClaimsCount:sourceMissing.length,
  unsourcedNonStatusClaimsCount:sourceMissing.filter(x=>!x.field.endsWith('Quotation status')).length,
  unsourcedSupplementalClaims:sourceMissing.filter(x=>!x.field.endsWith('Quotation status')).map(x=>({book:x.book,field:x.field,text:x.text})),
  authorProfileProblemsCount:authorProblems.length,
  authorProfileProblems:authorProblems.map(x=>({name:x.name,problems:x.problems,keys:Object.keys(authorNotes[x.name]),lifeNote:(authorNotes[x.name].lifeNote||'').slice(0,220)}))
},null,2));
