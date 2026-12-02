// Contract for all courses. Essentials is green; Creating Cloud Solutions turns green batch by batch (Tasks 4-10).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../tools/load.mjs';
import { COURSES } from '../tools/course-outline.mjs';
import { lessonFailures, registryFailures } from '../tools/course-contract.mjs';

const w = loadSite(['data/courses.js', 'data/scenes.js', 'i18n/labels.js', 'i18n/km.js', 'i18n/en.js']);

for (const course of COURSES) {
  test(`${course.id} registry is complete`, () => {
    assert.deepEqual(registryFailures(w, {}, course), []);
  });

  course.modules.forEach((m, mi) => m.lessons.forEach(L =>
    test(`lesson ${L.id} (${course.id}) follows the contract`, () => {
      assert.deepEqual(lessonFailures(w, L, mi, {}, course), []);
    })));
}
