/* AWS Technical Essentials — js/quiz.js
   Module knowledge checks (#quiz/m1 … #quiz/m6): 5 questions, one at a time, instant feedback, a result with a
   review of every answer, retry, best score kept in localStorage. A score of 80% or more marks the check done.
   Classic script. Loaded before ui.js; it only uses $, esc, U_, LANG, L, TX, go, kcName and markDone (ui.js,
   content.js) when a function runs, never while loading. The pure helpers (window.QuizCore) have no DOM
   dependency, so tests/unit/quiz.test.mjs loads this file in plain Node.
   Data: data/quiz/<id>.js → window.COURSEQUIZ.<id> = {id, module, q:[{id, ok, ref, en:{q,o,e}, km:{q,o,e}}]},
   loaded on demand the first time a check is opened. Option order is shuffled on every attempt by index mapping:
   perm[shownPosition] = original option index, and the answer is always compared by original index. */
(function () {
  const PASS = 80, BEST = 'aws-quiz-best';
  const core = {
    PASS,
    /** Fisher–Yates permutation of 0..n-1: perm[shown position] = original option index. */
    shuffleMap(n, rnd = Math.random) {
      const a = Array.from({ length: n }, (_, i) => i);
      for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    },
    /** Was the option shown at position `shown` the right one? */
    isRight(q, perm, shown) { return perm[shown] === q.ok; },
    /** answers = { questionIndex: original option index }; unanswered questions count as wrong. */
    score(Q, answers) {
      const n = Q.q.length; let c = 0;
      Q.q.forEach((q, i) => { if (answers[i] === q.ok) c++; });
      return { c, n, p: Math.round(c / n * 100) };
    },
    passed(p) { return p >= PASS; },
    moduleOf(id) { return /^[ms]\d+$/.test(id) ? +String(id).slice(1) - 1 : -1; },
    doneKey(id) { return 'kc-' + id; },
  };
  window.QuizCore = core;
  if (typeof document === 'undefined') return;           // Node (unit tests): helpers only

  let A = null, want = null, bound = false;
  const T = (k, m = {}) => U_(k).replace(/\{(\w+)\}/g, (_, x) => m[x] ?? '');
  const tx = q => q[LANG] || q.en;
  const V = () => $('#qzv');
  const load = () => { try { return JSON.parse(localStorage.getItem(BEST) || '{}') || {}; } catch (e) { return {}; } };
  const saveBest = (id, p) => { const b = load(); if (b[id] == null || p > b[id]) { b[id] = p; try { localStorage.setItem(BEST, JSON.stringify(b)); } catch (e) {} } return Math.max(p, b[id] ?? 0); };
  const DATA = id => (window.COURSEQUIZ || {})[id];

  function start(id) {
    const Q = DATA(id);
    A = { id, i: 0, ans: {}, perm: Q.q.map(q => core.shuffleMap(q.en.o.length)), done: false };
  }
  const head = () => {
    const Q = DATA(A.id), hasMod = Number.isInteger(Q.module) && Q.module >= 0;
    const mods = typeof CMODS === 'function' ? CMODS() : TX().mods;
    const courseName = typeof COURSE !== 'undefined' && COURSE.titleKey ? U_(COURSE.titleKey) : U_('course');
    const crumb = hasMod ? `0${Q.module + 1}. ${esc(mods[Q.module] || '')}` : esc(courseName);
    return `<header class="qzh"><div class="crumb">${crumb}</div><h1>${esc(kcName(A.id))}</h1></header>`;
  };

  /* ---------- screens ---------- */
  function question() {
    const Q = DATA(A.id), qi = A.i, q = Q.q[qi], t = tx(q), perm = A.perm[qi];
    V().dataset.i = String(qi);
    V().innerHTML = `${head()}
<div class="qzprog"><span>${esc(T('kcQ', { i: qi + 1, n: Q.q.length }))}</span><span class="qzpips" aria-hidden="true">${Q.q.map((_, k) => `<i class="${k < qi ? (A.ans[k] === Q.q[k].ok ? 'ok' : 'bad') : k === qi ? 'now' : ''}"></i>`).join('')}</span></div>
<h2 id="qzp" tabindex="-1">${esc(t.q)}</h2>
<div class="qzo" role="group" aria-labelledby="qzp">${perm.map((oi, k) => `<button type="button" data-o="${oi}" data-k="${k}"><i>${k + 1}</i><span>${esc(t.o[oi])}</span></button>`).join('')}</div>
<div class="qzfb" id="qzfb" aria-live="polite"></div>
<p class="note qzkeys">${esc(U_('kcKeys'))}</p>`;
    if (A.ans[qi] != null) paintAnswer(false);
    else $('#qzp').focus({ preventScroll: true });
  }

  /** Marks the options and fills the feedback box (in place, so the live region announces it). */
  function paintAnswer(focus = true) {
    const Q = DATA(A.id), qi = A.i, q = Q.q[qi], t = tx(q), a = A.ans[qi], hit = a === q.ok, last = qi === Q.q.length - 1;
    V().querySelectorAll('.qzo button').forEach(b => {
      const o = +b.dataset.o;
      b.setAttribute('aria-disabled', 'true');
      b.classList.toggle('ok', o === q.ok);
      b.classList.toggle('bad', o === a && !hit);
      b.classList.toggle('pick', o === a);
      b.setAttribute('aria-pressed', String(o === a));
      if (o === q.ok || o === a) { const m = b.querySelector('.qzm') || b.appendChild(Object.assign(document.createElement('b'), { className: 'qzm' })); m.textContent = o === q.ok ? '✓' : '✗'; }
    });
    $('#qzfb').innerHTML = `<p class="qzv ${hit ? 'ok' : 'bad'}">${esc(U_(hit ? 'kcRight' : 'kcWrong'))}${hit ? '' : ` <span>${esc(T('kcWas', { a: t.o[q.ok] }))}</span>`}</p>
<p class="qzexp">${esc(t.e)}</p>${q.ref ? `<p><a href="${esc(q.ref)}" target="_blank" rel="noopener">${esc(U_('kcDoc'))} ↗</a></p>` : ''}
<button type="button" class="pop go" id="qzNext"><span>${esc(U_(last ? 'kcSee' : 'kcNext'))}</span><b>→</b></button>`;
    if (focus) $('#qzNext').focus();
  }

  function result() {
    const Q = DATA(A.id), r = core.score(Q, A.ans), ok = core.passed(r.p);
    if (!A.done) {
      A.done = true; A.best = saveBest(A.id, r.p);
      if (ok) markDone(core.doneKey(A.id));
    }
    const li = L.findIndex(l => l.mod === Q.module), lesson = li >= 0 ? li : 0;
    V().dataset.i = String(Q.q.length);
    V().innerHTML = `${head()}<section class="qzres">
<h2 id="qzp" tabindex="-1">${esc(U_('kcResult'))}</h2>
<p class="qzscore"><b>${r.p}%</b><span>${esc(T('kcScore', { c: r.c, n: r.n }))}</span></p>
<p class="qzv ${ok ? 'ok' : 'bad'}" role="status">${esc(U_(ok ? 'kcPass' : 'kcFail'))}</p>
<p class="qzbest">${esc(T('kcBest', { s: A.best }))}</p>
<div class="qzact"><button type="button" class="pop go" id="qzRetry">${esc(U_('kcRetry'))}</button><button type="button" class="pop" id="qzBack" data-i="${lesson}">${esc(U_('kcBack'))}</button></div>
<h3>${esc(U_('kcReview'))}</h3>
<ol class="qzrev">${Q.q.map((q, qi) => { const t = tx(q), a = A.ans[qi], hit = a === q.ok;
  return `<li class="${hit ? 'ok' : 'bad'}"><h4>${esc(t.q)}</h4>
<p><b>${esc(U_('kcYour'))}:</b> ${a == null ? `<em>${esc(U_('kcBlank'))}</em>` : esc(t.o[a])} <span class="qzm" aria-hidden="true">${hit ? '✓' : '✗'}</span></p>${hit ? '' : `<p><b>${esc(U_('kcCorrect'))}:</b> ${esc(t.o[q.ok])}</p>`}
<p class="qzexp">${esc(t.e)}</p>${q.ref ? `<p><a href="${esc(q.ref)}" target="_blank" rel="noopener">${esc(U_('kcDoc'))} ↗</a></p>` : ''}</li>`; }).join('')}</ol></section>`;
    $('#qzp').focus({ preventScroll: true });
  }

  function render() {
    if (!A) return;
    A.done ? result() : question();
  }

  function pick(k) {
    if (!A || A.done) return;
    const qi = A.i;
    if (A.ans[qi] != null || k < 0 || k >= A.perm[qi].length) return;
    A.ans[qi] = A.perm[qi][k];                            // stored by ORIGINAL index
    paintAnswer();
  }
  function next() {
    if (!A || A.done || A.ans[A.i] == null) return;
    const Q = DATA(A.id);
    if (A.i < Q.q.length - 1) { A.i++; question(); } else result();
  }

  function bind() {
    if (bound) return; bound = true;
    V().addEventListener('click', e => {
      const o = e.target.closest('.qzo button'); if (o) { pick(+o.dataset.k); return; }
      if (e.target.closest('#qzNext')) next();
      else if (e.target.closest('#qzRetry')) { start(A.id); question(); window.scrollTo({ top: 0 }); }
      else if (e.target.closest('#qzBack')) go(+e.target.closest('#qzBack').dataset.i, 0);
    });
    document.addEventListener('keydown', e => {
      if (!QUIZ.active || !A || A.done || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select')) return;
      const n = '1234'.indexOf(e.key);
      if (n >= 0 && e.key.length === 1) { e.preventDefault(); pick(n); }
    });
  }

  const QUIZ = {
    active: false,
    /** Opens check `id` (keeps the attempt in progress when the same check is shown again, e.g. after a language switch). */
    open(id) {
      bind(); QUIZ.active = true; want = id;
      if (!DATA(id)) {
        V().innerHTML = `<p class="qzmsg" role="status">${esc(U_('kcLoading'))}</p>`;
        K8S_load(['data/quiz/' + id + '.js'], () => {
          if (want !== id || !QUIZ.active) return;
          if (DATA(id)) QUIZ.open(id); else V().innerHTML = `<p class="qzmsg" role="alert">${esc(U_('kcMissing'))}</p>`;
        });
        return;
      }
      if (!A || A.id !== id) start(id);
      render();
    },
    close() { QUIZ.active = false; want = null; A = null; },
  };
  window.QUIZ = QUIZ;
})();
