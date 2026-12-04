// EN/KM parity: same key sets and the same shape (object keys, array lengths, step fields) in ui, kinds, lv, mods, mods2,
// labels, lessons, captions and every quiz question; no empty strings.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../tools/load.mjs';

const w0 = loadSite(['data/scenes.js']);
const quizIds = [...(w0.QUIZ_ORDER || []), ...(w0.QUIZ_ORDER_SOLUTIONS || [])];
const w = loadSite(['data/courses.js', 'data/scenes.js', 'i18n/labels.js', 'i18n/km.js', 'i18n/en.js',
  ...quizIds.map(id => `data/quiz/${id}.js`), 'data/exam/course.js']);

// Returns a list of differences in shape between a (English) and b (Khmer).
function shapeDiff(a, b, path = '') {
  const out = [];
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) return [`${path}: array vs non-array`];
    if (a.length !== b.length) return [`${path}: length ${a.length} vs ${b.length}`];
    a.forEach((x, i) => out.push(...shapeDiff(x, b[i], `${path}[${i}]`)));
  } else if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') return [`${path}: object vs ${typeof b}`];
    const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
    for (const k of ka) if (!kb.includes(k)) out.push(`${path}.${k}: missing in KM`);
    for (const k of kb) if (!ka.includes(k)) out.push(`${path}.${k}: missing in EN`);
    for (const k of ka) if (kb.includes(k)) out.push(...shapeDiff(a[k], b[k], `${path}.${k}`));
  } else if (typeof a !== typeof b) out.push(`${path}: ${typeof a} vs ${typeof b}`);
  else if (typeof a === 'string' && (!a.trim() || !b.trim())) out.push(`${path}: empty string`);
  return out;
}

for (const k of ['ui', 'kinds', 'lv', 'mods', 'mods2', 'lbl', 'les', 'cap']) {
  test(`EN and KM ${k} have the same shape`, () => {
    assert.ok(w.TXT.en[k] && w.TXT.km[k], `${k} missing`);
    assert.deepEqual(shapeDiff(w.TXT.en[k], w.TXT.km[k], k).slice(0, 20), []);
  });
}

test('every lesson has the same step count, captions and optional blocks in EN and KM', () => {
  for (const id of Object.keys(w.TXT.en.les)) {
    const a = w.TXT.en.les[id], b = w.TXT.km.les[id];
    assert.equal(a.steps.length, b.steps.length, id);
    assert.equal((w.TXT.en.cap[id] || []).length, (w.TXT.km.cap[id] || []).length, `${id} captions`);
  }
});

test('every quiz question has the same number of options and a valid answer in EN and KM', () => {
  for (const id of quizIds) {
    const q = w.COURSEQUIZ[id].q;
    assert.ok(q.length >= 5, id);
    for (const x of q) {
      assert.deepEqual(shapeDiff(x.en, x.km, `${x.id}`), []);
      assert.equal(x.en.o.length, x.km.o.length, x.id);
      assert.ok(x.ok >= 0 && x.ok < x.en.o.length, x.id);
    }
  }
});
