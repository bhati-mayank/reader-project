# Reader Project V2

A personalized book recommendation app built on Express and **Node's built-in SQLite (`node:sqlite`)**.

This version removes native npm dependencies (`better-sqlite3` and `bcrypt`) so Windows users do not need Visual Studio C++ Build Tools just to install the project.

## Requirements

- Node.js 22.5+ (Node 24 is fine)
- npm

## Run

```bash
npm install
npm start
```

Then open:

http://localhost:3000

## Useful commands

```bash
npm test
npm run seed
npm run test:recommend
```

## First demo

1. Open the app.
2. Create an account with an email and an 8+ character password.
3. Pick genres, authors, and moods.
4. Get a recommendation.
5. Open its details.
6. Give it 👍 or 👎 and optionally explain why.
7. Get another recommendation and see the ranking adapt.
8. Use Skip to move past a book without changing preference scores.

## Storage

The app still uses SQLite and keeps the schema in `db/schema.sql`. The database file is generated as `db/reader.db` on first run.

Authentication hashes passwords with Node's built-in `crypto.scrypt`, so no native `bcrypt` package is required.

The included database is intentionally not shipped; startup seeds a clean demo catalog.
