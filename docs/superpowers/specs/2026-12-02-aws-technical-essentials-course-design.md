# AWS Technical Essentials — full visual course (design)

Status: approved by the user in conversation on 2026-12-02 ("go with option 3"), after pasting the six-module
course outline and asking for it to be built as a course in the folder `AWS Technical Essentials`.

## Intent and why
Sovannareach Darom teaches "AWS Technical Essentials" (Basic, 16 h, 4 days) at Sunrise Institute, Phnom Penh,
starting 5 Dec 2026. He wants a complete visual, animated course in the style of IGDISCO,
in **English and Khmer**, used **in class** (visual explanation of each topic) and for **self-learning**.
The structure follows the course outline he pasted: **6 modules** (sidebar folders) with the topics below.

## Project
- New standalone project in `/Users/reach/Documents/Personal/Teaching/visual/AWS Technical Essentials`
  (note the spaces: quote paths in every command).
- Branding: IGDISCO styling, English + Khmer, light/dark, progress, search, fullscreen, keyboard shortcuts.

## Goals
- 6 modules, **35 topic lessons** (5–12 steps each, ≈265 steps), each with an animated diagram per step, English
  and Khmer text, captions, a metric strip and a "what changed" list.
- **6 knowledge checks** (one per module): 5 multiple-choice questions each, instant feedback with explanation,
  score, review; passing mark 80% (4 of 5); EN + KM. They appear as the last entry of each module folder.
- Each outline **Demonstration** is the closing steps of its topic lesson (steps whose EN tab name starts with
  `Demo`), shown as a visual walkthrough of the console/CLI actions (not a recording).
- The running story is a small employee-directory web app built up across the course (original text; the AWS
  course's sample app of the same name is only used as a topic title from the outline).
- Technical accuracy backed by official AWS documentation; sources listed in `docs/course-references.md`.

## Non-goals / anti-goals
- Not official AWS training; README says so (AWS is a trademark of Amazon). Original text and diagrams only —
  no copying of AWS course material, slides, or the knowledge-check questions.
- No Kubernetes content, exam pages, simulated terminal, simulator, or static SEO pages.
- No unstable numbers (Region counts, prices, limits) unless verified and stable; no pricing tables.

## Constraints
- A lesson = scene entry in `data/scenes.js` + texts in `i18n/en.js` / `i18n/km.js`, registered in
  `LESSON_ORDER`. Lesson ids lowercase letters only (URL parser `/^#([a-z]+)-(\d+)$/`).
- Module = entry in `mods` (both languages); a lesson's `mod` is its module index (0–5).
- Khmer follows `docs/guides/KHMER_STYLE.md`; authoring and review rules in `docs/guides/LESSON_AUTHORING.md`.
- No build step; tests with `node:test` and Playwright (system Chrome via `PW_CHANNEL=chrome`).
- Commit signing is the user's setting (SSH via 1Password): never bypass it; if signing fails, stop and ask.

## Course outline (module → topics) — the contract table lives in `tests/tools/course-outline.mjs`
See the implementation plan for the exact ids, titles, step ranges and demo flags (35 lessons + 6 knowledge checks).

## Approaches considered
1. One lesson per outline item (47 lessons) — mirrors the outline exactly but the biggest build.
2. One lesson per module (6 long lessons) — fastest but shallow.
3. **Topic lessons with demos folded in and knowledge checks as module quizzes (chosen by the user).**

## Builder's calls (mine, adjustable)
- Project title "AWS Technical Essentials".
- Quiz route `#quiz/<id>` with ids `m1`…`m6`; a passed quiz (≥ 80%) counts toward progress.
- Lesson batches of 2–3 lessons per task, reviewed one batch at a time, so the site is usable module by module.
- Each module's last batch also writes that module's knowledge-check questions.

## Left to the builder
Exact wording, diagram layouts, captions, Khmer translation, quiz question content, UI strings for the quiz
screen, README.
