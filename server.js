const path = require("path");
const express = require("express");
const rateLimit = require("express-rate-limit");
const session = require("express-session");
const crypto = require("crypto");
const bookNotes = require("./db/book-notes.json");
const authorNotes = require("./db/author-notes.json");
const { promisify } = require("util");
const scrypt = promisify(crypto.scrypt);

const db = require("./db/index.js");
const recordFeedback = require("./db/feedback.js");
const getRecommendation = require("./db/recommend.js");

const GENERIC_BOOK_COPY = /^(?:a widely read work by\b|a defining play by\b|a landmark poetry collection by\b|a major work by\b|a classic work by\b)/i;
const GENERIC_AUTHOR_COPY = /(?:writer represented in this canon through selected works from|^a distinctive voice shaped by language, place, and history\.?$|^these works offer a route into the literary history and cultural life of|literary voice represented here by works spanning|belongs in a global reading map because these works show how literature from .+ has shaped its language, memory, and public imagination\.?$)/i;

function selectBookDescription(...candidates) {
  return candidates
    .map((value) => String(value || "").trim())
    .find((value) => value && !GENERIC_BOOK_COPY.test(value)) || null;
}

function selectAuthorText(value) {
  const text = String(value || "").trim();
  return text && !GENERIC_AUTHOR_COPY.test(text) ? text : null;
}

function selectSupplementalAuthorText(profile, ...keys) {
  for (const key of keys) {
    const value = profile?.[key];
    const text = selectAuthorText(Array.isArray(value) ? value.join(", ") : value);
    if (text) return text;
  }
  return null;
}

function authorProfileFor(name, fields = {}, { biographyFallbackToLifeNote = false } = {}) {
  const supplemental = authorNotes[name] || {};
  const choose = (field, ...supplementalKeys) => {
    const snakeField = field.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
    return selectSupplementalAuthorText(supplemental, ...supplementalKeys)
      || selectAuthorText(fields[field])
      || selectAuthorText(fields[snakeField]);
  };
  const biography = choose("biography", "biography")
    || (biographyFallbackToLifeNote
      ? selectAuthorText(supplemental.lifeNote)
      : null);

  return {
    biography,
    literaryPeriod: choose("literaryPeriod", "literaryPeriod", "period"),
    literaryStyle: choose("literaryStyle", "literaryStyle", "style"),
    influences: choose("influences", "influences"),
    majorThemes: choose("majorThemes", "majorThemes", "signatureThemes"),
    historicalContext: choose("historicalContext", "historicalContext"),
    whyTheyMatter: choose("whyTheyMatter", "whyTheyMatter", "literarySignificance"),
    whereToStart: choose("whereToStart", "whereToStart", "readingStart"),
    dossier: supplemental.dossier || null,
  };
}

function bookEditorial(title, authorName) {
  return bookNotes[`${title} (${authorName})`] || bookNotes[title] || null;
}

const app = express();

require("./db/seed.js");

const PORT = process.env.PORT || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

if (IS_PRODUCTION && !process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET must be set in production.");
}

const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");

app.use(express.json({ limit: "16kb" }));
app.use((req, res, next) => {
  if (req.body === undefined) req.body = {};
  next();
});

// =========================
// RATE LIMITING
// =========================

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many authentication attempts. Please try again later.",
  },
});

const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many requests. Please try again later.",
  },
});

// =========================
// SESSION
// =========================

app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PRODUCTION,
    },
  }),
);

app.use(express.static(path.join(__dirname, "public")));

app.get("/book/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "book.html"));
});

app.get(["/login", "/signup", "/books"], (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =========================
// HELPERS
// =========================

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({
      error: "You must be logged in.",
    });
  }

  next();
}

function requireSameOrigin(req, res, next) {
  const origin = req.get("origin");

  if (!origin) {
    return next();
  }

  const expectedOrigin = `${req.protocol}://${req.get("host")}`;

  if (origin !== expectedOrigin) {
    return res.status(403).json({
      error: "Cross-origin request blocked.",
    });
  }

  next();
}

function normalizeEmail(email) {
  return String(email || "")
    .trim()
    .toLowerCase();
}

