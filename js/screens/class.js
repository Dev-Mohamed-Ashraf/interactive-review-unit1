/* =========================================================
 * screens/class.js — «حل في الحصة» (term 2, in-class solving).
 *   #/class            → classHub: the term-2 lessons, chapter by chapter, in book order
 *   #/class/<id>       → classLesson: the lesson's parts (the book's own sub-sections)
 *   #/class/<id>/<pid> → the station player runs one part (RV.classRun builds it)
 * A part is a 'test' station: the first answer counts, a wrong answer shows the right one and
 * the detailed explanation. Scores are kept under "class-<id>/<pid>" — apart from the review.
 * ========================================================= */
(function () {
  'use strict';
  const { h } = RV.dom;
  const t = (v) => RV.i18n.t(v);
  const key = (id) => `class-${id}`;

  /** Marks of one quiz step (same rule as the player's). */
  function marks(q) {
    if (q.widget === 'tf') return q.items.length;
    if (q.widget === 'match') return q.left.length;
    if (q.widget === 'fill') return q.answer.length;
    if (q.widget === 'classify') return q.items.length;
    return 1;
  }
  function stats(def) {
    const qs = def.parts.reduce((n, p) => n + p.qs.length, 0);
    const done = def.parts.filter((p) => RV.store.station(key(def.id), p.id)).length;
    return { qs, done, parts: def.parts.length };
  }

  /** The player's view of a class lesson (stations = parts). */
  function lessonOf(def) {
    const ref = RV.lessons.has(def.id) ? RV.lessons.get(def.id) : {};
    return {
      id: key(def.id), ref: def.id, isClass: true, title: def.title, color: def.color || ref.color || '#0ea5e9',
      backHref: `#/class/${def.id}`,
      stationHref: (pid) => `#/class/${def.id}/${pid}`,
      stations: def.parts.map((p) => ({ id: p.id, kind: 'test', title: p.title, steps: p.steps })),
    };
  }
  RV.classRun = (id, pid) => {
    if (!RV.classes.has(id)) return null;
    const lesson = lessonOf(RV.classes.get(id));
    const station = lesson.stations.find((s) => s.id === pid);
    return station ? { lesson, station } : null;
  };
  RV.classStats = stats;
  RV.classMarks = marks;

  function topbar(back, title) {
    return h('div', { class: 'topbar' },
      h('a', { class: 'icon-btn', href: back, title: RV.i18n.ui('back') }, RV.icon(back === '#/' ? 'home' : 'arrowPrev', back === '#/' ? null : 'flip-rtl')),
      h('div', { class: 'topbar-title' }, h('span', { class: 'chip' }, '✍️'), h('span', null, title)),
      RV.game.pill(),
      RV.chrome.settingsButtons(() => RV.app.rerender()));
  }

  RV.screens.add('classHub', {
    render(root) {
      RV.chrome.lessonTheme(root, null);
      const ready = RV.classes.list().map((id) => RV.classes.get(id));
      const total = ready.reduce((n, d) => n + stats(d).qs, 0);
      const hero = h('header', { class: 'class-hero card' },
        h('span', { class: 'class-kicker' }, t({ ar: 'الترم التاني · الفصول 5 و6 و7', en: 'Term 2 · chapters 5, 6 and 7' })),
        h('h1', null, t({ ar: '✍️ حل في الحصة', en: '✍️ Solve in class' })),
        h('p', null, t({ ar: 'كل درس متقسّم زي الكتاب بالظبط، جزء جزء. على كل فقرة وكل ملحوظة وكل جدول وشكل أسئلة، ومعاهم كل أسئلة الكتاب نفسه. ولو غلطت هيظهرلك شرح بالتفصيل بمثال.',
          en: 'Every lesson is split exactly like the book, part by part. Every paragraph, note, table and figure has questions, plus all of the book\'s own questions. Get one wrong and a detailed explanation with an example appears.' })),
        h('div', { class: 'class-hero-chips' },
          h('span', { class: 'chip' }, t({ ar: `${ready.length} من ${RV.classPlan.reduce((n, c) => n + c.lessons.length, 0)} دروس جاهزة`, en: `${ready.length} of ${RV.classPlan.reduce((n, c) => n + c.lessons.length, 0)} lessons ready` })),
          h('span', { class: 'chip' }, t({ ar: `${total} سؤال`, en: `${total} questions` }))));
      const chapters = RV.classPlan.map((c) => h('section', { class: 'chapter-block' },
        h('header', { class: 'chapter-head' },
          h('span', { class: 'chapter-no mono' }, String(c.chapter).padStart(2, '0')),
          h('div', null, h('small', { class: 'muted' }, `${RV.i18n.ui('unit')} ${c.chapter}`), h('h2', null, t(c.title)))),
        h('div', { class: 'class-grid' }, c.lessons.map(card))));
      root.append(h('div', { class: 'screen class-hub' }, topbar('#/', t({ ar: 'حل في الحصة', en: 'Solve in class' })), hero, chapters));
      gsap.from('.class-hero > *', { y: 24, opacity: 0, stagger: 0.07, duration: 0.5, ease: 'power3.out' });
      gsap.from('.class-card', { y: 30, opacity: 0, stagger: 0.05, duration: 0.45, ease: 'power3.out', delay: 0.15 });
    },
  });

  function card(item) {
    const ref = RV.lessons.has(item.id) ? RV.lessons.get(item.id) : null;
    const cover = ref && ref.cover ? h('div', { class: 'class-card-img' }, h('img', { src: ref.cover, alt: '', loading: 'lazy' })) : null;
    if (!RV.classes.has(item.id)) {
      return h('div', { class: 'class-card card is-soon' }, cover,
        h('div', { class: 'class-card-body' }, h('span', { class: 'lesson-no mono' }, item.id), h('h3', null, t(item.title)),
          h('small', { class: 'muted' }, t({ ar: '⏳ قريبًا', en: '⏳ Coming soon' }))));
    }
    const def = RV.classes.get(item.id);
    const S = stats(def);
    return h('a', { class: 'class-card card', href: `#/class/${item.id}`, style: { '--lesson': def.color || (ref && ref.color) || '#0ea5e9' } }, cover,
      h('div', { class: 'class-card-body' },
        h('div', { class: 'class-card-top' }, h('span', { class: 'lesson-no mono' }, item.id), RV.homeHelpers.ring(S.done / S.parts)),
        h('h3', null, t(def.title)),
        h('small', { class: 'muted' }, t({ ar: `${S.parts} أجزاء · ${S.qs} سؤال`, en: `${S.parts} parts · ${S.qs} questions` }))));
  }

  RV.screens.add('classLesson', {
    render(root, params) {
      if (!RV.classes.has(params.id)) { location.replace('#/class'); return; }
      const def = RV.classes.get(params.id);
      const L = lessonOf(def);
      RV.chrome.lessonTheme(root, L);
      const S = stats(def);
      const first = def.parts.find((p) => !RV.store.station(L.id, p.id)) || def.parts[0];
      const head = h('header', { class: 'class-hero card' },
        h('span', { class: 'class-kicker' }, t({ ar: `حل في الحصة · الدرس ${def.id}`, en: `Solve in class · Lesson ${def.id}` })),
        h('h1', null, t(def.title)),
        h('p', { class: 'muted path-en' }, RV.i18n.alt(def.title)),
        def.note ? h('p', null, t(def.note)) : null,
        h('div', { class: 'class-hero-chips' },
          h('span', { class: 'chip' }, t({ ar: `${S.parts} أجزاء زي الكتاب`, en: `${S.parts} parts, as in the book` })),
          h('span', { class: 'chip' }, t({ ar: `${S.qs} سؤال`, en: `${S.qs} questions` })),
          h('span', { class: 'chip' }, t({ ar: `خلّصت ${S.done} من ${S.parts}`, en: `${S.done} of ${S.parts} done` }))),
        h('a', { class: 'btn btn-primary class-go', href: `#/class/${def.id}/${first.id}` }, t(S.done ? { ar: 'كمّل', en: 'Continue' } : { ar: 'ابدأ الجزء الأول', en: 'Start part 1' }), RV.icon('arrowNext', 'flip-rtl')));
      const list = h('ol', { class: 'part-list' }, def.parts.map((p, i) => {
        const rec = RV.store.station(L.id, p.id);
        const n = p.qs.reduce((m, q) => m + marks(q), 0);
        return h('li', null, h('a', { class: 'part-card card' + (rec ? ' is-done' : ''), href: `#/class/${def.id}/${p.id}` },
          h('span', { class: 'part-no mono' }, rec ? '✓' : String(i + 1)),
          h('div', { class: 'part-main' },
            h('b', null, t(p.title)),
            h('small', { class: 'muted' }, t({ ar: `${p.qs.length} سؤال · ${n} درجة`, en: `${p.qs.length} questions · ${n} marks` }), p.page ? ` · 📖 ${t({ ar: 'ص', en: 'p.' })} ${t(p.page)}` : '')),
          rec ? h('span', { class: 'part-score' }, RV.chrome.stars(rec.stars || 0), h('span', { class: 'mono' }, `${rec.best}/${rec.max}`)) : null,
          h('span', { class: 'challenge-go' }, RV.icon('arrowNext', 'flip-rtl'))));
      }));
      const idx = RV.classPlan.reduce((a, c) => a.concat(c.lessons.map((x) => x.id)), []).filter((id) => RV.classes.has(id));
      const k = idx.indexOf(def.id);
      const nav = h('nav', { class: 'path-nav' },
        k > 0 ? h('a', { class: 'btn btn-ghost', href: `#/class/${idx[k - 1]}` }, RV.icon('arrowPrev', 'flip-rtl'), idx[k - 1]) : h('span'),
        k < idx.length - 1 ? h('a', { class: 'btn btn-ghost', href: `#/class/${idx[k + 1]}` }, idx[k + 1], RV.icon('arrowNext', 'flip-rtl')) : h('span'));
      root.append(h('div', { class: 'screen class-lesson' }, topbar('#/class', t({ ar: 'حل في الحصة', en: 'Solve in class' })), head, list, nav));
      gsap.from('.class-hero > *', { y: 24, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' });
      gsap.from('.part-card', { y: 24, opacity: 0, stagger: 0.04, duration: 0.4, ease: 'power3.out', delay: 0.15 });
    },
  });
})();
