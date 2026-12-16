# Reader quality pass — 16 December 2026

This review used a disposable SQLite database and simulated accounts. It did not open or modify `db/reader.db` or `.env`. The nested `Reader-Project-V2/` checkout was excluded.

## Confirmed issues and fixes

| Page | Reproduction and cause | Fix | Verification |
| --- | --- | --- | --- |
| Trail detail (`/trails/start-with-mystery`) | At 390 and 1280 px, open a trail. The general trail hero padding leaves an oversized gap after **All trails** and another before progress. | Reduced padding for the detail hero only in `public/trails.css`. | Reviewed fresh 360, 390, 768, 1280, and 1920 px Chrome screenshots; the heading, introduction, progress, and first stop remain readable without overflow. |
| Owl companion on a answered question | Open the owl and ask about Toni Morrison. An empty status element retains its loading space between the question help and answer. | Collapse the status element only while empty in `public/companion.css`; active loading and error status retain their space. | Reviewed fresh 360, 390, and 1280 px Chrome screenshots. The answer follows the form without an empty row. |

## Journeys checked

The local Chrome browser journey covers first visit, catalogue title search and combined genre/region filters, region search and direct region URL, author and book links, trail and book navigation, Back, refresh, login return, TBR save/Roll/remove, checkpoint start/edit/clear/resume, recommendations and feedback, **Not now** and undo, and the companion workspace. It checks visitor and two-account privacy states, expired sessions, retry states, keyboard Enter and Escape, focus return from the owl, reduced motion, and horizontal overflow at 360, 390, 768, 1280, and 1920 px. Screenshots at those widths were reviewed for the home page, catalogue, regions, and trail detail, with additional book, reading, recommendation, and owl screenshots.

The Node regression suite covers signup, email verification, login, password reset and expiry, provider simulations, account ownership, catalogue responses and filters, feedback, checkpoints, trails, TBR, and recommendations. `npm test` checks the schema against an in-memory database.

## Suspicions and remaining limits

- One concurrent run of the Node suite, browser journey, and schema check hit the startup test's 15-second watchdog under load. The startup case and all 58 tests passed when the Node suite ran alone. This is a test timing suspicion, not a confirmed site failure.
- The owl can sit over text near the lower-right edge of a narrow viewport. The text remains reachable by scrolling; no blocked action was confirmed in the reviewed journeys.
- Real email delivery, Google consent, phone delivery, non-Chromium engines, and physical devices were not tested. Browser signup and reset form submission were not exercised in this pass; their server behavior is covered by isolated integration tests.
- The catalogue audit remains structural; historical claims and quotations have not all been independently verified. The owner trial of all four editorial trails remains the formal Phase 3 acceptance step.
- A distinct finished state, clear undo, rating edits, trail completion, source-grounded chapter discussion, and saved reading projects remain planned expansions, not defects in this pass.
