/* NSS ഗീതം page. The words are the unit's own copy: either added to nss393-anthem-words.txt
   in the project (shipped to every phone) or pasted on this phone. Nothing is uploaded. */
(() => {
'use strict';

const KEY = 'nss393-anthem-v1';
const AUDIO_DB = 'nss393-anthem-audio-v1';
const MAX_TEXT = 6000;
const MAX_AUDIO = 25 * 1024 * 1024;

const TXT = {
  en: {
    title: 'NSS Anthem (ഗീതം)', card: 'Sing together before a programme', open: 'Open',
    about: 'About the anthem', aboutText: 'The anthem asks for good hearts whatever one’s religion. It wishes for friendship, keeps truth as the goal and dharma as the path, and calls people of different faiths to join hands.',
    empty: 'Paste your unit’s copy of the anthem here. You only need to do this once.', placeholder: 'Paste the words here', save: 'Save words', edit: 'Edit words', cancel: 'Cancel', saved: 'Anthem saved on this device', needText: 'Paste the words first',
    smaller: 'Smaller text', larger: 'Larger text', scroll: 'Auto-scroll', stop: 'Stop', speed: 'Speed', attach: 'Add a recording', change: 'Change recording', remove: 'Remove recording', tooBig: 'Choose a recording under 25 MB', badAudio: 'That file could not be saved as a recording', close: 'Close', note: 'Saved only on this phone, and included in your backup (the recording is not).'
  },
  ml: {
    title: 'NSS ഗീതം', card: 'പരിപാടിക്കു മുമ്പ് ഒരുമിച്ചു പാടാം', open: 'തുറക്കുക',
    about: 'ഗീതത്തെക്കുറിച്ച്', aboutText: 'ഏതു മതക്കാരായാലും മനസ്സ് നന്മയുള്ളതാകണമെന്ന് ഈ ഗീതം ആഗ്രഹിക്കുന്നു. സൗഹൃദം പൂക്കണമെന്നും, സത്യം ലക്ഷ്യവും ധർമം വഴിയുമാകണമെന്നും, വിവിധ വിശ്വാസികൾ കൈകോർക്കണമെന്നും അത് ഓർമ്മിപ്പിക്കുന്നു.',
    empty: 'നിങ്ങളുടെ യൂണിറ്റിന്റെ ഗീതത്തിന്റെ പകർപ്പ് ഇവിടെ ഒട്ടിക്കൂ. ഒരിക്കൽ മതി.', placeholder: 'വരികൾ ഇവിടെ ഒട്ടിക്കൂ', save: 'വരികൾ സേവ് ചെയ്യുക', edit: 'വരികൾ തിരുത്തുക', cancel: 'റദ്ദാക്കുക', saved: 'ഗീതം ഈ ഫോണിൽ സേവ് ചെയ്തു', needText: 'ആദ്യം വരികൾ ഒട്ടിക്കൂ',
    smaller: 'ചെറിയ അക്ഷരം', larger: 'വലിയ അക്ഷരം', scroll: 'ഓട്ടോ-സ്ക്രോൾ', stop: 'നിർത്തുക', speed: 'വേഗം', attach: 'റെക്കോർഡിംഗ് ചേർക്കുക', change: 'റെക്കോർഡിംഗ് മാറ്റുക', remove: 'റെക്കോർഡിംഗ് നീക്കുക', tooBig: '25 MB-ൽ താഴെയുള്ള റെക്കോർഡിംഗ് തിരഞ്ഞെടുക്കൂ', badAudio: 'ആ ഫയൽ റെക്കോർഡിംഗായി സേവ് ചെയ്യാനായില്ല', close: 'അടയ്ക്കുക', note: 'ഈ ഫോണിൽ മാത്രം സൂക്ഷിക്കുന്നു; ബാക്കപ്പിൽ വരികൾ ഉൾപ്പെടും (റെക്കോർഡിംഗ് ഇല്ല).'
  },
  hi: {
    title: 'एनएसएस गीत (ഗീതം)', card: 'कार्यक्रम से पहले साथ गाएँ', open: 'खोलें',
    about: 'गीत के बारे में', aboutText: 'यह गीत कामना करता है कि धर्म कोई भी हो, मन अच्छा रहे। यह मित्रता, सत्य को लक्ष्य और धर्म को मार्ग मानने, तथा अलग-अलग आस्थाओं के लोगों के हाथ मिलाने की बात करता है।',
    empty: 'अपनी इकाई के गीत की प्रति यहाँ चिपकाएँ। यह एक ही बार करना है।', placeholder: 'गीत के शब्द यहाँ चिपकाएँ', save: 'शब्द सहेजें', edit: 'शब्द बदलें', cancel: 'रद्द करें', saved: 'गीत इस फ़ोन में सहेज लिया गया', needText: 'पहले शब्द चिपकाएँ',
    smaller: 'छोटा अक्षर', larger: 'बड़ा अक्षर', scroll: 'ऑटो-स्क्रॉल', stop: 'रोकें', speed: 'गति', attach: 'रिकॉर्डिंग जोड़ें', change: 'रिकॉर्डिंग बदलें', remove: 'रिकॉर्डिंग हटाएँ', tooBig: '25 MB से छोटी रिकॉर्डिंग चुनें', badAudio: 'वह फ़ाइल रिकॉर्डिंग के रूप में सहेजी नहीं जा सकी', close: 'बंद करें', note: 'केवल इस फ़ोन में रहता है; बैकअप में शब्द शामिल होते हैं (रिकॉर्डिंग नहीं)।'
  }
};
const lang = () => (['ml', 'hi'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en');
const tx = () => TXT[lang()];
const say = m => { if (typeof window.toast === 'function') window.toast(m); };

const readData = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); return d && typeof d === 'object' ? d : {}; } catch (_) { return {}; } };

// The unit's copy shipped with the app. Lines starting with # are notes, not words.
let shipped = '';
const wordsFrom = raw => String(raw).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n').filter(line => !line.trimStart().startsWith('#')).join('\n').trim().slice(0, MAX_TEXT);
async function loadShipped() {
  try {
    const response = await fetch('./nss393-anthem-words.txt');
    if (response.ok) shipped = wordsFrom(await response.text());
  } catch (_) {}
  if (shipped && overlay) render();
}
const writeData = patch => { try { localStorage.setItem(KEY, JSON.stringify({ ...readData(), ...patch })); return true; } catch (_) { say(tx().badAudio); return false; } };

function audioStore(mode, run) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(AUDIO_DB, 1);
    open.onupgradeneeded = () => open.result.createObjectStore('audio');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result, tr = db.transaction('audio', mode), request = run(tr.objectStore('audio'));
      tr.oncomplete = () => { db.close(); resolve(request?.result); };
      tr.onerror = tr.onabort = () => { db.close(); reject(tr.error); };
    };
  });
}

