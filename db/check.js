const assert = require("node:assert");
const db = require("./index.js");

const expected = [
  "users",
  "genres",
  "authors",
  "moods",
  "user_genre_interest",
  "user_author_interest",
  "user_mood_interest",
  "books",
  "book_genres",
  "book_moods",
  "feedback",
  "user_tbr",
];
const tables = db
  .prepare("SELECT name FROM sqlite_master WHERE type='table'")
  .all()
  .map((t) => t.name);

for (const name of expected) {
  assert(tables.includes(name), `Missing table: ${name}`);
}
console.log("OK — all expected tables present:", tables);
