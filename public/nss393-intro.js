/* NSS 393 opening sequence: dawn at the Konark Sun Temple, the stone chariot wheel,
 * then the wheel breaks into thousands of points of light that re-form as the NSS badge.
 * Per frame only transforms and opacity change (composited by the GPU) and the particle
 * morph runs inside a WebGL vertex shader, so the main thread stays almost idle. */
(() => {
'use strict';
const root = document.getElementById('nss393Intro');
if (!root) return;
const PREF = 'nss393-intro-pref';   // smart (default) | full | short | off
const DAY = 'nss393-intro-day';
const read = (s, k) => { try { return s.getItem(k); } catch (_) { return null; } };
const write = (s, k, v) => { try { s.setItem(k, v); } catch (_) {} };
const manual = !!window.__nssIntroManual;

let finished = false, gl = null, raf = 0;
// On Android the native splash stays up until the first frame can be drawn.
function hideSplash() {
  try { window.Capacitor?.Plugins?.SplashScreen?.hide?.()?.catch?.(() => {}); } catch (_) {}
}
function done() {
  if (finished) return;
  finished = true;
  cancelAnimationFrame(raf);
  try { gl && gl.getExtension('WEBGL_lose_context') && gl.getExtension('WEBGL_lose_context').loseContext(); } catch (_) {}
  root.remove();
  document.documentElement.classList.remove('nssi-lock');
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hideSplash, { once: true });
  else hideSplash();
  window.NSS393_INTRO_DONE = true;
  window.dispatchEvent(new Event('nss393:intro-done'));
}

const pref = read(localStorage, PREF) || 'smart';
if (!manual && (pref === 'off' || read(sessionStorage, 'nss393-intro-seen'))) { done(); return; }
write(sessionStorage, 'nss393-intro-seen', '1');
const now = new Date();
const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mode = reduced ? 'still'
  : pref === 'short' ? 'short'
  : pref === 'full' ? 'full'
  : (read(localStorage, DAY) === today ? 'short' : 'full');
write(localStorage, DAY, today);
document.documentElement.classList.add('nssi-lock');

let lang = 'en';
try { lang = JSON.parse(read(localStorage, 'nss393-unit-v1') || '{}').settings?.lang || 'en'; } catch (_) {}
const TEXT = {
  en: { title: 'NSS UNIT 393', motto: 'NOT ME BUT YOU', sub: 'National Service Scheme', skip: 'Skip' },
  ml: { title: 'എൻ.എസ്.എസ്. യൂണിറ്റ് 393', motto: 'ഞാനല്ല, നിങ്ങളാണ്', sub: 'NOT ME BUT YOU', skip: 'ഒഴിവാക്കുക' },
  hi: { title: 'एन.एस.एस. इकाई 393', motto: 'मैं नहीं, बल्कि आप', sub: 'NOT ME BUT YOU', skip: 'छोड़ें' }
}[lang] || null;
const words = TEXT || { title: 'NSS UNIT 393', motto: 'NOT ME BUT YOU', sub: 'National Service Scheme', skip: 'Skip' };

// ---------- geometry ----------
const TAU = Math.PI * 2;
const W = Math.max(280, window.innerWidth), H = Math.max(360, window.innerHeight);
const DPR = Math.min(window.devicePixelRatio || 1, 2);
const L = Math.round(Math.min(W * 0.72, H * 0.42, 440));       // badge size
const C = { x: W / 2, y: H * 0.42 };                              // badge centre
const WR = L * 0.56;                                              // wheel radius when centred
const SW = Math.ceil(WR * 2.08);                                  // wheel canvas size
const Tw = Math.min(W * 1.06, H * 0.82, 760);                     // temple width
const G = Math.min(H * 0.8, H - 70);                              // ground line
const ph = Tw * 0.17;                                             // platform height
const SMALL = { x: W / 2 + Tw * 0.215, y: G - ph * 0.5, r: ph * 0.39 }; // the wheel we fly into

const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const inOut = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const out = x => 1 - Math.pow(1 - x, 3);
const lerp = (a, b, k) => a + (b - a) * k;

root.innerHTML = `
<div class="nssi-layer nssi-night"></div><div class="nssi-layer nssi-dawn"></div>
<canvas class="nssi-layer nssi-stars"></canvas>
<div class="nssi-sun"></div>
<canvas class="nssi-layer nssi-temple"></canvas>
<canvas class="nssi-wheel"></canvas>
<canvas class="nssi-layer nssi-dust"></canvas>
<canvas class="nssi-layer nssi-gl"></canvas>
<div class="nssi-ring"></div>
<img class="nssi-logo" alt="">
<div class="nssi-title"><b></b><span></span><em></em></div>
<button type="button" class="nssi-skip"></button>`;
const q = s => root.querySelector(s);
const night = q('.nssi-night'), dawn = q('.nssi-dawn'), stars = q('.nssi-stars'), sun = q('.nssi-sun'),
  temple = q('.nssi-temple'), wheel = q('.nssi-wheel'), dust = q('.nssi-dust'), glc = q('.nssi-gl'),
  ring = q('.nssi-ring'), logo = q('.nssi-logo'), title = q('.nssi-title'), skip = q('.nssi-skip');
root.style.background = 'transparent';
title.lang = lang;
title.children[0].textContent = words.title;
title.children[1].textContent = words.motto;
title.children[2].textContent = words.sub;
const greeting = window.NSS393_SEASONS?.greeting?.(now, lang);
if (greeting) title.children[2].textContent = greeting;
skip.textContent = words.skip;
skip.setAttribute('aria-label', words.skip);
Object.assign(logo.style, { width: L + 'px', height: L + 'px', transform: `translate3d(${C.x - L / 2}px,${C.y - L / 2}px,0)` });
Object.assign(ring.style, { width: L + 'px', height: L + 'px', left: (C.x - L / 2) + 'px', top: (C.y - L / 2) + 'px' });
title.style.top = (C.y + L / 2 + 18) + 'px';

function canvas2d(c, w, h) {
  c.width = Math.round(w * DPR); c.height = Math.round(h * DPR);
  c.style.width = w + 'px'; c.style.height = h + 'px';
  const x = c.getContext('2d');
  x.setTransform(DPR, 0, 0, DPR, 0, 0);
  return x;
}
let seed = 393;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---------- the Konark chariot wheel (13th century carving, drawn procedurally) ----------
function drawWheel(x, cx, cy, R, detail) {
  const stone = x.createRadialGradient(cx - R * 0.45, cy - R * 0.55, R * 0.1, cx, cy, R * 1.25);
  stone.addColorStop(0, '#f8dcab'); stone.addColorStop(0.42, '#cc9560'); stone.addColorStop(0.78, '#9a6138'); stone.addColorStop(1, '#5e3319');
  const off = Math.max(0.6, R * 0.016);
  const emboss = (path, fill) => {
    x.save(); x.translate(off * 0.8, off); path(); x.fillStyle = 'rgba(28,10,3,.55)'; x.fill(); x.restore();
    path(); x.fillStyle = fill || stone; x.fill();
    if (detail) { path(); x.lineWidth = Math.max(0.5, R * 0.005); x.strokeStyle = 'rgba(255,232,196,.5)'; x.stroke(); }
  };
  const disc = (px, py, r) => () => { x.beginPath(); x.arc(px, py, r, 0, TAU); };
  const annulus = (r0, r1) => () => { x.beginPath(); x.arc(cx, cy, r1, 0, TAU); x.moveTo(cx + r0, cy); x.arc(cx, cy, r0, TAU, 0, true); };
  const at = (a, r) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];

  // eight slender beaded spokes
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8 + TAU / 16;
    emboss(() => {
      x.beginPath();
      const p = [at(a - 0.085, R * 0.2), at(a - 0.014, R * 0.8), at(a + 0.014, R * 0.8), at(a + 0.085, R * 0.2)];
      x.moveTo(p[0][0], p[0][1]); for (let k = 1; k < 4; k++) x.lineTo(p[k][0], p[k][1]); x.closePath();
    });
    for (let k = 0.3; k < 0.79; k += detail ? 0.062 : 0.14) { const [px, py] = at(a, R * k); emboss(disc(px, py, R * 0.022)); }
  }
  // eight broad carved spokes with a medallion on each
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8 - TAU / 4;
    const petal = (inset) => () => {
      const p0 = at(a, R * (0.2 + inset)), p1 = at(a - 0.2 + inset, R * 0.46), p2 = at(a, R * (0.8 - inset)), p3 = at(a + 0.2 - inset, R * 0.46);
      x.beginPath(); x.moveTo(p0[0], p0[1]);
      x.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
      x.quadraticCurveTo(p3[0], p3[1], p0[0], p0[1]);
    };
    emboss(petal(0));
    if (detail) {
      petal(0.055)(); x.lineWidth = R * 0.008; x.strokeStyle = 'rgba(74,36,14,.75)'; x.stroke();
      for (let k = 0.27; k < 0.4; k += 0.045) { const [px, py] = at(a, R * k); emboss(disc(px, py, R * 0.012)); }
    }
    const [mx, my] = at(a, R * 0.555);
    emboss(disc(mx, my, R * 0.092));
    emboss(disc(mx, my, R * 0.062), '#a56a3e');
    for (let k = 0; k < (detail ? 10 : 6); k++) {
      const b = k * TAU / (detail ? 10 : 6);
      emboss(disc(mx + Math.cos(b) * R * 0.04, my + Math.sin(b) * R * 0.04, R * 0.015));
    }
    emboss(disc(mx, my, R * 0.02));
  }
  // inner rim
  emboss(annulus(R * 0.775, R * 0.845), '#b37a49');
  for (let i = 0; i < (detail ? 96 : 32); i++) { const [px, py] = at(i * TAU / (detail ? 96 : 32), R * 0.81); emboss(disc(px, py, R * 0.014)); }
  // broad outer rim with rosettes and two rows of beads
  emboss(annulus(R * 0.845, R * 0.995));
  const roses = detail ? 36 : 16;
  for (let i = 0; i < roses; i++) {
    const a = i * TAU / roses, [px, py] = at(a, R * 0.92);
    emboss(disc(px, py, R * 0.038), '#b7804d');
    if (detail) for (let k = 0; k < 6; k++) { const b = k * TAU / 6 + a; emboss(disc(px + Math.cos(b) * R * 0.023, py + Math.sin(b) * R * 0.023, R * 0.01)); }
    emboss(disc(px, py, R * 0.012), '#f0cf9b');
  }
  for (const [r, n, s] of [[0.978, 132, 0.011], [0.862, 112, 0.01]]) {
    for (let i = 0; i < (detail ? n : n / 3); i++) { const [px, py] = at(i * TAU / (detail ? n : n / 3), R * r); emboss(disc(px, py, R * s * (detail ? 1 : 1.8))); }
  }
  // hub with lotus
  emboss(disc(cx, cy, R * 0.255));
  emboss(annulus(R * 0.215, R * 0.238), '#8d5630');
  for (let i = 0; i < 16; i++) {
    const a = i * TAU / 16;
    emboss(() => {
      const p0 = at(a - 0.16, R * 0.13), p1 = at(a, R * 0.215), p2 = at(a + 0.16, R * 0.13);
      x.beginPath(); x.moveTo(p0[0], p0[1]);
      x.quadraticCurveTo(...at(a - 0.12, R * 0.2), p1[0], p1[1]);
      x.quadraticCurveTo(...at(a + 0.12, R * 0.2), p2[0], p2[1]);
    }, '#d9a86f');
  }
  emboss(disc(cx, cy, R * 0.13), '#a86b3d');
  emboss(disc(cx, cy, R * 0.09));
  for (let i = 0; i < 8; i++) { const [px, py] = at(i * TAU / 8, R * 0.108); emboss(disc(px, py, R * 0.014)); }
  emboss(disc(cx, cy, R * 0.042), '#f3d29d');
}

