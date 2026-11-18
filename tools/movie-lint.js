/* =========================================================
 * tools/movie-lint.js — crowding / overlap audit for every animation. Not part of the app.
 * In the browser (any page of the app):
 *   eval(await (await fetch('tools/movie-lint.js')).text());
 *   mvLint({ only: '4-3' });            // or no filter → all lessons; result in window.__lint
 * Movies (1920×880 boards with a scene timeline) are sampled every 1.5 s of every scene;
 * other animations are measured at the end of every beat. Reported, in board pixels:
 *   text-text   two texts drawn on top of each other
 *   text-cover  a text crossed by a card / picture / character it does not belong to
 *   edge        text leaving the board          clip  text cut by a box
 *   small       text under 22 px on the board    crowd a scene with too many texts at once
 * ========================================================= */
window.mvLint = async function (opt) {
  opt = opt || {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const alpha = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return 0; const p = m[1].split(',').map(Number); return p.length > 3 ? p[3] : 1; };
  const out = [];
  const add = (job, scene, t, kind, a, b, extra) => {
    const key = [job.where, scene, kind, a, b].join('|');
    const f = out.find((x) => x.key === key);
    if (f) { f.t.push(t); return; }
    out.push(Object.assign({ key, where: job.where, anim: job.anim, scene, kind, a, b, t: [t] }, extra || {}));
  };
  const label = (el) => {
    const owner = el.closest('[id]');
    const id = owner ? owner.id : el.className;
    return (id + ' «' + el.textContent.trim().replace(/\s+/g, ' ').slice(0, 28) + '»');
  };
  function visible(el, root) {
    let o = 1;
    for (let n = el; n && n !== root.parentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      o *= parseFloat(cs.opacity);
    }
    return o > 0.35;
  }
  /** a face of a flip card that is turned away (backface hidden): its text is not seen */
  function turnedAway(el, root) {
    let face = null;
    for (let n = el; n && n !== root; n = n.parentElement) if (getComputedStyle(n).backfaceVisibility === 'hidden') { face = n; break; }
    if (!face) return false;
    let m = new DOMMatrix();
    for (let n = face; n && n !== root; n = n.parentElement) { const t = getComputedStyle(n).transform; if (t && t !== 'none') m = new DOMMatrix(t).multiply(m); }
    return m.m33 < 0;
  }
  function clipOf(el, root) {
    let r = root.getBoundingClientRect(), b = { l: r.left, t: r.top, r: r.right, b: r.bottom };
    for (let n = el.parentElement; n && n !== root; n = n.parentElement) {
      if (n instanceof SVGElement && n.tagName !== 'svg') continue;
      const cs = getComputedStyle(n);
      if (/(hidden|clip)/.test(cs.overflow + cs.overflowX + cs.overflowY)) {
        const q = n.getBoundingClientRect();
        b = { l: Math.max(b.l, q.left), t: Math.max(b.t, q.top), r: Math.min(b.r, q.right), b: Math.min(b.b, q.bottom) };
      }
    }
    return b;
  }
  // hit-testing must see every layer, even the ones that ignore the mouse
  const probe = document.createElement('style');
  probe.textContent = '.hm-board *, .stage * { pointer-events: auto !important; }';
  /** one measurement of the root (a movie board or a whole stage) */
  function measure(job, root, scene, t, k, BW, BH) {
    const R0 = root.getBoundingClientRect();
    const toB = (r) => ({ l: (r.left - R0.left) / k, t: (r.top - R0.top) / k, r: (r.right - R0.left) / k, b: (r.bottom - R0.top) / k });
    const texts = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement;
      if (!el || n.nodeValue.trim().length < 2 || el.closest('.mv-bg,.mv-grid,.mv-vig,.stage-ambient,.hm-dots,.hm-replay,.anim-toolbar,style')) continue;
      if (!visible(el, root) || turnedAway(el, root)) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      const rs = [...rg.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
      if (!rs.length) continue;
      const u = rs.reduce((a, r) => ({ left: Math.min(a.left, r.left), top: Math.min(a.top, r.top), right: Math.max(a.right, r.right), bottom: Math.max(a.bottom, r.bottom) }), { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 });
      const box = toB(u);
      const c = clipOf(el, root);
      const cut = Math.max(c.l - u.left, u.right - c.r, c.t - u.top, u.bottom - c.b) / k;
      const fs = parseFloat(getComputedStyle(el).fontSize) * (el.getBoundingClientRect().height ? 1 : 1);
      // glyph core only: line boxes carry leading above and below, which may touch the next line harmlessly
      const core = (r) => { const b = toB(r), hh = (b.b - b.t) * 0.22; return { l: b.l + 2, r: b.r - 2, t: b.t + hh, b: b.b - hh }; };
      const glyphs = !/[\p{L}\p{N}]/u.test(n.nodeValue); // emoji / symbols only → a picture, not a text
      texts.push({ el, box, lines: rs.map(core), cut, fs, name: label(el), glyphs });
    }
    // what is really painted on top of a text: probe points along each line, top-most first
    const paints = (e) => {
      if (e.matches('img, canvas, video, .emo, .bob') || (e instanceof SVGElement && !e.matches('svg, g, text, tspan'))) return true;
      if (e instanceof SVGElement) return false;
      const cs = getComputedStyle(e);
      return alpha(cs.backgroundColor) >= 0.45 || /gradient|url/.test(cs.backgroundImage);
    };
    const flipFace = (e, stop) => { for (let n = e; n && n !== stop; n = n.parentElement) if (getComputedStyle(n).backfaceVisibility === 'hidden') return true; return false; };
    function coveredBy(A) {
      for (const ln of A.lines) {
        for (const fx of [0.2, 0.5, 0.8]) {
          const x = R0.left + (ln.l + (ln.r - ln.l) * fx) * k, y = R0.top + ((ln.t + ln.b) / 2) * k;
          for (const e of document.elementsFromPoint(x, y)) {
            if (e === A.el || A.el.contains(e) || e.contains(A.el)) break;   // reached the text itself (or what it sits on)
            if (!root.contains(e) || e.closest('.mv-bg,.mv-grid,.mv-vig,.stage-ambient')) continue;
            if (!visible(e, root)) continue;
            if (flipFace(e, root)) continue;   // the hidden side of a flip card
            const er = e.getBoundingClientRect();
            if (er.width * er.height > 0.45 * R0.width * R0.height) continue;   // a backdrop / vignette over the whole scene
            if (paints(e)) return (e.closest('[id]') || e).id || String(e.className.baseVal ?? e.className);
          }
        }
      }
      return '';
    }
    const inter = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
    const area = (a) => (a.r - a.l) * (a.b - a.t);
    for (let i = 0; i < texts.length; i++) {
      const A = texts[i];
      if (A.box.l < -4 || A.box.t < -4 || A.box.r > BW + 4 || A.box.b > BH + 4) add(job, scene, t, 'edge', A.name, '', { px: Math.round(Math.max(-A.box.l, -A.box.t, A.box.r - BW, A.box.b - BH)) });
      if (A.cut > 4) add(job, scene, t, 'clip', A.name, '', { px: Math.round(A.cut) });
      if (A.fs * (root.__scale || 1) < 22 && job.movie) add(job, scene, t, 'small', A.name, '', { px: Math.round(A.fs) });
      for (let j = i + 1; j < texts.length; j++) {
        const B = texts[j];
        if (A.el === B.el || A.el.contains(B.el) || B.el.contains(A.el) || (A.glyphs && B.glyphs)) continue;
        let hit = 0;
        A.lines.forEach((x) => B.lines.forEach((y) => { hit = Math.max(hit, inter(x, y) / Math.min(area(x), area(y))); }));
        if (hit > 0.12) add(job, scene, t, 'text-text', A.name, B.name, { share: Math.round(hit * 100) });
      }
      if (!A.glyphs) { const by = coveredBy(A); if (by) add(job, scene, t, 'text-cover', A.name, by); }
    }
    return texts.length;
  }

  const jobs = [];
  RV.availableLessons().filter((id) => !opt.only || id === opt.only).forEach((id) => {
    const lesson = RV.lessons.get(id);
    lesson.stations.forEach((st) => st.steps.forEach((step, k) => {
      if (step.visual && (!opt.anim || step.visual.anim === opt.anim)) jobs.push({ lesson, st, step, k, anim: step.visual.anim, where: `${id}/${st.id}#${k}` });
    }));
  });
  const W = opt.width || 1600, H = opt.height || 900;
  const host0 = document.createElement('div');
  host0.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;z-index:99999;background:#0b1020;overflow:auto`;
  document.body.appendChild(host0);
  document.head.appendChild(probe);
  gsap.ticker.lagSmoothing(0);
  const crowd = [];
  for (const job of jobs) {
    host0.innerHTML = '';
    document.documentElement.style.setProperty('--lesson', job.lesson.color);
    const body = document.createElement('main'); body.className = 'player-body';
    const scr = document.createElement('div'); scr.className = 'screen player'; scr.appendChild(body); host0.appendChild(scr);
    const host = document.createElement('div'); host.className = 'step step-' + job.step.type; body.appendChild(host);
    let inst;
    try {
      inst = RV.steps[job.step.type].render(host, job.step, { lesson: job.lesson, station: job.st, mode: 'practice', onAnswer() {}, onReady() {} });
      await wait(250);
      const board = host.querySelector('.hm-board');
      if (board && board.__tl) {
        job.movie = true;
        const tl = board.__tl;
        const props = job.step.visual.props || {};
        const nb = Math.round(tl.duration() / 10 + 0.4);
        const R = props.scenes || [0, nb - 1];
        for (let n = R[0]; n <= R[1]; n++) {
          let most = 0;
          for (const s of [1.5, 3, 4.5, 6, 7.5, 9.9]) {
            tl.pause(); tl.seek(n * 10 + s, true);
            const k = board.getBoundingClientRect().width / 1920;
            const c = measure(job, board, n, s, k, 1920, 880);
            most = Math.max(most, c);
          }
          crowd.push({ where: job.where, anim: job.anim, scene: n, texts: most });
        }
      } else {
        const stage = host.querySelector('.stage');
        if (stage) {
          for (let b = 0; b < inst.beats; b++) {
            inst.beat(b);
            await wait(opt.settle || 2200);
            const r = stage.getBoundingClientRect();
            measure(job, stage, b, 'end', 1, r.width, r.height);
          }
        }
      }
    } catch (e) { out.push({ where: job.where, anim: job.anim, kind: 'error', a: e.message, t: [] }); }
    if (inst && inst.destroy) inst.destroy();
  }
  host0.remove();
  probe.remove();
  gsap.ticker.lagSmoothing(500, 33);
  window.__lint = { done: true, lang: RV.i18n.lang, issues: out, crowd };
  return out.length;
};
