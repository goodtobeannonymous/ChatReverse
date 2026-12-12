# ChatReverse Official Website — Original Design, Fixed & Hardened

Upload these five files to the root of the GitHub Pages website repository, replacing the previous website files:

- `index.html`
- `styles.css`
- `app.js`
- `SECURITY.md`
- `README.md`

Enable GitHub Pages: **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**.

## Preserved design and fixes

- Keeps the existing ChatReverse Aurora/glass visual direction, page sections, copy, typography, gradients, and phone mockup.
- Keeps the ChatReverse identity and creator credit in the footer.
- Adds mobile/desktop overflow safeguards and narrow-screen layout rules.
- Uses external CSS and JavaScript, safe DOM insertion, and anonymous read-only GitHub API requests.
- The hero and main download buttons are populated with the verified APK asset URL from the latest published stable release. Clicking downloads the APK directly; it does not send visitors to the GitHub Releases page.
- If the API cannot verify an APK link, the download buttons are disabled rather than redirecting to a release page.

The app repository must be public for anonymous release metadata access. The displayed download figures are GitHub APK asset-download counts, not unique visitors or confirmed installations. The page checks up to 100 releases per request.
