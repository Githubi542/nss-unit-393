# Release checklist

## Automated

- [ ] `npm install` succeeds on Node 26.
- [ ] `npm run check` passes.
- [ ] `npm run check:syntax` passes.
- [ ] Wrangler dry-run succeeds.
- [ ] Android debug APK builds with JDK 21 and API 37.
- [ ] APK artifact exists and is non-empty.

## Browser / PWA

- [ ] Open release online once and wait for service-worker installation.
- [ ] Close browser; enable airplane mode; relaunch from home-screen icon.
- [ ] Verify Home, calendar, year, action plan, records, settings, Studio and Test Centre open offline.
- [ ] Verify saved data remains after app close/reopen.
- [ ] Update from previous release; verify cache transition and saved records.
- [ ] Confirm app opens without waiting for an update check.

## Data

- [ ] Export backup from production before any migration test.
- [ ] Import a copy into preview/test profile.
- [ ] Verify fixed numbered volunteer slots and attendance history.
- [ ] Verify reminders, year/batch plans and calendar notes survive backup/restore.
- [ ] Confirm no data-clearing code or changed storage key.

## Android

- [ ] Install debug APK on Android 11+ device.
- [ ] Test airplane-mode cold launch and warm launch.
- [ ] Test photo picker, export/share sheet, reminders and backup/restore.
- [ ] Verify APK update signature continuity for release builds.

## Production

- [ ] Confirm Cloudflare Worker identity is the existing `switch` Worker.
- [ ] Test preview URL before production.
- [ ] Configure GitHub `production` environment reviewers if desired.
- [ ] Trigger manual deploy only after all checks above pass.
- [ ] Verify `/`, `/sw.js`, `/manifest.webmanifest` and essential scripts.
- [ ] Keep the previous Worker deployment available for rollback.

- [ ] Test Discovery Hub mini-games, story, quiz and directory import/export on the target phone.
- [ ] Test notification permission and Malayalam rendering on Android.
- [ ] Test folder backup permission and confirm cloud upload is not enabled.
- [ ] Confirm original 2048×2048 PNG NSS logo is used for Studio sticker/high-resolution export.
