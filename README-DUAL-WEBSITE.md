# ChatReverse — dual website repository

This package keeps **both websites in one GitHub repository and one GitHub Pages deployment**.

## URL layout

- Existing / classic website (kept at repository root): `https://goodtobeannonymous.github.io/ChatReverse/`
- New reference-inspired portal: `https://goodtobeannonymous.github.io/ChatReverse/portal/`

Both sites link to each other. The classic site's navigation includes **New portal**; the new portal has **Classic website** links.

## What is included

- Root `index.html`, `styles.css`, `app.js`: your existing classic website, with only cross-navigation links added.
- Root `.github/workflows/`: existing release metadata workflow retained.
- Root `assets/`: existing app icon, favicon and release manifest retained.
- `portal/`: the new responsive ivory / forest-green / muted-gold website inspired by the supplied Al-Istiqamah screenshots. It includes an editorial serif display style, mobile navigation, scroll reveal, feature milestones, editions, app details, FAQ, creator footer and safe manifest-driven APK links.
- `portal/assets/`: copies of the existing app icon and favicon so the portal works as a self-contained subfolder.

## IMPORTANT: preserve existing app screenshots

The supplied source ZIP did not contain `assets/screenshots/`, although the classic site's HTML references screenshots in that folder. Before replacing repository files, **keep the existing `assets/screenshots/` folder from your current GitHub repository**. Do not delete it. The reference screenshots supplied in chat are design references for Al-Istiqamah, not ChatReverse app screenshots, so they are not presented as app screenshots here. The new portal uses an original CSS-built app interface illustration until real ChatReverse screenshots are added.

## Safest GitHub update method (recommended)

1. Open `https://github.com/goodtobeannonymous/ChatReverse`.
2. Download a fresh backup of the repository, or create a branch named `dual-website-update`.
3. Extract this ZIP on your device/computer.
4. Upload/commit the extracted package contents to the **existing `main` branch** (or test branch first), keeping the folder structure exactly as it is.
5. If GitHub asks whether to replace files, replace matching website files, but preserve the repository's existing `assets/screenshots/` directory and any other assets not present in this ZIP.
6. Keep GitHub Pages configured to deploy from `main` / root (or preserve the current Pages source if it already deploys the root). Do not create a second Pages workflow or change the custom domain settings.
7. After deployment, open both URLs above. Test navigation, APK buttons, mobile menu and social links.

## How to upload from GitHub website

- Repository → **Add file** → **Upload files**.
- Upload the extracted files and folders (including the `portal` folder and `.github` folder).
- Commit to `dual-website-update` first if you want a safe preview. Check the two URLs using GitHub Pages after enabling Pages for that branch if desired. When verified, merge the branch into `main`.
- If uploading through the browser is awkward on Android, GitHub's web editor can create folders by typing a path such as `portal/index.html`, but uploading the complete ZIP's contents on a PC is easier.

## Before going live

- Confirm that the `assets/release-manifest.json` edition versions and APK filenames are current. The portal validates download URLs against the official `goodtobeannonymous/ChatReverse` repository before enabling buttons.
- Add current ChatReverse app screenshots to `assets/screenshots/` and then optionally build a real screenshot gallery in `portal/`.
- The `release-manifest.json` included here is the cached manifest from the provided source ZIP (Lite 2.2.4, Standard 2.3.0, Pro 2.4.3); refresh it if newer releases exist.

## Creator links

- Facebook: https://www.facebook.com/Zobayer1706
- Instagram: https://www.instagram.com/hey.zobayer/
- GitHub: https://github.com/goodtobeannonymous

No build step is required. This is a static GitHub Pages site.