const el = (tag, className, text) => { const n = document.createElement(tag); if (className) n.className = className; if (text !== undefined) n.textContent = text; return n; };
const button = (label, className, onclick) => { const b = el('button', className, label); b.type = 'button'; b.onclick = onclick; return b; };

const CSS = `
.nss-overlay{position:fixed;inset:0;z-index:120;display:flex;flex-direction:column;background:var(--bg,#eef3fb);color:var(--ink,#12203c);border-top:var(--sat,0px) solid #06143b;border-bottom:var(--sab,0px) solid #06143b}
.nss-overlay header{display:flex;align-items:center;gap:8px;padding:11px 12px;background:linear-gradient(135deg,#123b91,#06143b);color:#fff;border-bottom:3px solid var(--gold,#f6c945)}
.nss-overlay header h2{margin:0;font-size:17px;flex:1}
.nss-overlay header button{border:0;border-radius:10px;padding:8px 12px;background:#ffffff22;color:#fff;font-weight:800}
.nss-anthem-tools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:8px 10px;border-bottom:1px solid var(--line,#dbe3f1)}
.nss-anthem-tools input[type=range]{width:96px}
.nss-anthem-body{flex:1;overflow:auto;padding:14px 16px 40vh;-webkit-overflow-scrolling:touch}
.nss-anthem-words{white-space:pre-wrap;text-align:center;line-height:1.95;font-weight:600;font-family:"Noto Sans Malayalam",system-ui,sans-serif}
.nss-anthem-body textarea{width:100%;min-height:42vh;font:inherit;font-size:15px;padding:12px;border-radius:12px;border:1px solid #b9c6dc;background:var(--card,#fff);color:inherit;line-height:1.7}
.nss-anthem-body audio{width:100%;margin:4px 0 10px}
.nss-anthem-card{display:flex;align-items:center;gap:12px}
.nss-anthem-card .glyph{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;background:linear-gradient(145deg,#c8102e,#2b3990);flex:0 0 auto}
.nss-anthem-card strong{display:block}
.nss-anthem-card .grow{flex:1}
`;

