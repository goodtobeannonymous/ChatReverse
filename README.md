# ChatReverse Official Website — Edition & Creator Update

This package updates the existing ChatReverse website while preserving the Aurora Glassmorphism direction and the existing GitHub Pages project.

## Files
- `index.html` — website structure, edition cards, real screenshot gallery, creator footer.
- `styles.css` — responsive styling and icon/card treatments.
- `app.js` — verified edition links, GitHub release counters, and fallback behaviour.
- `assets/favicon.svg` — repository ChatReverse mark.
- `assets/release-manifest.json` — verified Lite, Standard and Pro release metadata.
- `SECURITY.md` — security notes.

## Verified editions (repository checked 13 Dec 2026)
- Lite 2.2.4 — 4.81 MB — `ChatReverse-Lite-2.2.4.apk`
- Standard 2.3.0 — 4.86 MB — `ChatReverse-Standard-2.3.0.apk`
- Pro 2.4.3 — 10.81 MB — `ChatReverse-Pro-2.4.3.apk`

The edition download buttons point directly to the APK release assets, not the GitHub release overview page. The JavaScript validates every asset URL against the expected HTTPS GitHub repository path before enabling it.

## Existing screenshot assets
The repository already contains 23 original app screenshots under `assets/screenshots/`. Keep that folder when copying these files into the repository. The gallery uses six of those original screenshots and does not generate fake app screens.

## Creator links
- Facebook: https://www.facebook.com/Zobayer1706
- Instagram: https://www.instagram.com/hey.zobayer/
- GitHub: https://github.com/goodtobeannonymous

Only these destinations are linked. No unconfirmed YouTube, X, Telegram or LinkedIn URLs have been invented.

## Deploy
Copy the package contents into the existing `goodtobeannonymous/ChatReverse` repository root, replacing only the website files. Do not delete the Android project, workflows, release files, or `assets/screenshots/` folder. Commit and push to the configured GitHub Pages branch/workflow.

## Notes
- GitHub's anonymous API can be rate-limited. If that happens, the three verified edition cards remain available using the repository manifest; only live counters become unavailable.
- Download counts are GitHub APK asset-download counts, not unique users or confirmed installs.
- The site connects to GitHub for public release metadata. This is separate from local chat processing inside the Android app.
