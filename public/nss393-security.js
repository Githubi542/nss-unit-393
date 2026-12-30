/* NSS 393 security helpers: imported-data cleaning and password-protected backups.
 * Classic script (loaded in <head>) so it exists before any import handler runs.
 */
(root => {
'use strict';
const BLOCKED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const ID_KEYS = new Set(['id', 'volunteerId', 'batchId', 'photoId', 'parent', 'boy', 'girl', 'boyLeader', 'girlLeader', 'qaFixtureId', 'members']);
const MEDIA_KEYS = new Set(['photo', 'photos', 'dataUrl', 'src', 'image']);
const SAFE_DATA_URL = /^data:(image\/(png|jpe?g|webp|gif|bmp)|audio\/[\w.+-]+|video\/[\w.+-]+);base64,[A-Za-z0-9+/=\s]*$/i;

function cleanString(value, key) {
  if (/^\s*data:/i.test(value)) return SAFE_DATA_URL.test(value) ? value : '';
  if (MEDIA_KEYS.has(key)) return '';
  // Look-alike characters keep the text readable but stop it being parsed as markup.
  let out = value.replace(/</g, '‹').replace(/>/g, '›');
  if (ID_KEYS.has(key)) out = out.replace(/[^A-Za-z0-9_.:\- ]/g, '');
  return out;
}

function sanitize(value, key = '', depth = 0) {
  if (depth > 30) return null;
  if (typeof value === 'string') return cleanString(value, key);
  if (value === null || typeof value === 'boolean') return value;
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  if (Array.isArray(value)) return value.map(item => sanitize(item, key, depth + 1));
  if (typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (BLOCKED_KEYS.has(k)) continue;
      const safeKey = k.replace(/[<>"'`]/g, '');
      if (key === 'dateColors' && !/^#[0-9a-f]{3,8}$/i.test(String(v))) continue;
      out[safeKey] = sanitize(v, safeKey, depth + 1);
    }
    return out;
  }
  return null;
}

/* Password-protected backup: PBKDF2-SHA256 → AES-256-GCM. The password is never stored. */
const FORMAT = 'nss393-encrypted-backup';
const ITERATIONS = 310000;
const enc = new TextEncoder();
const toB64 = bytes => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
};
const fromB64 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));

async function deriveKey(password, salt, iterations, usage) {
  const material = await root.crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return root.crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, material, { name: 'AES-GCM', length: 256 }, false, [usage]);
}
async function encryptText(text, password) {
  if (!password || password.length < 8) throw new Error('Use a password of at least 8 characters.');
  if (!root.crypto?.subtle) throw new Error('Encryption needs HTTPS or the installed app.');
  const salt = root.crypto.getRandomValues(new Uint8Array(16));
  const iv = root.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt, ITERATIONS, 'encrypt');
  const data = new Uint8Array(await root.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(text)));
  return JSON.stringify({ format: FORMAT, version: 1, iterations: ITERATIONS, salt: toB64(salt), iv: toB64(iv), data: toB64(data) });
}
const isEncrypted = parsed => !!parsed && parsed.format === FORMAT;
async function decryptObject(parsed, password) {
  if (!isEncrypted(parsed)) throw new Error('Not a protected NSS 393 backup.');
  const iterations = Number(parsed.iterations);
  if (!(iterations >= 100000 && iterations <= 2000000)) throw new Error('Unsupported backup settings.');
  try {
    const key = await deriveKey(password, fromB64(parsed.salt), iterations, 'decrypt');
    const plain = await root.crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(parsed.iv) }, key, fromB64(parsed.data));
    return new TextDecoder().decode(plain);
  } catch (_) {
    throw new Error('Wrong password, or the backup file is damaged.');
  }
}

root.NSS393_SECURITY = Object.freeze({ sanitize, encryptText, decryptObject, isEncrypted });
})(globalThis);
