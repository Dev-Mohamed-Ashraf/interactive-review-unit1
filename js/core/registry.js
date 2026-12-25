/* =========================================================
 * core/registry.js — RV namespace + typed registries.
 * Responsibility: the ONLY place modules plug into each other.
 *   RV.anims    → animated visuals   (js/anims/*.js)
 *   RV.widgets  → question engines   (js/widgets/*.js)
 *   RV.lessons  → lesson content     (js/content/*.js)
 *   RV.screens  → full-page screens  (js/screens/*.js)
 * ========================================================= */
(function () {
  'use strict';
  const RV = (window.RV = window.RV || {});

  function makeRegistry(kind) {
    const map = Object.create(null);
    const order = [];
    return {
      add(name, def) {
        if (map[name]) throw new Error(`${kind} "${name}" registered twice`);
        map[name] = def;
        order.push(name);
        return def;
      },
      get(name) {
        const def = map[name];
        if (!def) throw new Error(`Unknown ${kind}: "${name}"`);
        return def;
      },
      has: (name) => name in map,
      list: () => order.slice(),
    };
  }

  RV.anims = makeRegistry('anim');
  RV.widgets = makeRegistry('widget');
  RV.lessons = makeRegistry('lesson');
  RV.screens = makeRegistry('screen');
  RV.unit = null;     // the FIRST chapter (kept for older code paths)
  RV.sheets = {};     // printable lesson summaries — js/content/sheets-*.js call RV.addSheet
  RV.addSheet = (lessonId, sheet) => { RV.sheets[lessonId] = sheet; };
  RV.chapters = [];   // every chapter, in order — js/content/unit*.js call RV.addChapter
  RV.course = null;   // the whole review (js/content/course.js)
  RV.addChapter = (c) => { RV.chapters.push(c); if (!RV.unit) RV.unit = c; return c; };
  /** The chapter a lesson belongs to. */
  RV.chapterOf = (lessonId) => RV.chapters.find((c) => c.lessons.includes(lessonId)) || RV.chapters[0];
  /** Loaded lessons of one chapter. */
  RV.chapterLessons = (c) => c.lessons.filter((id) => RV.lessons.has(id));
  /**
   * Extra steps for a station, from a separate content file (e.g. js/content/checks-1-1.js —
   * "check yourself" questions). Inserted just before the station's summary step, so a lesson
   * file never has to be edited to add questions.
   */
  RV.addSteps = (lessonId, stationId, steps) => {
    const st = RV.lessons.get(lessonId).stations.find((s) => s.id === stationId);
    if (!st) throw new Error(`addSteps: no station "${stationId}" in lesson ${lessonId}`);
    const at = st.steps.findIndex((s) => s.type === 'summary');
    st.steps.splice(at === -1 ? st.steps.length : at, 0, ...steps);
  };
  /**
   * «حل في الحصة» (term 2, in-class solving) — kept apart from the review lessons above, so the
   * notebook, exam, glossary and search never see it. One entry per book lesson (js/class/class-*.js):
   *   RV.addClass({ id: '5-1', title, color, cover, parts: [{ id, title, page, qs: [q, …] }] })
   * Each q is a widget question; it is wrapped into a quiz step here, so content stays plain data.
   */
  RV.classPlan = []; // every term-2 lesson in book order: { id, chapter, title } (js/class/plan.js)
  RV.classes = makeRegistry('class lesson');
  RV.addClass = (def) => {
    def.parts.forEach((p) => { p.steps = p.qs.map((q) => ({ type: 'quiz', q })); });
    return RV.classes.add(def.id, def);
  };
  /** More questions for one part, from a separate file (e.g. class-5-1-asm.js, assessment-style). */
  RV.addClassQs = (id, pid, qs) => {
    const p = RV.classes.get(id).parts.find((x) => x.id === pid);
    if (!p) throw new Error(`addClassQs: no part "${pid}" in class ${id}`);
    p.qs.push(...qs);
    p.steps = p.qs.map((q) => ({ type: 'quiz', q }));
  };
  /** Lessons of the unit that are actually loaded (missing ones are reported by tests). */
  RV.availableLessons = () => RV.chapters.reduce((all, c) => all.concat(RV.chapterLessons(c)), []);
})();