function regenerateSession(req, userId, callback) {
  req.session.regenerate((error) => {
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

app.post("/api/signup", authLimiter, requireSameOrigin, async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required.",
      });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({
        error: "Please enter a valid email address.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        error: "Password must be at least 8 characters.",
      });
    }

    if (password.length > 256) {
      return res.status(400).json({
        error: "Password must be 256 characters or fewer.",
      });
    }

    const existingUser = db
      .prepare("SELECT id FROM users WHERE email = ?")
      .get(email);

    if (existingUser) {
      return res.status(409).json({
        error: "An account with this email already exists.",
      });
    }

    const salt = crypto.randomBytes(16).toString("hex");

    const derivedKey = await scrypt(password, salt, 64);

    const passwordHash = `scrypt$${salt}$${derivedKey.toString("hex")}`;

    const result = db
      .prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)")
      .run(email, passwordHash);

    regenerateSession(req, Number(result.lastInsertRowid), (error) => {
      if (error) {
        console.error(error);

        return res.status(500).json({
          error: "Could not create the session.",
        });
      }

      res.status(201).json({
        message: "Account created.",
      });
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not create the account.",
    });
  }
});

// =========================
// LOGIN
// =========================

app.post("/api/login", authLimiter, requireSameOrigin, async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required.",
      });
    }

    if (password.length > 256) {
      return res.status(400).json({
        error: "Password must be 256 characters or fewer.",
      });
    }

    const user = db
      .prepare("SELECT id, password_hash FROM users WHERE email = ?")
      .get(email);

    let passwordValid = false;

    if (user) {
      const parts = String(user.password_hash).split("$");

      if (parts.length === 3 && parts[0] === "scrypt") {
        const stored = Buffer.from(parts[2], "hex");

        if (stored.length > 0) {
          const derived = await scrypt(password, parts[1], stored.length);

          passwordValid =
            stored.length === derived.length &&
            crypto.timingSafeEqual(stored, derived);
        }
      }
    }

    if (!user || !passwordValid) {
      return res.status(401).json({
        error: "Invalid email or password.",
      });
    }

    regenerateSession(req, user.id, (error) => {
      if (error) {
        console.error(error);

        return res.status(500).json({
          error: "Could not create the session.",
        });
      }

      res.json({
        message: "Logged in.",
      });
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not log in.",
    });
  }
});

// =========================
// LOGOUT
// =========================

app.post("/api/logout", requireSameOrigin, (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error(error);

      return res.status(500).json({
        error: "Could not log out.",
      });
    }

    res.clearCookie("connect.sid", {
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PRODUCTION,
    });

    res.json({
      message: "Logged out.",
    });
  });
});

// =========================
// CURRENT USER
// =========================

app.get("/api/me", (req, res) => {
  if (!req.session.userId) {
    return res.json({
      loggedIn: false,
    });
  }

  const user = db
    .prepare("SELECT id, email FROM users WHERE id = ?")
    .get(req.session.userId);

  if (!user) {
    return res.json({
      loggedIn: false,
    });
  }

  const preferenceCount = db
    .prepare(
      `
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
  `,
    )
    .get(user.id, user.id, user.id).count;

  res.json({
    loggedIn: true,
    user,
    hasPreferences: preferenceCount > 0,
  });
});

// =========================
// OPTIONS
// =========================

app.get("/api/options", (req, res) => {
  res.json({
    genres: db
      .prepare(
        "SELECT id, name, parent_id AS parentId FROM genres ORDER BY name",
      )
      .all(),

    authors: db.prepare("SELECT id, name FROM authors ORDER BY name").all(),

    moods: db.prepare("SELECT id, name FROM moods ORDER BY name").all(),
  });
});

// =========================
// GET PREFERENCES
// =========================

app.get("/api/preferences", requireAuth, (req, res) => {
  const userId = req.session.userId;

  res.json({
    genreIds: db
      .prepare(
        `
        SELECT genre_id AS id
        FROM user_genre_interest
        WHERE user_id = ?
        AND score > 0
      `,
      )
      .all(userId)
      .map((x) => x.id),

    authorIds: db
      .prepare(
        `
        SELECT author_id AS id
        FROM user_author_interest
        WHERE user_id = ?
        AND score > 0
      `,
      )
      .all(userId)
      .map((x) => x.id),

    moodIds: db
      .prepare(
        `
        SELECT mood_id AS id
        FROM user_mood_interest
        WHERE user_id = ?
        AND score > 0
      `,
      )
      .all(userId)
      .map((x) => x.id),
  });
});

