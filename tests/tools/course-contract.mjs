// Contract for all courses. Pure functions: take the loaded site (window) and return failure messages
// (empty array = satisfied). Never throw on missing or malformed data.
import { readFileSync } from 'node:fs';
import { COURSES, MODULES, QUIZ_IDS } from './course-outline.mjs';
import { ROOT } from './load.mjs';

export const KINDS = ['context', 'problem', 'solution', 'concept', 'tradeoff', 'summary'];
export const ID_RE = /^[a-z][a-z0-9]*$/;
const KHMER = /[ក-៿]/;
const isStr = x => typeof x === 'string';
const arr = x => (Array.isArray(x) ? x : []);
const obj = x => (x && typeof x === 'object' ? x : {});
const J = JSON.stringify;

// Scenes with stub drawing helpers: only the structure matters here, not the drawing.
export function buildScenesResult(w) {
  try {
    const H = new Proxy({}, { get: () => () => [0, 0] });
    return { S: obj(w.buildScenes(H)), err: null };
  } catch (e) {
    return { S: {}, err: typeof (w && w.buildScenes) === 'function' ? (e && e.message ? e.message : String(e)) : null };
  }
}
export function buildScenesFor(w) {
  return buildScenesResult(w).S;
}
export function readRefs() {
  try { return readFileSync(`${ROOT}/docs/course-references.md`, 'utf8'); } catch (e) { return ''; }
}

export const OUTLINE_IDS = MODULES.flatMap(m => m.lessons.map(l => l.id));

