const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');

const dbPath = path.join(__dirname, 'reader.db');
const db = new DatabaseSync(dbPath);

db.exec('PRAGMA foreign_keys = ON');

const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
db.exec(schema);

db.transaction = function transaction(callback) {

  db.exec('BEGIN');

  try {

    const result = callback();

    db.exec('COMMIT');

    return result;

  } catch (error) {

    try {
      db.exec('ROLLBACK');
    } catch (_) {}

    throw error;
  }

};

module.exports = db;
