/* NSS 393 interface layer: unified appearance, safe restore, protected backup,
 * notifications, settings layout and backup reminder. Loads after the main script (uses S, save).
 */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SEC = window.NSS393_SECURITY;
const LAST_BACKUP = 'nss393-last-backup-v1';
const NOTIFY_KEY = 'nss393-notification-settings-v1';
const PHRASE = 'മനസ്സ് നന്നാവട്ടെ';
const isNative = () => !!window.Capacitor?.isNativePlatform?.();
const readJson = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (_) { return fallback; } };
const say = message => { if (typeof window.toast === 'function') window.toast(message); };

/* ---------- Appearance: one palette list plus light/dark/system ---------- */
const FREE = { blue: 'NSS Blue', red: 'NSS Red', calm: 'NSS Calm', green: 'Service Green', saffron: 'Saffron Mist', indigo: 'Indigo Glow' };
const REWARD = { monsoon: 'Monsoon Teal', sunrise: 'Sunrise', plum: 'Evening Plum' };
const unlocked = () => {
  const owned = window.NSS393_LEARN?.load().owned || [];
  return { ...FREE, ...Object.fromEntries(Object.entries(REWARD).filter(([k]) => owned.includes(`theme-${k}`))) };
};
function migrateAppearance() {
  const s = S.settings;
  if (s.palette && s.mode) return;
  const theme = s.theme || 'light';
  const old = { nssCalm: 'calm', serviceGreen: 'green', saffronMist: 'saffron', indigoGlow: 'indigo' }[s.colorTheme];
  s.palette = s.palette || old || (/^red/i.test(theme) ? 'red' : 'blue');
  s.mode = s.mode || (s.colorTheme === 'midnight' || /dark$/i.test(theme) ? 'dark' : theme === 'system' ? 'system' : 'light');
}
const systemDark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches;
function applyAppearance() {
  migrateAppearance();
  const palette = unlocked()[S.settings.palette] ? S.settings.palette : 'blue';
  const dark = S.settings.mode === 'dark' || (S.settings.mode === 'system' && systemDark());
  const root = document.documentElement;
  root.dataset.theme = dark ? 'dark' : 'light';
  root.dataset.palette = palette === 'red' ? 'red' : 'blue';
  root.dataset.accent = palette;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(root).getPropertyValue('--navy').trim() || '#0b1f55';
  if ($('appTheme')) {
    $('appTheme').innerHTML = Object.entries(unlocked()).map(([k, label]) => `<option value="${k}">${esc(label)}</option>`).join('');
    $('appTheme').value = palette;
  }
  if ($('appMode')) $('appMode').value = S.settings.mode;
}
function setPalette(key) { S.settings.palette = key; save(); applyAppearance(); }

