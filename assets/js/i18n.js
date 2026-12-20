/* ============================================================
   WARSTWA — i18n: PL / EN
   - resolves language from ?lang=en|pl or localStorage("warstwa-lang")
   - swaps WARSTWA_DATA bundles (Polish canonical vs English bundle)
   - translates static DOM strings (exact text nodes + attributes)
   - exposes WL(pl, en) for dynamic UI strings in platform.js / landing.js / tools.js
   ============================================================ */
(function () {
  "use strict";

  var KEY = "warstwa-lang";
  var query = "";
  try { query = new URLSearchParams(location.search).get("lang") || ""; } catch (e) {}
  var saved = "";
  try { saved = localStorage.getItem(KEY) || ""; } catch (e) {}
  var lang = query === "en" || query === "pl" ? query : (saved === "en" ? "en" : "pl");
  var en = lang === "en";

  window.WIZJA_LANG = lang;
  window.WARSTWA_I18N = { lang: lang, en: en };
  window.WL = function (pl, enText) { return en ? enText : pl; };

  /* ---------- swap data bundles ---------- */
  var D = window.WARSTWA_DATA;
  if (D) {
    if (en) {
      if (Array.isArray(D.enCourses)) D.courses = D.enCourses;
      if (Array.isArray(D.enPaths)) D.paths = D.enPaths;
      if (Array.isArray(D.enAchievements)) D.achievements = D.enAchievements;
    }
  }

  document.documentElement.setAttribute("lang", lang);

  var TITLE = {
    landing: { pl: "WARSTWA — akademia Photoshopa i digital paintingu", en: "WARSTWA — Photoshop and digital painting academy" },
    platform: { pl: "Platforma — WARSTWA", en: "Platform — WARSTWA" }
  };
  var DESC = {
    landing: {
      pl: "Naucz się Photoshopa od podstaw do zaawansowanych projektów: retusz, maski, fotomontaż, color grading i digital painting. Praktyczne lekcje po polsku.",
      en: "Learn Photoshop from the basics to advanced projects: retouching, masks, photomontage, color grading and digital painting. Practical lessons in English."
    },
    platform: {
      pl: "Interaktywna platforma nauki Photoshopa i digital paintingu: lekcje, quizy, piaskownica i śledzenie postępów.",
      en: "An interactive Photoshop and digital painting learning platform: lessons, quizzes, a sandbox and progress tracking."
    }
  };

  /* ---------- PL -> EN dictionary (static DOM) ---------- */
  var DICT = {
    /* brand / navigation */
    "akademia obrazu": "image academy",
    "WARSTWA — strona główna": "WARSTWA — home",
    "Ścieżki": "Tracks",
    "Program": "Curriculum",
    "Metoda": "Method",
    "Wejdź do platformy": "Enter the platform",
    "Zacznij naukę": "Start learning",

    /* hero */
    "Akademia obrazu cyfrowego · po polsku": "Digital image academy · in English",
    "Od pierwszego piksela do": "From your first pixel to",
    "portfolio.": "portfolio.",
    "Photoshop od absolutnych podstaw po zaawansowany retusz, fotomontaż i color grading. A jeśli chcesz malować — pełna ścieżka digital paintingu, od wartości po gotowy concept art.":
      "Photoshop from absolute basics to advanced retouching, photomontage and color grading. And if you want to paint — a full digital painting track, from value to a finished concept art piece.",
    "Zacznij za darmo": "Start for free",
    "Zobacz program": "See the curriculum",
    "kursów": "courses",
    "lekcji": "lessons",
    "narzędzia praktyki": "practice tools",
    "po polsku": "in English",
    "Warstwy": "Layers",
    "Światło": "Light",
    "Mgła": "Fog",
    "Góry": "Mountains",
    "Niebo": "Sky",
    "Słońce": "Sun",
    "6 warstw": "6 layers",
    "37 lekcji": "37 lessons",
    "· praktyka od pierwszej minuty": "· practice from the first minute",
    "· Maski · Selektywne korekty · Curves · Dodge & Burn · Fotomontaż · Color grading ·":
      "· Masks · Selective corrections · Curves · Dodge & Burn · Photomontage · Color grading ·",
    "· Value · Światło · Materia · Concept art · Portfolio ·": "· Value · Light · Material · Concept art · Portfolio ·",

    /* tracks / program */
    "Dwie ścieżki": "Two tracks",
    "Jeden warsztat. Dwie": "One workshop. Two",
    "drogi.": "paths.",
    "Możesz iść ścieżką Photoshopa, digital paintingu — albo obiema. Fundamenty są wspólne: myślenie obrazem.":
      "You can follow the Photoshop track, the digital painting track — or both. The fundamentals are shared: thinking in images.",
    "Dziewięć kursów.": "Nine courses.",
    "Zero lania wody.": "Zero fluff.",
    "Każda lekcja kończy się konkretnym ćwiczeniem. Wiedza, którą od razu wykorzystasz w swoim pliku.":
      "Every course ends with a concrete exercise. Knowledge you will use right away in your own file.",

    /* method */
    "Uczysz się": "You learn by",
    "robieniem,": "doing,",
    "nie oglądaniem.": "not watching.",
    "Zamiast godzin teorii dostajesz krótką dawkę wiedzy, interaktywną piaskownicę i zadanie do wykonania. Postęp zapisuje się automatycznie.":
      "Instead of hours of theory you get a short dose of knowledge, an interactive sandbox and a task to complete. Your progress is saved automatically.",
    "Czytasz zwięźle": "Read concisely",
    "Każda lekcja to jedna konkretna umiejętność, skróty i typowe błędy. Bez historii Photoshopa.":
      "Each lesson teaches one concrete skill, shortcuts and common mistakes. No Photoshop history lessons.",
    "Testujesz w piaskownicy": "Test in the sandbox",
    "Tryby mieszania, poziomy, harmonia kolorów i pędzel — narzędzia, które tłumaczą teorię ruchem.":
      "Blend modes, levels, color harmony and a brush — tools that explain theory through motion.",
    "Robisz swój projekt": "Build your own project",
    "Każda lekcja ma ćwiczenie. Każdy kurs — quiz i gotowy efekt, który możesz pokazać.":
      "Every lesson has an exercise. Every course has a quiz and a finished result you can show.",
    "Piaskownica · tryby mieszania": "Sandbox · blend modes",
    "żywa demonstracja": "live demo",

    /* digital painting */
    "Ścieżka 02": "Track 02",
    "Od": "From",
    "wartości": "value",
    "do światła.": "to light.",
    "Nie uczymy kopiowania cudzych pędzli. Uczymy języka malarza: wartości, formy, koloru i światła. Od pierwszego studium martwej natury po scenę fantasy, którą możesz włożyć do portfolio.":
      "We do not teach copying other people's brushes. We teach the painter's language: value, form, color and light. From your first still life study to a fantasy scene you can put in your portfolio.",
    "Wartość i forma": "Value and form",
    "Światło kinowe": "Cinematic light",
    "Materiały": "Materials",
    "Anatomia": "Anatomy",
    "Wejdź w ścieżkę malowania": "Enter the painting track",
    "Paleta": "Palette",

    /* FAQ */
    "Zanim": "Before",
    "zaczniemy.": "we begin.",
    "Najczęstsze pytania osób, które chcą uczyć się świadomie, a nie kolekcjonować tutoriale.":
      "The most common questions from people who want to learn deliberately, not collect tutorials.",
    "Czy kurs jest dla zupełnie początkujących?": "Is the course for complete beginners?",
    "Tak. Ścieżka Photoshopa startuje od interfejsu, dokumentu i pierwszej warstwy. Nie zakładamy żadnej wcześniejszej wiedzy. Jeśli znasz podstawy, możesz zacząć od kursu masek lub retuszu.":
      "Yes. The Photoshop track starts with the interface, a document and the first layer. We assume no prior knowledge. If you know the basics, you can start with the masks or retouching course.",
    "Czy potrzebuję tabletu?": "Do I need a tablet?",
    "Do Photoshopa wystarczy mysz i klawiatura. Do digital paintingu tablet graficzny zmienia bardzo dużo — wystarczy najprostszy model z naciskiem, np. klasy budżetowe. Ćwiczenia teoretyczne wykonasz również bez niego.":
      "A mouse and keyboard are enough for Photoshop. For digital painting a graphics tablet makes a huge difference — the simplest pressure-sensitive model will do, e.g. a budget one. The theory exercises can be done without it too.",
    "Czy muszę mieć Photoshopa?": "Do I need Photoshop?",
    "Do pełnej praktyki — tak, najlepiej w aktualnej wersji (abonament lub wersja próbna). Koncepcje masek, warstw, koloru i światła przenoszą się też na inne programy, ale skróty i nazwy dotyczą Photoshopa.":
      "For full practice — yes, ideally the current version (subscription or trial). The concepts of masks, layers, color and light carry over to other programs, but shortcuts and names refer to Photoshop.",
    "Ile czasu zajmie cała ścieżka?": "How long will the whole track take?",
    "Łącznie to około 20 godzin lekcji i drugie tyle praktyki. W tempie jednej lekcji dziennie — miesiąc do solidnych podstaw, dwa do poziomu zaawansowanego. Tempo zależy od Ciebie; platforma pamięta postęp.":
      "In total it is about 20 hours of lessons and the same again in practice. At one lesson a day — a month to solid basics, two to advanced level. The pace is up to you; the platform remembers your progress.",
    "Czy dostanę certyfikat?": "Will I get a certificate?",
    "Platforma zapisuje ukończone lekcje, wyniki quizów, poziom XP i odznaki. To wersja demonstracyjna — generowanie certyfikatów PDF nie jest częścią tego wydania.":
      "The platform saves completed lessons, quiz results, XP level and badges. This is a demo version — PDF certificate generation is not part of this release.",

    /* CTA */
    "Otwórz nowy plik.": "Open a new file.",
    "I": "And",
    "zacznij.": "begin.",
    "Bez rejestracji, bez karty. Postęp zapisuje się w Twojej przeglądarce, a każdą lekcję możesz wrócić w dowolnym momencie.":
      "No registration, no card. Progress is saved in your browser, and you can return to any lesson at any time.",
    "Przejdź do platformy": "Go to the platform",
    "Najpierw program": "Curriculum first",

    /* footer */
    "Niezbędnik warsztatowy dla osób, które myślą obrazem. Photoshop i digital painting bez zbędnych ozdobników.":
      "An essential workshop companion for people who think in images. Photoshop and digital painting without unnecessary decoration.",
    "Platforma": "Platform",
    "Panel nauki": "Learning panel",
    "Katalog kursów": "Course catalog",
    "Piaskownica": "Sandbox",
    "Odznaki": "Badges",
    "Fundamenty": "Fundamentals",
    "Malowanie": "Painting",
    "Informacje": "Information",
    "Dokumentacja": "Documentation",
    "© 2026 WARSTWA · akademia obrazu cyfrowego": "© 2026 WARSTWA · digital image academy",
    "Wersja demonstracyjna — postęp zapisuje się lokalnie w przeglądarce": "Demo version — progress is saved locally in your browser",

    /* platform shell */
    "Nawigacja platformy": "Platform navigation",
    "Strona główna": "Home",
    "WARSTWA v1.0": "WARSTWA v1.0",
    "Otwórz menu": "Open menu",
    "Szukaj w platformie": "Search the platform",
    "Szukaj…": "Search…",
    "Wyszukiwarka platformy": "Platform search",
    "Szukaj kursu, lekcji, tematu…": "Search courses, lessons, topics…",
    "Szukaj": "Search",
    "Zamknij wyszukiwarkę": "Close search",
    "Platforma wymaga włączonego JavaScriptu. Włącz go w przeglądarce, aby korzystać z lekcji i zapisu postępów.":
      "The platform requires JavaScript. Enable it in your browser to use the lessons and save your progress."
  };

  var ATTR_DICT = {
    "WARSTWA — strona główna": "WARSTWA — home",
    "Paleta kursu digital painting": "Digital painting course palette",
    "Kopiuj #ffb37a": "Copy #ffb37a",
    "Kopiuj #ffd08a": "Copy #ffd08a",
    "Kopiuj #9a7bff": "Copy #9a7bff",
    "Kopiuj #7ee0c3": "Copy #7ee0c3",
    "Kopiuj #f4f2ed": "Copy #f4f2ed",
    "Nawigacja platformy": "Platform navigation",
    "Otwórz menu": "Open menu",
    "Szukaj w platformie": "Search the platform",
    "Wyszukiwarka platformy": "Platform search",
    "Szukaj kursu, lekcji, tematu…": "Search courses, lessons, topics…",
    "Szukaj": "Search",
    "Zamknij wyszukiwarkę": "Close search"
  };

  function normKey(s) {
    return String(s).replace(/\s+/g, " ").trim();
  }

  function translateTextValue(raw) {
    if (!raw) return raw;
    var trimmed = raw.trim();
    if (!trimmed) return raw;
    var key = normKey(trimmed);
    if (!Object.prototype.hasOwnProperty.call(DICT, key)) return raw;
    var trans = DICT[key];
    if (trimmed === raw) return trans;
    var lead = raw.match(/^\s*/)[0];
    var trail = raw.match(/\s*$/)[0];
    return lead + trans + trail;
  }

  function translateDom(root) {
    if (!en || !root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent) continue;
      var tag = parent.nodeName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "NOSCRIPT") continue;
      var next = translateTextValue(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
    }
    var attrs = ["placeholder", "aria-label", "title", "alt"];
    Array.prototype.forEach.call(root.querySelectorAll("[placeholder],[aria-label],[title],[alt]"), function (el) {
      attrs.forEach(function (a) {
        var val = el.getAttribute(a);
        if (!val) return;
        var key = normKey(val);
        if (ATTR_DICT[key]) el.setAttribute(a, ATTR_DICT[key]);
      });
    });
  }

  /* ---------- meta / title ---------- */
  function applyMeta() {
    var isPlatform = !!document.getElementById("view");
    var t = TITLE[isPlatform ? "platform" : "landing"];
    document.title = t[lang];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", DESC[isPlatform ? "platform" : "landing"][lang]);
  }

  /* ---------- lang switch ---------- */
  function syncSwitch() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLang(next) {
    var target = next === "en" ? "en" : "pl";
    try { localStorage.setItem(KEY, target); } catch (e) {}
    try {
      var url = new URL(location.href);
      url.searchParams.set("lang", target);
      location.href = url.toString();
    } catch (e) {
      location.reload();
    }
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-lang-btn]") : null;
    if (!btn) return;
    var next = btn.getAttribute("data-lang-btn");
    if (next && next !== lang) setLang(next);
  });

  /* ---------- run ---------- */
  if (en) {
    translateDom(document.body);
    applyMeta();
  }
  syncSwitch();

  window.WARSTWA_TRANSLATE = translateDom;
  window.WARSTWA_SYNC_LANG = syncSwitch;
})();