let overlay = null, lock = null, scroller = 0, audioUrl = '';
async function keepAwake() { try { lock = await navigator.wakeLock?.request('screen'); } catch (_) { lock = null; } }
function stopScroll() { cancelAnimationFrame(scroller); scroller = 0; }
function close() {
  if (!overlay) return;
  stopScroll();
  overlay.querySelector('audio')?.pause();
  overlay.remove();
  overlay = null;
  lock?.release?.().catch(() => {});
  lock = null;
  if (audioUrl) { URL.revokeObjectURL(audioUrl); audioUrl = ''; }
  document.body.style.overflow = '';
}

function editor(body, data) {
  const t = tx();
  body.textContent = '';
  const hint = el('p', 'muted', t.empty);
  const area = el('textarea');
  area.id = 'nssAnthemText';
  area.placeholder = t.placeholder;
  area.maxLength = MAX_TEXT;
  area.value = data.text || shipped;
  area.lang = 'ml';
  const row = el('div', 'row');
  row.append(button(t.save, 'btn', () => {
    const text = area.value.replace(/\r\n?/g, '\n').trim();
    if (!text && !shipped) { say(t.needText); return; }
    // Keep only a phone copy that differs, so later updates to the shipped words still show.
    if (writeData({ text: text === shipped ? '' : text, updatedAt: new Date().toISOString() })) { say(t.saved); render(); }
  }));
  if (data.text || shipped) row.append(button(t.cancel, 'btn alt', () => render()));
  body.append(hint, area, row, el('p', 'muted', t.note));
}

