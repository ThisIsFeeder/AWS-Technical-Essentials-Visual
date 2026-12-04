// Certification path view: the pure helpers of js/certpath.js (window.CertPathCore), no browser needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../tools/load.mjs';

const w = loadSite(['data/certpath.js', 'js/certpath.js']);
const D = w.CERTPATH, C = w.CertPathCore;
const role = id => D.roles.find(r => r.id === id);

test('filterRoles: All returns every role in data order; a group returns only its roles', () => {
  assert.ok(C, 'window.CertPathCore is missing');
  assert.deepEqual([...C.filterRoles(D, 'all').map(r => r.id)], [...D.roles.map(r => r.id)]);
  for (const g of D.groups) {
    const got = C.filterRoles(D, g.id);
    assert.deepEqual([...got.map(r => r.id)], [...D.roles.filter(r => r.group === g.id).map(r => r.id)]);
    assert.ok(got.length > 0, g.id);
  }
  assert.deepEqual([...C.filterRoles(D, 'nonsense')].length, D.roles.length, 'unknown group falls back to All');
});

test('pathModel: keeps the data order, one divider before the first later entry, none when no later', () => {
  for (const r of D.roles) {
    const m = C.pathModel(D, r, 'en'), pills = m.filter(x => x.type === 'pill'), divs = m.filter(x => x.type === 'divider');
    assert.deepEqual([...pills.map(p => p.cert)], [...r.path.map(p => p.cert)], r.id);
    const fl = r.path.findIndex(p => p.kind === 'later');
    assert.equal(divs.length, fl >= 0 ? 1 : 0, r.id);
    if (fl >= 0) {
      const di = m.findIndex(x => x.type === 'divider');
      assert.equal(m[di + 1].cert, r.path[fl].cert, `${r.id}: divider directly before the first later`);
      assert.equal(di, fl, `${r.id}: divider index`);
      assert.ok(pills.slice(fl).every(p => p.later) && pills.slice(0, fl).every(p => !p.later));
    }
  }
});

test('pathModel: names are the data names (Latin), level and tags come from kind/rec/opt', () => {
  for (const r of D.roles) for (const lang of ['en', 'km']) {
    const names = new Map(D.certs.map(c => [c.id, c.en]));
    C.pathModel(D, r, lang).filter(x => x.type === 'pill').forEach(p => { assert.equal(p.name, names.get(p.cert), `${r.id}/${lang}: name`); assert.doesNotMatch(p.name, /[ក-៿]/, `${r.id}/${lang}: Latin`); });
  }
  const m = C.pathModel(D, role('solutions-architect'), 'km').filter(x => x.type === 'pill');
  assert.equal(m[0].name, 'AWS Certified Cloud Practitioner');
  assert.equal(m[0].level, 'foundational'); assert.deepEqual([...m[0].tags], ['optional']); assert.equal(m[0].dashed, true);
  assert.deepEqual([...m[1].tags], ['recommended']);
  assert.deepEqual([...m[2].tags], []); assert.equal(m[2].dashed, false);
  const de = C.pathModel(D, role('cloud-data-engineer'), 'en').filter(x => x.type === 'pill').find(p => p.cert === 'mle');
  assert.equal(de.later, true); assert.deepEqual([...de.tags], ['recommended']);
  const dv = C.pathModel(D, role('cloud-devops-engineer'), 'en').filter(x => x.type === 'pill').find(p => p.cert === 'cloudops');
  assert.equal(dv.later, true); assert.deepEqual([...dv.tags], ['optional']);
  assert.equal(dv.certTag, 'renamed');
});

test('pathModel: cert note and tag, language-aware, only on certs that have one', () => {
  const p = lang => C.pathModel(D, role('network-engineer'), lang).filter(x => x.type === 'pill').find(x => x.cert === 'net');
  assert.equal(p('en').certTag, 'retiring'); assert.match(p('en').note, /31 December 2026/);
  assert.match(p('km').note, /[ក-៿]/); assert.notEqual(p('km').note, p('en').note);
  const cp = C.pathModel(D, role('network-engineer'), 'en')[0];
  assert.equal(cp.certTag, null); assert.equal(cp.note, '');
});

test('tx picks the language text of an object with en/km parts', () => {
  assert.equal(C.tx({ en: 'a', km: 'b' }, 'km'), 'b'); assert.equal(C.tx({ en: 'a', km: 'b' }, 'en'), 'a');
  assert.equal(C.tx({ en: 'a' }, 'km'), 'a');
});

test('formatAsOf turns 2026-12 into a month and year in each language, Arabic digits', () => {
  assert.match(C.formatAsOf('2026-12', 'en'), /^December 2026$/);
  const km = C.formatAsOf('2026-12', 'km');
  assert.match(km, /[ក-៿]/); assert.match(km, /2026/); assert.doesNotMatch(km, /[០-៩]/);
});

test('unknown cert, level, group or missing path never throws; unknown cert shows its raw id', () => {
  const fake = { id: 'x', group: 'nope', en: { title: 'X', text: 't' }, path: [{ cert: 'cp', kind: 'step' }, { cert: 'ghost', kind: 'later', rec: true }] };
  const m = C.pathModel(D, fake, 'km');
  assert.equal(m.length, 3); assert.equal(m[1].type, 'divider');
  assert.equal(m[2].name, 'ghost'); assert.equal(m[2].level, ''); assert.equal(m[2].note, ''); assert.equal(m[2].certTag, null);
  assert.deepEqual([...m[2].tags], ['recommended']);
  assert.deepEqual([...C.pathModel(D, { id: 'y' }, 'en')], []);
  const D2 = { ...D, certs: [{ id: 'cp', level: 'bogus-level', en: 'Cert' }] };
  assert.equal(C.pathModel(D2, { path: [{ cert: 'cp', kind: 'step' }] }, 'en')[0].level, 'bogus-level');
  assert.equal(C.filterRoles(D, 'ghost-group').length, D.roles.length);
  assert.equal(C.tx(undefined, 'en'), ''); assert.equal(C.tx({ km: 'k' }, 'en'), '');
});
