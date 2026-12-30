/* NSS 393 quizzes, points, reward shop and story. Progress stays in the existing Discover key,
 * so older points are kept and the normal backup already includes it.
 */
(root => {
'use strict';
const KEY = 'nss393-discovery-progress-v1';
const POINTS = 10;

function load() {
  let p = {};
  try { p = JSON.parse(root.localStorage.getItem(KEY) || '{}') || {}; } catch (_) {}
  return {
    ...p,
    points: Number(p.points) || 0, spent: Number(p.spent) || 0, bestQuiz: Number(p.bestQuiz) || 0,
    done: Array.isArray(p.done) ? p.done : [], solved: Array.isArray(p.solved) ? p.solved : [],
    owned: Array.isArray(p.owned) ? p.owned : [], title: String(p.title || ''), story: p.story || null
  };
}
function store(p) {
  try { root.localStorage.setItem(KEY, JSON.stringify(p)); return true; }
  catch (_) { root.alert?.('Could not save progress. Device storage may be full.'); return false; }
}
const balance = p => Math.max(0, p.points - p.spent);
/* A question pays once, whether answered correctly first time or when fixing a mistake. */
function solve(id) {
  const p = load();
  if (p.solved.includes(id)) return 0;
  p.solved.push(id); p.points += POINTS;
  return store(p) ? POINTS : 0;
}
function buy(item) {
  const p = load();
  if (p.owned.includes(item.id)) return { ok: false, reason: 'owned' };
  if (balance(p) < item.cost) return { ok: false, reason: 'points' };
  p.owned.push(item.id); p.spent += item.cost;
  return { ok: store(p) };
}
const api = { load, store, balance, solve, buy, POINTS };
root.NSS393_LEARN = api;
if (!root.document) return;

const C = root.NSS393_CONTENT;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const panel = html => { const host = $('discPanel'); if (host) { host.onclick = null; host.innerHTML = html; } return host; };
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const questionsOf = key => C.quiz[key].q.map((row, i) => ({ id: `${key}-${i}`, q: row[0], right: row[1], options: [row[1], row[2], row[3]], why: row[4] }));

function stats() {
  const p = load();
  const set = (id, v) => { if ($(id)) $(id).textContent = v; };
  set('discPoints', balance(p)); set('discDone', p.solved.length); set('discStreak', p.bestQuiz);
  set('discTitle', p.title ? `🏅 ${p.title}` : '');
}

function menu() {
  const p = load();
  const total = Object.values(C.quiz).reduce((n, c) => n + c.q.length, 0);
  const host = panel(`<h3>🧠 Quiz library</h3><p class="muted">${total} questions. Each correct answer earns ${POINTS} points once. Missed one? Fix it after the result and still collect the points.</p>
  <div class="grid">${Object.entries(C.quiz).map(([key, c]) => {
    const solved = questionsOf(key).filter(x => p.solved.includes(x.id)).length;
    return `<button class="btn alt quizCard" data-set="${key}"><span>${c.icon} ${esc(c.title)}</span><small>${solved}/${c.q.length} solved</small><progress max="${c.q.length}" value="${solved}"></progress></button>`;
  }).join('')}<button class="btn" data-set="mix">🎲 Mixed round (10)</button></div>`);
  host.onclick = e => {
    const b = e.target.closest('[data-set]'); if (!b) return;
    const key = b.dataset.set;
    const list = key === 'mix' ? shuffle(Object.keys(C.quiz).flatMap(questionsOf)).slice(0, 10) : shuffle(questionsOf(key));
    play(list, key === 'mix' ? 'Mixed round' : C.quiz[key].title, false);
  };
}

function play(list, title, fixing) {
  let i = 0, score = 0, earned = 0;
  const wrong = [];
  const result = () => {
    if (!fixing) { const p = load(); p.bestQuiz = Math.max(p.bestQuiz, score); store(p); }
    stats();
    const host = panel(`<h3>${esc(title)}: ${score}/${list.length}</h3><p><b>+${earned} points</b></p>
      ${wrong.length ? `<p>${wrong.length} to fix. Read the explanations, then answer them again to collect the rest.</p>
      ${wrong.map(w => `<details class="item"><summary>${esc(w.q)}</summary><p>${esc(w.why)}</p></details>`).join('')}
      <button class="btn" data-fix>Fix my mistakes</button>` : '<p>All correct. Well done!</p>'}
      <button class="btn alt" data-menu>Choose another quiz</button>`);
    host.onclick = e => {
      if (e.target.closest('[data-fix]')) play(shuffle(wrong), title, true);
      else if (e.target.closest('[data-menu]')) menu();
    };
  };
  const draw = () => {
    if (i >= list.length) return result();
    const item = list[i];
    const options = shuffle(item.options);
    const host = panel(`<p class="muted">${esc(title)}${fixing ? ' • fixing mistakes' : ''} • ${i + 1}/${list.length}</p><h3>${esc(item.q)}</h3>
      ${options.map((o, n) => `<button class="btn alt answer" data-answer="${n}">${esc(o)}</button>`).join('')}
      <p id="quizExplain" role="status" aria-live="polite"></p><button class="btn" data-next hidden>Next</button> <button class="btn alt" data-menu>Quit</button>`);
    let answered = false;
    host.onclick = e => {
      if (e.target.closest('[data-menu]')) { stats(); return menu(); }
      if (e.target.closest('[data-next]')) { i++; return draw(); }
      const b = e.target.closest('[data-answer]');
      if (!b || answered) return;
      answered = true;
      const ok = options[Number(b.dataset.answer)] === item.right;
      host.querySelectorAll('[data-answer]').forEach(x => { x.disabled = true; if (options[Number(x.dataset.answer)] === item.right && ok) x.classList.add('right'); });
      let gained = 0;
      if (ok) { score++; gained = solve(item.id); earned += gained; b.classList.add('right'); stats(); }
      else { wrong.push(item); b.classList.add('wrong'); }
      // The right answer stays hidden after a miss so that fixing it is a real second attempt.
      $('quizExplain').textContent = ok ? `Correct${gained ? ` (+${gained})` : ''}. ${item.why}` : 'Not quite. You can fix this one after the result.';
      host.querySelector('[data-next]').hidden = false;
    };
  };
  draw();
}

function rewards() {
  const p = load();
  const host = panel(`<h3>🎁 Reward shop</h3><p>You have <b>${balance(p)}</b> points. Anything you unlock stays yours and is included in backups.</p>
  <div class="list">${C.shop.map(item => {
    const owned = p.owned.includes(item.id);
    const action = owned
      ? (item.type === 'title' ? (p.title === item.name ? 'Wearing' : 'Wear') : 'Use')
      : `Unlock • ${item.cost}`;
    return `<div class="item row"><b class="grow">${item.type === 'theme' ? '🎨' : '🏅'} ${esc(item.name)}</b><button class="btn tiny" data-item="${item.id}" ${!owned && balance(p) < item.cost ? 'disabled' : ''}>${action}</button></div>`;
  }).join('')}</div>`);
  host.onclick = e => {
    const b = e.target.closest('[data-item]'); if (!b) return;
    const item = C.shop.find(x => x.id === b.dataset.item);
    if (!load().owned.includes(item.id)) {
      if (!root.confirm(`Unlock “${item.name}” for ${item.cost} points?`)) return;
      if (!buy(item).ok) return;
    } else if (item.type === 'title') { const q = load(); q.title = item.name; store(q); }
    else root.NSS393_UI?.setPalette(item.key);
    root.NSS393_UI?.refresh();
    stats(); rewards();
  };
}

function story() {
  const S = C.story;
  const saved = () => load().story;
  const keep = state => { const p = load(); p.story = state; store(p); };
  const fresh = () => ({ scene: S.start, score: 0, finished: false });
  const nextDay = scene => S.order[S.scenes[scene].day] || null;
  const draw = () => {
    let st = saved();
    if (!st || (!st.finished && !S.scenes[st.scene])) st = fresh();
    if (st.finished) {
      const ending = S.endings.find(e => st.score >= e[0]);
      const host = panel(`<h3>📖 ${esc(ending[1])}</h3><p>${esc(ending[2])}</p><p class="muted">Choices score: ${st.score}. Fictional story; follow your Programme Officer in real situations.</p><button class="btn" data-restart>Play again</button>`);
      host.onclick = e => { if (e.target.closest('[data-restart]')) { keep(fresh()); draw(); } };
      return;
    }
    const sc = S.scenes[st.scene];
    const host = panel(`<p class="muted">${esc(S.title)} • Day ${sc.day} of ${S.order.length}</p><progress max="${S.order.length}" value="${sc.day - 1}"></progress>
      ${st.scene === S.start ? `<p><i>${esc(S.intro)}</i></p>` : ''}<h3>${esc(sc.title)}</h3><p>${esc(sc.text)}</p>
      ${sc.choices.map((c, n) => `<button class="btn alt answer" data-choice="${n}">${esc(c[0])}</button>`).join('')}
      <div id="storyOutcome" role="status" aria-live="polite"></div><button class="btn alt tiny" data-restart>Restart story</button>`);
    let chosen = null;
    host.onclick = e => {
      if (e.target.closest('[data-restart]')) { keep(fresh()); return draw(); }
      if (e.target.closest('[data-continue]')) {
        const target = chosen[3] || nextDay(st.scene);
        const score = st.score + chosen[2];
        keep(target ? { scene: target, score, finished: false } : { scene: st.scene, score, finished: true });
        if (!target) { const p = load(); if (!p.done.includes('story-camp')) { p.done.push('story-camp'); p.points += 30; store(p); } stats(); }
        return draw();
      }
      const b = e.target.closest('[data-choice]'); if (!b || chosen) return;
      chosen = sc.choices[Number(b.dataset.choice)];
      host.querySelectorAll('[data-choice]').forEach(x => { x.disabled = true; });
      b.classList.add('right');
      $('storyOutcome').innerHTML = `<p class="item">${esc(chosen[1])}</p><button class="btn" data-continue>Continue</button>`;
    };
  };
  draw();
}

Object.assign(api, { quiz: menu, rewards, story, stats });
})(globalThis);
