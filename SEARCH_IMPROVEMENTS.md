# Search and interaction improvements — 13 December 2026

## Existing functionality retained

| Page | Existing functionality inspected |
| --- | --- |
| Home / Books | Text search, accent normalization, genre/mood choices, incremental display, surprise discovery, TBR actions, browse context links. |
| Book details | Breadcrumbs, retry display, editorial content and TBR controls. Older inline details included related-book discovery. |
| Authors | Name/place/biography search, result counts and 48-author pages. |
| Author details | Dossier sections and the author's book list. |
| Regions | Region → country → author browsing, counts, book links and history navigation. |
| TBR | Per-account saves, removal, random roll, loading/error states and notices. |
| Account forms | Login, signup, forgotten-password and reset forms, validation and account navigation. |
| Preferences | Existing genre, mood and author selection controls. |

## Implemented in four stages

1. Server-side catalogue query with parameterized values, fixed sorting allowlist and 24-book pages. Updated every `/api/books` consumer. Regions uses a compact book index instead of downloading all descriptions/profiles; related books are ranked and limited on the server. Five query tests initially passed alongside the existing suite.
2. Books uses full-library totals, Previous/Next, combinable genre/mood/region/country/author filters, removable chips, Clear all, and URL state. Desktop filters have collapsible searchable groups in a bounded panel. Mobile uses a bottom drawer with draft choices, Apply, cancel/Escape, focus containment and focus return. Surprise still samples across the full matching result set, rather than only the visible page. Added an HTTP contract test.
3. Shared search controls supply a 220 ms delay, explicit clear button, Enter/Escape handling and accent/case normalization. Added global region/country search with region labels, searches within country/author lists, saved TBR titles/authors, long author book lists and long preference lists. Existing Authors search and pagination remain in place.
4. Added TBR Undo after successful saves/removals, focus restoration, hover/focus feedback, loading placeholders, retry displays and reduced-motion handling. Notices pause dismissal while hovered or focused. Existing account navigation is reused on TBR.

The current palette, fonts and plain HTML/CSS/JavaScript stack are retained; no dependencies or frameworks were added. No database schema or editorial data was changed.

## Books API contract

`GET /api/books` returns `{ books, total, page, pageSize: 24, pages, sort }`.

| Parameter | Meaning |
| --- | --- |
| `q` | Text search, at most 300 characters; ignores case, diacritics and apostrophe style. Includes title, author, displayed editorial description, country, region, genres and moods. |
| `genres`, `moods` | Comma-separated option names. Matching ignores case/accents. |
| `region`, `country`, `author` | Comma-separated positive integer IDs. |
| `sort` | `title-asc` (default), `title-desc`, or `author`. Ordering has stable ID tie-breaks. |
| `page` | Positive integer, default 1. Valid out-of-range pages clamp to the final page. Empty results use page 1 and zero pages. |

Alternatives within a filter group are ORed; different groups and search are ANDed. Invalid values return JSON with status 400. Parameter values are bound, not interpolated into SQL.

`GET /api/catalog-index` supplies only IDs, titles and author/country/region IDs for regional counts and book links. `GET /api/book/:id/related` supplies at most three related IDs/titles. These preserve existing regional book lists and related-book behavior without downloading the full detailed catalogue.

## Verification

- Each stage received responsive checks at 390 px and 1280 px and test runs. Final regression covered 11 routes at both widths in both account states: 44 combinations. No horizontal document overflow or browser-blue links were found.
- Checked home, Books, book details, Authors, author details, Regions, TBR, login, signup, forgotten password and reset password. Authenticated login/signup/forgotten-password routes retain their existing home redirects.
- Exercised `Bolano` → `Bolaño` on Books, Authors, country authors and author filter options; country results retain their region label. TBR filtering preserved the saved list.
- Exercised all five filter groups together, individual chip removal, Clear all, sorting, next page, page 3 after refresh and returning from Authors with catalogue filters retained.
- Checked mobile draft choices, Apply, Escape cancellation, keyboard wrap and visible focus. Checked both adding and removing a saved book followed by Undo.
- Existing empty-search messages, result counts, pagination hiding and long-title wrapping were reviewed. Reset form display was checked without submitting a password change.
- Passed: `npm test`, `npm run test:recommend`, `npm run test:catalog` (6 tests), and auth/TBR/feedback tests (40 tests). The catalogue HTTP test also verifies searching the description actually displayed on a card.
- Inline scripts and JavaScript parse checks passed; `git diff --check` passed.

Final verification used a disposable in-memory database and a local copy without `.env`. One earlier test command ran from the project root and could invoke the pre-existing environment loader; it was stopped and rerun in the isolated copy. No `.env` contents were displayed or edited. Test mode now bypasses that loader.

## Limits

Checks used the available Chromium browser and viewport emulation. Other browser engines, physical devices, live email/OAuth/SMS providers and offline failure simulations were not verified. Reduced-motion behavior is implemented in CSS and JavaScript; a native OS preference change was not exercised. No production data was used for account or TBR interaction checks. `tmp/` and the nested old checkout were left alone.

## Country filter follow-up

The authenticated homepage also initializes preference choices. Its loader previously replaced the options with genre/mood/author data alone, leaving country and region groups empty. Both entry points now use one shared options loader that retains all five groups. Redraws update existing checkboxes instead of replacing their elements, preserving selection and focus.

Verified the exact authenticated `/?genres=Adventure` flow using a disposable in-memory account: 78 countries and 8 regions load; adding France returns The Count of Monte Cristo and The Three Musketeers. At 390 px, the country remains pending until Apply and survives refresh; the same combined filter works at 1280 px. Also checked India on the live site's signed-out Books page. Added two options-loader regression tests; all 11 catalogue tests pass. This fix changes frontend files only and needs a browser refresh, not a backend restart.
