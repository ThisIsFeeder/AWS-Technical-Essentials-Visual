# AWS Technical Essentials Course — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A standalone visual course, "AWS Technical Essentials": 6 modules (sidebar folders), 35 topic lessons, 6 module knowledge checks, English + Khmer, following the course outline in the spec.

**Architecture:** Copy the engine from `../igdisco-courses-visual` (read-only), strip its four courses, and add the six-module outline. A lesson = scene entry in `data/scenes.js` + texts in `i18n/en.js`/`i18n/km.js`, registered in `LESSON_ORDER`. Knowledge checks and quiz engine. A table-driven contract (`tests/tools/course-outline.mjs`) is written first and drives every lesson batch.

**Tech Stack:** Plain JS (classic scripts), `node:test`, Playwright (system Chrome via `PW_CHANNEL=chrome`), no build step.

**Spec:** `docs/superpowers/specs/2026-12-02-aws-technical-essentials-course-design.md` (read it first). **Authoring rules:** `docs/guides/LESSON_AUTHORING.md` (every task reads it).

## Global Constraints

- Project folder: `/Users/reach/Documents/Personal/Teaching/visual/AWS Technical Essentials` — **quote the path** (it contains spaces). Never modify `../igdisco-courses-visual` or `../kubernetes-visual` (copy/read only).
- Lesson ids: lowercase letters only (URL regex `/^#([a-z]+)-(\d+)$/`). Module `mod` index 0–5 in the order below. `lvl` is `beg` for all lessons. `LESSON_ORDER` follows the outline table order exactly.
- Each lesson has 5–12 steps (per-lesson range in the table), identical counts in scenes, `en`, `km`, `cap`; demo lessons have ≥3 steps whose EN tab name starts with `Demo`. EN lesson title `t` equals the outline title exactly. Text shape and rules: `docs/guides/LESSON_AUTHORING.md`.
- Module names (`mods`, EN): `Introduction to Amazon Web Services`, `AWS Compute`, `AWS Networking`, `AWS Storage`, `Databases on AWS`, `Monitoring, Load Balancing, and Scaling`. KM names must contain Khmer characters; those with "AWS"/"Amazon Web Services" in EN keep the Latin word `AWS`.
- Knowledge checks: ids `m1`…`m6`, route `#quiz/<id>`, 5 questions, 4 options, pass mark 80%; format/rules in the authoring guide; `QUIZ_ORDER` lists the ids that exist.
- Accuracy first (official AWS docs, pages really read, listed in `docs/course-references.md`); original text; not official AWS training (README note); no unstable numbers.
- Khmer follows `docs/guides/KHMER_STYLE.md`; never a copy of English; native-speaker review is advised before teaching.
- Commit signing: never bypass (`commit.gpgsign` is the user's setting; SSH via 1Password). If a commit fails, stop and report. Commits end with the two trailer lines the controller supplies. `git add` specific paths; never `.superpowers/` or `node_modules/`.

## Review Focus

- Hyphen/digit/uppercase in a lesson id breaks routing → contract test on ids actually present in the data (Task 2).
- A demo lesson without `Demo` steps, a title that drifts from the outline, or a lesson outside its step range → contract (Task 2).
- Khmer missing/copied from English; `m` ≠ `ml`; `chg` missing → contract (Task 2).
- Knowledge check where all correct answers sit in one position, a wrong `ok`, duplicate options, no explanation, or a pass that does not register → quiz tests + e2e (Task 3 and batches).
- Ten-plus sidebar entries per module and a 41-item progress ring (35 lessons + 6 checks) overflowing/mislabelled → e2e (Task 19).
- Facts stated without a page that was really read; tiny diagram labels; captions that contradict drawings → reviewers (all batches).

## Course outline table (the contract; Task 2 turns it into `tests/tools/course-outline.mjs`)
Fields: id · EN title (exact) · steps min–max · demo (✔ = closing `Demo` steps) · must-cover points (starting points, not a script).

**Module 0 — Introduction to Amazon Web Services**
| id | title | steps | demo | must cover |
|---|---|---|---|---|
| `whatisaws` | What Is AWS? | 6–8 | | cloud computing vs on-premises, pay-as-you-go, deployment models, what AWS offers (service categories) |
| `globalinfra` | AWS Global Infrastructure | 6–8 | | Regions, Availability Zones, choosing a Region, edge locations, why multi-AZ |
| `interacting` | Interacting with AWS | 5–7 | | Management Console, AWS CLI, SDKs, API calls underneath |
| `sharedresp` | Security and the AWS Shared Responsibility Model | 6–8 | | security **of** the cloud vs **in** the cloud, examples per service type |
| `rootuser` | Protecting the AWS Root User | 5–7 | | root user powers, MFA, no daily use, no access keys, root-only tasks |
| `iam` | AWS Identity and Access Management | 9–12 | ✔ IAM demo | users, groups, roles, policies (JSON), least privilege, MFA, credentials; demo: create user/group/policy |
| `hosting` | Hosting the Employee Directory Application on AWS | 7–9 | | the sample app, what it needs (compute, storage, database, network), first architecture sketch |

**Module 1 — AWS Compute**
| id | title | steps | demo | must cover |
|---|---|---|---|---|
| `computeservice` | Compute as a Service | 6–8 | | what compute is, on-prem vs service, the AWS compute families |
| `ec2start` | Getting Started with Amazon EC2 | 6–8 | | instance, AMI, instance types/families, key pairs, security group basics, user data |
| `ec2lifecycle` | Amazon EC2 Instance Lifecycle | 9–12 | ✔ launch demo | states (pending, running, stopping, stopped, terminated), billing implications, purchasing options; demo: launch the app on EC2 |
| `containers` | Container Services | 6–8 | | containers vs VMs, ECR, ECS, EKS (what each is for) |
| `serverlessintro` | Introduction to Serverless | 5–7 | | what serverless means, benefits, trade-offs |
| `fargate` | Serverless with AWS Fargate | 5–7 | | Fargate with ECS/EKS, task/pod without managing servers |
| `lambda` | Serverless with AWS Lambda | 6–8 | | function, triggers, event-driven, limits to know qualitatively, pricing model idea |
| `choosecompute` | Choosing the Right Compute Service | 5–7 | | decision criteria and a worked comparison of EC2/containers/Fargate/Lambda |

**Module 2 — AWS Networking**
| id | title | steps | demo | must cover |
|---|---|---|---|---|
| `netintro` | Introduction to Networking | 6–8 | | IP addresses, CIDR, public vs private, ports, why a virtual network |
| `vpc` | Amazon VPC | 6–8 | | VPC, subnets (public/private), AZs, internet gateway, NAT gateway |
| `routing` | Amazon VPC Routing | 6–8 | | route tables, main vs custom, routes to IGW/NAT, what makes a subnet public |
| `vpcsecurity` | Amazon VPC Security | 9–12 | ✔ relaunch demo | security groups (stateful) vs network ACLs (stateless), layered defence; demo: relaunch the app in a VPC |

**Module 3 — AWS Storage**
| id | title | steps | demo | must cover |
|---|---|---|---|---|
| `storagetypes` | Storage Types | 5–7 | | file vs block vs object, when each fits |
| `filestorage` | File Storage with Amazon EFS and Amazon FSx | 6–8 | | EFS (NFS, shared, Regional), FSx families at a glance |
| `blockstorage` | Block Storage with Amazon EC2 Instance Store and Amazon EBS | 6–8 | | instance store (ephemeral) vs EBS (persistent, AZ-bound), volume types, snapshots |
| `s3` | Object Storage with Amazon S3 | 9–12 | ✔ bucket demo | buckets/objects/keys, storage classes, durability idea, versioning, Block Public Access, policies; demo: create a bucket and upload |
| `choosestorage` | Choosing the Right Storage Service | 5–7 | | decision criteria and worked comparison |

**Module 4 — Databases on AWS**
| id | title | steps | demo | must cover |
|---|---|---|---|---|
| `dbintro` | Introduction to Databases on AWS | 5–7 | | relational vs non-relational, self-managed vs managed |
| `rds` | Amazon RDS | 6–8 | | engines, managed benefits, Multi-AZ vs read replicas, backups |
| `purposebuilt` | Purpose-Built Databases | 6–8 | | the database families (key-value, document, in-memory, graph, etc.) and when each fits |
| `dynamodb` | Amazon DynamoDB | 9–12 | ✔ table demo | tables/items/attributes, partition key, capacity modes, consistency idea; demo: create table, add/query items |
| `choosedb` | Choosing the Right Database Service | 5–7 | | decision criteria, worked comparison |

**Module 5 — Monitoring, Load Balancing, and Scaling**
| id | title | steps | demo | must cover |
|---|---|---|---|---|
| `monitoring` | Monitoring | 5–7 | | why monitor, metrics/logs/events/alarms concepts |
| `cloudwatch` | Amazon CloudWatch | 6–8 | | metrics, dashboards, alarms, Logs, (CloudTrail is auditing — say so if mentioned) |
| `optimization` | Solution Optimization | 5–7 | | availability, reliability, scaling vertical vs horizontal, single points of failure |
| `elb` | Traffic Routing with Elastic Load Balancing | 6–8 | | load balancer types at a glance, listeners/target groups/health checks |
| `autoscaling` | Amazon EC2 Auto Scaling | 9–12 | ✔ HA demo | launch template, groups, min/desired/max, scaling policies; demo: make the app highly available with ELB + Auto Scaling |
| `redesign` | Employee Directory Application Redesign | 7–9 | | the final architecture (VPC, EC2/ASG, ELB, S3, DynamoDB/RDS, CloudWatch), what changed from the first sketch |

Knowledge checks: `m1`…`m6`, one per module, written in the **last batch of its module** (batches 3, 6, 8, 10, 12, 15).

---

### Task 1: Scaffold the project from the engine
**Files (inside the project folder; sources in `../igdisco-courses-visual`, read-only):** copy then edit `index.html`, `css/app.css`, `css/igdisco.css`, `assets/igdisco-logo-light.png`, `assets/igdisco-logo-dark.png`, `js/boot.js`, `js/content.js`, `js/renderer.js`, `js/geometry.js`, `data/scenes.js`, `i18n/labels.js`, `i18n/en.js`, `i18n/km.js`, `js/ui.js`, `LICENSE`, `LICENSE-CONTENT.md`, `package.json`, `playwright.config.mjs`, `tests/tools/load.mjs`, `tests/tools/serve.mjs`, `tests/e2e/helpers.mjs`, `tests/e2e/boot.spec.mjs`, `tests/unit/icons.test.mjs`, `docs/guides/KHMER_STYLE.md`; create `README.md`, `.gitignore` (`node_modules/`, `test-results/`, `.superpowers/`), `docs/course-references.md` (heading + note only). Do not copy the four old courses' lessons/labels/references, `tests/unit/course-lessons.test.mjs`, `tests/tools/lesson-contract.mjs`, or `.superpowers/`.
**Interfaces:** Produces a booting site titled "AWS Technical Essentials" with `mods` = the six module names (EN and KM, KM per Global Constraints), `LESSON_ORDER=['whatisaws']` and one placeholder lesson `whatisaws` (module 0, 5 "Draft" steps) so the engine boots; icons, helpers and the data-driven `boot.spec.mjs` carried over (boot spec expects the module count from `TXT[lang].mods` — with six modules but one lesson, adapt it to count modules that have lessons, still a real assertion).
- [ ] **Step 1:** `git init` (local). Copy the listed files; run `node --check` on all JS.
- [ ] **Step 2:** Strip the four courses' content from scenes/texts/labels; keep `ui`, `kinds`, `lv`, the label plumbing and the labels the engine itself needs. Retitle `<title>`, header and meta ("AWS Technical Essentials"); no canonical/OG URLs; keep the IGDISCO footer and credit link.
- [ ] **Step 3:** Add the six module names (EN + KM) to `mods`; add the placeholder lesson; make the boot spec pass: `PW_CHANNEL=chrome npx playwright test` after `npm install --no-audit --no-fund` (no console/page errors, no 404s, EN and KM).
- [ ] **Step 4:** README (what it is, how to run `python3 -m http.server`, and licences, independence/trademark note). Commit (signed, as instructed by the controller).

### Task 2: Course contract tests (failing)
**Files:** Create `tests/tools/course-outline.mjs`, `tests/tools/course-contract.mjs`, `tests/unit/course.test.mjs`.
**Interfaces:** `course-outline.mjs` exports `MODULES` (array of six `{name, lessons:[{id,title,min,max,demo}]}` exactly as in the outline table; `title` = EN title) and `QUIZ_IDS=['m1','m2','m3','m4','m5','m6']`. `course-contract.mjs` exports `lessonFailures(w, lesson, moduleIndex)` (pure; returns an array of message strings) and `registryFailures(w)`. Consumes `loadSite([...])` from `tests/tools/load.mjs`.
- [ ] **Step 1: Write the tests.** Per-lesson (one `test()` per lesson id, table-driven, TypeError-safe, clear "missing" messages): id `/^[a-z]+$/`; in `LESSON_ORDER`; `S[id].mod === moduleIndex`, `lvl === 'beg'`, `min` integer 3–25; step count within `[min,max]` and equal across scenes/en/km/cap; EN `t === title`; shape rules (`goals>=4`, `ml` non-empty equal in en/km, per step `n` (≤16 EN), `h`, `p` 1–2 and same count EN/KM, `m.length===ml.length`, `chg`, kind `k` in the allowed set); KM Khmer characters in `t`, `lede`, each `h`, each paragraph and never equal to EN; demo lessons have ≥3 steps with EN `n` starting `Demo`; `docs/course-references.md` has a `## <id>` section with ≥2 `https://` links. **Registry test** (`registry is complete`): `LESSON_ORDER` equals the outline order (35 ids), ids in scenes/TXT/cap keys match `/^[a-z]+$/`, `mods` has six names per language in order (EN exact, KM Khmer chars + Latin `AWS` where the EN name contains AWS/Amazon Web Services), `QUIZ_ORDER` equals `QUIZ_IDS`.
- [ ] **Step 2:** Run `node --test tests/unit/course.test.mjs` → fails (lessons missing) with clear messages and no TypeErrors; prove non-vacuity with a scratch synthetic lesson that passes and one-aspect-broken variants that fail (hyphenated id, wrong title, 4 steps, no Demo steps, KM equals EN, `m` short, 3 paragraphs). Commit.

### Task 3: Knowledge-check engine
**Files:** Create `js/quiz.js`, `data/quiz/m1.js` (a valid 5-question placeholder set), `tests/unit/quiz.test.mjs`, `tests/e2e/quiz.spec.mjs`; Modify `index.html`, `js/ui.js`, `js/content.js`, `js/boot.js`, `css/app.css`, `i18n/en.js`, `i18n/km.js` (quiz UI strings `kc*`), `data/scenes.js` (`window.QUIZ_ORDER=['m1']`).
**Interfaces:** Data: `window.COURSEQUIZ.<id> = {id, module, q:[{id, ok, ref, en:{q,o:[4],e}, km:{q,o:[4],e}}×5]}` (adapt freely but keep these fields). UI: each module folder in the sidebar and rail ends with a "Knowledge check" entry (for ids in `QUIZ_ORDER`, shown with the module's quiz title) that opens `#quiz/<id>`; the quiz shows one question at a time (options 1–4 keys and click), instant right/wrong feedback with the explanation and the reference link, a final score with review of all answers and retry, best score saved in `localStorage`; score ≥ 80% marks the check done and counts toward the progress ring/bars (total items = lessons + quizzes). Adapt from `../kubernetes-visual/js/quiz/ui.js`, `data/quiz/*`, `.qz*` CSS and `qz*` strings (read-only) — remove exam-only parts (timer, official-exam facts, domains).
- [ ] **Step 1:** Write `tests/unit/quiz.test.mjs` first (RED): for each id in `QUIZ_ORDER` — 5 questions, unique ids, 4 distinct non-empty options in EN and KM, `ok` integer 0–3, explanation ≥40 chars EN and KM Khmer chars and not equal to EN, `ref` `^https://`, correct answers not all in one position, a `m1` module index 0; plus `QUIZ_ORDER` ids exist in `COURSEQUIZ`.
- [ ] **Step 2:** Write `tests/e2e/quiz.spec.mjs` (RED): open `#quiz/m1` (EN and KM): answering a wrong option shows feedback and the explanation; answering all correctly gives 100% and marks the entry done (sidebar/progress change); a failing score (<80%) does not mark done; keyboard 1–4 works; no console errors.
- [ ] **Step 3:** Implement; make both pass; visual check (screenshots of question, feedback, result, review in EN/KM, light/dark, mobile width 390px). Commit.

### Tasks 4–18: Lesson batches (one task per batch)
Each batch task is the same job for its listed lessons; the table above (must-cover points), the spec and `docs/guides/LESSON_AUTHORING.md` are the requirements. For each lesson in the batch: write the scene steps, EN text and captions, then KM, add the `## <id>` section to `docs/course-references.md` (pages really read), register the id in `LESSON_ORDER`; the lesson's contract test (Task 2) must pass. If the batch is the last of its module, also write that module's knowledge check (`data/quiz/mN.js`, 5 original questions EN+KM per the authoring guide), add it to `QUIZ_ORDER`, and make `tests/unit/quiz.test.mjs` pass for it. Earlier lessons must not regress; the full unit suite may stay red only for lessons of later batches. Models and review per the controller.
| Task | Batch | Lessons | Also |
|---|---|---|---|
| 4 | 1 | `whatisaws`, `globalinfra`, `interacting` | replaces the placeholder |
| 5 | 2 | `sharedresp`, `rootuser` | |
| 6 | 3 | `iam` (demo), `hosting` | knowledge check `m1` |
| 7 | 4 | `computeservice`, `ec2start`, `ec2lifecycle` (demo) | |
| 8 | 5 | `containers`, `serverlessintro`, `fargate` | |
| 9 | 6 | `lambda`, `choosecompute` | knowledge check `m2` |
| 10 | 7 | `netintro`, `vpc` | |
| 11 | 8 | `routing`, `vpcsecurity` (demo) | knowledge check `m3` |
| 12 | 9 | `storagetypes`, `filestorage`, `blockstorage` | |
| 13 | 10 | `s3` (demo), `choosestorage` | knowledge check `m4` |
| 14 | 11 | `dbintro`, `rds`, `purposebuilt` | |
| 15 | 12 | `dynamodb` (demo), `choosedb` | knowledge check `m5` |
| 16 | 13 | `monitoring`, `cloudwatch`, `optimization` | |
| 17 | 14 | `elb`, `autoscaling` (demo) | |
| 18 | 15 | `redesign` | knowledge check `m6` (all tests green after this) |

### Task 19: Integration and final verification
**Files:** Create `tests/e2e/course.spec.mjs`; Modify `README.md`, `docs/course-references.md` (index at top).
- [ ] **Step 1: Write `tests/e2e/course.spec.mjs`** (EN and KM): six module folders in order with the six names; each lesson reachable (loop over `LESSON_ORDER` reading it from the page): opens at `#<id>-1` and its last step with non-empty `#title`, no console errors, no `undefined`; the "On the exam" box absent; Next at a lesson's last step moves to the next lesson (and to the module's knowledge check at the end of a module); the six knowledge-check entries open; progress ring shows `done / 41` format correctly.
- [ ] **Step 2:** Run everything: unit suite (all green), full Playwright suite, parity (en/km key sets for `labels`, lessons, captions, quiz strings). Browser walk of every step of every lesson in EN and KM (script): no errors, no `undefined`, no Kubernetes/Portuguese words rendered, tab names not overflowing.
- [ ] **Step 3:** README final (course outline summary, how to run/test, Khmer-review note, independence note); `docs/course-references.md` index. Commit; summary with counts (lessons, steps, questions).
