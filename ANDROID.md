# NSS Unit 393 Android APK — Capacitor package

## What this package does

This adds a native Android shell around the existing offline-first NSS 393 app. The app's HTML, CSS, JavaScript, images and service data are bundled inside the APK under Capacitor's local web origin. It does **not** merely open the Cloudflare website in a WebView. It can launch without a network connection after installation.

The same `public/` files remain the Cloudflare website/PWA source. Cloudflare deployment and APK builds are separate release channels.

### Native integrations added

- Android share sheet for app-generated downloads (backup JSON, CSV, PNG, WebM and other generated data/blob downloads). The user chooses where to save/share; this app does not upload exports itself.
- Android local notifications for dated NSS reminders, at the time you set (default 9:00 AM). Android may delay them a few minutes to save battery. Permission is asked only when you add a dated reminder or send a test. No exact-alarm permission is requested.
- Native status bar and splash-screen configuration.
- App-bundled offline files; the browser service-worker auto-update mechanism is disabled inside the APK. APK updates must be installed as newer APKs signed with the same signing key.
- Regular backup now includes the separate `nss393-local-reminders-v1` reminders collection; restore imports it when present. Older backups without this field leave current reminders unchanged.

## Important limits — an APK does not magically add missing app features

The existing app's media tools remain browser/WebView-based. This packaging does not add a professional multi-track video editor, MP4 encoder, generative object removal, background processing, or cloud sync. WebM/MediaRecorder support and maximum render sizes depend on the Android System WebView, device memory, and codecs. Large video exports can fail on a phone due to memory limits.

The folder-backup picker uses the browser File System Access API and may remain unavailable in Android WebView. Use the app's Export backup action and choose a destination in the Android share sheet instead.

## Data preservation and migration

- The app keeps its existing main localStorage key: `nss393-unit-v1`.
- Installing this APK does not automatically import website browser data. Chrome website storage and the APK's `https://localhost` app storage are separate. Before first use, export a backup from the current website, install/open the APK, then use Settings → Restore from backup. The reminder collection is now included in new format-version-3 backups.
- Do not uninstall an existing APK to update it. Install a newer build over it, using the **same application ID and signing certificate**.
- Uninstalling the APK removes its private app data. Keep periodic external backups.
- Never publish real volunteer data, backup JSON, signing keys or passwords in a public repository.

## Build on GitHub

Every push to `main` that changes the app builds the APK and publishes it under **Releases** as `v<version>` (with `SHA256SUMS.txt`). Raise `version` in `package.json` for each new release, and `APP_VERSION` in `public/index.html` with it.

1. Add the two repository secrets `ANDROID_KEYSTORE_BASE64` and `ANDROID_KEYSTORE_PASSWORD` (Settings → Secrets and variables → Actions). Key alias: `nss393`.
2. Actions → **Build NSS 393 Android APK** → **Run workflow**.
3. Download the `NSS-393-apk` artifact and install `NSS-393.apk`.

Without the secrets the workflow builds `NSS-393-TEST-ONLY.apk`, which cannot update an installed copy.

**Moving from the old debug APK (once only):** export a backup in the old app, check that the file is saved outside the app, uninstall the old app, install the signed APK, then restore the backup.

## Local build (computer with Android development tools)

Requirements: Node.js 26 LTS (Capacitor 9 requires Node 24+), JDK 21, Android Studio 2026.1.4+ + Android SDK API 37, Android platform/build tools. Then:

```bash
npm install --global npm@11
npm install
npm run build:native
npm run android:setup
npm run android:configure
npm run android:sync
npm run android:open
```

In Android Studio, wait for Gradle sync, select the `app` configuration, then Build → Build Bundle(s) / APK(s) → Build APK(s). For command line debug build:

```bash
npm run android:debug
```

Capacitor Android setup reference: https://capacitorjs.com/docs/android

## Signing and security

Every release must use the same application ID and signing key. Keep two private copies of the key and never commit it. `npm run android:configure` applies the NSS icons, version numbers and signing, turns off Android cloud backup/device transfer of app data and cleartext traffic, and removes the exact-alarm permission.

Because Android backup is off, move data to a new phone with Export protected backup → Restore.

## Android 11 compatibility

The project targets Android 8.0+ devices through Capacitor 9 (the target Android 11 device is within this range). The actual APK build and runtime still need validation on the target phone. Keep Android System WebView and Chrome updated. Test file selection, sharing, notification permission, app restart, offline launch, backup/restore, camera/photo selection, and video export before using real unit records.

## Release identity

- App: NSS Unit 393
- Package ID: `in.nssunit393.app`
- Local app origin: `https://localhost`
- Main app data key: `nss393-unit-v1`
- Reminder key: `nss393-local-reminders-v1`
- Website remains: `https://switch.nssunit393.workers.dev/`
