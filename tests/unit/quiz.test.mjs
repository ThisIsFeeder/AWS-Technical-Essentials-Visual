// Knowledge-check data contract (every id in QUIZ_ORDER and QUIZ_ORDER_SOLUTIONS) + the pure helpers of js/quiz.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../tools/load.mjs';

const scenes = loadSite(['data/scenes.js']);
const essIds = scenes.QUIZ_ORDER || [];
const solIds = scenes.QUIZ_ORDER_SOLUTIONS || [];
const ids = [...essIds, ...solIds];
const w = loadSite(['data/scenes.js', ...ids.map(id => `data/quiz/${id}.js`), 'data/exam/course.js', 'js/quiz.js']);
const KHMER = /[ក-៿]/;

test('QUIZ_ORDER lists valid check ids m1..m7, s1..s4 or final only, no duplicates', () => {
  assert.ok(Array.isArray(essIds) && essIds.length > 0);
  assert.equal(new Set(ids).size, ids.length);
  essIds.forEach(id => assert.match(id, /^(m[1-7]|final)$/));
  solIds.forEach(id => assert.match(id, /^s[1-4]$/));
});

test('question ids across all quizzes are unique', () => {
  const all = ids.flatMap(id => (w.COURSEQUIZ[id]?.q || []).map(q => q.id));
  assert.equal(new Set(all).size, all.length, 'duplicate question id across quizzes');
});

test('no draft placeholders remain in COURSEQUIZ', () => {
  assert.doesNotMatch(JSON.stringify(w.COURSEQUIZ), /Draft|ព្រាង/);
});

test('normalized EN question prompts are unique across COURSEQUIZ and COURSEEXAM', () => {
  const quizPrompts = ids.flatMap(id => (w.COURSEQUIZ[id]?.q || []).map(q => q.en.q.trim().toLowerCase()));
  const examPrompts = (w.COURSEEXAM?.q || []).map(q => q.en.q.trim().toLowerCase());
  const allPrompts = [...quizPrompts, ...examPrompts];
  assert.ok(examPrompts.length > 0, 'COURSEEXAM questions should be loaded');
  assert.equal(new Set(allPrompts).size, allPrompts.length, 'duplicate EN question prompt across quizzes and mock exam');
});

for (const id of ids) {
  test(`knowledge check ${id} follows the contract`, () => {
    const Q = w.COURSEQUIZ && w.COURSEQUIZ[id];
    const wantLen = id === 'final' ? 15 : 5;
    const wantMod = id === 'final' ? -1 : +id.slice(1) - 1;
    assert.ok(Q, `COURSEQUIZ.${id} is missing`);
    assert.equal(Q.id, id);
    assert.equal(Q.module, wantMod);
    assert.equal(Q.q.length, wantLen);
    assert.equal(new Set(Q.q.map(x => x.id)).size, wantLen, 'question ids must be unique');
    for (const q of Q.q) {
      assert.ok(Number.isInteger(q.ok) && q.ok >= 0 && q.ok <= 3, `${q.id}: ok must be an integer 0-3`);
      assert.match(q.ref, /^https:\/\/(docs\.aws\.amazon\.com|aws\.amazon\.com)\//, `${q.id}: ref must be on docs.aws.amazon.com or aws.amazon.com`);
      for (const lg of ['en', 'km']) {
        const t = q[lg];
        assert.ok(t.q && t.q.trim(), `${q.id} ${lg}: question text`);
        assert.equal(t.o.length, 4, `${q.id} ${lg}: 4 options`);
        t.o.forEach(o => assert.ok(typeof o === 'string' && o.trim(), `${q.id} ${lg}: option empty`));
        assert.equal(new Set(t.o.map(o => o.trim())).size, 4, `${q.id} ${lg}: options must be distinct`);
      }
      assert.ok(q.en.e.length >= 40, `${q.id}: EN explanation >= 40 chars`);
      assert.ok(q.km.e.length >= 40, `${q.id}: KM explanation >= 40 chars`);
      assert.match(q.km.e, KHMER, `${q.id}: KM explanation needs Khmer characters`);
      assert.notEqual(q.km.e, q.en.e, `${q.id}: KM explanation must differ from EN`);
      assert.match(q.km.q, KHMER, `${q.id}: KM question needs Khmer characters`);
      assert.notEqual(JSON.stringify(q.km.o), JSON.stringify(q.en.o), `${q.id}: KM options must differ from EN`);
      assert.ok(q.km.o.some(o => KHMER.test(o)), `${q.id}: KM options need Khmer characters`);
    }
    assert.ok(new Set(Q.q.map(x => x.ok)).size >= 3, `${id}: correct answers must span at least 3 positions`);
  });
}

test('shuffleMap is a permutation, deterministic for a given rnd, and varies with rnd', () => {
  const C = w.QuizCore;
  assert.ok(C, 'window.QuizCore is missing');
  const seq = a => { let i = 0; return () => a[i++ % a.length]; };
  const p = C.shuffleMap(4, seq([0.1, 0.9, 0.4]));
  assert.deepEqual([...p].sort(), [0, 1, 2, 3]);
  assert.deepEqual(C.shuffleMap(4, seq([0.1, 0.9, 0.4])), p);
  const seen = new Set();
  for (let k = 0; k < 200; k++) seen.add(C.shuffleMap(4).join());
  assert.ok(seen.size > 6, 'shuffle should produce many orders');
});

test('isRight keeps the graded answer attached to the right option after shuffling', () => {
  const C = w.QuizCore;
  const q = { ok: 2 };
  for (let k = 0; k < 100; k++) {
    const perm = C.shuffleMap(4);
    const shownCorrect = perm.indexOf(2);
    assert.equal(perm[shownCorrect], 2);
    perm.forEach((_, shown) => assert.equal(C.isRight(q, perm, shown), shown === shownCorrect));
  }
});

test('score counts right answers and the 80% rule marks a check done', () => {
  const C = w.QuizCore;
  const Q = { q: [{ ok: 0 }, { ok: 1 }, { ok: 2 }, { ok: 3 }, { ok: 0 }] };
  assert.deepEqual({ ...C.score(Q, { 0: 0, 1: 1, 2: 2, 3: 3, 4: 0 }) }, { c: 5, n: 5, p: 100 });
  assert.equal(C.score(Q, { 0: 0, 1: 1, 2: 2, 3: 3, 4: 1 }).p, 80);
  assert.equal(C.score(Q, { 0: 0, 1: 1, 2: 2 }).p, 60);
  assert.equal(C.passed(80), true);
  assert.equal(C.passed(79), false);
  assert.equal(C.passed(C.score(Q, { 0: 0, 1: 1, 2: 2, 3: 3, 4: 1 }).p), true);
  assert.equal(C.passed(C.score(Q, { 0: 0, 1: 1, 2: 2 }).p), false);
});

test('module of a check id and its done key', () => {
  const C = w.QuizCore;
  assert.equal(C.moduleOf('m1'), 0);
  assert.equal(C.moduleOf('m7'), 6);
  assert.equal(C.moduleOf('s1'), 0);
  assert.equal(C.moduleOf('s4'), 3);
  assert.equal(C.moduleOf('final'), -1);
  assert.equal(C.doneKey('m3'), 'kc-m3');
  assert.equal(C.doneKey('s2'), 'kc-s2');
  assert.equal(C.doneKey('final'), 'kc-final');
});
