/* Drafts, like a chat app: half-typed text is kept on this device until it is saved.
   Passwords and chosen files are never stored. */
(() => {
'use strict';

const KEY = 'nss393-drafts-v1';
const LAST = 'nss393-drafts-last-v1';
const MAX_VALUE = 20000;
const MAX_STORE = 400000;
const MAX_AGE = 30 * 86400000;
const SKIP_IDS = new Set(['appLanguage', 'appTheme', 'appMode', 'seasonMode', 'seasonPreview', 'yearSelect', 'monthFilter', 'volYearFilter', 'volSearch', 'yearSearch', 'planSearch', 'autoUpdateToggle', 'importInput', 'qaFixtureInput']);
const SKIP_TYPES = new Set(['password', 'file', 'hidden', 'search', 'range', 'button', 'submit', 'reset', 'image']);
/* A write to one of these after a button press means the form was saved. */
const DATA_KEYS = new Set(['nss393-unit-v1', 'nss393-directory-v1', 'nss393-local-reminders-v1', 'nss393-anthem-v1', 'nss393-notification-settings-v1']);

const TXT = {
  en: { restored: 'Draft restored', discard: 'Discard', resume: 'Continue your unfinished draft', open: 'Open', later: 'Not now', where: { home: 'Home', nss: 'NSS Calendar', year: 'Full Year', plan: 'Action Plan', studio: 'Studio', records: 'Records', settings: 'Settings' } },
  ml: { restored: 'ഡ്രാഫ്റ്റ് തിരിച്ചെടുത്തു', discard: 'ഒഴിവാക്കുക', resume: 'പൂർത്തിയാക്കാത്ത ഡ്രാഫ്റ്റ് തുടരൂ', open: 'തുറക്കുക', later: 'പിന്നീട്', where: { home: 'ഹോം', nss: 'NSS കലണ്ടർ', year: 'പൂർണ്ണ വർഷം', plan: 'പ്രവർത്തന പദ്ധതി', studio: 'സ്റ്റുഡിയോ', records: 'രേഖകൾ', settings: 'ക്രമീകരണങ്ങൾ' } },
  hi: { restored: 'ड्राफ़्ट वापस लाया गया', discard: 'हटाएँ', resume: 'अधूरा ड्राफ़्ट पूरा करें', open: 'खोलें', later: 'अभी नहीं', where: { home: 'होम', nss: 'NSS कैलेंडर', year: 'पूरा वर्ष', plan: 'कार्य योजना', studio: 'स्टूडियो', records: 'रिकॉर्ड', settings: 'सेटिंग्स' } }
};
const tx = () => TXT[document.documentElement.lang] || TXT.en;

const rawSet = Storage.prototype.setItem;
const readJson = key => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (_) { return {}; } };
let drafts = readJson(KEY);
for (const [context, entry] of Object.entries(drafts)) if (!entry || Date.now() - (entry.at || 0) > MAX_AGE) delete drafts[context];

let timer = 0;
function persist() {
  clearTimeout(timer);
  timer = 0;
  try {
    let text = JSON.stringify(drafts);
    // Drop the oldest drafts rather than filling the storage that holds real records.
    while (text.length > MAX_STORE && Object.keys(drafts).length) {
      delete drafts[Object.entries(drafts).sort((a, b) => a[1].at - b[1].at)[0][0]];
      text = JSON.stringify(drafts);
    }
    rawSet.call(localStorage, KEY, text);
  } catch (_) {}
}
const persistSoon = () => { if (!timer) timer = setTimeout(persist, 250); };

/* ---------- where a field lives ---------- */
let dialog = null; // { key, title, fn, args, state }
function modalKey() {
  const title = document.getElementById('mTitle')?.textContent || '';
  return dialog && dialog.title === title ? dialog.key : 'title:' + title;
}
function contextOf(field) {
  const overlay = field.closest('.nss-overlay');
  if (overlay) return 'overlay:' + (overlay.id || 'panel');
  if (field.closest('#modal')) return 'modal:' + modalKey();
  return 'page:' + (field.closest('.view')?.id || 'app');
}
function containerOf(context) {
  if (context.startsWith('modal:')) return document.getElementById('modal')?.classList.contains('on') && 'modal:' + modalKey() === context ? document.getElementById('mBody') : null;
  if (context.startsWith('overlay:')) return document.getElementById(context.slice(8));
  return document.getElementById(context.slice(5));
}
const fieldsIn = root => [...root.querySelectorAll('input,textarea,select')].filter(usable);
function usable(field) {
  if (!field.matches?.('input,textarea,select') || field.closest('[data-nodraft]')) return false;
  if (SKIP_IDS.has(field.id) || SKIP_TYPES.has((field.type || '').toLowerCase())) return false;
  return !field.disabled && !field.readOnly;
}
function fieldKey(field, context) {
  if (field.id) return field.id;
  if (field.name) return 'name:' + field.name;
  const root = containerOf(context);
  return root ? 'at:' + fieldsIn(root).indexOf(field) : '';
}
const valueOf = field => (field.type === 'checkbox' || field.type === 'radio' ? (field.checked ? '1' : '') : String(field.value));
function setValue(field, value) {
  if (field.type === 'checkbox' || field.type === 'radio') field.checked = value === '1';
  else {
    if (field.tagName === 'SELECT' && ![...field.options].some(o => o.value === value)) return false;
    field.value = value;
  }
  field.dispatchEvent(new Event('input', { bubbles: true }));
  field.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

/* ---------- capture ---------- */
let restoring = false;
function note(field) {
  if (restoring || !usable(field)) return;
  const context = contextOf(field), key = fieldKey(field, context);
  if (!key) return;
  const value = valueOf(field).slice(0, MAX_VALUE);
  const base = field.__nssBase ?? '';
  const entry = drafts[context] || (drafts[context] = { at: Date.now(), fields: {} });
  if (value === base) delete entry.fields[key];
  else entry.fields[key] = { v: value, d: base };
  entry.at = Date.now();
  if (!Object.keys(entry.fields).length) delete drafts[context];
  persistSoon();
  remember(context);
}
function baseline(field) {
  if (!usable(field) || field.__nssBase !== undefined) return;
  field.__nssBase = valueOf(field);
}
document.addEventListener('focusin', e => baseline(e.target), true);
document.addEventListener('pointerdown', e => baseline(e.target), true);
document.addEventListener('input', e => { baseline(e.target); note(e.target); }, true);
document.addEventListener('change', e => { baseline(e.target); note(e.target); }, true);

/* ---------- restore ---------- */
function chip(root, context) {
  if (root.querySelector(':scope > .nss-draft-chip')) return;
  const box = document.createElement('div');
  box.className = 'nss-draft-chip noPrint';
  box.setAttribute('data-nodraft', '1');
  const label = document.createElement('span');
  label.textContent = '📝 ' + tx().restored;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn tiny alt';
  button.textContent = tx().discard;
  button.onclick = () => {
    const entry = drafts[context];
    delete drafts[context];
    persist();
    if (entry) {
      restoring = true;
      fieldsIn(root).forEach(field => { const saved = entry.fields[fieldKey(field, context)]; if (saved) setValue(field, saved.d); });
      restoring = false;
    }
    box.remove();
  };
  box.append(label, button);
  root.prepend(box);
}
function restore() {
  for (const [context, entry] of Object.entries(drafts)) {
    const root = containerOf(context);
    if (!root) continue;
    let restored = 0;
    restoring = true;
    for (const field of fieldsIn(root)) {
      const saved = entry.fields[fieldKey(field, context)];
      // Only fill a field that still holds what the user started from.
      if (saved && valueOf(field) === saved.d && saved.v !== saved.d) {
        field.__nssBase = saved.d;
        if (setValue(field, saved.v)) restored++;
      }
    }
    restoring = false;
    if (restored) chip(root, context);
  }
}
let restoreTimer = 0;
const restoreSoon = () => { clearTimeout(restoreTimer); restoreTimer = setTimeout(restore, 120); };

/* ---------- clearing after a save ---------- */
let press = null;
document.addEventListener('click', e => {
  const button = e.target.closest?.('button, .btn, [role="button"]');
  if (!button) return;
  const context = contextOf(button);
  press = { context, at: Date.now() };
  if (/cancel/i.test(button.getAttribute('onclick') || '')) { delete drafts[context]; persist(); }
}, true);
function resync(context) {
  delete drafts[context];
  const root = containerOf(context);
  if (root) {
    root.querySelector(':scope > .nss-draft-chip')?.remove();
    fieldsIn(root).forEach(field => { if (field.__nssBase !== undefined && valueOf(field) !== field.__nssBase) note(field); });
  }
  persist();
}
Storage.prototype.setItem = function (key, value) {
  rawSet.call(this, key, value);
  if (this === window.localStorage && DATA_KEYS.has(key) && press && Date.now() - press.at < 15000) {
    const { context } = press;
    press = null;
    setTimeout(() => resync(context), 60);
  }
};

/* ---------- coming back to an unfinished form ---------- */
function remember(context) {
  const record = { context, at: Date.now(), view: document.querySelector('.view.on')?.id || 'home' };
  if (context.startsWith('modal:') && dialog) Object.assign(record, { fn: dialog.fn, args: dialog.args, state: dialog.state });
  try { rawSet.call(localStorage, LAST, JSON.stringify(record)); } catch (_) {}
}
function wrapOpener(name, keyOf) {
  const original = window[name];
  if (typeof original !== 'function') return;
  window[name] = function (...args) {
    const state = { vid: window._editingVolunteerId, att: window._editingAttendanceIndex, diary: window._editingDiaryIndex };
    dialog = { ...keyOf(args, state), fn: name, state, title: '' };
    const result = original.apply(this, args);
    dialog.title = document.getElementById('mTitle')?.textContent || '';
    restoreSoon();
    return result;
  };
}
function resumeBanner() {
  const last = readJson(LAST);
  if (!last.context || !drafts[last.context] || Date.now() - last.at > 7 * 86400000) return;
  const home = document.getElementById('home');
  if (!home) return;
  const t = tx();
  const box = document.createElement('div');
  box.className = 'card nss-resume noPrint';
  box.setAttribute('data-nodraft', '1');
  const words = document.createElement('div');
  words.className = 'grow';
  const strong = document.createElement('strong');
  strong.textContent = '✍️ ' + t.resume;
  const where = document.createElement('span');
  where.className = 'muted';
  where.textContent = last.fn === 'openDay' ? String(last.args?.[0] || '').slice(0, 10) : last.fn ? String(last.args?.[0] || '') : t.where[last.view] || '';
  words.append(strong, where);
  const open = document.createElement('button');
  open.type = 'button';
  open.className = 'btn tiny';
  open.textContent = t.open;
  open.onclick = () => {
    box.remove();
    if (last.fn && typeof window[last.fn] === 'function') {
      window._editingVolunteerId = last.state?.vid;
      window._editingAttendanceIndex = last.state?.att;
      window._editingDiaryIndex = last.state?.diary;
      window[last.fn](...(last.fn === 'openDay' ? [new Date(last.args[0])] : last.args || []));
    } else if (typeof window.show === 'function') {
      window.show(last.view);
      restoreSoon();
    }
  };
  const later = document.createElement('button');
  later.type = 'button';
  later.className = 'btn tiny alt';
  later.textContent = t.later;
  later.onclick = () => box.remove();
  box.append(words, open, later);
  home.prepend(box);
}

function init() {
  const style = document.createElement('style');
  style.textContent = '.nss-draft-chip{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px;padding:7px 10px;border-radius:10px;border:1px dashed #b7791f;background:#fff7e0;color:#7a4b00;font-size:11px;font-weight:800}html[data-theme="dark"] .nss-draft-chip{background:#2b2110;color:#ffd789}.nss-resume{display:flex;align-items:center;gap:8px;border-left:4px solid var(--gold,#f6c945)!important}.nss-resume strong{display:block;font-size:12px}';
  document.head.append(style);
  wrapOpener('openOps', args => ({ key: `ops:${args[0]}:${args[0] === 'volunteerEdit' ? window._editingVolunteerId : args[0] === 'diary' ? window._editingDiaryIndex ?? '' : args[0] === 'attendance' ? window._editingAttendanceIndex ?? '' : ''}`, args }));
  wrapOpener('openDay', args => {
    const d = new Date(args[0]), iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { key: 'day:' + iso, args: [iso + 'T12:00:00'] };
  });
  new MutationObserver(restoreSoon).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('click', e => { if (e.target.closest?.('#nav button')) restoreSoon(); });
  setTimeout(() => { resumeBanner(); restore(); }, 300);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
const flush = () => { if (timer) persist(); };
window.addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

window.NSS393_DRAFTS = { restore, flush: persist, clear: () => { drafts = {}; persist(); try { localStorage.removeItem(LAST); } catch (_) {} }, all: () => structuredClone(drafts) };
})();
