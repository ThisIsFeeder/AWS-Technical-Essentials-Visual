# Licence Restructure and Course Mock Exam — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** (1) Give the project the licence and identity of AWS Technical Essentials (copyright Sovannareach, all rights reserved) while preserving the original MIT notice for the reused engine code; (2) add a full-length course Mock exam (tab, engine, 40 bilingual questions).

**Architecture:** Licence work is documentation plus the page footer. The mock exam is a new `js/exam.js` (adapted from the read-only original mock-exam engine in `../kubernetes-visual`) loaded on demand by a new header tab, with data in `data/exam/course.js` and strings in `i18n/en.js`/`i18n/km.js`.

**Tech Stack:** Plain JS (classic scripts), `node:test`, Playwright on system Chrome (`PW_CHANNEL=chrome`), no build step.

**Spec:** `docs/superpowers/specs/2026-12-03-licence-and-mock-exam-design.md` (read it first). Course authoring rules: `docs/guides/LESSON_AUTHORING.md`; Khmer: `docs/guides/KHMER_STYLE.md`.

## Global Constraints

- Project: `/Users/reach/Documents/Personal/Teaching/visual/aws-technical-essentials`, branch `build/course`. Never modify `../igdisco-courses-visual` or `../kubernetes-visual` (read-only sources).
- Environment: if plain `node` fails (broken Homebrew node 26), prepend `/usr/local/opt/node@22/bin` to `PATH`. E2E: `PW_CHANNEL=chrome npx playwright test`.
- Licensing (user's decisions): copyright holder `Sovannareach`; course = **All rights reserved**; reused engine code stays MIT with `Copyright (c) 2026 André Luiz` and the MIT text preserved VERBATIM in `THIRD-PARTY-NOTICES.md` (legal requirement — never delete); learner-facing pages and README must not mention the original project. Only `THIRD-PARTY-NOTICES.md`, `docs/superpowers/**`, `docs/STATUS.md`.
- Mock exam: header tabs exactly **Learn** and **Mock exam**; route `#mock`; data `window.COURSEEXAM`; 40 questions; module counts 8/9/4/5/5/7/2 for modules 0–6; 60 minutes; pass mark 70% (28/40 passes, 27/40 fails); original questions, never AWS exam questions and never copies of the 50 questions in `data/quiz/*.js`; EN + KM; "practice for this course, not an AWS certification exam".
- Accuracy first (official AWS docs, pages really read, listed in `docs/course-references.md`); original wording; Khmer natural, never a copy of English (native-speaker review advised).
- Commit signing is the user's setting (SSH via 1Password): NEVER bypass, disable or edit it; if a commit fails, STOP and report. `git add` specific paths; never `.superpowers/`, `node_modules/`, `test-results/`. Commit message ends with:
  `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01UARunCZMF471tcnqmzGhHG`.
- Do not change lessons, scenes or the six module quizzes except where a task says so. Existing unit tests (55) and Playwright specs must keep passing.

## Review Focus

- A licence edit that drops the original copyright notice or MIT text (MIT violation) → check in Task 1.
- The footer/README still crediting or linking the original project, or a dead link to the deleted `LICENSE-CONTENT.md` → grep in Task 1.
- Pass boundary off by one (28/40 vs 27/40), timer drift after reload, time-up not finishing, shuffled options mapping the wrong answer as correct, double-submit → unit + e2e in Task 2.
- Header with two tabs overflowing at 390 px or hiding the search/language controls → visual check in Task 2.
- Exam questions that are near-duplicates of existing quiz questions, correct answers bunched in one position, or answered by the question text itself → script checks in Tasks 3–4.
- Wrong facts in the exam (the highest-stakes content): every answer verified against official pages in Tasks 3–4.

---

### Task 1: Licence and branding
**Files:** Modify `LICENSE`, `README.md`, `index.html` (footer), `package.json`; Create `THIRD-PARTY-NOTICES.md`; Delete `LICENSE-CONTENT.md`; fix any reference to it. Read-only sources of the ORIGINAL notices: `../kubernetes-visual/LICENSE` and `../kubernetes-visual/LICENSE-CONTENT.md`.
- [ ] **Step 1: `LICENSE`** becomes "AWS Technical Essentials — Copyright (c) 2026 Sovannareach. All rights reserved." covering all lessons, diagrams, English and Khmer text, quizzes, mock exam, documentation and code written for this project (no permission to copy, modify, redistribute or resell without written permission); one sentence pointing to `THIRD-PARTY-NOTICES.md` for reused third-party code; "AWS is a trademark of Amazon.com, Inc. or its affiliates; this project is independent and not affiliated with or endorsed by AWS"; "The IGDISCO name and logo files in `assets/` are branding of IGDISCO Co., Ltd. and are not licensed for reuse".
- [ ] **Step 2:** README: replace the "Credit and licences" section by a short Licence section ("© 2026 Sovannareach. All rights reserved. Third-party notices: `THIRD-PARTY-NOTICES.md`. Not official AWS training; AWS is a trademark of Amazon."); remove every other sentence that credits or names the original project. `index.html` footer: replace the "Open source…" block with "© 2026 Sovannareach · All rights reserved" and a link to `THIRD-PARTY-NOTICES.md`; keep the IGDISCO contact block and the header credit link. `package.json`: `"license":"UNLICENSED"` and an `author`. Delete `LICENSE-CONTENT.md`.

**Owner revision (supersedes Steps 2–4 where they differ):** `THIRD-PARTY-NOTICES.md` keeps ONLY the pristine upstream MIT notice (`Copyright (c) 2026 André Luiz` + MIT text, described as "earlier MIT-licensed software", no project name, no URL); the CC BY attribution section is dropped after rewording the derived UI strings (`ui`/`kinds`/`lv`, EN and KM) in the project's own words.

### Task 2: Mock exam engine and tab
**Files:** Create `js/exam.js`, `data/exam/course.js` (valid PLACEHOLDER: 40 questions marked draft, module counts 8/9/4/5/5/7/2, EN + KM), `tests/unit/exam.test.mjs`, `tests/e2e/exam.spec.mjs`; Modify `index.html` (header tabs: Learn + Mock exam), `js/ui.js`, `js/boot.js`, `css/app.css`, `i18n/en.js`, `i18n/km.js` (`ex*` strings), and any existing spec that counts tabs (e.g. `tests/e2e/boot.spec.mjs`, `tests/e2e/course.spec.mjs`).
**Interfaces:** Data `window.COURSEEXAM={id:'course',minutes:60,pass:70,modules:[{m:0,n:8},{m:1,n:9},{m:2,n:4},{m:3,n:5},{m:4,n:5},{m:5,n:7},{m:6,n:2}],q:[{id,m,ok,ref,en:{q,o:[4],e},km:{q,o:[4],e}}×40]}`; route `#mock` (data loaded on demand like the quiz data). Adapt from the READ-ONLY original mock-exam engine (`../kubernetes-visual/js/quiz/ui.js`, `.qz*` CSS, `qz*` strings; the original features: start screen, countdown, flag, question map, finish confirmation, result with per-domain bars, review, retry, attempt kept across reload) — KEEP those features (domains → the seven modules); drop the Kubernetes/CKA/KCNA specifics and "real exam" facts, replacing them with "practice for this course, not an AWS certification exam". Reuse the pure helpers and style of the current `js/quiz.js` (`QuizCore`) where they fit; do not break the existing knowledge-check quizzes.
- [ ] **Step 1 (RED):** `tests/unit/exam.test.mjs`: exam data valid (40 questions; per-module counts equal `modules[].n`; ids unique; `m` 0–6; 4 distinct options EN/KM; `ok` 0–3; each correct position between 6 and 14 of 40; EN explanation ≥40 chars; KM has Khmer characters and differs from EN; `ref` starts `https://`); pure helpers (grade; per-module breakdown; shuffle mapping keeps the correct answer; pass boundary 28/40 passes and 27/40 fails; remaining-time arithmetic from timestamps). `tests/e2e/exam.spec.mjs` (EN and KM): tabs Learn↔Mock exam and Back; start screen shows format and per-module counts; answer, flag, jump via the map, finish confirmation with the unanswered count; result with score, pass/fail, time used, per-module bars, review with explanations; retry; best score saved; reload mid-attempt continues with the remaining time; time-up auto-finishes (use Playwright's `page.clock`); keyboard 1–4; no console errors or failed requests.
- [ ] **Step 2:** Implement until green; visual check (start, question, map with flags, finish dialog, result, review; EN/KM; light/dark; 390 px; header with two tabs at 1440 and 390 px). Existing tests stay green. Commit (signed).

### Task 3: Mock exam questions — modules 1–3 (21 questions)
**Files:** Modify `data/exam/course.js` (replace the placeholder questions for modules 0, 1, 2 — counts 8 + 9 + 4), `docs/course-references.md` (new `## mockexam` section: pages really read), `tests/unit/exam.test.mjs` only to tighten.
Requirements as in the spec: original; recall + scenario + reasoning; use the lessons' topics (see `tests/tools/course-outline.mjs` and each lesson's text) but do NOT copy or near-copy any of the 50 questions in `data/quiz/*.js`; verify every answer in the official AWS docs; plausible distractors; explanation says why right and why a tempting wrong answer is not; `ref` official; positions balanced across the whole exam (aim 8–12 of 40 per position when finished; keep a running count); Khmer per `docs/guides/KHMER_STYLE.md`.
- [ ] Baseline tests; fact-check (fetch pages); write EN then KM; add a throwaway script (scratchpad, not the repo) that checks near-duplicates against `data/quiz/*.js`; run the exam unit and e2e specs; commit (signed).

### Task 4: Mock exam questions — modules 4–7 (19 questions) and final exam check
**Files:** Modify `data/exam/course.js` (modules 3, 4, 5, 6 — counts 5 + 5 + 7 + 2), `docs/course-references.md`.
Same requirements as Task 3. After writing: the whole exam has 40 real questions, no draft text left, positions balanced, no near-duplicates (within the exam or against `data/quiz/*.js`), `node --test` green, exam e2e green, one complete attempt walked in the browser in EN and KM with screenshots; update `docs/STATUS.md` (new Mock exam and licence sections) and the `aws-course-author` skill description if it mentions tab/test counts.
- [ ] Steps: as Task 3 plus the cross-checks above. Commit (signed).

---
## Addendum (2026-12-03): two more tabs — execution order and tasks
Order: Tasks 1–4 as above → Task 5 → Task 6 → Task 7 → Task 8 → Tasks 9–15 → Task 16. (The Essentials course ends 13 Dec, so the Essentials mock exam comes first; Creating Cloud Solutions starts 20 Dec.) Same constraints as above; extra: certification names/paths come from AWS's public pages (read for real, listed in `docs/course-references.md` under `## certpath`); no AWS badge images; no exam questions.

### Task 5: Certification path — data and verification
**Files:** Create `data/certpath.js`, `tests/unit/certpath.test.mjs`; Modify `docs/course-references.md`.
**Interfaces:** `window.CERTPATH={asOf:'2026-12',poster:'https://d1.awsstatic.com/training-and-certification/docs/AWS_certification_paths.pdf',official:'https://aws.amazon.com/certification/',levels:[{id,en,km}],certs:[{id,level,en,km?,note?}],start:[{id,en:{title,text},km:{title,text}}],groups:[{id,en,km}],roles:[{id,group,en:{title,text},km:{title,text},path:[{cert,kind:'step'|'optional'|'recommended'|'later'}]}],notes:[...]}`. The poster text and image were extracted by the controller (single page, July 2024; roles: Application Architect, Solutions Architect, Cloud Data Engineer, Software Development Engineer, Test Engineer, Systems Administrator, Cloud Engineer, Cloud DevOps Engineer, DevSecOps Engineer, Cloud Security Engineer, Cloud Security Architect, Network Engineer, Prompt Engineer, Machine Learning Engineer, Machine Learning Ops Engineer, Data Scientist, … — re-extract from the PDF yourself: fetch it with WebFetch, which saves the file locally, then extract text with `pypdf` in a throwaway venv and render the page to a PNG with `sips -s format png --resampleWidth 3200` and crop it with `sips -c` to READ the badge sequences, because certification names inside the path graphics are images, not text).
- [ ] **Step 1:** Build the roles/paths dataset from the poster. **Step 2:** Verify every certification name, level and exam/role relation against AWS's CURRENT public certification pages (WebFetch aws.amazon.com/certification and per-exam pages): use current names, record renames/retirements/new exams in `notes`; if a page cannot be read say so in the data notes and the report. **Step 3:** Write EN descriptions (own words) and KM; `tests/unit/certpath.test.mjs` (RED first): ≥15 roles; every path cert id exists in `certs`; levels valid; each path has ≥2 steps and starts at the right level; ids unique; KM Khmer chars and ≠ EN; `kind` valid; `asOf` set; no empty fields; `official`/`poster` https. **Step 4:** Commit (signed).

### Task 6: Certification path tab (UI)
**Files:** Create `js/certpath.js`, `tests/e2e/certpath.spec.mjs`; Modify `index.html` (tab), `js/ui.js`, `js/boot.js`, `css/app.css`, `i18n/en.js`, `i18n/km.js`.
Page at `#certs` (data loaded on demand): intro, "Which certification should I start with?" three cards (new to IT / business roles / IT professionals — paraphrased guidance from the poster), group filter chips, role cards with the path drawn as connected level pills in our own style (colour per level; dashed outline for optional/recommended; arrow between steps), legend, "as of" date, links to the official pages and the poster, disclaimer ("independent; not affiliated with AWS; verify on the official AWS Certification site"), responsive at 390 px, light/dark, EN/KM, accessible. No AWS badge artwork. e2e: tab navigation and Back, filter works, every role renders its path steps in order, KM, no console errors. Header still fits (4-tab check from Task 2). Commit (signed).

### Task 7: Multi-course engine
**Files:** Modify `data/scenes.js`, `js/content.js`, `js/ui.js`, `js/boot.js`, `index.html` (tab), `i18n/en.js`, `i18n/km.js`, `css/app.css`, `tests/tools/course-outline.mjs`, `tests/tools/course-contract.mjs`, `tests/unit/course.test.mjs`, `tests/e2e/*.spec.mjs`; Create `data/courses.js` (registry) and, for the new course, placeholder data so the engine boots: lesson `sdrequirements` (module 0 of the new course, 6 "Draft" steps) and quiz `s1` placeholder.
**Interfaces:** `window.COURSES=[{id:'essentials',tab:'learn',mods:'mods',order:'LESSON_ORDER',quizzes:'QUIZ_ORDER'},{id:'solutions',tab:'solutions',...}]` (shape yours, but one registry); lesson ids unique across courses; `TXT[lang].mods` for the Essentials course stays, the new course has its own module-name list (`mods2` or per-course map); tab **Creating Cloud Solutions** (EN) with natural short Khmer; the active tab decides which course's sidebar, progress ring/bars, search scope and quiz entries are shown; hash resolves the course from the lesson id (`#sdrequirements-1`), `#solutions` opens the course's first (or last visited) lesson; per-course last-visited lesson; Next at the end of a course stays on the last lesson (no wrap into another course); the Mock exam stays Essentials-only; existing Essentials behaviour unchanged.
- [ ] **Step 1 (RED):** generalise the contract: `course-outline.mjs` exports `COURSES` (per course: modules, lessons, quiz ids) with the Essentials data unchanged plus the Creating Cloud Solutions outline from the spec table (ids, titles, ranges, demo flag on `sdcapstone`, quizzes `s1`–`s4`); `course-contract.mjs`/`course.test.mjs` check every course; registry test per course; e2e: switch tabs, sidebar changes, progress per course, deep links, Back, reload keeps the course. **Step 2:** implement until green (Essentials tests still all pass); visual check both tabs, EN/KM, 1440 and 390 px. Commit (signed).

### Task 8: Creating Cloud Solutions — verification baseline
Run before the batches: confirm the contract is red only for the unwritten solutions lessons; write `docs/course-references.md` `## solutions-outline` noting the exam-guide and Well-Architected pages really read for the outline (domains and pillars verified on the official pages). No lesson content here. (If the engine task already covers this, this task is a quick check + commit.)

### Tasks 9–15: Creating Cloud Solutions lesson batches
Same job as the Essentials batches (see `docs/guides/LESSON_AUTHORING.md`, `.agents/skills/aws-course-author/`): for each lesson write scene steps, EN, KM, captions, labels, references (pages really read), register in the solutions `LESSON_ORDER`; step range 6–9 (capstone 9–12, ≥3 `Demo` steps); intermediate level `int`; design-lesson rules: teach the mechanism AND the trade-off ("what you gain / what it costs"), tie to the Well-Architected pillars, no unstable numbers; module knowledge check (`s1`–`s4`, 5 original questions each) in the last batch of its module. Do not duplicate Essentials content; build on it (refer back by name).
| Task | Batch | Lessons | Also |
|---|---|---|---|
| 9 | 1 | `sdrequirements`, `sdwaf`, `sdpatterns` | knowledge check `s1` |
| 10 | 2 | `secaccess`, `secnetapp` | |
| 11 | 3 | `secdata`, `secgovern` | knowledge check `s2` |
| 12 | 4 | `resdecouple`, `reshighavail` | |
| 13 | 5 | `resdr`, `resserverless` | knowledge check `s3` |
| 14 | 6 | `perfcompute`, `perfdata`, `perfedge` | |
| 15 | 7 | `costoptimize`, `sdcapstone` (demo) | knowledge check `s4` |

### Task 16: Final integration for the new tabs
`tests/e2e/tabs.spec.mjs`: four tabs in order, each opens, Back works, header fits at 1440/390 in EN and KM; every Creating Cloud Solutions lesson reachable (first and last step, no console errors); certification-path page renders every role; README, `docs/STATUS.md` and the `aws-course-author` skill updated for both courses, the mock exam, the certification path; full unit + Playwright suite green; one browser walk of every new lesson step in EN and KM. Commit (signed).
