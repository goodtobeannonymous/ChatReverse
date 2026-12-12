# ChatReverse Website — Security Notes

## Security changes included
- Externalized JavaScript and CSS so the page can use a restrictive same-origin Content Security Policy.
- Content Security Policy: scripts and styles only load from this site; API connections are limited to `https://api.github.com`; plugins, objects and form submissions are blocked.
- No GitHub token, password, private key, signing secret or other credential is stored in the website.
- GitHub API calls are anonymous, read-only GET requests with credentials omitted.
- API endpoint and repository are fixed in the local JavaScript; no visitor-controlled URL is fetched.
- Release information is inserted using safe DOM APIs (`textContent` / `createElement`), not `innerHTML`.
- External new-tab links use `noopener noreferrer`.
- Referrer policy is restricted.
- API-provided download links are accepted only when they use HTTPS and an expected GitHub download hostname.
- Mobile horizontal overflow is clipped and key grid/flex children can shrink to avoid unintended side-scrolling.
- Text selection, context-menu and copy events are discouraged as casual-copy deterrents only; they are not security controls and can be bypassed.
- The page does not collect form input or send visitor data to a backend.

## Important GitHub Pages limitation
GitHub Pages is static hosting and does not let a repository owner configure arbitrary HTTP response headers such as `Strict-Transport-Security`, `X-Frame-Options`, `Permissions-Policy`, or a header-based CSP. The CSP in `index.html` is a meta policy. Inline style attributes were removed so the strict `style-src 'self'` policy does not block the site’s own styling. The unsupported `X-Content-Type-Options` meta declaration was removed; that protection requires an HTTP response header. For strongest header-level protection, put a CDN/proxy such as Cloudflare in front of the custom domain and configure security headers there, or use a host that supports response headers. Do not assume an `_headers` file is applied by GitHub Pages.

## Protect the GitHub repository and release pipeline
1. Keep the website repository public only if you intend the site source to be public; never commit secrets.
2. Enable 2FA or passkeys on the GitHub account.
3. Use least-privilege access; do not give collaborators unnecessary admin/write permissions.
4. Protect the default branch with pull-request review and restrict direct pushes where practical.
5. Review GitHub Actions permissions; set workflow `permissions` to the minimum required (often `contents: read`, and only grant release-write permission to the release job that needs it).
6. Pin third-party Actions to full commit SHAs and keep dependencies minimal.
7. Keep APK signing keys and passwords in GitHub Actions secrets, never in HTML, JavaScript, repository files, or website config.
8. Publish APKs only through the intended release workflow and verify release assets before announcing them.

## What the download counter means
It reads public GitHub release metadata. The count is GitHub's asset-download count, not unique people or confirmed installs. It does not require a personal access token. Public unauthenticated GitHub API requests have rate limits; if the limit is reached, the site shows a temporary unavailable message and the release link remains usable.
