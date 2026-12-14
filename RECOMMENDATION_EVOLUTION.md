# Path to stronger personal recommendations

Reader does not need to train a custom model before it can improve recommendations. Its present rules use account-owned genre, mood, and author interests, explicit feedback, session skips, 30-day deferrals, and a temporary mood/effort choice. These signals are useful but do not represent the full meaning or style of a book. A reader's TBR save or checkpoint means intent or progress, not necessarily enjoyment.

## 1. Establish a quality baseline

Keep the current rules and fixed reader scenarios as the baseline. Review examples with readers: relevance, variety, useful surprise, and whether “Why this one?” is truthful. Record which recommendations were shown before interpreting later clicks or ratings; without exposure data, feedback is biased toward books the current engine chose to display. Collect only needed account events, explain their use, and support deletion.

## 2. Add book meaning without training on readers

Use Reader's reviewed descriptions, themes, and editorial notes to create a short, approved profile for each book. A pre-trained text embedding model can turn those profiles into vectors. Precompute book vectors offline; build a temporary reader vector from books they explicitly liked and disliked, with reason-aware weighting. Blend semantic similarity with the existing ranking and retain hard exclusions for rated, skipped, and deferred books. Re-rank for variety. Keep “Why this one?” grounded in actual catalogue evidence, not a similarity score alone. Do not send private profiles to an external embedding service without a separate privacy decision.

This approach needs strong book metadata, not full copyrighted book text or a newly trained model. External sources such as Open Library can help identify editions and fill metadata gaps, but their records must be matched to stable Reader book IDs and checked before use. External catalogue metadata cannot substitute for Reader users' own taste signals.

## 3. Train a collaborative or ranking model only when justified

Once Reader has enough varied, consented interactions across readers and books, compare a trained model with the baseline and semantic hybrid. Candidate methods include matrix factorization or learning to rank; use account IDs only as controlled internal identifiers. Split evaluation by time so future interactions do not leak into training. Measure relevance and diversity, and inspect cold-start readers, niche books, negative feedback, and popularity bias. Offline scores alone are insufficient: run a controlled reader test before replacing the live ranker. Fall back to the content-based path for new readers and new books.

The trigger is evidence that the trained model helps, not an arbitrary user-count target. A public ratings dataset may help prototype an algorithm, but it does not describe Reader's readers and must not be treated as production personalization data.

References: [Google's content-based filtering guide](https://developers.google.com/machine-learning/recommendation/content-based/basics), [collaborative-filtering limitations](https://developers.google.com/machine-learning/recommendation/collaborative/summary), [candidate generation and re-ranking](https://developers.google.com/machine-learning/recommendation/overview/types), and [Open Library's API and bulk-data guidance](https://openlibrary.org/developers/api).
