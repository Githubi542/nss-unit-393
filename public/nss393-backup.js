/* Automatic safety copies.
   1. Every time the app is left, a copy is kept inside the app (several versions).
   2. Optionally, a password-protected copy is written to Documents/NSS393 and to the one
      folder Android's own Google backup may include. Nothing else is ever uploaded. */
(() => {
'use strict';

const DB = 'nss393-safety-v1';
const STORE_KEY = 'nss393-unit-v1';
const KEEP_RECENT = 6;
const KEEP_DAYS = 14;
const CLOUD_LIMIT = 20 * 1024 * 1024; // Android's backup allows 25 MB per app.
const ITERATIONS = 310000;

const TXT = {
  en: {
    title: 'Automatic safety copies', about: 'A copy is kept inside the app each time you leave it, so a mistake can be undone. Copies inside the app are removed if the app is uninstalled.',
    none: 'No copy yet. One is made when you leave the app.', restore: 'Restore', counts: (v, d, r) => `Volunteers ${v} • Diary ${d} • Records ${r}`,
    protectedTitle: 'Protected copy on this phone', protectedAbout: 'Saves an encrypted copy to Documents/NSS393 that stays even if the app is removed. If Google backup is on for this phone, Android may also include it there. You need the password to open it.',
    webOnly: 'Available in the installed Android app. In a browser, use “Export protected backup” or a backup folder.',
    on: 'Turn on protected copies', off: 'Turn off', active: when => `On. Last copy: ${when || 'not yet'}`, failed: why => `The last protected copy failed: ${why}`,
    password: 'Choose a backup password', repeat: 'Repeat the password', hint: 'At least 8 characters. It cannot be recovered — write it down somewhere safe.', mismatch: 'The passwords do not match.', ok: 'Turn on', cancel: 'Cancel',
    found: 'A protected copy from before was found.', foundRestore: 'Restore it', dismiss: 'Not now', done: 'Protected copies are on'
  },
  ml: {
    title: 'സ്വയമേവയുള്ള സുരക്ഷാ പകർപ്പുകൾ', about: 'ആപ്പിൽ നിന്ന് പുറത്തുകടക്കുമ്പോഴെല്ലാം ആപ്പിനുള്ളിൽ ഒരു പകർപ്പ് സൂക്ഷിക്കും; തെറ്റ് പറ്റിയാൽ തിരിച്ചെടുക്കാം. ആപ്പ് നീക്കം ചെയ്താൽ ഈ പകർപ്പുകളും പോകും.',
    none: 'ഇതുവരെ പകർപ്പില്ല. ആപ്പ് വിടുമ്പോൾ ഒന്ന് ഉണ്ടാക്കും.', restore: 'തിരിച്ചെടുക്കുക', counts: (v, d, r) => `വോളണ്ടിയർ ${v} • ഡയറി ${d} • രേഖ ${r}`,
    protectedTitle: 'ഈ ഫോണിൽ പാസ്‌വേഡ് സംരക്ഷിത പകർപ്പ്', protectedAbout: 'Documents/NSS393 ഫോൾഡറിൽ എൻക്രിപ്റ്റ് ചെയ്ത പകർപ്പ് സൂക്ഷിക്കും; ആപ്പ് നീക്കിയാലും അത് നിലനിൽക്കും. ഫോണിൽ Google ബാക്കപ്പ് ഓണാണെങ്കിൽ Android അതും ഉൾപ്പെടുത്തിയേക്കാം. തുറക്കാൻ പാസ്‌വേഡ് വേണം.',
    webOnly: 'ഇൻസ്റ്റാൾ ചെയ്ത Android ആപ്പിൽ ലഭ്യമാണ്. ബ്രൗസറിൽ “Export protected backup” അല്ലെങ്കിൽ ബാക്കപ്പ് ഫോൾഡർ ഉപയോഗിക്കൂ.',
    on: 'സംരക്ഷിത പകർപ്പ് ഓണാക്കുക', off: 'ഓഫ് ചെയ്യുക', active: when => `ഓണാണ്. അവസാന പകർപ്പ്: ${when || 'ഇതുവരെ ഇല്ല'}`, failed: why => `അവസാന പകർപ്പ് പരാജയപ്പെട്ടു: ${why}`,
    password: 'ബാക്കപ്പ് പാസ്‌വേഡ് തിരഞ്ഞെടുക്കൂ', repeat: 'പാസ്‌വേഡ് ആവർത്തിക്കൂ', hint: 'കുറഞ്ഞത് 8 അക്ഷരങ്ങൾ. മറന്നാൽ വീണ്ടെടുക്കാനാവില്ല — സുരക്ഷിതമായി എഴുതിവയ്ക്കൂ.', mismatch: 'പാസ്‌വേഡുകൾ ഒത്തുപോകുന്നില്ല.', ok: 'ഓണാക്കുക', cancel: 'റദ്ദാക്കുക',
    found: 'മുമ്പത്തെ ഒരു സംരക്ഷിത പകർപ്പ് കണ്ടെത്തി.', foundRestore: 'തിരിച്ചെടുക്കുക', dismiss: 'പിന്നീട്', done: 'സംരക്ഷിത പകർപ്പുകൾ ഓണായി'
  },
  hi: {
    title: 'अपने-आप बनने वाली सुरक्षा प्रतियाँ', about: 'ऐप छोड़ते समय हर बार ऐप के भीतर एक प्रति रखी जाती है, ताकि गलती सुधारी जा सके। ऐप हटाने पर ये प्रतियाँ भी हट जाती हैं।',
    none: 'अभी कोई प्रति नहीं। ऐप छोड़ने पर बनेगी।', restore: 'वापस लाएँ', counts: (v, d, r) => `स्वयंसेवक ${v} • डायरी ${d} • रिकॉर्ड ${r}`,
    protectedTitle: 'इस फ़ोन पर पासवर्ड वाली प्रति', protectedAbout: 'Documents/NSS393 में एन्क्रिप्टेड प्रति रखी जाती है जो ऐप हटाने पर भी बनी रहती है। फ़ोन में Google बैकअप चालू हो तो Android इसे भी शामिल कर सकता है। खोलने के लिए पासवर्ड चाहिए।',
    webOnly: 'इंस्टॉल किए गए Android ऐप में उपलब्ध। ब्राउज़र में “Export protected backup” या बैकअप फ़ोल्डर इस्तेमाल करें।',
    on: 'सुरक्षित प्रति चालू करें', off: 'बंद करें', active: when => `चालू। पिछली प्रति: ${when || 'अभी नहीं'}`, failed: why => `पिछली प्रति नहीं बन सकी: ${why}`,
    password: 'बैकअप पासवर्ड चुनें', repeat: 'पासवर्ड दोबारा लिखें', hint: 'कम से कम 8 अक्षर। भूल गए तो वापस नहीं मिलेगा — कहीं सुरक्षित लिख लें।', mismatch: 'पासवर्ड मेल नहीं खाते।', ok: 'चालू करें', cancel: 'रद्द करें',
    found: 'पहले की एक सुरक्षित प्रति मिली है।', foundRestore: 'वापस लाएँ', dismiss: 'अभी नहीं', done: 'सुरक्षित प्रतियाँ चालू हैं'
  }
};
const lang = () => (['ml', 'hi'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en');
const tx = () => TXT[lang()];
const isNative = () => !!window.Capacitor?.isNativePlatform?.();
const enc = new TextEncoder();
const b64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };
const el = (tag, className, text) => { const n = document.createElement(tag); if (className) n.className = className; if (text !== undefined) n.textContent = text; return n; };
const button = (label, className, onclick) => { const b = el('button', className, label); b.type = 'button'; b.onclick = onclick; return b; };

function db(mode, store, run) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(DB, 1);
    open.onupgradeneeded = () => {
      open.result.createObjectStore('snapshots', { keyPath: 'at' });
      open.result.createObjectStore('meta');
    };
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const handle = open.result, tr = handle.transaction(store, mode), request = run(tr.objectStore(store));
      tr.oncomplete = () => { handle.close(); resolve(request?.result); };
      tr.onerror = tr.onabort = () => { handle.close(); reject(tr.error); };
    };
  });
}
const snapshots = () => db('readonly', 'snapshots', s => s.getAll()).then(list => (list || []).sort((a, b) => b.at - a.at));
const meta = key => db('readonly', 'meta', s => s.get(key));
const setMeta = (key, value) => db('readwrite', 'meta', s => s.put(value, key));