function buildWheelCanvas() {
  const x = canvas2d(wheel, SW, SW);
  drawWheel(x, SW / 2, SW / 2, WR, true);
  x.globalCompositeOperation = 'source-atop';
  seed = 2024;
  for (let i = 0; i < 2600; i++) {   // stone grain
    x.fillStyle = rand() < 0.55 ? 'rgba(60,26,8,.22)' : 'rgba(255,236,200,.18)';
    const s = 0.6 + rand() * 1.6;
    x.fillRect(rand() * SW, rand() * SW, s, s);
  }
  const light = x.createLinearGradient(0, 0, SW, SW);
  light.addColorStop(0, 'rgba(255,224,160,.30)'); light.addColorStop(0.5, 'rgba(255,224,160,0)'); light.addColorStop(1, 'rgba(20,6,30,.38)');
  x.fillStyle = light; x.fillRect(0, 0, SW, SW);
  x.globalCompositeOperation = 'source-over';
}

// ---------- temple silhouette with rim light ----------
function buildTemple() {
  const x = canvas2d(temple, W, H);
  const cx = W / 2;
  const rim = x.createLinearGradient(0, G - Tw * 0.9, 0, G);
  rim.addColorStop(0, '#ffd58a'); rim.addColorStop(1, '#a4572f');
  const body = x.createLinearGradient(0, G - Tw * 0.85, 0, G);
  body.addColorStop(0, '#3a2150'); body.addColorStop(0.55, '#2a163b'); body.addColorStop(1, '#190d28');
  const block = (px, py, w, h, r) => {
    x.beginPath(); x.roundRect ? x.roundRect(px, py, w, h, r || 2) : x.rect(px, py, w, h);
    x.fillStyle = body; x.fill();
    x.fillStyle = rim; x.fillRect(px + 1, py, w - 2, Math.max(1, Tw * 0.0035));
  };
  // ground
  const earth = x.createLinearGradient(0, G, 0, H);
  earth.addColorStop(0, '#1b0f2b'); earth.addColorStop(1, '#07101f');
  x.fillStyle = earth; x.fillRect(0, G - 1, W, H - G + 2);

  // hall (jagamohana) on the platform
  const top = G - ph;
  const bodyW = Tw * 0.44, bodyH = ph * 1.08;
  block(cx - bodyW / 2, top - bodyH, bodyW, bodyH);
  for (const k of [-0.36, -0.2, 0.2, 0.36]) block(cx + k * bodyW - Tw * 0.022, top - bodyH + 4, Tw * 0.044, bodyH - 4);
  for (let i = 1; i < 4; i++) { x.fillStyle = 'rgba(255,190,110,.20)'; x.fillRect(cx - bodyW / 2, top - bodyH * i / 4, bodyW, 1); }
  // doorway with lamp light
  const dw = Tw * 0.085, dh = bodyH * 0.72;
  const glow = x.createRadialGradient(cx, top - dh * 0.35, 1, cx, top - dh * 0.35, dh * 0.8);
  glow.addColorStop(0, '#ffd27a'); glow.addColorStop(0.5, '#c4652d'); glow.addColorStop(1, '#2a1030');
  x.beginPath(); x.moveTo(cx - dw / 2, top); x.lineTo(cx - dw / 2, top - dh * 0.72);
  x.quadraticCurveTo(cx, top - dh * 1.12, cx + dw / 2, top - dh * 0.72); x.lineTo(cx + dw / 2, top); x.closePath();
  x.fillStyle = glow; x.fill(); x.lineWidth = Math.max(1, Tw * 0.006); x.strokeStyle = rim; x.stroke();
  // three tiers of the pyramidal roof
  let y = top - bodyH;
  const tier = (w0, w1, n, sh) => {
    for (let i = 0; i < n; i++) {
      const w = lerp(w0, w1, i / Math.max(1, n - 1));
      y -= sh; block(cx - w / 2, y, w, sh * 0.78, sh * 0.3);
      x.fillStyle = body; x.fillRect(cx - w * 0.47, y + sh * 0.7, w * 0.94, sh * 0.32);
    }
  };
  const neck = (w, h) => {
    y -= h; block(cx - w / 2, y, w, h);
    for (let i = 0; i < 7; i++) {   // standing figures on the ledge
      const px = cx - w * 0.46 + i * w * 0.92 / 6;
      x.beginPath(); x.ellipse(px, y + h * 0.52, w * 0.016, h * 0.44, 0, 0, TAU); x.fillStyle = 'rgba(255,184,112,.34)'; x.fill();
    }
  };
  tier(Tw * 0.54, Tw * 0.45, 5, Tw * 0.021);
  neck(Tw * 0.35, Tw * 0.045);
  tier(Tw * 0.41, Tw * 0.33, 5, Tw * 0.019);
  neck(Tw * 0.24, Tw * 0.04);
  tier(Tw * 0.29, Tw * 0.23, 3, Tw * 0.018);
  // bell, ribbed amalaka and finial
  y -= Tw * 0.034; block(cx - Tw * 0.07, y, Tw * 0.14, Tw * 0.036, Tw * 0.03);
  y -= Tw * 0.03;
  x.beginPath(); x.ellipse(cx, y + Tw * 0.016, Tw * 0.092, Tw * 0.024, 0, 0, TAU); x.fillStyle = body; x.fill();
  x.strokeStyle = rim; x.lineWidth = 1; x.stroke();
  for (let i = -5; i <= 5; i++) { x.beginPath(); x.ellipse(cx + i * Tw * 0.0165, y + Tw * 0.016, Tw * 0.006, Tw * 0.021, 0, 0, TAU); x.stroke(); }
  y -= Tw * 0.02; block(cx - Tw * 0.028, y, Tw * 0.056, Tw * 0.022, Tw * 0.015);
  x.beginPath(); x.moveTo(cx - Tw * 0.008, y); x.lineTo(cx, y - Tw * 0.034); x.lineTo(cx + Tw * 0.008, y); x.fillStyle = '#ffd58a'; x.fill();

  // platform with mouldings
  block(cx - Tw * 0.49, top, Tw * 0.98, ph * 1.0);
  block(cx - Tw * 0.505, top - ph * 0.05, Tw * 1.01, ph * 0.08);
  block(cx - Tw * 0.51, G - ph * 0.09, Tw * 1.02, ph * 0.1);
  for (let i = 0; i < 46; i++) { x.fillStyle = 'rgba(255,184,112,.22)'; x.fillRect(cx - Tw * 0.48 + i * Tw * 0.021, top + ph * 0.07, Tw * 0.008, ph * 0.07); }
  // stairway
  x.beginPath(); x.moveTo(cx - Tw * 0.07, top); x.lineTo(cx + Tw * 0.07, top); x.lineTo(cx + Tw * 0.1, G); x.lineTo(cx - Tw * 0.1, G); x.closePath();
  x.fillStyle = '#35203f'; x.fill();
  for (let i = 1; i < 9; i++) {
    const k = i / 9, hw = lerp(Tw * 0.07, Tw * 0.1, k);
    x.fillStyle = 'rgba(255,196,128,.45)'; x.fillRect(cx - hw, lerp(top, G, k), hw * 2, 1);
  }
  // carved wheels on the platform (the right-hand inner one is where the camera goes)
  for (const k of [-0.385, -0.215, 0.215, 0.385]) drawWheel(x, cx + k * Tw, SMALL.y, SMALL.r, false);
  // horses of the sun chariot, rearing beside the stairs
  const horse = (hx, dir) => {          // rearing horse, drawn facing right
    x.save(); x.translate(hx, G); x.scale(dir * Tw / 640, Tw / 640);
    const bodyPath = () => {
      x.beginPath(); x.moveTo(-12, 0);
      x.bezierCurveTo(-10, -10, -16, -18, -20, -24); x.bezierCurveTo(-30, -36, -20, -52, -4, -50);
      x.bezierCurveTo(4, -52, 6, -66, 14, -76); x.lineTo(17, -86); x.lineTo(21, -78);
      x.bezierCurveTo(28, -76, 34, -68, 40, -60); x.bezierCurveTo(40, -55, 35, -54, 31, -57); x.lineTo(24, -62);
      x.bezierCurveTo(22, -52, 26, -46, 22, -40); x.bezierCurveTo(30, -40, 36, -38, 38, -26); x.lineTo(33, -24);
      x.bezierCurveTo(31, -32, 26, -32, 18, -32); x.bezierCurveTo(24, -28, 30, -24, 26, -14); x.lineTo(21, -15);
      x.bezierCurveTo(23, -22, 16, -24, 8, -26); x.bezierCurveTo(2, -26, -2, -24, -3, -20);
      x.bezierCurveTo(-6, -14, 0, -8, 1, 0); x.lineTo(-4, 0); x.bezierCurveTo(-6, -8, -10, -12, -11, -16);
      x.bezierCurveTo(-8, -10, -6, -6, -7, 0); x.closePath();
    };
    const hide = x.createLinearGradient(-20, -86, 20, 0);
    hide.addColorStop(0, '#d9a268'); hide.addColorStop(0.45, '#98603a'); hide.addColorStop(1, '#4e2a19');
    x.fillStyle = hide;
    x.beginPath(); x.moveTo(-21, -40); x.bezierCurveTo(-38, -44, -36, -18, -30, -6); x.bezierCurveTo(-30, -22, -28, -32, -18, -32); x.fill();
    bodyPath(); x.fill();
    x.lineWidth = 1.6; x.strokeStyle = 'rgba(255,190,110,.85)';
    x.beginPath(); x.moveTo(-20, -44); x.bezierCurveTo(-14, -52, -8, -50, -4, -50); x.bezierCurveTo(4, -52, 6, -66, 14, -76); x.lineTo(17, -86); x.lineTo(21, -78); x.bezierCurveTo(28, -76, 34, -68, 40, -60); x.stroke();
    x.lineWidth = 1; for (let i = 0; i < 6; i++) { const k = i / 6; x.beginPath(); x.moveTo(13 - k * 13, -74 + k * 24); x.quadraticCurveTo(3 - k * 14, -72 + k * 26, 0 - k * 12, -60 + k * 20); x.stroke(); }
    x.restore();
  };
  horse(cx - Tw * 0.128, -1); horse(cx + Tw * 0.128, 1);
  // coconut palms
  const palm = (px, hgt, lean) => {
    const tx = px + lean, ty = G - hgt;
    x.beginPath(); x.moveTo(px - Tw * 0.011, G + 6); x.quadraticCurveTo(px + lean * 0.25, G - hgt * 0.55, tx - Tw * 0.005, ty);
    x.lineTo(tx + Tw * 0.005, ty); x.quadraticCurveTo(px + lean * 0.25 + Tw * 0.015, G - hgt * 0.55, px + Tw * 0.011, G + 6);
    x.fillStyle = '#10081d'; x.fill();
    for (const [dx, dy] of [[-0.16, 0.02], [-0.12, -0.06], [-0.03, -0.1], [0.08, -0.08], [0.16, -0.01], [0.1, 0.07], [-0.1, 0.08]]) {
      x.beginPath(); x.moveTo(tx, ty);
      x.quadraticCurveTo(tx + dx * Tw * 0.5, ty + dy * Tw - Tw * 0.055, tx + dx * Tw, ty + dy * Tw);
      x.quadraticCurveTo(tx + dx * Tw * 0.45, ty + dy * Tw * 0.5 - Tw * 0.008, tx, ty);
      x.fill();
    }
  };
  palm(cx - Math.min(W * 0.47, Tw * 0.56), Tw * 0.6, Tw * 0.04);
  palm(cx + Math.min(W * 0.47, Tw * 0.56), Tw * 0.48, -Tw * 0.035);
}

