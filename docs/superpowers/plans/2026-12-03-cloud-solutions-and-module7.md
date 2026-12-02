# Creating Cloud Solutions course + Module 7 refresh — standalone plan (for a new agent)

> **For the agent executing this plan:** you are continuing a half-finished project. This document is written to be
> read cold: it holds the state, the rules, the architecture facts, and 11 tasks in order. Do the tasks **in order**,
> one at a time. For each task: implement → run the checks → look at screenshots → self-review with the checklist →
> commit (signed) → update `docs/STATUS.md`. If you can start a second agent, give it the diff and the checklist for
> a cold review of every task (earlier tasks did this and the reviews caught real factual errors every time).
> Also read the project skill `.agents/skills/aws-course-author/SKILL.md` (workflow, lesson shape, mistakes to avoid).

**Goal:** (1) refresh the out-of-date Module 7 (Generative AI) lessons/quizzes; (2) add a second, full course —
"Creating Cloud Solutions using AWS" — as its own header tab (4 modules, 16 lessons, 4 module quizzes), in English and
Khmer, same quality as the Essentials course; (3) finish with an integration check of all four tabs.

## 0. Where the project stands (read first)

- Project: `/Users/reach/Documents/Personal/Teaching/visual/aws-technical-essentials` (no spaces), branch `build/course`.
  It is a static site (no build step): a diagram engine (animated isometric SVG per lesson step), English + Khmer.
- Finished and committed: course **AWS Technical Essentials** (7 modules, 37 lessons, module quizzes `m1`–`m7` + the
  15-question `final` quiz); **Mock exam** tab (`#mock`, 40 questions, 60 min, pass 70%); **Certification path** tab
  (`#certs`, 16 roles, data in `data/certpath.js`); licence = all rights reserved (Sovannareach) +
  `THIRD-PARTY-NOTICES.md` (original MIT notice; do NOT delete or edit it; do not mention the original open-source
  project anywhere learner-facing).
- Header tabs (`TABS` in `js/ui.js`): Learn, Mock exam, Certification path are enabled; `cloud` ("Creating Cloud
  Solutions", short label "Cloud solutions") exists with `enabled:false` and its own cloud icon — **this plan enables it**.
- **Prerequisite:** the Certification path tab's fix round (Task 6 of the previous plan,
  `docs/superpowers/plans/2026-12-03-licence-and-mock-exam.md`) must be committed. Check `git status` is clean and
  `git log --oneline | head` shows a commit about the certification path contrast/unknown-id fixes after `6afdc33`.
  If not, stop and tell the owner.
- Baseline to confirm before starting (numbers may be slightly higher): unit tests ≈ 82+ pass
  (`node --test "tests/unit/*.test.mjs"`), Playwright ≈ 65+ pass (`PW_CHANNEL=chrome npx playwright test`).

## 1. Architecture facts you need

| Thing | Where |
|---|---|
| Lesson scenes (diagram per step), `window.LESSON_ORDER`, `window.QUIZ_ORDER` | `data/scenes.js` (`buildScenes(H)` returns `{lessonId:{min,lvl,mod,steps:[…]}}`) |
| Lesson texts (`les.<id>`, `cap.<id>`, `ui`, `mods`, `kinds`, `lv`) | `i18n/en.js`, `i18n/km.js` (`TXT.en`, `TXT.km`) |
| Diagram label words (`tl('key')`) | `i18n/labels.js` (`en.lbl`, `km.lbl`, identical key sets) |
| Icons, geometry helpers | `js/geometry.js` (`node, nodes, blk, pod, users, at, tl`; icon table `IC`) |
| Router, sidebar, progress ring, tabs, views | `js/ui.js` (`TABS`, `buildTabs`, `setView`, `show()`, `buildSide`, `parse()` with `/^#([a-z]+)-(\d+)$/`) |
| On-demand script loader | `js/boot.js` (`K8S_load`, language loader) |
| Quizzes (one question at a time, ≥80% marks done) | `js/quiz.js` + `data/quiz/<id>.js` (`window.COURSEQUIZ`) |
| Mock exam | `js/exam.js` + `data/exam/course.js` (`window.COURSEEXAM`) |
| Certification path | `js/certpath.js` + `data/certpath.js` (`window.CERTPATH`) |
| localStorage keys | `k8s-lang` (language), `k8s-done` (completed lesson ids + `kc-<quiz id>`), `k8s-quiz-best`, `aws-exam-attempt`, `aws-exam-best` |
| The lesson contract (executable) | `tests/tools/course-outline.mjs` (`MODULES`, `QUIZ_IDS`), `tests/tools/course-contract.mjs`, `tests/unit/course.test.mjs` |
| Other tests | `tests/unit/{quiz,exam,certpath,certpath-view,icons}.test.mjs`; e2e `tests/e2e/{boot,quiz,course,exam,certpath}.spec.mjs`; helper `tests/e2e/helpers.mjs` (`open(page, hash, lang)`) |
| Screenshot tool | `tools/visual-check.mjs` (see the skill) |
| Rules, templates | `docs/guides/LESSON_AUTHORING.md`, `docs/guides/KHMER_STYLE.md`, `.agents/skills/aws-course-author/resources/{lesson-skeleton,review-checklist}.md` |

