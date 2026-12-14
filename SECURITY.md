# ChatReverse Website — Security Notes

## Current controls
- A restrictive meta Content Security Policy blocks by default and allows only same-origin scripts, styles, images and manifest requests. No external fonts, icon kits, analytics or third-party scripts are required.
- JavaScript and CSS are external files. No inline scripts, inline event handlers or style attributes are used.
- No GitHub token, password, private key or signing secret is included in frontend files.
- The browser reads only the fixed same-origin `assets/release-manifest.json` path with credentials omitted.
- No visitor-controlled URL is fetched.
- Manifest values are inserted with safe DOM APIs (`textContent`, `createElement`, `replaceChildren`), not `innerHTML`.
- Edition download controls begin disabled and are enabled only after validating HTTPS, the exact `github.com` host, the expected repository release-download path and the expected APK filename.
- The latest-download control points directly to the validated APK asset whose version matches `latest_release.version`.
- Release-note links are separately validated against the official repository release-tag path.
- External links opened in new tabs use `noopener noreferrer`.
- Mobile layout includes overflow safeguards and reduced-motion support.
- The website does not collect visitor emails or send visitor data to a backend.

## Download behaviour
If the manifest cannot be fetched, parsed or validated, APK buttons remain disabled. A stale manifest may still show its last refreshed counts; the page displays the manifest refresh date. Counts are GitHub asset-download totals, not unique visitors, installs or people.

## GitHub Pages limitations
GitHub Pages does not allow repository owners to configure every HTTP security header. A CSP meta element cannot provide header-only protections such as `frame-ancestors` and `sandbox`. Use a host or CDN/proxy with response-header configuration if those are required. This project has not undergone a penetration test and is not guaranteed to be unhackable.

## Workflow
The scheduled workflow uses GitHub Actions' built-in `GITHUB_TOKEN` to refresh the manifest. Grant only the minimum `contents: write` permission required for that workflow. Do not put credentials in website code. Review third-party Actions and pin them to full commit SHAs before adopting a stricter supply-chain policy.

## Privacy claims
The website's release metadata refresh is separate from the Android app's local chat processing. Review the privacy documentation and implementation of each exact app edition before making stronger claims about permissions, network access, analytics or data retention.
