# NSS Unit 393 — Version 1.2.0

A consolidated, offline-first NSS Unit 393 application for the web (PWA) and Android (Capacitor). **V1 is a new release identity, not a rollback to an older V1 codebase.** It contains the complete retained feature set and additive improvements.

## New in 1.2.0 (2 January 2027)
Opening animation from the temple wheel into the NSS badge, season and special-day themes, an NSS ഗീതം page, drafts that survive closing the app, safety copies and an optional password-protected copy in Documents, Android Back and screen-edge fixes, five stories and 174 quiz questions in English, Malayalam and Hindi, and an update check. Add the anthem words to `public/nss393-anthem-words.txt`.

## New in 1.1.0 (29 December 2026)
One appearance setting, 96 quiz questions with mistake fixing, a 7-day story, reward shop, password-protected backup, notification permission check, NSS app icon, signed release builds and stronger import/page security. Tests: `npm run check` and `npm run test:e2e` (needs Python Playwright and Chrome). New quiz, story and interface text is in English.

## Start here
- `START.txt` — quick start.
- `REPO.md` — create a clean GitHub repository.
- `V1-RELEASE.md` — V1 additions and preservation notes.
- `ANDROID.md` — Android APK build and signing.
- `CLOUDFLARE.md` — Worker preview, deploy and rollback.
- `TEST-PLAN.md` — required checks and known limits.
- `docs/` — architecture, data preservation, language, locality and editorial standards.

## Included
Existing calendar, yearly planning, volunteer records, attendance, diary, documentary, creative tools, reminders, NSS discovery activities, quizzes, mini-games, NSS identity/logo guide, locality-aware writing, newspaper-style report templates, source badges, local backup and offline PWA shell.

## Compatibility anchors — do not change casually
- Browser data key: `nss393-unit-v1`.
- Android application ID: `in.nssunit393.app`.
- Cloudflare Worker name: `switch` (confirm before deployment).
- Local reminder key: `nss393-local-reminders-v1`.

## Release status
A push to `main` builds the Android app and publishes it on the repository's Releases page. Without the signing secrets it is marked a test build (see `ANDROID.md`). Checks: `npm run check`, `npm run check:syntax` and `npm run test:e2e`. The app has not been tried on a physical phone by the automated checks. No real volunteer records or backup data belong in the repository.
