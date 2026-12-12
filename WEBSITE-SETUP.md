# ChatReverse website update

This package adds the updated website to the existing `goodtobeannonymous/ChatReverse` repository without replacing the Android app project.

## Package layout

- `website/` — GitHub Pages site, original 23 screenshots, styles, scripts, favicon and release manifest.
- `.github/workflows/deploy-pages.yml` — a separate GitHub Pages deployment workflow. It does not replace the Android APK build workflow.

## Add it to the existing repository

1. Extract this ZIP.
2. Copy the **contents** of the extracted folder into the root of the existing `ChatReverse` repository.
3. Keep all existing Android project files and workflow files. Add `deploy-pages.yml` alongside the existing workflows.
4. Commit and push to `main`.

## Enable GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. The `Deploy ChatReverse Website` workflow will run after a push affecting `website/**` or the workflow file.
4. When the workflow succeeds, open `https://goodtobeannonymous.github.io/ChatReverse/`.

## Release status checked on 12 December 2026

All three releases are now published and visible on GitHub:

- ChatReverse Lite 2.2.4 — `https://github.com/goodtobeannonymous/ChatReverse/releases/tag/2.2.4`
- ChatReverse Standard 2.3.0 — `https://github.com/goodtobeannonymous/ChatReverse/releases/tag/2.3.0`
- ChatReverse Pro 2.4.3 — `https://github.com/goodtobeannonymous/ChatReverse/releases/tag/2.4.3`

The website edition buttons open the corresponding release page, where visitors can choose the APK asset. This avoids guessing asset filenames or linking to an unverified direct-download URL.

## What changed

- Clarifies that ChatReverse is a conversation-archive viewer, not a messaging app.
- Replaces the mock message composer with a read-only archive label.
- Matches the edition names and versions in the repository README.
- Corrects Standard's displayed size to 4.86 MB using the supplied APK manifest.
- Shows accurate release availability for Lite and Pro.
- Adds privacy/security FAQ wording without claiming every APK has been independently audited.
- Keeps the existing visual design and all 23 supplied screenshots.
- Adds the repository License link in the footer.

## Important

This package updates website files locally. It does **not** push commits, change repository settings, publish GitHub Releases, or deploy the website.
