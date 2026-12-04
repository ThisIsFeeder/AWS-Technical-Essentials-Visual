// Course mock exam: data contract (data/exam/course.js) and the pure helpers of js/exam.js (window.ExamCore).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../tools/load.mjs';

const w = loadSite(['data/exam/course.js', 'js/exam.js']);
const Q = w.COURSEEXAM, C = w.ExamCore;
const KHMER = /[ក-៿]/;

test('exam header: 40 questions, 60 minutes, 70% pass, module plan 8/9/4/5/5/7/2', () => {
  assert.ok(Q, 'window.COURSEEXAM is missing');
  assert.equal(Q.id, 'course'); assert.equal(Q.minutes, 60); assert.equal(Q.pass, 70);
  assert.equal(Q.q.length, 40);
  assert.deepEqual(JSON.parse(JSON.stringify(Q.modules)), [0, 1, 2, 3, 4, 5, 6].map((m, i) => ({ m, n: [8, 9, 4, 5, 5, 7, 2][i] })));
});

test('per-module counts match the plan; ids unique; module index 0-6', () => {
  assert.equal(new Set(Q.q.map(x => x.id)).size, 40);
  for (const { m, n } of Q.modules) assert.equal(Q.q.filter(x => x.m === m).length, n, `module ${m}`);
  Q.q.forEach(x => assert.ok(Number.isInteger(x.m) && x.m >= 0 && x.m <= 6, `${x.id}: m`));
});