/* ---------- Backups ---------- */
async function backupText() {
  return JSON.stringify({ app: 'NSS 393', formatVersion: 4, school: 'GHHS Pookkottumpadam', savedAt: new Date().toISOString(), data: S, appExtras: await collectNssDiscoveryBackupExtras() }, null, 2);
}
function download(text, name) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = name; a.style.display = 'none';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function askPassword(title, confirmTwice) {
  return new Promise(resolve => {
    const box = document.createElement('div');
    box.className = 'modal on';
    box.innerHTML = `<form class="sheet" role="dialog" aria-modal="true"><h3>${esc(title)}</h3>
      <label>Password<input class="input" type="password" name="p1" minlength="8" required autocomplete="off"></label>
      ${confirmTwice ? '<label>Repeat password<input class="input" type="password" name="p2" minlength="8" required autocomplete="off"></label><p class="muted">At least 8 characters. The password cannot be recovered. If you forget it, this file cannot be opened.</p>' : ''}
      <p class="muted" data-error role="alert"></p><button class="btn" type="submit">Continue</button> <button class="btn alt" type="button" data-cancel>Cancel</button></form>`;
    const done = value => { box.remove(); resolve(value); };
    box.querySelector('[data-cancel]').onclick = () => done(null);
    box.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const f = e.target;
      if (confirmTwice && f.p1.value !== f.p2.value) { box.querySelector('[data-error]').textContent = 'The passwords do not match.'; return; }
      done(f.p1.value);
    };
    document.body.appendChild(box);
    box.querySelector('input').focus();
  });
}
async function exportProtected() {
  const password = await askPassword('Protect this backup', true);
  if (!password) return;
  try {
    download(await SEC.encryptText(await backupText(), password), 'NSS_393_PROTECTED_BACKUP.json');
    markBackup();
    say('Protected backup created. Check that the file was saved.');
  } catch (e) { alert('Backup failed: ' + e.message); }
}
async function restoreBackupFile(file) {
  if (file.size > 80 * 1024 * 1024) throw new Error('This file is too large to be an NSS 393 backup.');
  let parsed;
  try { parsed = JSON.parse(await file.text()); } catch (_) { throw new Error('This file is not valid JSON.'); }
  if (SEC.isEncrypted(parsed)) {
    const password = await askPassword('Password for this backup', false);
    if (!password) return false;
    parsed = JSON.parse(await SEC.decryptObject(parsed, password));
  }
  parsed = SEC.sanitize(parsed);
  const data = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  if (!data || typeof data !== 'object' || Array.isArray(data) || !['settings', 'tasks', 'volunteers', 'records'].some(k => k in data)) throw new Error('This does not look like an NSS 393 backup.');
  const lists = ['tasks', 'records', 'custom', 'volunteers', 'diary', 'attendance', 'documentary'];
  if (lists.some(k => data[k] !== undefined && (!Array.isArray(data[k]) || data[k].some(x => !x || typeof x !== 'object')))) throw new Error('The backup has damaged record lists, so nothing was changed.');
  const count = k => Array.isArray(data[k]) ? data[k].length : 0;
  const summary = `${count('volunteers')} volunteer slots, ${count('diary')} diary entries, ${count('attendance')} attendance sessions, ${count('documentary')} documentary entries, ${count('tasks')} tasks, ${count('records')} records`;
  if (!confirm(`Restore the backup from ${parsed.savedAt || 'an imported file'}?\n\n${summary}\n\nThis replaces the current records on this device.`)) return false;
  const previous = localStorage.getItem(STORE);
  try {
    localStorage.setItem(STORE, JSON.stringify(data));
    if (parsed.appExtras) await restoreNssDiscoveryBackupExtras(parsed.appExtras);
  } catch (e) {
    if (previous !== null) localStorage.setItem(STORE, previous);
    throw new Error('Could not save the restored data (storage may be full). Your records were not replaced.');
  }
  alert('Backup restored. The app will now reload.');
  location.reload();
  return true;
}
function markBackup() { try { localStorage.setItem(LAST_BACKUP, String(Date.now())); } catch (_) {} backupBanner(); }
function hasRecords() {
  return ['tasks', 'records', 'diary', 'attendance', 'documentary'].some(k => S[k]?.length) || (S.volunteers || []).some(v => v.name);
}
function backupBanner() {
  const home = $('home'); if (!home) return;
  let box = $('backupReminder');
  const last = Number(localStorage.getItem(LAST_BACKUP)) || 0;
  const due = hasRecords() && Date.now() - last > 7 * 86400000;
  if (!due) { box?.remove(); return; }
  if (!box) {
    box = document.createElement('div'); box.id = 'backupReminder'; box.className = 'card notice';
    home.insertBefore(box, home.children[1] || null);
  }
  box.innerHTML = `<b>💾 ${last ? 'Your last backup is over a week old.' : 'No backup yet.'}</b><p class="muted">Records live only on this device. Uninstalling the app or clearing site data erases them.</p><button class="btn tiny" data-backup>Create protected backup</button>`;
  box.querySelector('[data-backup]').onclick = exportProtected;
}

