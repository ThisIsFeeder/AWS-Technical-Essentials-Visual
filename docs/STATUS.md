# Build status — AWS Technical Essentials + Creating Cloud Solutions

Last updated: 2026-12-03 (final integration). Branch: `build/course`. **All 11 plan tasks are done.**

Counts (computed from the data files):

| Course | Modules | Lessons | Steps | Quizzes | Questions | Progress items |
|---|---|---|---|---|---|---|
| AWS Technical Essentials (`#whatisaws-1`) | 7 | 37 | 265 | 8 (`m1`–`m7`, `final`) | 50 | 45 |
| Creating Cloud Solutions (`#cloud`) | 4 | 16 | 133 | 4 (`s1`–`s4`) | 20 | 20 |

Plus: 1016 bilingual diagram labels (shared pool), a 40-question Mock exam (`#mock`), the Certification path (`#certs`, 16 roles).
Header tabs: Learn · Creating Cloud Solutions · Mock exam · Certification path (E2E: `tests/e2e/tabs.spec.mjs`).
The Essentials Course Introduction (classroom only) is skipped in the app.

## What remains
- **Native-speaker review of ALL Khmer** (lessons, labels, captions, quizzes, mock exam, certification page) before teaching.
- The owner may replace the Creating Cloud Solutions outline with his own syllabus (optional).
- The owner may retitle `qdeveloper` ("Amazon Q Developer"): it now mostly covers Kiro, Kiro CLI and the AWS assistant.
- AWS content drifts: re-verify against `docs/course-references.md` before each class. Known dated items: Systems Manager
  Session Manager legacy page deprecation on 2026-12-31; Advanced Networking Specialty retiring 2026-12-31; Amazon Q Developer
  IDE end of support 2027-04-30; Amazon Q Business closed to new customers.
- Behaviour note: at the last step of a course, Next opens the course's final knowledge check (`final` / `s4`) until it is
  passed; then it is disabled and reads "Course complete".

## Completed
- **Task 1 (Module 7 Generative AI refresh):** Updated `bedrockq`, `qdeveloper`, `m7`, and `final` (`fin-14`, `fin-15`) against current AWS documentation (`docs/course-references.md`). Lesson titles `Amazon Bedrock and Amazon Q` and `Amazon Q Developer` were kept unchanged per the syllabus because both guides remain active under those titles; lessons now teach Agents Classic (maintenance mode) → Amazon Bedrock AgentCore, Amazon Q Business (closed to new customers) → Amazon Quick, Console AWS assistant, and Amazon Q Developer IDE EOS (2027-04-30) → Kiro / Kiro CLI.

| Module | Lessons | Steps | Knowledge Check |
|---|---|---|---|
| 1. Introduction to Amazon Web Services | `whatisaws`, `globalinfra`, `interacting`, `sharedresp`, `rootuser`, `iam` (demo), `hosting` | 50 | `m1` (5 Qs) |
| 2. AWS Compute | `computeservice`, `ec2start`, `ec2lifecycle` (demo), `containers`, `serverlessintro`, `fargate`, `lambda`, `choosecompute` | 54 | `m2` (5 Qs) |
| 3. AWS Networking | `netintro`, `vpc`, `routing`, `vpcsecurity` (demo) | 31 | `m3` (5 Qs) |
| 4. AWS Storage | `storagetypes`, `filestorage`, `blockstorage`, `s3` (demo), `choosestorage` | 37 | `m4` (5 Qs) |
| 5. Databases on AWS | `dbintro`, `rds`, `purposebuilt`, `dynamodb` (demo), `choosedb` | 36 | `m5` (5 Qs) |
| 6. Monitoring, Load Balancing, and Scaling | `monitoring`, `cloudwatch`, `optimization`, `elb`, `autoscaling` (demo), `redesign` | 44 | `m6` (5 Qs) |
| 7. Generative AI Services on AWS | `bedrockq`, `qdeveloper` | 13 | `m7` (5 Qs) |
| Final Assessment Quiz | Comprehensive Chapters 1–7 | — | `final` (15 Qs) |

## Verification & Notes
- Unit suite (`node --test tests/unit/*.test.mjs`) and the whole Playwright suite (`--workers=4`, system Chrome) are green; see the README for commands.
- Khmer translations across all lessons, diagram labels, and quizzes should receive a native-speaker review before live classroom use.

## Licence, Mock exam
- Licence: all rights reserved (Copyright (c) 2026 Sovannareach) for the course; the reused engine code keeps its original MIT notice in `THIRD-PARTY-NOTICES.md`.
- Mock exam (`#mock`, `data/exam/course.js`, `js/exam.js`): 40 original questions (8/9/4/5/5/7/2 per module), 60 minutes, 70% to pass, EN + KM, every answer checked against official AWS pages (list in `docs/course-references.md`, section `## mockexam`). Correct positions are balanced 10/10/10/10 and the correct option is the longest in at most 35% of the questions (unit test). The Khmer text still needs review by a native speaker.
- Certification path (`#certs`, `data/certpath.js`, `js/certpath.js`): 16 AWS roles with recommended certification journeys, built from AWS's public poster and re-verified against AWS's current pages (SysOps Administrator → CloudOps Engineer, Machine Learning Specialty retired, Advanced Networking Specialty retiring 2026-12-31); our own drawings, no AWS badge art. (A fix round for contrast and error handling is being committed as of 2026-12-03.)
- **Task 2 (Multi-course engine & Creating Cloud Solutions tab):** Added `data/courses.js`, multi-course support in `js/content.js`, `js/ui.js`, `js/quiz.js`, `i18n/en.js`, `i18n/km.js`, generalized `course-outline.mjs` / `course-contract.mjs` / `course.test.mjs` / `quiz.test.mjs`, enabled the `cloud` tab (`#cloud`) with Draft placeholder `sdrequirements` and `s1`, and added `tests/e2e/multicourse.spec.mjs`.
- **Task 3 (Outline baseline & references):** Confirmed `course.test.mjs` is RED only for `solutions registry is complete` and the 15 unwritten `solutions` lessons; verified SAA-C03 domains/weightings (30% Secure, 26% Resilient, 24% High-Performing, 20% Cost-Optimized) and the 6 Well-Architected pillars in `docs/course-references.md` (`## solutions-outline`).
- Header tabs now: Learn · Creating Cloud Solutions · Mock exam · Certification path.

## Task history
All 11 tasks of `docs/superpowers/plans/2026-12-03-cloud-solutions-and-module7.md` are done: 1 Module 7 refresh; 2 multi-course engine; 3 outline verification; 4–10 the 16 Creating Cloud Solutions lessons and quizzes `s1`–`s4` in six batches (references per lesson in `docs/course-references.md`); 11 integration (`tests/e2e/tabs.spec.mjs`, `tests/unit/parity.test.mjs`, Next-to-final-quiz at the end of a course, README, this file, the author skill).
Outline notes: Module 4 is **Performance and Cost** (Operations is not an SAA-C03 domain); `perfdata` covers SAA-C03 task 3.5; `costoptimize` is the only lesson for Domain 4 (20%) and gives each of tasks 4.1–4.4 its own step. Security Hub is taught as "AWS Security Hub CSPM"; AWS Audit Manager as closed to new customers; high availability vs fault tolerance and the Lambda-versus-Fargate rule of thumb are labelled as the course's own framing.
