const assert = require("node:assert/strict");
const { test } = require("node:test");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const path = require("node:path");

test("feedback starts new interests at delta and adds delta to existing scores", async (t) => {
  const directory = mkdtempSync(path.join(tmpdir(), "reader-feedback-"));
  const previousPath = process.env.READER_DB_PATH;
  process.env.READER_DB_PATH = path.join(directory, "reader.db");
  const db = require("../db/index.js");
  const recordFeedback = require("../db/feedback.js");
  t.after(() => {
    db.close();
    if (previousPath === undefined) delete process.env.READER_DB_PATH;
    else process.env.READER_DB_PATH = previousPath;
    rmSync(directory, { recursive: true, force: true });
  });

  db.exec(`
    INSERT INTO authors (id, name) VALUES (1, 'Feedback fixture author');
    INSERT INTO genres (id, name) VALUES (1, 'Feedback fixture genre');
    INSERT INTO moods (id, name) VALUES (1, 'Feedback fixture mood');
    INSERT INTO books (id, title, author_id) VALUES (1, 'Feedback fixture book', 1);
    INSERT INTO book_genres (book_id, genre_id) VALUES (1, 1);
    INSERT INTO book_moods (book_id, mood_id) VALUES (1, 1);
  `);
  const interests = [
    ["genre", "user_genre_interest", "genre_id"],
    ["mood", "user_mood_interest", "mood_id"],
    ["author", "user_author_interest", "author_id"],
  ];
  let userId = 0;
  for (const reason of ["overall", "genre", "mood", "author"]) {
    for (const rating of [1, -1]) {
      for (const initialScore of [undefined, 2, -2, 0]) {
        await t.test(`${reason} ${rating === 1 ? "like" : "dislike"}, ${initialScore === undefined ? "new score" : `existing score ${initialScore}`}`, () => {
          userId++;
          db.prepare("INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)")
            .run(userId, `feedback-${userId}@example.com`, "unused-fixture-password");
          if (initialScore !== undefined) {
            for (const [, table, idColumn] of interests) {
              db.prepare(`INSERT INTO ${table} (user_id, ${idColumn}, score) VALUES (?, 1, ?)`)
                .run(userId, initialScore);
            }
          }

          recordFeedback(userId, 1, rating, reason, reason === "overall" ? null : 1);

          const delta = rating * (reason === "overall" ? 0.5 : 1);
          for (const [kind, table, idColumn] of interests) {
            const row = db.prepare(`SELECT score FROM ${table} WHERE user_id = ? AND ${idColumn} = 1`).get(userId);
            const expected = reason === "overall" || reason === kind
              ? (initialScore ?? 0) + delta : initialScore;
            assert.equal(row?.score, expected, `${kind} interest`);
          }
          const saved = db.prepare("SELECT rating, reason_type FROM feedback WHERE user_id = ? AND book_id = 1").get(userId);
          assert.equal(saved.rating, rating);
          assert.equal(saved.reason_type, reason);
        });
      }
    }
  }
});
