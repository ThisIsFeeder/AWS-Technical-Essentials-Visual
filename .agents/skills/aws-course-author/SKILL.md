---
name: aws-course-author
description: Continue building the visual AWS courses in this repo — "AWS Technical Essentials" (7 modules, 37 lessons, quizzes m1-m7 + final) and "Creating Cloud Solutions using AWS" (4 modules, 16 lessons, quizzes s1-s4), English + Khmer. Use when asked to write the next lesson batch, write or tighten a knowledge check, review a lesson, check course status, or fix a lesson/test in this project.
---

# AWS Technical Essentials — course author skill

You are continuing a half-built static course site. It is a fork of a diagram engine (isometric animated SVG
diagrams per step, English + Khmer text). **Read `docs/STATUS.md` first**: it says what is finished and which
batch is next. Everything else you need is in the repo; do not rely on memory of earlier chats.

## Courses and tabs (current state)
- Header tabs: Learn (Essentials) · Creating Cloud Solutions (`#cloud`) · Mock exam (`#mock`) · Certification path (`#certs`).
  Mock exam and Certification path are full-width pages (`body.vpage`, no sidebar).
- **Multi-course registry: `data/courses.js`** (`window.COURSES`, `COURSE_LIST`): each course names its tab, title key,
  module-names key in `i18n` (`mods` / `mods2`), and its order globals in `data/scenes.js`
  (`LESSON_ORDER` + `QUIZ_ORDER`; `LESSON_ORDER_SOLUTIONS` + `QUIZ_ORDER_SOLUTIONS`). A lesson's `mod` index is per course.
  A new lesson or quiz is appended to the right order array; progress (`aws-done`) counts only the active course's ids.
- Ids: Essentials quizzes `m1`–`m7`, `final`; Creating Cloud Solutions quizzes `s1`–`s4`. Lessons: lowercase letters only.
- At the last step of a course, Next opens its final knowledge check until passed, then reads "Course complete".
- Tests: `tests/e2e/tabs.spec.mjs` (tabs, header fit, per-course counts), `multicourse.spec.mjs`, `tests/unit/parity.test.mjs`
  (EN/KM shape of ui, labels, lessons, captions, quizzes). Run the full browser suite with `PW_CHANNEL=chrome ... --workers=4`.
- Counts are in `docs/STATUS.md`; recompute them from the data, never by memory.

## Where things are
- Project root:
  `/Users/reach/Documents/Personal/Teaching/visual/aws-technical-essentials`, branch `build/course`.
- **CURRENT PLAN (start here for new work):** `docs/superpowers/plans/2026-12-03-cloud-solutions-and-module7.md` —
  Module 7 refresh, the multi-course engine, the 16-lesson "Creating Cloud Solutions" course, final integration.
  Earlier plans (done): `docs/superpowers/plans/2026-12-02-aws-technical-essentials-course.md` (Essentials course) and
  `docs/superpowers/plans/2026-12-03-licence-and-mock-exam.md` (licence, mock exam, certification path).
- Design: `docs/superpowers/specs/2026-12-02-aws-technical-essentials-course-design.md` and
  `docs/superpowers/specs/2026-12-03-licence-and-mock-exam-design.md` (also describes the two extra tabs)
- Plan, outline table (Essentials: id, exact EN title, step range, demo flag, must-cover points) and batch
  table: `docs/superpowers/plans/2026-12-02-aws-technical-essentials-course.md`
- Authoring rules (READ BEFORE WRITING ANYTHING): `docs/guides/LESSON_AUTHORING.md`
- Khmer rules and glossary: `docs/guides/KHMER_STYLE.md`
- Sources you may READ (never modify): `../igdisco-courses-visual` has three reviewed lessons (`awsessentials`,
  `ansiblenet`, `swtesting` in `data/scenes.js` + `i18n/en.js`/`km.js` + `docs/course-references.md`) — use them as
  models for shape, tone, diagram craft and Khmer wording; `../kubernetes-visual` is the original engine.
- The lesson contract is executable: `tests/tools/course-outline.mjs` (the table) +
  `tests/tools/course-contract.mjs` + `tests/unit/course.test.mjs`. Quizzes: `tests/unit/quiz.test.mjs`,
  `tests/e2e/quiz.spec.mjs`. Lesson template and shape: `resources/lesson-skeleton.md` (in this skill folder).

## Commands (run from the project root)
```bash
cd /Users/reach/Documents/Personal/Teaching/visual/aws-technical-essentials
/usr/local/opt/node@22/bin/node --test "tests/unit/*.test.mjs"   # unit suite (course.test.mjs is RED for unfinished lessons)
/usr/local/opt/node@22/bin/node --test tests/unit/course.test.mjs 2>&1 | grep -E "^not ok|^# (pass|fail)"   # lesson/registry contract
/usr/local/opt/node@22/bin/node node_modules/.bin/playwright test  # browser tests on system Chrome (boot + quiz specs)
/usr/local/opt/node@22/bin/node tools/visual-check.mjs auto <lessonId> <outDir> en,km light
```
`tools/visual-check.mjs` saves one screenshot per step and reports console errors / `undefined`; **you must still
open and LOOK at the screenshots** (overlaps, tiny labels, cut-off text, tab names that overflow).

