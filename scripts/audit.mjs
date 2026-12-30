import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd(), pub=path.join(root,'public');
const pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
const manifest=JSON.parse(fs.readFileSync(path.join(pub,'manifest.webmanifest'),'utf8'));
const cap=fs.readFileSync(path.join(root,'capacitor.config.ts'),'utf8');
const html=fs.readFileSync(path.join(pub,'index.html'),'utf8');
const sw=fs.readFileSync(path.join(pub,'sw.js'),'utf8');
assert.equal(pkg.name,'nss393-app');
assert.equal(pkg.version,'1.1.0');
assert.match(cap,/appId:\s*'in\.nssunit393\.app'/);
assert.match(html,/const STORE='nss393-unit-v1'/);
assert.doesNotMatch(html,/localStorage\.clear\s*\(/);
assert.match(sw,/nss393-shell-v1\.1\.0-/);
assert.equal(manifest.name,'NSS UNIT 393');
for (const icon of manifest.icons) assert.ok(fs.existsSync(path.join(pub,icon.src.replace(/^\.\//,''))),`Missing manifest icon ${icon.src}`);
for (const m of html.matchAll(/<(?:script|link|img)[^>]+(?:src|href)=["']\.\/([^"'#?]+)["']/g)) {
  const rel=m[1];
  assert.ok(fs.existsSync(path.join(pub,rel)),`Missing HTML local asset: ${rel}`);
}
const core=sw.match(/const CORE_ASSETS = \[([\s\S]*?)\];/);
assert.ok(core,'Service worker core list missing');
for (const m of core[1].matchAll(/["']\.\/([^"']+)["']/g)) {
 const rel=m[1];
 assert.ok(fs.existsSync(path.join(pub,rel)) || rel==='','Missing precache asset: '+rel);
}
for (const f of ['QA.json','ANDROID-QA.json','public/manifest.webmanifest']) JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
console.log('Package audit PASS: V1 identity, stable data key, Android ID, manifest icons, HTML assets, service-worker assets and QA JSON.');
