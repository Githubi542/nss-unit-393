/* NSS 393 Advanced Add-on — additive, local-first enhancement pack.
 * Integrates with the existing classic-script globals S and save().
 * Does not replace STORE, migrate/delete legacy keys, or modify existing records.
 */
(() => {
  'use strict';
  if (window.__NSS393_ADVANCED_ADDON__) return;
  window.__NSS393_ADVANCED_ADDON__ = true;
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isoToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const uid = (p='nss') => `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`;
  const ensure = () => {
    if (typeof S === 'undefined' || typeof save !== 'function') throw new Error('NSS core state/save API not found. Load this add-on after the main application script.');
    S.yearWorkspaces ||= [];
    S.actionPlans ||= [];
    S.settings ||= {};
  };
  const persist = () => { save(); };
  const toastSafe = (m) => typeof window.toast === 'function' ? toast(m) : console.info('[NSS]', m);

  const palettes = {
    nssCalm: {label:'NSS Calm', navy:'#29456f', blue:'#4c79b8', cyan:'#4c9d9a', gold:'#d7ad4b', bg:'#f1f5f7', card:'#ffffff', ink:'#233247', line:'#dbe4e8'},
    serviceGreen: {label:'Service Green', navy:'#24594b', blue:'#3f8270', cyan:'#73a99a', gold:'#c9a85c', bg:'#f0f6f2', card:'#ffffff', ink:'#20372f', line:'#d8e6dd'},
    saffronMist: {label:'Saffron Mist', navy:'#604b3d', blue:'#8a715e', cyan:'#8ba7a0', gold:'#d6a04a', bg:'#f7f4ee', card:'#fffefa', ink:'#342e29', line:'#e8dfd2'},
    indigoGlow: {label:'Indigo Glow', navy:'#343b72', blue:'#5968ad', cyan:'#55a6b1', gold:'#d7b55d', bg:'#f1f2fa', card:'#ffffff', ink:'#262a43', line:'#dfe2f1'},
    midnight: {label:'Midnight', navy:'#263d63', blue:'#557bb6', cyan:'#54a6a0', gold:'#d9b85c', bg:'#101a29', card:'#172438', ink:'#e8eef7', line:'#2a3b53'}
  };
  function applyPalette(key, saveIt=false) {
    const p = palettes[key] || palettes.nssCalm;
    const root = document.documentElement;
    const map = {'--navy':p.navy,'--blue':p.blue,'--cyan':p.cyan,'--gold':p.gold,'--bg':p.bg,'--card':p.card,'--ink':p.ink,'--line':p.line};
    Object.entries(map).forEach(([k,v]) => root.style.setProperty(k,v));
    root.dataset.nssPalette = key in palettes ? key : 'nssCalm';
    if (key === 'midnight') root.dataset.theme = 'dark';
    else if (root.dataset.theme === 'dark') root.dataset.theme = 'light';
    if (saveIt) { S.settings.colorTheme = key; persist(); }
  }

  function addThemeControl() {
    const settings = $('settings');
    if (!settings || $('nssPaletteControl')) return;
    const card = document.createElement('div'); card.className='card'; card.id='nssPaletteControl';
    card.innerHTML = `<h3>Appearance & colour theme</h3><p class="muted">Soft, low-glare NSS palettes. The Midnight option is dark mode.</p><select id="nssPaletteSelect" class="select">${Object.entries(palettes).map(([k,p])=>`<option value="${k}">${p.label}</option>`).join('')}</select><div class="muted">Theme applies to app chrome; poster/photo canvases retain their own colours.</div>`;
    settings.appendChild(card);
    const sel=$('nssPaletteSelect'); sel.value=S.settings.colorTheme||'nssCalm';
    sel.addEventListener('change',()=>applyPalette(sel.value,true));
    applyPalette(sel.value,false);
  }

  function addYearWorkspace() {
    if ($('nssYearWorkspace')) return;
    const nav=$('nav'), main=document.querySelector('main');
    if (!nav || !main) return;
    const btn=document.createElement('button'); btn.dataset.v='nssYearWorkspace'; btn.textContent='🗂 Years & batches'; nav.appendChild(btn);
    const sec=document.createElement('section'); sec.id='nssYearWorkspace'; sec.className='view';
    sec.innerHTML = `<div class="card hero"><h2>Year & batch workspace</h2><p>Keep each NSS cohort, academic period, action plan and annual archive organised independently. Existing unassigned records remain untouched.</p></div>
      <div class="card"><h3>Create a year / batch</h3><div class="grid"><input id="nssBatchName" class="input" placeholder="e.g. NSS 2026–27 Batch"><label class="muted">From<input id="nssBatchFrom" class="input" type="date"></label><label class="muted">To<input id="nssBatchTo" class="input" type="date"></label><input id="nssBatchNote" class="input" placeholder="Academic year, school term or cohort note"></div><button class="btn" id="nssBatchCreate">Create batch</button></div>
      <div class="card"><div class="row"><h3 class="grow">Your batches</h3><button class="btn tiny alt" id="nssBatchExport">Export selected year</button><button class="btn tiny alt" id="nssBatchImportBtn">Import archive</button><input id="nssBatchImportFile" type="file" accept="application/json,.json" hidden></div><select id="nssBatchSelect" class="select"><option value="">Select a batch</option></select><div id="nssBatchSummary" class="infoBox">Create a batch or select an existing one.</div></div>
      <div class="card"><h3>Volunteer cohort assignment</h3><p class="muted">Assign existing numbered volunteer slots to the selected batch. This does not change their V001–V100 IDs or delete profile details.</p><div id="nssBatchVolunteers" class="list"></div></div>
      <div class="card"><h3>Batch action plan</h3><div class="grid"><input id="nssActionTitle" class="input" placeholder="Activity / action title"><input id="nssActionDate" class="input" type="date"><select id="nssActionCategory" class="select"><option>Community service</option><option>Environment</option><option>Health & welfare</option><option>Awareness</option><option>Campus service</option><option>Special camp</option><option>Fundraising / resources</option><option>Other</option></select><input id="nssActionLead" class="input" placeholder="Responsible volunteer / committee"><input id="nssActionTarget" class="input" placeholder="Target / expected output"><textarea id="nssActionNotes" class="area" placeholder="Preparation, permissions, partners, materials, safety and follow-up"></textarea></div><button class="btn" id="nssActionAdd">Add action plan item</button><div id="nssBatchActions" class="list" style="margin-top:10px"></div></div>
      <div class="card"><h3>Archive scope</h3><p class="muted">A year export includes records dated inside the selected batch and volunteers explicitly assigned to it. Items without a batch/date stay in the legacy/unassigned area until you assign them. Exported archives contain personal information: keep them private.</p><div class="row"><button class="btn alt" id="nssBatchArchive">Mark batch archived</button><button class="btn bad" id="nssBatchDelete">Delete batch definition only</button></div></div>`;
    main.appendChild(sec);
    $('nssBatchFrom').value=`${new Date().getFullYear()}-06-01`;
    $('nssBatchTo').value=`${new Date().getFullYear()+1}-03-31`;
    $('nssBatchCreate').onclick=createBatch;
    $('nssBatchSelect').onchange=renderBatch;
    $('nssBatchExport').onclick=exportBatch;
    $('nssBatchImportBtn').onclick=()=>$('nssBatchImportFile').click();
    $('nssBatchImportFile').onchange=importBatch;
    $('nssActionAdd').onclick=addAction;
    $('nssBatchArchive').onclick=archiveBatch;
    $('nssBatchDelete').onclick=deleteBatchDefinition;
    nav.addEventListener('click',e=>{if(e.target.closest('[data-v="nssYearWorkspace"]')) setTimeout(renderBatch,0);});
    renderBatchOptions();
  }
  function activeBatch(){ return S.yearWorkspaces.find(x=>x.id===$('nssBatchSelect')?.value) || null; }
  function createBatch(){
    const name=$('nssBatchName').value.trim(), from=$('nssBatchFrom').value, to=$('nssBatchTo').value;
    if(!name||!from||!to||from>to){toastSafe('Enter a batch name and a valid date range.');return;}
    const b={id:uid('batch'),name,startDate:from,endDate:to,note:$('nssBatchNote').value.trim(),archived:false,createdAt:new Date().toISOString()};
    S.yearWorkspaces.push(b); persist(); $('nssBatchName').value='';$('nssBatchNote').value='';renderBatchOptions();$('nssBatchSelect').value=b.id;renderBatch();toastSafe('Batch created. Existing records were not changed.');
  }
  function renderBatchOptions(){
    const el=$('nssBatchSelect'); if(!el)return; const old=el.value;
    el.innerHTML='<option value="">Select a batch</option>'+S.yearWorkspaces.map(b=>`<option value="${esc(b.id)}">${esc(b.name)}${b.archived?' • Archived':''} (${esc(b.startDate)} → ${esc(b.endDate)})</option>`).join('');
    if(S.yearWorkspaces.some(b=>b.id===old))el.value=old;
  }
  function within(date,b){return /^\d{4}-\d{2}-\d{2}$/.test(String(date||'')) && date>=b.startDate && date<=b.endDate;}
  function renderBatch(){
    const b=activeBatch(), summary=$('nssBatchSummary'); if(!summary)return;
    if(!b){summary.textContent='Select a batch to see its records and action plan.';$('nssBatchVolunteers').innerHTML='';$('nssBatchActions').innerHTML='';return;}
    const vols=(S.volunteers||[]).filter(v=>v.batchId===b.id);
    const diary=(S.diary||[]).filter(x=>within(x.date,b)); const docs=(S.documentary||[]).filter(x=>within(x.date,b));
    const plans=(S.actionPlans||[]).filter(x=>x.batchId===b.id);
    const legacy=(S.custom||[]).filter(x=>within(x.date,b));
    summary.innerHTML=`<b>${esc(b.name)}</b><br>${esc(b.startDate)} → ${esc(b.endDate)} · ${b.archived?'Archived':'Active'}<div class="chips"><span class="chip">${vols.length} assigned volunteers</span><span class="chip">${diary.length} diary entries</span><span class="chip">${docs.length} documentary entries</span><span class="chip">${plans.length} action items</span><span class="chip">${legacy.length} legacy plan entries in date range</span></div><p class="muted">Date-based records are included in the export; volunteers require explicit assignment.</p>`;
    const all=(S.volunteers||[]).filter(v=>v.name||v.surname||v.className||v.roll||v.photo||v.notes);
    $('nssBatchVolunteers').innerHTML=all.length?all.map(v=>`<div class="item"><div class="row"><b class="grow">${esc(v.id)} · ${esc((v.name+' '+v.surname).trim()||'Unnamed')}</b><select class="select" data-volbatch="${esc(v.id)}"><option value="">Unassigned</option>${S.yearWorkspaces.map(x=>`<option value="${esc(x.id)}" ${v.batchId===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div class="muted">${esc(v.year||'Year not set')} · ${esc(v.className||'')}</div></div>`).join(''):'<p class="muted">No completed volunteer profiles found.</p>';
    $('nssBatchVolunteers').querySelectorAll('[data-volbatch]').forEach(sel=>sel.onchange=()=>{const v=S.volunteers.find(x=>x.id===sel.dataset.volbatch);if(v){if(sel.value)v.batchId=sel.value;else delete v.batchId;persist();renderBatch();}});
    $('nssBatchActions').innerHTML=plans.length?plans.map(p=>`<div class="item"><div class="row"><b class="grow">${esc(p.title)}</b><select class="select" data-actionstatus="${esc(p.id)}"><option ${p.status==='Planned'?'selected':''}>Planned</option><option ${p.status==='In progress'?'selected':''}>In progress</option><option ${p.status==='Completed'?'selected':''}>Completed</option><option ${p.status==='Deferred'?'selected':''}>Deferred</option></select></div><p>${esc(p.date)} · ${esc(p.category)} · Lead: ${esc(p.lead||'Not assigned')}</p><p>${esc(p.target||'')}</p><p>${esc(p.notes||'')}</p><button class="btn tiny bad" data-actiondelete="${esc(p.id)}">Delete</button></div>`).join(''):'<p class="muted">No action plan items for this batch yet.</p>';
    $('nssBatchActions').querySelectorAll('[data-actionstatus]').forEach(el=>el.onchange=()=>{const p=S.actionPlans.find(x=>x.id===el.dataset.actionstatus);if(p){p.status=el.value;persist();}});
    $('nssBatchActions').querySelectorAll('[data-actiondelete]').forEach(el=>el.onclick=()=>{if(confirm('Delete this action plan item?')){S.actionPlans=S.actionPlans.filter(x=>x.id!==el.dataset.actiondelete);persist();renderBatch();}});
  }
  function addAction(){
    const b=activeBatch(); if(!b){toastSafe('Select a batch first.');return;}
    const title=$('nssActionTitle').value.trim(),date=$('nssActionDate').value;
    if(!title||!date){toastSafe('Action title and date are required.');return;}
    if(!within(date,b)){toastSafe('The action date must be inside the selected batch date range.');return;}
    S.actionPlans.push({id:uid('action'),batchId:b.id,title,date,category:$('nssActionCategory').value,lead:$('nssActionLead').value.trim(),target:$('nssActionTarget').value.trim(),notes:$('nssActionNotes').value.trim(),status:'Planned',createdAt:new Date().toISOString()});
    persist();$('nssActionTitle').value='';$('nssActionLead').value='';$('nssActionTarget').value='';$('nssActionNotes').value='';renderBatch();toastSafe('Action plan item added.');
  }
  function downloadJson(obj,name){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
  function exportBatch(){
    const b=activeBatch(); if(!b){toastSafe('Select a batch first.');return;}
    const pick=(arr)=>arr.filter(x=>within(x.date,b));
    const payload={format:'nss393-year-archive',schemaVersion:1,exportedAt:new Date().toISOString(),batch:b,volunteers:(S.volunteers||[]).filter(v=>v.batchId===b.id),diary:pick(S.diary||[]),documentary:pick(S.documentary||[]),customPlan:pick(S.custom||[]),records:pick(S.records||[]),actionPlans:(S.actionPlans||[]).filter(x=>x.batchId===b.id),tasks:(S.tasks||[]).filter(x=>x.batchId===b.id)};
    downloadJson(payload,`NSS393-${b.name.replace(/[^a-z0-9_-]+/gi,'_')}-${b.startDate}_to_${b.endDate}.json`);
  }
  async function importBatch(e){
    const f=e.target.files?.[0]; if(!f)return; try{
      const data=JSON.parse(await f.text()); if(data.format!=='nss393-year-archive'||data.schemaVersion!==1||!data.batch)throw new Error('Unsupported NSS year archive format.');
      ensure(); const b={...data.batch,id:uid('batch'),name:`${data.batch.name} (imported)`,archived:true,importedAt:new Date().toISOString()}; S.yearWorkspaces.push(b);
      const add=(key,rows)=>{S[key]||=[];const seen=new Set(S[key].map(x=>x.id).filter(Boolean));(Array.isArray(rows)?rows:[]).forEach(row=>{const copy={...row};if(copy.id&&seen.has(copy.id))copy.id=uid('import');else if(!copy.id)copy.id=uid('import');seen.add(copy.id);if(key==='actionPlans'||key==='tasks')copy.batchId=b.id;S[key].push(copy);});};
      // The volunteer registry is a fixed numbered-slot register: import into empty slots only.
      (S.volunteers||=[]);let freeSlots=S.volunteers.filter(v=>!(v.name||v.surname||v.className||v.roll||v.photo||v.notes));let skippedVolunteers=0;
      (Array.isArray(data.volunteers)?data.volunteers:[]).forEach(src=>{const slot=freeSlots.shift();if(!slot){skippedVolunteers++;return;}const id=slot.id;Object.assign(slot,src,{id,batchId:b.id,importedFromVolunteerId:src.id||''});});
      add('diary',data.diary);add('documentary',data.documentary);add('custom',data.customPlan);add('records',data.records);add('actionPlans',data.actionPlans);add('tasks',data.tasks);
      persist();renderBatchOptions();$('nssBatchSelect').value=b.id;renderBatch();toastSafe(`Archive imported additively. ${skippedVolunteers} volunteer profiles skipped because no empty numbered slots were available.`);
    }catch(err){alert(`Import failed: ${err.message}`);}finally{e.target.value='';}
  }
  function archiveBatch(){const b=activeBatch();if(!b)return;b.archived=true;persist();renderBatchOptions();renderBatch();toastSafe('Batch archived.');}
  function deleteBatchDefinition(){const b=activeBatch();if(!b)return;const used=(S.volunteers||[]).some(v=>v.batchId===b.id)||(S.actionPlans||[]).some(x=>x.batchId===b.id)||['diary','documentary','custom','records'].some(k=>(S[k]||[]).some(x=>within(x.date,b)));if(used){alert('This batch still has assigned volunteers, action plans or dated records. Export/reassign them first. No data was deleted.');return;}if(!confirm('Delete only this empty batch definition?'))return;S.yearWorkspaces=S.yearWorkspaces.filter(x=>x.id!==b.id);persist();renderBatchOptions();renderBatch();}

  // Video editor: per-clip in/out points, reorder, soundtrack, original-audio toggle,
  // sequential merge and optional fade-to-black between clips. Uses browser MediaRecorder.
  const videoState={clips:[],musicUrl:null,musicFile:null,rendering:false,cancel:false,objectUrls:[]};
  function addVideoLab(){
    const studio=$('studio');if(!studio||$('nssVideoLab'))return;
    const card=document.createElement('div');card.className='card';card.id='nssVideoLab';
    card.innerHTML=`<h3>Video Lab · Trim, arrange & merge</h3><p class="muted">Local browser rendering. Add clips, set start/end points, reorder them and optionally mix a music track. Export support depends on your browser.</p>
      <input id="nssVideoFiles" class="input" type="file" accept="video/*" multiple><div id="nssVideoClipList" class="list"></div>
      <div class="grid"><label class="muted">Background music<input id="nssVideoMusic" class="input" type="file" accept="audio/*"></label><label class="muted">Music volume<input id="nssMusicVolume" class="input" type="range" min="0" max="100" value="55"></label><label class="check"><input id="nssOriginalAudio" type="checkbox" checked> Include original clip audio</label><label class="muted">Between clips<select id="nssVideoTransition" class="select"><option value="cut">Hard cut</option><option value="fade">Fade through black (0.4s)</option></select></label></div>
      <div class="row"><button class="btn" id="nssRenderVideo">Render merged video</button><button class="btn bad" id="nssCancelVideo" disabled>Cancel render</button></div><progress id="nssVideoProgress" max="100" value="0" style="width:100%;height:12px"></progress><div id="nssVideoStatus" class="muted" aria-live="polite">No render started.</div><video id="nssVideoOutput" class="mediaPreview" controls playsinline hidden></video><a id="nssVideoDownload" class="btn alt" hidden>Download merged video</a>`;
    studio.appendChild(card);
    $('nssVideoFiles').onchange=loadVideoFiles;$('nssVideoMusic').onchange=loadMusic;$('nssRenderVideo').onclick=renderVideo;$('nssCancelVideo').onclick=()=>{videoState.cancel=true;$('nssVideoStatus').textContent='Cancelling after the current frame…';};
  }
  function loadVideoFiles(e){
    for(const f of [...(e.target.files||[])]){if(!f.type.startsWith('video/'))continue;if(f.size>250*1024*1024){toastSafe(`${f.name}: skipped (over 250 MB safety limit).`);continue;}const url=URL.createObjectURL(f);videoState.objectUrls.push(url);const v=document.createElement('video');v.preload='metadata';v.src=url;v.onloadedmetadata=()=>{videoState.clips.push({id:uid('clip'),file:f,url,duration:Number.isFinite(v.duration)?v.duration:0,start:0,end:Number.isFinite(v.duration)?v.duration:0});renderClipList();};v.onerror=()=>toastSafe(`Could not read ${f.name}.`);}
    e.target.value='';
  }
  function loadMusic(e){const f=e.target.files?.[0];if(!f)return;if(videoState.musicUrl)URL.revokeObjectURL(videoState.musicUrl);videoState.musicFile=f;videoState.musicUrl=URL.createObjectURL(f);toastSafe('Music track ready for local render.');}
  function renderClipList(){const host=$('nssVideoClipList');if(!host)return;host.innerHTML=videoState.clips.map((c,i)=>`<div class="item"><div class="row"><b class="grow">${i+1}. ${esc(c.file.name)}</b><button class="btn tiny alt" data-up="${c.id}" ${i===0?'disabled':''}>↑</button><button class="btn tiny alt" data-down="${c.id}" ${i===videoState.clips.length-1?'disabled':''}>↓</button><button class="btn tiny bad" data-remove="${c.id}">Remove</button></div><div class="row"><label class="muted grow">In (seconds)<input class="input" type="number" min="0" max="${c.duration}" step="0.1" value="${c.start}" data-start="${c.id}"></label><label class="muted grow">Out (seconds)<input class="input" type="number" min="0" max="${c.duration}" step="0.1" value="${c.end}" data-end="${c.id}"></label></div><div class="muted">Duration ${c.duration.toFixed(2)}s · Selected ${Math.max(0,c.end-c.start).toFixed(2)}s</div></div>`).join('')||'<p class="muted">Choose one or more video clips to begin.</p>';
    host.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>moveClip(b.dataset.up,-1));host.querySelectorAll('[data-down]').forEach(b=>b.onclick=()=>moveClip(b.dataset.down,1));host.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{videoState.clips=videoState.clips.filter(x=>x.id!==b.dataset.remove);renderClipList();});
    host.querySelectorAll('[data-start]').forEach(i=>i.onchange=()=>{const c=videoState.clips.find(x=>x.id===i.dataset.start);if(c){c.start=Math.max(0,Math.min(c.duration,Number(i.value)||0));if(c.start>=c.end)c.end=Math.min(c.duration,c.start+.1);renderClipList();}});
    host.querySelectorAll('[data-end]').forEach(i=>i.onchange=()=>{const c=videoState.clips.find(x=>x.id===i.dataset.end);if(c){c.end=Math.max(c.start+.1,Math.min(c.duration,Number(i.value)||c.duration));renderClipList();}});
  }
  function moveClip(id,delta){const i=videoState.clips.findIndex(x=>x.id===id),j=i+delta;if(i<0||j<0||j>=videoState.clips.length)return;[videoState.clips[i],videoState.clips[j]]=[videoState.clips[j],videoState.clips[i]];renderClipList();}
  const waitEvent=(el,ok,fail,timeout=12000)=>new Promise((resolve,reject)=>{let t=setTimeout(()=>{clean();reject(new Error('Media operation timed out.'));},timeout);const clean=()=>{clearTimeout(t);el.removeEventListener(ok,yes);if(fail)el.removeEventListener(fail,no);};const yes=()=>{clean();resolve();},no=()=>{clean();reject(new Error('Media could not be decoded.'));};el.addEventListener(ok,yes,{once:true});if(fail)el.addEventListener(fail,no,{once:true});});
  async function renderVideo(){
    if(videoState.rendering)return;if(!videoState.clips.length){toastSafe('Add at least one video clip.');return;}
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){alert('This browser does not support local video rendering. Try an updated Android Chrome browser.');return;}
    const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));if(!mime){alert('No supported WebM recording format was found.');return;}
    videoState.rendering=true;videoState.cancel=false;$('nssRenderVideo').disabled=true;$('nssCancelVideo').disabled=false;$('nssVideoOutput').hidden=true;$('nssVideoDownload').hidden=true;$('nssVideoProgress').value=0;
    let recorder,raf=0,ctx,audioCtx,videoEl,musicEl,videoNode,musicNode,musicGain,dest,stream,parts=[];
    try{
      const first=videoState.clips[0],probe=document.createElement('video');probe.muted=true;const probeMeta=waitEvent(probe,'loadedmetadata','error');probe.src=first.url;await probeMeta;
      const ratio=(probe.videoWidth||16)/(probe.videoHeight||9),w=Math.min(1280,ratio>=1?1280:720),h=Math.round(w/ratio);const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;ctx=canvas.getContext('2d',{alpha:false});
      stream=canvas.captureStream(30);
      audioCtx=new (window.AudioContext||window.webkitAudioContext)();dest=audioCtx.createMediaStreamDestination();
      videoEl=document.createElement('video');videoEl.playsInline=true;videoEl.preload='auto';videoEl.crossOrigin='anonymous';videoNode=audioCtx.createMediaElementSource(videoEl);const originalOn=$('nssOriginalAudio').checked;const originalGain=audioCtx.createGain();originalGain.gain.value=originalOn?1:0;videoNode.connect(originalGain).connect(dest);
      if(videoState.musicUrl){musicEl=document.createElement('audio');musicEl.src=videoState.musicUrl;musicEl.loop=true;musicNode=audioCtx.createMediaElementSource(musicEl);musicGain=audioCtx.createGain();musicGain.gain.value=Number($('nssMusicVolume').value)/100;musicNode.connect(musicGain).connect(dest);}
      dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));await audioCtx.resume();
      recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4500000,audioBitsPerSecond:128000});recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};const stopped=new Promise((resolve,reject)=>{recorder.onstop=resolve;recorder.onerror=()=>reject(new Error('Recorder failed.'));});recorder.start(1000);
      if(musicEl)await musicEl.play().catch(()=>{});
      const total=videoState.clips.reduce((n,c)=>n+Math.max(.1,c.end-c.start),0);let elapsed=0;
      const draw=()=>{if(videoEl.readyState>=2){ctx.drawImage(videoEl,0,0,w,h);}raf=requestAnimationFrame(draw);};
      for(let i=0;i<videoState.clips.length;i++){
        if(videoState.cancel)break;const c=videoState.clips[i];videoEl.pause();const meta=waitEvent(videoEl,'loadedmetadata','error');videoEl.src=c.url;videoEl.load();await meta;
        const seekTarget=Math.min(c.start,Math.max(0,videoEl.duration-.05));if(Math.abs(videoEl.currentTime-seekTarget)>.03){const seeked=waitEvent(videoEl,'seeked','error');videoEl.currentTime=seekTarget;await seeked;}
        videoEl.muted=!originalOn;await videoEl.play();if(!raf)draw();
        const selected=Math.max(.1,c.end-c.start),begin=performance.now();
        await new Promise((resolve,reject)=>{const tick=()=>{if(videoState.cancel){videoEl.pause();resolve();return;}const now=performance.now(),t=(now-begin)/1000;if(videoEl.currentTime>=c.end||videoEl.ended){resolve();return;}const trans=$('nssVideoTransition').value==='fade'?.4:0;if(trans&&selected>trans&&t>selected-trans){const alpha=Math.min(1,(t-(selected-trans))/trans);ctx.fillStyle=`rgba(0,0,0,${alpha})`;ctx.fillRect(0,0,w,h);} $('nssVideoProgress').value=Math.min(99,Math.round(((elapsed+Math.min(t,selected))/total)*100));$('nssVideoStatus').textContent=`Rendering clip ${i+1}/${videoState.clips.length} · ${Math.round($('nssVideoProgress').value)}%`;requestAnimationFrame(tick);};tick();});
        videoEl.pause();elapsed+=selected;
      }
      if(raf)cancelAnimationFrame(raf);if(recorder.state!=='inactive')recorder.stop();await stopped;
      if(musicEl)musicEl.pause();if(audioCtx)await audioCtx.close();stream.getTracks().forEach(t=>t.stop());
      if(videoState.cancel){$('nssVideoStatus').textContent='Render cancelled. No output was saved.';return;}
      const blob=new Blob(parts,{type:mime});if(!blob.size)throw new Error('The browser produced an empty video.');const url=URL.createObjectURL(blob);videoState.objectUrls.push(url);$('nssVideoOutput').src=url;$('nssVideoOutput').hidden=false;$('nssVideoDownload').href=url;$('nssVideoDownload').download='NSS393-edited-video.webm';$('nssVideoDownload').textContent=`Download WebM (${(blob.size/1024/1024).toFixed(1)} MB)`;$('nssVideoDownload').hidden=false;$('nssVideoProgress').value=100;$('nssVideoStatus').textContent='Render complete. Play the result before sharing it.';
    }catch(err){if(recorder&&recorder.state!=='inactive')try{recorder.stop()}catch{};if(raf)cancelAnimationFrame(raf);if(audioCtx)try{await audioCtx.close()}catch{};if(stream)stream.getTracks().forEach(t=>t.stop());$('nssVideoStatus').textContent=`Render failed: ${err.message}`;alert(`Video render failed: ${err.message}`);
    }finally{videoState.rendering=false;$('nssRenderVideo').disabled=false;$('nssCancelVideo').disabled=true;}
  }

  function addAddonStyles(){if($('nssAddonStyles'))return;const s=document.createElement('style');s.id='nssAddonStyles';s.textContent=`#nssYearWorkspace .card,#nssVideoLab{border-radius:18px}#nssYearWorkspace .grid{padding:0;grid-template-columns:repeat(auto-fit,minmax(180px,1fr))}#nssYearWorkspace .input,#nssYearWorkspace .select,#nssVideoLab .input,#nssVideoLab .select{min-width:0}#nssVideoLab progress{accent-color:var(--cyan)}#nssPaletteControl{background:linear-gradient(135deg,var(--card),color-mix(in srgb,var(--cyan) 8%,var(--card)))}@media(prefers-reduced-motion:reduce){#nssYearWorkspace *,#nssVideoLab *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}`;document.head.appendChild(s);}
  function boot(){try{ensure();addAddonStyles();addThemeControl();addYearWorkspace();addVideoLab();}catch(e){console.error('[NSS advanced add-on]',e);toastSafe('Advanced add-on could not initialise. See diagnostics.');}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
  window.NSS393Advanced={version:1,applyPalette,renderBatch,exportBatch,within,diagnostics:()=>({batches:S.yearWorkspaces?.length||0,actionPlans:S.actionPlans?.length||0,volunteers:S.volunteers?.length||0,videoSupport:!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream})};
})();