test('every question follows the contract (EN and KM)', () => {
  for (const q of Q.q) {
    assert.ok(Number.isInteger(q.ok) && q.ok >= 0 && q.ok <= 3, `${q.id}: ok 0-3`);
    assert.match(q.ref, /^https:\/\//, `${q.id}: ref`);
    for (const lg of ['en', 'km']) {
      const t = q[lg];
      assert.ok(t.q && t.q.trim(), `${q.id} ${lg}: question`);
      assert.equal(t.o.length, 4, `${q.id} ${lg}: 4 options`);
      t.o.forEach(o => assert.ok(typeof o === 'string' && o.trim(), `${q.id} ${lg}: empty option`));
      assert.equal(new Set(t.o.map(o => o.trim())).size, 4, `${q.id} ${lg}: distinct options`);
    }
    assert.ok(q.en.e.length >= 40, `${q.id}: EN explanation >= 40 chars`);
    assert.match(q.km.q, KHMER, `${q.id}: KM question has Khmer`);
    assert.match(q.km.e, KHMER, `${q.id}: KM explanation has Khmer`);
    assert.notEqual(q.km.e, q.en.e, `${q.id}: KM differs from EN`);
  }
});

test('correct answers are spread: each position holds 6 to 14 of the 40', () => {
  for (let p = 0; p < 4; p++) {
    const n = Q.q.filter(x => x.ok === p).length;
    assert.ok(n >= 6 && n <= 14, `position ${p} holds ${n}`);
  }
});

test('answer length is no giveaway: the correct option is the longest in at most 35% of the questions (EN and KM)', () => {
  for (const lg of ['en', 'km']) {
    const longest = Q.q.filter(q => { const L = q[lg].o.map(o => [...o].length); return L[q.ok] >= Math.max(...L); });
    assert.ok(longest.length <= Math.floor(0.35 * Q.q.length), `${lg}: the correct option is the longest in ${longest.length} of ${Q.q.length}: ${longest.map(q => q.id).join(', ')}`);
  }
});

test('no draft placeholders are left in the questions', () => {
  const txt = JSON.stringify(Q.q);
  assert.doesNotMatch(txt, /Draft|ព្រាង/);
});

test('grade: counts right answers, unanswered are wrong, and splits by module', () => {
  const ans = {}; Q.q.forEach((q, i) => { if (i < 10) ans[i] = q.ok; else if (i < 20) ans[i] = (q.ok + 1) % 4; });
  const r = C.grade(Q, ans);
  assert.equal(r.c, 10); assert.equal(r.n, 40); assert.equal(r.p, 25);
  assert.equal(r.mods.length, 7);
  assert.equal(r.mods.reduce((s, x) => s + x.n, 0), 40);
  assert.equal(r.mods.reduce((s, x) => s + x.c, 0), 10);
  r.mods.forEach((x, m) => assert.equal(x.n, Q.modules[m].n));
  assert.equal(C.unanswered(Q, ans), 20);
});

test('pass boundary: 28/40 passes, 27/40 fails (70%)', () => {
  const at = k => { const a = {}; Q.q.forEach((q, i) => { a[i] = i < k ? q.ok : (q.ok + 1) % 4; }); return C.grade(Q, a); };
  assert.equal(at(28).pass, true); assert.equal(at(28).p, 70);
  assert.equal(at(27).pass, false);
  assert.equal(at(40).pass, true); assert.equal(at(0).pass, false);
  assert.equal(C.passed(28, 40, 70), true); assert.equal(C.passed(27, 40, 70), false);
});

test('shuffle mapping is a permutation and keeps the correct answer', () => {
  for (const rnd of [Math.random, () => 0, () => 0.999]) {
    const m = C.shuffleMap(4, rnd);
    assert.deepEqual([...m].sort(), [0, 1, 2, 3].map(Number));
  }
  const a = C.newAttempt(Q, 1000);
  assert.equal(a.order.length, 40); assert.deepEqual([...a.order].sort((x, y) => x - y), [...Array(40).keys()]);
  Q.q.forEach((q, qi) => {
    assert.deepEqual([...a.perm[qi]].sort(), [0, 1, 2, 3]);
    const shown = a.perm[qi].indexOf(q.ok);              // position where the right option is displayed
    assert.equal(C.isRight(q, a.perm[qi], shown), true);
    assert.equal(C.isRight(q, a.perm[qi], (shown + 1) % 4), false);
  });
});

test('timer arithmetic: deadline from timestamps, remaining time, time-up', () => {
  const a = C.newAttempt(Q, 1_000_000);
  assert.equal(a.t0, 1_000_000); assert.equal(a.end, 1_000_000 + 60 * 60000);
  assert.equal(C.remaining(a, 1_000_000), 3_600_000);
  assert.equal(C.remaining(a, 1_000_000 + 59 * 60000), 60000);
  assert.equal(C.remaining(a, a.end + 5000), 0);
  assert.equal(C.timeUp(a, a.end - 1), false); assert.equal(C.timeUp(a, a.end), true);
  assert.equal(C.fmt(3_600_000), '60:00'); assert.equal(C.fmt(65_400), '1:05'); assert.equal(C.fmt(-5), '0:00');
});

test('remaining time never exceeds the full time, even if the clock moves backwards', () => {
  const a = C.newAttempt(Q, 1_000_000);
  assert.equal(C.remaining(a, 1_000_000 - 600_000), 3_600_000);          // clock 10 minutes behind the start
  assert.equal(C.remaining(a, 0), 3_600_000);
  assert.equal(C.remaining(a, 1_000_000 + 1_000), 3_599_000);
});

test('stored attempts: a good one is kept; corrupt, out-of-range or wrong-length ones return null (start fresh)', () => {
  const good = () => JSON.parse(JSON.stringify(C.newAttempt(Q, 5000)));
  assert.ok(C.validAttempt(Q, good()));
  const g = good(); g.ans[3] = 2; g.flag[4] = true; assert.ok(C.validAttempt(Q, g));
  const bad = [
    null, undefined, 'x', 7, [], {},
    (a => { a.ans[0] = 9; return a; })(good()),
    (a => { a.ans[40] = 1; return a; })(good()),
    (a => { a.ans.x = 1; return a; })(good()),
    (a => { a.flag[99] = true; return a; })(good()),
    (a => { a.order.pop(); return a; })(good()),
    (a => { a.order[1] = a.order[0]; return a; })(good()),
    (a => { a.order[0] = 40; return a; })(good()),
    (a => { a.perm[2] = [0, 1, 2]; return a; })(good()),
    (a => { a.perm[2] = [0, 0, 1, 2]; return a; })(good()),
    (a => { a.perm.pop(); return a; })(good()),
    (a => { a.ans = []; return a; })(good()),
    (a => { a.i = 40; return a; })(good()),
    (a => { a.end = a.t0; return a; })(good()),
    (a => { a.t0 = 'now'; return a; })(good()),
    (a => { a.id = 'other'; return a; })(good()),
    (a => { a.done = true; return a; })(good()),
  ];
  bad.forEach((a, i) => assert.equal(C.validAttempt(Q, a), null, `case ${i}`));
});
