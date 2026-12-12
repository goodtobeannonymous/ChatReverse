# ChatReverse Official Website — Hardened Static Edition

Upload all five files (`index.html`, `styles.css`, `app.js`, `SECURITY.md`, and this `README.md`) to the root of the GitHub Pages website repository, replacing the previous site files.

Enable Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

The site fetches public release metadata from `goodtobeannonymous/ChatReverse` without a token. No GitHub credential belongs in this site. Read `SECURITY.md` for the included controls and GitHub Pages header limitations.

The app repository must be public for the browser-based live release API integration to work anonymously. GitHub download counts are APK asset-download counts, not unique visitors or confirmed installations. The page checks at most 100 published releases per request.

The layout includes mobile-first overflow safeguards for narrow phones and desktop widths. Text selection, context-menu and copy actions are discouraged in the UI; these are deterrents only, not protection against browser developer tools, screenshots, network inspection, or source inspection.

This is a static security-hardening pass, not a penetration test or a guarantee of complete security.
