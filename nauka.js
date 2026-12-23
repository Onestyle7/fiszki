// Logika nauki bez interfejsu: powtórki, sprawdzanie odpowiedzi, import.
export const MASTERED = 21; // dni odstępu, od których słowo jest opanowane

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n, 12));
}

export const isDue = (c, today) => !!c.s && c.s.due <= today;
export const status = c => !c.s ? 'new' : c.s.iv >= MASTERED ? 'known' : 'learning';

// Ocena: 0 nie wiem, 1 trudne, 2 umiem, 3 łatwe. Uproszczony SM-2.
export function schedule(s, grade, today) {
  const c = s ? { ...s } : { due: today, iv: 0, ef: 2.3, reps: 0, lapses: 0 };
  const early = s && s.due > today;
  if (grade === 0) {
    if (c.reps > 0) c.lapses++;
    return { ...c, reps: 0, iv: 0, due: today, ef: Math.max(1.3, c.ef - 0.2) };
  }
  if (early) return c; // ćwiczenie przed terminem nie wydłuża odstępu
  let iv;
  if (c.reps === 0) iv = grade === 3 ? 3 : 1;
  else if (c.reps === 1) iv = [0, 2, 4, 7][grade];
  else iv = Math.max(c.iv + 1, Math.round(c.iv * [0, 1.2, c.ef, c.ef * 1.3][grade]));
  iv = Math.min(iv, 365);
  return { ...c, reps: c.reps + 1, iv, due: addDays(today, iv), ef: Math.min(3, Math.max(1.3, c.ef + [0, -0.15, 0, 0.1][grade])) };
}

// Słowo znane przed kursem i potwierdzone odpowiedzią: wraca dopiero za 3-5 tygodni.
export function markKnown(today) {
  const iv = MASTERED + Math.floor(Math.random() * 15);
  return { due: addDays(today, iv), iv, ef: 2.3, reps: 3, lapses: 0 };
}

export function streak(days, today) {
  let k = days[today]?.n ? today : addDays(today, -1), n = 0;
  while (days[k]?.n) { n++; k = addDays(k, -1); }
  return n;
}

// "to rely", "der Hund", "la casa": przedimek nie jest częścią zagadki
const ART = {
  en: /^(to|the|an?)\s+/i, de: /^(der|die|das|ein|eine|sich)\s+/i, es: /^(el|la|los|las|una?)\s+/i,
  fr: /^(le|la|les|une?|l'|se)\s*(?=\S)(?<=\s|')/i, it: /^(il|lo|la|i|gli|le|una?|l')\s*(?=\S)(?<=\s|')/i,
};
export function splitArticle(word, lang) {
  const m = ART[lang] && word.match(ART[lang]);
  return m && m[0].length < word.length ? [m[0], word.slice(m[0].length)] : ['', word];
}

const norm = s => s.normalize('NFC').toLowerCase().replace(/[’`´]/g, "'").replace(/[.!?¿¡,;]/g, '').replace(/\s+/g, ' ').trim();
export const plain = s => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/ł/g, 'l').replace(/ß/g, 'ss');
export function distance(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const r = [i];
    for (let j = 1; j <= b.length; j++) r[j] = Math.min(r[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = r;
  }
  return p[b.length];
}
// To samo słowo z dokładnością do znaków nad literami (nino = niño)
export const sameLetters = (a, b) => plain(norm(a)) === plain(norm(b));
// Zwraca 'ok' | 'near' | 'no'. prefix = litery podane na ekranie.
export function check(input, word, lang, prefix = '') {
  if (!norm(input)) return 'no';
  const bare = norm(splitArticle(word, lang)[1]), full = norm(word);
  const tries = [norm(input), norm(prefix + input)];
  if (tries.some(t => t === bare || t === full)) return 'ok';
  const near = t => plain(t) === plain(bare) || plain(t) === plain(full) ||
    (bare.length >= 5 && (distance(t, bare) <= 1 || distance(t, full) <= 1));
  // samo dopisanie reszty bez pierwszej litery już obsłużył prefix
  return near(prefix ? tries[1] : tries[0]) || (prefix && near(tries[0])) ? 'near' : 'no';
}

const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function cloze(card, lang) {
  if (!card.e) return null;
  const f = card.e.match(/\[([^\]]+)\]/); // [forma odmieniona] wskazana w zdaniu
  if (f) return [card.e.slice(0, f.index), card.e.slice(f.index + f[0].length), f[1]];
  const bare = splitArticle(card.w, lang)[1];
  const m = card.e.match(new RegExp(`(?<!\\p{L})${reEsc(bare)}(?!\\p{L})`, 'iu'));
  return m ? [card.e.slice(0, m.index), card.e.slice(m.index + m[0].length), m[0]] : null;
}
// "zły (zdenerwowany)", "zły, błędny" -> wspólne "zły": takich słów nie pokazujemy razem w teście
export const meanings = t => t.toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;]/).map(x => x.trim()).filter(Boolean);
export const sentence = c => (c.e || '').replace(/\[([^\]]+)\]/, '$1');

export function parseImport(text) {
  const out = [];
  let bad = 0;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const sep = line.includes('\t') ? '\t' : line.includes(';') ? ';' : line.includes('|') ? '|' : /\s+[-–—=]\s+/;
    const [w, t, x = '', e = ''] = line.split(sep).map(p => p.trim());
    if (w && t) out.push({ w, t, x, e }); else bad++;
  }
  return { cards: out, bad };
}

export function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export function plural(n, one, few, many) {
  const d = n % 10, h = n % 100;
  return `${n} ${n === 1 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many}`;
}

// Znaczenia słów w zdaniach kursu od zera. Zwraca funkcję, która dzieli zdanie na kawałki [tekst, znaczenie | null].
// Stałe zwroty (np. "get up") i rzeczownik z rodzajnikiem zostają razem.
export function glosser(extra, lessons, lang) {
  let dict, max;
  const build = () => {
    dict = new Map();
    for (const [, ...rows] of lessons) for (const r of rows) {
      const [w, t] = r.split('|'), bare = splitArticle(w, lang)[1].toLowerCase();
      dict.set(w.toLowerCase(), t); if (lang !== 'en' && !dict.has(bare)) dict.set(bare, t);
    }
    for (const x of extra.trim().split(/[\n|]/)) { const i = x.indexOf('='); const k = x.slice(0, i).toLowerCase(); if (k) dict.set(k, x.slice(i + 1)); }
    max = Math.max(...[...dict.keys()].map(k => k.split(' ').length));
  };
  return text => {
    if (!dict) build();
    const parts = text.replace(/’/g, "'").match(/[\p{L}']*\p{L}[\p{L}']*|[^\p{L}]+/gu) || [], out = [];
    for (let i = 0; i < parts.length;) {
      if (!/\p{L}/u.test(parts[i])) { out.push([parts[i++], null]); continue; }
      let n = 1;
      for (let k = max; k > 1; k--) {
        const g = parts.slice(i, i + 2 * k - 1);
        if (g.length === 2 * k - 1 && dict.has(g.join('').toLowerCase())) { n = 2 * k - 1; break; }
      }
      const x = parts.slice(i, i + n).join('');
      out.push([x, dict.get(x.toLowerCase()) ?? null]);
      i += n;
    }
    return out;
  };
}
