# Reader Project V2

The [16 December quality pass](QUALITY_PASS.md) records confirmed polish fixes, browser coverage, and remaining verification limits.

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
9. Use **Another book** to move past a book without changing preference scores.

## Reader journeys

Visitors can browse the public catalog and see explanations of personal recommendations, reading checkpoints, and TBR without seeing an account's data. Feature links carry the intended destination through login. Creating an email/password account requires email verification before the first login; after verification, sign in to return to the feature. Google and phone sign-in are available only when configured.

Saved interests and recommendation feedback belong to the account. Today's mood and reading effort are temporary filters. **Another book** skips a title for the current session; **Not now** hides it for 30 days and can be undone or restored from the hidden-books list. When choices run out, Reader distinguishes session skips, temporary deferrals, and a fully rated catalogue. Starting a fresh set helps only with session skips; deferred books can be restored, while rated books remain excluded. The public catalog remains available.

Reading checkpoints are separate from TBR. From a book page, start reading without a position or edition, or save a chapter, page, or named section. The Reading page links back to each book to resume, edit, or clear the checkpoint. Reader records the place but does not provide book text or an edition-specific reading link.

Run `node --test test/reading.test.js test/recommendation-api.test.js` for account-isolation and persistence checks. If local Chrome is installed, `node test/reading-browser.cjs` exercises the signed-out and signed-in journeys, keyboard actions, failed requests, and 360, 390, 768, 1280, and 1920 px layouts.

The browser check passed in local headless Chrome and Edge with simulated accounts. It does not cover a non-Chromium browser engine, physical devices, or real email, Google, and phone delivery. If a session ends during a checkpoint save, Reader keeps the unsaved place in that browser tab for up to 30 minutes. Signing back into the same account and book restores the draft for review; it is never saved automatically. A different account cannot see it. If browser session storage is unavailable, Reader asks the reader to re-enter the place.

## To-be-read list and Roll

Signed-in readers can add or remove books from the catalog, recommendation, or book page using **Add to TBR** / **Remove from TBR**. Home shows a short preview; **TBR** opens the full list at `/tbr`.

**Roll a book** picks one saved book with equal probability. Repeated picks are possible, and rolling does not remove a book or change recommendations, preferences, or reading history. Each account has its own persistent list; an empty list cannot be rolled. Startup creates the `user_tbr` table for existing installations.

Run `npm run test:tbr` to check saves, duplicate prevention, account isolation, random-pick membership, empty lists, and persistence using a disposable database. The existing schema, recommendation, and account tests remain available as `npm test`, `npm run test:recommend`, and `npm run test:auth`.

## Literary trails

`/trails` has four edited routes: Toni Morrison, worlds that change their travelers, a mystery entry point, and four Latin American voices. Each stop explains why that book belongs, how it leads to the next, and links to a source for the factual context. An alternative book offers another way into each route. The routes are public and do not reveal checkpoint or account data.

Signed-in readers see which trail books have **reading checkpoints**. This is a count of books in progress, not a completion score. Open a book from a trail to keep a return link and adjacent trail-book links; a resume link goes straight to that book's checkpoint. If a session ends, the trail hides private progress and offers sign-in links back to the trail. The trail is an editorial suggestion, so readers may start or stop anywhere. Reader does not store a separate trail-completion record or change recommendations when a trail is followed.

`node --test test/trails.test.js` checks all four routes against a fresh catalog, public/account data separation, checkpoint ownership and restart persistence. The optional local browser check also covers trail navigation, keyboard access and responsive layouts.

## Reader companion (no model service)

The Reader owl appears on public and reading pages. Hover or focus reveals **Ask Reader**; selecting it opens a full companion workspace over the current page, with book or author context when available. Escape or Close returns focus to the owl. `/companion` remains a direct page link. The guide answers catalogue questions using live book, author, genre, mood, and trail records, with links to the exact Reader pages. For an author with an edited trail, it points to that trail. For an author with an edited cross-book dossier, it can show that existing route; otherwise it gives the available where-to-start guidance without inventing a reading order. It also explains search, TBR/Roll, checkpoints, and account actions.

Questions about *your* TBR or checkpoints use only the signed-in account. Visitors receive sign-in and sign-up links back to the companion. Submitted questions are not saved to Reader's database. The guide is deterministic and makes no external model calls or per-question charges. It does not provide free-form plot discussion, chapter explanations, custom saved projects, or guaranteed spoiler-safe answers. Reader does not hold full book text; those capabilities need reviewed source material and a separately evaluated model or editorial workflow.

`node --test test/companion.test.js` checks catalogue accuracy, missing entries, input validation, account isolation, and restart persistence on a disposable database. The browser journey also checks companion navigation, public and private answers, keyboard and responsive behavior.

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

A fixed `SESSION_SECRET` lets sessions survive an app restart. When this value is blank in local development, Reader stores a generated secret in its SQLite database so sessions still survive a restart. If the database is replaced, existing sessions end and readers must log in again.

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