// NEW PROFILE ENDPOINT
app.get("/api/profile", requireAuth, (req, res) => {
  const userId = req.session.userId;

  const user = db
    .prepare(
      `
    SELECT id, email, created_at
    FROM users
    WHERE id = ?
  `,
    )
    .get(userId);

  if (!user) {
    return res.status(404).json({ error: "User not found." });
  }

  const genres = db
    .prepare(
      `
  SELECT
    g.id,
    g.name,
    g.parent_id AS parentId,
    ugi.score
  FROM user_genre_interest ugi
  JOIN genres g ON g.id = ugi.genre_id
  WHERE ugi.user_id = ?
  ORDER BY ugi.score DESC, g.name ASC
`,
    )
    .all(userId);

  const authors = db
    .prepare(
      `
    SELECT a.id, a.name, uai.score
    FROM user_author_interest uai
    JOIN authors a ON a.id = uai.author_id
    WHERE uai.user_id = ?
    ORDER BY uai.score DESC, a.name ASC
  `,
    )
    .all(userId);

  const moods = db
    .prepare(
      `
    SELECT m.id, m.name, umi.score
    FROM user_mood_interest umi
    JOIN moods m ON m.id = umi.mood_id
    WHERE umi.user_id = ?
    ORDER BY umi.score DESC, m.name ASC
  `,
    )
    .all(userId);

  const feedback = db
    .prepare(
      `
    SELECT
      f.id,
      f.book_id,
      b.title,
      f.rating,
      f.reason_type,
      f.reason_genre_id,
      f.reason_mood_id,
      f.reason_author_id,
      f.created_at
    FROM feedback f
    JOIN books b ON b.id = f.book_id
    WHERE f.user_id = ?
    ORDER BY f.created_at DESC, f.id DESC
  `,
    )
    .all(userId);

  res.json({
    user,
    preferences: {
      genres,
      authors,
      moods,
    },
    feedback,
  });
});

// =========================
// SAVE PREFERENCES
// =========================

app.post(
  "/api/preferences",
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {
    try {
      const userId = req.session.userId;

      const genreIds = Array.isArray(req.body.genreIds)
        ? [...new Set(req.body.genreIds.map(Number).filter(Number.isInteger))]
        : [];

      const authorIds = Array.isArray(req.body.authorIds)
        ? [...new Set(req.body.authorIds.map(Number).filter(Number.isInteger))]
        : [];

      const moodIds = Array.isArray(req.body.moodIds)
        ? [...new Set(req.body.moodIds.map(Number).filter(Number.isInteger))]
        : [];

      function validIds(table, ids) {
        if (!ids.length) {
          return true;
        }

        const placeholders = ids.map(() => "?").join(",");

        const count = db
          .prepare(
            `
          SELECT COUNT(*) AS count
          FROM ${table}
          WHERE id IN (${placeholders})
        `,
          )
          .get(...ids).count;

        return count === ids.length;
      }

      if (
        !validIds("genres", genreIds) ||
        !validIds("authors", authorIds) ||
        !validIds("moods", moodIds)
      ) {
        return res.status(400).json({
          error: "One or more preferences are invalid.",
        });
      }

      // IMPORTANT:
      // db.transaction() already executes the callback.
      // Do NOT write "const save = ..." followed by "save()".
      db.transaction(() => {
        db.prepare("DELETE FROM user_genre_interest WHERE user_id = ?").run(
          userId,
        );

        db.prepare("DELETE FROM user_author_interest WHERE user_id = ?").run(
          userId,
        );

        db.prepare("DELETE FROM user_mood_interest WHERE user_id = ?").run(
          userId,
        );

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

        genreIds.forEach((id) => ig.run(userId, id));

        authorIds.forEach((id) => ia.run(userId, id));

        moodIds.forEach((id) => im.run(userId, id));
      });

      res.json({
        message: "Preferences saved.",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: "Could not save preferences.",
      });
    }
  },
);

// =========================
// RECOMMENDATION
// =========================

