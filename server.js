const path = require('path');
const express = require('express');
const rateLimit = require('express-rate-limit');
const session = require('express-session');
const crypto = require('crypto');
const { promisify } = require('util');
const scrypt = promisify(crypto.scrypt);

const db = require('./db/index.js');
const recordFeedback = require('./db/feedback.js');
const getRecommendation = require('./db/recommend.js');

const app = express();

require('./db/seed.js');

const PORT = process.env.PORT || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

if (IS_PRODUCTION && !process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET must be set in production.');
}

const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  crypto.randomBytes(32).toString('hex');

app.use(express.json({ limit: '16kb' }));


// =========================
// RATE LIMITING
// =========================

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Too many authentication attempts. Please try again later.'
  }
});

const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Too many requests. Please try again later.'
  }
});


// =========================
// SESSION
// =========================

app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
    httpOnly: true,
    sameSite: 'lax',
    secure: IS_PRODUCTION
  }
}));


app.use(express.static(path.join(__dirname, 'public')));


// =========================
// HELPERS
// =========================

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({
      error: 'You must be logged in.'
    });
  }

  next();
}


function requireSameOrigin(req, res, next) {
  const origin = req.get('origin');

  if (!origin) {
    return next();
  }

  const expectedOrigin =
    `${req.protocol}://${req.get('host')}`;

  if (origin !== expectedOrigin) {
    return res.status(403).json({
      error: 'Cross-origin request blocked.'
    });
  }

  next();
}


function normalizeEmail(email) {
  return String(email || '')
    .trim()
    .toLowerCase();
}


function regenerateSession(req, userId, callback) {
  req.session.regenerate(error => {

    if (error) {
      return callback(error);
    }

    req.session.userId = userId;
    req.session.skippedBooks = [];

    req.session.save(callback);
  });
}


// =========================
// SIGN UP
// =========================

app.post(
  '/api/signup',
  authLimiter,
  requireSameOrigin,
  async (req, res) => {

    try {

      const email = normalizeEmail(req.body.email);
      const password = String(req.body.password || '');

      if (!email || !password) {
        return res.status(400).json({
          error: 'Email and password are required.'
        });
      }

      if (!/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({
          error: 'Please enter a valid email address.'
        });
      }

      if (password.length < 8) {
        return res.status(400).json({
          error: 'Password must be at least 8 characters.'
        });
      }

      if (password.length > 256) {
        return res.status(400).json({
          error: 'Password must be 256 characters or fewer.'
        });
      }

      const existingUser = db.prepare(
        'SELECT id FROM users WHERE email = ?'
      ).get(email);

      if (existingUser) {
        return res.status(409).json({
          error: 'An account with this email already exists.'
        });
      }

      const salt =
        crypto.randomBytes(16).toString('hex');

      const derivedKey =
        await scrypt(password, salt, 64);

      const passwordHash =
        `scrypt$${salt}$${derivedKey.toString('hex')}`;

      const result = db.prepare(
        'INSERT INTO users (email, password_hash) VALUES (?, ?)'
      ).run(
        email,
        passwordHash
      );

      regenerateSession(
        req,
        Number(result.lastInsertRowid),
        error => {

          if (error) {
            console.error(error);

            return res.status(500).json({
              error: 'Could not create the session.'
            });
          }

          res.status(201).json({
            message: 'Account created.'
          });
        }
      );

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: 'Could not create the account.'
      });
    }
  }
);


// =========================
// LOGIN
// =========================

