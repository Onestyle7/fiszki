import test from 'node:test';
import assert from 'node:assert/strict';
import * as N from '../nauka.js';
import { starterDecks } from '../data.js';
import { course } from '../kurs.js';
import { ZDANIA } from '../zdania-pl.js';
import { courseEs, glossEs } from '../kurs-es.js';
import { courseA1, gloss } from '../kurs-a1.js';
const T = '2026-12-31';

test('odstępy rosną, błąd je zeruje', () => {
  let s = N.schedule(null, 2, T); assert.equal(s.due, '2027-01-01');
  s = N.schedule(s, 2, s.due); assert.equal(s.iv, 4);
  const iv = s.iv; s = N.schedule(s, 2, s.due); assert.ok(s.iv > iv);
  const f = N.schedule(s, 0, s.due); assert.equal(f.iv, 0); assert.equal(f.lapses, 1); assert.equal(f.due, s.due);
});
test('ćwiczenie przed terminem nie zmienia daty', () => {
  const s = N.schedule(null, 2, T); assert.deepEqual(N.schedule(s, 3, T), s);
  assert.equal(N.schedule(s, 0, T).due, T);
});
test('pierwsza litera i reszta', () => {
  assert.equal(N.check('eliable', 'reliable', 'en', 'r'), 'ok');
  assert.equal(N.check('Reliable ', 'reliable', 'en', 'r'), 'ok');
  assert.equal(N.check('ut off', 'put off', 'en', 'p'), 'ok');
  assert.equal(N.check('elable', 'reliable', 'en', 'r'), 'near');
  assert.equal(N.check('oad', 'reliable', 'en', 'r'), 'no');
  assert.equal(N.check('', 'reliable', 'en', 'r'), 'no');
  assert.equal(N.check('ely', 'to rely', 'en', 'r'), 'ok');
  assert.equal(N.check('to rely', 'to rely', 'en'), 'ok');
  assert.equal(N.check('nino', 'el niño', 'es'), 'near');
});
test('przedimki', () => {
  assert.deepEqual(N.splitArticle('der Hund', 'de'), ['der ', 'Hund']);
  assert.deepEqual(N.splitArticle("l'eau", 'fr'), ["l'", 'eau']);
  assert.deepEqual(N.splitArticle('lettre', 'fr'), ['', 'lettre']);
  assert.deepEqual(N.splitArticle('ticket', 'en'), ['', 'ticket']);
});
test('import', () => {
  const r = N.parseImport('dog - pies\ncat\tkot\tan animal\nwell-known; znany\n\nbzdura');
  assert.equal(r.cards.length, 3); assert.equal(r.bad, 1); assert.equal(r.cards[2].w, 'well-known');
});
test('seria dni', () => {
  assert.equal(N.streak({ '2026-12-30': { n: 1 }, '2026-12-29': { n: 3 } }, T), 2);
  assert.equal(N.streak({ '2026-12-29': { n: 3 } }, T), 0);
});
test('talie startowe są kompletne', () => {
  const { cards } = starterDecks();
  assert.equal(cards.length, 80);
  for (const c of cards) {
    assert.ok(c.w && c.t && c.x && c.e, c.id);
    assert.ok(N.cloze(c, 'en'), 'luka: ' + c.w);
    assert.ok(!new RegExp(`\\b${c.w}\\b`, 'i').test(c.x), 'opis zdradza: ' + c.w);
  }
  assert.equal(new Set(cards.map(c => c.w)).size, 80);
});
test('odmiana', () => {
  assert.equal(N.plural(1, 'słowo', 'słowa', 'słów'), '1 słowo'); assert.equal(N.plural(22, 'słowo', 'słowa', 'słów'), '22 słowa'); assert.equal(N.plural(12, 'słowo', 'słowa', 'słów'), '12 słów');
});

