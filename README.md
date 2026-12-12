# ChatReverse Official Website

This package restores the original ChatReverse website design from the supplied ZIP and applies targeted fixes without redesigning its layout or branding.

## Upload

Upload these five files to the root of the GitHub Pages website repository, replacing the existing website files:

- `index.html`
- `styles.css`
- `app.js`
- `README.md`
- `SECURITY.md`

Keep GitHub Pages configured to deploy from the intended branch and `/ (root)`.

## What changed

- Preserved the original ZIP's layout, colours, typography, hero artwork, cards, preview, release section, privacy section and footer.
- Fixed narrow-screen horizontal overflow and responsive layout edge cases.
- Removed inline styles so the strict Content Security Policy can work as intended.
- Kept the GitHub API integration anonymous and read-only.
- APK buttons now point to the verified latest APK asset URL, not the GitHub Releases HTML page. If the API cannot verify an APK, the buttons are safely disabled rather than sending visitors to a webpage.
- The copy/context-menu deterrents remain optional friction only; they are not security protection.

No GitHub token or other secret is required in the website.