app.post(
  '/api/login',
  authLimiter,
  requireSameOrigin,
  async (req, res) => {

    try {

      const email = normalizeEmail(req.body.email);
      const password = String(req.body.password || '');

      if (!email || !password) {
        return res.status(400).json({
          error: 'Email and password are required.'
        });
      }

      if (password.length > 256) {
        return res.status(400).json({
          error: 'Password must be 256 characters or fewer.'
        });
      }

      const user = db.prepare(
        'SELECT id, password_hash FROM users WHERE email = ?'
      ).get(email);

      let passwordValid = false;

      if (user) {

        const parts =
          String(user.password_hash).split('$');

        if (
          parts.length === 3 &&
          parts[0] === 'scrypt'
        ) {

          const stored =
            Buffer.from(parts[2], 'hex');

          if (stored.length > 0) {

            const derived =
              await scrypt(
                password,
                parts[1],
                stored.length
              );

            passwordValid =
              stored.length === derived.length &&
              crypto.timingSafeEqual(
                stored,
                derived
              );
          }
        }
      }

      if (!user || !passwordValid) {
        return res.status(401).json({
          error: 'Invalid email or password.'
        });
      }

      regenerateSession(
        req,
        user.id,
        error => {

          if (error) {
            console.error(error);

            return res.status(500).json({
              error: 'Could not create the session.'
            });
          }

          res.json({
            message: 'Logged in.'
          });
        }
      );

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: 'Could not log in.'
      });
    }
  }
);


// =========================
// LOGOUT
// =========================

app.post(
  '/api/logout',
  requireSameOrigin,
  (req, res) => {

    req.session.destroy(error => {

      if (error) {
        console.error(error);

        return res.status(500).json({
          error: 'Could not log out.'
        });
      }

      res.clearCookie('connect.sid', {
        httpOnly: true,
        sameSite: 'lax',
        secure: IS_PRODUCTION
      });

      res.json({
        message: 'Logged out.'
      });
    });
  }
);


// =========================
// CURRENT USER
// =========================

app.get('/api/me', (req, res) => {

  if (!req.session.userId) {
    return res.json({
      loggedIn: false
    });
  }

  const user = db.prepare(
    'SELECT id, email FROM users WHERE id = ?'
  ).get(req.session.userId);

  if (!user) {
    return res.json({
      loggedIn: false
    });
  }

  const preferenceCount = db.prepare(`
    SELECT (
      (SELECT COUNT(*)
       FROM user_genre_interest
       WHERE user_id = ?) +

      (SELECT COUNT(*)
       FROM user_author_interest
       WHERE user_id = ?) +

      (SELECT COUNT(*)
       FROM user_mood_interest
       WHERE user_id = ?)
    ) AS count
  `).get(
    user.id,
    user.id,
    user.id
  ).count;

  res.json({
    loggedIn: true,
    user,
    hasPreferences: preferenceCount > 0
  });
});


// =========================
// OPTIONS
// =========================

app.get('/api/options', (req, res) => {

  res.json({

    genres: db.prepare(
      'SELECT id, name FROM genres ORDER BY name'
    ).all(),

    authors: db.prepare(
      'SELECT id, name FROM authors ORDER BY name'
    ).all(),

    moods: db.prepare(
      'SELECT id, name FROM moods ORDER BY name'
    ).all()

  });
});


// =========================
// GET PREFERENCES
// =========================

app.get(
  '/api/preferences',
  requireAuth,
  (req, res) => {

    const userId = req.session.userId;

    res.json({

      genreIds: db.prepare(`
        SELECT genre_id AS id
        FROM user_genre_interest
        WHERE user_id = ?
        AND score > 0
      `)
        .all(userId)
        .map(x => x.id),

      authorIds: db.prepare(`
        SELECT author_id AS id
        FROM user_author_interest
        WHERE user_id = ?
        AND score > 0
      `)
        .all(userId)
        .map(x => x.id),

      moodIds: db.prepare(`
        SELECT mood_id AS id
        FROM user_mood_interest
        WHERE user_id = ?
        AND score > 0
      `)
        .all(userId)
        .map(x => x.id)

    });
  }
);


// =========================
// SAVE PREFERENCES
// =========================

