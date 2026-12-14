# Reader product roadmap

Planning baseline: Sunday, 13 December 2026, Asia/Calcutta. Development starts Monday, 14 December. Dates below are working estimates assuming roughly 15–20 focused hours a week, including review and catalogue work. They are not delivery guarantees. If a phase misses its completion criteria, move subsequent dates instead of lowering quality or starting another feature.

## Working agreement

Build one product feature at a time. Catalogue enrichment is the only parallel track. Complete a small, useful feature thoroughly before expanding its scope. A phase may have several internal weekly milestones, but the next phase starts only after the current one passes its release review.

Aim for about 60% of time on the current feature, 25% on catalogue enrichment and 15% on quality/review. Monday–Thursday: current feature; Friday: tests and usability fixes; Saturday: a bounded catalogue batch; Sunday: review, buffer and a short progress log. End each week with something visible to demonstrate, even if it is a milestone inside a longer phase.

Keep the current palette, fonts and plain HTML/CSS/JavaScript stack. Preserve existing search, filters, account behavior, TBR saves and Roll. Leave the TBR redesign unscheduled until the owner develops its direction. Do not read or edit `.env`; ignore `tmp/` and the nested old checkout. Use isolated data for automated and account-interaction tests.

## Current foundation

- Source catalogue tracker records 864 seeded books and 443 authors. North America has received the deeper editorial pass; Latin America is the next enrichment track. Source-linked quotation coverage does not itself establish textual verification.
- Accounts, catalogue search and server pagination, combined filters, basic preferences/recommendations, TBR/Roll and the reading-room presentation already exist.
- Recent country-filter and startup problems show why every feature needs signed-in and signed-out checks, refresh/back checks and meaningful regression tests.
- There is no assumption that Reader has usable full text for every catalogue book. Dossiers and synopses are insufficient for reliable chapter-level explanations.

## Phase schedule

| Phase | Dates | Finished outcome | Release criteria |
| --- | --- | --- | --- |
| 1. Reading checkpoints | 14–27 Dec 2026 | A reader can mark a current book, save a chapter/page/section, record an edition when known and resume from their checkpoint. This lives on book pages/account reading context without redesigning TBR. | Account isolation, save/edit/clear, restart persistence and mobile usability work. Edition/page ambiguity is explicit; no invented progress percentage. Existing features pass regression review. |
| 2. Better recommendations | 28 Dec 2026–17 Jan 2027 | Improve the existing engine with present-mood/effort preferences, useful feedback reasons and explanations of why a book fits. Offer a comfortable choice, a stretch and a surprise where the catalogue supports them. | Explanations reflect actual ranking signals. Cold-start and sparse-history cases work; skip, dislike and “not now” are distinct. Results are evaluated against a fixed reader-scenario set. No collaborative-filtering promise without enough real usage data. |
| 3. Literary trails | 18–31 Jan | Four carefully edited routes through books, with an intended audience, order, connection between steps and alternatives. Cover an author, theme, entry-level journey and regional journey. | Every step has a specific reason and sourced context. Readers can follow progress using checkpoints. Returning to a trail and moving between book pages preserves context. |
| 4. Reading companion | No-cost guide implemented; source-grounded discussion still to scope | The dedicated guide locates real books, authors, genres and trails, explains Reader features, and links signed-in readers to their own TBR and checkpoints. Edited trails and author dossiers supply existing starting routes. A later pilot can answer narrow, source-grounded reading questions for supported books. | The deterministic guide uses no paid model calls, validates questions, keeps personal data account-owned, and states chapter limits. Before discussion is offered, agree on usable source material and test evidence locations, spoiler boundaries, uncertainty, privacy, failure recovery, and spending limits. |
| 5. Living notebook | 8–21 Feb | Private book-linked notes, short saved passages, questions and interpretations, with location references and notebook search. | Create/edit/delete and export work; notes persist and remain account-private. Editing cannot silently discard work. Existing TBR and reading checkpoints remain separate and intact. |
| 6. Reading companion expansion | 22 Feb–28 Mar (provisional) | Expand the Phase 4 pilot to a small supported set of books and more reading needs, including passage/section explanations, discussion, reading strategy, and a return-after-a-break guide. | Extend only after the pilot's evidence and spoiler evaluations pass. The correct book, edition, and checkpoint are used; unsupported material remains labelled, with no claim of chapter coverage for the whole catalogue. |
| 7. Character and timeline guides | 29 Mar–11 Apr | A position-aware relationship guide and timeline for a small number of suitable books. | Events and relationships have source locations, later material is withheld, and name ambiguity is handled. Plain text remains available alongside visual diagrams. Reuses the companion's source model rather than building a separate knowledge store. |
| 8. Reading projects | 12–25 Apr | Plan an author study, regional exploration or thematic project with a goal, book sequence, flexible pace and checkpoints. | Plans can be revised, paused and resumed without losing work. Catch-up does not punish the reader. Trails, notebook and companion context work together. Notifications are optional future work, not automatically enabled. |
| 9. Translation and edition guidance | 26 Apr–9 May | Researched comparisons for a small, useful set of books and editions. | Compare style, readability, annotations and readership using identifiable sources/excerpts. Avoid universal “best translation” claims or comparisons without evidence. |
| 10. Release buffer | 10–16 May | Resolve accumulated usability issues, check accessibility, update documentation and review what readers actually use. | No new feature starts during this buffer. Any unfinished earlier phase takes priority. |

