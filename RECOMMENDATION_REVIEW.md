# Recommendation review

Phase 2 uses only Reader's catalogue, saved interests and account-owned reactions. The ranking combines author interest × 2, genre interest × 3, mood interest × 2 and a temporary present-mood tag match × 4. A negative interest lowers the rank. Rated books are excluded; an **Another book** skip lasts for the current session; **Not now** hides a book for 30 days and can be restored from the temporarily hidden books list; dislike is a stored negative reaction. These actions do not alter TBR or reading checkpoints.

The first choice is the strongest profile match, with a specifically documented lighter-effort work allowed to lead when its score is within three points of the highest score. It is called a comfortable choice only when both that effort note and a positive profile match exist. A stretch requires a specific challenging or demanding reading note and another author. A surprise requires a different genre from the lead choice and a usable description. Missing choices are omitted. A present-mood or effort filter without supported remaining books falls back to available matches with an explicit notice.

The "Why this one?" list comes from the same matched author, genre, mood and effort fields used in selection. Generic repeated difficulty copy is ignored for effort. Today’s mood and effort are temporary; saved genre, author and mood selections live separately from the scores that feedback changes. Existing accounts without a saved-selection record retain their previously visible positive interests as the starting selection. For those legacy accounts, the old schema cannot perfectly distinguish an interest selected by hand from one learned before this change.

## Fixed scenarios

| Reader case | Expected result | Test |
| --- | --- | --- |
| Mystery interest with a clear accessible work and a demanding work | Comfortable choice and evidence-backed stretch | `test/recommendation.test.js` |
| Present Dark mood | Only Dark-tagged choices where available, with the match explained | `test/recommendation.test.js` |
| Lighter effort request | Only books with a specific accessible/approachable note; generic boilerplate is excluded | `test/recommendation.test.js` |
| Sparse history | An honest starting point without a fabricated personal match | `test/recommendation.test.js` |
| A genre-divergent work | A surprise with a distinct genre and a usable description | `test/recommendation.test.js` |
| Skip, 30-day deferral, dislike | Session-only, time-limited account-owned and stored negative exclusions remain distinct | `test/recommendation.test.js`, `test/recommendation-api.test.js` |
| Edit saved interests after feedback | The explicit selection changes without erasing the feedback contribution | `test/recommendation-api.test.js` |

The isolated Chrome check in `test/reading-browser.cjs` exercises cold start, preference selection, temporary filters, keyboard choice selection, a failed load and retry, skip, Not now/undo and later restore, dislike, Back and refresh on the actual page. It checks horizontal overflow at 360, 390, 768, 1280 and 1920 px. Run it locally with Chrome installed using `node test/reading-browser.cjs`.

## Limits

- Effort evidence is sparse and uneven across the catalogue. Reader does not infer a level from length, genre or a generic difficulty sentence.
- These are rule-based choices from editorial metadata and the reader's own history. There is no collaborative filtering or claim that Reader knows a reader's taste before they provide signals.
- A surprise is a different genre from the lead choice, not a claim of randomness or a guarantee of novelty to that reader.