Hash routes: lessons `#<lessonId>-<step>`; `#quiz/<id>`; `#mock`; `#certs`. Lesson ids are lowercase letters only.

## 2. Global rules (every task)

- **Accuracy first.** For every technical claim open and READ the official page on docs.aws.amazon.com (or the
  service's official docs). List exactly the pages you read in `docs/course-references.md` under `## <id>`
  (≥2 https links, say what each verified, say what you could not read). Never cite a page you did not read.
  No unstable numbers (Region counts, prices, limits, model names/versions), qualify claims ("by default", "usually").
  Products are changing fast: if a page says a product is retired/renamed/closed to new customers, teach the current
  reality and avoid dated promises.
- **Original wording**: never copy AWS course material or exam questions. Not official AWS training; AWS is a trademark.
- **Diagrams** (see the authoring guide): compact scenes, labels legible at a 1440 px window, technical names as plain
  Latin strings, plain-English words via `tl('key')` with SHORT Khmer values in both languages, mechanism drawn where it
  really sits, alternatives drawn as alternatives, captions that match the drawing. Look at EVERY step's screenshot.
- **Teaching style**: a running story (the employee-directory company growing), short sentences, mechanism + trade-off
  ("what you gain / what it costs"), build on the Essentials lessons by name instead of re-teaching them.
- **Khmer**: natural Khmer for Cambodian learners (`docs/guides/KHMER_STYLE.md`), AWS/product terms stay Latin, Arabic
  digits, `។`, never a copy of English; translate tab names unless they are product terms. Say in every report that a
  native speaker must review the Khmer.
- **Security/robustness**: HTML-escape everything from data; external links `target="_blank" rel="noopener noreferrer"`;
  text contrast ≥ 4.5:1 in light AND dark; keyboard accessible; no AWS badge/logo artwork.
- **Licence**: do not delete/alter `THIRD-PARTY-NOTICES.md`; do not mention the original open-source project or its
  author in any learner-facing file (footer, README, UI strings).
- **Git**: commit locally on `build/course`. **Commit signing is the owner's setting (SSH through 1Password): never
  bypass or edit it** (no `-c commit.gpgsign=false`, no config changes). If a commit fails, STOP and tell the owner
  (they usually just need to unlock 1Password). `git add` specific paths only; never `.superpowers/`, `node_modules/`,
  `test-results/`. Never push or create remotes.
- **Environment**: if plain `node` fails (broken Homebrew node 26, missing libada) use
  `PATH=/usr/local/opt/node@22/bin:$PATH`. Browser tests use system Chrome: `PW_CHANNEL=chrome npx playwright test`.
  Serve the folder with `python3 -m http.server <port>` for visual checks.
- **Tests first** where the task says so (RED, then GREEN). The unit suite and the whole Playwright suite must be green
  at the end of each task (the lesson-contract tests are the only ones allowed to be red, and only for lessons not
  written yet, and only inside Tasks 2–10).
- Never modify the sibling projects `../igdisco-courses-visual` or `../kubernetes-visual` (read-only sources).

## 3. Review checklist (apply to each task; a second agent should apply it cold)

Spec compliance with the task · facts verified against pages really read · mechanism mis-framing (guardrail vs gate;
what attaches where; direction of traffic/data) · "always/at the end" claims that are only true by default · teaching
the mechanism and the trade-off · captions vs drawing · legibility (open screenshots in EN, KM, dark; labels ≥ readable
at 1440 px) · contract and tests (could they fail? tautologies?) · Khmer natural, same structure, tab names translated ·
`labels.js` key sets identical · references section honest · no debug code · commit signed, specific paths only.
Severity: **Important** = wrong/misleading fact, broken behaviour, failing/unfailable test, unreadable diagram, missing
Khmer, contrast < 4.5:1, link attribute missing. Fix every Important finding before moving on.

---

## Task 1: Module 7 refresh — Generative AI lessons and quizzes

**Why:** earlier agents, while writing the mock exam, read current AWS documentation and reported (NOT yet independently
verified) that the Module 7 content is out of date: Amazon Bedrock Agents is now "Agents Classic" (maintenance mode);
Amazon Q Developer's console experience is now called the "AWS assistant" and its IDE plugins reach end of support on
2027-04-30; Amazon Q Business is closed to new customers; the legacy Systems Manager Session Manager page is deprecated
on 2026-12-31 (an exam reference may move). Verify each statement yourself on the official pages before acting.

**Files:** `data/scenes.js` (lessons `bedrockq`, `qdeveloper`), `i18n/en.js`, `i18n/km.js` (`les.bedrockq`,
`les.qdeveloper`, `cap.*`), `i18n/labels.js` (if labels change), `data/quiz/m7.js`, `data/quiz/final.js` (the Generative
AI questions: `fin-13`, `fin-14`, `fin-15`; `m7-01`…`m7-05`), `docs/course-references.md`, `tests/tools/course-outline.mjs`
(only if a lesson title must change), `docs/STATUS.md`.

- [ ] **Step 1: Read the two lessons, `m7`, and the Generative AI questions in `final`/`data/exam/course.js` (exam `m:6`:
  x7-01 Guardrails, x7-02 foundation models — both were written evergreen). List every claim that depends on product
  names, availability or status. For each, read the current official page(s) (Bedrock user guide, Amazon Q Developer
  docs, Amazon Q Business docs, the AWS product pages/announcements that state status) and record: still true /
  outdated / renamed / retired.
- [ ] **Step 2: Rewrite the lessons** so they teach what is true and durable: the concepts first (foundation models,
  prompts, RAG with Knowledge Bases, Guardrails, agents as a concept, responsible-AI controls, developer assistants and
  business assistants as categories), then the AWS services as they are TODAY with their current names and status, with
  clear wording where a product is retired, in maintenance mode, closed to new customers, or has an announced end of
  support (no unstable dates in text that cannot be re-verified; if a date is given, cite the page). Keep the lesson
  ids, titles per the outline (`Amazon Bedrock and Amazon Q` 6–8 steps, `Amazon Q Developer` 5–7 steps) UNLESS a title
  names a product that no longer exists under that name — then change the title in
  `tests/tools/course-outline.mjs` and both languages consistently and flag it to the owner in `docs/STATUS.md`
  (the titles are the owner's syllabus). Keep diagrams legible; redraw scenes whose labels reference retired names.
- [ ] **Step 3: Update the quizzes** (`m7` five questions; `final` questions 13–15) where stale; keep quiz rules (4
  options, one correct, correct positions spread, explanation ≥ 40 chars, official `ref`, KM natural); do not break
  `tests/unit/quiz.test.mjs`. Check the mock exam's two Generative AI questions are still correct and evergreen (edit
  only if needed; keep the exam rules: positions [10,10,10,10], correct option the longest ≤ 35%).
- [ ] **Step 4: Verify:** `node --test "tests/unit/*.test.mjs"` and `PW_CHANNEL=chrome npx playwright test` green;
  visual check of every step of both lessons in EN (all steps), KM (sample), dark (sample). Update
  `docs/course-references.md` (`## bedrockq`, `## qdeveloper` honest about what was read). Commit (signed).

## Task 2: Multi-course engine and the Creating Cloud Solutions tab (placeholder content)

**Design:** the Learn tab shows the Essentials course; a second tab, **Creating Cloud Solutions**, shows the new course.
The active tab decides which course's sidebar, progress ring/bars, search scope, quiz entries and Next/Previous are used.
Lesson ids are unique across courses, so a lesson hash identifies its course (`#sdrequirements-1`); `#cloud` opens the
course's first (or last visited) lesson. The Mock exam stays Essentials-only. Existing Essentials behaviour must not change.

**Files:** `data/courses.js` (new registry), `data/scenes.js` (second course's `LESSON_ORDER`/`QUIZ_ORDER` and placeholder
scenes), `js/content.js`, `js/ui.js` (enable the `cloud` tab entry, course switching, per-course sidebar/progress/search/
next-prev, last visited lesson per course), `js/quiz.js` (quiz ids `s1`…`s4` with module index within their course),
`js/boot.js`, `index.html`, `i18n/en.js`, `i18n/km.js` (`mods` for the new course — name the list `mods2` or use a per-course
map; the tab label already exists as `tabCloud`/`tabCloudS`; add strings for the course title and quiz titles), `css/app.css`,
`data/quiz/s1.js` (valid placeholder, 5 questions), `tests/tools/course-outline.mjs`, `tests/tools/course-contract.mjs`,
`tests/unit/course.test.mjs`, e2e specs.
**Placeholder content so the engine boots:** one lesson `sdrequirements` (module 0 of the new course, 6 "Draft" steps, same
shape as real lessons) and quiz `s1`. Placeholders are replaced by real content in Tasks 4–10.

- [ ] **Step 1 (RED):** generalise the contract: `course-outline.mjs` exports `COURSES` (per course: `id`, module names,
  lessons `{id,title,min,max,demo}`, quiz ids) with the Essentials data unchanged and the Creating Cloud Solutions outline
  from §4 below; `course-contract.mjs` and `course.test.mjs` check every course (per-lesson tests as before, registry test
  per course: order, ids letters-only, module names per language, quiz order). Write e2e tests (EN and KM): switching tabs
  changes the sidebar and the progress ring (counts per course), deep links to a lesson of either course open the right
  tab, Back/forward work, reload keeps the course, Next at the end of a course stays on the last lesson (no wrap into the
  other course), the Mock exam link still opens only for Essentials, keyboard navigation inside each course.
- [ ] **Step 2:** implement until green; the whole existing suite must still pass (Essentials unchanged). Visual check both
  tabs, EN/KM, light/dark, 1440 and 390 px; the header with four tabs (Learn, Creating Cloud Solutions, Mock exam,
  Certification path) must fit at 1440/1100/390 px (the `short` label and distinct icons already exist). Commit (signed).

## Task 3: Creating Cloud Solutions — outline baseline and references

- [ ] Confirm the contract is red only for the unwritten Creating Cloud Solutions lessons. Read the official SAA-C03 exam
  guide page and the AWS Well-Architected Framework pages; verify the four domain names and weightings (expected: Secure,
  Resilient, High-performing, Cost-optimised — 30/26/24/20 — confirm exactly) and the pillar names; write
  `docs/course-references.md` `## solutions-outline` (pages really read, what each verified). If a name differs from §4,
  correct §4 titles consistently (outline, contract, texts) and flag it in `docs/STATUS.md`. No lesson content here.
  Commit (signed). *(If Task 2 already did this, this task is a quick check + commit.)*

## 4. The Creating Cloud Solutions outline (Tasks 4–10 write it)

Course: "Creating Cloud Solutions using AWS", level **Intermediate** (`lvl:'int'`), 20 h class, follows the
AWS Certified Solutions Architect – Associate (SAA-C03) domains and the AWS Well-Architected Framework. No syllabus was
supplied: the owner may replace this outline later with his own (then update the contract table first). Lesson ids unique;
steps per lesson 6–9 (capstone 9–12 with ≥ 3 steps whose EN tab name starts with `Demo`); `min` 3–25; module `mod` index 0–3 within
the new course. Every lesson: scene steps, EN, KM, captions, labels, references (pages really read). Must-cover points are
starting points, not a script; verify everything on official pages.

| Module | id · EN title | must cover (starting points) |
|---|---|---|
| **1 Foundations of Solution Design** | `sdrequirements` · Gathering Requirements and Constraints | functional vs non-functional requirements; constraints (budget, compliance, skills, timeline); turning needs into architecture questions: availability target, RPO/RTO, data residency, traffic pattern, growth; trade-off thinking; story: the employee directory becomes a company-wide app |
| | `sdwaf` · The AWS Well-Architected Framework | the pillars (verify exact names) and the question each asks; design principles; trade-offs between pillars; the Well-Architected Tool (what it is); how it relates to shared responsibility |
| | `sdpatterns` · Common Solution Patterns | three-tier web app, serverless, event-driven, microservices on containers; when each fits; diagram per pattern; trade-offs. **+ quiz `s1`** |
| **2 Designing Secure Architectures** | `secaccess` · Secure Access to AWS Resources | IAM beyond Essentials: identity vs resource policies, least privilege, roles and cross-account access, federation / IAM Identity Center, temporary credentials, permission boundaries at a glance |
| | `secnetapp` · Securing Networks and Applications | layered defence: security groups and network ACLs recap, private subnets, AWS WAF, AWS Shield, CloudFront as front door, VPC endpoints / PrivateLink, Session Manager vs bastion hosts |
| | `secdata` · Protecting Data | encryption at rest and in transit, AWS KMS (AWS managed vs customer managed keys), S3 encryption and Block Public Access and bucket policies, Secrets Manager / Parameter Store, TLS certificates with ACM |
| | `secgovern` · Governance and Auditing | AWS Organizations and SCPs, CloudTrail, AWS Config, GuardDuty / Security Hub at a glance, tagging strategy, AWS Artifact for compliance reports. **+ quiz `s2`** |
| **3 Designing Resilient Architectures** | `resdecouple` · Loosely Coupled Designs | tight vs loose coupling; SQS (queues, visibility timeout, dead-letter queue concept); SNS fan-out; EventBridge; buffering traffic spikes; trade-offs (complexity, ordering, duplicates) |
| | `reshighavail` · High Availability and Fault Tolerance | multi-AZ designs, ELB + Auto Scaling health checks, Route 53 routing and failover, RDS Multi-AZ, S3 durability concept, single points of failure; high availability vs fault tolerance |
| | `resdr` · Backup and Disaster Recovery | RTO and RPO definitions, the four DR strategies (backup & restore, pilot light, warm standby, multi-site active-active — verify names and cost/RTO ordering), AWS Backup, cross-Region replication; cost vs recovery speed |
| | `resserverless` · Serverless and Event-Driven Solutions | API Gateway → Lambda → DynamoDB, Step Functions at a glance, S3 events, built-in scaling and availability, qualitative limits (cold starts, timeouts), trade-offs. **+ quiz `s3`** |
| **4 Performance and Cost** (Operations is not an SAA-C03 domain) | `perfcompute` · High-Performing Compute and Scaling | choosing EC2 families qualitatively, Graviton at a glance, containers vs Lambda vs EC2, Auto Scaling policies (target tracking, scheduled), right-sizing for performance |
| | `perfdata` · High-Performing Data Stores, Caching and Data Pipelines | choosing storage/database by access pattern (build on Essentials "choose" lessons), read replicas, caching with ElastiCache / DAX / CloudFront, partitioning ideas; **plus SAA-C03 task 3.5 (data ingestion and transformation)**: Kinesis streaming vs batch ingestion, AWS Glue ETL, Athena queries over S3, Lake Formation at a glance, AWS DataSync and Storage Gateway for getting data in (verify each on official pages; at least two steps for this part) |
| | `perfedge` · Edge and Network Performance | CloudFront, Route 53 latency routing, AWS Global Accelerator, Direct Connect and Site-to-Site VPN at a glance, VPC endpoints for performance and cost |
| | `costoptimize` · Cost-Optimised Design | **Coverage rule: Domain 4 is 20% of SAA-C03 and has four task statements (4.1 storage, 4.2 compute, 4.3 database, 4.4 network); this single lesson must give each its own step**; pricing models (On-Demand, Savings Plans, Reserved Instances, Spot — properties only), right-sizing, storage tiers and lifecycle, data-transfer cost concept, serverless cost model, cost visibility (Cost Explorer, Budgets, tags) |
| | `sdcapstone` · Capstone: Designing a Complete Solution | requirements → decisions per pillar → diagram; **demo lesson**: ≥ 3 `Demo` steps walking through building a three-tier solution (VPC, ALB + Auto Scaling group, RDS Multi-AZ, S3 + CloudFront, CloudWatch) in the order of console actions; closes with a Well-Architected review. **+ quiz `s4`** |

Module knowledge checks `s1`–`s4` follow the quiz rules in the authoring guide (5 original questions, 4 options, one
correct, correct positions spread, explanation ≥ 40 chars, official `ref`, KM natural; no duplicate of other quiz or exam
questions). Tighten `tests/unit/quiz.test.mjs` when writing the first real quiz of this course if it is still loose
(≥ 3 distinct correct positions per quiz, official AWS `ref` domain, KM explanation ≥ 40 chars, KM options ≠ EN, concept-level uniqueness).

## Tasks 4–10: Creating Cloud Solutions lesson batches

Same procedure for each batch (see the skill's workflow): for each lesson write scene steps (`data/scenes.js`), EN text and
captions, KM text and captions, labels, references, register the id in the new course's `LESSON_ORDER`; the lesson's
contract test must pass; at the last batch of a module also write its quiz (`data/quiz/sN.js`) and add it to that
course's `QUIZ_ORDER`. Verify with unit + e2e suites and screenshots of every step (EN), a sample (KM), dark mode.
Self-review with §3 (second agent if available). Commit (signed) after each batch.

| Task | Batch | Lessons | Also |
|---|---|---|---|
| 4 | 1 | `sdrequirements` (replaces the placeholder), `sdwaf`, `sdpatterns` | quiz `s1` (replaces placeholder) |
| 5 | 2 | `secaccess`, `secnetapp` | |
| 6 | 3 | `secdata`, `secgovern` | quiz `s2` |
| 7 | 4 | `resdecouple`, `reshighavail` | |
| 8 | 5 | `resdr`, `resserverless` | quiz `s3` |
| 9 | 6 | `perfcompute`, `perfdata` (incl. data ingestion/transformation, task 3.5), `perfedge` | |
| 10 | 7 | `costoptimize` (must cover SAA-C03 tasks 4.1-4.4, one step each), `sdcapstone` (demo) | quiz `s4` |

## Task 11: Final integration for the new tabs and course

- [ ] **Step 1:** `tests/e2e/tabs.spec.mjs` (EN and KM): four tabs in order (Learn, Creating Cloud Solutions, Mock exam,
  Certification path), each opens, Back works, the header fits at 1440/1100/390 px; every Creating Cloud Solutions lesson
  is reachable (first and last step, no console errors, no `undefined`); each course's progress counts only its own
  items (Essentials 37 lessons + 8 quizzes; Creating Cloud Solutions 16 lessons + 4 quizzes); the certification page lists
  every role in `window.CERTPATH`.
- [ ] **Step 2:** run everything: unit suite, whole Playwright suite (long course specs may need
  `test.setTimeout` raised — already 480 s in `course.spec.mjs`; add the same for new long specs), parity checks
  (EN/KM key sets of `ui`, `labels`, lessons, captions, quiz strings). Browser walk of every step of every new lesson in
  EN and KM with `tools/visual-check.mjs`: no errors, no `undefined`, no overlap, no tiny labels.
- [ ] **Step 3:** update `README.md` (two courses, mock exam, certification path, how to run/test), `docs/STATUS.md`
  (final counts: lessons, steps, quizzes, questions; what remains: native Khmer review of everything; the owner may
  replace the Creating Cloud Solutions outline with his own syllabus; AWS content drifts — re-verify before each class),
  and `.agents/skills/aws-course-author/SKILL.md` (mention both courses and the new tabs). Commit (signed). Report counts.

## 5. Acceptance (whole plan)

Both courses selectable from the header; Essentials unchanged except the Module 7 refresh; 16 new lessons + 4 quizzes in
English and Khmer; all facts traceable to pages listed in `docs/course-references.md`; unit and Playwright suites green;
every commit signed; nothing in the learner-facing files mentions the original open-source project; Khmer flagged for
native review.
