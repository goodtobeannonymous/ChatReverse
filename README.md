# ChatReverse Official Website

Static, responsive GitHub Pages website for ChatReverse.

## Publish
Upload the contents of this folder to the repository's GitHub Pages publishing branch (the same branch/path currently serving the site). Keep the `assets` folder structure unchanged.

## Files
- `index.html` — clean landing page
- `screenshots.html` — full screenshot gallery
- `styles.css` — responsive styling
- `script.js` — mobile navigation and direct APK download actions
- `assets/screenshots/` — original app screenshots
- `assets/release-manifest.json` — supplied release metadata

## APK downloads
The three buttons link directly to the verified APK assets in the official GitHub Releases:
- Lite 2.2.4: `chatreverse-lite-v2.2.4.apk`
- Standard 2.3.0: `chatreverse-standard.apk`
- Pro 2.4.3: `chatreverse-pro.apk`

The buttons target a hidden iframe so the landing page remains open while the browser starts the download. The browser may still apply its normal download/security prompts.