function counts(data) {
  const n = k => (Array.isArray(data?.[k]) ? data[k].length : 0);
  return { volunteers: (data?.volunteers || []).filter(v => v?.name).length, diary: n('diary'), records: n('records') + n('attendance') + n('documentary') + n('tasks') + n('custom') };
}
async function fingerprint(text) {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(text));
  return b64(new Uint8Array(digest));
}
async function buildBackup() {
  const data = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
  if (!data) return null;
  const extras = typeof collectNssDiscoveryBackupExtras === 'function' ? await collectNssDiscoveryBackupExtras() : {};
  const body = { data, appExtras: extras };
  return {
    data, extras,
    hash: await fingerprint(JSON.stringify(body)),
    text: JSON.stringify({ app: 'NSS 393', formatVersion: 4, school: 'GHHS Pookkottumpadam', savedAt: new Date().toISOString(), ...body })
  };
}
const worthKeeping = (summary, extras) => summary.volunteers + summary.diary + summary.records > 0 || !!extras?.anthem?.text || (extras?.directory && Object.keys(extras.directory).length > 0);

async function prune() {
  const list = await snapshots();
  const keep = new Set(list.slice(0, KEEP_RECENT).map(s => s.at));
  const days = new Set(list.slice(0, KEEP_RECENT).map(s => new Date(s.at).toDateString()));
  for (const s of list.slice(KEEP_RECENT)) {
    const day = new Date(s.at).toDateString();
    if (!days.has(day) && days.size < KEEP_DAYS) { keep.add(s.at); days.add(day); }
  }
  const drop = list.filter(s => !keep.has(s.at));
  if (drop.length) await db('readwrite', 'snapshots', store => { drop.forEach(s => store.delete(s.at)); });
}

