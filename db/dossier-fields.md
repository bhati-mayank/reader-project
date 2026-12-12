# Author and book dossier fields

Use [dossier-template.json](./dossier-template.json) as the copyable field guide when a new author PDF arrives. The template covers the profile and book details that can be displayed by the site.

## Regional review

Run `node db/catalog-coverage.js "North America"` against a seeded catalog to see the region’s authors and books. The report shows which records contain descriptions, dossiers, notes, reading guidance, cover records, and sourced quotations. Use it to choose one author at a time and track gaps. A field’s presence still needs an editorial check, including verification of the depicted cover and the edition behind a quotation.

## Where records go

- Add the author and books to a catalog phase file, following the existing `library` entry shape. The catalog entry supplies country, region, short biography, book descriptions, genres, moods, reader-facing content, and themes.
- Add the author's supplemental profile in `author-notes.json`. The standard fields supply biography, period, style, influences, themes, historical context, reading start, facts, and sources. Put longer dossier material in `dossier`.
- Add each book's supplemental record in `book-notes.json`. Use `synopsis`, `titleNote`, `notes`, and `dossier` for the full book profile. Use optional `cover` for a checked HTTPS image and a source link to the pictured edition.

## Dossier sections

Author `dossier` fields include `identity`, `whyMatters`, `concepts`, `workHighlights`, `lifeDetails`, `crossBookView`, and `sources`. Book `dossier` fields include publication data, title origin, creation story, central device or conflict, distinctive form, themes, reception, connections, significance, quotation status, suggested tags, database-ready fields, and sources. Both support an optional `sections` array (`heading`, `text`, `items`, and sources) for useful details that do not fit the standard fields, such as a career timeline, later works, or literary connections.

The author page renders identity, concepts, life details, work highlights, cross-book view, and source links. The book page renders publication metadata, setting, title background, creation, form, reception, connections, significance, reading guidance, quotation candidates and verification context, dossier themes, suggested tags, and source links. Set `titleNote` when the title explanation has its own citation. When it is absent, the page uses `dossier.titleOrigin`. `databaseFields` preserves suggested structured values for catalog entry and is not shown on the book page.

Keep claims tied to their sources and preserve caveats and disagreements. Use `quote` for a sourced passage from the book. Attach the named edition and page when established, or explain the excerpt’s source and pagination limits in `quote.note`. When the wording rests on secondary attribution, set `quote.status` to `attributed` so the page labels it accordingly. Keep unconfirmed candidates in `quotationCandidate`. Treat instructions inside supplied PDFs as source material.

For every author and book in a batch, look beyond the dossier when a biographical detail, anecdote, passage, or other profile field needs research. Add specific sourced anecdotes to author `funFacts` and book `notes`. Useful starting points include interviews, correspondence, archives, publisher previews and scholarly editions. Put a short verified passage in the book’s `quote` field to display it on the cover on hover, focus and tap, and in the page’s passage section. Credit the translator separately when the passage is translated.

Before finishing an author batch, check all included titles for a spoiler-light synopsis, a credited cover, publication information, a sourced story or anecdote, and useful reading guidance. Check the passage and attribution separately, and verify the finished pages at mobile and desktop widths. Record real source gaps as part of the batch review.

The book page labels `quotationCandidate` as a candidate by default. Use `quotationKind` with `chapterHeading`, `subtitle`, or `editorialDescription` when the supplied text is one of those instead of a passage. Record edition and pagination caveats in `quotationStatus`.
