const db = require("./index.js");
const getRecommendation = require("./recommend");

let user = db.prepare("SELECT id FROM users ORDER BY id LIMIT 1").get();
if (!user) {
  const result = db
    .prepare(
      "INSERT INTO users (email, password_hash) VALUES ('recommendation-test@example.com', 'test')",
    )
    .run();
  user = { id: Number(result.lastInsertRowid) };
}

const mystery = db
  .prepare("SELECT id FROM genres WHERE name = 'Mystery'")
  .get();
const dark = db.prepare("SELECT id FROM moods WHERE name = 'Dark'").get();

db.prepare(
  `INSERT INTO user_genre_interest (user_id, genre_id, score) VALUES (?, ?, 2.0)
ON CONFLICT(user_id, genre_id) DO UPDATE SET score = 2.0`,
).run(user.id, mystery.id);
db.prepare(
  `INSERT INTO user_mood_interest (user_id, mood_id, score) VALUES (?, ?, 1.5)
ON CONFLICT(user_id, mood_id) DO UPDATE SET score = 1.5`,
).run(user.id, dark.id);

const assert = require("node:assert");
const rec = getRecommendation(user.id);
assert(rec, "Expected a recommendation to be returned");
assert.strictEqual(
  rec.author,
  "Agatha Christie",
  `Expected the Mystery/Dark-weighted pick to be by Agatha Christie, got ${rec.author}`,
);
console.log("OK — recommendation test passed:", rec);