let busy = null;
async function run() {
  const backup = await buildBackup();
  if (!backup) return false;
  const summary = counts(backup.data);
  if (!worthKeeping(summary, backup.extras)) return false;
  const latest = (await snapshots())[0];
  if (latest?.hash !== backup.hash) {
    await db('readwrite', 'snapshots', s => s.put({ at: Date.now(), hash: backup.hash, summary, text: backup.text }));
    await prune();
  }
  await writeProtected(backup);
  return true;
}
function snapshot() {
  if (!busy) busy = run().catch(e => { console.warn('NSS safety copy skipped', e); return false; }).finally(() => { busy = null; });
  return busy;
}

/* ---------- protected phone and cloud copies ---------- */
async function deriveKey(password, salt) {
  const material = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS }, material, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
}
async function seal(text, setup) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, setup.key, enc.encode(text)));
  // Same format as a manual protected backup, so “Restore from backup” opens it.
  return JSON.stringify({ format: 'nss393-encrypted-backup', version: 1, iterations: setup.iterations, salt: setup.salt, iv: b64(iv), data: b64(data) });
}
function withoutPhotos(text) {
  const copy = JSON.parse(text);
  (copy.data.volunteers || []).forEach(v => { v.photo = ''; });
  (copy.data.documentary || []).forEach(d => { d.photos = []; });
  if (copy.appExtras) copy.appExtras.directoryPhotos = [];
  copy.note = 'Photos left out to fit the cloud backup limit';
  return JSON.stringify(copy);
}
async function writeProtected(backup) {
  const setup = await meta('protected');
  if (!setup || !isNative() || !window.NSSNative?.writeAutoCopy) return;
  if (setup.hash === backup.hash) return;
  try {
    const sealed = await seal(backup.text, setup);
    await window.NSSNative.writeAutoCopy(sealed);
    await window.NSSNative.writeCloudCopy(sealed.length < CLOUD_LIMIT ? sealed : await seal(withoutPhotos(backup.text), setup));
    await setMeta('protected', { ...setup, hash: backup.hash, at: Date.now(), error: '' });
  } catch (e) {
    await setMeta('protected', { ...setup, error: String(e?.message || e).slice(0, 120) });
  }
}
async function enableProtected(password) {
  if (!password || password.length < 8) throw new Error(tx().hint);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  await setMeta('protected', { key: await deriveKey(password, salt), salt: b64(salt), iterations: ITERATIONS, hash: '', at: 0, error: '' });
  // Android 10 and older ask for storage here, while the user is looking, never during a background save.
  await window.NSSNative?.requestStorage?.().catch(() => {});
  await snapshot();
}
async function disableProtected() {
  await db('readwrite', 'meta', s => s.delete('protected'));
  await window.NSSNative?.removeCloudCopy?.();
}

function askPassword() {
  return new Promise(resolve => {
    const t = tx();
    const box = el('div', 'modal on');
    const form = el('form', 'sheet');
    form.setAttribute('role', 'dialog');
    form.setAttribute('aria-modal', 'true');
    form.setAttribute('data-nodraft', '1');
    const field = (label) => {
      const wrap = el('label', '', label), input = el('input', 'input');
      input.type = 'password';
      input.minLength = 8;
      input.required = true;
      input.autocomplete = 'new-password';
      wrap.append(input);
      return { wrap, input };
    };
    const one = field(t.password), two = field(t.repeat), problem = el('p', 'muted');
    problem.setAttribute('role', 'alert');
    const done = value => { box.remove(); resolve(value); };
    const go = el('button', 'btn', t.ok);
    go.type = 'submit';
    const cancel = button(t.cancel, 'btn alt', () => done(null));
    cancel.dataset.close = '1';
    form.append(el('h3', '', t.protectedTitle), one.wrap, two.wrap, el('p', 'muted', t.hint), problem, go, ' ', cancel);
    form.onsubmit = e => {
      e.preventDefault();
      if (one.input.value !== two.input.value) { problem.textContent = t.mismatch; return; }
      done(one.input.value);
    };
    box.append(form);
    document.body.append(box);
    one.input.focus();
  });
}
async function restoreText(text, name) {
  try {
    await window.NSS393_UI.restoreBackupFile(new File([text], name, { type: 'application/json' }));
  } catch (e) { alert(e.message); }
}

