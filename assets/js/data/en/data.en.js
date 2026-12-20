/* ============================================================
   WARSTWA — English data: paths and achievements
   Loaded after data.js and before i18n.js.
   ============================================================ */
window.WARSTWA_DATA = window.WARSTWA_DATA || {};

window.WARSTWA_DATA.enPaths = [
  {
    id: "photoshop",
    label: "Track 01",
    title: "Photoshop",
    accent: "blue",
    description:
      "From the first launch to advanced retouching, photomontage and color grading. A workshop that turns intentions into finished files.",
    courses: ["fundamenty", "maski", "retusz", "fotomontaz", "kolor"]
  },
  {
    id: "painting",
    label: "Track 02",
    title: "Digital Painting",
    accent: "warm",
    description:
      "Painting from value and form, through light and materials, to a coherent concept art piece. For illustrators, concept artists and anyone who thinks in images.",
    courses: ["malowanie", "swiatlo", "postac", "masterclass"]
  }
];

window.WARSTWA_DATA.enAchievements = [
  { id: "first-pixel", title: "First pixel", desc: "Complete your first lesson.", icon: "spark" },
  { id: "warm-up", title: "Warm-up", desc: "Complete 5 lessons.", icon: "zap" },
  { id: "half-way", title: "Halfway there", desc: "Complete 15 lessons.", icon: "target" },
  { id: "course-clear", title: "Passed", desc: "Complete any full course.", icon: "award" },
  { id: "perfect", title: "Flawless", desc: "Score 100% on a quiz.", icon: "star" },
  { id: "painter", title: "Painter", desc: "Complete 5 lessons on the Digital Painting track.", icon: "brush" },
  { id: "streak", title: "Rhythm", desc: "Learn 3 days in a row.", icon: "flame" },
  { id: "collector", title: "Collector", desc: "Complete two courses.", icon: "layers" },
  { id: "master", title: "Workshop master", desc: "Complete every lesson on the platform.", icon: "trophy" }
];
