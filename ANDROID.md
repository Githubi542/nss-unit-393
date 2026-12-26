# NSS Unit 393 Android APK — Capacitor package

## What this package does

This adds a native Android shell around the existing offline-first NSS 393 app. The app's HTML, CSS, JavaScript, images and service data are bundled inside the APK under Capacitor's local web origin. It does **not** merely open the Cloudflare website in a WebView. It can launch without a network connection after installation.

The same `public/` files remain the Cloudflare website/PWA source. Cloudflare deployment and APK builds are separate release channels.

### Native integrations added

- Android share sheet for app-generated downloads (backup JSON, CSV, PNG, WebM and other generated data/blob downloads). The user chooses where to save/share; this app does not upload exports itself.
- Android local notifications for dated NSS reminders. Since the current reminder UI asks for a date but no time, notifications are scheduled for 9:00 AM device-local time. Permission is requested when a dated reminder is added. Past dates are not scheduled.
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

## Build on GitHub (suitable when you only have an Android phone)

1. Create a private GitHub repository for this source. Upload the extracted contents of this folder (not the ZIP itself). Do not upload real volunteer records or backups.
2. Open the repository's **Actions** tab and allow workflows if prompted.
3. Run **Build NSS 393 Android APK** using **Run workflow**, or push a change to `main`.
4. Open the completed workflow run and download the `NSS-393-debug-apk` artifact. Extract it and install `app-debug.apk` on the Android phone. Android may ask you to allow installation from the app you used to open the file.
5. This debug APK is for testing. It is not a stable production update channel because the GitHub runner's debug signing key may change between runs.

## Local build (computer with Android development tools)

Requirements: Node.js 26 LTS (Capacitor 9 requires Node 24+), JDK 21, Android Studio 2026.1.4+ + Android SDK API 37, Android platform/build tools. Then:

```bash
npm install --global npm@11
npm install
npm run build:native
npm run android:setup
npm run android:sync
npm run android:open
```

In Android Studio, wait for Gradle sync, select the `app` configuration, then Build → Build Bundle(s) / APK(s) → Build APK(s). For command line debug build:

```bash
npm run android:debug
```

Capacitor Android setup reference: https://capacitorjs.com/docs/android

## Production signing and updates

Before distributing a production APK, create one private release keystore and keep at least two secure backups of it. Never commit it. Configure signing with protected CI secrets or Android Studio. Every future release must use the same application ID (`in.nssunit393.app`) and the same signing key. If the key is lost or changed, Android will not install the new APK as an update over the old one; users may be forced to uninstall, which deletes app-local data.

Do not put keystore passwords or private key files in chat, source control, or a public workflow log. A production-signed release workflow is intentionally not enabled until the owner has safely established key custody.

## Android 11 compatibility

The project targets Android 8.0+ devices through Capacitor 9 (the target Android 11 device is within this range). The actual APK build and runtime still need validation on the target phone. Keep Android System WebView and Chrome updated. Test file selection, sharing, notification permission, app restart, offline launch, backup/restore, camera/photo selection, and video export before using real unit records.

## Release identity

- App: NSS Unit 393
- Package ID: `in.nssunit393.app`
- Local app origin: `https://localhost`
- Main app data key: `nss393-unit-v1`
- Reminder key: `nss393-local-reminders-v1`
- Website remains: `https://switch.nssunit393.workers.dev/`