app.get("/api/recommendation", requireAuth, (req, res) => {
  try {
    const book = getRecommendation(
      req.session.userId,
      req.session.skippedBooks || [],
    );

    if (!book) {
      return res.status(404).json({
        error: "No recommendation available yet.",
      });
    }

    res.json(book);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not generate recommendation.",
    });
  }
});

// =========================
// BOOK LIST
// =========================

app.get("/api/books", (req, res) => {
  try {
    const genres = req.query.genres
      ? String(req.query.genres)
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean)
      : [];

    const moods = req.query.moods
      ? String(req.query.moods)
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean)
      : [];

    // Validate genres if provided

    for (const genre of genres) {
      const validGenre = db
        .prepare(
          `
      SELECT id
      FROM genres
      WHERE name = ?
    `,
        )
        .get(genre);

      if (!validGenre) {
        return res.status(400).json({
          error: `Invalid genre: ${genre}.`,
        });
      }
    }

    // Validate moods if provided

    for (const mood of moods) {
      const validMood = db
        .prepare(
          `
      SELECT id
      FROM moods
      WHERE name = ?
    `,
        )
        .get(mood);

      if (!validMood) {
        return res.status(400).json({
          error: `Invalid mood: ${mood}.`,
        });
      }
    }

    let query = `
        SELECT
        b.id,
        b.title,
        b.description,
        bc.about AS bookAbout,
        bc.story_behind AS bookStoryBehind,
        bc.historical_context AS bookHistoricalContext,
        a.id AS authorId,
        a.name AS authorName,
        a.biography AS authorBiography,
        a.literary_period AS authorLiteraryPeriod,
        a.literary_style AS authorLiteraryStyle,
        a.influences AS authorInfluences,
        a.major_themes AS authorMajorThemes,
        a.historical_context AS authorHistoricalContext,
        a.why_they_matter AS authorWhyTheyMatter,
        a.where_to_start AS authorWhereToStart,
        c.id AS countryId,
        c.name AS countryName,
        r.id AS regionId,
        r.name AS regionName

        FROM books b

      JOIN authors a
        ON b.author_id = a.id

      LEFT JOIN book_content bc
        ON bc.book_id = b.id

      LEFT JOIN countries c
        ON a.country_id = c.id

      LEFT JOIN regions r
        ON c.region_id = r.id
      `;

    const conditions = [];
    const params = [];

    // Filter by genres

    if (genres.length > 0) {
      const placeholders = genres.map(() => "?").join(",");

      conditions.push(`
    EXISTS (
      SELECT 1
      FROM book_genres bg
      JOIN genres g
        ON g.id = bg.genre_id
      WHERE bg.book_id = b.id
      AND g.name IN (${placeholders})
    )
  `);

      params.push(...genres);
    }

    // Filter by moods

    if (moods.length > 0) {
      const placeholders = moods.map(() => "?").join(",");

      conditions.push(`
    EXISTS (
      SELECT 1
      FROM book_moods bm
      JOIN moods m
        ON m.id = bm.mood_id
      WHERE bm.book_id = b.id
      AND m.name IN (${placeholders})
    )
  `);

      params.push(...moods);
    }

    if (conditions.length > 0) {
      query += `
          WHERE ${conditions.join(" AND ")}
        `;
    }

    query += `
        ORDER BY b.title
      `;

    const books = db.prepare(query).all(...params);

    const getGenres = db.prepare(`
  SELECT
    g.id,
    g.name,
    g.parent_id AS parentId

  FROM book_genres bg

  JOIN genres g
    ON g.id = bg.genre_id

  WHERE bg.book_id = ?

  ORDER BY g.name
`);

    const getMoods = db.prepare(`
        SELECT
          m.id,
          m.name

        FROM book_moods bm

        JOIN moods m
          ON m.id = bm.mood_id

        WHERE bm.book_id = ?

        ORDER BY m.name
      `);

    const result = books.map((book) => {
      const editorial = bookEditorial(book.title, book.authorName);
      return {
      id: book.id,

      title: book.title,

      description: selectBookDescription(editorial?.synopsis, book.description),
      editorialHook: editorial?.notes?.find((note) => note.text)?.text
        || editorial?.titleNote?.text
        || selectBookDescription(book.bookStoryBehind, book.bookHistoricalContext, book.bookAbout),

      author: {
        id: book.authorId,
        name: book.authorName,

        country: book.countryId
          ? {
              id: book.countryId,
              name: book.countryName,
            }
          : null,

        region: book.regionId
          ? {
              id: book.regionId,
              name: book.regionName,
            }
          : null,

        profile: authorProfileFor(book.authorName, {
          biography: book.authorBiography,
          literaryPeriod: book.authorLiteraryPeriod,
          literaryStyle: book.authorLiteraryStyle,
          influences: book.authorInfluences,
          majorThemes: book.authorMajorThemes,
          historicalContext: book.authorHistoricalContext,
          whyTheyMatter: book.authorWhyTheyMatter,
          whereToStart: book.authorWhereToStart,
        }, { biographyFallbackToLifeNote: true }),
      },

      genres: getGenres.all(book.id),

      moods: getMoods.all(book.id),
    };
    });

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load books.",
    });
  }
});

