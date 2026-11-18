/* =========================================================
 * tools/screen-check.js — how big each animation really is on this screen. Not part of the app.
 *   eval(await (await fetch('tools/screen-check.js')).text()); await scrCheck();   → window.__scr
 * Opens every animation step in the real player and reports, for the current window size:
 *   the stage size, the movie's scale, the smallest text as it is really drawn (px),
 *   page wider than the window, and how much of the stage is below the fold.
 * ========================================================= */
window.scrCheck = async function (opt) {
  opt = opt || {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rows = [];
  for (const id of RV.availableLessons().filter((x) => !opt.only || x === opt.only)) {
    const lesson = RV.lessons.get(id);
    for (const st of lesson.stations) {
      for (let k = 0; k < st.steps.length; k++) {
        const step = st.steps[k];
        if (!step.visual) continue;
        location.hash = `#/l/${id}/s/${st.id}/${k}`;
        await wait(opt.settle || 1600);
        const stage = document.querySelector('.stage');
        if (!stage) { rows.push({ where: `${id}/${st.id}#${k}`, anim: step.visual.anim, err: 'no stage' }); continue; }
        const s = stage.getBoundingClientRect();
        const board = stage.querySelector('.hm-board');
        const k1 = board ? board.getBoundingClientRect().width / 1920 : 1;
        // smallest real text size inside the stage (movies: board font × scale)
        let min = 99, minTxt = '';
        stage.querySelectorAll('*').forEach((e) => {
          if (e.closest('.stage-ambient,.hm-dots,.hm-replay,.mv-bg') || ![...e.childNodes].some((n) => n.nodeType === 3 && /[\p{L}\p{N}]/u.test(n.nodeValue))) return;
          const r = e.getBoundingClientRect();
          if (r.width < 2) return;
          let o = 1; for (let n = e; n && n !== stage; n = n.parentElement) o *= +getComputedStyle(n).opacity;
          if (o < 0.3 && !board) return;
          const f = parseFloat(getComputedStyle(e).fontSize) * (board && board.contains(e) ? k1 : 1);
          if (f < min) { min = f; minTxt = e.textContent.trim().slice(0, 24); }
        });
        rows.push({
          where: `${id}/${st.id}#${k}`, anim: step.visual.anim, movie: !!board,
          stageW: Math.round(s.width), stageH: Math.round(s.height), k: +k1.toFixed(3),
          minFont: +min.toFixed(1), minTxt,
          belowFold: Math.max(0, Math.round(s.bottom - innerHeight)), offLeft: Math.round(Math.min(0, s.left)), offRight: Math.max(0, Math.round(s.right - innerWidth)),
          pageWider: document.documentElement.scrollWidth > innerWidth + 1,
        });
      }
    }
  }
  window.__scr = { done: true, viewport: innerWidth + 'x' + innerHeight, lang: RV.i18n.lang, rows };
  return window.__scr;
};
