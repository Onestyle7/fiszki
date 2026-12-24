// Głos: nagrania z katalogu audio/, a dla własnych słów użytkownika lektor z telefonu.
// Jedna paczka = jedna lekcja: sklejone pliki MP3, które wycinamy według glos-indeks.js.
import { INDEKS } from './glos-indeks.js';
import { course } from './kurs.js';
import { courseA1 } from './kurs-a1.js';
import { courseEs } from './kurs-es.js';
import { ZDANIA } from './zdania-pl.js';
import { starterDecks } from './data.js';

const CACHE = 'glos-1';
export const canTTS = 'speechSynthesis' in window;
const ORIG = new Map([...course().cards, ...courseA1().cards, ...courseEs().cards, ...starterDecks().cards].map(c => [c.id, c]));
const packOf = id => id.slice(0, id.lastIndexOf('-')); // c1-12-3 -> c1-12
export const PACKS = Object.keys(INDEKS);
export const mb = list => Math.max(1, Math.round(list.reduce((s, p) => s + Math.max(...Object.values(INDEKS[p]).map(x => x[2])), 0) / 1e6));

// Nagranie pasuje tylko do niezmienionego tekstu
// (pusty wycinek = słowo celowo zostawione lektorowi z telefonu)
export const hasRec = (c, kind = 'w') => { const r = INDEKS[packOf(c.id)]?.[c.id.slice(c.id.lastIndexOf('-') + 1)]; return !!r && (kind === 'e' ? r[2] > r[1] : r[1] > r[0]) && ORIG.get(c.id)?.[kind] === c[kind]; };
// Tłumaczenie zdania z kursu, o ile zdanie nie zostało zmienione
export const polish = c => c.tr || (ORIG.get(c.id)?.e === c.e && ZDANIA[packOf(c.id)]?.[c.id.slice(c.id.lastIndexOf('-') + 1)]) || '';
export const canSay = (c, kind = 'w') => !!c[kind] && (hasRec(c, kind) || canTTS);

const mem = new Map();
const store = () => 'caches' in window ? caches.open(CACHE).catch(() => null) : null;
function pack(p) {
  if (mem.has(p)) return mem.get(p);
  const job = (async () => {
    const url = `audio/${p}.bin`, c = await store(), hit = await c?.match(url);
    if (hit) return hit.arrayBuffer();
    const r = await fetch(url);
    if (!r.ok) throw new Error(r.status);
    await c?.put(url, r.clone()).catch(() => {}); // brak miejsca nie blokuje odtwarzania
    return r.arrayBuffer();
  })();
  mem.set(p, job);
  job.catch(() => mem.delete(p));
  if (mem.size > 24) mem.delete(mem.keys().next().value);
  return job;
}
export const preload = cards => Promise.allSettled([...new Set(cards.filter(c => hasRec(c)).map(c => packOf(c.id)))].map(pack));

export async function saved(list) {
  const c = await store(); if (!c) return 0;
  const have = new Set((await c.keys()).map(r => r.url.split('/').pop()));
  return list.filter(p => have.has(p + '.bin')).length;
}
// Pobiera kilka paczek naraz; zwraca liczbę tych, których nie udało się pobrać
export async function download(list, onStep, threads = 6) {
  const c = await store(), todo = [...list]; let bad = 0, n = 0;
  if (!c) return list.length;
  const worker = async () => {
    for (let p; (p = todo.shift());) {
      const url = `audio/${p}.bin`;
      for (let t = 1; ; t++) { // słaby zasięg: trzy próby
        try { if (!await c.match(url)) { const r = await fetch(url); if (!r.ok) throw 0; await c.put(url, r); } break; }
        catch { if (t === 3) { bad++; break; } await new Promise(ok => setTimeout(ok, 800 * t)); }
      }
      onStep?.(++n, list.length);
    }
  };
  await Promise.all(Array.from({ length: threads }, worker));
  return bad;
}
export const packsFor = cards => [...new Set(cards.filter(c => hasRec(c)).map(c => packOf(c.id)))];

/* ---------- Odtwarzanie ---------- */
const audio = new Audio();
audio.preload = 'auto';
let turn = 0, url = '', unlocked = false;
// iPhone pozwala grać tylko elementowi, który raz ruszył po dotknięciu ekranu
function unlock() {
  if (unlocked) return; unlocked = true;
  audio.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';
  audio.play().catch(() => {});
}
for (const e of ['touchend', 'click', 'keydown']) document.addEventListener(e, unlock, { capture: true, once: true });

export function stop() { turn++; audio.pause(); if (canTTS) speechSynthesis.cancel(); }

function tts(text, lang, rate) {
  if (!canTTS) return Promise.reject(new Error('brak lektora'));
  const u = new SpeechSynthesisUtterance(text);
  const vs = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(lang));
  u.voice = vs.find(v => v.default) || vs.find(v => /^(en-(gb|us)|de-de|es-es|fr-fr|it-it|pt-pt)/i.test(v.lang)) || vs[0] || null;
  u.lang = u.voice?.lang || lang;
  u.rate = rate * .92;
  speechSynthesis.speak(u);
  return Promise.resolve();
}
export async function say(c, lang, kind = 'w', rate = 1) {
  stop();
  const me = turn, text = kind === 'e' ? c.e.replace(/\[([^\]]+)\]/, '$1') : c[kind];
  if (!hasRec(c, kind)) return tts(text, lang, rate);
  try {
    const buf = await pack(packOf(c.id));
    if (me !== turn) return;
    const [a, b, d] = INDEKS[packOf(c.id)][c.id.slice(c.id.lastIndexOf('-') + 1)];
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(new Blob([buf.slice(kind === 'w' ? a : b, kind === 'w' ? b : d)], { type: 'audio/mpeg' }));
    audio.src = url; audio.defaultPlaybackRate = audio.playbackRate = rate;
    await audio.play();
  } catch (e) {
    if (me !== turn || e.name === 'AbortError') return;
    return tts(text, lang, rate); // bez sieci i bez pobranej paczki
  }
}
if (canTTS) speechSynthesis.getVoices();
