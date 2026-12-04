# Lesson authoring guide (read before writing or reviewing any lesson)

These rules come from five rounds of review of earlier lessons. Reviewers check every one of them.

## Shape of a lesson
- Scene: an entry in `data/scenes.js`: `lessonid:{min:N,lvl:'beg',mod:M,steps:[…]}`; each step
  `{k, cmd?, s:()=>({e:[…], f:[[from,to,kind]], l:[[a,b]]})}`; helpers `node, nodes, blk, pod, users, at, tl`,
  slabs `{t:'slab',…}`; step kinds only `context|problem|solution|concept|tradeoff|summary`.
- Texts: `les.<id>` and `cap.<id>` in BOTH `i18n/en.js` and `i18n/km.js`: `t`, `lede`, `ml` (4 metric labels),
  `goals` (≥4: `[text, stepNo]`), `steps[]` with `n` (tab name ≤16 chars EN), `h`, `p[]` (1–2 paragraphs),
  optional `key`/`good`/`warn`, `m` (values, length = `ml.length`), `chg` (what changed: `[['+','text'],…]`),
  and `cap.<id>` (one caption per step). Same number of steps in scene, EN, KM and captions.
- Registration: append the id to `LESSON_ORDER` in course order; the module name already exists in `mods`.
- Use the finished reference lessons as models for shape, tone and diagram craft (see the plan).

## Content rules
1. **Accuracy first.** Fetch and READ the official page (docs.aws.amazon.com) for every claim; list exactly the
   pages you read in `docs/course-references.md` (`## <lessonid>`, ≥2 https links) and say what you could not
   read. Never cite a page you did not read. No unstable numbers (Region counts, prices, limits).
2. **Qualify** claims that are only sometimes true ("by default", "usually", "most Linux instances").
3. **Never mis-frame a mechanism.** A guardrail is not the gate; a security group attaches to the instance/ENI;
   draw things where they really sit and arrows in the real direction of traffic/data.
4. **Teach the mechanism, not only the concept**: how something gets from A to B, a tiny worked example, and
   the trade-off (what you gain, what it costs).
5. **Alternatives are drawn as alternatives** ("pick one"), and captions must match the drawing (do not say
   "above/underneath/left" unless the drawing does).
6. **Original wording** (paraphrase; no copying of AWS course material or exam questions). Not official training.
7. Running story: a small employee-directory web app growing across the course; short sentences, friendly tone.

## Diagrams
- Legibility is a requirement: labels must be readable at a 1440 px window. Keep scenes compact with generous
  block sizes; if many blocks are needed, split the idea across steps instead of shrinking labels.
- Technical names (EC2, S3, VPC, IAM, Lambda…) are plain Latin strings. Plain-English words inside diagrams go
  through `tl('key')` with SHORT Khmer values added to `i18n/labels.js` in BOTH languages (identical key sets).
- Icons available: `cloud router bug check queue key gear bucket fn srv pod box svc web api db cal loop term
  gauge globe log user lock link shield` (add a new icon only with a bbox-checked test in `tests/unit/icons.test.mjs`).

## Khmer
Follow `docs/guides/KHMER_STYLE.md`: natural Khmer for Cambodian learners; AWS/product terms stay in Latin
script; Arabic digits; `។`; never a copy of English; translate tab names `n` unless they are product terms.
Write English first, then Khmer step by step. The Khmer module/lesson wording needs a native-speaker review
(say so in the report).

## Demonstrations
Steps whose EN tab name starts with `Demo` (≥3 of them in a demo lesson) walk through the console/CLI actions
in order (what you click or type, what appears). Use `cmd` only for AWS CLI lines verified in the CLI reference;
use clearly-example names (bucket names are globally unique: e.g. `employee-photos-example-123456`).

## Knowledge checks
5 questions per module, 4 options each, exactly one correct, `ok` index 0–3 (spread the correct positions),
explanation ≥ 40 chars, `ref` = an official https link, EN + KM; questions are original and test understanding
(not trivia); no duplicate options.

## Verification procedure (every task)
1. Run the contract tests first (baseline), then after the change: `node --test "tests/unit/*.test.mjs"`.
2. Visual check with Playwright on system Chrome (`PW_CHANNEL=chrome`), throwaway scripts in the scratchpad,
   not in the repo: serve the folder (`python3 -m http.server <port>`), open each new step in EN and KM
   (`localStorage['aws-lang']`), no console/page errors, no `undefined`, and LOOK at screenshots (read the PNGs):
   every step in EN, a sample in KM and dark mode; fix overlaps, cut-off or tiny labels, overflowing tab names.
3. Commit locally with the two trailer lines the controller gives; `git add` specific paths only; never add
   `.superpowers/`, `node_modules/`. If signing fails, stop and report — never disable signing.
4. Write the report file: what was built, test output, pages read, screenshot paths and what you saw, concerns.
