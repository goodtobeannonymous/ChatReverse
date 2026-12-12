# Release asset upload checklist

Create three separate GitHub Releases in `goodtobeannonymous/ChatReverse`.

| Edition | Tag | Release title | APK asset |
|---|---|---|---|
| Lite | `lite-v2.2.4` | ChatReverse Lite 2.2.4 | `ChatReverse-Lite-2.2.4.apk` |
| Standard | `v2.3.0` | ChatReverse Standard 2.3.0 | `ChatReverse-Standard-2.3.0.apk` |
| Pro | `pro-v2.4.3` | ChatReverse Pro 2.4.3 | `ChatReverse-Pro-2.4.3.apk` |

For each release:
1. Choose the matching tag.
2. Add the matching title.
3. Paste the corresponding Markdown file from `releases/` into the release description.
4. Upload the matching APK using the exact asset filename in the table.
5. Upload `SHA256SUMS.txt` (or a release-specific checksum file) as an additional asset.
6. Publish the release.

Do not upload the three APKs to the source tree if GitHub Releases is being used for distribution. Keep the release assets and the source repository separate.