// =========================
// BOOK DETAILS
// =========================

app.get("/api/book/:id", (req, res) => {
  const bookId = Number(req.params.id);

  if (!Number.isInteger(bookId) || bookId <= 0) {
    return res.status(400).json({
      error: "Invalid book ID.",
    });
  }

  const book = db
    .prepare(
      `
    SELECT
      b.id,
      b.title,
      b.description,

      a.id AS authorId,
      a.name AS authorName,

      a.biography AS authorBiography,
      a.literary_period AS authorLiteraryPeriod,
      a.literary_style AS authorLiteraryStyle,
      a.influences AS authorInfluences,
      a.major_themes AS authorMajorThemes,
      a.historical_context AS authorHistoricalContext,
      a.why_they_matter AS authorWhyTheyMatter,
      a.where_to_start AS authorWhereToStart,

      c.id AS countryId,
      c.name AS countryName,

      r.id AS regionId,
      r.name AS regionName

    FROM books b

    JOIN authors a
      ON a.id = b.author_id

    LEFT JOIN countries c
      ON a.country_id = c.id

    LEFT JOIN regions r
      ON c.region_id = r.id

    WHERE b.id = ?
  `,
    )
    .get(bookId);

  if (!book) {
    return res.status(404).json({
      error: "Book not found.",
    });
  }

  const content = db
    .prepare(
      `
      SELECT
        about,
        story_behind,
        historical_context,
        author_bio,
        atmosphere,
        pacing,
        difficulty,
        length
      FROM book_content
      WHERE book_id = ?
    `,
    )
    .get(bookId);

  const themes = db
    .prepare(
      `
      SELECT
        theme,
        description
      FROM book_themes
      WHERE book_id = ?
      ORDER BY id
    `,
    )
    .all(bookId);

  const genres = db
    .prepare(
      `
  SELECT
    g.id,
    g.name,
    g.parent_id AS parentId

  FROM genres g

  JOIN book_genres bg
    ON bg.genre_id = g.id

  WHERE bg.book_id = ?

  ORDER BY g.name
`,
    )
    .all(bookId);

  const moods = db
    .prepare(
      `
      SELECT
        m.id,
        m.name

      FROM moods m

      JOIN book_moods bm
        ON bm.mood_id = m.id

      WHERE bm.book_id = ?

      ORDER BY m.name
    `,
    )
    .all(bookId);

  const editorial = bookEditorial(book.title, book.authorName);

  res.json({
    id: book.id,

    title: book.title,

    description: selectBookDescription(editorial?.synopsis, book.description),

    author: {
      id: book.authorId,
      name: book.authorName,

      country: book.countryId
        ? {
            id: book.countryId,
            name: book.countryName,
          }
        : null,

      region: book.regionId
        ? {
            id: book.regionId,
            name: book.regionName,
          }
        : null,

      profile: authorProfileFor(book.authorName, {
        biography: book.authorBiography,
        literaryPeriod: book.authorLiteraryPeriod,
        literaryStyle: book.authorLiteraryStyle,
        influences: book.authorInfluences,
        majorThemes: book.authorMajorThemes,
        historicalContext: book.authorHistoricalContext,
        whyTheyMatter: book.authorWhyTheyMatter,
        whereToStart: book.authorWhereToStart,
      }, { biographyFallbackToLifeNote: true }),
    },

    genres,

    moods,

    content,

    editorial,

    themes,
  });
});

// NEW AUTHOR API ROUTE

