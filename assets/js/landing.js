/* WARSTWA — strona główna */
(function () {
  const D = window.WARSTWA_DATA;
  const L = window.WL || ((pl) => pl);
  const lessonsLabel = window.WD.lessonsLabel;
  const coursesLabel = window.WD.coursesLabel;
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ikony */
  $$("[data-icon]").forEach(function (el) {
    el.innerHTML = window.WI(el.dataset.icon);
  });

  /* nav */
  const nav = document.getElementById("siteNav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 18);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function getPathCourses(path) {
    return path.courses.map(function (id) {
      return D.courses.filter(function (c) { return c.id === id; })[0];
    }).filter(Boolean);
  }

  function lessonCount(courses) {
    return courses.reduce(function (sum, c) { return sum + c.lessonOrder.length; }, 0);
  }

  /* ścieżki */
  const pathsGrid = document.getElementById("pathsGrid");
  if (pathsGrid) {
    const headings = {
      photoshop: [L('Photoshop <em>w praktyce.</em>', 'Photoshop <em>in practice.</em>'), L('Wejdź w ścieżkę', 'Enter the track')],
      painting: [L('Digital painting <em>od fundamentu.</em>', 'Digital painting <em>from the ground up.</em>'), L('Wejdź w ścieżkę', 'Enter the track')]
    };
    pathsGrid.innerHTML = D.paths.map(function (path, pi) {
      const courses = getPathCourses(path);
      const count = lessonCount(courses);
      const h = headings[path.id] || [path.title, L("Otwórz ścieżkę", "Open track")];
      return (
        '<article class="path-card' + (path.id === "painting" ? " path-card--painting" : "") + '">' +
          '<div class="path-num">' + path.label + " · " + coursesLabel(courses.length) + "</div>" +
          "<h3>" + h[0] + "</h3>" +
          "<p>" + path.description + "</p>" +
          '<div class="path-list">' +
            courses.map(function (c, i) {
              return '<a href="platform.html#/course/' + c.id + '"><span class="idx">0' + (i + 1) + "</span><span>" + c.title + '</span><span class="arrow">' + window.WI("arrowRight") + "</span></a>";
            }).join("") +
          "</div>" +
          '<div class="path-foot">' +
            '<div class="path-meta">' + coursesLabel(courses.length) + " · " + lessonsLabel(count) + "</div>" +
            '<a class="text-link" href="platform.html#/path/' + path.id + '">' + h[1] + " " + window.WI("arrowRight") + "</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* kursy */
  const courseGrid = document.getElementById("courseGrid");
  if (courseGrid) {
    courseGrid.innerHTML = D.courses.map(function (course, i) {
      const num = ("0" + (i + 1)).slice(-2);
      const path = D.paths.filter(function (p) { return p.id === course.path; })[0];
      const tag = course.path === "painting" ? "DP" : "PS";
      return (
        '<a class="course-card" href="platform.html#/course/' + course.id + '">' +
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
              "<span>" + window.WI("book") + lessonsLabel(course.lessonOrder.length) + "</span>" +
              "<span>" + window.WI("clock") + course.hours + " h</span>" +
              '<span class="course-go">' + L("Otwórz", "Open") + ' ' + window.WI("arrowRight") + "</span>" +
            "</div>" +
          "</div>" +
        "</a>"
      );
    }).join("");
  }

  /* piaskownica */
  const blendMount = document.querySelector('[data-tool="blend"]');
  if (blendMount && window.WarstwaTools) {
    window.WarstwaTools.mount(blendMount, "blend");
  }

  /* kopiowanie palety */
  let toastStack = null;
  function showToast(text) {
    if (!toastStack) {
      toastStack = document.createElement("div");
      toastStack.className = "toast-stack";
      document.body.appendChild(toastStack);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = '<span class="toast-icon">' + window.WI("check") + "</span><span>" + text + "</span>";
    toastStack.appendChild(t);
    setTimeout(function () {
      t.classList.add("is-out");
      setTimeout(function () { t.remove(); }, 260);
    }, 2200);
  }

  $$(".palette-float .sw").forEach(function (sw) {
    sw.addEventListener("click", function () {
      const hex = sw.dataset.hex;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).then(function () {
          showToast(L("Skopiowano ", "Copied ") + "<strong>" + hex + "</strong>");
        }).catch(function () {
          showToast(L("Kolor: ", "Color: ") + "<strong>" + hex + "</strong>");
        });
      } else {
        showToast(L("Kolor: ", "Color: ") + "<strong>" + hex + "</strong>");
      }
    });
  });
})();
