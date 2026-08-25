const db = require("./index.js");

function getRecommendation(userId, skippedIds = []) {
  const skipped = [...new Set(skippedIds.map(Number).filter(Number.isInteger))];
  const skipClause = skipped.length
    ? `AND b.id NOT IN (${skipped.map(() => "?").join(",")})`
    : "";
  const query = db.prepare(`
    SELECT b.id, b.title, b.description, a.name AS author,
    (
      2 * COALESCE(uai.score, 0) +
      3 * COALESCE((
        SELECT SUM(ugi.score)
        FROM book_genres bg
        JOIN user_genre_interest ugi
          ON ugi.genre_id = bg.genre_id
          AND ugi.user_id = ?
        WHERE bg.book_id = b.id
      ), 0) +
      2 * COALESCE((
        SELECT SUM(umi.score)
        FROM book_moods bm
        JOIN user_mood_interest umi
          ON umi.mood_id = bm.mood_id
          AND umi.user_id = ?
        WHERE bm.book_id = b.id
      ), 0)
    ) AS score
    FROM books b
    JOIN authors a ON a.id = b.author_id
    LEFT JOIN user_author_interest uai ON uai.author_id = b.author_id AND uai.user_id = ?
    WHERE b.id NOT IN (SELECT book_id FROM feedback WHERE user_id = ?)
      ${skipClause}
    ORDER BY score DESC, RANDOM()
    LIMIT 1
  `);
  return query.get(userId, userId, userId, userId, ...skipped);
}

module.exports = getRecommendation;
