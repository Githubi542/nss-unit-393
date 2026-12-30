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
edit(manifest, 'no OS cloud backup of volunteer data', 'android:allowBackup="false"', /android:allowBackup="true"/,
  'android:allowBackup="false"\n        android:fullBackupContent="false"\n        android:dataExtractionRules="@xml/nss_data_extraction_rules"\n        android:usesCleartextTraffic="false"');
edit(manifest, 'tools namespace', 'xmlns:tools=', /<manifest xmlns:android="http:\/\/schemas.android.com\/apk\/res\/android"/,
  '$& xmlns:tools="http://schemas.android.com/tools"');
edit(manifest, 'drop exact alarm permission', 'SCHEDULE_EXACT_ALARM', /<\/manifest>/,
  '    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove" />\n</manifest>');

const exclude = ['root', 'file', 'database', 'sharedpref', 'external'].map(d => `        <exclude domain="${d}" path="." />`).join('\n');
writeFileSync(join(main, 'res/xml/nss_data_extraction_rules.xml'),
  `<?xml version="1.0" encoding="utf-8"?>\n<data-extraction-rules>\n    <cloud-backup>\n${exclude}\n    </cloud-backup>\n    <device-transfer>\n${exclude}\n    </device-transfer>\n</data-extraction-rules>\n`);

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