app.post(
  '/api/preferences',
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {

    try {

      const userId = req.session.userId;

      const genreIds = Array.isArray(req.body.genreIds)
        ? [
            ...new Set(
              req.body.genreIds
                .map(Number)
                .filter(Number.isInteger)
            )
          ]
        : [];

      const authorIds = Array.isArray(req.body.authorIds)
        ? [
            ...new Set(
              req.body.authorIds
                .map(Number)
                .filter(Number.isInteger)
            )
          ]
        : [];

      const moodIds = Array.isArray(req.body.moodIds)
        ? [
            ...new Set(
              req.body.moodIds
                .map(Number)
                .filter(Number.isInteger)
            )
          ]
        : [];


      function validIds(table, ids) {

        if (!ids.length) {
          return true;
        }

        const placeholders =
          ids.map(() => '?').join(',');

        const count = db.prepare(`
          SELECT COUNT(*) AS count
          FROM ${table}
          WHERE id IN (${placeholders})
        `).get(...ids).count;

        return count === ids.length;
      }


      if (
        !validIds('genres', genreIds) ||
        !validIds('authors', authorIds) ||
        !validIds('moods', moodIds)
      ) {

        return res.status(400).json({
          error: 'One or more preferences are invalid.'
        });
      }


      // IMPORTANT:
      // db.transaction() already executes the callback.
      // Do NOT write "const save = ..." followed by "save()".
      db.transaction(() => {

        db.prepare(
          'DELETE FROM user_genre_interest WHERE user_id = ?'
        ).run(userId);

        db.prepare(
          'DELETE FROM user_author_interest WHERE user_id = ?'
        ).run(userId);

        db.prepare(
          'DELETE FROM user_mood_interest WHERE user_id = ?'
        ).run(userId);


        const ig = db.prepare(`
          INSERT INTO user_genre_interest
          (user_id, genre_id, score)
          VALUES (?, ?, 1.0)
        `);

        const ia = db.prepare(`
          INSERT INTO user_author_interest
          (user_id, author_id, score)
          VALUES (?, ?, 1.0)
        `);

        const im = db.prepare(`
          INSERT INTO user_mood_interest
          (user_id, mood_id, score)
          VALUES (?, ?, 1.0)
        `);


        genreIds.forEach(
          id => ig.run(userId, id)
        );

        authorIds.forEach(
          id => ia.run(userId, id)
        );

        moodIds.forEach(
          id => im.run(userId, id)
        );

      });


      res.json({
        message: 'Preferences saved.'
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: 'Could not save preferences.'
      });
    }
  }
);


// =========================
// RECOMMENDATION
// =========================

app.get(
  '/api/recommendation',
  requireAuth,
  (req, res) => {

    try {

      const book =
        getRecommendation(
          req.session.userId,
          req.session.skippedBooks || []
        );

      if (!book) {
        return res.status(404).json({
          error: 'No recommendation available yet.'
        });
      }

      res.json(book);

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: 'Could not generate recommendation.'
      });
    }
  }
);


// =========================
// BOOK DETAILS
// =========================

app.get(
  '/api/book/:id',
  requireAuth,
  (req, res) => {

    const bookId = Number(req.params.id);

    if (
      !Number.isInteger(bookId) ||
      bookId <= 0
    ) {
      return res.status(400).json({
        error: 'Invalid book ID.'
      });
    }

    const book = db.prepare(`
      SELECT
        b.id,
        b.title,
        b.description,
        a.id AS authorId,
        a.name AS authorName

      FROM books b

      JOIN authors a
        ON a.id = b.author_id

      WHERE b.id = ?
    `).get(bookId);


    if (!book) {
      return res.status(404).json({
        error: 'Book not found.'
      });
    }


    const genres = db.prepare(`
      SELECT
        g.id,
        g.name

      FROM genres g

      JOIN book_genres bg
        ON bg.genre_id = g.id

      WHERE bg.book_id = ?

      ORDER BY g.name
    `).all(bookId);


    const moods = db.prepare(`
      SELECT
        m.id,
        m.name

      FROM moods m

      JOIN book_moods bm
        ON bm.mood_id = m.id

      WHERE bm.book_id = ?

      ORDER BY m.name
    `).all(bookId);


    res.json({

      id: book.id,

      title: book.title,

      description: book.description,

      author: {
        id: book.authorId,
        name: book.authorName
      },

      genres,

      moods

    });
  }
);