function buildSky() {
  const x = canvas2d(stars, W, H);
  seed = 11;
  for (let i = 0; i < 170; i++) {
    const r = rand() * 1.25 + 0.25;
    x.globalAlpha = 0.35 + rand() * 0.65;
    x.fillStyle = rand() < 0.15 ? '#ffe2a8' : '#dfe8ff';
    x.beginPath(); x.arc(rand() * W, rand() * G * 0.85, r, 0, TAU); x.fill();
  }
  x.globalAlpha = 1;
  const d = canvas2d(dust, W, H);
  for (let i = 0; i < 60; i++) {
    const px = rand() * W, py = rand() * H * 1.12, r = rand() * 1.1 + 0.4;
    const g = d.createRadialGradient(px, py, 0, px, py, r * 3);
    g.addColorStop(0, 'rgba(255,214,140,.7)'); g.addColorStop(1, 'rgba(255,190,90,0)');
    d.fillStyle = g; d.fillRect(px - r * 3, py - r * 3, r * 6, r * 6);
  }
  const s = Tw * 0.62;
  Object.assign(sun.style, { width: s + 'px', height: s + 'px', left: (W / 2 - s / 2) + 'px', top: (G - ph - Tw * 0.36 - s / 2) + 'px' });
}

// ---------- particles: wheel → badge ----------
const HANDOFF = 2.95;                                  // timeline second the wheel becomes light
const wheelAngle = t => 2.35 * inOut(seg(t, 0.9, HANDOFF));
let count = 0, drawCount = 0, uP, uAlpha;
const SAMPLE = Math.min(W, H) < 360 || (navigator.hardwareConcurrency || 8) <= 4 ? 140 : 176;