The principal release target is the recommendation/trail/notebook/companion experience by late March. Character guides, projects and edition comparisons are later expansions and can be postponed if the core needs more work.

**14 December decision:** The owner replaced the separate “Before you begin” guide with an earlier, bounded reading companion pilot in Phase 4. Phase 6 becomes expansion of that pilot. The Phase 4 scope and downstream dates need re-estimation after Phase 3 owner acceptance. A “Not sure where to begin?” discovery flow belongs with recommendations, not the book-specific companion. The possible recommendation-data and model path is in `RECOMMENDATION_EVOLUTION.md`.

## This week and the first weekend

**14–16 December:** agree the reading-checkpoint fields and pilot flows; review current navigation/state handling; build account-owned persistence and book-page controls.

**17–18 December:** finish a usable checkpoint flow, including edit/clear, empty state, failed-save behavior and meaningful persistence/ownership tests.

**19 December:** one small Latin American dossier batch, including the books affected by those authors. Target one or two authors or roughly three to five works, adjusted to complexity and the quality of supplied dossiers. Finish the batch rather than adding many incomplete records.

**20 December:** demonstrate “start a book → save a position → leave → return and resume”; inspect mobile/desktop and record issues. This is a phase milestone, not permission to start recommendations early.

**21–27 December:** harden checkpoints, fix the review issues, complete another bounded catalogue batch and run the phase release review. Holiday availability may shift the schedule.

## Recommendation milestones

- 28 Dec–3 Jan: explicit ranking signals, feedback semantics, cold-start behavior and a fixed evaluation set.
- 4–10 Jan: explanation UI and mood/effort input; integrate real catalogue metadata without inventing missing attributes.
- 11–17 Jan: evaluate results, tune repetition/diversity, test failure states and polish the complete feature.

## Companion milestones

- 22–28 Feb: source/edition model and a small pilot corpus of texts Reader is entitled to use. Establish section boundaries, evidence locations and supported-book indicators. Decide provider, cost ceiling and handling of reader data before enabling an external service; no paid subscription or credential change is assumed approved.
- 1–7 Mar: grounded question answering with useful evidence references and explicit uncertainty; evaluate against hand-reviewed questions.
- 8–14 Mar: checkpoint-aware retrieval and spoiler controls, including adversarial tests that ask for later information. Treat spoiler protection as an evaluated behavior, not an absolute guarantee.
- 15–21 Mar: discussion, reading strategies and return-to-reading flow; notebook context is included only through an explicit reader choice.
- 22–28 Mar: test privacy/account isolation, conversation deletion/export, timeouts, retry/cancellation, spend/rate limits and the polished pilot experience. Expand book coverage only after the pilot passes review.

## Catalogue track

Continue Latin America using `db/latin-america-dossier-checklist.md` and the North America editorial standard. Work through coherent author batches as dossiers arrive; research can fill genuine gaps without waiting for every dossier.

Every completed batch should have work-specific spoiler-free descriptions, meaningful author context, supported anecdotes, historical nuance, clearly attributed short quotations where verifiable, and a source/edition record. Mark unknown, disputed or edition-dependent details openly. More books are useful only when the added records meet this standard.

