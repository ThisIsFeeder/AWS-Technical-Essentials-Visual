/* AWS Technical Essentials — js/exam.js
   Course mock exam (#mock): one timed attempt over all seven modules. Start screen, countdown, flag for review,
   question map, finish confirmation, result with a per-module breakdown, review of every question, retry and the best
   score. The attempt (answers, flags, position and the DEADLINE) is kept in localStorage, so a reload continues with
   the true remaining time; a deadline that passed while the page was closed finishes the attempt when it is opened.
   Classic script. Loaded before ui.js; it only uses $, esc, U_, LANG, TX and K8S_load (ui.js, content.js, boot.js)
   when a function runs, never while loading. The pure helpers (window.ExamCore) have no DOM dependency, so
   tests/unit/exam.test.mjs loads this file in plain Node.
   Data: data/exam/course.js → window.COURSEEXAM = {id, minutes, pass, modules:[{m,n}], q:[{id, m, ok, ref, en, km}]},
   loaded on demand the first time the tab is opened. Question and option order are shuffled per attempt with index
   maps: order[position] = question index, perm[question][shown position] = original option index. Answers are stored
   and graded by ORIGINAL option index, so shuffling can never change which answer is right. */
(function () {
  const ATTEMPT = 'aws-exam-attempt', BEST = 'aws-exam-best';

  const core = {
    /** Fisher–Yates permutation of 0..n-1. */
    shuffleMap(n, rnd = Math.random) {
      const a = Array.from({ length: n }, (_, i) => i);
      for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    },
    /** A fresh attempt that starts at `now` (ms) and ends `minutes` later. */
    newAttempt(Q, now, rnd = Math.random) {
      return {
        v: 1, id: Q.id, order: core.shuffleMap(Q.q.length, rnd), perm: Q.q.map(q => core.shuffleMap(q.en.o.length, rnd)),
        ans: {}, flag: {}, i: 0, t0: now, end: now + Q.minutes * 60000, done: false,
      };
    },
    /** Was the option shown at position `shown` the right one? */
    isRight(q, perm, shown) { return perm[shown] === q.ok; },
    /** ans = { questionIndex: original option index }. Unanswered questions count as wrong. */
    grade(Q, ans) {
      const n = Q.q.length, mods = Q.modules.map(x => ({ m: x.m, c: 0, n: 0 }));
      let c = 0;
      Q.q.forEach((q, i) => {
        const x = mods.find(y => y.m === q.m); x.n++;
        if (ans[i] === q.ok) { c++; x.c++; }
      });
      return { c, n, p: Math.round(c / n * 100), pass: core.passed(c, n, Q.pass), mods };
    },
    /** Exact comparison (never the rounded percentage): 28 of 40 is 70% and passes, 27 of 40 does not. */
    passed(c, n, pass) { return c * 100 >= pass * n; },
    /** A stored attempt is trusted only if every part fits the current data; anything else returns null (start fresh). */
    validAttempt(Q, a) {
      const n = Q.q.length, perm = (arr, k) => Array.isArray(arr) && arr.length === k && new Set(arr).size === k && arr.every(x => Number.isInteger(x) && x >= 0 && x < k);
      const plain = o => o && typeof o === 'object' && !Array.isArray(o);
      if (!plain(a) || a.id !== Q.id || !perm(a.order, n) || !Array.isArray(a.perm) || a.perm.length !== n) return null;
      if (!a.perm.every((p, i) => perm(p, Q.q[i].en.o.length))) return null;
      if (!plain(a.ans) || !plain(a.flag)) return null;
      if (!Object.entries(a.ans).every(([k, v]) => Number.isInteger(+k) && +k >= 0 && +k < n && Number.isInteger(v) && v >= 0 && v < Q.q[+k].en.o.length)) return null;
      if (!Object.keys(a.flag).every(k => Number.isInteger(+k) && +k >= 0 && +k < n)) return null;
      if (!Number.isInteger(a.i) || a.i < 0 || a.i >= n || !Number.isFinite(a.t0) || !Number.isFinite(a.end) || a.end <= a.t0) return null;
      if (a.done && !Number.isFinite(a.t1)) return null;
      return a;
    },
    unanswered(Q, ans) { return Q.q.filter((_, i) => ans[i] == null).length; },
    /** Milliseconds left until the stored deadline (never negative). */
    remaining(a, now) { return Math.max(0, Math.min(a.end - now, a.end - a.t0)); },   // never above the full time, even if the clock moved back
    timeUp(a, now) { return now >= a.end; },
    /** m:ss (minutes may exceed 59). */
    fmt(ms) { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; },
  };
  window.ExamCore = core;
  if (typeof document === 'undefined') return;           // Node (unit tests): helpers only

  /* ---------- state and storage ---------- */
  let A = null, screen = null, confirming = false, timer = 0, bound = false, lowSaid = 0;
  const DATA = () => window.COURSEEXAM;
  const V = () => $('#exv');
  const T = (k, m = {}) => U_(k).replace(/\{(\w+)\}/g, (_, x) => m[x] ?? '');
  const tx = q => q[LANG] || q.en;
  const modName = m => `0${m + 1}. ${esc(TX().mods[m] || '')}`;
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const write = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const best = () => (read(BEST) || {})[DATA().id];
  function saveBest(p) { const b = read(BEST) || {}, id = DATA().id; if (b[id] == null || p > b[id]) { b[id] = p; write(BEST, b); } return Math.max(p, b[id] ?? 0); }
  /** The stored attempt, or null when it is missing, unreadable or does not fit the current data. */
  function stored() { return core.validAttempt(DATA(), read(ATTEMPT)); }
  const save = () => write(ATTEMPT, A);
  const qOf = pos => A.order[pos];

  /* ---------- flow ---------- */
  function begin() {
    A = core.newAttempt(DATA(), Date.now()); save(); confirming = false; lowSaid = 0;
    runner('q'); window.scrollTo({ top: 0 });
  }
  function finish() {
    if (!A || A.done) return;
    const now = Date.now();
    A.done = true; A.timeup = core.timeUp(A, now); A.t1 = Math.min(now, A.end); save();
    saveBest(core.grade(DATA(), A.ans).p);
    clearInterval(timer); confirming = false; result(); window.scrollTo({ top: 0 });
  }
  function tick() {
    if (!A || A.done || screen !== 'run') { clearInterval(timer); return; }
    const left = core.remaining(A, Date.now());
    if (left <= 0) { finish(); return; }
    const el = $('#ext');
    if (el) { el.textContent = '◷ ' + core.fmt(left); el.classList.toggle('low', left < 300000); }
    const say = left < 60000 ? 2 : left < 300000 ? 1 : 0;   // announce once at 5 minutes and once at 1 minute
    if (say > lowSaid) { lowSaid = say; const s = $('#exsr'); if (s) s.textContent = T('exLow', { t: core.fmt(left) }); }
  }

  /* ---------- screens ---------- */
  function startScreen() {
    screen = 'start'; clearInterval(timer);
    const Q = DATA(), b = best(), open = A && !A.done ? A : null;
    V().dataset.q = ''; V().dataset.i = '';
    V().innerHTML = `<header class="exh"><div class="crumb">${esc(U_('tabMock'))}</div><h1 id="exp" tabindex="-1">${esc(U_('exTitle'))}</h1></header>
<section class="exstart">
<p class="lede">${esc(U_('exLede'))}</p>
<p class="exfmt">${esc(T('exFmt', { n: Q.q.length, m: Q.minutes, p: Q.pass }))}</p>
<h2>${esc(U_('exMods'))}</h2>
<ul class="exmods">${Q.modules.map(x => `<li><span>${modName(x.m)}</span><b>${esc(T('exQn', { n: x.n }))}</b></li>`).join('')}</ul>
<p class="exnotice" role="note">${esc(U_('exNotice'))}</p>
${b != null ? `<p class="exbest">${esc(T('exBest', { s: b }))}</p>` : ''}
${open ? `<p class="exopen" role="status">${esc(T('exOpen', { t: core.fmt(core.remaining(open, Date.now())) }))}</p>` : ''}
<div class="exact">${open ? `<button type="button" class="pop go" id="exContinue">${esc(U_('exContinue'))}</button><button type="button" class="pop" id="exStart">${esc(U_('exNew'))}</button>`
    : `<button type="button" class="pop go" id="exStart">${esc(U_('exStart'))}</button>`}</div>
</section>`;
    document.title = `${U_('exTitle')} · AWS Technical Essentials`;
  }

  /** focus: 'q' = question heading, 'opt' = the chosen option, 'flag' = the flag button, 'keep' = the dialog's safe button. */
  function runner(focus = 'q') {
    screen = 'run';
    const Q = DATA(), pos = A.i, qi = qOf(pos), q = Q.q[qi], t = tx(q), perm = A.perm[qi], last = pos === Q.q.length - 1;
    const left = core.remaining(A, Date.now()), un = core.unanswered(Q, A.ans), fl = Object.keys(A.flag).filter(k => A.flag[k]).length;
    V().dataset.i = String(pos); V().dataset.q = String(qi);
    V().innerHTML = `<header class="exbar"><div class="exprog"><b>${esc(T('exQ', { i: pos + 1, n: Q.q.length }))}</b><span>${modName(q.m)}</span></div>
<span class="ext${left < 300000 ? ' low' : ''}" id="ext" role="timer" aria-label="${esc(U_('exTime'))}">◷ ${core.fmt(left)}</span>
<button type="button" class="pop" id="exFinish">${esc(U_('exFinish'))}</button></header>
${confirming ? `<div class="exconf" id="exConf" role="alertdialog" aria-labelledby="exConfT"><p id="exConfT">${esc(T('exConfirm', { u: un, f: fl }))}</p>
<div class="exact"><button type="button" class="pop go" id="exYes">${esc(U_('exYes'))}</button><button type="button" class="pop" id="exKeep">${esc(U_('exKeep'))}</button></div></div>` : ''}
<article class="exq"><h2 id="exh" tabindex="-1">${esc(t.q)}</h2>
<div class="qzo exo" role="radiogroup" aria-labelledby="exh">${perm.map((oi, k) => `<button type="button" role="radio" aria-checked="${A.ans[qi] === oi}" data-o="${oi}" data-k="${k}"><i>${k + 1}</i><span>${esc(t.o[oi])}</span></button>`).join('')}</div>
<div class="exnav"><button type="button" class="pop" id="exPrev" ${pos ? '' : 'disabled'}>←<span>${esc(U_('exPrev'))}</span></button>
<button type="button" class="pop exflag" id="exFlag" aria-pressed="${!!A.flag[qi]}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/></svg><span>${esc(U_(A.flag[qi] ? 'exFlagged' : 'exFlag'))}</span></button>
<button type="button" class="pop go" id="exNext"><span>${esc(U_(last ? 'exFinish' : 'exNext'))}</span><b>→</b></button></div></article>
<nav class="exmapw" aria-label="${esc(U_('exMap'))}"><div class="exmap">${A.order.map((x, k) => {
    const an = A.ans[x] != null, f = !!A.flag[x];
    const lab = `${k + 1}: ${U_(an ? 'exMapAns' : 'exMapOpen')}${f ? ' · ' + U_('exMapFlag') : ''}`;
    return `<button type="button" data-g="${k}" class="${an ? 'an' : ''} ${f ? 'fl' : ''}" ${k === pos ? 'aria-current="true"' : ''} aria-label="${esc(lab)}">${k + 1}</button>`; }).join('')}</div>
<ul class="exleg"><li><i class="an"></i>${esc(U_('exMapAns'))}</li><li><i class="fl"></i>${esc(U_('exMapFlag'))}</li><li><i class="cur"></i>${esc(U_('exMapCur'))}</li><li><i></i>${esc(U_('exMapOpen'))}</li></ul></nav>
<p class="note exkeys">${esc(U_('exKeys'))}</p>
<p class="exsr" id="exsr" role="status" aria-live="polite"></p>`;
    document.title = `${T('exQ', { i: pos + 1, n: Q.q.length })} · ${U_('exTitle')}`;
    clearInterval(timer); timer = setInterval(tick, 1000);
    const el = focus === 'keep' ? $('#exKeep') : focus === 'flag' ? $('#exFlag') : focus === 'opt' ? (V().querySelector('.exo [aria-checked="true"]') || $('#exh')) : $('#exh');
    if (el) el.focus({ preventScroll: true });
    if (confirming) $('#exConf').scrollIntoView({ block: 'nearest' });
  }

  function result() {
    screen = 'result'; clearInterval(timer);
    const Q = DATA(), r = core.grade(Q, A.ans), b = saveBest(r.p), used = Math.max(0, (A.t1 ?? A.end) - A.t0);
    V().dataset.i = ''; V().dataset.q = '';
    V().innerHTML = `<section class="exres"><header class="exh"><div class="crumb">${esc(U_('tabMock'))}</div><h1 id="exp" tabindex="-1">${esc(U_('exResult'))}</h1></header>
<p class="exscore"><b>${r.p}%</b><span>${esc(T('exScore', { c: r.c, n: r.n }))}</span></p>
<p class="exverdict ${r.pass ? 'ok' : 'bad'}" role="status">${esc(T(r.pass ? 'exPass' : 'exFail', { p: r.p, t: Q.pass }))}</p>
${A.timeup ? `<p class="extimeup">${esc(U_('exTimeUp'))}</p>` : ''}
<p class="exused">${esc(T('exUsed', { t: core.fmt(used) }))}</p><p class="exbest">${esc(T('exBest', { s: b }))}</p>
<div class="exact"><button type="button" class="pop go" id="exRetry">${esc(U_('exRetry'))}</button><button type="button" class="pop" id="exBack">${esc(U_('exBackStart'))}</button></div>
<h2>${esc(U_('exByMod'))}</h2>
<ul class="exbars">${r.mods.map(x => { const p = x.n ? Math.round(x.c / x.n * 100) : 0;
    return `<li><span>${modName(x.m)}</span><b>${x.c}/${x.n}</b><i style="--p:${p}%" class="${core.passed(x.c, x.n, Q.pass) ? 'ok' : 'bad'}"></i></li>`; }).join('')}</ul>
<h2>${esc(U_('exReview'))}</h2>
<ol class="exrev">${A.order.map(qi => { const q = Q.q[qi], t = tx(q), a = A.ans[qi], hit = a === q.ok;
    return `<li class="${hit ? 'ok' : 'bad'}"><p class="exrmod">${modName(q.m)}${A.flag[qi] ? ` <em>⚑ ${esc(U_('exMapFlag'))}</em>` : ''}</p><h3>${esc(t.q)}</h3>
<p><b>${esc(U_('exYour'))}:</b> ${a == null ? `<em>${esc(U_('exBlank'))}</em>` : esc(t.o[a])} <span class="exm" aria-hidden="true">${hit ? '✓' : '✗'}</span></p>${hit ? '' : `<p><b>${esc(U_('exCorrect'))}:</b> ${esc(t.o[q.ok])}</p>`}
<p class="exexp">${esc(t.e)}</p>${q.ref ? `<p><a href="${esc(q.ref)}" target="_blank" rel="noopener noreferrer">${esc(U_('exDoc'))} ↗</a></p>` : ''}</li>`; }).join('')}</ol></section>`;
    document.title = `${U_('exResult')} · ${U_('exTitle')}`;
    $('#exp').focus({ preventScroll: true });
  }

  /* ---------- actions ---------- */
  const go = k => { if (!A || A.done || k < 0 || k >= DATA().q.length) return; A.i = k; save(); confirming = false; runner('q'); window.scrollTo({ top: 0 }); };
  function pick(k) {
    if (!A || A.done || screen !== 'run' || confirming) return;
    const qi = qOf(A.i);
    if (k < 0 || k >= A.perm[qi].length) return;
    A.ans[qi] = A.perm[qi][k]; save(); runner('opt');
  }
  function flag() {
    if (!A || A.done || screen !== 'run' || confirming) return;
    const qi = qOf(A.i); A.flag[qi] = !A.flag[qi]; if (!A.flag[qi]) delete A.flag[qi];
    save(); runner('flag');
    $('#exsr').textContent = U_(A.flag[qi] ? 'exFlagged' : 'exFlag');
  }
  const ask = () => { if (!A || A.done || screen !== 'run') return; confirming = true; runner('keep'); };

  function bind() {
    if (bound) return; bound = true;
    V().addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.closest('.exo')) pick(+b.dataset.k);
      else if (b.closest('.exmap')) go(+b.dataset.g);
      else switch (b.id) {
        case 'exStart': begin(); break;
        case 'exContinue': confirming = false; runner('q'); break;
        case 'exPrev': go(A.i - 1); break;
        case 'exNext': A.i === DATA().q.length - 1 ? ask() : go(A.i + 1); break;
        case 'exFlag': flag(); break;
        case 'exFinish': ask(); break;
        case 'exKeep': confirming = false; runner('q'); break;
        case 'exYes': finish(); break;
        case 'exRetry': begin(); break;
        case 'exBack': A = null; write(ATTEMPT, null); startScreen(); $('#exp').focus({ preventScroll: true }); window.scrollTo({ top: 0 }); break;
      }
    });
    document.addEventListener('keydown', e => {
      if (!EXAM.active || screen !== 'run' || !A || A.done || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select')) return;
      if (confirming) { if (e.key === 'Escape') { e.preventDefault(); confirming = false; runner('q'); } return; }
      const n = '1234'.indexOf(e.key);
      if (n >= 0 && e.key.length === 1) { e.preventDefault(); pick(n); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(A.i + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(A.i - 1); }
      else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); flag(); }
    });
    document.addEventListener('visibilitychange', () => { if (EXAM.active && screen === 'run') tick(); });
  }

  const EXAM = {
    active: false,
    /** Opens the tab. A screen already shown (e.g. after a language switch) is drawn again in the new language. */
    open() {
      bind(); EXAM.active = true;
      if (!DATA()) {
        V().innerHTML = `<p class="exmsg" role="status">${esc(U_('exLoading'))}</p>`;
        K8S_load(['data/exam/course.js'], () => {
          if (!EXAM.active) return;
          if (DATA()) EXAM.open(); else V().innerHTML = `<p class="exmsg" role="alert">${esc(U_('exMissing'))}</p>`;
        });
        return;
      }
      if (screen === 'run' && A && !A.done) { runner('q'); return; }
      if (screen === 'result' && A && A.done) { result(); return; }
      A = stored();
      if (A && !A.done && core.timeUp(A, Date.now())) { finish(); return; }   // the deadline passed while the page was closed
      if (A && A.done) { result(); return; }
      startScreen();
    },
    close() { EXAM.active = false; clearInterval(timer); screen = null; A = null; confirming = false; },
  };
  window.EXAM = EXAM;
})();