function sample(source) {
  const c = document.createElement('canvas'); c.width = c.height = SAMPLE;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(source, 0, 0, SAMPLE, SAMPLE);
  const d = x.getImageData(0, 0, SAMPLE, SAMPLE).data, pts = [];
  for (let j = 0; j < SAMPLE; j++) for (let i = 0; i < SAMPLE; i++) {
    const k = (j * SAMPLE + i) * 4;
    if (d[k + 3] > 140) {
      const u = (i + 0.5) / SAMPLE - 0.5, v = (j + 0.5) / SAMPLE - 0.5;
      pts.push({ u, v, r: d[k] / 255, g: d[k + 1] / 255, b: d[k + 2] / 255, a: Math.round(Math.atan2(v, u) * 30), d: Math.hypot(u, v) });
    }
  }
  return pts.sort((p, q) => p.a - q.a || p.d - q.d);
}

function buildParticles() {
  if (!(logo.complete && logo.naturalWidth)) return false;
  gl = glc.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) return false;
  const to = sample(logo), from = sample(wheel);
  if (!to.length || !from.length) return false;
  glc.width = Math.round(W * DPR); glc.height = Math.round(H * DPR);
  glc.style.width = W + 'px'; glc.style.height = H + 'px';
  count = to.length;
  const F = 11, data = new Float32Array(count * F);
  const cos = Math.cos(wheelAngle(HANDOFF)), sin = Math.sin(wheelAngle(HANDOFF));
  const order = Array.from({ length: count }, (_, i) => i);
  seed = 99;
  for (let i = count - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  for (let n = 0; n < count; n++) {
    const i = order[n], t = to[i], f = from[Math.floor(i * from.length / count)];
    const fx = f.u * SW, fy = f.v * SW;
    const o = n * F;
    data[o] = (C.x + fx * cos - fy * sin) * DPR; data[o + 1] = (C.y + fx * sin + fy * cos) * DPR;
    data[o + 2] = (C.x + t.u * L) * DPR; data[o + 3] = (C.y + t.v * L) * DPR;
    data[o + 4] = f.r; data[o + 5] = f.g; data[o + 6] = f.b;
    data[o + 7] = t.r; data[o + 8] = t.g; data[o + 9] = t.b;
    data[o + 10] = Math.min(1, t.d * 1.3) * 0.55 + rand() * 0.45;
  }
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `
attribute vec2 a_from, a_to; attribute vec3 a_c0, a_c1; attribute float a_seed;
uniform float u_p, u_size, u_radius; uniform vec2 u_res, u_center; varying vec3 v_c;
void main(){
  float t = clamp((u_p - a_seed*0.34)/0.66, 0.0, 1.0);
  float e = t < 0.5 ? 4.0*t*t*t : 1.0 - pow(-2.0*t + 2.0, 3.0)/2.0;
  vec2 p = mix(a_from, a_to, e);
  float k = sin(3.14159265*e);
  vec2 d = p - u_center;
  float inner = 1.0 - clamp(length(d)/u_radius, 0.0, 1.0);
  float ang = k*(0.7 + 2.9*inner + a_seed*0.3);        // inner points turn more: spiral arms
  float c = cos(ang), s = sin(ang);
  p = u_center + mat2(c, s, -s, c)*d*(1.0 + k*(0.14 + a_seed*0.3));
  gl_Position = vec4(p.x/u_res.x*2.0 - 1.0, 1.0 - p.y/u_res.y*2.0, 0.0, 1.0);
  gl_PointSize = u_size*(1.0 - k*0.4 + a_seed*k*0.75);
  v_c = mix(a_c0, a_c1, smoothstep(0.25, 0.92, e)) + k*vec3(0.34, 0.22, 0.04);
}`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `
precision mediump float; varying vec3 v_c; uniform float u_alpha;
void main(){
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.3, r)*u_alpha;
  gl_FragColor = vec4(v_c*a, a);
}`));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const attr = (name, size, offset) => { const a = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, size, gl.FLOAT, false, F * 4, offset * 4); };
  attr('a_from', 2, 0); attr('a_to', 2, 2); attr('a_c0', 3, 4); attr('a_c1', 3, 7); attr('a_seed', 1, 10);
  gl.uniform2f(gl.getUniformLocation(pr, 'u_res'), glc.width, glc.height);
  gl.uniform2f(gl.getUniformLocation(pr, 'u_center'), C.x * DPR, C.y * DPR);
  gl.uniform1f(gl.getUniformLocation(pr, 'u_size'), (L / SAMPLE) * DPR * 1.5);
  gl.uniform1f(gl.getUniformLocation(pr, 'u_radius'), WR * DPR);
  uP = gl.getUniformLocation(pr, 'u_p'); uAlpha = gl.getUniformLocation(pr, 'u_alpha');
  gl.viewport(0, 0, glc.width, glc.height);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  drawCount = count;
  return true;
}

