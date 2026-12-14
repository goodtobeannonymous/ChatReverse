# ChatReverse website structure

- `/` — Main Portal website (the existing portal design, unchanged except for the requested hero screenshots and navigation).
- `/classic/` — Previous Classic website, retained with its own CSS, JavaScript and assets.
- `/portal/` — Compatibility redirect to `/` for old links.

The main portal hero uses:
- `assets/screenshots/Screenshot_20261207-194634.jpg` (Home)
- `assets/screenshots/Screenshot_20261207-194648.jpg` (Statistics)

The shared app icon is `assets/chatreverse-app-icon.png`. The Classic site has its own copy at `classic/assets/chatreverse-app-icon.png`.

Basic selection/drag/context-menu friction is enabled on the main portal. This is not DRM or a security boundary; browser developer tools and screenshots remain possible.