## Workflow for one batch (2–3 lessons; see the batch table in the plan)
1. Read `docs/STATUS.md`, the plan rows for your lessons, `docs/guides/LESSON_AUTHORING.md`, and one finished
   reference lesson. Run the contract baseline for your lessons.
2. **Research with official sources.** For every claim, open and read the page on docs.aws.amazon.com. If you
   cannot read a page, say so; never cite a page you did not read. Put the pages you really read in
   `docs/course-references.md` under `## <lessonid>` (≥2 https links) with a note on what each verified.
3. Write each lesson: scene steps in `data/scenes.js` → English text + captions in `i18n/en.js` → Khmer in
   `i18n/km.js` (English first, then Khmer step by step) → any `tl('key')` labels in `i18n/labels.js` (BOTH
   languages, identical key sets) → append the id to `LESSON_ORDER` (outline order). Demo lessons end with ≥3
   steps whose EN tab name starts with `Demo`. For the LAST batch of a module also write its knowledge check
   (`data/quiz/mN.js`, 5 original questions EN+KM) and add `'mN'` to `QUIZ_ORDER` (see the guide).
4. Run the tests (contract for your lessons must pass; icons, quiz, boot/quiz e2e must still pass).
5. Visual check every step in English, a sample in Khmer, and dark mode. Fix what you see.
6. **Self-review with `resources/review-checklist.md`** (it is the rubric every earlier lesson was reviewed
   against). If your tool can start a second agent, give it the checklist and the diff and ask for a cold review;
   fix every Important finding before committing.
7. Commit (see rules), then update `docs/STATUS.md` (what is done, next batch, any deferred notes).

## Hard rules
- **Commit signing is the owner's setting (SSH via 1Password). Never bypass or edit it** (no
  `-c commit.gpgsign=false`, no config changes). If a commit fails, stop and tell the owner. Stage specific paths
  only; never commit `.superpowers/`, `node_modules/`, `test-results/`.
- Never modify `../igdisco-courses-visual` or `../kubernetes-visual`.
- Lesson ids: lowercase letters only (URL parser `/^#([a-z]+)-(\d+)$/`). Step kinds only
  `context|problem|solution|concept|tradeoff|summary`. Same step count in scenes, EN, KM and captions.
- Original wording only (no copying AWS course material or exam questions). Not official AWS training.
- No unstable numbers (Region counts, prices, limits). Qualify claims ("by default", "usually").
- Khmer: natural Khmer for Cambodian learners; AWS/product terms stay Latin; Arabic digits; never a copy of
  English. Say in your report that the Khmer needs a native-speaker review.
- Do not leave a lesson half-registered: if you add the id to `LESSON_ORDER`, its scene, EN, KM, captions and
  references must all exist, or the app will break.

## Mistakes earlier reviews caught (do not repeat)
- A guardrail shown as the gate that rejects requests; a security group drawn as a subnet-level control;
  alternatives (connection types, options) drawn as if each device used a different one.
- Captions saying "above/left/underneath" that the drawing does not match.
- "Always"/"at the end" claims that are only true by default or in one section of a process (handler timing,
  billing per second only for most Linux instances, auto-registration only once the group is attached).
- Teaching the concept but not the mechanism (how the rendered template/artifact actually reaches the target).
- Labels rendered at ~6 px in wide scenes. Keep scenes compact; split ideas across steps instead.
- Plain-English words in diagrams left untranslated in Khmer view → use `tl('key')` with SHORT Khmer values.
- Khmer tab names left in English when they are not product terms.
- Quiz tests too weak for real questions (see `docs/STATUS.md`: tighten them in the first real quiz batch).

## Parallel work: worktree and merge tips
- Parallel writers all append to the same files (`data/scenes.js`, `i18n/en.js`, `i18n/km.js`, `i18n/labels.js`,
  `docs/course-references.md`, the `*_ORDER` arrays). Give each worktree its own batch; merge one at a time and expect
  conflicts at the end of those files and the order arrays (keep both sides, in outline order).
- After every merge run the unit suite and the registry test before the browser suite; label keys must stay unique and
  identical in both languages (a duplicate key silently overrides).
- Use a worktree per batch, rebase on the integration branch before merging, and never edit signing settings.

## Cache busting
Static CSS/JS tags in `index.html` and the dynamic loader in `js/boot.js` carry a build tag (`?v=20261204a`, `BUILD`). When you change any CSS, JS, data or i18n file, change the tag in both places so browsers do not serve stale copies.
