# Security

## Download safely

- Download ChatReverse APKs only from the official GitHub Releases page linked from the project website.
- Compare the downloaded APK's SHA-256 checksum with the checksum published for that exact release.
- Do not install APKs whose origin or checksum you cannot verify.

## App data

The supplied Standard 2.3.0 source documentation describes local-first storage and no `INTERNET` permission in its Android manifest. The supplied Lite source documentation also describes WebView restrictions and local archive handling. This is source-documentation context, not an independent audit of every APK.

Conversation exports can contain sensitive personal information. Keep your device protected and avoid sharing exported chat files publicly.

## Reporting an issue

Open a GitHub issue in the official repository and include:
- Edition and version.
- Android version and device model.
- Steps to reproduce the issue.
- Relevant logs or screenshots, after removing private conversation content.

Never attach private chat exports, signing keys, passwords, or personal data to a public issue.

## Verification limitations

A SHA-256 checksum detects accidental or deliberate file changes relative to the published checksum. It does not establish that an APK is benign. This documentation does not claim a penetration test, malware certification, or independent security audit.
