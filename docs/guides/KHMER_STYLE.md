# Khmer translation guide — IGDISCO Courses (English → Khmer)

Audience: Cambodian learners, beginner to intermediate, studying the IGDISCO Courses lessons (AWS Essentials, Ansible for Network Automation, Software Testing, AWS Solutions Architect). Every lesson ships in English and Khmer.
Tone: clear, friendly, natural spoken-but-written Khmer ("you" = អ្នក). Not word-for-word: re-express ideas the way a good Khmer teacher would. Keep the playful analogies (restaurant, orchestra, lunchbox...), adapt wording so they read naturally.

## Hard rules (the app breaks if you violate these)
1. Translate ONLY the human-readable text inside string literals. Never touch object keys, JS syntax, numbers, array order/length, or the number of strings.
2. Keep unchanged, exactly as in English: code, commands (`aws s3 ls`), YAML/JSON, file paths, flags, resource/field names (`InstanceType`, `Effect`), AMI IDs, URLs, version numbers, placeholders such as `{n}` `{v}` `{d}` `{p}` `{s}` `{g}` `{i}` `{c}`, HTML tags/entities (`<b>`, `<code>`, `&nbsp;`), emoji and symbols (✓ → ·).
3. Strings inside single quotes must not contain an unescaped straight apostrophe `'`. Khmer text has none; if a kept English term needs one, escape it as `\'`. Do not introduce new double quotes inside double-quoted strings. Use the typographic quotes “ ” for quoting (as the English source does).
4. Strings that are purely a command/identifier/short code stay as they are (e.g. `'aws s3 ls'`, `'t3.micro'`).
5. Keep single-letter/short UI keys like `'A'`, `'B'` and keyboard key names unchanged.
6. Use Khmer punctuation: sentences end with “។”. Keep “:” and “,” as in the source where they structure the text, but you may use Khmer ។ ៖ naturally. Keep Arabic digits (0-9), not Khmer numerals, so they match numbers in the diagrams and code.
7. Do not add spaces inside words. Khmer has no spaces between words, but put a normal space between phrases/clauses for readability, and a space between Khmer and kept English terms.
8. Short diagram labels (`ml`, `lbl`, `m` arrays) are shown inside small boxes: keep them short (similar length to the English, or shorter).

## Keep in Latin script (do NOT translate; this is how Cambodian engineers write them)
AWS, Amazon EC2, Amazon S3, Amazon VPC, IAM, AMI, Region, Availability Zone, edge location, subnet, security group, route table, Lambda, Fargate, ECS, EKS, ECR, RDS, DynamoDB, EBS, EFS, CloudWatch, Auto Scaling, load balancer, Docker, container, API, SDK, CLI, DNS, CPU, RAM, TLS, YAML, JSON, CI/CD and all `aws` CLI commands.
First time a concept appears in a lesson you may add a short Khmer gloss in the sentence, but afterwards use the English term.

## Standard Khmer vocabulary (use these consistently)
- lesson = មេរៀន; module = ម៉ូឌុល; step = ជំហាន; summary = សង្ខេប; context = បរិបទ; problem = បញ្ហា; solution = ដំណោះស្រាយ; concept = គំនិតគោល; trade-off = ការដោះដូរ (trade-off); key idea = គំនិតសំខាន់; good to know = គួរដឹង; watch out = ប្រយ័ត្ន; what changed = អ្វីដែលផ្លាស់ប្តូរ
- beginner = កម្រិតដំបូង; intermediate = កម្រិតមធ្យម; progress = ដំណើរការសិក្សា (progress); search = ស្វែងរក; theme = ស្បែក (theme); light/dark = ភ្លឺ/ងងឹត; language = ភាសា; next = បន្ទាប់; previous/back = ត្រឡប់ក្រោយ; replay = លេងម្តងទៀត; pause = ផ្អាក; resume = បន្ត; full screen = ពេញអេក្រង់; copy = ចម្លង; copied = បានចម្លង
- server = ម៉ាស៊ីនមេ (server); computer = កុំព្យូទ័រ; user = អ្នកប្រើប្រាស់; request = សំណើ (request); response/answer = ចម្លើយតប; error = កំហុស; failure/fail = បរាជ័យ; down (offline) = ដាច់/ឈប់ដំណើរការ; app/application = កម្មវិធី (app); code = កូដ; version = កំណែ; update = ធ្វើបច្ចុប្បន្នភាព; deploy/release = deploy (ដាក់ឱ្យដំណើរការ); rollback = rollback (ត្រឡប់ទៅកំណែមុន); scale up/down = ពង្រីក/បង្រួម (scale); replica = replica; desired state = ស្ថានភាពដែលចង់បាន; actual state = ស្ថានភាពជាក់ស្តែង; declare = ប្រកាស; health check = ការត្រួតពិនិត្យសុខភាព; restart = ចាប់ផ្តើមឡើងវិញ; log = log; event = event; metric = metric; monitor/observability = ការតាមដាន (observability)
- permission/access = សិទ្ធិ / ការចូលប្រើ; security = សុវត្ថិភាព; password = ពាក្យសម្ងាត់; encryption = ការអ៊ិនគ្រីប; attacker = អ្នកវាយប្រហារ; policy = គោលការណ៍ (policy); storage = ការផ្ទុកទិន្នន័យ; volume = volume; network = បណ្តាញ; port = port
- exam = ការប្រឡង; mock exam = ការប្រឡងសាកល្បង; question = សំណួរ; answer = ចម្លើយ; correct/right = ត្រឹមត្រូវ; wrong = មិនត្រឹមត្រូវ; score = ពិន្ទុ; pass = ជាប់; time left = ពេលវេលានៅសល់; domain (exam) = ដែន (domain); weight = ទម្ងន់; tips = គន្លឹះ; study order = លំដាប់នៃការសិក្សា; coverage = ការគ្របដណ្តប់; covered = គ្របដណ្តប់; partial = មួយផ្នែក; coming soon = ឆាប់ៗនេះ

## Style examples
EN: "A server is just a computer dedicated to answering requests."
KM: "server គឺគ្រាន់តែជាកុំព្យូទ័រមួយដែលឆ្លើយតបនឹងសំណើ (request) ប៉ុណ្ណោះ។"
EN: "Amazon S3 doesn’t make your code faster."
KM: "Amazon S3 មិនធ្វើឱ្យកូដរបស់អ្នករត់លឿនជាងមុនទេ។"

## Course glossary (IGDISCO Courses)

### Keep in Latin script (no translation; Khmer gloss allowed on first use only)
- AWS: EC2, S3, EBS, VPC, subnet, IAM, policy, Region, Availability Zone, Lambda, CloudWatch, Auto Scaling
- Ansible: playbook, inventory, module, role, task, handler, Jinja2, Vault

### Khmer gloss + Latin term on first use, then Latin
| Term | Khmer gloss |
|---|---|
| test case | ករណីសាកល្បង (test case) |
| defect / bug | ពិការភាព / កំហុសកម្មវិធី (defect / bug) |
| regression | ការថយក្រោយនៃមុខងារ (regression) |
| test level | កម្រិតនៃការសាកល្បង (test level) |
| coverage | ការគ្របដណ្តប់ (coverage) |
