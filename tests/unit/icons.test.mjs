import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const geo = readFileSync(new URL('../../js/geometry.js', import.meta.url), 'utf8');
const scenes = readFileSync(new URL('../../data/scenes.js', import.meta.url), 'utf8');

const start = geo.indexOf('const IC={');
assert.ok(start >= 0, 'icon table "const IC={" not found');
const end = geo.indexOf('};', start);
const table = geo.slice(start, end);
const defined = new Set([...table.matchAll(/^(\w+):'/gm)].map(m => m[1]));

test('every ic used in scenes is defined in the icon table', () => {
  const used = new Set([...scenes.matchAll(/\bic:'(\w+)'/g)].map(m => m[1]));
  assert.ok(used.size > 0, 'no ic:\'x\' found in scenes');
  for (const n of used) assert.ok(defined.has(n), `icon "${n}" used in scenes but not defined`);
});

test('the nine new icons are defined with stroke-only fragments', () => {
  for (const n of ['cloud','router','bug','check','queue','key','gear','bucket','fn']) {
    assert.ok(defined.has(n), `icon "${n}" missing`);
    const m = table.match(new RegExp(`^${n}:'([^']*)'`, 'm'));
    assert.ok(m && m[1].startsWith('<'), `icon "${n}" has no SVG fragment`);
    assert.ok(!/fill=/.test(m[1]), `icon "${n}" should be stroke-only`);
  }
});

test('existing icons still defined', () => {
  for (const n of 'srv pod box svc web api db cal loop term gauge globe log user lock link shield'.split(' '))
    assert.ok(defined.has(n), `icon "${n}" missing`);
});

/* Coarse extent check (NOT a full SVG parser): walks path commands M L H V C S Q T A Z (abs + rel;
   arcs and curves use endpoints/control points only, so it can slightly over/under-estimate) and reads
   circle/ellipse/rect attributes. Ignores transform and stroke width. Catches off-centre or
   out-of-range icons such as a lopsided gear. */
function bbox(frag) {
  const pts = [];
  const add = (x, y) => pts.push([x, y]);
  for (const m of frag.matchAll(/<(circle|ellipse)\b([^>]*)>/g)) {
    const a = k => parseFloat((m[2].match(new RegExp(`\\b${k}="([^"]+)"`)) || [, '0'])[1]);
    const rx = m[1] === 'circle' ? a('r') : a('rx'), ry = m[1] === 'circle' ? a('r') : a('ry');
    add(a('cx') - rx, a('cy') - ry); add(a('cx') + rx, a('cy') + ry);
  }
  for (const m of frag.matchAll(/<rect\b([^>]*)>/g)) {
    const a = k => parseFloat((m[1].match(new RegExp(`\\b${k}="([^"]+)"`)) || [, '0'])[1]);
    add(a('x'), a('y')); add(a('x') + a('width'), a('y') + a('height'));
  }
  for (const m of frag.matchAll(/<path\b[^>]*\bd="([^"]*)"/g)) {
    let x = 0, y = 0, sx = 0, sy = 0;
    for (const seg of m[1].matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
      const c = seg[1], rel = c === c.toLowerCase(), C = c.toUpperCase();
      const nums = (seg[2].match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || []).map(Number);
      const per = {M:2,L:2,T:2,H:1,V:1,C:6,S:4,Q:4,A:7,Z:0}[C];
      if (C === 'Z') { x = sx; y = sy; continue; }
      for (let i = 0; i + per <= nums.length; i += per) {
        const n = nums.slice(i, i + per), ox = rel ? x : 0, oy = rel ? y : 0;
        if (C === 'H') x = ox + n[0];
        else if (C === 'V') y = oy + n[0];
        else {
          for (let j = 0; j + 1 < per && C !== 'A'; j += 2) add(ox + n[j], oy + n[j + 1]);
          x = ox + n[per - 2]; y = oy + n[per - 1];
        }
        add(x, y);
        if (C === 'M' && i === 0) { sx = x; sy = y; }
      }
    }
  }
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys)};
}

test('new icons stay within ~±11 and are roughly centred', () => {
  for (const n of ['cloud','router','bug','check','queue','key','gear','bucket','fn']) {
    const frag = table.match(new RegExp(`^${n}:'([^']*)'`, 'm'))[1];
    assert.ok(!/transform=/.test(frag), `icon "${n}" should not need a transform`);
    const b = bbox(frag);
    for (const v of [b.x0, b.x1, b.y0, b.y1]) assert.ok(Math.abs(v) <= 11, `icon "${n}" out of range: ${JSON.stringify(b)}`);
    assert.ok(Math.abs((b.x0 + b.x1) / 2) <= 2.5 && Math.abs((b.y0 + b.y1) / 2) <= 2.5, `icon "${n}" off-centre: ${JSON.stringify(b)}`);
  }
});