// =========================
// SKIP
// =========================

app.post(
  '/api/skip',
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {

    const bookId = Number(req.body.bookId);

    if (
      !Number.isInteger(bookId) ||
      bookId <= 0
    ) {
      return res.status(400).json({
        error: 'Invalid book ID.'
      });
    }


    const book = db.prepare(
      'SELECT id FROM books WHERE id = ?'
    ).get(bookId);


    if (!book) {
      return res.status(404).json({
        error: 'Book not found.'
      });
    }


    req.session.skippedBooks = [
      ...new Set([
        ...(req.session.skippedBooks || []),
        bookId
      ])
    ];


    req.session.save(error => {

      if (error) {
        console.error(error);

        return res.status(500).json({
          error: 'Could not save skipped book.'
        });
      }

      res.json({
        message: 'Book skipped.'
      });
    });
  }
);


// =========================
// FEEDBACK
// =========================

app.post(
  '/api/feedback',
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {

    try {

      const bookId =
        Number(req.body.bookId);

      const rating =
        Number(req.body.rating);

      const reasonType =
        req.body.reasonType || 'overall';

      const reasonValueId =
        req.body.reasonValueId == null
          ? null
          : Number(req.body.reasonValueId);


      if (
        !Number.isInteger(bookId) ||
        bookId <= 0
      ) {
        return res.status(400).json({
          error: 'Invalid book ID.'
        });
      }


      if (![1, -1].includes(rating)) {
        return res.status(400).json({
          error: 'Rating must be 1 or -1.'
        });
      }


      if (
        ![
          'overall',
          'genre',
          'mood',
          'author'
        ].includes(reasonType)
      ) {
        return res.status(400).json({
          error: 'Invalid feedback reason.'
        });
      }


      const book = db.prepare(`
        SELECT id, author_id
        FROM books
        WHERE id = ?
      `).get(bookId);


      if (!book) {
        return res.status(404).json({
          error: 'Book not found.'
        });
      }


      // Prevent the same user from rating
      // the same book multiple times.
      const existingFeedback = db.prepare(`
        SELECT id
        FROM feedback
        WHERE user_id = ?
        AND book_id = ?
        LIMIT 1
      `).get(
        req.session.userId,
        bookId
      );


      if (existingFeedback) {
        return res.status(409).json({
          error: 'You have already rated this book.'
        });
      }


      if (reasonType !== 'overall') {

        if (
          !Number.isInteger(reasonValueId) ||
          reasonValueId <= 0
        ) {
          return res.status(400).json({
            error: 'Choose a specific reason.'
          });
        }


        let valid = false;


        if (reasonType === 'genre') {

          valid = !!db.prepare(`
            SELECT 1
            FROM book_genres
            WHERE book_id = ?
            AND genre_id = ?
          `).get(
            bookId,
            reasonValueId
          );
        }


        if (reasonType === 'mood') {

          valid = !!db.prepare(`
            SELECT 1
            FROM book_moods
            WHERE book_id = ?
            AND mood_id = ?
          `).get(
            bookId,
            reasonValueId
          );
        }


        if (reasonType === 'author') {

          valid =
            book.author_id === reasonValueId;
        }


        if (!valid) {

          return res.status(400).json({
            error:
              `That ${reasonType} does not apply to this book.`
          });
        }
      }


      recordFeedback(
        req.session.userId,
        bookId,
        rating,
        reasonType,
        reasonValueId
      );


      res.json({
        message: 'Feedback recorded.'
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: 'Could not save feedback.'
      });
    }
  }
);


// =========================
// START SERVER
// =========================

app.listen(
  PORT,
  () => {
    console.log(
      `Server running on http://localhost:${PORT}`
    );
  }
);