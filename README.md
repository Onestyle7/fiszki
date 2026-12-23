# Fiszki

Aplikacja PWA do nauki słówek. Bez serwera, bez konta, dane zostają w telefonie.

- Uruchomienie: `npm start`, potem http://localhost:8080
- Testy: `npm test`
- Talie startowe: `data.js`, kurs B2 → C1: `kurs*.js`, kurs od zera ze słowniczkiem: `kurs-a1.js`, hiszpański od zera: `kurs-es.js`
- Po każdej zmianie plików podnieś numer `CACHE` w `sw.js`, inaczej telefon zostanie przy starej wersji.

Nagrania w `audio/` powstały w modelu Kokoro-82M (Apache 2.0), głosy bf_emma i ef_dora. Po zmianie słowa lub zdania w kursie czyta je lektor telefonu, dopóki nie powstanie nowe nagranie.

Krój pisma: Onest (SIL OFL). Ikony: Lucide (ISC).
