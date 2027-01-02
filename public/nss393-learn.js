/* NSS 393 quizzes, points, reward shop and story library, in English, Malayalam and Hindi.
 * Progress stays in the existing Discover key, so older points are kept and the normal backup
 * already includes it. Question and story text live in the content, quiz and stories files;
 * English is shown wherever a translation is missing.
 */
(root => {
'use strict';
const KEY = 'nss393-discovery-progress-v1';
const POINTS = 10;
const STORY_BONUS = 30;
const ROUND = 12;

function load() {
  let p = {};
  try { p = JSON.parse(root.localStorage.getItem(KEY) || '{}') || {}; } catch (_) {}
  return {
    ...p,
    points: Number(p.points) || 0, spent: Number(p.spent) || 0, bestQuiz: Number(p.bestQuiz) || 0,
    done: Array.isArray(p.done) ? p.done : [], solved: Array.isArray(p.solved) ? p.solved : [],
    owned: Array.isArray(p.owned) ? p.owned : [], title: String(p.title || ''), story: p.story || null,
    stories: p.stories && typeof p.stories === 'object' ? p.stories : {}
  };
}
function store(p) {
  try { root.localStorage.setItem(KEY, JSON.stringify(p)); return true; }
  catch (_) { root.alert?.(t('saveFail')); return false; }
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

const STR = {
en: {
  quizTitle: '🧠 Quiz library',
  quizIntro: (n, pts, round) => `${n} questions. Up to ${round} in a round, new ones first. Each correct answer earns ${pts} points once. Missed one? Fix it after the result and still collect the points.`,
  solved: (a, b) => `${a}/${b} solved`,
  mixedButton: '🎲 Mixed round (10)', mixed: 'Mixed round',
  earned: n => `+${n} points`,
  toFix: n => `${n} to fix. Read the explanations, then answer them again to collect the rest.`,
  fix: 'Fix my mistakes', allCorrect: 'All correct. Well done!', another: 'Choose another quiz',
  fixing: 'fixing mistakes', next: 'Next', quit: 'Quit',
  correct: (g, why) => `Correct${g ? ` (+${g})` : ''}. ${why}`,
  wrong: 'Not quite. You can fix this one after the result.',
  shopTitle: '🎁 Reward shop',
  shopIntro: n => `You have ${n} points. Anything you unlock stays yours and is included in backups.`,
  wearing: 'Wearing', wear: 'Wear', use: 'Use', unlock: c => `Unlock • ${c}`,
  confirmUnlock: (name, c) => `Unlock “${name}” for ${c} points?`,
  storiesTitle: '📖 Stories',
  storiesIntro: n => `Pick a story. Your choices change what happens. Finishing each one earns ${n} points once.`,
  days: n => `${n} days`, parts: n => `${n} parts`,
  dayOf: (d, n) => `Day ${d} of ${n}`, partOf: (d, n) => `Part ${d} of ${n}`,
  fresh: 'New', inProgress: 'In progress', finished: s => `Finished • score ${s}`,
  carryOn: 'Continue', restart: 'Restart story', allStories: 'All stories', again: 'Play again',
  score: s => `Choices score: ${s}. This story is fiction; in real situations follow your Programme Officer.`,
  saveFail: 'Could not save progress. Device storage may be full.'
},
ml: {
  quizTitle: '🧠 ക്വിസ് ലൈബ്രറി',
  quizIntro: (n, pts, round) => `${n} ചോദ്യങ്ങൾ. ഒരു റൗണ്ടിൽ ${round} വരെ; പുതിയവ ആദ്യം. ഓരോ ശരിയുത്തരത്തിനും ഒരു തവണ ${pts} പോയിന്റ്. തെറ്റിയാൽ ഫലം കണ്ട ശേഷം തിരുത്തി പോയിന്റ് നേടാം.`,
  solved: (a, b) => `${a}/${b} പൂർത്തിയായി`,
  mixedButton: '🎲 മിശ്രിത റൗണ്ട് (10)', mixed: 'മിശ്രിത റൗണ്ട്',
  earned: n => `+${n} പോയിന്റ്`,
  toFix: n => `${n} എണ്ണം തിരുത്താനുണ്ട്. വിശദീകരണം വായിച്ച് വീണ്ടും ഉത്തരം നൽകി ബാക്കി പോയിന്റ് നേടുക.`,
  fix: 'തെറ്റുകൾ തിരുത്തുക', allCorrect: 'എല്ലാം ശരി. അഭിനന്ദനങ്ങൾ!', another: 'മറ്റൊരു ക്വിസ്',
  fixing: 'തെറ്റ് തിരുത്തൽ', next: 'അടുത്തത്', quit: 'നിർത്തുക',
  correct: (g, why) => `ശരി${g ? ` (+${g})` : ''}. ${why}`,
  wrong: 'ശരിയല്ല. ഫലം കണ്ട ശേഷം ഇത് തിരുത്താം.',
  shopTitle: '🎁 സമ്മാനക്കട',
  shopIntro: n => `നിങ്ങളുടെ പക്കൽ ${n} പോയിന്റ് ഉണ്ട്. അൺലോക്ക് ചെയ്യുന്നതെല്ലാം നിങ്ങളുടേതായി തുടരും; ബാക്കപ്പിലും ഉൾപ്പെടും.`,
  wearing: 'ധരിച്ചിരിക്കുന്നു', wear: 'ധരിക്കുക', use: 'ഉപയോഗിക്കുക', unlock: c => `അൺലോക്ക് • ${c}`,
  confirmUnlock: (name, c) => `“${name}” ${c} പോയിന്റിന് അൺലോക്ക് ചെയ്യണോ?`,
  storiesTitle: '📖 കഥകൾ',
  storiesIntro: n => `ഒരു കഥ തിരഞ്ഞെടുക്കൂ. നിങ്ങളുടെ തീരുമാനങ്ങൾ കഥയുടെ ഗതി മാറ്റും. ഓരോ കഥയും പൂർത്തിയാക്കുമ്പോൾ ഒരു തവണ ${n} പോയിന്റ്.`,
  days: n => `${n} ദിവസം`, parts: n => `${n} ഭാഗങ്ങൾ`,
  dayOf: (d, n) => `ദിവസം ${d}/${n}`, partOf: (d, n) => `ഭാഗം ${d}/${n}`,
  fresh: 'പുതിയത്', inProgress: 'തുടരുന്നു', finished: s => `പൂർത്തിയായി • സ്കോർ ${s}`,
  carryOn: 'തുടരുക', restart: 'കഥ വീണ്ടും തുടങ്ങുക', allStories: 'എല്ലാ കഥകളും', again: 'വീണ്ടും കളിക്കുക',
  score: s => `തീരുമാനങ്ങളുടെ സ്കോർ: ${s}. ഇതൊരു സാങ്കൽപ്പിക കഥയാണ്; യഥാർത്ഥ സാഹചര്യങ്ങളിൽ പ്രോഗ്രാം ഓഫീസറുടെ നിർദേശം പാലിക്കുക.`,
  saveFail: 'പുരോഗതി സംരക്ഷിക്കാനായില്ല. ഫോണിൽ സ്ഥലം തീർന്നിരിക്കാം.'
},
hi: {
  quizTitle: '🧠 क्विज़ लाइब्रेरी',
  quizIntro: (n, pts, round) => `${n} प्रश्न। एक राउंड में ${round} तक, नए पहले। हर सही उत्तर पर एक बार ${pts} अंक। गलती हुई? परिणाम के बाद सुधारें, अंक तब भी मिलेंगे।`,
  solved: (a, b) => `${a}/${b} हल`,
  mixedButton: '🎲 मिला-जुला राउंड (10)', mixed: 'मिला-जुला राउंड',
  earned: n => `+${n} अंक`,
  toFix: n => `${n} सुधारने बाकी हैं। व्याख्या पढ़ें और फिर उत्तर देकर बाकी अंक पाएँ।`,
  fix: 'गलतियाँ सुधारें', allCorrect: 'सभी सही। शाबाश!', another: 'दूसरा क्विज़ चुनें',
  fixing: 'गलतियाँ सुधार रहे हैं', next: 'आगे', quit: 'बंद करें',
  correct: (g, why) => `सही${g ? ` (+${g})` : ''}। ${why}`,
  wrong: 'सही नहीं। परिणाम के बाद इसे सुधार सकते हैं।',
  shopTitle: '🎁 इनाम की दुकान',
  shopIntro: n => `आपके पास ${n} अंक हैं। जो आप खोलते हैं वह आपका रहता है और बैकअप में भी शामिल होता है।`,
  wearing: 'पहना हुआ', wear: 'पहनें', use: 'लगाएँ', unlock: c => `खोलें • ${c}`,
  confirmUnlock: (name, c) => `“${name}” को ${c} अंक में खोलें?`,
  storiesTitle: '📖 कहानियाँ',
  storiesIntro: n => `कोई कहानी चुनें। आपके फ़ैसले कहानी बदलते हैं। हर कहानी पूरी करने पर एक बार ${n} अंक।`,
  days: n => `${n} दिन`, parts: n => `${n} भाग`,
  dayOf: (d, n) => `दिन ${d}/${n}`, partOf: (d, n) => `भाग ${d}/${n}`,
  fresh: 'नई', inProgress: 'जारी है', finished: s => `पूरी हुई • स्कोर ${s}`,
  carryOn: 'आगे बढ़ें', restart: 'कहानी फिर से शुरू करें', allStories: 'सभी कहानियाँ', again: 'फिर से खेलें',
  score: s => `फ़ैसलों का स्कोर: ${s}। यह काल्पनिक कहानी है; असली स्थिति में अपने कार्यक्रम अधिकारी की बात मानें।`,
  saveFail: 'प्रगति सहेजी नहीं जा सकी। फ़ोन में जगह भर गई हो सकती है।'
}
};
/* Shop items are saved by their English name, so only the label shown is translated. */
const SHOP_NAMES = {
  'theme-monsoon': { ml: 'മൺസൂൺ ടീൽ തീം', hi: 'मानसून टील थीम' },
  'theme-sunrise': { ml: 'സൂര്യോദയ തീം', hi: 'सूर्योदय थीम' },
  'theme-plum': { ml: 'സന്ധ്യാ പ്ലം തീം', hi: 'शाम का प्लम थीम' },
  'title-listener': { ml: 'നല്ല ശ്രോതാവ്', hi: 'अच्छा श्रोता' },
  'title-green': { ml: 'ഹരിത കാവലാൾ', hi: 'हरित प्रहरी' },
  'title-safety': { ml: 'സുരക്ഷ ആദ്യം', hi: 'सुरक्षा पहले' },
  'title-scholar': { ml: 'NSS അറിവാളി', hi: 'NSS विद्वान' },
  'title-champion': { ml: 'യൂണിറ്റ് 393 ചാമ്പ്യൻ', hi: 'यूनिट 393 चैंपियन' }
};

const lang = () => { const l = root.document?.documentElement?.lang; return l === 'ml' || l === 'hi' ? l : 'en'; };
const t = (key, ...args) => { const v = STR[lang()][key] ?? STR.en[key]; return typeof v === 'function' ? v(...args) : v; };
const words = () => root.NSS393_TEXT?.[lang()];
const shopName = item => SHOP_NAMES[item.id]?.[lang()] || item.name;

const categoryTitle = key => words()?.quiz?.[key]?.title || root.NSS393_CONTENT.quiz[key].title;
function question(key, i) {
  const row = words()?.quiz?.[key]?.q?.[i] || root.NSS393_CONTENT.quiz[key].q[i];
  return { id: `${key}-${i}`, q: row[0], right: row[1], options: [row[1], row[2], row[3]], why: row[4] };
}
/* The English story with translated words; points and branches always come from English. */
function localStory(story) {
  const tr = words()?.stories?.[story.id];
  if (!tr) return story;
  const scenes = {};
  for (const [id, scene] of Object.entries(story.scenes)) {
    const x = tr.scenes?.[id];
    scenes[id] = x ? {
      ...scene, title: x[0], text: x[1],
      choices: scene.choices.map((c, n) => x[n + 2] ? [x[n + 2][0], x[n + 2][1], c[2], c[3]] : c)
    } : scene;
  }
  return {
    ...story, title: tr.title || story.title, intro: tr.intro || story.intro, scenes,
    endings: story.endings.map((e, n) => tr.endings?.[n] ? [e[0], tr.endings[n][0], tr.endings[n][1]] : e)
  };
}

const api = { load, store, balance, solve, buy, POINTS, lang, question, categoryTitle, localStory };
root.NSS393_LEARN = api;
if (!root.document) return;

const C = root.NSS393_CONTENT;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* `view` redraws the current screen (after a language change); `parent` is where Back leads. */
let view = null, parent = null, shown = null;
function panel(html, redraw, back = null) {
  const host = $('discPanel');
  if (!host) return null;
  host.onclick = null; host.innerHTML = html; shown = host.firstElementChild;
  view = redraw; parent = back;
  return host;
}
const showing = () => !!shown && shown.isConnected;

function stats() {
  const p = load();
  const set = (id, v) => { if ($(id)) $(id).textContent = v; };
  set('discPoints', balance(p)); set('discDone', p.solved.length); set('discStreak', p.bestQuiz);
  const worn = C.shop.find(x => x.type === 'title' && x.name === p.title);
  set('discTitle', p.title ? `🏅 ${worn ? shopName(worn) : p.title}` : '');
}

function menu() {
  const p = load();
  const keys = Object.keys(C.quiz);
  const total = keys.reduce((n, k) => n + C.quiz[k].q.length, 0);
  const rows = key => C.quiz[key].q.map((_, i) => ({ key, i }));
  const done = x => p.solved.includes(`${x.key}-${x.i}`);
  const host = panel(`<h3>${t('quizTitle')}</h3><p class="muted">${esc(t('quizIntro', total, POINTS, ROUND))}</p>
  <div class="grid">${keys.map(key => {
    const count = C.quiz[key].q.length, solved = rows(key).filter(done).length;
    return `<button class="btn alt quizCard" data-set="${key}"><span>${C.quiz[key].icon} ${esc(categoryTitle(key))}</span><small>${esc(t('solved', solved, count))}</small><progress max="${count}" value="${solved}"></progress></button>`;
  }).join('')}<button class="btn" data-set="mix">${t('mixedButton')}</button></div>`, menu);
  if (host) host.onclick = e => {
    const b = e.target.closest('[data-set]'); if (!b) return;
    const key = b.dataset.set;
    if (key === 'mix') return play(shuffle(keys.flatMap(rows)).slice(0, 10), () => t('mixed'), false);
    const all = rows(key);
    const picked = [...shuffle(all.filter(x => !done(x))), ...shuffle(all.filter(done))].slice(0, ROUND);
    play(shuffle(picked), () => categoryTitle(key), false);
  };
}

function play(list, title, fixing) {
  let i = 0, score = 0, earned = 0, answeredAt = -1;
  const wrong = [];
  const result = () => {
    if (!fixing) { const p = load(); p.bestQuiz = Math.max(p.bestQuiz, score); store(p); }
    stats();
    const host = panel(`<h3>${esc(title())}: ${score}/${list.length}</h3><p><b>${esc(t('earned', earned))}</b></p>
      ${wrong.length ? `<p>${esc(t('toFix', wrong.length))}</p>
      ${wrong.map(x => question(x.key, x.i)).map(w => `<details class="item"><summary>${esc(w.q)}</summary><p>${esc(w.why)}</p></details>`).join('')}
      <button class="btn" data-fix>${t('fix')}</button>` : `<p>${t('allCorrect')}</p>`}
      <button class="btn alt" data-menu>${t('another')}</button>`, result, menu);
    if (host) host.onclick = e => {
      if (e.target.closest('[data-fix]')) play(shuffle(wrong), title, true);
      else if (e.target.closest('[data-menu]')) menu();
    };
  };
  const draw = () => {
    if (answeredAt === i) i++; // redrawn after answering: never offer the same question twice
    if (i >= list.length) return result();
    const item = question(list[i].key, list[i].i);
    const options = shuffle(item.options);
    const host = panel(`<p class="muted">${esc(title())}${fixing ? ` • ${t('fixing')}` : ''} • ${i + 1}/${list.length}</p><h3>${esc(item.q)}</h3>
      ${options.map((o, n) => `<button class="btn alt answer" data-answer="${n}">${esc(o)}</button>`).join('')}
      <p id="quizExplain" role="status" aria-live="polite"></p><button class="btn" data-next hidden>${t('next')}</button> <button class="btn alt" data-menu>${t('quit')}</button>`, draw, menu);
    if (host) host.onclick = e => {
      if (e.target.closest('[data-menu]')) { stats(); return menu(); }
      if (e.target.closest('[data-next]')) { i++; return draw(); }
      const b = e.target.closest('[data-answer]');
      if (!b || answeredAt === i) return;
      answeredAt = i;
      const ok = options[Number(b.dataset.answer)] === item.right;
      host.querySelectorAll('[data-answer]').forEach(x => { x.disabled = true; });
      let gained = 0;
      if (ok) { score++; gained = solve(item.id); earned += gained; b.classList.add('right'); stats(); }
      else { wrong.push(list[i]); b.classList.add('wrong'); }
      // The right answer stays hidden after a miss so that fixing it is a real second attempt.
      $('quizExplain').textContent = ok ? t('correct', gained, item.why) : t('wrong');
      host.querySelector('[data-next]').hidden = false;
    };
  };
  draw();
}

function rewards() {
  const p = load();
  const host = panel(`<h3>${t('shopTitle')}</h3><p>${esc(t('shopIntro', balance(p)))}</p>
  <div class="list">${C.shop.map(item => {
    const owned = p.owned.includes(item.id);
    const action = owned
      ? (item.type === 'title' ? t(p.title === item.name ? 'wearing' : 'wear') : t('use'))
      : t('unlock', item.cost);
    return `<div class="item row"><b class="grow">${item.type === 'theme' ? '🎨' : '🏅'} ${esc(shopName(item))}</b><button class="btn tiny" data-item="${item.id}" ${!owned && balance(p) < item.cost ? 'disabled' : ''}>${esc(action)}</button></div>`;
  }).join('')}</div>`, rewards);
  if (host) host.onclick = e => {
    const b = e.target.closest('[data-item]'); if (!b) return;
    const item = C.shop.find(x => x.id === b.dataset.item);
    if (!load().owned.includes(item.id)) {
      if (!root.confirm(t('confirmUnlock', shopName(item), item.cost))) return;
      if (!buy(item).ok) return;
    } else if (item.type === 'title') { const q = load(); q.title = item.name; store(q); }
    else root.NSS393_UI?.setPalette(item.key);
    root.NSS393_UI?.refresh();
    stats(); rewards();
  };
}

/* The camp story keeps its original saved slot; the other stories each have their own. */
const savedState = (p, id) => (id === 'camp' ? p.story : p.stories[id]) || null;
function keepState(id, state) {
  const p = load();
  if (id === 'camp') p.story = state; else p.stories = { ...p.stories, [id]: state };
  store(p);
}

function library() {
  const p = load();
  const host = panel(`<h3>${t('storiesTitle')}</h3><p class="muted">${esc(t('storiesIntro', STORY_BONUS))}</p>
  <div class="grid">${C.stories.map(story => {
    const st = savedState(p, story.id);
    const status = !st ? t('fresh') : st.finished ? t('finished', st.score) : t('inProgress');
    return `<button class="btn alt quizCard" data-story="${story.id}"><span>${story.icon} ${esc(localStory(story).title)}</span><small>${esc(t(story.unit === 'day' ? 'days' : 'parts', story.order.length))} • ${esc(status)}</small></button>`;
  }).join('')}</div>`, library);
  if (host) host.onclick = e => { const b = e.target.closest('[data-story]'); if (b) tell(b.dataset.story); };
}

function tell(id) {
  const base = C.stories.find(s => s.id === id);
  if (!base) return library();
  const fresh = () => ({ scene: base.start, score: 0, finished: false });
  const draw = () => {
    const S = localStory(base);
    let st = savedState(load(), id);
    if (!st || (!st.finished && !S.scenes[st.scene])) st = fresh();
    const restart = e => { if (!e.target.closest('[data-restart]')) return false; keepState(id, fresh()); draw(); return true; };
    if (st.finished) {
      const ending = S.endings.find(e => st.score >= e[0]) || S.endings[S.endings.length - 1];
      const host = panel(`<h3>${base.icon} ${esc(ending[1])}</h3><p>${esc(ending[2])}</p><p class="muted">${esc(t('score', st.score))}</p>
        <button class="btn" data-restart>${t('again')}</button> <button class="btn alt" data-library>${t('allStories')}</button>`, draw, library);
      if (host) host.onclick = e => { if (!restart(e) && e.target.closest('[data-library]')) library(); };
      return;
    }
    const scene = S.scenes[st.scene];
    const total = S.order.length;
    const host = panel(`<p class="muted">${base.icon} ${esc(S.title)} • ${esc(t(base.unit === 'day' ? 'dayOf' : 'partOf', scene.day, total))}</p><progress max="${total}" value="${scene.day - 1}"></progress>
      ${st.scene === S.start ? `<p><i>${esc(S.intro)}</i></p>` : ''}<h3>${esc(scene.title)}</h3><p>${esc(scene.text)}</p>
      ${shuffle(scene.choices.map((_, n) => n)).map(n => `<button class="btn alt answer" data-choice="${n}">${esc(scene.choices[n][0])}</button>`).join('')}
      <div id="storyOutcome" role="status" aria-live="polite"></div><button class="btn alt tiny" data-restart>${t('restart')}</button> <button class="btn alt tiny" data-library>${t('allStories')}</button>`, draw, library);
    let chosen = null;
    if (host) host.onclick = e => {
      if (restart(e)) return;
      if (e.target.closest('[data-library]')) return library();
      if (e.target.closest('[data-continue]')) {
        const target = chosen[3] || S.order[scene.day] || null;
        const score = st.score + chosen[2];
        keepState(id, target ? { scene: target, score, finished: false } : { scene: st.scene, score, finished: true });
        if (!target) {
          const p = load();
          if (!p.done.includes(`story-${id}`)) { p.done.push(`story-${id}`); p.points += STORY_BONUS; store(p); }
          stats();
        }
        return draw();
      }
      const b = e.target.closest('[data-choice]'); if (!b || chosen) return;
      chosen = scene.choices[Number(b.dataset.choice)];
      host.querySelectorAll('[data-choice]').forEach(x => { x.disabled = true; });
      b.classList.add('right');
      $('storyOutcome').innerHTML = `<p class="item">${esc(chosen[1])}</p><button class="btn" data-continue>${t('carryOn')}</button>`;
    };
  };
  draw();
}

/* Android Back: leave a quiz round or a story for its list before leaving the screen. */
function back() {
  if (!showing() || !parent || !shown.getClientRects().length) return false;
  parent();
  return true;
}
document.addEventListener('nss393:lang', () => { stats(); if (showing() && view) view(); });

Object.assign(api, { quiz: menu, rewards, story: library, stats, back });
})(globalThis);
