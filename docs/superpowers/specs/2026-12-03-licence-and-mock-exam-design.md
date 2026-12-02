# Licence restructure and course mock exam (design addendum)

Status: approved by the user in conversation on 2026-12-03 ("make this project with license everything for AWS
Technical Essentials instead of the original project for K8s Visual. Also create a mock exam for this course";
screenshot of the header with a "Mock exams" tab as the model; answers: copyright holder **Sovannareach**, course
licence **All rights reserved**).
Builds on the course design `2026-12-02-aws-technical-essentials-course-design.md` and the current state of the repo
(Syllabus v2: 7 modules, 37 lessons, knowledge checks `m1`–`m7` + the 15-question `final` quiz; checkpoint `53f7e35`).

## 1. Licence and branding
### Intent
The project must carry the licence and identity of **AWS Technical Essentials**.
### Decisions (the user's)
- Copyright: `Copyright (c) 2026 Sovannareach`.
- The course (lessons, scenes/diagrams, English and Khmer text, quizzes, mock exam, documentation, and the code
  written for this project) is **All rights reserved**.
- The reused engine code stays under its original **MIT** licence.
### Legal constraint (not negotiable)
MIT requires "the above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software". The original author's notice (`Copyright (c) 2026 André Luiz`) and the MIT text must
therefore stay, verbatim, in the repository. A recent edit removed that line from `LICENSE`; it must be restored in
`THIRD-PARTY-NOTICES.md`. Text derived from the original under CC BY 4.0 (the UI strings) needs the attribution, the licence link, and a
note that changes were made.
### Result
- `LICENSE`: All rights reserved for this project + pointer to third-party notices + AWS trademark/independence
  statement + IGDISCO branding statement (neutral wording).
- `THIRD-PARTY-NOTICES.md`: original MIT notice/text verbatim, CC BY attribution, other third-party items
  (Playwright, `@fontsource/jetbrains-mono`, Google Fonts under SIL OFL).
- README licence section and the page footer say "© 2026 Sovannareach. All rights reserved." and link to the
  notices; they no longer credit or mention the original project. `LICENSE-CONTENT.md` is removed.
- `package.json`: `"license":"UNLICENSED"`.

### Revision (owner, 2026-12-03, later): remove the project name, URL and CC BY credit
The owner asked to remove its link everywhere. Applied as far as the law allows:
- MIT does **not** require the project name, a URL or any learner-facing credit; it requires only that the original
  copyright line (`Copyright (c) 2026 André Luiz`) and the MIT permission text stay in the repository. So
  `THIRD-PARTY-NOTICES.md` keeps ONLY that notice (pristine upstream text), described generically as "earlier
  MIT-licensed software", without the project name or URL. Removing even that would require rewriting the whole
  engine from scratch (not planned).
- The CC BY 4.0 attribution section is **removed**: the few UI labels that were still derived from the original
  (`ui`, `kinds`, `lv` groups) are reworded in this project's own words (English and Khmer), so no attribution applies.