As product features need metadata, enrich the current batch with reading challenges, entry points, connections, spoiler boundaries and edition identifiers where supported. Do not postpone catalogue work until the AI phase, or turn all existing records into a new blocking migration.

Track authors/works completed, unresolved evidence gaps and reusable metadata added. Keep book IDs stable and test repeat seeding and existing saves. Revisit North America for actual errors; avoid reopening it as an endless polish project. Re-estimate regional completion after the first two timed Latin American batches rather than promising a date for all 59 existing authors.

## Definition of done for every phase

1. The agreed reader journey works end to end, including empty, loading and failure states; refresh, Back and restart preserve the appropriate state.
2. Account ownership and privacy are checked for every new stored item. Existing features remain functional.
3. Check 390 px and 1280 px throughout development; before release check 360, 390, 768, 1280 and 1920 px, relevant account states, keyboard operation and reduced motion.
4. Appropriate regression tests pass. Test the behavior that could fail, not a duplicate of the implementation.
5. No known critical/high-severity defects, data loss, misleading evidence claims or unresolved spoiler-boundary failures in the supported pilot scope. Record minor issues with a decision and owner instead of quietly ignoring them.
6. The owner tries the finished feature, documentation and limitations are updated, and the phase is explicitly marked complete. If it fails this review, remain in that phase and move the dates.

“Finished to a high standard” means a complete, reliable agreed scope. It does not mean adding every possible variant before shipping.

## Candidate feature: literature quizzes

The owner proposed a quiz section for playful literary discovery. Keep it as a candidate phase until its place in the schedule is agreed; the dated phases above stay unchanged for now. A good first release would offer short, replayable rounds drawn from the edited catalogue: authors and works, places and literary history, story-behind-the-story facts, and connections between books. Each answer should reveal a brief explanation and a link to the relevant book or author. Provide difficulty choices and a mix of question formats, such as multiple choice, ordering and matching, without depending on unreviewed generated facts.

Use verified source records for every question and answer. Attribute quotations accurately; omit quote-based questions when the wording or edition cannot be confirmed. Label sensitive material, keep general discovery quizzes spoiler-free, and allow book-specific questions only within the reader's saved checkpoint. A daily round can rotate through the reviewed bank, while region and author rounds can grow alongside catalogue enrichment. A quiz result may lead to a book suggestion or TBR action. A first release needs enough reviewed questions to avoid obvious repetition, accessible keyboard play, clear explanations, and a useful result screen. Streaks, rankings and public competition can wait until there is evidence readers want them.

The natural scheduling candidate is after Literary trails: checkpoints and curated catalogue paths would already exist, while the quizzes could make those paths more inviting. Adding a two-week phase there would shift every later target by about two weeks, so revise dates only when this priority is confirmed.

## Candidate feature: Did you know?

The owner proposed a small, interactive fact or story reveal. Start with a quiet “Did you know?” invitation on the home page and a contextual trigger on relevant book or author pages. Activating it opens one short, edited anecdote: a surprising fact, a story behind a work, a literary connection, or a useful historical detail. Include a clear source and a link to explore the related book or author. Offer “Another story” without immediately repeating the same item. Keep the reveal dismissible, keyboard accessible and comfortable on mobile; respect reduced-motion preferences.

Draw from reviewed catalogue notes rather than generating claims at display time. Use a spoiler label and the saved reading checkpoint when a fact reveals plot; general home-page reveals stay spoiler-free. Sensitive stories should carry a brief content label. A first release should use a small bank of especially strong, verified items, with a quality review of each card. The feature can grow as Latin American and later catalogue batches are edited. It may share editorial material with quizzes, while the reader interaction stays distinct: one tap for a story rather than a scored round.

This is a candidate for a small phase after the first quiz release or as part of the catalogue presentation phase. Keep existing dates unchanged until its priority and scope are agreed.

## Deferred decisions

- TBR evolution: wait for the owner's ideas; preserve current saves and Roll meanwhile.
- Public profiles, social feeds, open chat/book clubs, badges and elaborate gamification: no scheduled work yet. Reconsider after the core reading experience is useful and supported.
- Broad model training, full-catalogue chapter chat and arbitrary uploaded-library ingestion: no commitment until evidence coverage, real usage, cost and data handling justify them.

