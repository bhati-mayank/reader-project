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
3. Verify the email from your inbox (or open the development link shown locally).
4. Log in, then pick genres, authors, and moods.
5. Get a recommendation.
6. Open its details.
7. Give it 👍 or 👎 and optionally explain why.
8. Get another recommendation and see the ranking adapt.
9. Use Skip to move past a book without changing preference scores.

## Storage

The app still uses SQLite and keeps the schema in `db/schema.sql`. The database file is generated as `db/reader.db` on first run.

Authentication hashes passwords with Node's built-in `crypto.scrypt`, so no native `bcrypt` package is required.

The included database is intentionally not shipped; startup seeds a clean demo catalog.

## Account sign-in setup

Copy `.env.example` to `.env` and keep `.env` private. Email/password accounts require a one-time email verification before login. Accounts created before verification was added must verify on their next login; they can request a fresh link from the login page. Reset links are single-use and expire after one hour; verification links expire after 24 hours. Local development without SMTP returns a local-only link in the app so the flow can be exercised without sending mail. For production, set `SESSION_SECRET` to a random value of at least 32 characters and `APP_URL` to the deployed HTTPS origin.

### Gmail email delivery

The app uses Gmail SMTP by default. Set `SMTP_USER` to the mailbox address, create a Google App Password for that account, and put it in `SMTP_PASS`. Use `EMAIL_FROM` as the same mailbox unless Gmail has authorized another sender. Google applies daily sending limits, so Gmail is suitable for a small app or development rather than high-volume production mail.

### Google sign-in

Create a Google OAuth web client and set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. Add this exact redirect URI to the client:

```text
http://localhost:3000/auth/google/callback
```

For deployment, set `APP_URL` to the public HTTPS origin and register `${APP_URL}/auth/google/callback` as another redirect URI. Google sign-in is free to use, but requires the OAuth client credentials.

Apple sign-in is deferred for the free setup. Apple lists the standard Developer Program membership at USD 99 per year (local pricing and eligible fee waivers can vary): [Apple membership](https://developer.apple.com/programs/).

### Phone sign-in

Phone sign-in uses Twilio Verify. Set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_VERIFY_SERVICE_SID`. In a Twilio trial, SMS can only be sent to destination numbers verified in the Twilio console and trial usage is limited; ongoing SMS is paid. Phone numbers must use E.164 format, such as `+14155552671`. Users verify a number during sign-up or from the phone sign-in setup section on the login page.

SMS code requests are limited to three per IP per 15 minutes, in addition to the shared authentication rate limit. Do not commit `.env` or paste provider credentials into chat.