## 2. Course mock exam
### Intent
A full-length practice exam for the course, in the style of the original project's "Mock exams" tab: header tabs
become **Learn** and **Mock exam**. It is practice for THIS course, not an AWS certification exam, and says so.
### Format (builder's calls, adjustable)
- 40 questions, 60 minutes, pass mark 70% (28 of 40 passes; 27 does not).
- Questions per module (lesson-count weighted): modules 1–7 = 8 / 9 / 4 / 5 / 5 / 7 / 2.
- Features (adapted from the original mock-exam engine, read-only source `../kubernetes-visual/js/quiz/ui.js`, which
  this project's current `js/quiz.js` replaced by a one-question quiz): start screen with format and per-module counts,
  countdown timer, flag for review, question map, finish confirmation listing unanswered questions, result screen
  (score, pass/fail, time used, per-module bars), full review with explanations and reference links, retry, best score,
  shuffled question and option order per attempt, the attempt (and remaining time) survives a reload, time-up
  finishes automatically, keyboard 1–4, English + Khmer.
- Route `#mock`, data `window.COURSEEXAM` in `data/exam/course.js`, loaded on demand.
### Questions
40 original questions (never AWS exam questions, never copies of the 50 existing quiz questions), mix of recall,
scenario ("which service fits…") and reasoning; each answer verified against official AWS documentation (pages
really read, listed in `docs/course-references.md` under `## mockexam`); correct positions balanced (6–14 of 40 per
position); plausible distractors; explanations say why the answer is right and why a tempting wrong one is not; EN + KM.

## 3. Two more tabs (user request, 2026-12-03; answer "option 1" for the second tab)
Header tabs, left to right: **Learn** (AWS Technical Essentials) · **Creating Cloud Solutions** · **Mock exam** ·
**Certification path**. The tab bar is data-driven and must fit four tabs at 1440 and 390 px.

### 3a. Certification path tab (`#certs`)
A data-driven page based on AWS's public "AWS Certification Paths" poster (https://d1.awsstatic.com/training-and-certification/docs/AWS_certification_paths.pdf, dated July 2024: ~19 job roles in groups Architecture, Data Analytics, Development, Operations, DevOps, Security, Networking, AI/ML; each role has an ordered path Foundational → Associate → Professional → Specialty with optional/recommended steps; plus a "which certification should I start with?" guide for people new to IT, in business roles, and IT professionals). We draw our own simple path diagrams in IGDISCO style (no AWS badge artwork, which is trademarked; certification NAMES as text only), paraphrase the role descriptions, link to the official pages, show an "as of" date and a disclaimer ("independent; verify on the official AWS Certification site"). Because the poster is 2.5 years old, every certification name and path is verified against AWS's current public certification pages when the data is written; differences (renames, retirements, new exams) use the CURRENT names and are listed in the data's `notes`. EN + KM.

### 3b. Creating Cloud Solutions (a full second course, its own tab)
The user's 20-hour intermediate course "Creating Cloud Solutions using AWS". No syllabus was supplied, so it follows the AWS Certified Solutions Architect – Associate (SAA-C03) exam-guide domains (Secure 30%, Resilient 26%, High-performing 24%, Cost-optimised 20% — to be verified on the official page) and the AWS Well-Architected Framework; the user may replace the outline with his own later. 4 modules, 16 lessons, level `int`, English + Khmer, same engine, rules and quality bar as the Essentials course; module knowledge checks `s1`–`s4` (5 questions each). It reuses the lesson/step/diagram engine; the engine gains **multi-course support** (the active tab decides which course's sidebar, progress and quizzes are shown). Lesson ids are unique across courses.

| module | lessons (id · title) |
|---|---|
| 1 Foundations of Solution Design | `sdrequirements` Gathering Requirements and Constraints · `sdwaf` The AWS Well-Architected Framework · `sdpatterns` Common Solution Patterns |
| 2 Designing Secure Architectures | `secaccess` Secure Access to AWS Resources · `secnetapp` Securing Networks and Applications · `secdata` Protecting Data · `secgovern` Governance and Auditing |
| 3 Designing Resilient Architectures | `resdecouple` Loosely Coupled Designs · `reshighavail` High Availability and Fault Tolerance · `resdr` Backup and Disaster Recovery · `resserverless` Serverless and Event-Driven Solutions |
| 4 Performance and Cost | `perfcompute` High-Performing Compute and Scaling · `perfdata` High-Performing Data Stores, Caching and Data Pipelines · `perfedge` Edge and Network Performance · `costoptimize` Cost-Optimised Design (must cover all four SAA-C03 Domain 4 task statements, one step each: 4.1 storage, 4.2 compute, 4.3 database, 4.4 network) · `sdcapstone` Capstone: Designing a Complete Solution (demo lesson) |

Step ranges: 6–9 per lesson (capstone 9–12 with ≥3 `Demo` steps).

## Non-goals
No changes to the 37 lessons; no new lessons; no per-user accounts or server.