// ---------- timeline ----------
let hasGL = false;
function frame(t) {
  const push = inOut(seg(t, 0.4, 2.15));
  const scale = lerp(1, 2.7, push);
  const fx = lerp(SMALL.x, C.x, push), fy = lerp(SMALL.y, C.y, push);
  dawn.style.opacity = (inOut(seg(t, 0, 1.25)) * (1 - inOut(seg(t, 1.55, 2.45)))).toFixed(3);
  stars.style.opacity = (1 - 0.8 * seg(t, 0.15, 1.1) + 0.55 * seg(t, 1.8, 2.7)).toFixed(3);
  sun.style.transform = `translate3d(0,${lerp(Tw * 0.34, -Tw * 0.04, out(seg(t, 0, 1.7)))}px,0) scale(${lerp(0.72, 1.06, seg(t, 0, 1.8))})`;
  sun.style.opacity = (seg(t, 0, 0.45) * (1 - seg(t, 1.45, 2.15))).toFixed(3);
  temple.style.transform = `translate3d(${fx - SMALL.x * scale}px,${fy - SMALL.y * scale}px,0) scale(${scale})`;
  temple.style.opacity = (seg(t, 0, 0.3) * (1 - inOut(seg(t, 1.45, 2.1)))).toFixed(3);
  const grow = inOut(seg(t, 1.15, 2.4));
  const ws = lerp(SMALL.r * scale / WR, 1, grow);
  wheel.style.transform = `translate3d(${lerp(fx, C.x, grow) - SW / 2}px,${lerp(fy, C.y, grow) - SW / 2}px,0) scale(${ws}) rotate(${wheelAngle(t)}rad)`;
  wheel.style.opacity = (seg(t, 1.0, 1.4) * (1 - seg(t, HANDOFF, HANDOFF + 0.14))).toFixed(3);
  dust.style.opacity = (seg(t, 1.3, 2.0) * (1 - seg(t, 4.3, 5.0))).toFixed(3);
  dust.style.transform = `translate3d(0,${-t * 16}px,0)`;
  const p = seg(t, HANDOFF, 4.3);
  if (hasGL) {
    const alpha = seg(t, HANDOFF - 0.06, HANDOFF + 0.05) * (1 - seg(t, 4.28, 4.62));
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (alpha > 0) { gl.uniform1f(uP, p); gl.uniform1f(uAlpha, alpha); gl.drawArrays(gl.POINTS, 0, drawCount); }
    logo.style.opacity = inOut(seg(t, 4.16, 4.5)).toFixed(3);
  } else {
    wheel.style.opacity = (seg(t, 1.0, 1.4) * (1 - inOut(seg(t, HANDOFF, 3.8)))).toFixed(3);
    logo.style.opacity = inOut(seg(t, 3.1, 4.1)).toFixed(3);
  }
  const pulse = seg(t, 4.3, 5.15);
  ring.style.opacity = (pulse > 0 ? (1 - pulse) * 0.85 : 0).toFixed(3);
  ring.style.transform = `scale(${lerp(0.96, 1.62, out(pulse))})`;
  const show = out(seg(t, 4.2, 4.75));
  title.style.opacity = show.toFixed(3);
  title.style.transform = `translate3d(0,${(1 - show) * 16}px,0)`;
}

