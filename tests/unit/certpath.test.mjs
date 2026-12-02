// Certification path: data contract of data/certpath.js (window.CERTPATH).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../tools/load.mjs';

const w = loadSite(['data/certpath.js']);
const D = w.CERTPATH;
const KHMER = /[ក-៿]/;
const KINDS = ['step', 'optional', 'recommended', 'later'];
const RANK = { foundational: 0, associate: 1, professional: 2, specialty: 2 };
const uniq = a => new Set(a).size === a.length;

test('CERTPATH loads with the agreed top-level shape and sources', () => {
  assert.ok(D, 'window.CERTPATH is missing');
  assert.equal(D.asOf, '2026-12');
  assert.match(D.poster, /^https:\/\//);
  assert.match(D.official, /^https:\/\//);
  for (const k of ['levels', 'certs', 'start', 'groups', 'roles', 'notes']) assert.ok(Array.isArray(D[k]) && D[k].length, k);
  assert.deepEqual(JSON.parse(JSON.stringify(D.levels.map(l => l.id))), ['foundational', 'associate', 'professional', 'specialty']);
});

test('at least 16 roles (all roles of the poster)', () => {
  assert.ok(D.roles.length >= 16, `roles: ${D.roles.length}`);
  assert.equal(D.start.length, 3);
  assert.equal(D.groups.length, 8);
});

test('ids are unique and references resolve', () => {
  assert.ok(uniq(D.roles.map(r => r.id)), 'role ids');
  assert.ok(uniq(D.certs.map(c => c.id)), 'cert ids');
  assert.ok(uniq(D.groups.map(g => g.id)), 'group ids');
  assert.ok(uniq(D.start.map(s => s.id)), 'start ids');
  const certs = new Map(D.certs.map(c => [c.id, c]));
  const groups = new Set(D.groups.map(g => g.id)), levels = new Set(D.levels.map(l => l.id));
  D.certs.forEach(c => assert.ok(levels.has(c.level), `${c.id}: level`));
  for (const r of D.roles) {
    assert.ok(groups.has(r.group), `${r.id}: group`);
    r.path.forEach(p => assert.ok(certs.has(p.cert), `${r.id}: cert ${p.cert}`));
  }
});

test('paths: >= 2 entries, start foundational or associate, valid kinds, levels never go backwards across steps, no repeats', () => {
  const certs = new Map(D.certs.map(c => [c.id, c]));
  for (const r of D.roles) {
    assert.ok(r.path.length >= 2, `${r.id}: >= 2 entries`);
    assert.ok(['foundational', 'associate'].includes(certs.get(r.path[0].cert).level), `${r.id}: first entry level`);
    r.path.forEach(p => assert.ok(KINDS.includes(p.kind), `${r.id}: kind ${p.kind}`));
    assert.ok(uniq(r.path.map(p => p.cert)), `${r.id}: repeated cert`);
    let prev = 0;
    for (const p of r.path.filter(p => p.kind === 'step')) {
      const rk = RANK[certs.get(p.cert).level];
      assert.ok(rk >= prev, `${r.id}: level goes backwards at ${p.cert}`);
      prev = rk;
    }
    assert.ok(r.path.some(p => p.kind === 'step'), `${r.id}: has a step`);
    // "later" entries come after the divider: after every step, and once one appears everything after it is later too
    const firstLater = r.path.findIndex(p => p.kind === 'later');
    if (firstLater >= 0) {
      assert.ok(r.path.slice(firstLater).every(p => p.kind === 'later'), `${r.id}: entry after the divider that is not later`);
      assert.ok(r.path.slice(0, firstLater).some(p => p.kind === 'step'), `${r.id}: later without a step before it`);
    }
    for (const p of r.path) {
      for (const f of ['rec', 'opt']) if (f in p) {
        assert.equal(p[f], true, `${r.id}: ${f} must be true when present`);
        assert.equal(p.kind, 'later', `${r.id}: ${f} is only used with later`);
      }
      assert.ok(!(p.rec && p.opt), `${r.id}: rec and opt together`);
    }
  }
});

test('texts: every EN and KM string non-empty; KM has Khmer and differs from EN', () => {
  const ne = (s, m) => assert.ok(typeof s === 'string' && s.trim(), m);
  D.levels.forEach(l => { ne(l.en, l.id); ne(l.km, l.id); assert.match(l.km, KHMER, `${l.id}: KM`); });
  D.groups.forEach(g => { ne(g.en, g.id); ne(g.km, g.id); });
  D.certs.forEach(c => { ne(c.en, c.id); ne(c.km === undefined ? c.en : c.km, c.id); });
  for (const x of [...D.roles, ...D.start]) {
    for (const f of ['title', 'text']) {
      ne(x.en[f], `${x.id} en ${f}`); ne(x.km[f], `${x.id} km ${f}`);
      assert.match(x.km[f], KHMER, `${x.id} km ${f}: Khmer`);
      assert.notEqual(x.km[f], x.en[f], `${x.id} ${f}: KM differs`);
    }
  }
  D.groups.forEach(g => assert.match(g.km, KHMER, `${g.id}: KM`));
});

test('notes have a https source and text; no image fields anywhere', () => {
  D.notes.forEach((n, i) => { assert.match(n.source, /^https:\/\//, `note ${i}`); assert.ok(n.en && n.en.trim(), `note ${i}: en`); });
  const s = JSON.stringify(D);
  assert.doesNotMatch(s, /"(img|image|icon|badge|logo|svg)"\s*:/i);
  assert.doesNotMatch(s, /\.(png|jpe?g|svg|gif|webp)\b/i);
});

test('rec and opt flags: Data Engineer MLE is later+recommended, DevOps CloudOps is later+optional', () => {
  const role = id => D.roles.find(r => r.id === id), ent = (r, c) => role(r).path.find(p => p.cert === c);
  assert.equal(ent('cloud-data-engineer', 'mle').kind, 'later');
  assert.equal(ent('cloud-data-engineer', 'mle').rec, true);
  assert.equal(ent('cloud-devops-engineer', 'cloudops').kind, 'later');
  assert.equal(ent('cloud-devops-engineer', 'cloudops').opt, true);
});

test('retired certifications are not offered; renamed/retiring certs carry notes (EN and KM)', () => {
  const retired = ['sysops', 'sysopsadmin', 'datanalytics', 'dataanalytics', 'database', 'mlspecialty', 'mls', 'das', 'dbs'];
  D.certs.forEach(c => assert.ok(!retired.includes(c.id), `retired cert id ${c.id}`));
  D.certs.forEach(c => assert.doesNotMatch(c.en, /SysOps Administrator - Associate$|Machine Learning - Specialty|Data Analytics - Specialty|Database - Specialty/, c.id));
  for (const c of D.certs) {
    if (c.tag === undefined && c.note === undefined) continue;
    assert.ok(['retiring', 'renamed'].includes(c.tag), `${c.id}: tag`);
    assert.ok(c.note && c.note.trim(), `${c.id}: note`);
    assert.match(c.noteKm || '', KHMER, `${c.id}: noteKm`);
  }
  const net = D.certs.find(c => c.id === 'net');
  assert.equal(net.tag, 'retiring'); assert.match(net.note, /Retiring/);
  assert.equal(D.certs.find(c => c.id === 'cloudops').tag, 'renamed');
});

test('KM labels differ from EN for levels, groups and notes; notes never say AWS "suggests"', () => {
  D.levels.forEach(l => assert.notEqual(l.km, l.en, `level ${l.id}`));
  D.groups.forEach(g => assert.notEqual(g.km, g.en, `group ${g.id}`));
  D.notes.forEach((n, i) => { assert.match(n.km || '', KHMER, `note ${i}: KM`); assert.notEqual(n.km, n.en, `note ${i}`); assert.doesNotMatch(n.en, /suggests/i, `note ${i}`); });
});
