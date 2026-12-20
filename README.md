FULL AI GENERATED PLATFORM at the moment!

Use with extreme caution and at own risk

Now in Polish and English (PL / EN language switch)

**Polski** | [English](README.en.md)

# WARSTWA — akademia obrazu cyfrowego

Polska platforma do nauki Photoshopa i digital paintingu — od pierwszego uruchomienia programu po świadomą pracę z kolorem, światłem i postacią. Projekt jest w pełni statyczny: bez budowania, bez zależności i bez serwera.

## Jak uruchomić

1. Otwórz `index.html` w przeglądarce — to strona marketingowa z opisem ścieżek i metodą nauki.
2. Kliknij „Wejdź do akademii” albo otwórz `platform.html` — to właściwa aplikacja do nauki (SPA na hashu).

Możesz też uruchomić dowolny lokalny serwer statyczny, np.:

```powershell
python -m http.server 8000
# http://localhost:8000
```

Projekt działa również z `file://` — skrypty są klasyczne (bez ES modules), a obrazy są generowane przez SVG i CSS. Nie ma żadnych zewnętrznych zasobów poza Google Fonts.

## Co jest w środku

- **9 kursów, 37 lekcji** w dwóch ścieżkach:
  - **Photoshop** — Fundamenty, Maski i selekcje, Retusz portretu, Fotomontaż, Kolor i grading.
  - **Digital Painting** — Malowanie cyfrowe, Światło i forma, Postać, Masterclass.
- **Panel nauki** z XP, poziomem, serią dni, postępem kursów i rekomendacjami.
- **Katalog kursów** z filtrami ścieżki i poziomu oraz wyszukiwarką.
- **Lekcje** z blokami treści (wskazówki, ostrzeżenia, skróty klawiszowe, kroki, cytaty), ćwiczeniami i interaktywnymi demonstracjami.
- **Quizy** po 4 pytania na kurs, z wyjaśnieniami odpowiedzi i zapisem najlepszego wyniku.
- **Piaskownica** z czterema narzędziami: tryby mieszania, poziomy i histogram, harmonia kolorów, pędzel reagujący na nacisk.
- **Odznaki i poziomy** — 9 odznak odbieranych automatycznie za postęp.
- **Notatki do lekcji** zapisywane lokalnie.
- **Paleta poleceń** (`Ctrl`/`Cmd` + `K` lub `/`) do szybkiego skoku do kursu lub lekcji.
- **Tryb responsywny** z szufladą nawigacji na wąskich ekranach.

## Struktura projektu

```
photoshop-academy/
├── index.html              # strona główna (marketing + demo)
├── platform.html           # aplikacja do nauki
├── README.md
└── assets/
    ├── css/
    │   └── style.css       # cały design system i style obu stron
    └── js/
        ├── data.js         # ścieżki, odznaki, poziomy, helpery treści, WD.c()
        ├── courses-ps.js   # kursy 1–5 (Photoshop)
        ├── courses-paint.js# kursy 6–9 (Digital Painting)
        ├── data/
        │   └── en/
        │       ├── data.en.js           # ścieżki i odznaki (EN)
        │       ├── courses-ps.en.js     # kursy 1–5 (EN)
        │       └── courses-paint.en.js  # kursy 6–9 (EN)
        ├── i18n.js         # PL / EN: translacje interfejsu, WL(), zmiana języka
        ├── icons.js        # biblioteka ikon SVG: WI(name)
        ├── tools.js        # interaktywne narzędzia canvas: WarstwaTools.mount()
        ├── landing.js      # renderowanie strony głównej
        └── platform.js     # SPA: router, widoki, postęp, quizy, notatki
```

Kolejność skryptów ma znaczenie: `data.js` → kursy PL → `data/en/*` → `i18n.js` → `icons.js` → `tools.js` / `landing.js` / `platform.js`.

## Język (PL / EN)

- Przełącznik `PL | EN` znajduje się w nagłówku strony głównej i na górnym pasku platformy.
- Wybór języka zapisuje się w `localStorage` pod kluczem **`warstwa-lang`**; można też wymusić język parametrem `?lang=en` lub `?lang=pl`.
- Treści kursów EN są w `assets/js/data/en/` i ładują się z `window.WIZJA_LANG = "en"`; `data.js` kieruje je do `WARSTWA_DATA.enCourses` / `enPaths` / `enAchievements`, a `i18n.js` podmienia aktywne zestawy danych i tłumaczy statyczny interfejs.

## Postęp i dane

Postęp jest zapisywany w `localStorage` pod kluczem **`warstwa.v1`**. Przechowywane są:

- lista ukończonych lekcji (`completed`),
- najlepsze wyniki quizów (`quizzes`),
- notatki (`notes`),
- ostatnio otwarta lekcja (`lastLesson`),
- dni aktywności dla serii (`days`).

XP jest wyliczany z ukończonych lekcji i wyników quizów, więc nie da się go „nabić” wielokrotnym klikaniem. Wyczyszczenie danych witryny w przeglądarce resetuje postęp. Nic nie jest wysyłane na serwer.

## Interaktywne narzędzia

`WarstwaTools.mount(el, id)` obsługuje cztery identyfikatory:

- `blend` — tryby mieszania z podglądem i formułą,
- `levels` — poziomy, gamma i histogram z mapowaniem LUT,
- `color` — harmonia kolorów (dopełniająca, analogiczna, triada itd.) z kopiowaniem HEX,
- `brush` — pędzel reagujący na prędkość i nacisk, z symetrią i czyszczeniem płótna.

Na `file://` przeglądarka może odmówić dostępu do schowka — wtedy zamiast kopiowania pojawia się powiadomienie z kodem koloru.

## Jak dodać treść

Kursy rejestruje się przez `WD.c({...})` w `courses-ps.js` lub `courses-paint.js`. Bloki lekcji buduje się helperami z `data.js`:

```js
p("akapit"), h("nagłówek"), lead("wprowadzenie"),
list(["punkt", "punkt"]), steps(["krok", "krok"]),
tip("..."), warn("..."), note("..."), keys([["Ctrl", "T"]]),
quote("...", "autor"), demo("blend", "podpis"), exercise("tytuł", "opis", ["zadanie"])
```

Nowy kurs musi mieć unikalne `id` lekcji (np. `f-01`, `p-01`), cztery pytania quizowe z poprawną odpowiedzią i wyjaśnieniem, oraz spójny `palette` używany w okładkach.

## Skróty klawiszowe

- `Ctrl`/`Cmd` + `K` lub `/` — paleta poleceń,
- `Esc` — zamknięcie palety i szuflady nawigacji,
- `↑`/`↓` i `Enter` — poruszanie się po wynikach palety.

## Uwagi

- To wersja demonstracyjna — nie generuje certyfikatów PDF i nie ma kont użytkowników.
- Wszystkie grafiki są tworzone proceduralnie (SVG/CSS/canvas), więc projekt nie wymaga plików obrazów.
- Interfejs i treść są dostępne po polsku i angielsku; pliki zapisane w UTF-8.
