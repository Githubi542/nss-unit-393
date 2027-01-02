import test from 'node:test';
import assert from 'node:assert/strict';
import '../public/nss393-security.js';
import '../public/nss393-content.js';
import '../public/nss393-quiz-more.js';
import '../public/nss393-stories.js';
import '../public/nss393-stories-ml.js';
import '../public/nss393-stories-hi.js';
import '../public/nss393-quiz-ml.js';
import '../public/nss393-quiz-hi.js';

const store = new Map();
globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)) };
await import('../public/nss393-learn.js');
const { sanitize, encryptText, decryptObject, isEncrypted } = globalThis.NSS393_SECURITY;
const { quiz, story, shop } = globalThis.NSS393_CONTENT;
const learn = globalThis.NSS393_LEARN;

test('imported markup and unsafe ids are neutralised', () => {
  const out = sanitize(JSON.parse('{"__proto__":{"polluted":1},"volunteers":[{"id":"V001\\"><img>","name":"<img src=x onerror=alert(1)>","photo":"javascript:alert(1)"}],"dateColors":{"2026-01-01":"#ff0000","2026-01-02":"red;x:url(//e)"}}'));
  assert.equal(out.volunteers[0].id, 'V001img');
  assert.ok(!out.volunteers[0].name.includes('<'));
  assert.equal(out.volunteers[0].photo, '');
  assert.deepEqual(Object.keys(out.dateColors), ['2026-01-01']);
  assert.equal({}.polluted, undefined);
});
test('real photos and Malayalam text survive cleaning', () => {
  const photo = 'data:image/jpeg;base64,/9j/4AAQ';
  const out = sanitize({ photo, photos: [photo], notes: 'മനസ്സ് നന്നാകട്ടെ & "ok"' });
  assert.deepEqual(out, { photo, photos: [photo], notes: 'മനസ്സ് നന്നാകട്ടെ & "ok"' });
  assert.equal(sanitize({ photo: 'data:text/html;base64,PHNjcmlwdD4=' }).photo, '');
});
test('protected backup round-trips and rejects a wrong password or tampering', async () => {
  const sealed = JSON.parse(await encryptText('{"name":"രേഖ"}', 'correct horse'));
  assert.ok(isEncrypted(sealed));
  assert.ok(!JSON.stringify(sealed).includes('name'));
  assert.equal(await decryptObject(sealed, 'correct horse'), '{"name":"രേഖ"}');
  await assert.rejects(decryptObject(sealed, 'wrong password'), /Wrong password/);
  const bytes = Buffer.from(sealed.data, 'base64'); bytes[0] ^= 1;
  await assert.rejects(decryptObject({ ...sealed, data: bytes.toString('base64') }, 'correct horse'), /damaged/);
  await assert.rejects(encryptText('x', 'short'), /8 characters/);
});
test('every quiz question has three different options and an explanation', () => {
  const rows = Object.values(quiz).flatMap(c => c.q);
  assert.ok(rows.length >= 90);
  for (const row of rows) {
    assert.equal(row.length, 5, row[0]);
    assert.equal(new Set(row.slice(1, 4)).size, 3, row[0]);
    assert.ok(row[4].length > 5, row[0]);
  }
  assert.equal(new Set(rows.map(r => r[0])).size, rows.length, 'duplicate question');
});
test('each question pays once and older points are kept', () => {
  store.set('nss393-discovery-progress-v1', JSON.stringify({ points: 45, done: ['waste-sort'], bestQuiz: 3 }));
  assert.equal(learn.solve('nss-0'), 10);
  assert.equal(learn.solve('nss-0'), 0);
  assert.equal(learn.load().points, 55);
  assert.deepEqual(learn.load().done, ['waste-sort']);
});
test('rewards need enough points and are bought once', () => {
  const item = shop.find(x => x.cost === 60);
  store.set('nss393-discovery-progress-v1', JSON.stringify({ points: 50 }));
  assert.equal(learn.buy(item).reason, 'points');
  store.set('nss393-discovery-progress-v1', JSON.stringify({ points: 100 }));
  assert.equal(learn.buy(item).ok, true);
  assert.equal(learn.buy(item).reason, 'owned');
  assert.equal(learn.balance(learn.load()), 40);
});
test('every story path reaches an ending', () => {
  const { stories } = globalThis.NSS393_CONTENT;
  assert.equal(stories.length, 5);
  for (const tale of stories) {
    let paths = 0;
    const walk = (id, score, seen) => {
      assert.ok(tale.scenes[id], `${tale.id}: missing scene ${id}`);
      assert.ok(!seen.has(id), `${tale.id}: loop at ${id}`);
      for (const [, , points, target] of tale.scenes[id].choices) {
        const next = target || tale.order[tale.scenes[id].day];
        if (next) walk(next, score + points, new Set([...seen, id]));
        else { paths++; assert.ok(tale.endings.find(e => score + points >= e[0])); }
      }
    };
    walk(tale.start, 0, new Set());
    assert.ok(paths > 500, `${tale.id}: ${paths}`);
  }
});
test('Malayalam and Hindi cover every question and story', () => {
  const { stories } = globalThis.NSS393_CONTENT;
  for (const lang of ['ml', 'hi']) {
    const words = globalThis.NSS393_TEXT[lang];
    for (const [key, set] of Object.entries(quiz)) {
      assert.equal(words.quiz[key].q.length, set.q.length, `${lang} ${key}`);
      for (const row of words.quiz[key].q) {
        assert.ok(row.length === 5 && row.every(x => x.trim()), `${lang} ${key}: ${row[0]}`);
        assert.equal(new Set(row.slice(1, 4)).size, 3, `${lang} ${key}: ${row[0]}`);
      }
    }
    for (const tale of stories) {
      const text = words.stories[tale.id];
      assert.deepEqual(Object.keys(text.scenes).sort(), Object.keys(tale.scenes).sort(), `${lang} ${tale.id}`);
      for (const [id, scene] of Object.entries(tale.scenes)) assert.equal(text.scenes[id].length, scene.choices.length + 2, `${lang} ${tale.id} ${id}`);
      assert.equal(text.endings.length, tale.endings.length, `${lang} ${tale.id}`);
    }
  }
});
