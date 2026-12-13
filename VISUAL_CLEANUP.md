# Reader visual cleanup — 13 December 2026

## Findings before changes

| Page | Display problems addressed |
| --- | --- |
| Home | Oversized mobile hero; uneven section gaps; nested feature padding. |
| Books | Narrow heading beside introduction on mobile; inconsistent loading and empty spacing. |
| Book details | Navigation crowding; oversized long titles; browser-blue fallback links; uneven detail cards. |
| Authors | Excessive top space; pill-shaped logo; crowded tablet navigation; uneven card link positions. |
| Author details | Tall mobile navigation and stretched controls; inconsistent section rhythm. |
| Regions | Header inconsistency; loading gaps; uneven positions of card statistics and links. |
| TBR | Different primary navigation; inconsistent card spacing with long titles. |
| Login, signup, password reset | Excessive space before forms; inconsistent headings, controls and headers; stacked field margins. |

## Changes

Shared `public/layout.css` supplies the 4/8/12/16/24/32/48 px spacing scale, bounded content columns, wrapping, responsive navigation, card alignment, consistent control radii and state spacing. Six existing HTML files load it and share navigation groups. TBR uses the same primary navigation links while retaining its existing account flow. No JavaScript implementations, API requests, backend, database, editorial content or colour theme were changed.

## Verification

- Isolated local server using the existing application and a disposable in-memory database; no `.env` read and no real accounts or saved lists changed.
- Before/after checks: home, books, book details, authors, author details, regions, TBR, login, signup, forgot-password and reset-password at 360, 390, 768, 1280 and 1920 px, signed in and signed out (110 combinations per pass).
- Final pass: no document horizontal overflow, out-of-bounds measured headings/navigation/cards, or default-browser-blue links. Populated catalogue and author cards were awaited before measuring. Long book titles and eight saved-book fixtures exercised wrapping and grid alignment.
- Existing authenticated login/signup/forgot-password redirects to home were verified at each width; those forms are intentionally unavailable in that state.
- Also reviewed loading displays, no-match book/author searches, empty TBR, missing-book error/retry display, and invalid-login feedback. Empty searches and missing-book display received an additional five-width pass. TBR received a final ten-combination pass after preserving its original account behavior.
- Existing checks passed: `npm test`, `npm run test:recommend`, `npm run test:auth` (6), `npm run test:tbr` (1), and `node --test test/feedback.test.js` (33).
- `git diff --check` passed.

## Limits

Verification used the available Chromium browser, not physical mobile devices or other browser engines. Password reset layout was checked with a disposable invalid-token form without submitting a credential change. Live email delivery, production sessions, offline/network-failure presentation and every individual book/author record were not verified. Existing automated password-reset behavior tests passed. The ignored nested checkout and `tmp/` were left alone.