// ctx = { S, refs } may be supplied (synthetic data); otherwise derived from w and the repo.
export function lessonFailures(w, lesson, moduleIndex, ctx = {}, course = COURSES[0]) {
  const f = [];
  const need = (ok, msg) => { if (!ok) f.push(msg); };
  const { id, title, min, max, demo } = lesson;
  const built = ctx.S ? { S: ctx.S, err: null } : buildScenesResult(w);
  const S = built.S;
  if (built.err) f.push(`buildScenes threw: ${built.err}`);
  const refs = isStr(ctx.refs) ? ctx.refs : readRefs();
  need(ID_RE.test(id), `${id}: id must match /^[a-z][a-z0-9]*$/ (lowercase letters/digits, no hyphen or uppercase)`);
  need(arr(w[course.lessonsKey]).includes(id), `${id}: missing from ${course.lessonsKey}`);
  const inRange = n => Number.isInteger(n) && n >= min && n <= max;
  const counts = {};

  const sc = S[id];
  if (!sc) f.push(`${id}: missing from scenes (data/scenes.js)`);
  else {
    need(sc.mod === moduleIndex, `${id}: scene mod is ${J(sc.mod)}, expected ${moduleIndex}`);
    need(sc.lvl === course.lvl, `${id}: scene lvl is ${J(sc.lvl)}, expected ${J(course.lvl)}`);
    need(Number.isInteger(sc.min) && sc.min >= 3 && sc.min <= 25, `${id}: scene min is ${J(sc.min)}, expected an integer 3-25`);
    if (!Array.isArray(sc.steps)) f.push(`${id}: scene has no steps array`);
    else {
      counts.scenes = sc.steps.length;
      sc.steps.forEach((st, i) => need(st && KINDS.includes(st.k), `${id} scene step ${i + 1}: k is ${J(st && st.k)}, expected one of ${KINDS.join('|')}`));
    }
  }

  const TX = {};
  for (const lang of ['en', 'km']) {
    const T = obj(obj(w.TXT)[lang]);
    const P = `${lang}.${id}`;
    const tx = obj(T.les)[id];
    const cap = obj(T.cap)[id];
    if (!tx) f.push(`${P}: missing from TXT.${lang}.les`);
    else TX[lang] = tx;
    if (!Array.isArray(cap)) f.push(`${P}: missing from TXT.${lang}.cap`);
    else counts[`${lang} cap`] = cap.length;
    if (tx && Array.isArray(tx.steps)) counts[`${lang} steps`] = tx.steps.length;
    else if (tx) f.push(`${P}: steps missing`);
  }

  // step counts: within the table's range and equal everywhere
  const keys = Object.keys(counts);
  if (keys.length) {
    const vals = keys.map(k => counts[k]);
    need(vals.every(v => v === vals[0]), `${id}: step counts differ (${keys.map(k => `${k} ${counts[k]}`).join(', ')})`);
    keys.forEach(k => need(inRange(counts[k]), `${id}: ${k} has ${counts[k]} steps, expected ${min}-${max}`));
  }

  const en = TX.en;
  if (en) need(en.t === title, `en.${id}: t is ${J(en.t)}, expected ${J(title)}`);
  for (const lang of ['en', 'km']) {
    const tx = TX[lang];
    if (!tx) continue;
    const P = `${lang}.${id}`;
    need(Array.isArray(tx.goals) && tx.goals.length >= 4, `${P}: goals has ${Array.isArray(tx.goals) ? tx.goals.length : 'none'}, need >= 4`);
    need(Array.isArray(tx.ml) && tx.ml.length > 0, `${P}: ml missing or empty`);
    if (lang === 'en') {
      need(isStr(tx.lede) && tx.lede.trim(), `${P}: lede missing or empty`);
    } else {
      if (en && Array.isArray(en.ml) && Array.isArray(tx.ml)) need(tx.ml.length === en.ml.length, `${P}: ml has ${tx.ml.length} items, en has ${en.ml.length}`);
      need(KHMER.test(isStr(tx.t) ? tx.t : ''), `${P}: t has no Khmer text`);
      need(KHMER.test(isStr(tx.lede) ? tx.lede : ''), `${P}: lede has no Khmer text`);
      if (en) {
        need(tx.t !== en.t, `${P}: t equals the English string`);
        need(tx.lede !== en.lede, `${P}: lede equals the English string`);
      }
    }
    arr(tx.steps).forEach((raw, i) => {
      const st = obj(raw);
      const q = `${P} step ${i + 1}`;
      need(isStr(st.n) && st.n.trim(), `${q}: n missing`);
      need(isStr(st.h) && st.h.trim(), `${q}: h missing`);
      need(st.chg, `${q}: chg missing`);
      need(Array.isArray(st.p) && st.p.length >= 1 && st.p.length <= 2, `${q}: p has ${Array.isArray(st.p) ? st.p.length : 'none'} paragraphs, need 1-2`);
      if (Array.isArray(tx.ml)) need(Array.isArray(st.m) && st.m.length === tx.ml.length, `${q}: m has ${Array.isArray(st.m) ? st.m.length : 'none'} items, ml has ${tx.ml.length}`);
      if (lang === 'en') need(isStr(st.n) && st.n.length <= 16, `${q}: n ${J(st.n)} is longer than 16 chars`);
      else {
        const es = obj(arr(en && en.steps)[i]);
        need(KHMER.test(isStr(st.h) ? st.h : ''), `${q}: h has no Khmer text`);
        if (es.h !== undefined) need(st.h !== es.h, `${q}: h equals the English string`);
        if (Array.isArray(es.p) && Array.isArray(st.p)) need(st.p.length === es.p.length, `${q}: p has ${st.p.length} paragraphs, en has ${es.p.length}`);
        arr(st.p).forEach((p, j) => {
          need(KHMER.test(isStr(p) ? p : ''), `${q}: p[${j}] has no Khmer text`);
          if (Array.isArray(es.p)) need(p !== es.p[j], `${q}: p[${j}] equals the English string`);
        });
      }
    });
  }

  if (demo) {
    const n = arr(en && en.steps).filter(s => s && isStr(s.n) && s.n.startsWith('Demo')).length;
    need(n >= 3, `en.${id}: demo lesson has ${n} steps whose n starts with "Demo", need >= 3`);
  }

  const sec = refs.split(/^## /m).find(s => s.split('\n')[0].trim() === id);
  if (!sec) f.push(`${id}: docs/course-references.md has no "## ${id}" section`);
  else need((sec.match(/https:\/\//g) || []).length >= 2, `${id}: references section needs >= 2 https:// links`);
  return f;
}

export function registryFailures(w, ctx = {}, course = COURSES[0]) {
  const f = [];
  const built = ctx.S ? { S: ctx.S, err: null } : buildScenesResult(w);
  const S = built.S;
  if (built.err) f.push(`buildScenes threw: ${built.err}`);
  const outlineIds = course.modules.flatMap(m => m.lessons.map(l => l.id));
  const order = Array.isArray(w[course.lessonsKey]) ? w[course.lessonsKey] : null;
  if (!order) f.push(`${course.lessonsKey} is missing or not an array`);
  else if (J(order) !== J(outlineIds)) {
    const missing = outlineIds.filter(i => !order.includes(i)), extra = order.filter(i => !outlineIds.includes(i));
    f.push(`${course.lessonsKey} has ${order.length} ids, expected ${outlineIds.length} in outline order; missing: ${missing.join(', ') || 'none'}; unexpected: ${extra.join(', ') || 'none'}${!missing.length && !extra.length ? '; order differs' : ''}`);
  }
  const chk = (where, ids) => ids.forEach(i => { if (!ID_RE.test(i)) f.push(`${where}: id ${J(i)} must match /^[a-z][a-z0-9]*$/ (lowercase letters/digits, no hyphen or uppercase)`); });
  chk(course.lessonsKey, arr(order));
  chk('scenes', Object.keys(S));

  // Validate data/courses.js registry entry when loaded
  const reg = obj(w.COURSES)[course.id];
  if (!reg) f.push(`COURSES.${course.id} is missing (data/courses.js)`);
  else {
    for (const k of ['tab', 'modsKey', 'lessonsKey', 'quizzesKey']) {
      if (reg[k] !== course[k]) f.push(`COURSES.${course.id}.${k} is ${J(reg[k])}, expected ${J(course[k])}`);
    }
    if (!Array.isArray(w.COURSE_LIST) || !w.COURSE_LIST.some(c => c && c.id === course.id)) {
      f.push(`COURSE_LIST does not include ${course.id}`);
    }
  }

  // Cross-course uniqueness check when multiple courses exist on window
  // (reported once, from the first course's call, not once per course)
  if (course === COURSES[0]) {
    const seen = new Set();
    for (const c of COURSES) {
      for (const i of arr(w[c.lessonsKey])) {
        if (seen.has(i)) f.push(`duplicate lesson id across courses: ${J(i)}`);
        seen.add(i);
      }
    }
  }

  for (const lang of ['en', 'km']) {
    const T = obj(obj(w.TXT)[lang]);
    if (!w.TXT || !w.TXT[lang]) { f.push(`TXT.${lang} is missing`); continue; }
    chk(`TXT.${lang}.les`, Object.keys(obj(T.les)));
    chk(`TXT.${lang}.cap`, Object.keys(obj(T.cap)));
    const mods = T[course.modsKey];
    if (!Array.isArray(mods) || mods.length !== course.modules.length) { f.push(`TXT.${lang}.${course.modsKey} has ${Array.isArray(mods) ? mods.length : 'no'} entries, expected ${course.modules.length}`); continue; }
    course.modules.forEach((m, i) => {
      const n = mods[i];
      if (lang === 'en') { if (n !== m.name) f.push(`en.${course.modsKey}[${i}] is ${J(n)}, expected ${J(m.name)}`); }
      else {
        if (!isStr(n) || !KHMER.test(n)) f.push(`km.${course.modsKey}[${i}] ${J(n)} has no Khmer text`);
        if (/AWS|Amazon Web Services/.test(m.name) && !(isStr(n) && n.includes('AWS'))) f.push(`km.${course.modsKey}[${i}] ${J(n)} must contain the Latin word "AWS"`);
      }
    });
  }
  const qo = w[course.quizzesKey];
  if (qo === undefined) f.push(`window.${course.quizzesKey} is not defined (expected ${J(course.quizIds)})`);
  else if (J(qo) !== J(course.quizIds)) f.push(`${course.quizzesKey} is ${J(qo)}, expected ${J(course.quizIds)}`);
  return f;
}
