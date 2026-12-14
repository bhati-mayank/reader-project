CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  email_verified_at TEXT,
  auth_version INTEGER NOT NULL DEFAULT 0,
  phone TEXT UNIQUE,
  phone_verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS auth_tokens (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  purpose TEXT NOT NULL CHECK (purpose IN ('email_verification', 'password_reset')),
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_auth_tokens_user_purpose
  ON auth_tokens(user_id, purpose);

CREATE TABLE IF NOT EXISTS oauth_accounts (
  provider TEXT NOT NULL,
  subject TEXT NOT NULL,
  user_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (provider, subject),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_oauth_accounts_user
  ON oauth_accounts(user_id);

CREATE TABLE IF NOT EXISTS phone_enrollments (
  user_id INTEGER PRIMARY KEY,
  phone TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sessions (
  sid TEXT PRIMARY KEY,
  sess TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_expiry
  ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS local_app_settings (
  name TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS genres (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT UNIQUE NOT NULL,

  parent_id INTEGER,

  FOREIGN KEY (parent_id)
    REFERENCES genres(id)

);

CREATE TABLE IF NOT EXISTS regions (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT UNIQUE NOT NULL,

  description TEXT

);


CREATE TABLE IF NOT EXISTS countries (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT UNIQUE NOT NULL,

  region_id INTEGER NOT NULL,

  description TEXT,

  FOREIGN KEY (region_id)
    REFERENCES regions(id)

);


CREATE TABLE IF NOT EXISTS authors (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT UNIQUE NOT NULL,

  country_id INTEGER,

  biography TEXT,

  literary_period TEXT,

  literary_style TEXT,

  influences TEXT,

  major_themes TEXT,

  historical_context TEXT,

  why_they_matter TEXT,

  where_to_start TEXT,

  FOREIGN KEY (country_id)
    REFERENCES countries(id)

);

CREATE TABLE IF NOT EXISTS moods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS user_genre_interest (
  user_id INTEGER NOT NULL,
  genre_id INTEGER NOT NULL,
  score REAL NOT NULL DEFAULT 1.0,
  PRIMARY KEY (user_id, genre_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (genre_id) REFERENCES genres(id)
);

CREATE TABLE IF NOT EXISTS user_author_interest (
  user_id INTEGER NOT NULL,
  author_id INTEGER NOT NULL,
  score REAL NOT NULL DEFAULT 1.0,
  PRIMARY KEY (user_id, author_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (author_id) REFERENCES authors(id)
);

CREATE TABLE IF NOT EXISTS user_mood_interest (
  user_id INTEGER NOT NULL,
  mood_id INTEGER NOT NULL,
  score REAL NOT NULL DEFAULT 1.0,
  PRIMARY KEY (user_id, mood_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (mood_id) REFERENCES moods(id)
);

CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author_id INTEGER NOT NULL,
  description TEXT,
  FOREIGN KEY (author_id) REFERENCES authors(id),
  UNIQUE (author_id, title)
);

CREATE TABLE IF NOT EXISTS book_genres (
  book_id INTEGER NOT NULL,
  genre_id INTEGER NOT NULL,
  PRIMARY KEY (book_id, genre_id),
  FOREIGN KEY (book_id) REFERENCES books(id),
  FOREIGN KEY (genre_id) REFERENCES genres(id)
);

CREATE TABLE IF NOT EXISTS book_moods (
  book_id INTEGER NOT NULL,
  mood_id INTEGER NOT NULL,
  PRIMARY KEY (book_id, mood_id),
  FOREIGN KEY (book_id) REFERENCES books(id),
  FOREIGN KEY (mood_id) REFERENCES moods(id)
);

CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  book_id INTEGER NOT NULL,

  rating INTEGER NOT NULL
    CHECK (rating IN (1, -1)),

  reason_type TEXT NOT NULL DEFAULT 'overall'
    CHECK (reason_type IN ('overall', 'genre', 'mood', 'author')),

  reason_genre_id INTEGER,
  reason_mood_id INTEGER,
  reason_author_id INTEGER,

  created_at TEXT NOT NULL DEFAULT (datetime('now')),

  UNIQUE (user_id, book_id),

  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (book_id) REFERENCES books(id),
  FOREIGN KEY (reason_genre_id) REFERENCES genres(id),
  FOREIGN KEY (reason_mood_id) REFERENCES moods(id),
  FOREIGN KEY (reason_author_id) REFERENCES authors(id)
);


CREATE TABLE IF NOT EXISTS book_content (

  book_id INTEGER PRIMARY KEY,

  about TEXT,

  story_behind TEXT,

  historical_context TEXT,

  author_bio TEXT,

  atmosphere TEXT,

  pacing TEXT,

  difficulty TEXT,

  length TEXT,

  FOREIGN KEY (book_id)
    REFERENCES books(id)
);

CREATE TABLE IF NOT EXISTS book_themes (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  book_id INTEGER NOT NULL,

  theme TEXT NOT NULL,

  description TEXT,

  FOREIGN KEY (book_id)
    REFERENCES books(id)
);

CREATE TABLE IF NOT EXISTS user_tbr (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, book_id)
);

CREATE TABLE IF NOT EXISTS reading_checkpoints (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  position_type TEXT CHECK (position_type IN ('chapter', 'page', 'section')),
  position_value TEXT,
  edition TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, book_id),
  CHECK ((position_type IS NULL AND position_value IS NULL) OR
         (position_type IS NOT NULL AND position_value IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_reading_checkpoints_user_updated
  ON reading_checkpoints(user_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS recommendation_deferrals (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  deferred_until TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, book_id)
);

CREATE INDEX IF NOT EXISTS idx_recommendation_deferrals_user_until
  ON recommendation_deferrals(user_id, deferred_until);

CREATE TABLE IF NOT EXISTS user_saved_preferences (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  genre_ids TEXT NOT NULL,
  author_ids TEXT NOT NULL,
  mood_ids TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