/* ---------- settings card ---------- */
const when = at => (at ? new Date(at).toLocaleString(lang() === 'ml' ? 'ml-IN' : lang() === 'hi' ? 'hi-IN' : 'en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '');
async function renderCard() {
  const settings = document.getElementById('settings');
  if (!settings) return;
  const t = tx();
  let fold = document.getElementById('nssSafetyFold');
  if (!fold) {
    // Same folding layout as the other settings sections.
    fold = el('details', 'card fold');
    fold.id = 'nssSafetyFold';
    const summary = el('summary'), body = el('div');
    summary.append(el('h3', '', ''));
    body.id = 'nssSafetyCard';
    fold.append(summary, body);
    const after = document.getElementById('settingsExportData')?.closest('.card');
    if (after) after.after(fold); else settings.append(fold);
  }
  const [list, setup] = await Promise.all([snapshots().catch(() => []), meta('protected').catch(() => null)]);
  const card = document.getElementById('nssSafetyCard');
  fold.querySelector('summary h3').textContent = '🛟 ' + t.title;
  card.textContent = '';
  card.append(el('p', 'muted', t.about));
  const box = el('div', 'list');
  if (!list.length) box.append(el('p', 'muted', t.none));
  list.slice(0, 8).forEach(s => {
    const row = el('div', 'item row');
    const words = el('div', 'grow');
    words.append(el('b', '', when(s.at)), el('div', 'muted', t.counts(s.summary.volunteers, s.summary.diary, s.summary.records)));
    row.append(words, button(t.restore, 'btn tiny alt', () => restoreText(s.text, 'nss393-safety-copy.json')));
    box.append(row);
  });
  card.append(box, el('h4', '', '🔐 ' + t.protectedTitle), el('p', 'muted', t.protectedAbout));
  if (!isNative()) { card.append(el('p', 'muted', t.webOnly)); return; }
  if (setup) {
    card.append(el('p', 'muted', setup.error ? t.failed(setup.error) : t.active(when(setup.at))), button(t.off, 'btn alt', async () => { await disableProtected(); renderCard(); }));
  } else {
    card.append(button(t.on, 'btn', async () => {
      const password = await askPassword();
      if (!password) return;
      try { await enableProtected(password); if (typeof window.toast === 'function') window.toast(t.done); } catch (e) { alert(e.message); }
      renderCard();
    }));
  }
}

/* A reinstall can bring back Android's copy; offer it only when the app is empty. */
async function offerCloudCopy() {
  if (!isNative() || !window.NSSNative?.readCloudCopy) return;
  const data = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
  const summary = counts(data || {});
  if (summary.volunteers + summary.diary + summary.records > 0 || (await meta('protected'))) return;
  const text = await window.NSSNative.readCloudCopy();
  if (!text) return;
  const t = tx(), home = document.getElementById('home');
  const card = el('div', 'card noPrint');
  card.setAttribute('data-nodraft', '1');
  const row = el('div', 'row');
  row.append(button(t.foundRestore, 'btn tiny', () => restoreText(text, 'nss393-cloud-backup.json')), button(t.dismiss, 'btn tiny alt', () => card.remove()));
  card.append(el('p', '', '☁️ ' + t.found), row);
  home?.prepend(card);
}

function init() {
  document.getElementById('nav')?.addEventListener('click', e => { if (e.target.closest('[data-v="settings"]')) renderCard(); });
  new MutationObserver(() => renderCard()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  renderCard();
  setTimeout(() => { snapshot(); offerCloudCopy(); }, 2500);
  setInterval(() => { if (!document.hidden) snapshot(); }, 180000);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
document.addEventListener('visibilitychange', () => { if (document.hidden) snapshot(); });
window.addEventListener('pagehide', () => { snapshot(); });

window.NSS393_BACKUP = { snapshot, snapshots, enableProtected, disableProtected, renderCard };
})();
