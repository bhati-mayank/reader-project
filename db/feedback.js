const db = require('./index.js');

const OVERALL_WEIGHT = 0.5;
const TARGETED_WEIGHT = 1.0;

function upsert(table, idColumn, userId, id, delta) {
  db.prepare(`
    INSERT INTO ${table}
      (user_id, ${idColumn}, score)
    VALUES (?, ?, ?)
    ON CONFLICT(user_id, ${idColumn})
    DO UPDATE SET score = score + ?
  `).run(
    userId,
    id,
    1.0 + delta,
    delta
  );
}

function recordFeedback(
  userId,
  bookId,
  rating,
  reasonType,
  reasonValueId
) {
  db.transaction(() => {

    db.prepare(`
      INSERT INTO feedback (
        user_id,
        book_id,
        rating,
        reason_type,
        reason_genre_id,
        reason_mood_id,
        reason_author_id
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      userId,
      bookId,
      rating,
      reasonType,
      reasonType === 'genre'
        ? reasonValueId
        : null,
      reasonType === 'mood'
        ? reasonValueId
        : null,
      reasonType === 'author'
        ? reasonValueId
        : null
    );

    const delta =
      rating *
      (
        reasonType === 'overall'
          ? OVERALL_WEIGHT
          : TARGETED_WEIGHT
      );

    if (reasonType === 'overall') {

      const genreIds = db.prepare(`
        SELECT genre_id
        FROM book_genres
        WHERE book_id = ?
      `).all(bookId);

      genreIds.forEach(({ genre_id }) => {
        upsert(
          'user_genre_interest',
          'genre_id',
          userId,
          genre_id,
          delta
        );
      });


      const moodIds = db.prepare(`
        SELECT mood_id
        FROM book_moods
        WHERE book_id = ?
      `).all(bookId);

      moodIds.forEach(({ mood_id }) => {
        upsert(
          'user_mood_interest',
          'mood_id',
          userId,
          mood_id,
          delta
        );
      });


      const book = db.prepare(`
        SELECT author_id
        FROM books
        WHERE id = ?
      `).get(bookId);

      if (!book) {
        throw new Error('Book not found.');
      }

      upsert(
        'user_author_interest',
        'author_id',
        userId,
        book.author_id,
        delta
      );

    } else if (reasonType === 'genre') {

      upsert(
        'user_genre_interest',
        'genre_id',
        userId,
        reasonValueId,
        delta
      );

    } else if (reasonType === 'mood') {

      upsert(
        'user_mood_interest',
        'mood_id',
        userId,
        reasonValueId,
        delta
      );

    } else if (reasonType === 'author') {

      upsert(
        'user_author_interest',
        'author_id',
        userId,
        reasonValueId,
        delta
      );

    } else {

      throw new Error('Invalid feedback reason type.');
    }
  });
}

module.exports = recordFeedback;