# AWS Technical Essentials (visual course)

Visual, animated, step-by-step lessons in English and Khmer for the AWS Technical Essentials course, used in
class (a visual explanation of each topic) and for self-learning. Static site, no build step, no runtime
dependencies (Google Fonts only).

## Header tabs

Learn (AWS Technical Essentials) · Creating Cloud Solutions · Mock exam · Certification path. Learn and Creating Cloud
Solutions show the lesson sidebar and their own progress; Mock exam and Certification path are full-width pages. Courses
are registered in `data/courses.js`. Progress is stored in the browser (`localStorage`) and counted per course.

## Course 1: AWS Technical Essentials (Syllabus v2)

- **7 modules, 37 lessons (265 animated steps)**
  1. **Introduction to Amazon Web Services** (`whatisaws`, `globalinfra`, `interacting`, `sharedresp`, `rootuser`, `iam` demo, `hosting` — 7 lessons, 50 steps)
  2. **AWS Compute** (`computeservice`, `ec2start`, `ec2lifecycle` demo, `containers`, `serverlessintro`, `fargate`, `lambda`, `choosecompute` — 8 lessons, 54 steps)
  3. **AWS Networking** (`netintro`, `vpc`, `routing`, `vpcsecurity` demo — 4 lessons, 31 steps)
  4. **AWS Storage** (`storagetypes`, `filestorage`, `blockstorage`, `s3` demo, `choosestorage` — 5 lessons, 37 steps)
  5. **Databases on AWS** (`dbintro`, `rds`, `purposebuilt`, `dynamodb` demo, `choosedb` — 5 lessons, 36 steps)
  6. **Monitoring, Load Balancing, and Scaling** (`monitoring`, `cloudwatch`, `optimization`, `elb`, `autoscaling` demo, `redesign` — 6 lessons, 44 steps)
  7. **Generative AI Services on AWS** (`bedrockq`, `qdeveloper` — 2 lessons, 13 steps)
- **8 quizzes, 50 questions (80% pass mark)**: module checks `m1`–`m7` (5 each) and the Final Assessment Quiz `final` (15). Progress items: **45** (37 lessons + 8 quizzes).

## Course 2: Creating Cloud Solutions using AWS

An original course for designing solutions, organised around the four SAA-C03 domains and the Well-Architected pillars.
**4 modules, 16 lessons (133 animated steps), 4 knowledge checks `s1`–`s4` (5 questions each, 20 total), 20 progress items.**

1. **Foundations of Solution Design** (`sdrequirements`, `sdwaf`, `sdpatterns`) — quiz `s1`
2. **Designing Secure Architectures** (`secaccess`, `secnetapp`, `secdata`, `secgovern`) — quiz `s2`
3. **Designing Resilient Architectures** (`resdecouple`, `reshighavail`, `resdr`, `resserverless`) — quiz `s3`
4. **Performance and Cost** (`perfcompute`, `perfdata`, `perfedge`, `costoptimize`, `sdcapstone`) — quiz `s4`

At the last step of a course, Next leads to the course's final knowledge check until it is passed, then reads
"Course complete".

## Mock exam and Certification path

- **Mock exam** (`#mock`): 40 original questions on the Essentials syllabus, 60 minutes, 70% to pass, English and Khmer.
- **Certification path** (`#certs`): 16 AWS roles with recommended certification journeys, our own drawings (no AWS badge art).

Lesson authoring rules: [`docs/guides/LESSON_AUTHORING.md`](docs/guides/LESSON_AUTHORING.md); Khmer style guide: [`docs/guides/KHMER_STYLE.md`](docs/guides/KHMER_STYLE.md); official AWS documentation links per lesson: [`docs/course-references.md`](docs/course-references.md). Build status: [`docs/STATUS.md`](docs/STATUS.md).

> **Note on Khmer text:** all Khmer text (lessons, diagram labels, captions, quizzes, mock exam, certification page) follows `KHMER_STYLE.md` and still needs a native-speaker review before live classroom delivery.

## Run

```sh
python3 -m http.server 8080      # then open http://localhost:8080
# or
/usr/local/opt/node@22/bin/node tests/tools/serve.mjs   # http://localhost:4173
```

## Test

```sh
npm install --no-audit --no-fund
/usr/local/opt/node@22/bin/node --test tests/unit/*.test.mjs          # contracts, quizzes, exam, EN/KM parity
PW_CHANNEL=chrome /usr/local/opt/node@22/bin/node node_modules/.bin/playwright test --workers=4   # browser suite on system Chrome
/usr/local/opt/node@22/bin/node tools/visual-check.mjs auto <lessonId[,id2]> <outDir> en,km light   # screenshot every step
```

## Author

**Sovannareach** — [LinkedIn](https://www.linkedin.com/in/sovannareach-darom-55b276188/) · See [`AUTHORS.md`](AUTHORS.md).

## Licence

© 2026 Sovannareach. All rights reserved. Third-party notices: [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
Not official AWS training; AWS is a trademark of Amazon.

## Independence notice

This is independent teaching material. It is not official AWS training and is not endorsed by Amazon Web
Services. AWS is a trademark of Amazon.com, Inc. or its affiliates, used here only to name the subject taught.