/* ---------- Notifications ---------- */
async function permissionState() {
  if (isNative()) {
    if (!window.NSSNative) return 'loading';
    return (await window.NSSNative.permissionStatus()).display;
  }
  if (!('Notification' in window)) return 'unsupported';
  return Notification.permission === 'default' ? 'prompt' : Notification.permission;
}
async function requestPermission() {
  if (isNative()) return (await window.NSSNative.requestNotificationPermission()).display;
  if (!('Notification' in window)) return 'unsupported';
  return Notification.requestPermission();
}
async function showTest(body) {
  if (isNative()) return window.NSSNative.sendTestNotification(body);
  const options = { body, icon: './icon-192.png', badge: './icon-192.png', tag: 'nss393-test' };
  const reg = await navigator.serviceWorker?.getRegistration?.();
  // Android browsers only allow notifications through the service worker.
  if (reg?.showNotification) await reg.showNotification('NSS Unit 393', options);
  else new Notification('NSS Unit 393', options);
}
const STATE_TEXT = {
  granted: '✅ Notifications are allowed.',
  denied: '🚫 Notifications are blocked. Turn them on in your phone or browser settings for NSS 393, then come back.',
  prompt: 'Not allowed yet. Tap “Send test notification” and choose Allow.',
  'prompt-with-rationale': 'Not allowed yet. Tap “Send test notification” and choose Allow.',
  unsupported: 'This browser cannot show notifications. The Android app can.',
  loading: 'Still starting. Try again in a moment.'
};
function notifications() {
  const host = $('discPanel'); if (!host) return;
  const cfg = readJson(NOTIFY_KEY, {});
  host.onclick = null;
  host.innerHTML = `<h3>🔔 Notifications</h3><p id="notifyState" role="status" aria-live="polite">Checking permission…</p>
    <label>Message<input class="input" id="discNotifyPhrase" maxlength="90" value="${esc(cfg.phrase || PHRASE)}"></label>
    <div class="row"><button class="btn" id="discNotifyTest">Send test notification</button><button class="btn alt" id="discNotifySave">Save message</button></div>
    <p class="muted">${isNative() ? 'Dated reminders (Settings → Reminders) arrive around the time you set, even with the app closed. Android may delay them a few minutes to save battery.' : 'In a browser, only the test notification is shown. Dated reminders are delivered by the Android app.'}</p>`;
  const state = async () => { const s = await permissionState(); if ($('notifyState')) $('notifyState').textContent = STATE_TEXT[s] || s; return s; };
  const remember = () => { const phrase = $('discNotifyPhrase').value.trim() || PHRASE; try { localStorage.setItem(NOTIFY_KEY, JSON.stringify({ ...cfg, phrase })); } catch (_) {} return phrase; };
  $('discNotifySave').onclick = () => { remember(); say('Notification preferences saved'); };
  $('discNotifyTest').onclick = async () => {
    const button = $('discNotifyTest'); button.disabled = true;
    try {
      let current = await permissionState();
      if (current !== 'granted' && current !== 'unsupported') current = await requestPermission();
      if (current !== 'granted') { await state(); return; }
      await showTest(remember());
      $('notifyState').textContent = 'Test sent. Pull down your notification shade to see it.';
    } catch (e) { $('notifyState').textContent = 'Could not send the test: ' + e.message; }
    finally { button.disabled = false; }
  };
  state().catch(e => { $('notifyState').textContent = e.message; });
}

/* ---------- Settings layout ---------- */
function foldSettings() {
  const settings = $('settings'); if (!settings) return;
  [...settings.children].forEach((card, index) => {
    if (!card.classList.contains('card') || card.tagName === 'DETAILS') return;
    const heading = card.querySelector('h2,h3');
    if (!heading) return;
    const fold = document.createElement('details');
    fold.className = card.className + ' fold'; if (card.id) fold.id = card.id;
    if (index === 0) fold.open = true;
    const summary = document.createElement('summary');
    summary.appendChild(heading);
    fold.appendChild(summary);
    while (card.firstChild) fold.appendChild(card.firstChild);
    card.replaceWith(fold);
  });
}

function refresh() { applyAppearance(); window.NSS393_LEARN?.stats(); }

function boot() {
  applyAppearance();
  foldSettings();
  backupBanner();
  $('appTheme')?.addEventListener('change', e => setPalette(e.target.value));
  $('appMode')?.addEventListener('change', e => { S.settings.mode = e.target.value; save(); applyAppearance(); });
  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', applyAppearance);
  $('protectedExport')?.addEventListener('click', exportProtected);
  $('exportData')?.addEventListener('click', markBackup);
  $('nav')?.addEventListener('click', e => { if (e.target.closest('[data-v="home"]')) backupBanner(); });
  if (isNative()) document.querySelectorAll('.webOnly').forEach(el => { el.hidden = true; });
}
window.NSS393_UI = { refresh, setPalette, applyAppearance, restoreBackupFile, notifications, exportProtected, isNative };
if (document.readyState === 'complete') boot();
else document.addEventListener('DOMContentLoaded', boot, { once: true });
})();
