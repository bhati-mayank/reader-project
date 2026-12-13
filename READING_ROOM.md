# Reader: a connected reading room

The design moves away from repeated bordered panels toward an editorial reading surface, keeping the existing palette, typefaces, content and plain HTML/CSS/JavaScript stack.

- Home's introduction and discovery routes share a continuous layout with quiet rules and a clearer hierarchy.
- The catalogue presents book-shaped covers on an open shelf. Metadata and TBR actions sit beneath each cover; hover and keyboard focus give the cover a subtle lift. Mobile uses two columns. Small result sets retain sensible cover sizes.
- Desktop filters sit in the page margin. The mobile Apply drawer retains its clear surface and existing behavior.
- Authors and regions read as open indexes. Dossiers use typography, section spacing and fine rules instead of nested cards. Saved books use the same visual rhythm.
- Long book and author pages have an accessible section guide. It highlights the current section, keeps that link in view, moves focus on navigation and restores a section after refresh. Motion respects the reduced-motion preference.

`public/reading-room.css` holds the shared visual composition. `public/reading-flow.js` supplies the dossier guide; the six page templates load the shared styles. No backend, database, API implementation, account flow or search/filter implementation changed.

## Verification

- Reviewed home, Books, book details, Authors, author details, Regions, TBR, login, signup, forgotten-password and reset-password at 360, 390, 768, 1280 and 1920 px, logged in and logged out: 110 route/state/width checks. Existing authenticated account-form redirects remain in place.
- No horizontal document overflow or default-blue links were found. The section guide intentionally scrolls within its own horizontal navigation area.
- Exercised mobile Country filtering with Apply, empty search results, long saved-book titles, section navigation, focus placement, current-section indication and refresh restoration.
- All 52 existing tests passed, along with database and recommendation checks. JavaScript/inline-script parsing and `git diff --check` passed.
- Account and saved-list review used disposable in-memory fixtures without `.env`. The live site was used for read-only visual checks. Physical devices, other browser engines and an actual OS reduced-motion preference switch were not tested.

Refresh the browser to see the design; no server restart is required.