test('kurs: 100 lekcji po 10 haseł, każde z luką, bez dubli', () => {
  const { lessons, cards } = course(), old = starterDecks().cards.map(c => c.w);
  assert.equal(lessons.length, 100); assert.equal(cards.length, 1000);
  lessons.forEach((t, i) => assert.equal(cards.filter(c => c.l === i + 1).length, 10, t));
  assert.equal(cards.find(c => c.w === 'rule out').id, 'c1-1-8'); assert.equal(cards.find(c => c.w === 'give in to').id, 'c1-24-9'); // id z pierwszej wersji
  assert.equal(new Set([...cards.map(c => c.w), ...old]).size, 1080); assert.equal(new Set(cards.map(c => c.t)).size, 1000);
  for (const c of cards) {
    assert.ok(c.w && c.t && c.x && c.e, c.id); assert.match(c.e, /^[^\[\]]*\[[^\[\]]+\][^\[\]]*$/, c.w);
    assert.equal(N.splitArticle(c.w, 'en')[0], '', c.w); assert.equal(N.check(N.cloze(c, 'en')[2], N.cloze(c, 'en')[2], 'en'), 'ok');
    assert.ok(!N.sentence(c).includes('['));
  }
});
test('forma w zdaniu', () => {
  const c = { w: 'come up with', e: 'Who [came up with] it?' };
  assert.deepEqual(N.cloze(c, 'en'), ['Who ', ' it?', 'came up with']); assert.equal(N.sentence(c), 'Who came up with it?');
});
test('kurs od zera: 50 lekcji po 10 słów, tłumaczenia zdań i znaczenie każdego słowa', () => {
  const { lessons, cards } = courseA1();
  assert.equal(lessons.length, 50); assert.equal(cards.length, 500);
  lessons.forEach((t, i) => assert.equal(cards.filter(c => c.l === i + 1).length, 10, t));
  assert.equal(new Set(cards.map(c => c.w.toLowerCase())).size, 500); assert.equal(new Set(cards.map(c => c.t)).size, 500);
  for (const c of cards) {
    assert.ok(c.w && c.t && c.e && c.tr, c.id); assert.match(c.e, /^[^\[\]]*\[[^\[\]]+\][^\[\]]*$/, c.w);
    assert.notEqual(N.check(N.cloze(c, 'en')[2], c.w, 'en'), 'no', c.w);
    assert.equal(gloss(N.sentence(c)).map(x => x[0]).join(''), N.sentence(c));
    for (const [x, m] of gloss(N.sentence(c))) if (/[a-z]/i.test(x)) assert.ok(m, `${c.w}: brak znaczenia „${x}”`);
  }
});
test('zwroty w zdaniu zostają razem, wspólne znaczenia są wykrywane', () => {
  assert.deepEqual(gloss('I get up early.').map(x => x[0]), ['I', ' ', 'get up', ' ', 'early', '.']);
  assert.deepEqual(N.meanings('zły (zdenerwowany)'), ['zły']); assert.deepEqual(N.meanings('zły, błędny'), ['zły', 'błędny']);
});
test('hiszpański: 53 lekcje po 10 słów, każde słowo w zdaniu ma znaczenie', () => {
  const { lessons, cards } = courseEs();
  assert.equal(lessons.length, 53); assert.equal(cards.length, 530);
  lessons.forEach((t, i) => assert.equal(cards.filter(c => c.l === i + 1).length, 10, t));
  assert.equal(new Set(cards.map(c => c.w.toLowerCase())).size, 530); assert.equal(new Set(cards.map(c => c.t)).size, 530);
  for (const c of cards) {
    assert.ok(c.w && c.t && c.tr, c.id); assert.match(c.e, /^[^\[\]]*\[[^\[\]]+\][^\[\]]*$/, c.w);
    assert.equal(N.check(N.cloze(c, 'es')[2], c.w, 'es'), 'ok', c.w);
    assert.equal(glossEs(N.sentence(c)).map(x => x[0]).join(''), N.sentence(c));
    for (const [x, m] of glossEs(N.sentence(c))) if (/\p{L}/u.test(x)) assert.ok(m, `${c.w}: brak znaczenia „${x}”`);
  }
  assert.ok(N.sameLetters('Nino', 'niño')); assert.ok(!N.sameLetters('nina', 'niño'));
});
test('każde zdanie z kursu B2 → C1 i talii startowych ma tłumaczenie', () => {
  const all = [...course().cards, ...starterDecks().cards];
  for (const c of all) { const i = c.id.lastIndexOf('-'); assert.ok(ZDANIA[c.id.slice(0, i)]?.[c.id.slice(i + 1)], c.id); }
  assert.equal(Object.values(ZDANIA).flat().length, all.length);
});
