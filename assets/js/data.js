/* ============================================================
   WARSTWA — dane platformy
   Treść kursów w osobnych plikach (courses-ps.js, courses-paint.js)
   ============================================================ */

window.WARSTWA_DATA = {
  paths: [
    {
      id: "photoshop",
      label: "Ścieżka 01",
      title: "Photoshop",
      accent: "blue",
      description: "Od pierwszego uruchomienia do zaawansowanego retuszu, fotomontażu i color gradingu. Warsztat, który zamienia zamiary w gotowe pliki.",
      courses: ["fundamenty", "maski", "retusz", "fotomontaz", "kolor"]
    },
    {
      id: "painting",
      label: "Ścieżka 02",
      title: "Digital Painting",
      accent: "warm",
      description: "Malowanie od wartości i formy, przez światło i materiały, po spójny concept art. Dla ilustratorów, koncept artystów i każdego, kto myśli obrazem.",
      courses: ["malowanie", "swiatlo", "postac", "masterclass"]
    }
  ],

  courses: [],
  enCourses: [],

  achievements: [
    { id: "first-pixel", title: "Pierwszy piksel", desc: "Ukończ swoją pierwszą lekcję.", icon: "spark" },
    { id: "warm-up", title: "Rozgrzewka", desc: "Ukończ 5 lekcji.", icon: "zap" },
    { id: "half-way", title: "Połowa drogi", desc: "Ukończ 15 lekcji.", icon: "target" },
    { id: "course-clear", title: "Zaliczone", desc: "Ukończ cały dowolny kurs.", icon: "award" },
    { id: "perfect", title: "Bezbłędnie", desc: "Zdobądź 100% w quizie.", icon: "star" },
    { id: "painter", title: "Malarz", desc: "Ukończ 5 lekcji na ścieżce Digital Painting.", icon: "brush" },
    { id: "streak", title: "Rytm", desc: "Ucz się 3 dni z rzędu.", icon: "flame" },
    { id: "collector", title: "Kolekcjoner", desc: "Ukończ dwa kursy.", icon: "layers" },
    { id: "master", title: "Mistrz warsztatu", desc: "Ukończ wszystkie lekcje na platformie.", icon: "trophy" }
  ]
};

(function () {
  const D = window.WARSTWA_DATA;

  const p = (text) => ({ type: "p", text });
  const h = (text) => ({ type: "h", text });
  const lead = (text) => ({ type: "lead", text });
  const list = (...items) => ({ type: "list", items });
  const steps = (...items) => ({ type: "steps", items });
  const tip = (title, text) => ({ type: "tip", title, text });
  const warn = (text) => ({ type: "warn", text });
  const note = (title, text) => ({ type: "note", title, text });
  const keys = (...items) => ({ type: "keys", items });
  const quote = (text, author) => ({ type: "quote", text, author });
  const demo = (id) => ({ type: "demo", id });
  const exercise = (title, text, ...checklist) => ({ type: "exercise", title, text, checklist });
  const l = (id, title, minutes, xp, summary, blocks) => ({ id, title, minutes, xp, summary, blocks });

  const c = (course) => {
    course.lessonOrder = [];
    const targetPaths = (window.WIZJA_LANG === "en" && D.enPaths) || D.paths;
    targetPaths.forEach((path) => { if (path.courses.indexOf(course.id) !== -1) course.path = path.id; });
    course.modules.forEach((m) => m.lessons.forEach((lesson) => course.lessonOrder.push(lesson)));
    if (window.WIZJA_LANG === "en") D.enCourses.push(course);
    else D.courses.push(course);
  };

  const pl = (n, one, few, many) => {
    const abs = Math.abs(n);
    if (abs === 1) return one;
    const mod10 = abs % 10;
    const mod100 = abs % 100;
    if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return few;
    return many;
  };
  const isEN = () => window.WIZJA_LANG === "en";
  const lessonsLabel = (n) => n + " " + (isEN() ? (n === 1 ? "lesson" : "lessons") : pl(n, "lekcja", "lekcje", "lekcji"));
  const coursesLabel = (n) => n + " " + (isEN() ? (n === 1 ? "course" : "courses") : pl(n, "kurs", "kursy", "kursów"));
  const questionsLabel = (n) => n + " " + (isEN() ? (n === 1 ? "question" : "questions") : pl(n, "pytanie", "pytania", "pytań"));

  window.WD = { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c, pl, lessonsLabel, coursesLabel, questionsLabel };
})();
