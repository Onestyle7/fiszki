import { ICONS } from './icons.js';
import { starterDecks } from './data.js';
import { course, LESSONS, TAGS, LESSONS_IN, KURS_ID, KURS_VER } from './kurs.js';
import { A1_ID, A1_VER, A1_LESSONS, courseA1, gloss } from './kurs-a1.js';
import { ES_ID, ES_VER, ES_LESSONS, courseEs, glossEs } from './kurs-es.js';
import * as N from './nauka.js';
import * as G from './glos.js';

/* ---------- Dane ---------- */
const KEY = 'fiszki-v1';
const DEFAULTS = { perDay: 10, size: 10, front: 'word', auto: true, big: false };
// Kursy; `zero` = od zera: łatwiejsze ćwiczenia i słowa do dotykania. `ver` to pole zapisu z wersją kursu, `had` mówi, ile lekcji miała starsza wersja.
const KURSY = {
  [KURS_ID]: { lang: 'en', name: 'Kurs B2 → C1', chip: 'C1', color: 5, field: 'kurs', ver: KURS_VER, had: LESSONS_IN, make: course, lessons: LESSONS, tags: TAGS, stages: [[1, 24], [25, 49], [50, 74], [75, 100]], set: { perDay: 10, big: false } },
  [A1_ID]: { lang: 'en', zero: true, gloss, name: 'Kurs od zera', chip: 'A1', color: 3, field: 'kursA1', ver: A1_VER, had: {}, make: courseA1, lessons: A1_LESSONS, tags: [], stages: [[1, 10], [11, 20], [21, 30], [31, 40], [41, 50]], set: { perDay: 5, big: true } },
  [ES_ID]: { lang: 'es', zero: true, gloss: glossEs, name: 'Hiszpański od zera', chip: 'ES', color: 4, field: 'kursEs', ver: ES_VER, had: {}, make: courseEs, lessons: ES_LESSONS, tags: [], stages: [[1, 10], [11, 20], [21, 30], [31, 40], [41, ES_LESSONS.length]], set: { perDay: 5 } },
};
let S = load();
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && valid(d)) return withCourse(d);
  } catch { /* uszkodzony zapis: zaczynamy od wyboru poziomu */ }
  return { decks: [], cards: [], days: {}, set: { ...DEFAULTS } }; // bez poziomu: pokażemy pytanie na start
}
// Dokłada nowe lekcje do starszego zapisu. Postępy i własne talie zostają nietknięte.
function withCourse(d) {
  d = { ...d, set: { ...DEFAULTS, ...d.set } };
  if (!KURSY[d.set.level]) d.set.level = KURS_ID; // zapisy sprzed kursu A1
  if (KURSY[d.set.level].lang === 'en') d.set.en = d.set.level;
  for (const id in KURSY) if (id === d.set.level || d[KURSY[id].field]) addCourse(d, id);
  return d;
}
function addCourse(d, id) {
  const k = KURSY[id], v = d[k.field] || 0;
  if (v >= k.ver) return;
  const have = new Set(d.cards.map(c => c.id)), had = k.had[v] || 0; // nie przywracamy słów usuniętych ze starszych lekcji
  if (!d.decks.some(x => x.id === id)) d.decks = [{ id, name: k.name, lang: k.lang, color: k.color, on: true }, ...d.decks];
  d.cards = [...d.cards, ...k.make().cards.filter(c => c.l > had && !have.has(c.id))];
  d[k.field] = k.ver;
}
// Zmiana poziomu wyłącza talie poprzedniego i zapamiętuje jego ustawienia. Postępy zostają.
function setLevel(id) {
  const from = S.set.level, kept = S.kept ??= {}, back = kept[id];
  const d = S.days[today()]; if (from && d && !d.by) d.by = { [from]: d.new || 0 };
  if (from) kept[from] = { on: S.decks.filter(d => d.on).map(d => d.id), set: { perDay: S.set.perDay, big: S.set.big } };
  let on = back?.on || [id];
  if (id === KURS_ID && !back) {
    const st = starterDecks(), add = st.decks.filter(d => !deck(d.id)).map(d => d.id);
    S.decks.push(...st.decks.filter(d => add.includes(d.id))); S.cards.push(...st.cards.filter(c => add.includes(c.d)));
    on = [id, ...st.decks.map(d => d.id)];
  }
  if (!deck(id)) S[KURSY[id].field] = 0;
  addCourse(S, id);
  if (!S.decks.some(d => on.includes(d.id))) on.push(id);
  for (const d of S.decks) d.on = on.includes(d.id);
  Object.assign(S.set, back?.set || KURSY[id].set, { level: id });
  if (KURSY[id].lang === 'en') S.set.en = id; // tu wraca przełącznik języka
  save();
}
function valid(d) {
  return Array.isArray(d.decks) && Array.isArray(d.cards) && d.days && typeof d.days === 'object' &&
    d.decks.every(k => typeof k.id === 'string' && typeof k.name === 'string') &&
    d.cards.every(c => typeof c.id === 'string' && typeof c.w === 'string' && typeof c.t === 'string' && (!c.s || typeof c.s.due === 'string'));
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch { toast('Nie udało się zapisać. Zwolnij miejsce w telefonie i zrób kopię w Postępach.'); }
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => N.dayKey();
const deck = id => S.decks.find(d => d.id === id);
// Zakres: "talia", "c1~5" (lekcja) albo "c1~pv" (phrasal verbs)
const inScope = sc => { const [d, k] = sc.split('~'); return S.cards.filter(c => c.d === d && (!k || (k === 'pv' ? c.p : c.l === +k))); };
const scopeHref = sc => { const [d, k] = sc.split('~'); return KURSY[d] ? kursHref(d, +k) : `#/talia/${encodeURIComponent(d)}`; };
const homeOf = c => scopeHref(c.l ? `${c.d}~${c.l}` : c.d);
// Nowe słowa: najpierw kurs po kolei (od zera także w obrębie lekcji), potem reszta losowo
const place = c => (c.l || 999) + (KURSY[c.d]?.zero ? c.id.split('-')[2] / 100 : 0);
const freshFirst = cs => N.shuffle(cs.filter(c => !c.s)).sort((a, b) => place(a) - place(b));
const inDeck = id => S.cards.filter(c => c.d === id);
const active = () => S.cards.filter(c => deck(c.d)?.on);
const day = () => (S.days[today()] ??= { n: 0, ok: 0, new: 0 });
const langOf = c => deck(c.d)?.lang || 'en';

const LANGS = { en: 'angielski', de: 'niemiecki', es: 'hiszpański', fr: 'francuski', it: 'włoski', pt: 'portugalski', nl: 'niderlandzki', sv: 'szwedzki', no: 'norweski', cs: 'czeski', uk: 'ukraiński' };
const COLORS = 6;
const words = n => N.plural(n, 'słowo', 'słowa', 'słów');

// Każdy kurs ma własny limit nowych słów. `by` nie ma w starszych zapisach.
const newToday = d => (d?.by ? d.by[S.set.level] : d?.new) || 0;
function dailyPool() {
  const t = today(), a = active();
  const due = a.filter(c => N.isDue(c, t));
  const left = Math.max(0, S.set.perDay - newToday(S.days[t]));
  return { due, fresh: a.filter(c => !c.s), left };
}
const dailyCount = () => { const p = dailyPool(); return p.due.length + Math.min(p.left, p.fresh.length); };

/* ---------- Pomocnicze ---------- */
const $ = (q, r = document) => r.querySelector(q);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
// Rysujemy od razu, w tym samym dotknięciu: inaczej iPhone nie otworzy klawiatury i nie odtworzy głosu.
let skip = false;
const go = h => { if (location.hash !== h) { skip = true; location.hash = h; } render(); };

let toastT, undo;
function toast(msg, onUndo) {
  undo = onUndo;
  $('#toast').innerHTML = `<div class="toast"><span>${esc(msg)}</span>${onUndo ? '<button data-act="undo">Cofnij</button>' : ''}</div>`;
  clearTimeout(toastT);
  toastT = setTimeout(() => { $('#toast').innerHTML = ''; }, onUndo ? 7000 : 4000);
}

const speak = (c, kind = 'w', rate = 1) => G.say(c, langOf(c), kind, rate).catch(() => {});
const sayBtn = (c, kind = 'w', cls = '') => G.canSay(c, kind)
  ? `<button type="button" class="say ${cls}" data-act="say" data-id="${esc(c.id)}" data-kind="${kind}" aria-label="${kind === 'e' ? 'Odsłuchaj zdanie' : `Odsłuchaj: ${esc(c.w)}`}">${ic('volume-2')}</button>` : '';

/* ---------- Tryby ---------- */
const MODES = {
  type: ['pencil-line', 'Zgadnij z opisu'],
  flash: ['layers', 'Fiszki'],
  choice: ['list-checks', 'Test wyboru'],
  listen: ['headphones', 'Ze słuchu'],
  cloze: ['text-cursor-input', 'Luka w zdaniu'],
  match: ['shuffle', 'Pary na czas'],
};
// Od zera: najpierw rozpoznawanie, pisanie na końcu
const MODES_A1 = { flash: MODES.flash, choice: MODES.choice, hear: ['headphones', 'Słuchaj i wybierz'], match: MODES.match, cloze: MODES.cloze, type: ['pencil-line', 'Napisz słowo'] };
const isZero = scope => !!KURSY[scope ? scope.split('~')[0] : S.set.level]?.zero;
const modeButtons = scope => `<div class="modes">${Object.entries(isZero(scope) ? MODES_A1 : MODES).map(([m, [i, l]]) =>
  `<button data-act="start" data-mode="${m}" data-scope="${esc(scope)}">${ic(i)}<span>${l}</span></button>`).join('')}</div>`;

/* ---------- Ekrany ---------- */
function vStart() {
  const b = (id, t, d) => `<button class="pickl" data-act="level" data-id="${id}"><span class="dn"><b>${t}</b><small>${d}</small></span>${ic('chevron-right')}</button>`;
  return `<div class="hero start"><div class="in"><div class="herotop"><span class="brand">Fiszki</span></div>
    <h1 tabindex="-1">Czego chcesz się uczyć?</h1>
    ${b(A1_ID, 'Angielski: zaczynam od zera', `Poziom A1: ${A1_LESSONS.length * 10} pierwszych słów. Każde zdanie ma polskie tłumaczenie.`)}
    ${b(KURS_ID, 'Angielski: znam już sporo', `Od B2 do C1: ${LESSONS.length * 10} słów i phrasal verbs z opisami po angielsku.`)}
    ${b(ES_ID, 'Hiszpański: zaczynam od zera', `Od zera, poziom A1: ${ES_LESSONS.length * 10} słów. Każde zdanie ma polskie tłumaczenie.`)}
    <p class="done">Kurs zmienisz w każdej chwili w Postępach.</p></div></div>`;
}
// Przełącznik widać dopiero, gdy uczysz się obu języków
const langSwitch = () => S[KURSY[ES_ID].field] && S.set.en ? `<div class="langs" role="group" aria-label="Język">${[[S.set.en, 'Angielski'], [ES_ID, 'Hiszpański']].map(([id, l]) =>
  `<button data-act="level" data-id="${id}" aria-pressed="${id === S.set.level}">${l}</button>`).join('')}</div>` : '';
function vHome() {
  const n = dailyCount(), st = N.streak(S.days, today()), size = Math.min(n, S.set.size), done = S.days[today()]?.n || 0;
  const any = active().length;
  let hero;
  if (!any) hero = `<h1 tabindex="-1">Brak słów do nauki</h1><p>Włącz talię albo dodaj własne słowa.</p><a class="btn" href="#/talie">Przejdź do talii</a>`;
  else if (n) hero = `<h1 tabindex="-1"><b>${n}</b> ${N.plural(n, 'słowo', 'słowa', 'słów').replace(/^\d+ /, '')} na dziś</h1>
    <button class="btn big" data-act="start" data-mode="mix" data-scope="">Zacznij: ${words(size)}</button>`;
  else hero = `<h1 tabindex="-1">Na dziś gotowe</h1><p>Kolejne słowa wrócą jutro. Możesz też poćwiczyć ponad plan.</p>
    <button class="btn big" data-act="start" data-mode="extra" data-scope="">Ćwicz dalej</button>`;
  return `<header class="hero"><div class="in">
      <div class="herotop"><span class="brand">Fiszki</span><span class="streak">${ic('flame')}${st ? N.plural(st, 'dzień', 'dni', 'dni') + ' z rzędu' : 'Zacznij serię dziś'}</span></div>
      ${langSwitch()}${hero}
      <p class="done">${done ? `Dzisiaj ${N.plural(done, 'odpowiedź', 'odpowiedzi', 'odpowiedzi')}, w tym ${S.days[today()].ok} dobrych` : 'Krótka sesja miesza różne ćwiczenia'}</p>
    </div></header>
    <div class="in body">
      ${installHint()}
      ${courseCard()}
      ${any ? `<section><h2>Wybierz jedno ćwiczenie</h2>${modeButtons('')}</section>` : ''}
    </div>`;
}

const kursHref = (id, n) => `#/kurs/${id}${n ? '/' + n : ''}`;
const courseNow = id => { const f = inDeck(id).filter(c => !c.s).map(c => c.l); return f.length ? Math.min(...f) : 0; };
function courseCard() {
  const id = S.set.level, k = KURSY[id];
  if (!deck(id)?.on) return '';
  const n = courseNow(id), cs = inDeck(id);
  return `<section><ul class="list"><li><a class="deck" href="${kursHref(id)}"><span class="chip c${k.color}">${k.chip}</span><span class="dn"><b>${k.name}</b><small>${n ? `Lekcja ${n} z ${k.lessons.length}: ${esc(k.lessons[n - 1])}` : `Poznane wszystkie: ${words(cs.length)}`}</small></span>${ic('chevron-right')}</a></li></ul></section>`;
}
function stage(id, [a, b], i, cs, now) {
  const k = KURSY[id], seen = cs.filter(c => c.s && c.l >= a && c.l <= b).length, all = cs.filter(c => c.l >= a && c.l <= b).length;
  const rows = k.lessons.slice(a - 1, b).map((t, j) => { const n = a + j, l = cs.filter(c => c.l === n), s = l.filter(c => c.s).length, full = s && s === l.length;
    return `<li><a class="deck" href="${kursHref(id, n)}" ${n === now ? 'aria-current="step"' : ''}><span class="les ${full ? 'full' : ''}">${full ? ic('check') : n}</span><span class="dn"><b>${esc(t)}</b><small>${[k.tags[n - 1], s ? `poznane ${s} z ${l.length}` : ''].filter(Boolean).join(', ') || words(l.length)}</small></span>${n === now ? '<span class="st learning">teraz</span>' : ic('chevron-right')}</a></li>`; }).join('');
  return `<details class="stage" ${now >= a && now <= b ? 'open' : ''}><summary><span class="dn"><b>Etap ${i + 1}</b><small>Lekcje ${a}–${b}, poznane ${seen} z ${all}</small></span>${ic('chevron-right')}</summary><ol class="list">${rows}</ol></details>`;
}
function vCourse(id) {
  const d = deck(id), k = KURSY[id]; if (!d) return vMissing();
  const cs = inDeck(id), seen = cs.filter(c => c.s).length, known = cs.filter(c => N.status(c) === 'known').length, now = courseNow(id), n = dailyCount(), left = cs.length - seen;
  return `<div class="in body page">${back('#/', 'Nauka')}<h1 tabindex="-1">${k.name}</h1>
    <progress class="cp" value="${seen}" max="${cs.length}" aria-label="Poznane słowa"></progress>
    <p>Poznane ${seen} z ${cs.length}, opanowane ${known}</p>
    ${left && S.set.perDay ? `<p class="note tempo">Przy ${S.set.perDay} nowych dziennie poznasz resztę w ${N.plural(Math.ceil(left / S.set.perDay), 'dzień', 'dni', 'dni')}. Tempo zmienisz w <a href="#/postepy">Postępach</a>.</p>` : ''}
    ${n && d.on ? `<button class="btn big top" data-act="start" data-mode="mix" data-scope="">Zacznij: ${words(Math.min(n, S.set.size))}</button>`
      : left ? `<button class="btn big top" data-act="start" data-mode="learn" data-scope="${id}">Weź ${N.plural(Math.min(left, S.set.size), 'nowe słowo', 'nowe słowa', 'nowych słów')}</button>` : ''}
    <p class="note">Znasz już jakieś słowo? Wybierz „Już to znam” i potwierdź je z pamięci. Wróci dopiero za kilka tygodni, a na jego miejsce wejdzie następne.</p>
    <label class="check"><input type="checkbox" data-act="toggle" data-id="${id}" ${d.on ? 'checked' : ''}><span>Dodawaj kurs do codziennej nauki</span></label>
    <section><h2>Lekcje</h2>${k.stages.map((r, i) => stage(id, r, i, cs, now)).join('')}</section>
    ${id === KURS_ID ? `<section><h2>Same phrasal verbs</h2>${modeButtons(id + '~pv')}</section>` : ''}</div>`;
}
function vLesson(id, k) {
  const t = KURSY[id].lessons[k - 1], sc = `${id}~${k}`, cs = inScope(sc), f = cs.filter(c => !c.s).length, pv = cs.filter(c => c.p);
  if (!t || !deck(id)) return vMissing();
  return `<div class="in body page">${back(kursHref(id), KURSY[id].name)}<h1 tabindex="-1">Lekcja ${+k}: ${esc(t)}</h1>
    ${f ? `<button class="btn big" data-act="start" data-mode="learn" data-scope="${sc}">Ucz się: ${N.plural(Math.min(f, S.set.size), 'nowe słowo', 'nowe słowa', 'nowych słów')}</button>` : ''}
    ${cs.length ? `<section><h2>Sprawdź się z tej lekcji</h2>${modeButtons(sc)}</section>` : ''}
    <section><h2>Słowa</h2><ul class="list">${cs.filter(c => !c.p).map(wordRow).join('')}</ul></section>
    ${pv.length ? `<section><h2>Phrasal verbs</h2><ul class="list">${pv.map(wordRow).join('')}</ul></section>` : ''}</div>`;
}

const deckRow = d => {
  const cs = inDeck(d.id), k = cs.filter(c => N.status(c) === 'known').length, l = cs.filter(c => N.status(c) === 'learning').length;
  return `<li><a class="deck" href="${scopeHref(d.id)}"><span class="chip c${d.color % COLORS}">${KURSY[d.id]?.chip || esc(d.lang)}</span>
    <span class="dn"><b>${esc(d.name)}</b><small>${words(cs.length)}${l ? `, w nauce ${l}` : ''}${k ? `, opanowane ${k}` : ''}${d.on ? '' : ', wyłączona'}</small></span>${ic('chevron-right')}</a></li>`;
};
function vDecks() {
  return `<div class="in body page"><div class="head"><h1 tabindex="-1">Talie</h1><a class="btn small" href="#/nowa-talia">${ic('plus')}Nowa talia</a></div>
    ${S.decks.length ? `<ul class="list">${S.decks.map(deckRow).join('')}</ul>` : '<p class="empty">Nie masz jeszcze talii. Utwórz pierwszą i wklej do niej listę słów.</p>'}
    ${S[KURSY[ES_ID].field] ? '' : `<section><h2>Drugi język</h2><button class="pickl" data-act="level" data-id="${ES_ID}"><span class="dn"><b>Hiszpański od zera</b><small>${words(ES_LESSONS.length * 10)}, osobny plan na każdy dzień. Angielski zostaje bez zmian.</small></span>${ic('chevron-right')}</button></section>`}</div>`;
}

const back = (h, l) => `<a class="back" href="${h}">${ic('arrow-left')}${esc(l)}</a>`;
const ST = { new: 'nowe', learning: 'w nauce', known: 'opanowane' };
const wordRow = c => `<li class="wr">${sayBtn(c, 'w', 'mini')}<a class="word" href="#/talia/${encodeURIComponent(c.d)}/slowo/${encodeURIComponent(c.id)}"><span class="dn"><b>${esc(c.w)}</b><small>${esc(c.t)}</small></span><span class="st ${N.status(c)}">${ST[N.status(c)]}</span></a></li>`;
function vDeck(id) {
  const d = deck(id); if (!d) return vMissing();
  const cs = inDeck(id), h = `#/talia/${encodeURIComponent(id)}`;
  return `<div class="in body page">${back('#/talie', 'Talie')}
    <div class="head"><h1 tabindex="-1">${esc(d.name)}</h1><a class="link" href="${h}/edytuj">Edytuj</a></div>
    <label class="check"><input type="checkbox" data-act="toggle" data-id="${esc(id)}" ${d.on ? 'checked' : ''}><span>Dodawaj te słowa do codziennej nauki</span></label>
    ${cs.length ? `<section><h2>Ćwicz tę talię</h2>${modeButtons(id)}</section>` : ''}
    <section><div class="head"><h2>${words(cs.length)}</h2><div class="acts"><a class="btn small quiet" href="${h}/import">Wklej listę</a><a class="btn small" href="${h}/slowo/nowe">${ic('plus')}Dodaj</a></div></div>
    ${cs.length > 8 ? '<input type="search" id="find" placeholder="Szukaj słowa" aria-label="Szukaj słowa">' : ''}
    ${cs.length ? `<ul class="list" id="wl">${cs.map(wordRow).join('')}</ul><p class="empty" id="nf" hidden>Nie ma takiego słowa w tej talii.</p>` : '<p class="empty">Talia jest pusta. Najszybciej wypełnisz ją, wklejając listę z notatek lub Quizleta.</p>'}</section></div>`;
}
const vMissing = () => `<div class="in body page">${back('#/', 'Nauka')}<h1 tabindex="-1">Nie ma już tego ekranu</h1><p>Talia lub słowo zostały usunięte.</p></div>`;

const field = (id, label, v, o = {}) => `<div class="field"><label for="${id}">${label}</label>${o.area
  ? `<textarea id="${id}" name="${id}" rows="2">${esc(v)}</textarea>` : `<input id="${id}" name="${id}" value="${esc(v)}" ${o.req ? 'required' : ''} autocomplete="off" autocapitalize="off">`}${o.hint ? `<small>${o.hint}</small>` : ''}</div>`;
function vWord(id, cid) {
  const d = deck(id), c = cid === 'nowe' ? {} : S.cards.find(x => x.id === cid);
  if (!d || !c) return vMissing();
  return `<div class="in body page">${back(c.id ? homeOf(c) : scopeHref(id), c.l ? `Lekcja ${c.l}` : d.name)}<h1 tabindex="-1">${c.id ? 'Edytuj słowo' : 'Nowe słowo'}</h1>
    <form data-form="word" data-deck="${esc(id)}" data-id="${esc(c.id || '')}">
    ${field('w', 'Słowo', c.w, { req: 1 })}${field('t', 'Tłumaczenie', c.t, { req: 1 })}
    ${field('x', 'Opis (opcjonalnie)', c.x, { area: 1, hint: 'Zobaczysz go w ćwiczeniu „Zgadnij z opisu”. Bez opisu pokażę tłumaczenie.' })}
    ${field('e', 'Przykładowe zdanie (opcjonalnie)', c.e, { area: 1, hint: 'Powstanie z niego ćwiczenie z luką. Odmienioną formę weź w nawias: She [came up with] it.' })}
    ${field('tr', 'Tłumaczenie zdania (opcjonalnie)', c.tr, { area: 1 })}
    <button class="btn">${c.id ? 'Zapisz zmiany' : 'Dodaj słowo'}</button>
    ${c.id ? `<button type="button" class="danger" data-act="delword" data-id="${esc(c.id)}">${ic('trash-2')}Usuń słowo</button>` : ''}</form></div>`;
}
function vDeckForm(id) {
  const d = id ? deck(id) : { name: '', lang: 'en' }; if (!d) return vMissing();
  return `<div class="in body page">${id ? back(`#/talia/${encodeURIComponent(id)}`, d.name) : back('#/talie', 'Talie')}<h1 tabindex="-1">${id ? 'Edytuj talię' : 'Nowa talia'}</h1>
    <form data-form="deck" data-id="${esc(id || '')}">${field('name', 'Nazwa', d.name, { req: 1 })}
    <div class="field"><label for="lang">Język</label><select id="lang" name="lang">${Object.entries(LANGS).map(([k, l]) => `<option value="${k}" ${k === d.lang ? 'selected' : ''}>${l}</option>`).join('')}</select><small>Od niego zależy głos lektora.</small></div>
    <button class="btn">${id ? 'Zapisz zmiany' : 'Utwórz talię'}</button>
    ${id ? `<button type="button" class="danger" data-act="deldeck" data-id="${esc(id)}">${ic('trash-2')}Usuń talię</button>` : ''}</form></div>`;
}
function vImport(id) {
  const d = deck(id); if (!d) return vMissing();
  return `<div class="in body page">${back(`#/talia/${encodeURIComponent(id)}`, d.name)}<h1 tabindex="-1">Wklej listę</h1>
    <p>Jedno słowo w wierszu. Kolejność: słowo, tłumaczenie, opis, zdanie. Dwa ostatnie możesz pominąć.</p>
    <form data-form="import" data-deck="${esc(id)}"><div class="field"><label for="txt">Lista słów</label>
    <textarea id="txt" name="txt" rows="9" placeholder="dog - pies&#10;cat; kot; an animal that says meow; My cat is black." autocapitalize="off"></textarea><small id="cnt" role="status">Oddzielaj średnikiem, tabulatorem albo myślnikiem ze spacjami.</small></div>
    <button class="btn">Dodaj do talii</button></form></div>`;
}

const myPacks = () => { const p = G.packsFor(active()); return p.length ? p : G.PACKS; };
function vProgress() {
  const t = today(), a = S.cards.filter(c => c.s || deck(c.d)?.on), by = k => a.filter(c => N.status(c) === k).length;
  const wk = Array.from({ length: 7 }, (_, i) => N.addDays(t, i - 6));
  const hard = a.filter(c => c.s?.lapses).sort((x, y) => y.s.lapses - x.s.lapses).slice(0, 5);
  const opt = (id, label, vals, cur) => `<div class="row"><label for="${id}">${label}</label><select id="${id}" data-set="${id}">${vals.map(([v, l]) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
  return `<div class="in body page"><h1 tabindex="-1">Postępy</h1>
    <section><h2>Ostatnie 7 dni</h2><ol class="week">${wk.map(k => { const n = S.days[k]?.n || 0, [y, m, dd] = k.split('-').map(Number);
      return `<li class="${n ? 'on' : ''}"><span>${new Date(y, m - 1, dd).toLocaleDateString('pl-PL', { weekday: 'short' }).replace('.', '')}</span><b>${n}</b></li>`; }).join('')}</ol><p class="note">Liczba odpowiedzi każdego dnia.</p></section>
    <section><h2>Twoje słowa</h2><dl class="stats"><div><dt>Opanowane</dt><dd>${by('known')}</dd></div><div><dt>W nauce</dt><dd>${by('learning')}</dd></div><div><dt>Nowe</dt><dd>${by('new')}</dd></div></dl><p class="note">Słowo jest opanowane, gdy wraca nie częściej niż co 3 tygodnie.</p></section>
    ${hard.length ? `<section><h2>Sprawiają kłopot</h2><ul class="list">${hard.map(wordRow).join('')}</ul></section>` : ''}
    <section><h2>Ustawienia</h2>${opt('level', 'Kurs', [[A1_ID, 'Angielski od zera'], [KURS_ID, 'Angielski B2 → C1'], [ES_ID, 'Hiszpański od zera']], S.set.level)}
      ${opt('perDay', 'Nowe słowa dziennie', [0, 5, 10, 15, 20, 30].map(v => [v, v]), S.set.perDay)}
      ${opt('size', 'Słowa w sesji', [5, 10, 15, 20].map(v => [v, v]), S.set.size)}
      ${opt('front', 'Przód fiszki', [['word', 'słowo'], ['trans', 'tłumaczenie']], S.set.front)}
      <label class="check"><input type="checkbox" data-set="auto" ${S.set.auto ? 'checked' : ''}><span>Czytaj słowa na głos</span></label>
      <label class="check"><input type="checkbox" data-set="big" ${S.set.big ? 'checked' : ''}><span>Większy tekst</span></label></section>
    <section><h2>Nagrania</h2><p>Słowa i zdania z kursu czyta nagrany głos (${KURSY[S.set.level].lang === 'es' ? 'hiszpański z Hiszpanii' : 'brytyjski akcent'}). Pobierz wszystkie, jeśli chcesz ich słuchać bez internetu.</p>
      <div class="acts"><button class="btn small quiet" data-act="getvoice">${ic('download')}Pobierz nagrania (${G.mb(myPacks())} MB)</button></div><p class="note" id="vst" role="status"></p></section>
    <section><h2>Kopia zapasowa</h2><p>Dane są tylko w tym telefonie lub przeglądarce. Pobierz kopię, żeby przenieść je dalej.</p>
      <div class="acts"><button class="btn small quiet" data-act="export">${ic('download')}Pobierz kopię</button><label class="btn small quiet filebtn">${ic('upload')}Wczytaj kopię<input type="file" id="restore" accept=".json,application/json"></label></div></section>
    ${standalone() ? '' : `<section><h2>Instalacja na telefonie</h2>${installText()}</section>`}</div>`;
}

/* ---------- Instalacja ---------- */
let prompt;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const isIOS = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isMobile = isIOS || /Android/.test(navigator.userAgent);
const installText = () => prompt ? '<p>Działa jak zwykła aplikacja, także bez internetu.</p><button class="btn small" data-act="install">Zainstaluj</button>'
  : isIOS ? '<p>W Safari dotknij przycisku Udostępnij, a potem „Do ekranu początkowego”.</p>'
  : '<p>iPhone: w Safari dotknij Udostępnij, potem „Do ekranu początkowego”. Android: w Chrome otwórz menu i wybierz „Zainstaluj aplikację”.</p>';
const installHint = () => standalone() || !isMobile || S.set.hideInstall ? ''
  : `<aside class="tip"><div><b>Dodaj Fiszki do ekranu telefonu</b>${installText()}</div><button class="iconbtn" data-act="hidetip" aria-label="Ukryj wskazówkę">${ic('x')}</button></aside>`;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; if (!Q) render(false); });

/* ---------- Sesja ---------- */
let Q = null;

function pick(mode, scope) {
  const t = today(), pool = scope ? inScope(scope) : active(), size = S.set.size;
  if (mode === 'mix') {
    const p = dailyPool(), due = N.shuffle(p.due).slice(0, size);
    return [...due, ...freshFirst(p.fresh).slice(0, Math.min(p.left, size - due.length))];
  }
  if (mode === 'learn') return freshFirst(pool).slice(0, size);
  let ok = pool;
  if (mode === 'cloze') ok = pool.filter(c => N.cloze(c, langOf(c)));
  if (mode === 'extra') { const seen = ok.filter(c => c.s); if (seen.length >= 4) ok = seen; }
  const rank = c => N.isDue(c, t) ? 0 : c.s ? 1 : 2;
  ok = N.shuffle(ok).sort((a, b) => rank(a) - rank(b) || (a.s ? 0 : (a.l || 999) - (b.l || 999)));
  if (mode !== 'match') return ok.slice(0, size);
  const seen = new Set(), out = []; // pary: bez słów o wspólnym znaczeniu
  for (const c of ok) {
    const k = [...N.meanings(c.t), '=' + c.w.toLowerCase()];
    if (!k.some(m => seen.has(m))) { k.forEach(m => seen.add(m)); if (out.push(c) === 6) break; }
  }
  return out;
}
// Brzmią tak samo, więc nie mogą być odpowiedziami w jednym pytaniu ze słuchu
const SAME = [['i', 'eye'], ['see', 'sea'], ['two', 'to'], ['four', 'for'], ['son', 'sun'], ['no', 'know'], ['right', 'write'], ['hour', 'our'], ['weather', 'whether']];
const sameSound = (a, b) => SAME.some(p => p.includes(a.toLowerCase()) && p.includes(b.toLowerCase()));
function options(c, ear) {
  const seen = new Set(N.meanings(c.t)), out = [];
  const far = x => (x.p !== c.p) + (KURSY[c.d]?.zero && Math.abs(x.l - c.l) > 1); // od zera: odpowiedzi z sąsiednich lekcji
  for (const x of [...N.shuffle(inDeck(c.d)).sort((a, b) => far(a) - far(b)), ...N.shuffle(S.cards.filter(y => y.d !== c.d && langOf(y) === langOf(c)))]) {
    const k = N.meanings(x.t);
    if (x.w.toLowerCase() === c.w.toLowerCase() || k.some(m => seen.has(m)) || (ear && (sameSound(x.w, c.w) || N.plain(x.w) === N.plain(c.w)))) continue;
    k.forEach(m => seen.add(m)); out.push(x.t);
    if (out.length === 3) break;
  }
  return out.length ? N.shuffle([c.t, ...out]) : null;
}
function typeFor(c) {
  if (!c.s) return 'intro';
  const r = c.s.reps, luka = N.cloze(c, langOf(c)) ? ['cloze'] : [];
  if (KURSY[c.d]?.zero) return ['choice', 'hear', luka[0] || 'type', 'type'][r] || N.shuffle(['type', 'hear', ...luka])[0]; // od zera: rozpoznaj, usłysz, uzupełnij, napisz
  const can = ['type', ...luka, ...(G.canSay(c) ? ['listen'] : [])];
  if (c.l) return ['choice', luka[0] || 'choice', luka[0] || 'type'][r] || N.shuffle(can)[0]; // kurs: rozpoznaj, dwa razy uzupełnij zdanie, potem pisz z opisu
  if (r <= 1) return 'choice';
  if (r === 2) return 'type';
  return N.shuffle([...can, 'flash'])[0];
}

const MIXED = ['mix', 'extra', 'learn'];
function start(mode, scope) {
  const cards = pick(mode, scope);
  G.preload(cards);
  if (!cards.length || (mode === 'match' && cards.length < 3)) {
    toast(mode === 'cloze' ? 'Żadne słowo nie ma zdania z luką. Dodaj przykładowe zdania.' : mode === 'match' ? 'Do par potrzebne są co najmniej 3 słowa.' : 'Brak słów do ćwiczenia.');
    return;
  }
  Q = { mode, scope, from: scope ? scopeHref(scope) : '#/', ids: new Set(cards.map(c => c.id)), known: 0, total: cards.length, done: new Set(), first: new Map(), tries: {}, cards, end: false };
  if (mode === 'match') startMatch(cards);
  else { Q.items = cards.map(c => ({ id: c.id, type: MIXED.includes(mode) ? typeFor(c) : mode })); step(); }
  go('#/sesja');
  autoSay();
}
function step() {
  Q.fb = null; Q.flip = false; Q.hint = 0; Q.trans = false; Q.val = '';
  let it;
  while ((it = Q.items.shift())) { Q.card = S.cards.find(c => c.id === it.id); if (Q.card) break; }
  if (!it) { Q.end = true; return; }
  Q.type = it.type; Q.claim = it.claim;
  if (Q.type === 'hear' && !G.canSay(Q.card)) Q.type = 'choice';
  if (['choice', 'hear'].includes(Q.type) && !(Q.opts = options(Q.card, Q.type === 'hear'))) Q.type = 'flash';
  if (Q.type === 'cloze' && !N.cloze(Q.card, langOf(Q.card))) Q.type = 'type';
}
function autoSay() {
  if (!Q || Q.end || Q.mode === 'match') return;
  if (['listen', 'hear'].includes(Q.type) && !Q.fb) speak(Q.card);
  else if (S.set.auto && (Q.fb || Q.type === 'intro' || Q.type === 'choice' || (Q.type === 'flash' && (S.set.front === 'word' ? !Q.flip : Q.flip)))) speak(Q.card);
}
function confirmKnown(c) {
  const d = day(); d.n++; d.ok++;
  c.s = N.markKnown(today()); Q.known++;
  const pool = Q.scope ? inScope(Q.scope) : active(), nx = freshFirst(pool).find(x => !Q.ids.has(x.id));
  if (nx) { Q.ids.add(nx.id); Q.items.push({ id: nx.id, type: 'intro' }); toast(`Znasz „${c.w}”. Dokładam następne.`); } else Q.done.add(c.id);
  save();
}
function record(c, grade) {
  if (Q.claim && grade === 2) return confirmKnown(c);
  const d = day();
  d.n++; if (grade) d.ok++;
  if (!c.s) { d.by ??= { [S.set.level]: d.new }; d.new++; d.by[S.set.level] = (d.by[S.set.level] || 0) + 1; }
  c.s = N.schedule(c.s, grade, today());
  if (!Q.first.has(c.id)) Q.first.set(c.id, grade > 0);
  if (grade || (Q.tries[c.id] = (Q.tries[c.id] || 0) + 1) > 2) Q.done.add(c.id);
  else Q.items.splice(Math.min(3, Q.items.length), 0, { id: c.id, type: Q.type });
  save();
}
function next() {
  if (Q.type === 'intro') Q.items.splice(Math.min(3, Q.items.length), 0, { id: Q.card.id, type: 'choice' });
  else record(Q.card, Q.fb ? Q.fb.grade : 0);
  step(); show();
}
function answer(res, given) {
  const accent = res === 'near' && langOf(Q.card) !== 'en' && [target(Q.card), Q.card.w].some(w => N.sameLetters(given, w));
  if (accent) res = 'ok'; // brak kreski nad literą to nie błąd, tylko podpowiedź
  Q.fb = { res, given, accent, grade: res === 'no' ? 0 : res === 'near' || Q.hint || Q.trans ? 1 : 2 };
  show();
}
function show() { render(); autoSay(); }

const shell = (inner, prog) => {
  const c = Q.card ? deck(Q.card.d)?.color ?? 0 : 0;
  return `<div class="session c${c % COLORS}"><div class="in"><div class="bar"><button class="iconbtn" data-act="quit" aria-label="Zakończ sesję">${ic('x')}</button>
    <progress value="${prog[0]}" max="${prog[1]}" aria-label="Postęp sesji"></progress><span class="num">${prog[0]} z ${prog[1]}</span></div>${inner}</div></div>`;
};
const example = c => !c.e ? '' : KURSY[S.set.level].zero && langOf(c) === KURSY[S.set.level].lang ? glossed(c)
  : `<p class="ex">${esc(N.sentence(c))}${sayBtn(c, 'e', 'mini')}</p>${G.polish(c) ? `<button type="button" class="pl" data-act="pl" data-id="${esc(c.id)}">Pokaż po polsku</button>` : ''}`;
// Zdanie dla początkujących: pod spodem tłumaczenie, a każde słowo można dotknąć
function glossed(c) {
  let h = '', run = '';
  const end = () => { if (run) h += `<span class="nb">${run}</span>`; run = ''; };
  for (const [x, m] of KURSY[S.set.level].gloss(N.sentence(c))) {
    if (m) run += `<button type="button" class="tok" data-act="tok" data-m="${esc(m)}" lang="${langOf(c)}">${esc(x)}</button>`;
    else for (const t of x.split(/(\s+)/)) if (/^\s+$/.test(t)) { end(); h += ' '; } else run += esc(t);
  }
  end();
  return `<div class="sen"><p class="ex">${h}${sayBtn(c, 'e', 'mini')}</p>${c.tr ? `<p class="extr">${esc(c.tr)}</p>` : ''}<p class="gl" role="status">Dotknij słowa w zdaniu, a pokażę, co znaczy.</p></div>`;
}
// Podpowiedziany początek; jednoliterowego słowa („I”) nie zdradzamy
const start1 = (word, n) => word.length > 1 ? word.slice(0, 1 + n) : '';
// Tekst, który trzeba wpisać: w zdaniu bywa odmieniony
const target = c => Q.type === 'cloze' ? N.cloze(c, langOf(c))[2] : N.splitArticle(c.w, langOf(c))[1];

function feedback() {
  const c = Q.card, f = Q.fb, T = { ok: 'Dobrze', near: Q.type === 'cloze' ? 'Prawie, sprawdź formę' : 'Prawie, sprawdź pisownię', no: 'Jeszcze nie' };
  return `<div class="fb ${f.res}" role="status"><h2>${ic(f.res === 'no' ? 'x' : 'check')}${f.over ? 'Zaliczone' : T[f.res]}</h2>
    ${f.accent ? '<p>Zwróć uwagę na znak nad literą.</p>' : ''}${f.given && f.res !== 'ok' && !f.over ? `<p>Twoja odpowiedź: ${esc(f.given)}</p>` : ''}
    <p class="ans"><b>${esc(c.w)}</b>${sayBtn(c)}</p><p>${esc(c.t)}</p>${example(c)}</div>
    <button class="btn big" data-act="next" data-focus>Dalej</button>
    ${f.res === 'no' && !['choice', 'hear'].includes(Q.type) ? '<button class="ghost" data-act="override">Moja odpowiedź też pasuje</button>' : ''}`;
}
const inputForm = (prefix, tools = '', rest = '') => `<form data-form="answer" autocomplete="off"><div class="ansbox">${prefix ? `<span class="pre" aria-hidden="true">${esc(prefix).replace(/ /g, '&nbsp;')}</span>` : ''}
  <input id="ans" data-focus value="${esc(Q.val)}" aria-label="${prefix ? `Dopisz resztę słowa. Początek: ${esc(prefix)}` : 'Wpisz słowo'}" placeholder="${prefix ? esc(rest.replace(/[^\s'-]/g, '_')) : 'wpisz słowo'}" ${prefix ? `class="rest ${(prefix + rest).length > 14 ? 'long' : ''}"` : ''} autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></div>
  <button class="btn big">Sprawdź</button><div class="tools">${tools}<button type="button" class="ghost" data-act="dunno">Nie wiem</button></div></form>`;

const players = c => `<button type="button" class="playbig" data-act="say" data-id="${esc(c.id)}">${ic('volume-2')}Odtwórz</button><button type="button" class="slow" data-act="say" data-rate=".65" data-id="${esc(c.id)}">Wolniej</button>`;

function vSession() {
  if (!Q) { queueMicrotask(() => location.replace('#/')); return ''; }
  if (Q.end) return vSummary();
  if (Q.mode === 'match') return vMatch();
  const c = Q.card, L = langOf(c), prog = [Q.done.size, Q.total];
  const bare = Q.type === 'cloze' ? target(c) : N.splitArticle(c.w, L)[1], pre = start1(bare, Q.hint);
  const hintBtn = pre && pre.length < bare.length ? `<button type="button" class="ghost" data-act="hint">${ic('lightbulb')}Kolejna litera</button>` : '';
  let h;
  if (Q.type === 'intro') h = `<p class="task">Nowe słowo</p><div class="card"><p class="w"><b>${esc(c.w)}</b>${sayBtn(c)}</p><p class="tr">${esc(c.t)}</p>${c.x ? `<p>${esc(c.x)}</p>` : ''}${example(c)}</div><button class="btn big" data-act="next" data-focus>Dalej, zapytaj mnie za chwilę</button><button class="ghost" data-act="known">Już to znam</button>`;
  if (Q.type === 'flash') {
    const wf = S.set.front === 'word', face = f => f === 'w' ? `<p class="w"><b lang="${L}">${esc(c.w)}</b></p>` : `<p class="w"><b>${esc(c.t)}</b></p>`;
    h = `<p class="task">${Q.flip ? 'Jak poszło?' : 'Przypomnij sobie, potem odwróć'}</p>
      <div class="flip ${Q.flip ? 'on' : ''}"><div class="side front" ${Q.flip ? 'inert' : ''}><button class="card" data-act="flip" data-focus>${face(wf ? 'w' : 't')}<span class="turn">Dotknij, żeby odwrócić</span></button></div>
      <div class="side rear" ${Q.flip ? '' : 'inert'}><div class="card">${face(wf ? 't' : 'w')}<p>${esc(wf ? c.w : c.t)}</p>${c.x ? `<p>${esc(c.x)}</p>` : ''}${example(c)}</div></div></div>
      ${Q.flip ? `<div class="grades">${['Nie wiem', 'Trudne', 'Umiem', 'Łatwe'].map((l, g) => { const s = N.schedule(c.s, g, today()), d = s.iv;
        return `<button class="g${g}" data-act="grade" data-g="${g}"><b>${l}</b><small>${g ? N.plural(d, 'dzień', 'dni', 'dni') : 'za chwilę'}</small></button>`; }).join('')}</div>` : `<div class="tools">${wf ? sayBtn(c, 'w', 'wide') : ''}</div>`}`;
  }
  if (Q.type === 'choice') h = `<p class="task">Co to znaczy?</p><div class="card short"><p class="w"><b>${esc(c.w)}</b>${sayBtn(c)}</p></div>
      ${Q.fb ? feedback() : `<div class="opts">${Q.opts.map((o, i) => `<button data-act="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`}`;
  if (Q.type === 'hear') h = `<p class="task">Co słyszysz?</p><div class="card short listen">${Q.fb ? '' : players(c)}</div>
      ${Q.fb ? feedback() : `<div class="opts">${Q.opts.map((o, i) => `<button data-act="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`}`;
  if (Q.type === 'type') {
    const len = bare.replace(/[\s'-]/g, '').length, ws = bare.split(/\s+/).length;
    h = `<p class="task">${Q.claim ? 'Potwierdź z pamięci' : 'Jakie to słowo?'}</p><div class="card short"><p class="desc">${esc(c.x || c.t)}</p>${c.x && Q.trans && !Q.fb ? `<p class="tr">${esc(c.t)}</p>` : ''}<p class="len">${ws > 1 ? words(ws) + ', ' : ''}${N.plural(len, 'litera', 'litery', 'liter')}</p></div>
      ${Q.fb ? feedback() : inputForm(pre, `${hintBtn}${c.x && !Q.trans ? '<button type="button" class="ghost" data-act="trans">Tłumaczenie</button>' : ''}`, bare.slice(pre.length))}`;
  }
  if (Q.type === 'listen') h = `<p class="task">Zapisz, co słyszysz</p><div class="card short listen">${Q.fb ? '' : players(c)}</div>${Q.fb ? feedback() : inputForm('')}`;
  if (Q.type === 'cloze') {
    const [a, b] = N.cloze(c, L);
    h = `<p class="task">Uzupełnij zdanie</p><div class="card short"><p class="desc">${esc(a)}<span class="gap">${Q.fb ? esc(bare) : '<span class="sr">luka</span>'}</span>${esc(b)}</p>${Q.fb ? '' : c.tr ? `<p class="extr">${esc(c.tr)}</p><p class="len">Brakuje słowa: <b>${esc(c.t)}</b></p>` : `<p class="len">${esc(c.t)}</p>`}</div>${Q.fb ? feedback() : inputForm(pre, hintBtn, bare.slice(pre.length))}`;
  }
  return shell(h, prog);
}

function vSummary() {
  if (Q.mode === 'match') {
    const s = Math.round((Q.t1 - Q.t0) / 1000);
    return `<div class="session c0"><div class="in sum"><h1 tabindex="-1">Wszystkie pary w ${N.plural(s, 'sekundę', 'sekundy', 'sekund')}</h1><p>${Q.miss ? N.plural(Q.miss, 'pomyłka', 'pomyłki', 'pomyłek') : 'Bez żadnej pomyłki'}. Pary to rozgrzewka i nie zmieniają terminów powtórek.</p>
    <button class="btn big" data-act="start" data-mode="match" data-scope="${esc(Q.scope)}" data-focus>Jeszcze raz</button><button class="ghost" data-act="quit">Zakończ</button></div></div>`;
  }
  const ok = [...Q.first.values()].filter(Boolean).length, bad = [...Q.first].filter(([, v]) => !v).map(([id]) => S.cards.find(c => c.id === id)).filter(Boolean);
  const left = Q.mode === 'mix' ? dailyCount() : 0;
  return `<div class="session c0"><div class="in sum"><h1 tabindex="-1">${Q.first.size ? `${ok} z ${Q.first.size} za pierwszym razem` : 'Wszystko już znasz'}</h1>
    <p>${Q.mode === 'mix' && !left ? 'To wszystko na dziś. Reszta wróci wtedy, kiedy zaczniesz ją zapominać.' : 'Postęp jest zapisany.'}</p>
    ${Q.known ? `<p>Znane wcześniej i odhaczone: ${Q.known}.</p>` : ''}
    ${bad.length ? `<div class="card short bad"><h2>Wrócą szybciej</h2><ul>${bad.map(c => `<li><b>${esc(c.w)}</b> ${esc(c.t)}</li>`).join('')}</ul></div>` : ''}
    ${left ? `<button class="btn big" data-act="start" data-mode="mix" data-scope="" data-focus>Jeszcze ${words(Math.min(left, S.set.size))}</button>` : Q.mode === 'mix' ? '' : `<button class="btn big" data-act="start" data-mode="${Q.mode}" data-scope="${esc(Q.scope)}" data-focus>Następna sesja</button>`}
    <button class="${Q.mode === 'mix' && !left ? 'btn big' : 'ghost'}" data-act="quit">Zakończ</button></div></div>`;
}

/* ---------- Pary ---------- */
function startMatch(cards) {
  Object.assign(Q, { L: N.shuffle(cards), R: N.shuffle(cards), hit: new Set(), sel: null, miss: 0, t0: Date.now(), wrong: null });
}
function vMatch() {
  const b = (c, side) => { const k = side + c.id, on = Q.sel === k, off = Q.hit.has(c.id);
    return `<button data-act="pair" data-side="${side}" data-id="${esc(c.id)}" class="${on ? 'on' : ''} ${Q.wrong?.includes(k) ? 'wrong' : ''}" aria-pressed="${on}" ${off ? 'disabled' : ''}>${esc(side === 'l' ? c.w : c.t)}</button>`; };
  return shell(`<p class="task">Połącz słowo z tłumaczeniem</p><div class="pairs"><div>${Q.L.map(c => b(c, 'l')).join('')}</div><div>${Q.R.map(c => b(c, 'r')).join('')}</div></div>`, [Q.hit.size, Q.total]);
}
function pair(side, id) {
  const k = side + id; Q.wrong = null;
  if (!Q.sel || Q.sel[0] === side) Q.sel = Q.sel === k ? null : k;
  else {
    const o = Q.sel; Q.sel = null;
    const ok = o.slice(1) === id, d = day(); d.n++; if (ok) d.ok++;
    if (ok) { Q.hit.add(id); if (S.set.auto) { speak(S.cards.find(x => x.id === id)); } }
    else { Q.miss++; Q.wrong = [o, k]; }
    save();
    if (Q.hit.size === Q.total) { Q.end = true; Q.t1 = Date.now(); }
  }
  render(Q.end);
  if (!Q.end) [...document.querySelectorAll('.pairs button')].find(b => b.dataset.side === side && b.dataset.id === id)?.focus({ preventScroll: true });
}

/* ---------- Router ---------- */
function render(focus = true) {
  const p = location.hash.replace(/^#\/?/, '').split('/').map(s => { try { return decodeURIComponent(s); } catch { return s; } });
  const ask = !S.set.level, ses = !ask && p[0] === 'sesja';
  if (!ses && Q) { Q = null; G.stop(); }
  const v = ask ? vStart() : ses ? vSession() : p[0] === 'talie' ? vDecks() : p[0] === 'nowa-talia' ? vDeckForm() : p[0] === 'postepy' ? vProgress()
    : p[0] === 'kurs' ? (KURSY[p[1]] ? (p[2] ? vLesson(p[1], p[2]) : vCourse(p[1])) : p[1] ? vLesson(S.set.level, p[1]) : vCourse(S.set.level))
    : p[0] === 'talia' && KURSY[p[1]] && !p[2] ? vCourse(p[1])
    : p[0] === 'talia' ? (p[2] === 'slowo' ? vWord(p[1], p[3]) : p[2] === 'import' ? vImport(p[1]) : p[2] === 'edytuj' ? vDeckForm(p[1]) : vDeck(p[1])) : vHome();
  $('#app').innerHTML = v;
  document.body.classList.toggle('insession', ses || ask);
  document.documentElement.classList.toggle('big', !!S.set.big);
  const tab = p[0] === 'postepy' ? 2 : /^(tali|nowa)/.test(p[0]) ? 1 : 0;
  $('#nav').innerHTML = ses || ask ? '' : [['#/', 'house', 'Nauka'], ['#/talie', 'layers', 'Talie'], ['#/postepy', 'chart-no-axes-column', 'Postępy']].map(([h, i, l], n) => `<a href="${h}" ${n === tab ? 'aria-current="page"' : ''}>${ic(i)}${l}</a>`).join('');
  if (p[0] === 'postepy' && !ask) G.saved(myPacks()).then(n => { const e = $('#vst'); if (e && !e.textContent) e.textContent = n >= myPacks().length ? 'Wszystkie nagrania są już w telefonie.' : n ? `W telefonie są nagrania z ${N.plural(n, 'lekcji', 'lekcji', 'lekcji')}.` : ''; });
  const bg = $('.session, .hero'); $('meta[name=theme-color]').content = getComputedStyle(bg || document.body).backgroundColor;
  if (focus) { ($('[data-focus]') || $('h1'))?.focus({ preventScroll: true }); if (!ses || !Q?.fb) scrollTo(0, 0); }
}
addEventListener('hashchange', () => { if (skip) skip = false; else render(); });

/* ---------- Zdarzenia ---------- */
const ACT = {
  level: b => { setLevel(b.dataset.id); go('#/'); prefetch(); },
  pl: b => { const p = document.createElement('p'); p.className = 'extr'; p.tabIndex = -1; p.textContent = G.polish(S.cards.find(c => c.id === b.dataset.id)); b.replaceWith(p); p.focus({ preventScroll: true }); },
  tok: b => {
    const box = b.closest('.sen'), w = b.textContent, c = S.cards.find(x => x.d === S.set.level && [x.w, N.splitArticle(x.w, langOf(x))[1]].some(y => y.toLowerCase() === w.toLowerCase()));
    box.querySelectorAll('.tok').forEach(x => x.classList.toggle('on', x === b));
    $('.gl', box).innerHTML = `<b lang="${b.lang}">${esc(w)}:</b> ${esc(b.dataset.m)}`; $('.gl', box).classList.add('on');
    if (c) speak(c);
  },
  start: b => start(b.dataset.mode, b.dataset.scope),
  say: b => { const c = S.cards.find(x => x.id === b.dataset.id); G.say(c, langOf(c), b.dataset.kind || 'w', +b.dataset.rate || 1).catch(() => toast('Nie udało się odtworzyć. Połącz się z internetem i spróbuj ponownie.')); if (b.classList.contains('playbig') || b.classList.contains('slow')) $('#ans')?.focus(); },
  quit: () => go(Q?.from || '#/'),
  next: () => next(),
  flip: () => { Q.flip = true; const f = $('.flip'); f.classList.add('on'); setTimeout(() => { if (Q?.flip && Q.type === 'flash') { render(false); $('.g2')?.focus({ preventScroll: true }); } }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 330); if (S.set.front !== 'word') autoSay(); },
  grade: b => { Q.fb = { grade: +b.dataset.g }; record(Q.card, Q.fb.grade); step(); show(); },
  opt: b => { const o = Q.opts[+b.dataset.i]; answer(o === Q.card.t ? 'ok' : 'no', o); },
  known: () => { Q.items.unshift({ id: Q.card.id, type: 'type', claim: true }); step(); show(); },
  dunno: () => answer('no', ''),
  override: () => { Q.fb = { ...Q.fb, res: 'ok', over: true, grade: 1 }; render(); },
  trans: () => { Q.val = $('#ans').value; Q.trans = true; render(); },
  hint: () => {
    const bare = target(Q.card), v = bare.slice(0, 1 + Q.hint) + $('#ans').value;
    let n = 0; while (n < v.length && v[n].toLowerCase() === bare[n]?.toLowerCase()) n++;
    Q.hint = Math.min(n, bare.length - 1); if (bare[Q.hint] === ' ') Q.hint++;
    Q.val = ''; render();
  },
  pair: b => pair(b.dataset.side, b.dataset.id),
  delword: b => { const c = S.cards.find(x => x.id === b.dataset.id), i = S.cards.indexOf(c); S.cards.splice(i, 1); save(); go(homeOf(c)); toast(`Usunięto „${c.w}”.`, () => S.cards.splice(i, 0, c)); },
  deldeck: b => { const id = b.dataset.id, old = { decks: S.decks, cards: S.cards }, d = deck(id); S.decks = S.decks.filter(x => x.id !== id); S.cards = S.cards.filter(c => c.d !== id); save(); go('#/talie'); toast(`Usunięto talię „${d.name}”.`, () => Object.assign(S, old)); },
  undo: () => { undo?.(); undo = null; save(); $('#toast').innerHTML = ''; render(false); },
  hidetip: () => { S.set.hideInstall = true; save(); render(false); },
  install: async () => { const p = prompt; prompt = null; await p?.prompt(); render(false); },
  getvoice: async b => {
    b.disabled = true;
    const put = t => { const e = $('#vst'); if (e) e.textContent = t; };
    const bad = await G.download(myPacks(), (n, m) => put(`Pobieram: ${n} z ${m} lekcji`));
    put(bad ? 'Część nagrań się nie pobrała. Sprawdź internet i spróbuj ponownie.' : 'Gotowe. Wszystkie nagrania działają bez internetu.'); b.disabled = false;
  },
  export: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `fiszki-kopia-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); },
};
document.addEventListener('click', e => { const b = e.target.closest('button[data-act]'); if (b) ACT[b.dataset.act]?.(b); });
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, v = Object.fromEntries([...new FormData(f)].map(([k, x]) => [k, String(x).trim()]));
  if (f.dataset.form === 'answer') {
    const i = $('#ans'), c = Q.card, L = langOf(c);
    if (!i.value.trim()) { i.focus(); return; }
    const goal = Q.type === 'cloze' ? target(c) : c.w, pre = Q.type === 'listen' ? '' : start1(target(c), Q.hint);
    let res = N.check(i.value, goal, L, pre);
    if (res === 'no' && goal !== c.w && N.check(i.value, c.w, L, pre) !== 'no') res = 'near'; // dobre słowo, zła forma
    const typedAll = [goal, c.w].some(w => N.check(i.value, w, L) !== 'no');
    const whole = pre && !typedAll && !i.value.toLowerCase().trim().startsWith(pre.toLowerCase());
    const full = pre && N.sameLetters(pre + i.value, target(c)) ? pre + i.value : whole ? pre + i.value : i.value;
    answer(res, full);
  }
  if (f.dataset.form === 'word') {
    if (!v.w || !v.t) return toast('Wpisz słowo i tłumaczenie.');
    const c = S.cards.find(x => x.id === f.dataset.id);
    if (c) { Object.assign(c, v); save(); go(homeOf(c)); toast('Zapisano.'); }
    else { S.cards.push({ id: uid(), d: f.dataset.deck, ...v, s: null }); save(); render(false); $('#w').focus(); toast(`Dodano „${v.w}”. Możesz wpisać następne.`); }
  }
  if (f.dataset.form === 'deck') {
    if (!v.name) return toast('Wpisz nazwę talii.');
    let d = deck(f.dataset.id);
    if (d) Object.assign(d, v); else S.decks.push(d = { id: uid(), color: S.decks.length, on: true, ...v });
    save(); go(`#/talia/${encodeURIComponent(d.id)}`);
  }
  if (f.dataset.form === 'import') {
    const id = f.dataset.deck, r = N.parseImport(v.txt), have = new Set(inDeck(id).map(c => c.w.toLowerCase()));
    const add = r.cards.filter(c => !have.has(c.w.toLowerCase()) && have.add(c.w.toLowerCase()));
    if (!r.cards.length) return toast('Nie widzę słów. Każdy wiersz musi mieć słowo i tłumaczenie.');
    S.cards.push(...add.map(c => ({ id: uid(), d: id, ...c, s: null }))); save(); go(`#/talia/${encodeURIComponent(id)}`);
    toast(`Dodano: ${words(add.length)}.${add.length < r.cards.length ? ` Powtórzone pominięto: ${r.cards.length - add.length}.` : ''}`);
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'find') { const q = e.target.value.trim().toLowerCase(); let n = 0; document.querySelectorAll('#wl li').forEach(l => { l.hidden = !$('.dn', l).textContent.toLowerCase().includes(q); n += !l.hidden; }); $('#nf').hidden = n > 0; }
  if (e.target.id === 'txt') { const r = N.parseImport(e.target.value); $('#cnt').textContent = `Rozpoznane: ${words(r.cards.length)}${r.bad ? `. Wiersze bez tłumaczenia: ${r.bad}` : ''}`; }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.dataset.act === 'toggle') { deck(t.dataset.id).on = t.checked; save(); }
  if (t.dataset.set === 'level') { setLevel(t.value); render(false); prefetch(); toast(`${KURSY[t.value].name}. Postępy z poprzedniego kursu są zachowane.`); }
  else if (t.dataset.set) { S.set[t.dataset.set] = t.type === 'checkbox' ? t.checked : /^\d+$/.test(t.value) ? +t.value : t.value; save(); if (t.dataset.set === 'big') render(false); }
  if (t.id === 'restore' && t.files[0]) {
    try {
      const d = JSON.parse(await t.files[0].text());
      if (!valid(d)) throw 0;
      if (confirm(`Wczytać kopię (${words(d.cards.length)})? Zastąpi obecne talie i postępy.`)) { S = withCourse(d); save(); render(); toast('Kopia wczytana.'); }
    } catch { toast('To nie jest kopia z tej aplikacji. Wybierz plik fiszki-kopia.json.'); }
    t.value = '';
  }
});
document.addEventListener('keydown', e => {
  if (Q?.type === 'flash' && Q.flip && /^[1-4]$/.test(e.key)) $(`.g${e.key - 1}`)?.click();
  else if (['choice', 'hear'].includes(Q?.type) && !Q.fb && /^[1-4]$/.test(e.key)) $(`.opts [data-i="${e.key - 1}"]`)?.click();
});
// Nowy dzień po powrocie do aplikacji
document.addEventListener('visibilitychange', () => { if (!document.hidden && !Q && /^#?\/?$/.test(location.hash)) render(false); });

// Nowa wersja: odśwież od razu, chyba że trwa sesja albo wypełniasz formularz
if (navigator.serviceWorker?.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (!Q && !$('form')) location.reload(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
navigator.storage?.persist?.();
render(false);
// Po cichu dociągamy nagrania do powtórek i trzech najbliższych lekcji
function prefetch() {
  if (navigator.connection?.saveData || !S.set.level) return;
  const now = courseNow(S.set.level) || 1;
  G.download(G.packsFor(active().filter(c => c.s || (c.l >= now && c.l < now + 3))), null, 2);
}
setTimeout(prefetch, 2500);
