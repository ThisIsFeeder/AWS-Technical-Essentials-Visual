# Review checklist (use for self-review, or give to a second agent with the diff)

Report format: **Spec compliance** (✅/❌ with file:line) · **Strengths** · **Issues** (Critical / Important /
Minor, each with file:line, why, how to fix) · **Assessment** (Approved / Needs fixes). Important = cannot be
trusted until fixed: wrong or misleading facts, a mechanism mis-framed, a contract/test failure, broken routing,
unreadable diagrams, missing Khmer, untested claims presented as verified.

## 1. Contract and wiring
- Every lesson in the batch: id letters-only; in `LESSON_ORDER` in outline order; `mod` index right; `lvl` `beg`;
  `min` 3–25; step count in the table's range and equal in scenes / EN / KM / `cap`; EN title exactly the
  outline title; `goals` ≥4; `ml` non-empty and equal in both languages; each step has `n` (≤16 chars EN), `h`,
  1–2 paragraphs (same count EN/KM), `m` (length = `ml`), `chg`; step kinds in the allowed set.
- Demo lessons: ≥3 steps whose EN tab name starts with `Demo`, ordered like a real walkthrough.
- `i18n/labels.js`: `en` and `km` key sets identical; no unused new key; Khmer label values SHORT.
- `docs/course-references.md`: a `## <id>` section per lesson, ≥2 https links, pages really read, honest about
  what could not be read.
- Knowledge check (if in the batch): 5 questions, 4 distinct options, one correct, correct positions spread (not
  all the same), explanation ≥40 chars, official https `ref`, KM present and not a copy of EN; in `QUIZ_ORDER`.

## 2. Facts (most important)
- Open the official page for each claim (docs.aws.amazon.com); check names, definitions, defaults, limits wording.
- Wording is qualified where only sometimes true; no prices/Region counts/limits; no "always" without proof.
- Commands/CLI lines are real and syntactically valid (use example names such as
  `employee-photos-example-123456`); console steps in demos match the real console flow.
- Security/availability mechanisms are framed correctly (what really blocks, what only guards; where a control
  attaches; which direction traffic/data flows; what failover really switches).

## 3. Teaching quality
- Each step teaches something with its diagram (not decoration); mechanism and trade-off, not just definitions.
- Running story (employee-directory app) is consistent; short sentences; friendly tone; original wording.
- Captions match the drawing; alternatives are drawn as alternatives.

## 4. Diagrams and legibility
- Open screenshots (English, a Khmer sample, dark mode). Labels readable at a 1440 px window; nothing cut off,
  overlapping or touching connectors; tab names do not overflow; icons exist in `js/geometry.js`.
- No scene code that could throw (undefined helper, wrong arguments).

## 5. Khmer
- Natural, same meaning and structure as English; Latin product terms; Arabic digits; tab names translated unless
  product terms; plain-English diagram words via `tl()`; no English paragraph left; needs native review.

## 6. Hygiene
- No debug code; earlier lessons untouched; tests output pristine; commit signed, specific paths only.