## Weekly progress record

Use four short entries each Sunday: product milestone demonstrated; catalogue batch completed; quality/evidence issues resolved; next week's work within the current phase. Measure successful reader journeys and trustworthy coverage alongside the amount of content added.

## Phase 1 progress — 14 December 2026

The reading-checkpoint implementation is complete and ready for owner review. A signed-in reader can start a book with no place yet, save a chapter, positive page number or named section, record an edition when known, return through **Reading** in the main navigation, edit the position, and clear the current book. Checkpoints live in an account-owned table separate from TBR, recommendation feedback and preferences. TBR saves and Roll were not changed. Book IDs remain stable.

The UI states that page numbers belong to the reader's edition, labels unknown editions as not recorded, and does not show a progress percentage. Reader stores a location reference; it does not have full book text to open at that location. Failed saves keep the unsaved form values for retry. Empty, signed-out and load-failure states have explicit messages.

Verification: the isolated API test covers ownership, validation, empty and edited checkpoints, TBR separation, and persistence across a server restart. A local Chrome browser check exercised start → save → leave → return → resume → edit → clear, keyboard Enter, signed-out views, a blocked save and preserved edits. The book page and current-books list had no horizontal overflow at 360, 390, 768, 1280 and 1920 px; 390 and 1280 px screenshots were visually reviewed. All 53 Node regression tests passed.

The owner directed work to Phase 2 after this review. A hands-on owner trial of checkpoints was not observed in this session; it remains the formal acceptance step. No known checkpoint defects remain.

## Phase 2 progress — 14 December 2026

Phase 2 was started early at the owner's direction. The implementation now offers a closest or comfortable match, an evidence-backed stretch and a genre-divergent surprise where catalogue records support them. Today’s mood and effort controls are temporary; unsupported combinations show a fallback notice. Ranking explanations come from the same matched metadata and interest signals used to select each book. Cold-start readers can request starter picks without entering preferences.

Another book remains a session skip, Not now is a separate account-owned 30-day deferral with immediate undo and a persistent restore list, and dislike remains stored feedback. Explicit interest selections are now stored separately so editing them does not erase later feedback. TBR, Roll and reading checkpoints remain separate. The fixed scenarios, ranking rules and limitations are in `RECOMMENDATION_REVIEW.md`.

Release review: all 56 Node tests, the legacy recommendation check and the local Chrome journey pass. The browser check covers cold start → saved interests → today's filters → skip → Not now/undo and restore → dislike, including keyboard choice selection, a failed request with retry, Back and refresh. The recommendation view had no horizontal overflow at 360, 390, 768, 1280 and 1920 px; 390 and 1280 px screenshots were reviewed. Phase 2 implementation and engineering release checks are complete. The owner requested completion; a separate hands-on owner trial was not observed here.

## Phase 3 progress — 14 December 2026

The owner directed work to Literary trails after the Phase 1–2 release review. Four edited routes now cover an author (Toni Morrison), a theme (travelers changed by invented worlds), a mystery entry point, and a regional journey across Mexico, Argentina, Brazil and Colombia. Each step has a specific reading reason, a connection to the next stop and a linked source for its factual context. Each route offers an alternative book. Trail definitions use title and author identities to resolve the correct stable book IDs in both existing and freshly seeded databases.

Trail pages and API responses are public; account progress is requested separately from existing private reading checkpoints. The count means “books with a checkpoint,” not “books completed.” Book links carry trail context, and book pages provide return and adjacent-step links. No separate trail-completion data is stored. A hands-on owner trial is still the formal acceptance step.

Engineering review: all 57 Node regression tests pass when run sequentially, as do the catalog schema check and the Chrome and Edge browser journeys. The browser journey covers public discovery, trail-to-book and adjacent-step navigation, sign-in return, checkpoint progress, failed progress requests with retry, logout privacy, keyboard actions, and 360, 390, 768, 1280 and 1920 px layouts. Mobile and desktop trail screenshots were reviewed. The remaining release check is the owner's hands-on reading of the four editorial routes and use of a trail with their own account.

The final Phase 3 engineering and source review, owner trial steps, and ordered list of later checkpoint, recommendation, and trail expansions are in `PHASE3_HANDOFF.md`. The owner trial remains the formal acceptance step before Phase 4 begins.
