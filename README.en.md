FULL AI GENERATED PLATFORM at the moment!

Use with extreme caution and at own risk

Now in Polish and English (PL / EN language switch)

[Polski](README.md) | **English**

# WARSTWA — digital image academy

A Polish platform for learning Photoshop and digital painting — from the first launch of the program to conscious work with colour, light and character. The project is fully static: no build step, no dependencies and no server.

## How to run

1. Open `index.html` in a browser — it is a marketing page describing the paths and learning method.
2. Click “Enter the academy” or open `platform.html` — that is the actual learning app (hash SPA).

You can also run any local static server, e.g.:

```powershell
python -m http.server 8000
# http://localhost:8000
```

The project also works from `file://` — the scripts are classic (no ES modules) and images are generated with SVG and CSS. There are no external resources apart from Google Fonts.

## What's inside

- **9 courses, 37 lessons** in two paths:
  - **Photoshop** — Foundations, Masks and selections, Portrait retouching, Photomontage, Colour and grading.
  - **Digital Painting** — Digital painting, Light and form, Character, Masterclass.
- **Learning dashboard** with XP, level, day streak, course progress and recommendations.
- **Course catalogue** with path and level filters plus search.
- **Lessons** with content blocks (tips, warnings, keyboard shortcuts, steps, quotes), exercises and interactive demos.
- **Quizzes** with 4 questions per course, answer explanations and best-score saving.
- **Playground** with four tools: blend modes, levels and histogram, colour harmony, pressure-sensitive brush.
- **Badges and levels** — 9 badges earned automatically for progress.
- **Lesson notes** saved locally.
- **Command palette** (`Ctrl`/`Cmd` + `K` or `/`) for quick jumps to a course or lesson.
- **Responsive mode** with a navigation drawer on narrow screens.

## Project structure

```
photoshop-academy/
├── index.html              # landing (marketing + demo)
├── platform.html           # learning app
├── README.md
├── README.en.md
└── assets/
    ├── css/
    │   └── style.css       # full design system and styles for both pages
    └── js/
        ├── data.js         # paths, badges, levels, content helpers, WD.c()
        ├── courses-ps.js   # courses 1–5 (Photoshop)
        ├── courses-paint.js# courses 6–9 (Digital Painting)
        ├── data/
        │   └── en/
        │       ├── data.en.js           # paths and badges (EN)
        │       ├── courses-ps.en.js     # courses 1–5 (EN)
        │       └── courses-paint.en.js  # courses 6–9 (EN)
        ├── i18n.js         # PL / EN: UI translations, WL(), language switching
        ├── icons.js        # SVG icon library: WI(name)
        ├── tools.js        # interactive canvas tools: WarstwaTools.mount()
        ├── landing.js      # landing page rendering
        └── platform.js     # SPA: router, views, progress, quizzes, notes
```

Script order matters: `data.js` → PL courses → `data/en/*` → `i18n.js` → `icons.js` → `tools.js` / `landing.js` / `platform.js`.

## Language (PL / EN)

- The `PL | EN` switcher is in the landing header and in the platform's top bar.
- The language choice is saved in `localStorage` under **`warstwa-lang`**; you can also force it with the `?lang=en` or `?lang=pl` query parameter.
- EN course content lives in `assets/js/data/en/` and loads with `window.WIZJA_LANG = "en"`; `data.js` routes them to `WARSTWA_DATA.enCourses` / `enPaths` / `enAchievements`, and `i18n.js` swaps the active data sets and translates the static interface.

## Progress and data

Progress is saved in `localStorage` under **`warstwa.v1`**. It stores:

- the list of completed lessons (`completed`),
- best quiz scores (`quizzes`),
- notes (`notes`),
- the last opened lesson (`lastLesson`),
- activity days for the streak (`days`).

XP is computed from completed lessons and quiz scores, so it cannot be “farmed” by clicking repeatedly. Clearing site data in the browser resets progress. Nothing is sent to a server.

## Interactive tools

`WarstwaTools.mount(el, id)` supports four identifiers:

- `blend` — blend modes with a preview and formula,
- `levels` — levels, gamma and histogram with LUT mapping,
- `color` — colour harmonies (complementary, analogous, triad, etc.) with HEX copying,
- `brush` — a brush reacting to speed and pressure, with symmetry and canvas clearing.

On `file://` the browser may deny clipboard access — then instead of copying a notification with the colour code appears.

## How to add content

Courses are registered through `WD.c({...})` in `courses-ps.js` or `courses-paint.js`. Lesson blocks are built with helpers from `data.js`:

```js
p("paragraph"), h("heading"), lead("introduction"),
list(["point", "point"]), steps(["step", "step"]),
tip("..."), warn("..."), note("..."), keys([["Ctrl", "T"]]),
quote("...", "author"), demo("blend", "caption"), exercise("title", "description", ["task"])
```

A new course must have unique lesson `id`s (e.g. `f-01`, `p-01`), four quiz questions with a correct answer and explanation, and a consistent `palette` used in covers.

## Keyboard shortcuts

- `Ctrl`/`Cmd` + `K` or `/` — command palette,
- `Esc` — close the palette and navigation drawer,
- `↑`/`↓` and `Enter` — move through palette results.

## Notes

- This is a demo version — it does not generate PDF certificates and has no user accounts.
- All graphics are created procedurally (SVG/CSS/canvas), so the project needs no image files.
- The interface and content are available in Polish and English; files are saved in UTF-8.
