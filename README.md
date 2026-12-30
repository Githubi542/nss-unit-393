# NSS Unit 393 — Version 1.1.0

A consolidated, offline-first NSS Unit 393 application for the web (PWA) and Android (Capacitor). **V1 is a new release identity, not a rollback to an older V1 codebase.** It contains the complete retained feature set and additive improvements.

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

## Honest release status
Static checks can be run with `npm run check` and `npm run check:syntax`. This archive has not been compiled into an APK, installed on the target phone, tested through a complete offline cold-start/data-restore cycle, pushed to GitHub, or deployed to Cloudflare. Those are separate release gates. No real volunteer records or backup data belong in the repository.
