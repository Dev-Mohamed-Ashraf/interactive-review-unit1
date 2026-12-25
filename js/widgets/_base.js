/* =========================================================
 * widgets/_base.js — shared contract for question widgets.
 *
 *   RV.wkit.defineWidget('mcq', {
 *     validate(q) → array of error strings (used by tests)
 *     mount(el, q, ctx) → { reveal() }
 *   });
 *
 * ctx = { mode: 'practice' | 'test' | 'worked', onAnswer(result) }
 * result = { correct: bool, score: number, max: number }
 * practice → instant feedback + retry · test → first answer locks
 * exam     → no verdict at all, the latest choice counts (mcq only)
 * worked   → like practice, and reveal() shows the right answer.
 * ========================================================= */
(function () {
  'use strict';
  const { h } = RV.dom;
  const t = (v) => RV.i18n.t(v);

  function defineWidget(name, def) {
    if (typeof def.mount !== 'function') throw new Error(`widget ${name} needs mount()`);
    RV.widgets.add(name, def);
  }

  /** Question header: prompt + optional figure + optional hint line. */
  function header(q, hintKey) {
    return h('div', { class: 'q-head' },
      q.tag ? h('span', { class: 'q-tag' }, t(q.tag)) : null,
      h('p', { class: 'q-prompt' }, RV.rich(q.prompt)),
      q.figure ? h('img', { class: 'q-figure', src: t(q.figure), alt: '', loading: 'lazy' }) : null, // (a figure may differ per language: { ar, en })
      hintKey ? h('p', { class: 'q-hint' }, RV.i18n.ui(hintKey)) : null);
  }

  /**
   * The detailed explanation («الشرح بالتفصيل») of a question — used by «حل في الحصة».
   * d = { why: bi (lines split on \n; "• " lines become a list), ex?: bi (a concrete example),
   *       picked?: bi (why the student's own choice is wrong), list?: [{ label, text }] (one line per
   *       wrong pair / card) }. Shown open after a wrong answer, behind a button after a right one.
   */
  function detail(d, open) {
    if (!d || !(d.why || d.ex || (d.list && d.list.length))) return null;
    const lines = (v) => {
      const out = [];
      let ul = null;
      String(RV.i18n.t(v) || '').split('\n').forEach((ln) => {
        if (!ln.trim()) return;
        if (/^\s*•/.test(ln)) { if (!ul) out.push(ul = h('ul', { class: 'qd-list' })); ul.appendChild(h('li', null, RV.rich(ln.replace(/^\s*•\s*/, '')))); }
        else { ul = null; out.push(h('p', null, RV.rich(ln))); }
      });
      return out;
    };
    const body = h('div', { class: 'qd-body' },
      d.picked ? h('div', { class: 'qd-picked' }, h('b', null, t({ ar: '❌ ليه اختيارك غلط؟', en: '❌ Why your choice is wrong' })), lines(d.picked)) : null,
      d.list && d.list.length ? h('div', { class: 'qd-fixes' }, d.list.map((x) => h('div', { class: 'qd-fix' }, h('b', null, RV.rich(x.label)), x.text ? lines(x.text) : null))) : null,
      d.why ? h('div', { class: 'qd-why' }, h('b', null, t({ ar: '💡 الفكرة ببساطة', en: '💡 The idea, simply' })), lines(d.why)) : null,
      d.ex ? h('div', { class: 'qd-ex' }, h('b', null, t({ ar: '📌 مثال يوضّح', en: '📌 An example' })), lines(d.ex)) : null);
    const box = h('div', { class: 'q-detail' + (open ? ' is-open' : '') });
    if (open) {
      box.append(h('div', { class: 'qd-title' }, t({ ar: '🧠 الشرح بالتفصيل', en: '🧠 Explained in detail' })), body);
    } else {
      const btn = h('button', { class: 'btn btn-sm qd-toggle', type: 'button' }, t({ ar: '📖 اشرحهالي بالتفصيل', en: '📖 Explain it in detail' }));
      btn.addEventListener('click', () => { btn.remove(); box.classList.add('is-open'); box.appendChild(body); gsap.from(body, { y: 10, opacity: 0, duration: 0.35 }); });
      box.appendChild(btn);
    }
    return box;
  }

  /** Feedback box under a question. kind: ok | bad | partly · d: optional detailed explanation (see detail()) */
  function feedback(host, kind, explain, d) {
    let box = host.querySelector(':scope > .q-feedback');
    if (!box) { box = h('div', { class: 'q-feedback', role: 'status' }); host.appendChild(box); }
    RV.dom.clear(box);
    box.dataset.kind = kind;
    const title = kind === 'ok' ? 'correct' : kind === 'partly' ? 'partly' : 'wrong';
    box.appendChild(h('div', { class: 'q-feedback-title' }, RV.icon(kind === 'ok' ? 'check' : kind === 'partly' ? 'target' : 'x'), RV.i18n.ui(title)));
    if (explain) box.appendChild(h('p', { class: 'q-feedback-body' }, RV.rich(explain)));
    RV.dom.add(box, detail(d, kind !== 'ok'));
    gsap.fromTo(box, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
    RV.sound.play(kind === 'ok' ? 'ok' : 'bad');
    if (kind !== 'ok' && d && box.scrollIntoView) setTimeout(() => box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 380);
    return box;
  }

  function clearFeedback(host) {
    const box = host.querySelector(':scope > .q-feedback');
    if (box) box.remove();
  }

  function shake(el) {
    gsap.fromTo(el, { x: 0 }, { x: 8, duration: 0.06, repeat: 5, yoyo: true, ease: 'none', clearProps: 'x' });
  }
  function pop(el) {
    gsap.fromTo(el, { scale: 0.94 }, { scale: 1, duration: 0.4, ease: 'back.out(3)', clearProps: 'scale' });
  }

  /** Report once in test mode; every time otherwise. */
  function reporter(ctx) {
    let sent = false;
    return (result) => {
      if (ctx.mode === 'test' && sent) return;
      sent = true;
      if (ctx.onAnswer) ctx.onAnswer(result);
    };
  }

  /** Common validators reused by the widgets' validate(). */
  const v = {
    bi(val, path, errs) {
      if (val == null) { errs.push(`${path}: missing`); return; }
      if (typeof val === 'string') return;
      if (!val.ar || !val.en) errs.push(`${path}: needs both ar & en`);
    },
    arr(val, path, errs, min) {
      if (!Array.isArray(val) || val.length < (min || 1)) errs.push(`${path}: needs array (min ${min || 1})`);
    },
    idx(val, len, path, errs) {
      if (!Number.isInteger(val) || val < 0 || val >= len) errs.push(`${path}: index ${val} out of range 0..${len - 1}`);
    },
  };

  RV.wkit = { defineWidget, header, feedback, detail, clearFeedback, shake, pop, reporter, v };
})();
