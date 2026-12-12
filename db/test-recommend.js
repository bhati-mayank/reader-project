const assert = require("node:assert/strict");

// This check uses its own catalog and never touches local reader accounts.
process.env.READER_DB_PATH = ":memory:";
const db = require("./index");
const getRecommendation = require("./recommend");

db.exec(`
  INSERT INTO users (id, email, password_hash) VALUES (1, 'recommendation-test@example.com', 'test');
  INSERT INTO authors (id, name) VALUES (1, 'Mystery author'), (2, 'Fantasy author');
  INSERT INTO genres (id, name) VALUES (1, 'Mystery'), (2, 'Fantasy');
  INSERT INTO moods (id, name) VALUES (1, 'Dark');
  INSERT INTO books (id, title, author_id)
    VALUES (1, 'A dark mystery', 1), (2, 'A lighter mystery', 1), (3, 'A dark fantasy', 2);
  INSERT INTO book_genres (book_id, genre_id) VALUES (1, 1), (2, 1), (3, 2);
  INSERT INTO book_moods (book_id, mood_id) VALUES (1, 1), (3, 1);
  INSERT INTO user_genre_interest (user_id, genre_id, score) VALUES (1, 1, 2);
  INSERT INTO user_mood_interest (user_id, mood_id, score) VALUES (1, 1, 1.5);
`);

assert.equal(getRecommendation(1)?.id, 1, "Combine genre and mood scores");
assert.equal(getRecommendation(1, [1])?.id, 2, "Skip a title without changing its ranking");
assert.equal(getRecommendation(1)?.id, 1);

db.prepare("INSERT INTO feedback (user_id, book_id, rating) VALUES (?, ?, ?)").run(1, 1, -1);
assert.equal(getRecommendation(1)?.id, 2, "Exclude previously rated titles");
assert.equal(getRecommendation(1, [2])?.id, 3);
assert.equal(getRecommendation(1, [2, 3]), undefined, "Return no recommendation after exhausting the catalog");
console.log("OK - recommendation ordering, skip, feedback, and empty results");