let exiting = false;
function exit(fast) {
  if (exiting || finished) return;
  exiting = true;
  cancelAnimationFrame(raf);
  if (!root.animate) return done();
  const ms = fast ? 330 : 620;
  const mark = document.querySelector('.brand .mark');
  const r = mark && mark.getBoundingClientRect();
  const fade = { duration: ms * 0.85, fill: 'forwards', easing: 'ease' };
  for (const el of root.children) if (el !== logo) el.animate([{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], fade);
  const here = `translate3d(${C.x - L / 2}px,${C.y - L / 2}px,0) scale(1)`;
  if (r && r.width && r.bottom > 0 && r.top < H && !fast) {
    logo.animate([{ transform: here, opacity: logo.style.opacity || 1 }, { transform: `translate3d(${r.left}px,${r.top}px,0) scale(${r.width / L})`, opacity: 1 }],
      { duration: ms, fill: 'forwards', easing: 'cubic-bezier(.68,0,.2,1)' });
  } else {
    logo.animate([{ opacity: logo.style.opacity || 1 }, { opacity: 0 }], fade);
  }
  root.style.pointerEvents = 'none';
  setTimeout(done, ms + 30);
}

function prepare() {
  buildSky();
  buildTemple();
  buildWheelCanvas();
  try { hasGL = mode !== 'still' && buildParticles(); } catch (e) { hasGL = false; console.warn('NSS intro: particles unavailable', e); }
  frame(mode === 'short' ? 2.45 : 0);
}

function run() {
  if (mode === 'still') {
    logo.style.opacity = 1; title.style.opacity = 1; night.style.opacity = 1;
    for (const el of [dawn, stars, sun, temple, wheel, dust, glc, ring]) el.style.opacity = 0;
    setTimeout(() => exit(false), 900);
    return;
  }
  const from = mode === 'short' ? 2.45 : 0, speed = mode === 'short' ? 1.3 : 1;
  let t = from, last = 0, slow = 0, frames = 0;
  const step = ts => {
    if (last) {
      const dt = Math.min((ts - last) / 1000, 0.05);
      t += dt * speed;
      // adapt on weak phones: after a slow start, draw half as many particles
      if (frames < 24 && ++frames && dt > 0.028) slow++;
      if (frames === 24 && slow > 12) { frames++; drawCount = Math.floor(count / 2); }
    }
    last = ts;
    frame(t);
    if (mode === 'short') wheel.style.opacity = Math.min(+wheel.style.opacity, seg(t, from, from + 0.3));
    if (t >= 5.45) exit(false); else raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}

root.addEventListener('pointerdown', () => exit(true));
document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape' || e.key === 'Enter') { document.removeEventListener('keydown', esc); exit(true); } });

const domReady = new Promise(r => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', r, { once: true }) : r());
const logoReady = new Promise(resolve => {
  logo.onload = () => (logo.decode ? logo.decode().then(resolve, resolve) : resolve());
  logo.onerror = resolve;
  logo.src = './logo-1024.webp';
  setTimeout(resolve, 2500);
});
const failsafe = setTimeout(done, 11000);
window.NSS393_INTRO = { seek: t => frame(t), exit, mode, ready: false };

// A timer, not a frame callback: frames may be held back while the splash is still up.
Promise.all([domReady, logoReady]).then(() => setTimeout(hideSplash, 80));
Promise.all([domReady, logoReady]).then(() => requestAnimationFrame(() => {
  try {
    prepare();
    window.NSS393_INTRO.ready = true;
    window.NSS393_INTRO.gl = hasGL;
    if (manual) { clearTimeout(failsafe); return; }
    requestAnimationFrame(run);
  } catch (e) { console.warn('NSS intro skipped', e); done(); }
}));
})();
