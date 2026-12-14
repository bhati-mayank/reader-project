# Phase 3 handoff and later expansion list

## Release review — 14 December 2026

The four Literary trails meet the agreed engineering scope: an author route, theme route, entry-point route, and regional route. Each has an intended reader, ordered books, a specific reason and connection for every step, an alternative, and linked factual context. The routes are public; reading checkpoints remain account-owned. A trail count means books with a checkpoint, not books completed.

All 17 linked source pages for the four routes opened during this review. The citations for *The Big Sleep* and *Near to the Wild Heart* were replaced with publisher pages that directly support their blurbs. The short trail copy was checked against the linked book context; the connections between books remain Reader's editorial interpretation. The local browser journey passed in Chrome and Edge, including signed-out discovery, login return, book-to-book and trail return links, checkpoint progress, expired-session and failed-request states, logout privacy, keyboard actions, and 360, 390, 768, 1280, and 1920 px layouts. All 57 Node regression tests passed sequentially, and the schema check passed with an in-memory database. These checks used disposable accounts and databases, never `db/reader.db`.

**Formal owner acceptance remains:** read the four routes and their alternatives, then use one trail with your own account: open a book, save a checkpoint, return to the trail, leave the site, and return. Report any editorial or usability issue before marking Phase 3 complete. This is the only release criterion that cannot be performed with a simulated account.

## Deferred feature expansions

These are possible later projects, not defects in the agreed Phase 1–3 scope. Work through them one at a time after deciding the behavior and acceptance test.

| Order | Area | Expansion and decision to make |
| --- | --- | --- |
| 1 | Reading checkpoints | Add a distinct **finished** state with finish, undo finish, and restart actions. Decide whether finishing archives the last position or leaves it editable. Keep it account-owned and separate from TBR. This should precede any claim that finished books are excluded from recommendations or that trails show completion. |
| 2 | Literary trails | Add explicit trail participation and completion only if readers need it. Define start, leave, complete, undo, and whether an alternative counts as a step. Store trail state separately from checkpoints so leaving a trail does not erase a book's place. Decide whether trail choices influence recommendations; they currently do not. |
| 3 | Literary trails | Grow and rotate the edited trail collection across authors, genres, themes, and regions. Keep stable trail slugs and existing return links, with source review and spoiler checks for every new route. A rotating featured set can change discovery without removing a route a reader started. |
| 4 | Reading checkpoints | Offer Undo after clearing a checkpoint and consider revision checks for edits from two devices. Decide how long a deleted position can be restored and how concurrent edits should be resolved. |
| 5 | Recommendations | Let readers review, edit, or undo a book rating and its reason. Define how an edited reaction adjusts interest scores and when a previously rated book can appear again. Preserve account isolation. |
| 6 | Recommendations | Decide whether **Another book** should remain a session skip or become a persistent dismissal. Keep it distinct from 30-day **Not now** and a dislike, with clear recovery when the available set is exhausted. |
| 7 | Reading checkpoints | Consider edition-specific resume links or percentage progress only after reliable edition and length data exists. The current chapter/page/section checkpoint must not imply a precise percentage or open book text that Reader does not provide. |

The no-cost Phase 4 Reader guide now uses the current checkpoint and trail behavior. None of these expansions is a prerequisite for catalogue and app guidance. Source-grounded chapter discussion and saved custom reading projects remain separate follow-up work.
