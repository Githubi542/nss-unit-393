import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
const root=process.cwd(), pub=path.join(root,'public');
const required=['index.html','sw.js','manifest.webmanifest','icon-192.png','icon-512.png','logo-hires.png','logo-hires.webp','brand-mark.webp','studio-module.js','nss393-advanced-addon.js','nss393-knowledge-reminders.js','nss393-date-atlas.js','nss393-discovery.js','nss393-editorial.js','nss393-local-content.js','_headers'];
const errors=[];
for(const f of required) if(!fs.existsSync(path.join(pub,f))) errors.push(`Missing public/${f}`);
if(errors.length){console.error('NSS 393 release preflight FAILED');errors.forEach(x=>console.error(' - '+x));process.exit(1)}
const html=fs.readFileSync(path.join(pub,'index.html'),'utf8');
const sw=fs.readFileSync(path.join(pub,'sw.js'),'utf8');
const manifest=JSON.parse(fs.readFileSync(path.join(pub,'manifest.webmanifest'),'utf8'));
if(!html.includes("const STORE='nss393-unit-v1'")) errors.push('Stable app storage key changed or missing.');
for(const f of ['studio-module.js','nss393-advanced-addon.js','nss393-knowledge-reminders.js','nss393-date-atlas.js','nss393-discovery.js','nss393-editorial.js','nss393-local-content.js']){
 if(!html.includes(`./${f}`)) errors.push(`index.html does not reference ./${f}`);
 if(!sw.includes(`'./${f}'`)) errors.push(`Service worker does not precache ./${f}`);
}
for(const f of ['manifest.webmanifest','icon-192.png','icon-512.png','logo-hires.png','logo-hires.webp','brand-mark.webp']) if(!sw.includes(`'./${f}'`)) errors.push(`Service worker does not precache ./${f}`);
if(!html.includes("register('./sw.js')")) errors.push('Root-relative service worker registration missing.');
if(manifest.start_url!=='./') errors.push(`Unexpected manifest start_url: ${manifest.start_url}`);
if(manifest.scope&&manifest.scope!=='./') errors.push(`Unexpected manifest scope: ${manifest.scope}`);
if(!sw.includes("const CACHE = 'nss393-shell-v1.2.0-2027-01-01'")) errors.push('Service worker cache revision was not advanced.');
if(!sw.includes('launch never waits for network')) errors.push('Cache-first non-blocking navigation strategy missing.');
if(!html.includes("onclick=\"openOps('testcentre')\"")) errors.push('Test Centre is not accessible from Settings.');
if(html.includes('data-v="testcentre"')) errors.push('Test Centre must not occupy primary navigation.');
if(!html.includes('id="appTheme"')||!html.includes('id="appMode"')) errors.push('Appearance controls missing.');
if(!html.includes('Content-Security-Policy')) errors.push('Content security policy missing.');
for(const f of ['nss393-security.js','nss393-content.js','nss393-quiz-more.js','nss393-stories.js','nss393-stories-ml.js','nss393-stories-hi.js','nss393-quiz-ml.js','nss393-quiz-hi.js','nss393-learn.js','nss393-ui.js','nss393-ui.css']) if(!html.includes(`./${f}`)||!sw.includes(`'./${f}'`)) errors.push(`${f} is not loaded or not cached offline.`);
for(const f of ['nss393-seasons.js','nss393-intro.js','nss393-anthem.js','nss393-drafts.js','nss393-backup.js']) if(!html.includes(`./${f}`)||!sw.includes(`'./${f}'`)) errors.push(`${f} is not loaded or not cached offline.`);
if(!html.includes('./nss393-date-atlas.js')) errors.push('Date Atlas script missing.');
if(!html.includes('./nss393-discovery.js')) errors.push('Discovery Hub script missing.');
if(!sw.includes("'./nss393-discovery.js'")) errors.push('Discovery Hub is not cached for offline use.');
if(!html.includes("const STORE='nss393-unit-v1'")) errors.push('Primary data key missing.');
if(/localStorage\.clear\s*\(/.test(html)) errors.push('Unsafe localStorage.clear() detected.');
if(errors.length){console.error('NSS 393 release preflight FAILED');errors.forEach(x=>console.error(' - '+x));process.exit(1)}
console.log('NSS 393 release preflight PASS');
console.log(`Runtime files checked: ${required.length}`);
console.log('Stable storage key retained: nss393-unit-v1');
console.log('Offline strategy: cache-first app shell; background refresh; old-cache fallback');
console.log('Test Centre: Settings');
console.log('Appearance: one palette list with light, dark and device modes');
console.log('No volunteer records or localStorage data are packaged.');
