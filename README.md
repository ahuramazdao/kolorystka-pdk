# Katalog Kolorów — Programy dla Klubów

Responsywny katalog online kolorów ramy konstrukcji i wzorów blachy powlekanej dla modułów kontenerowych. Gotowy do publikacji na **GitHub + Vercel**, z funkcją zapisu do PDF i kompletnymi metadanymi Open Graph (podgląd na Facebooku / WhatsApp).

## Struktura projektu

```
katalog-online/
├── index.html          ← strona katalogu
├── vercel.json         ← konfiguracja hostingu (cache, czyste adresy URL)
├── README.md
└── assets/
    ├── style.css       ← style (responsywność + wydruk/PDF)
    ├── app.js          ← generowanie siatek kolorów
    ├── logo.svg, logo-white.svg
    ├── foto-piotr.jpg
    ├── favicon.svg
    ├── og-cover.png    ← miniatura social 1200×630
    └── img/            ← zdjęcia kolorów ramy i wzorów blachy
```

## Publikacja na Vercel (krok po kroku)

1. **Wrzuć na GitHub** — utwórz nowe repozytorium i wgraj zawartość folderu `katalog-online`
   (pliki `index.html`, `vercel.json` oraz folder `assets/` mają znaleźć się w głównym katalogu repozytorium).
2. **Połącz z Vercel** — wejdź na [vercel.com](https://vercel.com) → **Add New… → Project** → wskaż repozytorium.
   - Framework Preset: **Other** (to statyczny HTML — bez kroku budowania).
   - Build Command: *(puste)* · Output Directory: *(puste / `./`)*.
3. **Deploy** — Vercel nada adres, np. `https://katalog-kolorow.vercel.app`.

> Jeśli wgrywasz cały projekt (a katalog jest w podfolderze `katalog-online`), w ustawieniach
> Vercel ustaw **Root Directory → `katalog-online`**.

## ⚠️ WAŻNE — podmień adres dla podglądu na WhatsApp / Facebook

Aby miniatura i opis pojawiały się po wysłaniu linku, znaczniki Open Graph muszą wskazywać
**pełny, docelowy adres** strony. Po pierwszym wdrożeniu na Vercel:

1. Otwórz `index.html`.
2. Zamień **wszystkie** wystąpienia `https://TWOJA-DOMENA.vercel.app` na swój rzeczywisty adres
   (np. `https://katalog-kolorow.vercel.app` lub własną domenę).
3. Zapisz, wykonaj `git push` — Vercel wdroży zmiany automatycznie.

Dotyczy to znaczników: `og:url`, `og:image`, `og:image:secure_url`, `twitter:image`, `canonical`.

### Odświeżenie podglądu
WhatsApp i Facebook zapamiętują miniaturę. Po zmianie domeny wyczyść cache:
- **Facebook:** [Sharing Debugger](https://developers.facebook.com/tools/debug/) → wklej adres → **Scrape Again**.
- **WhatsApp:** dodaj na końcu linku `?v=2` (lub inną wartość), aby wymusić ponowne pobranie miniatury.

## Zapis do PDF

Na stronie kliknij **„Pobierz PDF"** (prawy górny róg lub przycisk w sekcji hero) — otworzy się
okno drukowania. Wybierz **„Zapisz jako PDF"**. Arkusz wydruku jest zoptymalizowany pod format A4.

## Edycja kolorów

Lista kolorów i wzorów znajduje się w `assets/app.js` (tablice `FRAMES`, `GRID_A`, `GRID_B`).
Każdy wpis to `['Nazwa', 'nazwa-pliku-bez-rozszerzenia']`. Pliki zdjęć leżą w `assets/img/`.

---

**Kontakt:** Piotr Bąk · Założyciel | Doradca · 798 690 557 · piotr@programydlaklubow.pl · [programydlaklubow.pl](https://programydlaklubow.pl/)
