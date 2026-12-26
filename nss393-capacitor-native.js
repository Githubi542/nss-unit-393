import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { LocalNotifications } from '@capacitor/local-notifications';

const native = Capacitor.isNativePlatform();
const REMINDER_KEY = 'nss393-local-reminders-v1';
const toBase64 = blob => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onerror = () => reject(reader.error || new Error('Could not read export'));
  reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
  reader.readAsDataURL(blob);
});
const safeName = name => String(name || 'NSS_393_export').replace(/[\\/:*?"<>|]/g, '_').slice(0,120);

async function shareBlob(blob, name, mimeType) {
  if (!native) throw new Error('Native share is only available in the APK');
  const path = `nss393-exports/${Date.now()}-${safeName(name)}`;
  const base64 = await toBase64(blob);
  const saved = await Filesystem.writeFile({ path, data: base64, directory: Directory.Cache, recursive: true });
  await Share.share({ title: 'NSS Unit 393 export', text: name, files: [saved.uri], dialogTitle: 'Save or share NSS 393 file' });
  return true;
}
function decodeDataUrl(url) {
  const match = /^data:([^;,]*)(;base64)?,([\s\S]*)$/i.exec(url);
  if (!match) throw new Error('Unsupported data URL');
  const type = match[1] || 'application/octet-stream';
  const raw = match[3];
  const bytes = match[2] ? Uint8Array.from(atob(raw), c => c.charCodeAt(0)) : new TextEncoder().encode(decodeURIComponent(raw));
  return new Blob([bytes], { type });
}
async function scheduleReminder(item) {
  if (!native || !item?.date || !item?.text) return;
  await LocalNotifications.createChannel({ id: 'nss393-reminders', name: 'NSS 393 reminders', description: 'Unit activity and deadline reminders', importance: 4, vibration: true });
  const permission = await LocalNotifications.checkPermissions();
  const granted = permission.display === 'granted' ? permission : await LocalNotifications.requestPermissions();
  if (granted.display !== 'granted') return;
  const [year, month, day] = item.date.split('-').map(Number);
  // Date-only reminders use 09:00 device-local time; no time was entered in the app.
  const at = new Date(year, month - 1, day, 9, 0, 0, 0);
  if (at.getTime() <= Date.now()) return;
  const id = ([...String(item.id)].reduce((h,c)=>((h*31+c.charCodeAt(0))>>>0),7) % 2147483646) + 1;
  await LocalNotifications.schedule({ notifications: [{ id, title: 'മനസ്സ് നന്നാകട്ടെ • NSS Unit 393', body: item.text, schedule: { at, allowWhileIdle: true }, extra: { reminderId: item.id } }] });
}
async function requestNotificationPermission() {
  if (!native) return { display: 'unsupported' };
  await LocalNotifications.createChannel({ id: 'nss393-reminders', name: 'NSS 393 reminders', description: 'Unit activity and deadline reminders', importance: 4, vibration: true });
  const current = await LocalNotifications.checkPermissions();
  return current.display === 'granted' ? current : await LocalNotifications.requestPermissions();
}
async function sendTestNotification(body='മനസ്സ് നന്നാകട്ടെ') {
  if (!native) throw new Error('Native notification is available only in the Android app.');
  const permission = await requestNotificationPermission();
  if (permission.display !== 'granted') throw new Error('Notification permission was not granted.');
  await LocalNotifications.schedule({ notifications: [{ id: 393001, title: 'NSS Unit 393', body: String(body).slice(0, 90), schedule: { at: new Date(Date.now() + 1500) }, channelId: 'nss393-reminders' }] });
  return true;
}
async function cancelReminder(itemId) {
  if (!native) return;
  const id = ([...String(itemId)].reduce((h,c)=>((h*31+c.charCodeAt(0))>>>0),7) % 2147483646) + 1;
  try { await LocalNotifications.cancel({ notifications: [{ id }] }); } catch (_) {}
}
async function syncReminders() {
  if (!native) return;
  try {
    const list = JSON.parse(localStorage.getItem(REMINDER_KEY) || '[]');
    for (const item of list) await scheduleReminder(item);
  } catch (e) { console.warn('NSS reminder notification sync skipped', e); }
}

window.NSSNative = {
  isNative: native,
  async shareBlob(blob, name, mimeType) { return shareBlob(blob, name, mimeType); },
  async shareText(text, name='NSS_393_export.txt', mimeType='text/plain') {
    return shareBlob(new Blob([text], { type: mimeType }), name, mimeType);
  },
  async shareDataUrl(url, name) {
    if (!native) return false;
    return shareBlob(decodeDataUrl(url), name || 'NSS_393_export');
  },
  async scheduleReminder(item) { return scheduleReminder(item); },
  async requestNotificationPermission() { return requestNotificationPermission(); },
  async sendTestNotification(body) { return sendTestNotification(body); },
  async cancelReminder(id) { return cancelReminder(id); },
  async syncReminders() { return syncReminders(); }
};

// Capture generated downloads (JSON/CSV/PNG/WebM/PDF/HTML) and offer Android's
// native share sheet. The user chooses a destination; the app does not upload files.
if (native) {
  document.addEventListener('click', event => {
    const anchor = event.target?.closest?.('a[download]');
    if (!anchor) return;
    const href = anchor.href || '';
    if (!(href.startsWith('blob:') || href.startsWith('data:'))) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const name = anchor.download || 'NSS_393_export';
    const task = href.startsWith('blob:')
      ? fetch(href).then(r => r.blob()).then(blob => shareBlob(blob, name, blob.type))
      : shareBlob(decodeDataUrl(href), name);
    task.catch(err => alert('Could not open Android share/save options: ' + (err?.message || 'export failed')));
  }, true);
  if (document.readyState === 'complete') syncReminders();
  else window.addEventListener('load', () => { syncReminders(); }, { once: true });
}
