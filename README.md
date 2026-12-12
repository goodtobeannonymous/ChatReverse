[README.md](https://github.com/user-attachments/files/36261363/README.md)
# ChatReverse

**Revisit every conversation. Relive every moment.**

ChatReverse is an Android conversation-archive viewer designed to help people revisit supported exported conversations in a familiar chat-style interface. It is not a messaging service and does not send messages.

This repository is the public home for the ChatReverse project website, release information, and links to downloadable Android APK releases.

## Editions

| Edition | Version | Release tag | Intended experience |
|---|---:|---|---|
| ChatReverse Lite | 2.2.4 | `lite-v2.2.4` | Lightweight, speed-focused edition |
| ChatReverse Standard | 2.3.0 | `v2.3.0` | Balanced everyday edition |
| ChatReverse Pro | 2.4.3 | `pro-v2.4.3` | More feature-rich, more resource-intensive edition |

Feature availability differs by edition. Consult the matching release notes and the app itself for the exact capabilities included in each build.

## What ChatReverse does

ChatReverse is intended for viewing supported conversation exports locally on an Android device. Depending on the edition and version, the project includes or has documented:

- Importing supported exported conversation files.
- Reading messages in a chat-style conversation viewer.
- Participant identification and chronological conversation browsing.
- Local archive and app-preference storage.
- Conversation statistics and activity visualizations.
- Themes and interface customization.
- Launcher icon choices in supported editions.

Supported file formats and import limitations can differ between builds. Do not assume every format is supported in every edition. Refer to the corresponding release notes and in-app import options.

## Download

Download APK files only from the official GitHub Releases page:

**https://github.com/goodtobeannonymous/ChatReverse/releases**

Use the release matching the edition and version you want. The website is:

**https://goodtobeannonymous.github.io/ChatReverse/**

### Install on Android

1. Open the official release page on your Android device.
2. Choose the correct edition and download its APK asset.
3. Open the downloaded APK and follow Android's installation prompts.
4. Only install APKs you intentionally downloaded from a source you trust.

Android may ask you to allow installation from the browser or file manager used to open the APK. Review that permission carefully and disable it again if you no longer need it.

## Verify an APK with SHA-256

Each release should publish a SHA-256 checksum. After downloading an APK, calculate its SHA-256 hash and compare it with the value in `SHA256SUMS.txt` attached to the same release.

On Windows PowerShell:

```powershell
Get-FileHash .\ChatReverse-Standard-2.3.0.apk -Algorithm SHA256
```

On Linux:

```bash
sha256sum ChatReverse-Standard-2.3.0.apk
```

On macOS:

```bash
shasum -a 256 ChatReverse-Standard-2.3.0.apk
```

The hash must match exactly. A matching checksum confirms that the file is byte-for-byte identical to the file used to generate that checksum; it does not by itself prove that an app is safe or that its publisher is trustworthy.

## Privacy and data handling

The supplied Standard 2.3.0 Android source documentation describes an offline-first design, local archive/preferences storage, no account requirement, and no `INTERNET` permission in its manifest. The supplied Lite source documentation also describes local-only storage and WebView/network restrictions.

These statements describe the supplied source documentation and should not be interpreted as an independent security audit of every APK in every edition. Review the permissions shown by Android before installing. Do not import conversation exports unless you are comfortable storing that information on your device. Imported chat exports may contain private information about you and other people.

## Compatibility

The supplied Standard 2.3.0 source project specifies Android 6.0 (API 23) as its minimum SDK and Android 15 (API 35) as its target SDK. The supplied Lite source documentation also describes API 23 as its minimum. The exact compatibility of each published APK should be checked against the APK metadata and release testing; do not assume the same compatibility for every edition without verifying it.

Keep Android System WebView or Chrome updated where the app uses Android WebView.

## Releases and versioning

- Lite `2.2.4` — lightweight edition.
- Standard `2.3.0` — balanced edition.
- Pro `2.4.3` — feature-rich edition.

See [`releases/`](releases/) for the prepared release descriptions. See [`SHA256SUMS.txt`](SHA256SUMS.txt) for checksums calculated from the three APK files supplied for this publication.

## Repository layout

```text
.
├── README.md
├── CHANGELOG.md
├── SECURITY.md
├── PRIVACY.md
├── SHA256SUMS.txt
├── releases/
│   ├── LITE-v2.2.4.md
│   ├── STANDARD-v2.3.0.md
│   └── PRO-v2.4.3.md
└── website/
    └── (GitHub Pages site files)
```

## Project status

This repository provides the official project information and APK distribution links. The presence of a release description or checksum is not a substitute for a full Android build, signing-certificate review, malware scan, compatibility test, or independent security audit.

## Maintainer

Designed and developed by **Zobayer Hasan**.

## License

A repository license has not been specified in this README. Add a `LICENSE` file with the license you choose before describing the project as open source. Do not assume that public visibility alone grants permission to reuse, modify, or redistribute the code.
