# ChatReverse Official Website — Professional Feature & Privacy Edition

Upload all five files (`index.html`, `styles.css`, `app.js`, `SECURITY.md`, and this `README.md`) to the root of the GitHub Pages website repository, replacing the previous website files.

Enable GitHub Pages: **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**.

## What's updated
- Preserves the existing ChatReverse Aurora/glass design, hero, phone mockup, release panel and direct APK download flow.
- Expands the product showcase to 15 responsive feature cards.
- Adds a prominent on-device privacy section and clarifies that core chat processing works offline after installation.
- Adds a multi-column creator footer with Explore, Resources and social links. Facebook and Instagram link to the creator profiles supplied for this site; other social icons are visual placeholders until their URLs are available.
- Keeps mobile overflow safeguards and the restrictive same-origin Content Security Policy.
- Keeps anonymous, read-only GitHub release API requests and validates APK links before enabling direct download buttons.

## Privacy wording
The app privacy statement describes chat-file handling inside ChatReverse. The website itself connects to GitHub to retrieve public release information and provide downloads; this does not upload visitors' chat files. Keep the app's published privacy policy aligned with its actual implementation and permissions.

GitHub download figures are APK asset-download counts, not unique visitors or confirmed installations. The page checks up to 100 published releases per request.