async function render() {
  if (!overlay) return;
  stopScroll();
  const t = tx(), data = readData();
  const tools = overlay.querySelector('.nss-anthem-tools'), body = overlay.querySelector('.nss-anthem-body');
  tools.textContent = '';
  body.textContent = '';
  if (audioUrl) { URL.revokeObjectURL(audioUrl); audioUrl = ''; }
  const about = el('details');
  about.append(el('summary', '', t.about), el('p', 'muted', t.aboutText));
  const text = data.text || shipped;
  if (!text) {
    tools.hidden = true;
    editor(body, data);
    body.append(about);
    return;
  }
  tools.hidden = false;
  const words = el('div', 'nss-anthem-words', text);
  words.lang = 'ml';
  let size = data.size || 21;
  words.style.fontSize = size + 'px';
  const resize = step => () => { size = Math.max(15, Math.min(40, size + step)); words.style.fontSize = size + 'px'; writeData({ size }); };
  const speed = el('input');
  speed.type = 'range';
  speed.min = '6';
  speed.max = '60';
  speed.value = String(data.speed || 18);
  speed.setAttribute('aria-label', t.speed);
  speed.onchange = () => writeData({ speed: Number(speed.value) });
  const audio = el('audio');
  audio.controls = true;
  audio.hidden = true;
  const play = button('▶ ' + t.scroll, 'btn tiny', () => {
    if (scroller) { stopScroll(); play.textContent = '▶ ' + t.scroll; return; }
    play.textContent = '⏸ ' + t.stop;
    let last = 0, position = body.scrollTop;
    const step = now => {
      if (!overlay) return;
      const dt = last ? (now - last) / 1000 : 0;
      last = now;
      if (!audio.hidden && !audio.paused && audio.duration > 0) {
        const end = words.offsetTop + words.offsetHeight - body.clientHeight * .55;
        position = Math.max(0, end - words.offsetTop) * (audio.currentTime / audio.duration);
      } else position += Number(speed.value) * dt;
      body.scrollTop = position;
      if (position >= body.scrollHeight - body.clientHeight - 1) { stopScroll(); play.textContent = '▶ ' + t.scroll; return; }
      scroller = requestAnimationFrame(step);
    };
    scroller = requestAnimationFrame(step);
  });
  const smaller = button('A−', 'btn tiny alt', resize(-2)), larger = button('A+', 'btn tiny alt', resize(2));
  smaller.setAttribute('aria-label', t.smaller);
  larger.setAttribute('aria-label', t.larger);
  const picker = el('input');
  picker.type = 'file';
  picker.accept = 'audio/*';
  picker.hidden = true;
  picker.id = 'nssAnthemAudio';
  picker.onchange = async () => {
    const file = picker.files?.[0];
    if (!file) return;
    if (file.size > MAX_AUDIO) { say(tx().tooBig); return; }
    if (file.type && !file.type.startsWith('audio/')) { say(tx().badAudio); return; }
    try { await audioStore('readwrite', s => s.put(file, 'recording')); render(); } catch (_) { say(tx().badAudio); }
  };
  const attach = button('🎙 ' + t.attach, 'btn tiny alt', () => picker.click());
  tools.append(play, smaller, larger, speed, attach, picker, button('✎ ' + t.edit, 'btn tiny alt', () => { stopScroll(); tools.hidden = true; editor(body, readData()); }));
  body.append(audio, words, about);
  try {
    const blob = await audioStore('readonly', s => s.get('recording'));
    if (blob && overlay && audio.isConnected) {
      audioUrl = URL.createObjectURL(blob);
      audio.src = audioUrl;
      audio.hidden = false;
      attach.textContent = '🎙 ' + t.change;
      tools.insertBefore(button(t.remove, 'btn tiny alt', async () => { try { await audioStore('readwrite', s => s.delete('recording')); } catch (_) {} render(); }), attach.nextSibling);
      audio.onplay = () => { if (!scroller) play.click(); };
    }
  } catch (_) {}
}

function open() {
  close();
  const t = tx();
  overlay = el('div', 'nss-overlay noPrint');
  overlay.id = 'nssAnthem';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', t.title);
  const header = el('header');
  const shut = button(t.close, '', close);
  shut.dataset.close = '1';
  header.append(el('h2', '', t.title), shut);
  overlay.append(header, el('div', 'nss-anthem-tools'), el('div', 'nss-anthem-body'));
  document.body.append(overlay);
  document.body.style.overflow = 'hidden';
  keepAwake();
  render();
}

function homeCard() {
  const hero = document.querySelector('#home .card.hero');
  if (!hero) return;
  document.getElementById('nssAnthemCard')?.remove();
  const t = tx();
  const card = el('div', 'card nss-anthem-card noPrint');
  card.id = 'nssAnthemCard';
  const words = el('div', 'grow');
  words.append(el('strong', '', t.title), el('span', 'muted', t.card));
  const glyph = el('span', 'glyph', '🎵');
  glyph.setAttribute('aria-hidden', 'true');
  card.append(glyph, words, button(t.open, 'btn tiny', open));
  hero.after(card);
}

function init() {
  const style = el('style');
  style.textContent = CSS;
  document.head.append(style);
  homeCard();
  loadShipped();
  new MutationObserver(() => { homeCard(); if (overlay) open(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
document.addEventListener('visibilitychange', () => { if (!document.hidden && overlay) keepAwake(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && overlay) close(); });

window.NSS393_ANTHEM = { open, close, has: () => !!(readData().text || shipped) };
})();
