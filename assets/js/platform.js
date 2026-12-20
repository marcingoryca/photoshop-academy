/* ============================================================
   WARSTWA — logika platformy (SPA, hash routing)
   ============================================================ */
(function () {
  const D = window.WARSTWA_DATA;
  const L = window.WL || ((pl) => pl);
  const lessonsLabel = window.WD.lessonsLabel;
  const coursesLabel = window.WD.coursesLabel;
  const questionsLabel = window.WD.questionsLabel;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const WI = window.WI;
  const KEY = "warstwa.v1";

  /* ---------- indeksy ---------- */
  const lessonById = {};
  const courseById = {};
  const pathById = {};
  const allLessons = [];
  D.courses.forEach((course, ci) => {
    course.index = ci;
    courseById[course.id] = course;
    course.lessonOrder.forEach((lesson) => {
      lesson.courseId = course.id;
      lessonById[lesson.id] = lesson;
      allLessons.push(lesson);
    });
  });
  allLessons.forEach((lesson, i) => { lesson.globalIndex = i; });
  D.paths.forEach((path) => { pathById[path.id] = path; });

  const LEVELS = [
    { min: 0, name: L("Nowicjusz", "Novice") },
    { min: 200, name: L("Adept", "Adept") },
    { min: 500, name: L("Praktyk", "Practitioner") },
    { min: 900, name: L("Rzemieślnik", "Craftsman") },
    { min: 1400, name: L("Artysta", "Artist") },
    { min: 1900, name: L("Mistrz", "Master") }
  ];

  const DEMO_TITLES = {
    blend: L("tryby mieszania", "blend modes"),
    levels: L("poziomy", "levels"),
    color: L("harmonia kolorów", "color harmony"),
    brush: L("pędzel cyfrowy", "digital brush")
  };

  /* ---------- stan ---------- */
  let state = {
    completed: [],
    quizzes: {},
    notes: {},
    lastLesson: null,
    days: []
  };

  function loadState() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { raw = null; }
    if (!raw || typeof raw !== "object") return;
    state.completed = Array.isArray(raw.completed) ? raw.completed.filter((id) => lessonById[id]) : [];
    state.quizzes = raw.quizzes && typeof raw.quizzes === "object" ? raw.quizzes : {};
    state.notes = raw.notes && typeof raw.notes === "object" ? raw.notes : {};
    state.lastLesson = lessonById[raw.lastLesson] ? raw.lastLesson : null;
    state.days = Array.isArray(raw.days) ? raw.days.filter((d) => typeof d === "string") : [];
  }

  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function isDone(id) { return state.completed.indexOf(id) !== -1; }

  function dateKey(d) {
    const y = d.getFullYear();
    const m = ("0" + (d.getMonth() + 1)).slice(-2);
    const day = ("0" + d.getDate()).slice(-2);
    return y + "-" + m + "-" + day;
  }

  function markToday() {
    const key = dateKey(new Date());
    if (state.days.indexOf(key) === -1) {
      state.days.push(key);
      if (state.days.length > 180) state.days = state.days.slice(-180);
    }
  }

  function calcStreak() {
    const set = new Set(state.days);
    const d = new Date();
    if (!set.has(dateKey(d))) {
      d.setDate(d.getDate() - 1);
      if (!set.has(dateKey(d))) return 0;
    }
    let n = 0;
    while (set.has(dateKey(d))) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  function courseStats(course) {
    const total = course.lessonOrder.length;
    let done = 0;
    course.lessonOrder.forEach((lesson) => { if (isDone(lesson.id)) done++; });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function pathStats(path) {
    let done = 0, total = 0;
    path.courses.forEach((id) => {
      const course = courseById[id];
      if (!course) return;
      const s = courseStats(course);
      done += s.done;
      total += s.total;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function computeXP() {
    let xp = 0;
    allLessons.forEach((lesson) => { if (isDone(lesson.id)) xp += lesson.xp; });
    D.courses.forEach((course) => {
      const q = state.quizzes[course.id];
      if (q) xp += (q.correct || 0) * 15;
    });
    return xp;
  }

  function levelInfo(xp) {
    let i = 0;
    for (let k = 0; k < LEVELS.length; k++) {
      if (xp >= LEVELS[k].min) i = k;
    }
    const cur = LEVELS[i];
    const next = LEVELS[i + 1];
    const span = next ? next.min - cur.min : 1;
    return {
      index: i,
      name: cur.name,
      min: cur.min,
      next: next ? next.min : null,
      progress: next ? Math.max(0, Math.min(1, (xp - cur.min) / span)) : 1,
      toNext: next ? Math.max(0, next.min - xp) : 0
    };
  }

  function completedCourses() {
    return D.courses.filter((c) => courseStats(c).done === c.lessonOrder.length).length;
  }

  function quizPerfect() {
    return D.courses.some((c) => {
      const q = state.quizzes[c.id];
      return q && q.total > 0 && q.correct === q.total;
    });
  }

  function paintingDone() {
    let n = 0;
    pathById.painting.courses.forEach((id) => {
      const c = courseById[id];
      if (!c) return;
      c.lessonOrder.forEach((l) => { if (isDone(l.id)) n++; });
    });
    return n;
  }

  const ACHIEVEMENT_TESTS = {
    "first-pixel": () => state.completed.length >= 1,
    "warm-up": () => state.completed.length >= 5,
    "half-way": () => state.completed.length >= 15,
    "course-clear": () => completedCourses() >= 1,
    "perfect": quizPerfect,
    "painter": () => paintingDone() >= 5,
    "streak": () => calcStreak() >= 3,
    "collector": () => completedCourses() >= 2,
    "master": () => state.completed.length >= allLessons.length
  };

  function isUnlocked(a) {
    const fn = ACHIEVEMENT_TESTS[a.id];
    return fn ? !!fn() : false;
  }

  function unlockedSet() {
    const set = new Set();
    D.achievements.forEach((a) => { if (isUnlocked(a)) set.add(a.id); });
    return set;
  }

  loadState();

  /* ---------- chrome ---------- */
  const appEl = document.getElementById("app");
  const viewEl = document.getElementById("view");
  const crumbsEl = document.getElementById("crumbs");

  function setCrumbs(items) {
    crumbsEl.innerHTML = items.map((it, i) => {
      const sep = i ? '<span class="sep">/</span>' : "";
      const inner = it.href
        ? '<a href="' + it.href + '">' + it.label + "</a>"
        : "<span>" + it.label + "</span>";
      return sep + inner;
    }).join("");
  }

  function updateChrome() {
    const xp = computeXP();
    const lvl = levelInfo(xp);
    const xpPill = document.getElementById("xpPill");
    if (xpPill) {
      xpPill.innerHTML = '<span class="spark">' + WI("spark") + "</span><strong>" + xp + "</strong> XP";
    }
    const prof = document.getElementById("sideProfile");
    if (prof) {
      prof.innerHTML =
        '<span class="avatar">W</span>' +
        '<span class="who"><strong>' + L("Artysta", "Artist") + '</strong><span>' + lvl.name + " · " + xp + ' XP</span></span>' +
        '<span class="lvl">LVL ' + (lvl.index + 1) + "</span>";
    }
  }

  function setActiveNav(section) {
    $$(".side-link").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.section === section);
    });
  }

  /* ---------- toast ---------- */
  function toast(html) {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = '<span class="toast-icon">' + WI("check") + "</span><span>" + html + "</span>";
    stack.appendChild(t);
    setTimeout(() => {
      t.classList.add("is-out");
      setTimeout(() => t.remove(), 260);
    }, 2600);
  }

  function celebrate(beforeAch, beforeLevel) {
    const afterAch = unlockedSet();
    const afterLevel = levelInfo(computeXP());
    const fresh = D.achievements.filter((a) => afterAch.has(a.id) && !beforeAch.has(a.id));
    fresh.forEach((a, i) => {
      setTimeout(() => toast(L("Odznaka: ", "Badge: ") + "<strong>" + a.title + "</strong>"), 350 + i * 250);
    });
    if (afterLevel.index > beforeLevel) {
      setTimeout(() => toast(L("Nowy poziom: ", "New level: ") + "<strong>" + afterLevel.name + "</strong>"), 200);
    }
  }

  /* ---------- helpers ---------- */
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const pad2 = (n) => ("0" + n).slice(-2);
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function courseNumber(course) { return pad2(course.index + 1); }

  function courseCard(course, withProgress) {
    const stats = courseStats(course);
    const num = courseNumber(course);
    const tag = course.path === "painting" ? "DP" : "PS";
    return (
      '<a class="course-card" href="#/course/' + course.id + '">' +
        '<div class="course-art motif-' + course.motif + '" style="--a:' + course.palette[0] + ';--b:' + course.palette[1] + '">' +
          '<span class="art-shape art-shape--one"></span>' +
          '<span class="art-shape art-shape--two"></span>' +
          '<span class="art-stroke"></span>' +
          '<span class="art-chip chip chip--level">' + course.level + "</span>" +
          '<span class="art-tag">' + tag + " · " + num + "</span>" +
          '<span class="art-index">' + num + "</span>" +
        "</div>" +
        '<div class="course-body">' +
          "<h3>" + course.title + "</h3>" +
          "<p>" + course.subtitle + "</p>" +
          '<div class="course-meta">' +
            "<span>" + WI("book") + lessonsLabel(course.lessonOrder.length) + "</span>" +
            "<span>" + WI("clock") + course.hours + " h</span>" +
            '<span class="course-go">' + L("Otwórz", "Open") + ' ' + WI("arrowRight") + "</span>" +
          "</div>" +
        "</div>" +
        (withProgress
          ? '<div class="card-progress"><div class="cp-top"><span>' + L("Postęp", "Progress") + "</span><span>" + stats.done + "/" + stats.total + " · " + stats.pct + '%</span></div><div class="progress"><span style="width:' + stats.pct + '%"></span></div></div>'
          : "") +
      "</a>"
    );
  }

  function courseSection(course) { return course.path === "painting" ? "painting" : "photoshop"; }

  /* ============================================================
     DASHBOARD
     ============================================================ */
  function renderDashboard() {
    setCrumbs([{ label: L("Panel nauki", "Learning panel") }]);
    const xp = computeXP();
    const lvl = levelInfo(xp);
    const streak = calcStreak();
    const doneCount = state.completed.filter((id) => lessonById[id]).length;
    const cc = completedCourses();

    let target = state.lastLesson ? lessonById[state.lastLesson] : null;
    if (!target || isDone(target.id)) {
      target = allLessons.filter((l) => !isDone(l.id))[0] || target || allLessons[0];
    }
    const targetCourse = courseById[target.courseId];
    const targetStats = courseStats(targetCourse);
    const isTargetDone = isDone(target.id);

    const hour = new Date().getHours();
    const greeting = hour < 12 ? L("Dzień dobry", "Good morning") : hour < 18 ? L("Dobry dzień", "Good afternoon") : L("Dobry wieczór", "Good evening");

    const nextInCourses = [];
    D.courses.forEach((c) => {
      const lesson = c.lessonOrder.filter((l) => !isDone(l.id))[0];
      if (lesson) nextInCourses.push(lesson);
    });
    const recommended = nextInCourses.slice(0, 3);

    const nextPathCourse = function (path) {
      const ids = path.courses;
      for (let i = 0; i < ids.length; i++) {
        const c = courseById[ids[i]];
        if (c && courseStats(c).done < c.lessonOrder.length) return c;
      }
      return courseById[ids[0]];
    };

    const ringC = 2 * Math.PI * 26;
    const ringOffset = ringC * (1 - lvl.progress);

    const unlocked = D.achievements.filter((a) => isUnlocked(a));

    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div>' +
          '<div class="eyebrow" style="margin-bottom:14px">' + L("Twoja pracownia", "Your workshop") + '</div>' +
          "<h1>" + greeting + ', <em>' + L("Artysto.", "artist.") + '</em></h1>' +
          '<p>' + (doneCount === 0
            ? L("Zaczynasz od zera — dokładnie tak, jak trzeba. Pierwsza lekcja czeka poniżej.", "You start from zero — exactly as it should be. Your first lesson is waiting below.")
            : L("Masz ", "You have ") + doneCount + L(" z ", " of ") + allLessons.length + L(" lekcji za sobą. Warsztat nabiera kształtu.", " lessons behind you. Your workshop is taking shape.")) + "</p>" +
        "</div>" +
        '<div class="head-actions">' +
          '<a class="btn btn--ghost" href="#/courses">' + L("Katalog kursów", "Course catalog") + '</a>' +
          '<a class="btn btn--primary" href="#/practice">' + L("Do piaskownicy", "To the sandbox") + ' ' + WI("arrowRight") + "</a>" +
        "</div>" +
      "</div>" +

      '<div class="dash-grid">' +
        '<div class="dash-col">' +
          '<div class="continue-card" style="--a:' + targetCourse.palette[0] + ";--b:" + targetCourse.palette[1] + '">' +
            '<div class="cc-art"></div>' +
            '<div class="cc-num">' + courseNumber(targetCourse) + "</div>" +
            '<div class="cc-top"><span class="chip">' + (isTargetDone ? L("Powtórka", "Review") : L("Kontynuuj naukę", "Continue learning")) + "</span><span class=\"chip\">" + targetCourse.level + "</span></div>" +
            "<h2>" + target.title + "</h2>" +
            "<p>" + target.summary + "</p>" +
            '<div class="continue-foot">' +
              '<div class="mini-progress">' +
                '<div class="lbl"><span>' + targetCourse.title + "</span><span>" + targetStats.pct + "%</span></div>" +
                '<div class="progress"><span style="width:' + targetStats.pct + '%"></span></div>' +
              "</div>" +
              '<a class="btn btn--primary btn--sm" href="#/lesson/' + target.id + '">' + (isTargetDone ? L("Powtórz lekcję", "Review lesson") : L("Otwórz lekcję", "Open lesson")) + " " + WI("play") + "</a>" +
            "</div>" +
          "</div>" +

          '<div class="stat-row">' +
            '<div class="stat-card"><div class="stat-top">' + WI("spark") + "<span>XP</span></div><strong>" + xp + "</strong><small>" + lvl.name + "</small></div>" +
            '<div class="stat-card"><div class="stat-top">' + WI("flame") + "<span>" + L("Seria", "Streak") + "</span></div><strong>" + streak + "</strong><small>" + (streak === 1 ? L("dzień z rzędu", "day in a row") : L("dni z rzędu", "days in a row")) + "</small></div>" +
            '<div class="stat-card"><div class="stat-top">' + WI("book") + "<span>" + L("Lekcje", "Lessons") + "</span></div><strong>" + doneCount + "/" + allLessons.length + "</strong><small>" + L("ukończone", "completed") + "</small></div>" +
            '<div class="stat-card"><div class="stat-top">' + WI("award") + "<span>" + L("Kursy", "Courses") + "</span></div><strong>" + cc + "/" + D.courses.length + "</strong><small>" + L("zaliczone", "passed") + "</small></div>" +
          "</div>" +

          '<div class="panel">' +
            '<div class="panel-head"><h3>' + L("Polecane dalej", "Recommended next") + '</h3><a class="panel-link" href="#/courses">' + L("Cały katalog", "Full catalog") + ' ' + WI("arrowRight") + "</a></div>" +
            '<div class="panel-body"><div class="recommended-list">' +
              (recommended.length
                ? recommended.map((lesson) => {
                    const course = courseById[lesson.courseId];
                    return (
                      '<a class="rec-item" href="#/lesson/' + lesson.id + '">' +
                        '<span class="rec-thumb" style="--a:' + course.palette[0] + ";--b:" + course.palette[1] + '"></span>' +
                        '<span class="rec-info"><strong>' + lesson.title + "</strong><span>" + course.title + "</span></span>" +
                        '<span class="rec-time">' + lesson.minutes + " min · +" + lesson.xp + " XP</span>" +
                      "</a>"
                    );
                  }).join("")
                : '<div class="tool-help" style="padding:12px 0">' + L("Wszystkie lekcje ukończone. Czas na powtórki, własne projekty i quizy — wróć do dowolnego kursu.", "All lessons completed. Time for review, your own projects and quizzes — go back to any course.") + "</div>") +
            "</div></div>" +
          "</div>" +
        "</div>" +

        '<div class="dash-col">' +
          '<div class="level-card">' +
            '<div class="level-top">' +
              '<div class="level-ring">' +
                '<svg viewBox="0 0 60 60"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b7cfa"/><stop offset="1" stop-color="#7ee0c3"/></linearGradient></defs>' +
                  '<circle class="ring-bg" cx="30" cy="30" r="26"></circle>' +
                  '<circle class="ring-fill" cx="30" cy="30" r="26" stroke-dasharray="' + ringC.toFixed(1) + '" stroke-dashoffset="' + ringOffset.toFixed(1) + '"></circle>' +
                "</svg>" +
                '<span class="ring-label">' + (lvl.index + 1) + "</span>" +
              "</div>" +
              '<div class="level-info"><strong>' + lvl.name + "</strong><span>" + L("Poziom ", "Level ") + (lvl.index + 1) + L(" z ", " of ") + LEVELS.length + " · " + xp + " XP</span></div>" +
            "</div>" +
            '<div class="level-bar progress"><span style="width:' + (lvl.progress * 100).toFixed(1) + '%"></span></div>' +
            '<div class="level-foot"><span>' + (lvl.next ? L("Do awansu", "To next level") : L("Maksymalny poziom", "Maximum level")) + "</span><span>" + (lvl.next ? lvl.toNext + " XP" : "—") + "</span></div>" +
          "</div>" +

          '<div class="panel">' +
            '<div class="panel-head"><h3>' + L("Twoje ścieżki", "Your tracks") + '</h3><a class="panel-link" href="#/courses">' + L("Program", "Curriculum") + "</a></div>" +
            '<div class="panel-body"><div class="path-progress">' +
              D.paths.map((path) => {
                const ps = pathStats(path);
                const nextCourse = nextPathCourse(path);
                return (
                  '<div class="path-progress-item">' +
                    '<div class="pp-top"><span class="pp-title"><span class="pip ' + (path.id === "painting" ? "pip--warm" : "") + '"></span>' + path.title + '</span><span class="pp-pct">' + ps.pct + "%</span></div>" +
                    '<div class="progress"><span style="width:' + ps.pct + '%"></span></div>' +
                    '<div class="pp-sub"><span>' + ps.done + "/" + ps.total + " " + L("lekcji", "lessons") + "</span>" +
                    '<a href="#/course/' + nextCourse.id + '">' + nextCourse.title + " " + WI("arrowRight") + "</a></div>" +
                  "</div>"
                );
              }).join("") +
            "</div></div>" +
          "</div>" +

          '<div class="panel">' +
            '<div class="panel-head"><h3>' + L("Odznaki", "Badges") + '</h3><a class="panel-link" href="#/badges">' + unlocked.length + "/" + D.achievements.length + "</a></div>" +
            '<div class="panel-body"><div class="badge-row">' +
              D.achievements.slice(0, 6).map((a) => (
                '<span class="badge-mini ' + (isUnlocked(a) ? "is-unlocked" : "") + '" title="' + esc(a.title) + '">' + WI(a.icon) + "</span>"
              )).join("") +
            "</div></div>" +
          "</div>" +
        "</div>" +
      "</div>";
  }

  /* ============================================================
     KATALOG
     ============================================================ */
  const catalogState = { path: "all", level: "all", q: "" };

  function filteredCourses() {
    const q = norm(catalogState.q.trim());
    return D.courses.filter((c) => {
      if (catalogState.path !== "all" && c.path !== catalogState.path) return false;
      if (catalogState.level !== "all" && c.level !== catalogState.level) return false;
      if (q) {
        const hay = norm(c.title + " " + c.subtitle + " " + c.description + " " + c.level);
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  let catalogMounted = false;

  function paintCatalogBody() {
    const body = document.getElementById("catalogBody");
    if (!body) return;
    const list = filteredCourses();
    const count = document.getElementById("catCount");
    if (count) count.textContent = list.length + " / " + D.courses.length + " " + L("kursów", "courses");

    if (!list.length) {
      body.innerHTML =
        '<div class="empty-state">' + WI("search") +
          "<h3>" + L("Nic nie znaleziono", "Nothing found") + "</h3><p>" + L("Spróbuj innego hasła lub zmień filtr poziomu.", "Try another phrase or change the level filter.") + "</p>" +
          '<button class="btn btn--ghost btn--sm" data-action="clear-filters">' + L("Wyczyść filtry", "Clear filters") + "</button>" +
        "</div>";
      return;
    }

    const paths = catalogState.path === "all" ? D.paths : D.paths.filter((p) => p.id === catalogState.path);
    body.innerHTML = paths.map((path) => {
      const courses = list.filter((c) => c.path === path.id);
      if (!courses.length) return "";
      return (
        '<div class="catalog-section">' +
          '<div class="catalog-section-head"><span class="pip ' + (path.id === "painting" ? "pip--warm" : "") + '"></span><h2>' + path.title + '</h2><span class="line"></span><span class="n">' + coursesLabel(courses.length) + "</span></div>" +
          '<div class="course-grid">' + courses.map((c) => courseCard(c, true)).join("") + "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderCatalog() {
    setCrumbs([{ label: L("Katalog kursów", "Course catalog") }]);
    const levels = [L("Podstawy", "Basics"), L("Średni", "Intermediate"), L("Zaawansowany", "Advanced"), L("Ekspert", "Expert")];
    viewEl.innerHTML =
      '<div class="page-head">' +
        "<div><div class=\"eyebrow\" style=\"margin-bottom:14px\">" + L("Program", "Curriculum") + "</div>" +
        "<h1>" + L("Katalog ", "Course ") + "<em>" + L("kursów.", "catalog.") + "</em></h1>" +
        "<p>" + L("Dziewięć kursów w dwóch ścieżkach. Możesz zacząć od fundamentów albo wejść od razu w temat, który jest Ci potrzebny.", "Nine courses across two tracks. You can start with the fundamentals or jump straight into the topic you need.") + "</p></div>" +
      "</div>" +
      '<div class="catalog-toolbar">' +
        '<div class="filter-group" data-filter="path">' +
          '<button class="filter-btn ' + (catalogState.path === "all" ? "is-active" : "") + '" data-path="all">' + L("Wszystkie", "All") + "</button>" +
          D.paths.map((p) => '<button class="filter-btn ' + (catalogState.path === p.id ? "is-active" : "") + '" data-path="' + p.id + '">' + p.title + "</button>").join("") +
        "</div>" +
        '<div class="filter-group">' +
          '<button class="filter-btn ' + (catalogState.level === "all" ? "is-active" : "") + '" data-level="all">' + L("Każdy poziom", "Any level") + "</button>" +
          levels.map((lv) => '<button class="filter-btn ' + (catalogState.level === lv ? "is-active" : "") + '" data-level="' + lv + '">' + lv + "</button>").join("") +
        "</div>" +
        '<input class="catalog-search" type="search" placeholder="' + L("Szukaj kursu…", "Search courses…") + '" value="' + esc(catalogState.q) + '" aria-label="' + L("Szukaj kursu", "Search courses") + '">' +
        '<span class="result-count" id="catCount"></span>' +
      "</div>" +
      '<div id="catalogBody"></div>';

    paintCatalogBody();

    $$("[data-path]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogState.path = btn.dataset.path;
        $$("[data-path]").forEach((b) => b.classList.toggle("is-active", b === btn));
        paintCatalogBody();
      });
    });
    $$("[data-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogState.level = btn.dataset.level;
        $$("[data-level]").forEach((b) => b.classList.toggle("is-active", b === btn));
        paintCatalogBody();
      });
    });
    const search = $(".catalog-search");
    if (search) {
      search.addEventListener("input", () => {
        catalogState.q = search.value;
        paintCatalogBody();
      });
    }
  }

  function renderPath(param) {
    const path = pathById[param];
    if (!path) return renderNotFound();
    const ps = pathStats(path);
    const courses = path.courses.map((id) => courseById[id]).filter(Boolean);
    setCrumbs([{ label: L("Katalog", "Catalog"), href: "#/courses" }, { label: path.title }]);
    const nextCourse = courses.filter((c) => courseStats(c).done < c.lessonOrder.length)[0] || courses[0];
    const nextLesson = nextCourse.lessonOrder.filter((l) => !isDone(l.id))[0] || nextCourse.lessonOrder[0];

    viewEl.innerHTML =
      '<div class="course-hero" style="--a:' + (path.id === "painting" ? "#ffb37a" : "#5b7cfa") + ";--b:" + (path.id === "painting" ? "#9a7bff" : "#7ee0c3") + '">' +
        '<div class="ch-eyebrow"><span class="chip">' + path.label + '</span><span class="chip chip--level">' + coursesLabel(courses.length) + "</span></div>" +
        "<h1>" + path.title + ' <em style="font-style:italic;color:var(--warm)">' + L("— ścieżka", "— track") + "</em></h1>" +
        "<p>" + path.description + "</p>" +
        '<div class="ch-meta"><span>' + WI("book") + lessonsLabel(ps.total) + '</span><span>' + WI("clock") + L(" ok. ", " approx. ") + Math.round(courses.reduce((s, c) => s + c.hours, 0)) + ' h</span><span>' + WI("target") + ps.pct + L("% ukończone", "% completed") + "</span></div>" +
        '<div class="ch-actions"><a class="btn btn--primary" href="#/lesson/' + nextLesson.id + '">' + (ps.done ? L("Kontynuuj ścieżkę", "Continue track") : L("Zacznij ścieżkę", "Start track")) + " " + WI("arrowRight") + '</a><a class="btn btn--ghost" href="#/courses">' + L("Wszystkie kursy", "All courses") + "</a></div>" +
      "</div>" +
      '<div class="outcomes-grid">' +
        '<div class="outcome">' + WI("check") + "<span>" + ps.done + L(" z ", " of ") + ps.total + L(" lekcji ukończonych", " lessons completed") + "</span></div>" +
        '<div class="outcome">' + WI("check") + "<span>" + L("Następny krok: ", "Next step: ") + nextCourse.title + "</span></div>" +
      "</div>" +
      '<div class="catalog-section-head" style="margin-top:30px"><span class="pip ' + (path.id === "painting" ? "pip--warm" : "") + '"></span><h2>' + L("Kursy w ścieżce", "Courses in this track") + '</h2><span class="line"></span></div>' +
      '<div class="course-grid">' + courses.map((c) => courseCard(c, true)).join("") + "</div>";
  }

  /* ============================================================
     KURS
     ============================================================ */
  function renderCourse(param) {
    const course = courseById[param];
    if (!course) return renderNotFound();
    const stats = courseStats(course);
    const best = state.quizzes[course.id];
    const path = pathById[course.path];
    const nextLesson = course.lessonOrder.filter((l) => !isDone(l.id))[0] || course.lessonOrder[0];
    setCrumbs([{ label: L("Katalog", "Catalog"), href: "#/courses" }, { label: course.title }]);
    document.title = course.title + " — WARSTWA";

    viewEl.innerHTML =
      '<div class="course-hero" style="--a:' + course.palette[0] + ";--b:" + course.palette[1] + '">' +
        '<div class="course-status"><div class="cs-num"><strong>' + stats.pct + '%</strong>' + stats.done + " / " + stats.total + " " + L("lekcji", "lessons") + '</div><div class="progress" style="width:120px"><span style="width:' + stats.pct + '%"></span></div></div>' +
        '<div class="ch-eyebrow"><span class="chip">' + path.title + '</span><span class="chip chip--level">' + course.level + '</span><span class="chip">' + lessonsLabel(course.lessonOrder.length) + "</span></div>" +
        "<h1>" + course.title + "</h1>" +
        "<p>" + course.description + "</p>" +
        '<div class="ch-meta"><span>' + WI("clock") + " " + course.hours + " h</span><span>" + WI("book") + " " + lessonsLabel(course.lessonOrder.length) + '</span><span>' + WI("spark") + " " + course.lessonOrder.reduce((s, l) => s + l.xp, 0) + ' XP</span></div>' +
        '<div class="ch-actions"><a class="btn btn--primary" href="#/lesson/' + nextLesson.id + '">' + (stats.done === 0 ? L("Zacznij kurs", "Start course") : stats.done === stats.total ? L("Powtórz kurs", "Review course") : L("Kontynuuj kurs", "Continue course")) + " " + WI("arrowRight") + '</a><a class="btn btn--ghost" href="#/quiz/' + course.id + '">' + (best ? L("Popraw quiz", "Retake quiz") : L("Rozwiąż quiz", "Take quiz")) + "</a></div>" +
      "</div>" +

      '<div class="outcomes-grid">' +
        course.outcomes.map((o) => '<div class="outcome">' + WI("check") + "<span>" + o + "</span></div>").join("") +
      "</div>" +

      '<div class="module-list">' +
        course.modules.map((mod, mi) => (
          '<div class="module">' +
            '<div class="module-head"><span class="mod-num">' + pad2(mi + 1) + '</span><h3>' + mod.title + '</h3><span class="mod-meta">' + lessonsLabel(mod.lessons.length) + "</span></div>" +
            mod.lessons.map((lesson, li) => {
              const done = isDone(lesson.id);
              const current = state.lastLesson === lesson.id;
              return (
                '<div class="lesson-row ' + (done ? "is-done " : "") + (current ? "is-current" : "") + '">' +
                  '<button class="lesson-check ' + (done ? "is-done" : "") + '" data-action="toggle-lesson" data-lesson="' + lesson.id + '" aria-label="' + (done ? L("Oznacz jako nieukończoną", "Mark as not completed") : L("Oznacz jako ukończoną", "Mark as completed")) + '">' + WI("check") + "</button>" +
                  '<span class="lr-num">' + pad2(li + 1) + "</span>" +
                  '<a class="lr-title" href="#/lesson/' + lesson.id + '"><strong>' + lesson.title + "</strong><span>" + lesson.summary + "</span></a>" +
                  '<span class="lr-time">' + lesson.minutes + " min</span>" +
                  '<a class="lr-play" href="#/lesson/' + lesson.id + '" aria-label="' + L("Otwórz lekcję", "Open lesson") + '">' + WI("play") + "</a>" +
                "</div>"
              );
            }).join("") +
          "</div>"
        )).join("") +
      "</div>" +

      '<div class="quiz-banner">' +
        '<div class="qb-icon">' + WI("target") + "</div>" +
        '<div class="qb-info"><strong>' + course.quiz.title + "</strong><span>" + questionsLabel(course.quiz.questions.length) + " · " + L("sprawdź, co zostało w głowie", "check what stuck with you") + (best ? ' · <span class="qb-score">' + L("najlepszy wynik ", "best score ") + best.correct + "/" + best.total + "</span>" : "") + "</span></div>" +
        '<a class="btn btn--ghost btn--sm" href="#/quiz/' + course.id + '">' + (best ? L("Popraw wynik", "Improve score") : L("Zacznij quiz", "Start quiz")) + " " + WI("arrowRight") + "</a>" +
      "</div>";
  }

  /* ============================================================
     LEKCJA
     ============================================================ */
  function renderKeys(combo) {
    return String(combo).split(/\s*\+\s*/).map((part, i) => (
      (i ? '<span class="key-plus">+</span>' : "") + '<span class="kbd kbd--sm">' + esc(part) + "</span>"
    )).join("");
  }

  function callout(kind, icon, title, text) {
    return (
      '<div class="callout callout--' + kind + '"><div class="co-icon">' + WI(icon) + "</div><div>" +
        (title ? '<strong class="co-title">' + title + "</strong>" : "") +
        "<div>" + text + "</div>" +
      "</div></div>"
    );
  }

  function renderBlock(b) {
    switch (b.type) {
      case "lead": return '<p class="lead">' + b.text + "</p>";
      case "h": return "<h2>" + b.text + "</h2>";
      case "p": return "<p>" + b.text + "</p>";
      case "list":
        return '<ul class="clean-list">' + b.items.map((i) => "<li>" + i + "</li>").join("") + "</ul>";
      case "steps":
        return '<ol class="step-list">' + b.items.map((i) => "<li>" + i + "</li>").join("") + "</ol>";
      case "tip": return callout("tip", "bulb", b.title || "Pro tip", b.text);
      case "warn": return callout("warn", "alert", L("Częsty błąd", "Common mistake"), b.text);
      case "note": return callout("note", "info", b.title || L("Warto wiedzieć", "Good to know"), b.text);
      case "keys":
        return '<div class="shortcut-table">' + b.items.map((item) => (
          '<div class="shortcut-row"><span>' + item[1] + '</span><div class="keys">' + renderKeys(item[0]) + "</div></div>"
        )).join("") + "</div>";
      case "quote":
        return "<blockquote>" + b.text + (b.author ? "<cite>" + b.author + "</cite>" : "") + "</blockquote>";
      case "demo":
        return '<div class="lesson-demo"><div class="ld-head"><span class="dot"></span> ' + L("Piaskownica · ", "Sandbox · ") + (DEMO_TITLES[b.id] || L("narzędzie", "tool")) + '</div><div data-tool="' + b.id + '"></div></div>';
      case "exercise":
        return (
          '<div class="exercise-box">' +
            '<div class="ex-top"><span class="ex-badge">' + L("Ćwiczenie", "Exercise") + '</span><span class="ex-badge" style="color:var(--warm);border-color:rgba(255,179,122,.3)">' + L("praktyka", "practice") + '</span></div>' +
            "<h3>" + b.title + "</h3>" +
            "<p>" + b.text + "</p>" +
            '<ul class="exercise-list">' + b.checklist.map((c) => '<li><span class="box"></span><span>' + c + "</span></li>").join("") + "</ul>" +
          "</div>"
        );
      default:
        return "";
    }
  }

  function renderLesson(param) {
    const lesson = lessonById[param];
    if (!lesson) return renderNotFound();
    const course = courseById[lesson.courseId];
    const idx = lesson.globalIndex;
    const ci = course.lessonOrder.map((l) => l.id).indexOf(lesson.id);
    const prev = ci > 0 ? course.lessonOrder[ci - 1] : null;
    const next = ci < course.lessonOrder.length - 1 ? course.lessonOrder[ci + 1] : null;
    const done = isDone(lesson.id);
    const stats = courseStats(course);
    let moduleTitle = "";
    course.modules.forEach((m) => {
      if (m.lessons.some((l) => l.id === lesson.id)) moduleTitle = m.title;
    });

    if (state.lastLesson !== lesson.id) {
      state.lastLesson = lesson.id;
      saveState();
    }

    setCrumbs([
      { label: L("Katalog", "Catalog"), href: "#/courses" },
      { label: course.title, href: "#/course/" + course.id },
      { label: lesson.title }
    ]);
    document.title = lesson.title + " — WARSTWA";

    viewEl.innerHTML =
      '<div class="lesson-shell">' +
        '<div class="lesson-main">' +
          '<div class="lesson-crumbs"><a href="#/courses">' + L("Katalog", "Catalog") + '</a><span>/</span><a href="#/course/' + course.id + '">' + course.title + "</a><span>/</span><span>" + moduleTitle + "</span></div>" +
          '<div class="lesson-header">' +
            "<h1>" + lesson.title + "</h1>" +
            '<p class="lesson-sub">' + lesson.summary + "</p>" +
            '<div class="lesson-meta"><span>' + WI("clock") + lesson.minutes + ' min</span><span>' + WI("spark") + "+" + lesson.xp + ' XP</span><span>' + WI("target") + course.level + "</span></div>" +
          "</div>" +
          '<div class="lesson-body">' + lesson.blocks.map(renderBlock).join("") + "</div>" +
          '<div class="lesson-footer">' +
            '<div class="lesson-nav">' +
              (prev ? '<a href="#/lesson/' + prev.id + '">' + WI("arrowLeft") + " " + L("Poprzednia", "Previous") + "</a>" : "") +
              (next ? '<a href="#/lesson/' + next.id + '">' + L("Następna", "Next") + " " + WI("arrowRight") + "</a>" : "") +
            "</div>" +
            '<button class="btn btn--primary complete-btn ' + (done ? "is-done" : "") + '" data-action="toggle-lesson" data-lesson="' + lesson.id + '">' + (done ? WI("check") + " " + L("Ukończona", "Completed") : L("Oznacz jako ukończoną", "Mark as completed")) + "</button>" +
          "</div>" +
        "</div>" +

        '<aside class="lesson-aside">' +
          '<div class="aside-card">' +
            '<div class="ac-head"><span>' + L("Kurs", "Course") + "</span><strong>" + stats.done + "/" + stats.total + "</strong></div>" +
            '<div class="aside-lessons">' +
              course.lessonOrder.map((l, i) => (
                '<a class="aside-lesson ' + (l.id === lesson.id ? "is-active " : "") + ' ' + (isDone(l.id) ? "is-done" : "") + '" href="#/lesson/' + l.id + '">' +
                  '<span class="al-num">' + pad2(i + 1) + '</span><span class="al-dot"></span><span class="al-title">' + l.title + '</span><span class="al-xp">' + l.minutes + " min</span>" +
                "</a>"
              )).join("") +
            "</div>" +
          "</div>" +
          '<div class="aside-card notes-card">' +
            '<div class="ac-head"><span>' + L("Twoje notatki", "Your notes") + "</span><strong>" + L("lokalnie", "local") + "</strong></div>" +
            '<textarea data-role="notes" placeholder="' + L("Zapisuj skróty, ustawienia, własne wnioski…", "Save shortcuts, settings, your own conclusions…") + '">' + esc(state.notes[lesson.id] || "") + "</textarea>" +
            '<div class="notes-status"><span>' + L("Zapis automatyczny", "Autosave") + '</span><span class="saved" data-role="saved">' + L("Zapisano", "Saved") + "</span></div>" +
          "</div>" +
        "</aside>" +
      "</div>";

    const notes = viewEl.querySelector('[data-role="notes"]');
    if (notes) {
      const saved = viewEl.querySelector('[data-role="saved"]');
      let timer = null;
      notes.addEventListener("input", () => {
        saved.classList.remove("is-visible");
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.notes[lesson.id] = notes.value;
          saveState();
          saved.classList.add("is-visible");
          setTimeout(() => saved.classList.remove("is-visible"), 1600);
        }, 450);
      });
    }

    const asideHead = viewEl.querySelector(".aside-card .ac-head");
    if (asideHead) {
      asideHead.addEventListener("click", () => {
        asideHead.parentElement.classList.toggle("is-open");
      });
    }
  }

  /* ============================================================
     QUIZ
     ============================================================ */
  let lastQuizAttempt = null;

  function quizResultLabel(pct) {
    if (pct === 100) return L("Bezbłędnie. Ten materiał masz w palcach.", "Flawless. You know this material inside out.");
    if (pct >= 75) return L("Dobra robota. Zostało kilka drobnych luk.", "Good job. A few small gaps remain.");
    if (pct >= 50) return L("Podstawa jest. Wróć do tematów, które sprawiły trudność.", "The basics are there. Revisit the topics that gave you trouble.");
    return L("Spokojnie — to dopiero początek. Przeczytaj lekcje jeszcze raz i spróbuj ponownie.", "Easy — this is just the beginning. Read the lessons again and try once more.");
  }

  function renderQuiz(param) {
    const course = courseById[param];
    if (!course) return renderNotFound();
    const quiz = course.quiz;
    const answered = lastQuizAttempt && lastQuizAttempt.courseId === course.id;
    setCrumbs([
      { label: L("Katalog", "Catalog"), href: "#/courses" },
      { label: course.title, href: "#/course/" + course.id },
      { label: "Quiz" }
    ]);
    document.title = "Quiz — " + course.title + " — WARSTWA";

    if (answered) {
      const answers = lastQuizAttempt.answers;
      let correct = 0;
      quiz.questions.forEach((q, qi) => { if (answers[qi] === q.answer) correct++; });
      const pct = Math.round((correct / quiz.questions.length) * 100);
      const best = state.quizzes[course.id];

      viewEl.innerHTML =
        '<div class="quiz-shell">' +
          '<div class="lesson-crumbs"><a href="#/course/' + course.id + '">' + course.title + '</a><span>/</span><span>' + L("Wynik quizu", "Quiz result") + "</span></div>" +
          '<div class="quiz-result">' +
            '<div class="eyebrow" style="justify-content:center;margin-bottom:18px">' + quiz.title + "</div>" +
            '<div class="qr-score">' + correct + "<span>/" + quiz.questions.length + "</span></div>" +
            "<h2>" + (pct >= 75 ? L("Mocny wynik.", "Strong result.") : pct >= 50 ? L("Jest dobrze.", "Doing fine.") : L("Jeszcze raz.", "One more time.")) + "</h2>" +
            "<p>" + quizResultLabel(pct) + L(" Najlepszy wynik: ", " Best score: ") + (best ? best.correct + "/" + best.total : correct + "/" + quiz.questions.length) + " · +" + correct * 15 + L(" XP w tej próbie.", " XP in this attempt.") + "</p>" +
            '<div class="qr-actions">' +
              '<button class="btn btn--primary" data-action="quiz-retry">' + L("Spróbuj ponownie", "Try again") + "</button>" +
              '<a class="btn btn--ghost" href="#/course/' + course.id + '">' + L("Wróć do kursu", "Back to course") + "</a>" +
            "</div>" +
          "</div>" +
          '<div style="margin-top:28px"><div class="catalog-section-head"><h2>' + L("Przegląd odpowiedzi", "Answer review") + '</h2><span class="line"></span><span class="n">' + correct + " / " + quiz.questions.length + "</span></div>" +
            quiz.questions.map((q, qi) => {
              const chosen = answers[qi];
              return (
                '<div class="quiz-question">' +
                  '<div class="qq-num">' + L("Pytanie ", "Question ") + pad2(qi + 1) + " · " + (chosen === q.answer ? '<span style="color:var(--mint)">' + L("poprawna", "correct") + '</span>' : '<span style="color:var(--red)">' + L("błędna", "wrong") + '</span>') + "</div>" +
                  "<h3>" + q.q + "</h3>" +
                  '<div class="quiz-options">' +
                    q.options.map((opt, oi) => {
                      let cls = "";
                      if (oi === q.answer) cls = "is-correct";
                      else if (oi === chosen) cls = "is-wrong";
                      return '<div class="quiz-option ' + cls + '"><span class="qo-mark">' + String.fromCharCode(65 + oi) + "</span><span>" + opt + "</span></div>";
                    }).join("") +
                  "</div>" +
                  '<div class="quiz-explain"><strong>' + L("Dlaczego:", "Why:") + '</strong> ' + q.explain + "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
        "</div>";
      return;
    }

    viewEl.innerHTML =
      '<div class="quiz-shell">' +
        '<div class="lesson-crumbs"><a href="#/course/' + course.id + '">' + course.title + '</a><span>/</span><span>Quiz</span></div>' +
        '<div class="page-head" style="margin-bottom:20px">' +
          '<div><div class="eyebrow" style="margin-bottom:12px">' + L("Sprawdzenie wiedzy", "Knowledge check") + '</div>' +
          "<h1>" + quiz.title + "</h1>" +
          "<p>" + questionsLabel(quiz.questions.length) + L(" · jedna poprawna odpowiedź · bez limitu czasu. Możesz wracać do quizu wielokrotnie.", " · one correct answer · no time limit. You can retake the quiz as many times as you like.") + "</p></div>" +
        "</div>" +
        '<div class="quiz-progress-bar"><span data-role="qbar" style="width:0%"></span></div>' +
        '<form id="quizForm" data-course="' + course.id + '">' +
          quiz.questions.map((q, qi) => (
            '<div class="quiz-question">' +
              '<div class="qq-num">' + L("Pytanie ", "Question ") + pad2(qi + 1) + L(" z ", " of ") + pad2(quiz.questions.length) + "</div>" +
              "<h3>" + q.q + "</h3>" +
              '<div class="quiz-options">' +
                q.options.map((opt, oi) => (
                  '<label class="quiz-option"><input type="radio" name="q' + qi + '" value="' + oi + '"><span class="qo-mark">' + String.fromCharCode(65 + oi) + "</span><span>" + opt + "</span></label>"
                )).join("") +
              "</div>" +
            "</div>"
          )).join("") +
          '<div class="quiz-actions">' +
            '<span class="qa-count" data-role="qcount">0 / ' + quiz.questions.length + " " + L("odpowiedzi", "answers") + "</span>" +
            '<button type="submit" class="btn btn--primary">' + L("Sprawdź odpowiedzi", "Check answers") + " " + WI("arrowRight") + "</button>" +
          "</div>" +
        "</form>" +
      "</div>";

    const form = document.getElementById("quizForm");
    const bar = viewEl.querySelector('[data-role="qbar"]');
    const count = viewEl.querySelector('[data-role="qcount"]');
    form.addEventListener("change", () => {
      const n = quiz.questions.filter((_, i) => form.querySelector('input[name="q' + i + '"]:checked')).length;
      bar.style.width = Math.round((n / quiz.questions.length) * 100) + "%";
      count.textContent = n + " / " + quiz.questions.length + " " + L("odpowiedzi", "answers");
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const answers = quiz.questions.map((_, i) => {
        const v = fd.get("q" + i);
        return v === null ? null : Number(v);
      });
      const missing = answers.indexOf(null);
      if (missing !== -1) {
        toast(L("Odpowiedz na wszystkie pytania.", "Answer all the questions."));
        const target = form.querySelectorAll(".quiz-question")[missing];
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      let correct = 0;
      answers.forEach((a, i) => { if (a === quiz.questions[i].answer) correct++; });
      const beforeAch = unlockedSet();
      const beforeLvl = levelInfo(computeXP()).index;
      const prev = state.quizzes[course.id] || { correct: 0, total: quiz.questions.length, attempts: 0 };
      state.quizzes[course.id] = {
        correct: Math.max(prev.correct || 0, correct),
        total: quiz.questions.length,
        date: dateKey(new Date()),
        attempts: (prev.attempts || 0) + 1
      };
      markToday();
      saveState();
      updateChrome();
      celebrate(beforeAch, beforeLvl);
      toast(L("Quiz ukończony · +", "Quiz completed · +") + correct * 15 + " XP");
      lastQuizAttempt = { courseId: course.id, answers: answers };
      renderQuiz(course.id);
      window.scrollTo(0, 0);
    });
  }

  /* ============================================================
     PIASKOWNICA
     ============================================================ */
  const PRACTICE = {
    blend: {
      icon: "layers",
      label: L("Tryby mieszania", "Blend modes"),
      stage: L("warstwy · compositing", "layers · compositing"),
      title: L("Jak warstwa wchodzi w relację z tłem", "How a layer interacts with what is below"),
      how: [
        L("Normal kładzie kolor na wierzchu. Multiply zagęszcza cienie, Screen rozjaśnia.", "Normal places color on top. Multiply deepens shadows, Screen brightens."),
        L("Overlay i Soft Light wzmacniają kontrast — to najczęściej używane tryby do światła.", "Overlay and Soft Light boost contrast — the most commonly used lighting modes."),
        L("Krycie decyduje o sile. Tryb bez krycia to dopiero połowa decyzji.", "Opacity decides the strength. A blend mode without opacity is only half the decision.")
      ],
      use: L("W praktyce: cień na Multiply, mgła na Screen, światło na Overlay lub Soft Light. Zanim dodasz nową warstwę, sprawdź, czy istniejąca nie potrzebuje po prostu innego trybu.", "In practice: shadows on Multiply, fog on Screen, light on Overlay or Soft Light. Before adding a new layer, check whether the existing one simply needs a different mode."),
      challenge: L("Ustaw Overlay i 60% krycia. Potem zejdź do 25%. Zauważ, jak zmienia się nie tylko jasność, ale i kontrast sceny.", "Set Overlay at 60% opacity. Then drop to 25%. Notice how not just brightness changes, but the contrast of the scene."),
      lesson: "f-03"
    },
    levels: {
      icon: "sun",
      label: L("Poziomy", "Levels"),
      stage: L("tonacja · histogram", "tonality · histogram"),
      title: L("Rozciąganie zakresu tonalnego", "Stretching the tonal range"),
      how: [
        L("Czarny punkt decyduje, które piksele stają się czystą czernią.", "The black point decides which pixels become pure black."),
        L("Biały punkt robi to samo ze światłami. Gamma zmienia jasność półcieni.", "The white point does the same for highlights. Gamma changes midtone brightness."),
        L("Histogram pokazuje, gdzie masa tonalna jest stłoczona — tam zwykle brakuje kontrastu.", "The histogram shows where tonal mass is bunched up — that is usually where contrast is missing.")
      ],
      use: L("W praktyce: poziomy naprawiają niedoświetlone lub „płaskie” pliki. W retuszu portretu działaj delikatnie — zbyt agresywne cięcie czerni zabija strukturę skóry.", "In practice: Levels repair underexposed or “flat” files. In portrait retouching, act gently — overly aggressive black clipping kills structure."),
      challenge: L("Ustaw czarny punkt na 18, biały na 238 i gamma 1.15. Sprawdź, czy światła nie zostały ucięte, a cień nadal ma detal.", "Set the black point to 18, white to 238 and gamma 1.15. Check that highlights are not clipped and the shadow still holds detail."),
      lesson: "c-02"
    },
    color: {
      icon: "palette",
      label: L("Harmonia kolorów", "Color harmony"),
      stage: L("kolor · paleta", "color · palette"),
      title: L("Palety, które wynikają z koła barw", "Palettes that come from the color wheel"),
      how: [
        L("Komplementarne budują napięcie — używaj ich punktowo, nie na całej scenie.", "Complementary colors build tension — use them as accents, not across the whole scene."),
        L("Analogiczne dają harmonię, ale potrzebują akcentu, żeby nie były nudne.", "Analogous palettes give harmony but need an accent so they are not boring."),
        L("Triadyczne i rozdzielone są bardziej złożone — dobrze działają w ilustracji.", "Triadic and split-complementary palettes are more complex — they work well in illustration.")
      ],
      use: L("W praktyce: wybierz kolor bazowy, a potem ogranicz paletę do 4–6 barw. Kliknij próbkę, żeby skopiować HEX i wkleić go do próbek w Photoshopie.", "In practice: pick a base color, then limit the palette to 4–6 hues. Click a swatch to copy its HEX and paste it into the swatches in Photoshop."),
      challenge: L("Wybierz odcień i zbuduj z niego paletę analogiczną. Dodaj jeden akcent komplementarny. To szkielet spójnej ilustracji.", "Pick a hue and build an analogous palette from it. Add one complementary accent. That is the skeleton of a coherent illustration."),
      lesson: "c-01"
    },
    brush: {
      icon: "brush",
      label: L("Pędzel cyfrowy", "Digital brush"),
      stage: L("malowanie · ciśnienie", "painting · pressure"),
      title: L("Kreska, która reaguje na ruch", "A stroke that reacts to movement"),
      how: [
        L("Im wolniejszy ruch, tym gęstsza i ciemniejsza plama — jak przy prawdziwym pędzlu.", "The slower the movement, the denser and darker the mark — like a real brush."),
        L("Twarde i miękkie krawędzie budują formę: twarda na styku, miękka w przejściu.", "Hard and soft edges build form: hard at the turn, soft in the transition."),
        L("Symetria przydaje się przy portretach i wzorach, ale nie używaj jej bezmyślnie.", "Symmetry helps with portraits and patterns, but do not use it mindlessly.")
      ],
      use: L("W praktyce: zacznij od dużych mas, dopiero potem detal. Ten sam pędzel o mniejszym rozmiarze wystarczy do wykończenia.", "In practice: start with big masses, detail comes later. The same brush at a smaller size is enough for finishing."),
      challenge: L("Namaluj kulę jednym pędzlem, bez gumki. Zbuduj światło, cień i refleks wyłącznie naciskiem i kryciem.", "Paint a sphere with a single brush, without an eraser. Build light, shadow and reflection using only pressure and opacity."),
      lesson: "p-01"
    }
  };

  let practiceTool = "blend";

  function renderPractice() {
    setCrumbs([{ label: L("Piaskownica", "Sandbox") }]);
    const tool = PRACTICE[practiceTool] || PRACTICE.blend;
    const lesson = lessonById[tool.lesson];
    const course = lesson ? courseById[lesson.courseId] : null;
    viewEl.innerHTML =
      '<div class="page-head">' +
        "<div><div class=\"eyebrow\" style=\"margin-bottom:14px\">" + L("Piaskownica", "Sandbox") + "</div>" +
        "<h1>" + L("Zobacz, jak to ", "See how it ") + "<em>" + L("działa.", "works.") + "</em></h1>" +
        "<p>" + L("Cztery narzędzia, które tłumaczą teorię ruchem. Bez tabel i bez zgadywania — ustaw suwak i zobacz efekt.", "Four tools that explain theory through motion. No tables, no guessing — move a slider and see the effect.") + "</p></div>" +
      "</div>" +
      '<div class="tool-tabs">' +
        Object.keys(PRACTICE).map((key) => (
          '<button class="tool-tab ' + (key === practiceTool ? "is-active" : "") + '" data-tool-tab="' + key + '"><span class="tt-icon">' + WI(PRACTICE[key].icon) + "</span>" + PRACTICE[key].label + "</button>"
        )).join("") +
      "</div>" +
      '<div class="tool-panel">' +
        '<div class="tool-stage">' +
          '<div class="tool-stage-head"><span><span class="dot"></span>' + tool.stage + "</span><span>" + L("interaktywne", "interactive") + "</span></div>" +
          '<div data-tool="' + practiceTool + '"></div>' +
        "</div>" +
        '<div class="tool-controls">' +
          '<div class="tool-card"><h4>' + tool.title + '</h4><ul class="mini-list">' + tool.how.map((x) => "<li>" + x + "</li>").join("") + "</ul></div>" +
          '<div class="tool-card"><h4>' + L("W praktyce", "In practice") + '</h4><p>' + tool.use + "</p></div>" +
          '<div class="tool-card"><h4>' + L("Wyzwanie", "Challenge") + '</h4><p>' + tool.challenge + "</p>" +
            (lesson ? '<a class="text-link" style="font-size:11.5px" href="#/lesson/' + lesson.id + '">' + course.title + " · " + lesson.title + " " + WI("arrowRight") + "</a>" : "") +
          "</div>" +
        "</div>" +
      "</div>";

    $$("[data-tool-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        practiceTool = btn.dataset.toolTab;
        renderPractice();
        mountTools();
      });
    });
    mountTools();
  }

  function mountTools() {
    if (!window.WarstwaTools || !viewEl) return;
    $$("[data-tool]", viewEl).forEach((el) => {
      if (!el.dataset.mounted) {
        window.WarstwaTools.mount(el, el.dataset.tool);
        el.dataset.mounted = "1";
      }
    });
  }

  /* ============================================================
     ODZNAKI
     ============================================================ */
  function renderBadges() {
    setCrumbs([{ label: L("Odznaki", "Badges") }]);
    const xp = computeXP();
    const lvl = levelInfo(xp);
    const unlocked = D.achievements.filter((a) => isUnlocked(a));

    viewEl.innerHTML =
      '<div class="page-head">' +
        "<div><div class=\"eyebrow\" style=\"margin-bottom:14px\">" + L("Postęp", "Progress") + "</div>" +
        "<h1>" + L("Odznaki i ", "Badges and ") + "<em>" + L("poziomy.", "levels.") + "</em></h1>" +
        "<p>" + L("Postęp zapisuje się lokalnie w przeglądarce. Wracasz w każdej chwili — na tym samym urządzeniu.", "Progress is saved locally in your browser. You can come back at any time — on the same device.") + "</p></div>" +
        '<div class="head-actions"><span class="chip">' + unlocked.length + " / " + D.achievements.length + " " + L("odznak", "badges") + "</span></div>" +
      "</div>" +

      '<div class="panel" style="margin-bottom:22px">' +
        '<div class="panel-head"><h3>' + L("Drabinka poziomów", "Level ladder") + '</h3><span class="panel-link">' + xp + " XP</span></div>" +
        '<div class="panel-body"><div class="level-ladder">' +
          LEVELS.map((l, i) => {
            const reached = xp >= l.min;
            return (
              '<div class="ladder-item ' + (i === lvl.index ? "is-current" : "") + " " + (reached ? "is-reached" : "") + '">' +
                '<span class="ladder-dot">' + (reached ? WI("check") : pad2(i + 1)) + "</span>" +
                '<span class="ladder-name">' + l.name + "</span>" +
                '<span class="ladder-xp">' + l.min + " XP</span>" +
              "</div>"
            );
          }).join("") +
        "</div></div>" +
      "</div>" +

      '<div class="badge-grid">' +
        D.achievements.map((a) => {
          const open = isUnlocked(a);
          return (
            '<div class="badge-card ' + (open ? "is-unlocked" : "is-locked") + '">' +
              '<div class="badge-icon">' + WI(open ? a.icon : "lock") + "</div>" +
              "<h3>" + a.title + "</h3>" +
              "<p>" + a.desc + "</p>" +
              '<div class="badge-state">' + (open ? WI("check") + " " + L("Zdobyta", "Earned") : L("Do zdobycia", "To earn")) + "</div>" +
            "</div>"
          );
        }).join("") +
      "</div>";
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function renderNotFound() {
    setCrumbs([{ label: L("Nie znaleziono", "Not found") }]);
    viewEl.innerHTML =
      '<div class="empty-state" style="margin-top:60px">' + WI("compass") +
        "<h3>" + L("Ten plik jeszcze nie istnieje", "This file does not exist yet") + "</h3><p>" + L("Wygląda na to, że adres prowadzi donikąd. Wróć do panelu nauki.", "Looks like this address leads nowhere. Go back to the learning panel.") + "</p>" +
        '<a class="btn btn--primary" href="#/dashboard">' + L("Wróć do dashboardu", "Back to dashboard") + '</a>' +
      "</div>";
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    return { view: parts[0] || "dashboard", param: parts[1] || "" };
  }

  function render(preserveScroll) {
    if (!viewEl) return;
    const y = window.scrollY;
    const route = parseRoute();
    if (route.view !== "quiz") lastQuizAttempt = null;
    appEl.classList.remove("is-menu-open");
    window.scrollTo(0, 0);

    switch (route.view) {
      case "dashboard": renderDashboard(); break;
      case "courses": renderCatalog(); break;
      case "path": renderPath(route.param); break;
      case "course": renderCourse(route.param); break;
      case "lesson": renderLesson(route.param); break;
      case "quiz": renderQuiz(route.param); break;
      case "practice": renderPractice(); break;
      case "badges": renderBadges(); break;
      default: renderNotFound();
    }

    const sectionMap = {
      dashboard: "dashboard", courses: "courses", course: "courses", lesson: "courses",
      quiz: "courses", path: "courses", practice: "practice", badges: "badges"
    };
    setActiveNav(sectionMap[route.view] || "dashboard");
    updateChrome();

    const staticTitles = {
      dashboard: L("Panel nauki — WARSTWA", "Learning panel — WARSTWA"),
      courses: L("Katalog kursów — WARSTWA", "Course catalog — WARSTWA"),
      practice: L("Piaskownica — WARSTWA", "Sandbox — WARSTWA"),
      badges: L("Odznaki — WARSTWA", "Badges — WARSTWA")
    };
    if (staticTitles[route.view]) {
      document.title = staticTitles[route.view];
    } else if (route.view === "path") {
      const path = pathById[route.param];
      document.title = path ? path.title + L(" — ścieżka — WARSTWA", " — track — WARSTWA") : L("Nie znaleziono — WARSTWA", "Not found — WARSTWA");
    } else if (!/^(course|lesson|quiz)$/.test(route.view)) {
      document.title = L("Nie znaleziono — WARSTWA", "Not found — WARSTWA");
    }

    mountTools();

    if (preserveScroll) {
      window.scrollTo(0, y);
    } else {
      window.scrollTo(0, 0);
    }
  }

  /* ============================================================
     AKCJE
     ============================================================ */
  function toggleLessonCompletion(id) {
    const lesson = lessonById[id];
    if (!lesson) return;
    const beforeAch = unlockedSet();
    const beforeLvl = levelInfo(computeXP()).index;
    const course = courseById[lesson.courseId];
    const idx = state.completed.indexOf(id);
    const nowDone = idx === -1;
    if (nowDone) {
      state.completed.push(id);
      markToday();
    } else {
      state.completed.splice(idx, 1);
    }
    saveState();
    toast(nowDone
      ? "+" + lesson.xp + " XP · <strong>" + lesson.title + "</strong> " + L("ukończona", "completed")
      : L("Cofnięto ukończenie lekcji", "Lesson completion undone"));
    if (nowDone && courseStats(course).done === course.lessonOrder.length) {
      setTimeout(() => toast(L("Kurs ukończony: ", "Course completed: ") + "<strong>" + course.title + "</strong>"), 520);
    }
    updateChrome();
    celebrate(beforeAch, beforeLvl);
    render(true);
  }

  document.addEventListener("click", (e) => {
    const menuBtn = e.target.closest('[data-action="menu"]');
    if (menuBtn) {
      appEl.classList.toggle("is-menu-open");
      return;
    }
    if (e.target.closest(".app-overlay")) {
      appEl.classList.remove("is-menu-open");
      return;
    }
    const toggle = e.target.closest('[data-action="toggle-lesson"]');
    if (toggle) {
      e.preventDefault();
      toggleLessonCompletion(toggle.dataset.lesson);
      return;
    }
    if (e.target.closest('[data-action="quiz-retry"]')) {
      lastQuizAttempt = null;
      render();
      return;
    }
    if (e.target.closest('[data-action="clear-filters"]')) {
      catalogState.path = "all";
      catalogState.level = "all";
      catalogState.q = "";
      render();
      return;
    }
    if (e.target.closest('[data-action="open-search"]')) {
      openPalette();
      return;
    }
    if (e.target.closest(".sidebar a")) {
      appEl.classList.remove("is-menu-open");
    }
    if (e.target.closest('[data-action="close-search"]') || e.target === paletteEl) {
      closePalette();
    }
  });

  /* ============================================================
     PALETA WYSZUKIWANIA
     ============================================================ */
  const paletteEl = document.getElementById("palette");
  const paletteInput = document.getElementById("paletteInput");
  const paletteResults = document.getElementById("paletteResults");
  let paletteItems = [];
  let paletteIndex = 0;

  function buildPalette(query) {
    const q = norm(query.trim());
    const items = [];
    D.courses.forEach((c) => {
      const hay = norm(c.title + " " + c.subtitle + " " + c.level);
      if (!q || hay.indexOf(q) !== -1) {
        items.push({ kind: L("Kurs", "Course"), label: c.title, meta: c.level + " · " + lessonsLabel(c.lessonOrder.length), href: "#/course/" + c.id, icon: "book" });
      }
    });
    allLessons.forEach((l) => {
      const course = courseById[l.courseId];
      const hay = norm(l.title + " " + l.summary + " " + course.title);
      if (!q || hay.indexOf(q) !== -1) {
        items.push({ kind: L("Lekcja", "Lesson"), label: l.title, meta: course.title + " · " + l.minutes + " min", href: "#/lesson/" + l.id, icon: "play" });
      }
    });
    return items.slice(0, 18);
  }

  function renderPalette(query) {
    paletteItems = buildPalette(query);
    paletteIndex = 0;
    if (!paletteItems.length) {
      paletteResults.innerHTML = '<div class="palette-empty">' + L("Brak wyników. Spróbuj „retusz”, „światło” albo „maski”.", "No results. Try “retouch”, “light” or “masks”.") + '</div>';
      return;
    }
    paletteResults.innerHTML = paletteItems.map((item, i) => (
      '<a class="palette-item ' + (i === 0 ? "is-selected" : "") + '" data-palette-index="' + i + '" href="' + item.href + '">' +
        '<span class="pi-icon">' + WI(item.icon) + "</span>" +
        "<span>" + item.label + "</span>" +
        '<span class="pi-meta">' + item.kind + " · " + item.meta + "</span>" +
      "</a>"
    )).join("");
  }

  function setPaletteSelection(index) {
    const items = $$(".palette-item", paletteResults);
    if (!items.length) return;
    paletteIndex = (index + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle("is-selected", i === paletteIndex));
    items[paletteIndex].scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    if (!paletteEl) return;
    paletteEl.classList.add("is-open");
    paletteInput.value = "";
    renderPalette("");
    setTimeout(() => paletteInput.focus(), 30);
  }

  function closePalette() {
    if (!paletteEl) return;
    paletteEl.classList.remove("is-open");
  }

  if (paletteInput) {
    paletteInput.addEventListener("input", () => renderPalette(paletteInput.value));
    paletteInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setPaletteSelection(paletteIndex + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setPaletteSelection(paletteIndex - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (paletteItems[paletteIndex]) {
          location.hash = paletteItems[paletteIndex].href.replace(/^#/, "");
          closePalette();
        }
      }
    });
  }

  if (paletteResults) {
    paletteResults.addEventListener("click", (e) => {
      if (e.target.closest(".palette-item")) closePalette();
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select";
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (paletteEl.classList.contains("is-open")) closePalette();
      else openPalette();
      return;
    }
    if (e.key === "/" && !typing && !paletteEl.classList.contains("is-open")) {
      e.preventDefault();
      openPalette();
      return;
    }
    if (e.key === "Escape") {
      closePalette();
      appEl.classList.remove("is-menu-open");
    }
  });

  /* ============================================================
     START
     ============================================================ */
  $$("[data-icon]").forEach((el) => { el.innerHTML = WI(el.dataset.icon); });
  if (!location.hash) {
    try { history.replaceState(null, "", "#/dashboard"); } catch (err) { location.hash = "#/dashboard"; }
  }
  window.addEventListener("hashchange", () => render());
  render();

})();
