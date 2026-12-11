const session = require("express-session");

class SqliteSessionStore extends session.Store {
  constructor(db) {
    super();
    this.db = db;
    this.nextCleanup = 0;
  }

  get(sid, callback) {
    try {
      const row = this.db
        .prepare("SELECT sess, expires_at FROM sessions WHERE sid = ?")
        .get(sid);
      if (!row) return callback(null, null);
      if (row.expires_at <= Date.now() || row.sess === "null") return callback(null, null);
      callback(null, JSON.parse(row.sess));
    } catch (error) {
      callback(error);
    }
  }

  set(sid, sess, callback = () => {}) {
    try {
      const maxAge = Number(sess.cookie?.maxAge) || 24 * 60 * 60 * 1000;
      const expiresAt = sess.cookie?.expires
        ? new Date(sess.cookie.expires).getTime()
        : Date.now() + maxAge;
      if (Date.now() >= this.nextCleanup) {
        this.db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
        this.nextCleanup = Date.now() + 60 * 60 * 1000;
      }
      this.db.prepare(`
        INSERT INTO sessions (sid, sess, expires_at)
        VALUES (?, ?, ?)
        ON CONFLICT(sid) DO UPDATE SET sess = excluded.sess, expires_at = excluded.expires_at
        WHERE sessions.sess <> 'null' AND sessions.expires_at > ?
      `).run(sid, JSON.stringify(sess), expiresAt, Date.now());
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  touch(sid, sess, callback = () => {}) {
    try {
      const expiresAt = Date.parse(sess.cookie.expires);
      if (Number.isFinite(expiresAt)) {
        this.db.prepare(`
          UPDATE sessions SET expires_at = max(expires_at, ?)
          WHERE sid = ? AND expires_at > ? AND sess <> 'null'
        `).run(expiresAt, sid, Date.now());
      }
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  destroy(sid, callback = () => {}) {
    try {
      // Keep a short-lived marker so a concurrent request cannot recreate this session.
      this.db.prepare(`
        UPDATE sessions SET sess = 'null' WHERE sid = ?
      `).run(sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  clear(callback = () => {}) {
    try {
      this.db.prepare("DELETE FROM sessions").run();
      callback(null);
    } catch (error) {
      callback(error);
    }
  }
}

module.exports = SqliteSessionStore;
