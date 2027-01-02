import fs from 'node:fs';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
const files=['public/nss393-quiz-more.js','public/nss393-stories.js','public/nss393-stories-ml.js','public/nss393-stories-hi.js','public/nss393-quiz-ml.js','public/nss393-quiz-hi.js','public/studio-module.js','public/nss393-advanced-addon.js','public/nss393-knowledge-reminders.js','public/nss393-date-atlas.js','public/nss393-discovery.js','public/nss393-editorial.js','public/nss393-local-content.js','public/sw.js','public/nss393-security.js','public/nss393-content.js','public/nss393-learn.js','public/nss393-ui.js','public/nss393-seasons.js','public/nss393-intro.js','public/nss393-anthem.js','public/nss393-drafts.js','public/nss393-backup.js'];
const failures=[];
for(const file of files){try{new vm.Script(fs.readFileSync(file,'utf8'),{filename:file});console.log(`PASS ${file}`)}catch(e){failures.push(`${file}: ${e.message}`);console.error(`FAIL ${file}: ${e.message}`)}}
const native=spawnSync(process.execPath,['--input-type=module','--check'],{input:fs.readFileSync('public/nss393-capacitor-native.js','utf8'),encoding:'utf8'});
if(native.status===0)console.log('PASS public/nss393-capacitor-native.js (ES module)');else{failures.push(native.stderr);console.error(native.stderr)}
const html=fs.readFileSync('public/index.html','utf8');
const inline=[...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).filter(x=>x.trim());
for(let i=0;i<inline.length;i++){try{new vm.Script(inline[i],{filename:`public/index.html:inline-script-${i+1}`});console.log(`PASS inline script ${i+1}`)}catch(e){failures.push(e.message);console.error(`FAIL inline script ${i+1}: ${e.message}`)}}
if(failures.length)process.exit(1);console.log(`Syntax checks passed: ${files.length+1+inline.length}`);