app.get("/api/author/:id", (req, res) => {
  const authorId = Number(req.params.id);

  if (!Number.isInteger(authorId) || authorId <= 0) {
    return res.status(400).json({
      error: "Invalid author ID.",
    });
  }

  const author = db
    .prepare(
      `
      SELECT
        a.id,
        a.name,

        a.biography,
        a.literary_period,
        a.literary_style,
        a.influences,
        a.major_themes,
        a.historical_context,
        a.why_they_matter,
        a.where_to_start,

        c.id AS countryId,
        c.name AS countryName,

        r.id AS regionId,
        r.name AS regionName

      FROM authors a

      LEFT JOIN countries c
        ON a.country_id = c.id

      LEFT JOIN regions r
        ON c.region_id = r.id

      WHERE a.id = ?
    `,
    )
    .get(authorId);

  if (!author) {
    return res.status(404).json({
      error: "Author not found.",
    });
  }

  const books = db
    .prepare(
      `
      SELECT
        b.id,
        b.title,
        b.description

      FROM books b

      WHERE b.author_id = ?

      ORDER BY b.title
    `,
    )
    .all(authorId);

  for (const book of books) {
    book.genres = db
      .prepare(
        `
  SELECT
    g.id,
    g.name,
    g.parent_id AS parentId
  FROM genres g
  JOIN book_genres bg
    ON bg.genre_id = g.id
  WHERE bg.book_id = ?
  ORDER BY g.name
`,
      )
      .all(book.id);

    book.moods = db
      .prepare(
        `
      SELECT m.id, m.name
      FROM moods m
      JOIN book_moods bm
        ON bm.mood_id = m.id
      WHERE bm.book_id = ?
      ORDER BY m.name
    `,
      )
      .all(book.id);
  }

  res.json({
    id: author.id,

    name: author.name,

    country: author.countryId
      ? {
          id: author.countryId,
          name: author.countryName,
        }
      : null,

    region: author.regionId
      ? {
          id: author.regionId,
          name: author.regionName,
        }
      : null,

    profile: {
      ...authorProfileFor(author.name, author),
      born: authorNotes[author.name]?.born || null,
      lifeNote: authorNotes[author.name]?.lifeNote || null,
      funFacts: authorNotes[author.name]?.funFacts || [],
      factSources: authorNotes[author.name]?.factSources || [],
      signatureTerm: authorNotes[author.name]?.signatureTerm || null,
      influenceNote: authorNotes[author.name]?.influenceNote || null,
    },

    books,
  });
});

// =========================
// SKIP
// =========================

app.post(
  "/api/skip",
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {
    const bookId = Number(req.body.bookId);

    if (!Number.isInteger(bookId) || bookId <= 0) {
      return res.status(400).json({
        error: "Invalid book ID.",
      });
    }

    const book = db.prepare("SELECT id FROM books WHERE id = ?").get(bookId);

    if (!book) {
      return res.status(404).json({
        error: "Book not found.",
      });
    }

    req.session.skippedBooks = [
      ...new Set([...(req.session.skippedBooks || []), bookId]),
    ];

    req.session.save((error) => {
      if (error) {
        console.error(error);

        return res.status(500).json({
          error: "Could not save skipped book.",
        });
      }

      res.json({
        message: "Book skipped.",
      });
    });
  },
);

// =========================
// FEEDBACK
// =========================

