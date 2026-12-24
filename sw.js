// Zmień numer po każdej zmianie plików, żeby telefon pobrał nową wersję.
const CACHE = 'fiszki-10';
const FILES = ['./', 'style.css', 'app.js', 'nauka.js', 'data.js', 'kurs.js', 'kurs-praca.js', 'kurs-zycie.js', 'kurs-a1.js', 'kurs-es.js', 'zdania-pl.js', 'icons.js', 'glos.js', 'glos-indeks.js', 'manifest.webmanifest',
  'fonts/onest-latin.woff2', 'fonts/onest-latin-ext.woff2', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-180.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fiszki-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
