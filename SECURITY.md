# ChatReverse Website — Security Notes

## Controls included

- A restrictive Content Security Policy is declared in the HTML: scripts, styles, images and fonts are same-origin; network connections are limited to `https://api.github.com`; frames, objects, forms and base URLs are blocked.
- JavaScript and CSS are external files. There are no inline scripts, style tags, style attributes or inline event-handler attributes.
- No GitHub token, password, private key, signing secret or other credential is stored in the website.
- GitHub API calls are anonymous, read-only GET requests with credentials omitted.
- The API endpoint and repository are fixed in local JavaScript; no visitor-controlled URL is fetched.
- API response values are inserted with safe DOM APIs (`textContent`, `createElement` and `replaceChildren`), not `innerHTML`.
- APK URLs are checked for HTTPS and the expected GitHub repository release-download path before being assigned to download buttons.
- External new-tab links use `noopener noreferrer`; the page has a restrictive referrer policy.
- Mobile overflow safeguards prevent accidental horizontal scrolling and keep content responsive.
- Text selection, context-menu and copy actions are discouraged as casual-copy deterrents only; they are not security controls and can be bypassed.
- The page does not collect form input or send visitor data to a backend.

## Important limitations

- GitHub Pages does not let repository owners configure arbitrary HTTP response headers such as `Strict-Transport-Security`, `X-Frame-Options`, `Permissions-Policy`, `X-Content-Type-Options`, or a header-based CSP.
- A CSP declared with a meta element cannot provide every header-only directive, notably `frame-ancestors` and `sandbox`. Use a hosting provider or CDN/proxy that supports response headers if those controls are required.
- Copy blocking cannot prevent screenshots, browser developer tools, disabling JavaScript/CSS, reading page source, or copying data from network responses. It can also reduce accessibility; it is not intellectual-property protection.
- CSS overflow clipping reduces accidental horizontal scrolling but cannot guarantee identical rendering in every browser/device. Test on real phones and desktop browsers.
- The live counter checks at most the first 100 public releases per request. It reports APK asset-download counts, not unique people or confirmed installations.
- Public unauthenticated GitHub API requests have rate limits. If the limit is reached, release statistics and verified direct-download links are temporarily unavailable.
- This is a static code review and hardening pass, not a penetration test or a guarantee that the site is unhackable.

## Protect the GitHub repository and release pipeline

1. Enable 2FA or passkeys on the GitHub account.
2. Use least-privilege access; do not give collaborators unnecessary admin/write permissions.
3. Protect the default branch with pull-request review and restrict direct pushes where practical.
4. Review GitHub Actions permissions; grant only the minimum permissions each workflow needs.
5. Pin third-party Actions to full commit SHAs and keep dependencies minimal.
6. Keep APK signing keys and passwords in GitHub Actions secrets, never in HTML, JavaScript, repository files, or website config.
7. Publish APKs only through the intended release workflow and verify release assets before announcing them.

## Download-count meaning

The count is GitHub's APK asset-download count, not unique people or confirmed installs. It does not require a personal access token.


## Social links and privacy presentation
- The Facebook and Instagram links point to creator-supplied profile URLs. Other social icons are intentionally non-destination placeholders and do not send visitors to third-party sites.
- The privacy section distinguishes app-side local chat processing from this static website's public GitHub release lookup.
- Feature descriptions are product summaries; verify them against the shipped app build before publishing any future feature changes.