app.post(
  "/api/feedback",
  requireAuth,
  writeLimiter,
  requireSameOrigin,
  (req, res) => {
    try {
      const bookId = Number(req.body.bookId);

      const rating = Number(req.body.rating);

      const reasonType = req.body.reasonType || "overall";

      const reasonValueId =
        req.body.reasonValueId == null ? null : Number(req.body.reasonValueId);

      if (!Number.isInteger(bookId) || bookId <= 0) {
        return res.status(400).json({
          error: "Invalid book ID.",
        });
      }

      if (![1, -1].includes(rating)) {
        return res.status(400).json({
          error: "Rating must be 1 or -1.",
        });
      }

      if (!["overall", "genre", "mood", "author"].includes(reasonType)) {
        return res.status(400).json({
          error: "Invalid feedback reason.",
        });
      }

      const book = db
        .prepare(
          `
        SELECT id, author_id
        FROM books
        WHERE id = ?
      `,
        )
        .get(bookId);

      if (!book) {
        return res.status(404).json({
          error: "Book not found.",
        });
      }

      // Prevent the same user from rating
      // the same book multiple times.
      const existingFeedback = db
        .prepare(
          `
        SELECT id
        FROM feedback
        WHERE user_id = ?
        AND book_id = ?
        LIMIT 1
      `,
        )
        .get(req.session.userId, bookId);

      if (existingFeedback) {
        return res.status(409).json({
          error: "You have already rated this book.",
        });
      }

      if (reasonType !== "overall") {
        if (!Number.isInteger(reasonValueId) || reasonValueId <= 0) {
          return res.status(400).json({
            error: "Choose a specific reason.",
          });
        }

        let valid = false;

        if (reasonType === "genre") {
          valid = !!db
            .prepare(
              `
            SELECT 1
            FROM book_genres
            WHERE book_id = ?
            AND genre_id = ?
          `,
            )
            .get(bookId, reasonValueId);
        }

        if (reasonType === "mood") {
          valid = !!db
            .prepare(
              `
            SELECT 1
            FROM book_moods
            WHERE book_id = ?
            AND mood_id = ?
          `,
            )
            .get(bookId, reasonValueId);
        }

        if (reasonType === "author") {
          valid = book.author_id === reasonValueId;
        }

        if (!valid) {
          return res.status(400).json({
            error: `That ${reasonType} does not apply to this book.`,
          });
        }
      }

      recordFeedback(
        req.session.userId,
        bookId,
        rating,
        reasonType,
        reasonValueId,
      );

      res.json({
        message: "Feedback recorded.",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: "Could not save feedback.",
      });
    }
  },
);

// =========================
// REGION / COUNTRY API
// =========================

app.get("/api/regions", (req, res) => {
  try {
    const regions = db
      .prepare(
        `
      SELECT
        id,
        name,
        description
      FROM regions
      ORDER BY name
    `,
      )
      .all();

    res.json(regions);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load regions.",
    });
  }
});

app.get("/api/countries", (req, res) => {
  try {
    const countries = db
      .prepare(
        `
      SELECT
        c.id,
        c.name,
        c.description,
        r.id AS regionId,
        r.name AS regionName
      FROM countries c
      JOIN regions r
        ON c.region_id = r.id
      ORDER BY r.name, c.name
    `,
      )
      .all();

    res.json(countries);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load countries.",
    });
  }
});

// =========================
// GENRE / MOOD API
// =========================

app.get("/api/genres", (req, res) => {
  try {
    const genres = db
      .prepare(
        `
  SELECT
    id,
    name,
    parent_id AS parentId
  FROM genres
  ORDER BY name
`,
      )
      .all();

    res.json(genres);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load genres.",
    });
  }
});

app.get("/api/moods", (req, res) => {
  try {
    const moods = db
      .prepare(
        `
      SELECT
        id,
        name
      FROM moods
      ORDER BY name
    `,
      )
      .all();

    res.json(moods);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load moods.",
    });
  }
});

// =========================
// AUTHORS API
// =========================

app.get("/api/authors", (req, res) => {
  try {
    const authors = db
      .prepare(
        `
      SELECT
        a.id,
        a.name,
        a.biography,
        a.literary_period,
        a.literary_style,
        a.influences,
        a.major_themes,
        a.historical_context,
        a.why_they_matter,
        a.where_to_start,

        c.id AS countryId,
        c.name AS countryName,

        r.id AS regionId,
        r.name AS regionName

      FROM authors a

      LEFT JOIN countries c
        ON a.country_id = c.id

      LEFT JOIN regions r
        ON c.region_id = r.id

      ORDER BY a.name
    `,
      )
      .all();

    res.json(
      authors.map((author) => ({
        id: author.id,
        name: author.name,

        country: author.countryId
          ? {
              id: author.countryId,
              name: author.countryName,
            }
          : null,

        region: author.regionId
          ? {
              id: author.regionId,
              name: author.regionName,
            }
          : null,

        profile: authorProfileFor(author.name, author, { biographyFallbackToLifeNote: true }),
      })),
    );
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not load authors.",
    });
  }
});

// =========================
// START SERVER
// =========================

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong." });
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
