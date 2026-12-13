# Reader Project V2

A personalized book recommendation app built on Express and **Node's built-in SQLite (`node:sqlite`)**.

This version removes native npm dependencies (`better-sqlite3` and `bcrypt`) so Windows users do not need Visual Studio C++ Build Tools just to install the project.

## Requirements

- Node.js 22.5+ (Node 24 is fine)
- npm

## Run

```bash
npm ci
npm run setup:local
npm start
```

Then open:

http://localhost:3000

## Useful commands

```bash
npm test
npm run test:auth
npm run seed
npm run test:recommend
```

## First demo

1. Follow **Local email/password demo** below, then open the app.
2. Create an account with an email and an 8+ character password.
3. Verify the email from your inbox (or open the development link shown locally).
4. Log in, then pick genres, authors, and moods.
5. Get a recommendation.
6. Open its details.
7. Give it 👍 or 👎 and optionally explain why.
8. Get another recommendation and see the ranking adapt.
9. Use Skip to move past a book without changing preference scores.

## To-be-read list and Roll

Signed-in readers can add or remove books from the catalog, recommendation, or book page using **Add to TBR** / **Remove from TBR**. Home shows a short preview; **TBR** opens the full list at `/tbr`.

**Roll a book** picks one saved book with equal probability. Repeated picks are possible, and rolling does not remove a book or change recommendations, preferences, or reading history. Each account has its own persistent list; an empty list cannot be rolled. Startup creates the `user_tbr` table for existing installations.

Run `npm run test:tbr` to check saves, duplicate prevention, account isolation, random-pick membership, empty lists, and persistence using a disposable database. The existing schema, recommendation, and account tests remain available as `npm test`, `npm run test:recommend`, and `npm run test:auth`.

## Storage

The app still uses SQLite and keeps the schema in `db/schema.sql`. The database file is generated as `db/reader.db` on first run.

Authentication hashes passwords with Node's built-in `crypto.scrypt`, so no native `bcrypt` package is required.

The included database is intentionally not shipped; startup seeds a clean demo catalog.

## Account sign-in setup

Copy `.env.example` to `.env` in the project directory and restart Reader after changes. Set `APP_URL` to the exact browser origin, including the port when applicable. Use the same hostname throughout the flow. Keep `.env` outside version control and use your local environment or deployment secret settings for credentials.

### Local email/password demo

Run `npm run setup:local` before the first start. It creates an ignored `.env`, enables verification links on the local screen, binds the server to localhost, and generates a persistent session secret. It preserves an existing `.env`. Restart Reader after changing configuration, and open **http://localhost:3000** consistently.

After signup, choose **Open local verification link**, confirm the email on that page, and then log in. For an existing unverified account, log in with its existing password to obtain the local verification link, or use **Resend verification email**. Local mode does not send an email; real delivery requires the SMTP configuration below.

Set `DEV_AUTH_LINKS=true` and leave SMTP credentials blank. Use `APP_URL=http://localhost:3000` and open that address on the machine running the app. Reader returns a development link after signup or a reset request. It only returns links for loopback requests to the configured loopback origin, and setting this flag binds the app to localhost by default. Keep this flag disabled on shared and deployed instances.

Email/password accounts require email verification before their first sign-in. Older accounts keep their passwords and reading data. They can sign in with their existing password to request verification or use **Resend verification email**. Verification links expire after 24 hours. Reset links for verified accounts expire after one hour. Both are single-use. A successful password reset ends existing signed-in sessions.

A fixed `SESSION_SECRET` lets sessions survive an app restart. Reader generates a temporary secret when this value is blank in development.

### Gmail email delivery

1. Enable 2-Step Verification for the Gmail account and create a Google App Password if available for that account.
2. Set `SMTP_USER` and `EMAIL_FROM` to the Gmail address and set `SMTP_PASS` to the App Password. The example uses `smtp.gmail.com`, port `465`, and `SMTP_SECURE=true`.
3. Restart Reader and sign up with an inbox you control. Open the verification email, confirm the address, and log in. Use **Forgot your password?** to check reset delivery separately.

Gmail sending limits apply. Check spam and confirm the configured sender is allowed if mail does not arrive.

### Google sign-in

1. Configure the OAuth consent screen, add test users if the app is in Testing, and create an OAuth client of type **Web application**.
2. Register `http://localhost:3000/auth/google/callback` as an **Authorized redirect URI** for local development. For deployment, also register the public HTTPS origin followed by `/auth/google/callback`.
3. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, then restart Reader.

New accounts can use Google sign-in with a Gmail or managed Google Workspace address. For an existing Reader account, first sign in to Reader and choose **Link Google sign-in**. Select the Google account with the same email address. Previously linked Google accounts can continue to sign in. Apple sign-in remains deferred. [Apple Developer Program membership](https://developer.apple.com/programs/)

### Phone sign-in

1. Create a Verify service in Twilio. Set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_VERIFY_SERVICE_SID`, then restart Reader.
2. Verify your Reader email first. From the login page select **Set up phone sign-in**, enter your Reader email and password, and use an international E.164 number such as `+14155552671`.
3. Finish enrollment in the same browser that requested the code. To use the enrolled number, select **Sign in with phone code** and finish in the same browser.

Twilio trials can send only to destination numbers verified in the Twilio console. Ongoing SMS is paid. Reader limits code sends to three per IP in 15 minutes.

### Deployment

Set `NODE_ENV=production`, configure SMTP, use the public HTTPS origin for `APP_URL`, and set a stable random `SESSION_SECRET` of at least 32 characters. If TLS terminates at a reverse proxy, set `TRUST_PROXY` to the exact trusted proxy IPs or CIDRs and configure that proxy to overwrite incoming forwarded headers. Reader uses the forwarded scheme for secure cookies and the client address for rate limiting. Keep the SQLite database on persistent storage.

Run `npm run test:auth` for local integration tests with simulated Google and Twilio responses. Test deliveries and provider consent separately with locally configured credentials.
