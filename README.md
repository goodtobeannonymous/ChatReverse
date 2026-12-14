# ChatReverse — Dual Website Repository

Two static websites run from one GitHub Pages repository:

- Classic website: https://goodtobeannonymous.github.io/ChatReverse/
- Editorial portal: https://goodtobeannonymous.github.io/ChatReverse/portal/

## Structure
- `/index.html`, `/styles.css`, `/app.js`: classic website
- `/portal/index.html`, `/portal/portal.css`, `/portal/portal.js`: new portal
- `/assets/`: shared release manifest, favicon and screenshot assets
- `/portal/assets/`: portal-local icon and favicon
- `/.github/workflows/`: release manifest refresh workflow

## Features
- Responsive layouts and mobile navigation
- Cross-navigation between both websites
- Classic and portal editions/download information
- Manifest-validated GitHub APK release links
- Real app screenshot gallery in the portal
- Creator links for Zobayer Hasan

## Upload
See `UPLOAD-GUIDE-BN.md`. Upload the extracted files into the existing repository. Do not delete the existing `assets/screenshots/` directory; it contains the 23 real app screenshots referenced by the websites.

This is a static website package, not the Android app's build source.
