// Applies NSS icons, security settings and signing to the generated Capacitor Android project.
// Run after `npx cap add android`. Safe to run more than once.
import { cpSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const android = process.argv[2] || join(root, 'android');
const main = join(android, 'app/src/main');
const read = p => readFileSync(p, 'utf8');
if (!existsSync(join(main, 'AndroidManifest.xml'))) throw new Error('No Android project. Run "npx cap add android" first.');
const version = JSON.parse(read(join(root, 'package.json'))).version;

cpSync(join(root, 'android-res'), join(main, 'res'), { recursive: true });
// The template's own vector artwork would otherwise remain in the package.
for (const f of ['res/drawable-v24/ic_launcher_foreground.xml', 'res/drawable/ic_launcher_background.xml']) rmSync(join(main, f), { force: true });

function edit(file, label, marker, pattern, replacement) {
  let text = read(file);
  if (text.includes(marker)) return;
  if (!pattern.test(text)) throw new Error(`Android template changed: could not apply "${label}" to ${file}`);
  writeFileSync(file, text.replace(pattern, replacement));
}

const manifest = join(main, 'AndroidManifest.xml');
// Google backup is allowed for one folder only: the copy the app has already encrypted with the unit's password.
edit(manifest, 'backup limited to the encrypted copy', 'android:fullBackupContent="@xml/nss_backup_rules"', /android:allowBackup="true"/,
  'android:allowBackup="true"\n        android:fullBackupContent="@xml/nss_backup_rules"\n        android:dataExtractionRules="@xml/nss_data_extraction_rules"\n        android:usesCleartextTraffic="false"\n        android:requestLegacyExternalStorage="true"');
edit(manifest, 'tools namespace', 'xmlns:tools=', /<manifest xmlns:android="http:\/\/schemas.android.com\/apk\/res\/android"/,
  '$& xmlns:tools="http://schemas.android.com/tools"');
edit(manifest, 'drop exact alarm permission', 'SCHEDULE_EXACT_ALARM', /<\/manifest>/,
  '    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove" />\n</manifest>');
// Android 10 and older need this to save the protected copy in Documents.
edit(manifest, 'storage permission on old Android', 'WRITE_EXTERNAL_STORAGE', /<\/manifest>/,
  '    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="29" />\n    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />\n</manifest>');

const only = '<include domain="file" path="cloud-backup/" />';
const xml = '<?xml version="1.0" encoding="utf-8"?>\n';
writeFileSync(join(main, 'res/xml/nss_data_extraction_rules.xml'),
  `${xml}<data-extraction-rules>\n    <cloud-backup>\n        ${only}\n    </cloud-backup>\n    <device-transfer>\n        ${only}\n    </device-transfer>\n</data-extraction-rules>\n`);
writeFileSync(join(main, 'res/xml/nss_backup_rules.xml'), `${xml}<full-backup-content>\n    ${only}\n</full-backup-content>\n`);

const styles = join(main, 'res/values/styles.xml');
edit(styles, 'navy behind the system bars', '@color/nss_window', /(<style name="AppTheme\.NoActionBar" [^>]*>\r?\n)/,
  '$1        <item name="android:windowBackground">@color/nss_window</item>\n');
edit(styles, 'plain splash screen', '@color/nss_splash', /(<style name="AppTheme\.NoActionBarLaunch" [^>]*>\r?\n)/,
  '$1        <item name="windowSplashScreenBackground">@color/nss_splash</item>\n        <item name="windowSplashScreenAnimatedIcon">@drawable/nss_splash_blank</item>\n        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>\n');

const gradle = join(android, 'app/build.gradle');
const build = Number(process.env.GITHUB_RUN_NUMBER || 0) + 1000; // always above the old debug builds (1)
edit(gradle, 'version code', `versionCode ${build}`, /versionCode \d+/, `versionCode ${build}`);
edit(gradle, 'version name', `versionName "${version}"`, /versionName "[^"]*"/, `versionName "${version}"`);
// Shrinking is off: it has not been device-tested with the Capacitor plugins.
edit(gradle, 'release shrinking', 'minifyEnabled false', /minifyEnabled true/, 'minifyEnabled false');
edit(gradle, 'release signing', 'NSS_KEYSTORE_PATH', /    buildTypes \{\n        release \{\n/,
  `    signingConfigs {
        release {
            def ks = System.getenv("NSS_KEYSTORE_PATH")
            if (ks) {
                storeFile file(ks)
                storePassword System.getenv("NSS_KEYSTORE_PASSWORD")
                keyAlias System.getenv("NSS_KEY_ALIAS")
                keyPassword System.getenv("NSS_KEYSTORE_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
`);
console.log(`Android project configured: version ${version} (${build}).`);
