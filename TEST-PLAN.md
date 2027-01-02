# NSS Unit 393 — release gaps and verification plan

**App version:** 1.2.0 (2 January 2027)  
**Status:** Repository-ready integration candidate; device and live-deployment certification still outstanding.

## Implemented in this candidate

- Existing NSS app and data model retained, including the stable key `nss393-unit-v1` and legacy migration behavior.
- Offline-first service worker: cache-first navigation, background refresh, required-asset integrity during upgrade, and old-cache fallback. An incomplete offline update does not replace the previous working cache.
- Online update check moved out of initial startup; it runs after first render and only when online.
- Large logo converted from 2.4 MB PNG to approximately 143 KB WebP; source PNG retained in the archive.
- Four NSS colour appearances: blue/white, blue/black, red/white, red/black, plus device preference. Motion respects reduced-motion settings.
- Test Centre removed from primary navigation and placed in Settings.
- Expanded Date Atlas: selected Indian/international observances, educational context, service ideas, original reflective lines, and a factual news-report draft builder.
- Current build toolchain: Node 26.15.0, Capacitor core/Android/CLI 9.2.1, compatible plugin versions pinned in package.json, Java 21, Android SDK API 37, Wrangler 4.177.0 and esbuild 0.28.2. CI reads the exact Node version from `.node-version`.
- GitHub validation, Android debug APK build and manual-only Cloudflare production deployment workflows.
- Architecture, data preservation, editorial and release documentation.

## Not claimed as completed

| Area | Current status |
|---|---|
| Automatic AI object removal | Not implemented; manual clone/cover remains the available approach. |
| Full professional multi-track video editor | Not implemented. Current tools are local browser/WebView workflows. |
| Native MP4 encoder | Not implemented; WebM/MediaRecorder availability varies by WebView/device. |
| Cloud backup / multi-device shared database | Not implemented. Local backups remain the data-transfer mechanism. |
| Official complete NSS Geetham lyrics | Not included; only the supplied Malayalam phrase is retained. |
| Official year-specific NSS calendar | Not claimed; annual themes and local programme details must be verified with official sources. |
| Production-signed APK | Not generated; release signing requires a secure owner-controlled keystore. |

## Mandatory tests before production

1. Run GitHub validation workflow on the new repository.
2. Run the Android debug APK workflow and install the artifact on the target Android 11 device.
3. Open the PWA online once, wait for the service worker to install, close it, enable airplane mode and cold-launch from the installed icon.
4. Verify Home, Calendar, Full Year, Action Plan, Studio, Records, Settings, Date Atlas and Test Centre offline.
5. Import a copy of a representative backup into a test profile and verify volunteers, fixed numbered slots, attendance, diary, documentary, records, tasks, batch plans and reminders.
6. Test an update from the previous PWA build while online, then repeat the offline cold-launch test.
7. Test photo export, collage, slideshow, WebM render, native share sheet and reminders on the actual phone.
8. Deploy only to a Cloudflare preview first; confirm the Worker identity and origin before production promotion.
9. Configure the GitHub `production` environment approval policy and Cloudflare secrets; trigger the manual deployment workflow only after all tests pass.

## Data safety

- Keep `nss393-unit-v1` unchanged.
- Do not use `localStorage.clear()` or delete IndexedDB as a troubleshooting shortcut.
- Keep the Android application ID `in.nssunit393.app` and release signing certificate unchanged for APK updates.
- Do not commit real volunteer data, backup JSON, API tokens, `.env` files or signing keys.

## Release decision

This ZIP has passed static preflight, JavaScript syntax parsing, JSON parsing and ZIP integrity checks. The Android APK, live Cloudflare preview, real offline cold-start and data round-trip are not certified until run on GitHub Actions and the target phone.


## Discovery Hub manual tests
- Open Discover while offline after one successful cache install; verify all panels load.
- Complete each mini-game and quiz; close/reopen app and confirm progress remains.
- Play the branching story and verify the learning outcome is respectful and non-stigmatising.
- Add/edit/delete directory entries, attach a permitted photo, export/import JSON, and verify parent-child layout.
- Test notification permission on Android 13+ and web HTTPS; verify notification settings can be denied without breaking the app.
- Verify the notification body supports Malayalam text and Android uses its configured notification-channel sound.
- Test local-folder auto-backup only on a browser supporting the File System Access API; test denied/revoked permissions.
- Confirm no cloud upload occurs in this release.


## Editorial and location manual tests
- Open NSS guide and verify logo/badge explainer, official NSS and revised-manual source links, and non-endorsement disclaimer.
- In News, Writing, Documentary and Diary, choose Kerala → Malappuram → each of the seven prefilled taluks; verify local body, locality, ward and venue remain editable.
- Choose another Kerala district; verify taluk can be typed manually and no incomplete dropdown is presented as exhaustive.
- Save/edit a diary entry with structured location; confirm existing legacy location text remains intact.
- Generate a report with blank facts; verify it uses a placeholder and does not invent people, quotes, numbers or outcomes.
- Try Official with a non-government URL; it must downgrade to Unverified. Try Official with an HTTPS `.gov.in` or `.nic.in` reference; it may show Official, but editor still must verify the specific claim.
- Try Unit-confirmed without the human review checkbox; it must downgrade to Draft.
- Select a non-curated language; verify the app explicitly says manual-authored mode and does not substitute an English/Malayalam/Hindi text body as a translation.
- Test local words in the terminology field with a fluent speaker and preserve dialect/context rather than forcing literal translations.

## Still needs a real phone (1.2.0)
APK compile on GitHub, install, icon/splash, notification permission and delivery, each export button (share sheet), restore from file, offline launch, Play Protect behaviour, smoothness of the opening animation on a low-cost phone, the Back button, screen edges (status and navigation bars), the Documents safety copy and the update check.
