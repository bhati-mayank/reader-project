const path = require("path");
const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");

const dbPath = path.join(__dirname, "reader.db");
const db = new DatabaseSync(dbPath);

db.exec("PRAGMA foreign_keys = ON");

const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");

db.exec(schema);

/*
  Authentication migrations
*/

const userColumns = [
  ["email_verified_at", "TEXT"],
  ["phone", "TEXT"],
  ["phone_verified_at", "TEXT"],
];

const existingUserColumns = db
  .prepare(`PRAGMA table_info(users)`)
  .all()
  .map((column) => column.name);

for (const [name, type] of userColumns) {
  if (!existingUserColumns.includes(name)) {
    db.exec(`ALTER TABLE users ADD COLUMN ${name} ${type}`);
  }
}

db.exec(`
  CREATE UNIQUE INDEX IF NOT EXISTS idx_users_phone
  ON users(phone)
`);

/*
  Genre migrations
*/

const genreColumns = [["parent_id", "INTEGER"]];

const existingGenreColumns = db
  .prepare(`PRAGMA table_info(genres)`)
  .all()
  .map((column) => column.name);

for (const [name, type] of genreColumns) {
  if (!existingGenreColumns.includes(name)) {
    db.exec(`
      ALTER TABLE genres
      ADD COLUMN ${name} ${type}
    `);
  }
}

/*
  Author migrations
*/

const authorColumns = [
  ["country_id", "INTEGER"],
  ["biography", "TEXT"],
  ["literary_period", "TEXT"],
  ["literary_style", "TEXT"],
  ["influences", "TEXT"],
  ["major_themes", "TEXT"],
  ["historical_context", "TEXT"],
  ["why_they_matter", "TEXT"],
  ["where_to_start", "TEXT"],
];

const existingAuthorColumns = db
  .prepare(`PRAGMA table_info(authors)`)
  .all()
  .map((column) => column.name);

for (const [name, type] of authorColumns) {
  if (!existingAuthorColumns.includes(name)) {
    db.exec(`
      ALTER TABLE authors
      ADD COLUMN ${name} ${type}
    `);
  }
}

db.transaction = function transaction(callback) {
  db.exec("BEGIN");

  try {
    const result = callback();

    db.exec("COMMIT");

    return result;
  } catch (error) {
    try {
      db.exec("ROLLBACK");
    } catch (_) {}

    throw error;
  }
};

module.exports = db;
