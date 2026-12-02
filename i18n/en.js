/* AWS Technical Essentials — i18n/en.js
   Texts for the language in use: ui, kinds, lv, module names and lessons. */
window.TXT=window.TXT||{};
window.TXT.en={lbl:(window.TXT.en||{}).lbl||{},
ui:{
  "by": "made by",
  "byTitle": "Sovannareach on LinkedIn",
  "lessons": "lessons",
  "progress": "Progress",
  "search": "Find a lesson or topic…",
  "noResults": "No matches.",
  "theme": "Theme",
  "themeLight": "Light theme",
  "themeDark": "Dark theme",
  "inDiagram": "Happening now",
  "course": "Course",
  "steps": "steps",
  "lesson": "Lesson",
  "of": "of",
  "step": "Step",
  "key": "Remember this",
  "good": "Handy to know",
  "warn": "Careful",
  "changed": "Added or changed",
  "copy": "Copy",
  "copied": "Copied",
  "copyFail": "Copy it by hand",
  "end": "Course complete",
  "nextLesson": "Next lesson",
  "next": "Next",
  "replay": "Replay",
  "pause": "Pause",
  "resume": "Resume",
  "full": "Full screen",
  "inLesson": "Lesson outline",
  "back": "Back",
  "kStep": "step",
  "kReplay": "replay",
  "kPause": "pause",
  "learn": "What you'll pick up",
  "openMenu": "Show all lessons",
  "lang": "Language",
  "leg_req": "request",
  "leg_heavy": "large request",
  "leg_hc": "health probe",
  "leg_bad": "request that failed",
  "sideHide": "Collapse the menu",
  "sideShow": "Expand the menu",
  "fsHide": "Collapse the text",
  "fsShow": "Expand the text",
  "motionOn": "Play motion",
  "motionOff": "Freeze motion",
  "motionTip": "Reduced motion is on for your device. Click to play the diagram animations anyway.",
  "railProg": "Progress: {d} of {t} lessons and checks",
  "kcTitle": "Module {n} knowledge check",
  "kcQ": "Question {i} / {n}",
  "kcKeys": "Keyboard: press 1 to 4 to pick an answer.",
  "kcRight": "Correct!",
  "kcWrong": "Not quite.",
  "kcWas": "The right answer: {a}",
  "kcDoc": "Read the AWS documentation",
  "kcNext": "Next question",
  "kcSee": "See the result",
  "kcResult": "Your result",
  "kcScore": "{c} of {n} right",
  "kcPass": "Well done! You scored 80% or more, so this check is marked as done.",
  "kcFail": "Below 80%. Read the review below and try again.",
  "kcBest": "Best score: {s}%",
  "kcRetry": "Try again",
  "kcBack": "Back to the lessons",
  "kcReview": "Review your answers",
  "kcYour": "Your answer",
  "kcCorrect": "Correct answer",
  "kcBlank": "skipped",
  "kcLoading": "Loading the questions…",
  "kcMissing": "These questions could not be loaded. Check your connection and reload the page.",
  "flyEsc": "Press Esc to close",
  "flyAll": "See the whole menu",
  "tabLearn": "Learn",
  "tabMock": "Mock exam",
  "tabCloud": "Creating Cloud Solutions",
  "tabCloudS": "Cloud solutions",
  "tabCert": "Certification path",
  "tabCertS": "Cert path",
  "cpTitle": "Certification path",
  "cpIntro": "Plan your AWS certification journey: recommended paths by job role. You do not have to follow them.",
  "cpAsOf": "Paths as of {d}. AWS changes its certifications from time to time, so always confirm on the official site.",
  "cpStartH": "Which certification should I start with?",
  "cpFindH": "Find your job role",
  "cpFilterLbl": "Filter roles by group",
  "cpAll": "All",
  "cpCount": "{n} roles shown",
  "cpPathLbl": "Certification path for {r}",
  "cpOptional": "Optional",
  "cpRecommended": "Recommended",
  "cpRetiring": "Retiring",
  "cpRenamed": "Renamed",
  "cpDeeper": "Go deeper",
  "cpLegendH": "How to read the paths",
  "cpLegendSolid": "Solid outline: a main step on the route",
  "cpLegendDashed": "Dashed outline: optional or recommended",
  "cpLegendDeeper": "Go deeper: certifications to add later, after the main route",
  "cpLegendTag": "A small tag on a certification (for example Retiring) means AWS changed it. Hover over the certification to read the note; screen readers read it with the certification.",
  "cpChangedH": "What changed since the poster?",
  "cpSource": "Source",
  "cpLinksH": "Official sources",
  "cpPoster": "AWS Certification Paths poster (PDF, July 2024)",
  "cpOfficial": "Official AWS Certification site",
  "cpDisc": "Independent summary, not affiliated with or endorsed by AWS. Check the official AWS Certification site before planning an exam.",
  "cpLoading": "Loading the certification paths…",
  "cpMissing": "The certification paths could not be loaded. Check your connection and reload the page.",
  "cpNewTab": "(opens in a new tab)",
  "cpStepOf": "Step {i} of {n}",
  "exTitle": "Mock exam",
  "exLede": "A full practice exam across all seven modules. Use it to find out how well the lessons have stuck before you move on.",
  "exFmt": "{n} questions · {m} min · {p}% to pass",
  "exMods": "Questions per module",
  "exQn": "{n} questions",
  "exNotice": "This is practice for this course only. It is not an AWS certification exam, and it does not predict how you would do in one.",
  "exStart": "Start the exam",
  "exContinue": "Continue the exam",
  "exNew": "Start a new attempt",
  "exOpen": "An attempt is in progress: {t} left.",
  "exBest": "Best score: {s}%",
  "exQ": "Question {i} of {n}",
  "exTime": "Time left",
  "exLow": "Time check: {t} left.",
  "exFinish": "Finish exam",
  "exPrev": "Previous",
  "exNext": "Next",
  "exFlag": "Flag for review",
  "exFlagged": "Flagged for review",
  "exMap": "Question map",
  "exMapAns": "Answered",
  "exMapOpen": "Not answered",
  "exMapFlag": "Flagged",
  "exMapCur": "Current",
  "exConfirm": "Finish the exam now? Not answered: {u} · flagged: {f}. Questions left blank count as wrong.",
  "exKeep": "Keep working",
  "exYes": "Finish and see the result",
  "exKeys": "Keyboard: 1 to 4 pick an answer, ← → move between questions, F flags the question.",
  "exResult": "Your result",
  "exScore": "{c} of {n} right",
  "exPass": "You passed: {p}% is at or above the {t}% pass mark.",
  "exFail": "Not passed yet: {p}% is below the {t}% pass mark. Read the review below and try again.",
  "exUsed": "Time used: {t}",
  "exTimeUp": "Time ran out, so the exam was finished for you.",
  "exByMod": "Score by module",
  "exRetry": "Take it again",
  "exBackStart": "Back to the start screen",
  "exReview": "Review of every question",
  "exYour": "Your answer",
  "exCorrect": "Correct answer",
  "exBlank": "not answered",
  "exDoc": "Read the AWS documentation",
  "exLoading": "Loading the questions…",
  "exMissing": "These questions could not be loaded. Check your connection and reload the page.",
  "finalTitle": "Final Assessment Quiz",
  "courseEss": "AWS Technical Essentials",
  "courseSol": "Creating Cloud Solutions using AWS"
},
kinds:{"context":"Background","problem":"Challenge","solution":"Approach","concept":"Idea","tradeoff":"Pros and cons","summary":"Recap"},
lv:{"beg":"Starter","int":"Intermediate","adv":"Deep dive"},
mods:["Introduction to Amazon Web Services","AWS Compute","AWS Networking","AWS Storage","Databases on AWS","Monitoring, Load Balancing, and Scaling","Generative AI Services on AWS"],
mods2:["Foundations of Solution Design","Designing Secure Architectures","Designing Resilient Architectures","Performance and Cost"],
les:{
 "whatisaws": {
  "t": "What Is AWS?",
  "lede": "Meet the Employee Directory app and see how AWS replaces upfront office hardware with on-demand cloud services you pay for as you use them.",
  "ml": [
   "Model",
   "Focus",
   "Where",
   "Status"
  ],
  "goals": [
   [
    "Compare on-premises servers with cloud computing and pay-as-you-go pricing",
    2
   ],
   [
    "Tell cloud-based, hybrid, and on-premises deployment models apart",
    5
   ],
   [
    "Name the core AWS service categories",
    6
   ],
   [
    "Connect the Employee Directory problem to AWS building blocks",
    7
   ]
  ],
  "steps": [
   {
    "n": "Directory app",
    "h": "The Employee Directory app",
    "p": [
     "A growing company runs an internal Employee Directory web app so staff can look up teammates, departments, and office locations. Today, everything sits on one server in the office: the web app, a database of staff records, and a folder of profile photos.",
     "As the company hires more people, that single machine becomes the core of this course: step by step, we will move and rebuild the directory on Amazon Web Services (AWS)."
    ],
    "key": "Every lesson in this course builds on the same Employee Directory application.",
    "m": [
     "On-premises",
     "Directory app",
     "Office",
     "+running"
    ],
    "chg": [
     [
      "+",
      "Office server hosting the app, database, and photos"
     ]
    ]
   },
   {
    "n": "On-premises",
    "h": "The limits of owning hardware",
    "p": [
     "With on-premises hardware, you buy servers up front based on a guess. On Monday morning when everyone searches the directory at once, CPU shoots past 90% and pages slow down.",
     "At night and on weekends the hardware sits nearly idle, yet you already paid for the servers, power, cooling, and spare drives."
    ],
    "warn": "Buying for peak demand wastes money most of the week; buying for average demand leaves users waiting during peaks.",
    "m": [
     "Fixed",
     "Peak overload",
     "Office",
     "!CPU 90%"
    ],
    "chg": [
     [
      "~",
      "Server hits 90% CPU under peak staff traffic"
     ],
     [
      "~",
      "Database sits mostly idle after hours"
     ]
    ]
   },
   {
    "n": "Cloud model",
    "h": "What cloud computing changes",
    "p": [
     "Cloud computing is the on-demand delivery of IT resources over the internet with pay-as-you-go pricing. Instead of buying, owning, and maintaining physical data centers and servers, you rent compute, storage, and databases from AWS as you need them.",
     "You provision capacity in minutes and release it when demand drops, rather than waiting weeks for hardware delivery."
    ],
    "key": "AWS handles the physical data centers and hardware so your team can focus on the application.",
    "m": [
     "AWS Cloud",
     "On-demand pool",
     "Internet",
     "+elastic"
    ],
    "chg": [
     [
      "+",
      "AWS Cloud pool: EC2 compute, S3 storage, RDS database"
     ],
     [
      "~",
      "Traffic moves from fixed office hardware to cloud services"
     ]
    ]
   },
   {
    "n": "Pay-as-you-go",
    "h": "Pay-as-you-go vs fixed capacity",
    "p": [
     "Pay-as-you-go swaps upfront capital expense for variable operating expense. You stop guessing capacity months ahead and pay only for the compute, storage, and data transfer you actually consume.",
     "The trade-off is cost discipline: resources left running overnight still add to the bill, so teams monitor usage and turn off what they do not need."
    ],
    "good": "You can start small on AWS without a large upfront commitment and scale as the Employee Directory grows.",
    "m": [
     "Pay-as-you-go",
     "Variable cost",
     "AWS Cloud",
     "+metered"
    ],
    "chg": [
     [
      "+",
      "Usage meter tracking pay-per-use compute"
     ],
     [
      "~",
      "Fixed upfront server compared beside metered cloud compute"
     ]
    ]
   },
   {
    "n": "3 models",
    "h": "Cloud, hybrid, and on-premises",
    "p": [
     "Teams adopt the cloud in three main deployment models. In a cloud-based deployment, every part of the application runs in the cloud. In an on-premises (private cloud) deployment, resources run in your own facility using virtualization and management tools.",
     "A hybrid deployment connects cloud resources with existing non-cloud systems — useful during a phased migration or when specific records must remain on-site."
    ],
    "tbl": {
     "h": [
      "Model",
      "Where it runs",
      "Typical reason"
     ],
     "r": [
      [
       "Cloud-based",
       "Fully on AWS",
       "Elastic scale and managed services"
      ],
      [
       "Hybrid",
       "AWS + on-premises",
       "Gradual migration or local data links"
      ],
      [
       "On-premises",
       "Your own data center",
       "Dedicated local hardware or strict rules"
      ]
     ]
    },
    "m": [
     "3 models",
     "Where to run",
     "Cloud / Local",
     "+options"
    ],
    "chg": [
     [
      "+",
      "Three alternatives: cloud-based, hybrid, and on-premises"
     ]
    ]
   },
   {
    "n": "Categories",
    "h": "Core AWS service categories",
    "p": [
     "AWS organizes hundreds of services into core categories by the job they do. Compute services (such as Amazon EC2 and AWS Lambda) run your code; Storage (such as Amazon S3) keeps files; Databases (such as Amazon RDS and Amazon DynamoDB) hold structured or key-value records.",
     "Networking (such as Amazon VPC) isolates and routes traffic, Security (such as IAM) controls access, and Monitoring (such as Amazon CloudWatch) tracks health and cost."
    ],
    "m": [
     "6 categories",
     "Building blocks",
     "AWS",
     "+catalog"
    ],
    "chg": [
     [
      "+",
      "Six service groups: compute, storage, database, network, security, monitor"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "From office server to AWS",
    "p": [
     "Instead of squeezing the entire Employee Directory onto one office server, AWS lets you pick dedicated building blocks for each job: compute for the web tier, a managed database for staff records, object storage for photos, and IAM to guard access.",
     "Next, you will see where those AWS services physically run around the world."
    ],
    "m": [
     "Directory",
     "4 building blocks",
     "AWS Cloud",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Compute, database, storage, and IAM mapped for the Directory app"
     ]
    ]
   }
  ]
 },
 "globalinfra": {
  "t": "AWS Global Infrastructure",
  "lede": "See how AWS organizes physical data centers into Regions, Availability Zones, and edge locations so applications stay close to users and survive hardware failures.",
  "ml": [
   "Scope",
   "Focus",
   "Resilience",
   "Status"
  ],
  "goals": [
   [
    "Explain what an AWS Region is and how data stays inside it",
    2
   ],
   [
    "Weigh the four factors for choosing a Region",
    3
   ],
   [
    "Describe an Availability Zone and why Multi-AZ prevents a single point of failure",
    6
   ],
   [
    "Explain how CloudFront uses edge locations to lower latency",
    7
   ]
  ],
  "steps": [
   {
    "n": "Global reach",
    "h": "Where AWS actually runs",
    "p": [
     "Your Employee Directory does not float in an abstract cloud — every server, bucket, and database runs inside real physical facilities operated by AWS around the world.",
     "AWS groups that global footprint into three layers: Regions for hosting core workloads, Availability Zones inside each Region for fault isolation, and edge locations near users for fast content delivery."
    ],
    "m": [
     "Global",
     "3 layers",
     "Worldwide",
     "+mapped"
    ],
    "chg": [
     [
      "+",
      "Regions and an Edge location serving users"
     ]
    ]
   },
   {
    "n": "Regions",
    "h": "AWS Regions: isolated geographic areas",
    "p": [
     "An AWS Region is a separate physical geographic area, such as ap-southeast-1 (Singapore) or us-east-1 (N. Virginia). Each Region is independent and isolated from other Regions.",
     "By default, your data stays inside the Region you select — for example, Employee Directory photos uploaded to an S3 bucket in one Region are not automatically copied to other Regions unless you configure replication."
    ],
    "key": "Pick the Region deliberately when you create resources: data stays there unless you choose to copy it.",
    "m": [
     "Region",
     "Geographic isolation",
     "1 Region",
     "+contained"
    ],
    "chg": [
     [
      "+",
      "ap-southeast-1 running EC2 and S3, isolated from us-east-1"
     ]
    ]
   },
   {
    "n": "Pick a Region",
    "h": "Four factors when choosing a Region",
    "p": [
     "When choosing where to host the Employee Directory, balance four factors. First, compliance and data governance: laws or company policies may dictate which country your data must stay in. Second, latency: a Region closer to your employees answers faster.",
     "Third, service availability: some newer AWS services or instance types launch in selected Regions first. Fourth, cost: prices for the same resource can differ between Regions."
    ],
    "tbl": {
     "h": [
      "Factor",
      "Question to ask"
     ],
     "r": [
      [
       "Compliance",
       "Must staff data stay in a specific country or legal area?"
      ],
      [
       "Latency",
       "Which Region is closest in network distance to our users?"
      ],
      [
       "Services",
       "Are all required services and features available there?"
      ],
      [
       "Cost",
       "How do compute, storage, and data-transfer prices compare?"
      ]
     ]
    },
    "m": [
     "4 factors",
     "Decision trade-off",
     "Region",
     "+evaluated"
    ],
    "chg": [
     [
      "+",
      "Compliance, latency, services, and cost linked to Region choice"
     ]
    ]
   },
   {
    "n": "AZs",
    "h": "Inside a Region: Availability Zones",
    "p": [
     "Each AWS Region contains multiple isolated locations called Availability Zones (AZs). An AZ consists of one or more discrete data centers, each with redundant power, cooling, and networking.",
     "AZs within a Region are separated by meaningful distance so a local outage should not hit all of them, yet close enough to connect over low-latency, redundant metro fiber links."
    ],
    "key": "One AZ is one or more discrete data centers with independent power and networking — not just a single server rack.",
    "m": [
     "AZs",
     "Discrete data centers",
     "Inside Region",
     "+redundant"
    ],
    "chg": [
     [
      "+",
      "Region holding 3 Availability Zones linked by metro fiber"
     ]
    ]
   },
   {
    "n": "Single AZ",
    "h": "What happens in a single AZ",
    "p": [
     "If the entire Employee Directory runs inside a single AZ, that zone becomes a single point of failure.",
     "Even with strong data center design, if a major fault takes AZ 1 offline, every request from staff fails until that zone recovers — even though AZ 2 in the same Region is completely healthy and sitting empty."
    ],
    "warn": "Deploying into only one AZ leaves your app vulnerable to a single-zone outage.",
    "m": [
     "1 AZ",
     "Single point of failure",
     "AZ 1 down",
     "!outage"
    ],
    "chg": [
     [
      "~",
      "AZ 1 goes down; requests fail with AZ 2 unused"
     ]
    ]
   },
   {
    "n": "Multi-AZ",
    "h": "High availability with Multi-AZ",
    "p": [
     "Spreading the Employee Directory across two or more AZs inside the same Region removes that single-zone bottleneck. A load balancer routes traffic only to healthy instances, so when AZ 1 fails, AZ 2 keeps serving users.",
     "The trade-off is extra cost: running redundant capacity across zones and transferring data between AZs adds to your bill, so teams weigh uptime needs against budget."
    ],
    "good": "Many AWS managed services offer Multi-AZ options that replicate data across zones for you.",
    "m": [
     "Multi-AZ",
     "Fault isolation",
     "2+ AZs",
     "+resilient"
    ],
    "chg": [
     [
      "+",
      "ELB routing around failed AZ 1 to active EC2 in AZ 2"
     ]
    ]
   },
   {
    "n": "Edge locations",
    "h": "Edge locations and Amazon CloudFront",
    "p": [
     "Beyond Regions, AWS operates a global network of edge locations (Points of Presence) close to end users. Amazon CloudFront uses these edge locations to cache static content such as employee profile photos, styles, and scripts.",
     "When a remote branch opens the directory, the nearest edge location answers right away if the file is cached; otherwise, CloudFront fetches it from your S3 origin in the Region and caches it for the next visitor."
    ],
    "m": [
     "Edge",
     "CloudFront CDN",
     "Near users",
     "+low latency"
    ],
    "chg": [
     [
      "+",
      "Edge location caching content in front of the S3 origin"
     ]
    ]
   }
  ]
 },
 "interacting": {
  "t": "Interacting with AWS",
  "lede": "Explore the three ways people and programs manage AWS — Console, CLI, and SDKs — and the signed HTTPS API requests running underneath all three.",
  "ml": [
   "Interface",
   "Audience",
   "Transport",
   "Status"
  ],
  "goals": [
   [
    "Compare the AWS Management Console, AWS CLI, and AWS SDKs",
    1
   ],
   [
    "Know when to use the Console vs automating with the CLI",
    3
   ],
   [
    "Explain how application code uses an AWS SDK",
    4
   ],
   [
    "Describe how Signature Version 4 signs HTTPS API requests underneath all three",
    5
   ]
  ],
  "steps": [
   {
    "n": "Three paths",
    "h": "Three ways to talk to AWS",
    "p": [
     "You can interact with AWS through three interfaces: the AWS Management Console, the AWS Command Line Interface (CLI), or AWS Software Development Kits (SDKs).",
     "Pick the path that fits the job. Underneath every click, terminal command, or SDK method call, your client sends HTTPS requests to AWS service APIs."
    ],
    "key": "Console, CLI, and SDKs are three doors into the exact same AWS APIs.",
    "m": [
     "3 tools",
     "Human or code",
     "HTTPS",
     "+unified"
    ],
    "chg": [
     [
      "+",
      "Console, AWS CLI, and AWS SDK as three alternatives hitting the AWS API"
     ]
    ]
   },
   {
    "n": "Console",
    "h": "AWS Management Console",
    "p": [
     "The AWS Management Console is a browser-based graphical user interface. It is ideal for exploring services, inspecting resource health visually, checking billing, and running one-off setup steps without writing code.",
     "The trade-off is repeatability: clicking through dozens of screens by hand is slow and easy to misconfigure when you build multiple environments."
    ],
    "m": [
     "Console",
     "Visual web UI",
     "Browser",
     "+interactive"
    ],
    "chg": [
     [
      "+",
      "Browser flow from user through Console to AWS API"
     ]
    ]
   },
   {
    "n": "AWS CLI",
    "h": "AWS Command Line Interface (CLI)",
    "p": [
     "The AWS CLI is an open-source tool (aws) that lets you control AWS services from a terminal shell and automate tasks in scripts.",
     "For example, running aws sts get-caller-identity calls the Security Token Service API and returns your current account ID and IAM identity ARN — handy for verifying which credentials your shell is using."
    ],
    "good": "Anything you can script in the CLI can be version-controlled and repeated consistently.",
    "m": [
     "AWS CLI",
     "Terminal & scripts",
     "Shell",
     "+automated"
    ],
    "chg": [
     [
      "+",
      "Terminal flow from user through AWS CLI to AWS API"
     ]
    ]
   },
   {
    "n": "AWS SDKs",
    "h": "AWS Software Development Kits (SDKs)",
    "p": [
     "When the Employee Directory application needs to upload a staff photo to S3 or query a database, no human clicks the Console. Your application code calls an AWS SDK for its language (such as Python, JavaScript, Java, Go, or .NET).",
     "SDKs wrap raw HTTP endpoints into native classes and methods, handle retries, parse responses, and load credentials automatically."
    ],
    "m": [
     "AWS SDK",
     "Application code",
     "In app",
     "+programmatic"
    ],
    "chg": [
     [
      "+",
      "Directory app calling S3 API through an AWS SDK"
     ]
    ]
   },
   {
    "n": "Signed API",
    "h": "Under the hood: signed HTTPS requests",
    "p": [
     "Every request to an AWS API must prove who sent it and that it was not altered on the wire. AWS typically uses Signature Version 4 (SigV4): the CLI or SDK derives a signing key from your secret credentials, hashes the request, and adds a signature in the Authorization header over HTTPS.",
     "If a request has a bad signature or tampered content, AWS rejects it before touching your resources. Using the CLI or an SDK handles all signing automatically, as when you run aws ec2 describe-regions."
    ],
    "key": "Never implement SigV4 by hand unless you have no SDK — the CLI and SDKs sign every request for you.",
    "m": [
     "SigV4",
     "Cryptographic auth",
     "HTTPS",
     "+verified"
    ],
    "chg": [
     [
      "+",
      "SigV4 signing step validating CLI/SDK calls and rejecting tampered requests"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Picking the right interface",
    "p": [
     "Use the Console to learn, inspect, and check billing; use the CLI for terminal workflows and shell scripts; use an SDK inside your application code.",
     "Whichever interface you choose, AWS receives a signed HTTPS API request and checks your IAM permissions before running the action."
    ],
    "tbl": {
     "h": [
      "Interface",
      "Best for",
      "Who uses it"
     ],
     "r": [
      [
       "Management Console",
       "Visual exploration, billing, quick checks",
       "Admins and learners in a browser"
      ],
      [
       "AWS CLI",
       "Terminal automation and shell scripts",
       "Admins and CI/CD pipelines"
      ],
      [
       "AWS SDKs",
       "Calling AWS services directly from code",
       "Applications like Employee Directory"
      ]
     ]
    },
    "m": [
     "All 3",
     "Same signed API",
     "HTTPS",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Console, CLI, and SDK all routing through SigV4 to the AWS API"
     ]
    ]
   }
  ]
 },
 "sharedresp": {
  "t": "Security and the AWS Shared Responsibility Model",
  "lede": "Learn where AWS security duties end and yours begin — and how that boundary shifts from virtual servers to managed and serverless services.",
  "ml": [
   "Service tier",
   "AWS owns",
   "You own",
   "Status"
  ],
  "goals": [
   [
    "Distinguish security OF the cloud from security IN the cloud",
    1
   ],
   [
    "List the physical and infrastructure layers AWS manages",
    2
   ],
   [
    "Identify customer duties on IaaS like Amazon EC2",
    4
   ],
   [
    "Explain how responsibility shifts on managed and serverless services like RDS, S3, and Lambda",
    6
   ]
  ],
  "steps": [
   {
    "n": "Shared job",
    "h": "Security is a shared job",
    "p": [
     "Moving the Employee Directory to AWS does not hand all security over to AWS. Under the AWS Shared Responsibility Model, AWS is responsible for security OF the cloud, while you are responsible for security IN the cloud.",
     "AWS protects the infrastructure that runs all cloud services. You protect your data, identities, and service configurations inside your account."
    ],
    "key": "AWS secures the cloud itself; you secure what you put and configure in it.",
    "m": [
     "Shared",
     "Infrastructure vs data",
     "Account",
     "+split"
    ],
    "chg": [
     [
      "+",
      "Customer layers on the left (orange) and AWS layers on the right (blue)"
     ]
    ]
   },
   {
    "n": "Of the cloud",
    "h": "Security of the cloud (AWS)",
    "p": [
     "Security OF the cloud covers the global infrastructure: physical data centers (perimeter guards, badge access, power, cooling), compute and storage hardware, the global network, and the virtualization layer (host operating system and hypervisor).",
     "Customers never enter AWS data centers or patch host hypervisors — AWS operates, monitors, and audits those foundational layers."
    ],
    "m": [
     "Foundation",
     "Physical & host",
     "AWS DC",
     "+AWS managed"
    ],
    "chg": [
     [
      "+",
      "AWS managing hardware, network, and virtualization inside its data centers"
     ]
    ]
   },
   {
    "n": "In the cloud",
    "h": "Security in the cloud (you)",
    "p": [
     "Security IN the cloud is what you control inside your AWS account: your data, who can access it via IAM policies, and how you configure network and encryption settings.",
     "Even on top of secure AWS hardware, leaving a bucket public by mistake or giving every user admin permissions creates risk that only you can prevent."
    ],
    "warn": "AWS does not automatically classify your data or lock down overly broad IAM permissions you create.",
    "m": [
     "Account",
     "Data, IAM, config",
     "Your account",
     "+your duty"
    ],
    "chg": [
     [
      "+",
      "Your responsibility for encrypted data, IAM permissions, and service config"
     ]
    ]
   },
   {
    "n": "IaaS: EC2",
    "h": "Infrastructure services: Amazon EC2",
    "p": [
     "Your exact duties depend on the service you pick. Amazon EC2 gives you Infrastructure as a Service (IaaS): virtual servers where you control the operating system.",
     "AWS secures the physical hardware and hypervisor, while you must patch the guest OS (Linux or Windows), patch your Employee Directory code, and configure security group firewall rules."
    ],
    "m": [
     "EC2 (IaaS)",
     "Host & hypervisor",
     "Guest OS, SG, app",
     "+high control"
    ],
    "chg": [
     [
      "+",
      "EC2 split: AWS owns hardware + virtualization; you own guest OS, SG, and app"
     ]
    ]
   },
   {
    "n": "Managed: RDS",
    "h": "Managed services: Amazon RDS",
    "p": [
     "With a managed service such as Amazon RDS, AWS takes on more of the operational stack: hardware, host OS patching, and database engine installation and patching.",
     "You no longer log into an operating system to apply security updates, though you still manage database user accounts, network access via security groups, and encryption choices."
    ],
    "good": "Choosing managed services shrinks the OS and software patching work your team has to do.",
    "m": [
     "RDS (Managed)",
     "Host, OS, DB engine",
     "Users, SG, crypto",
     "+less patching"
    ],
    "chg": [
     [
      "+",
      "AWS takes over OS patching and DB engine; you keep DB users, SG, and encryption"
     ]
    ]
   },
   {
    "n": "Serverless: S3",
    "h": "Abstracted services: S3 and Lambda",
    "p": [
     "With abstracted and serverless services like Amazon S3 (object storage) or AWS Lambda (serverless functions), AWS manages the hardware, operating system, storage disks, and runtime environment.",
     "Your focus narrows to what matters most for your business: your function code, IAM roles and policies, S3 bucket policies and Block Public Access, and data encryption."
    ],
    "key": "No matter how managed the service is, you always own your data and who is allowed to access it.",
    "m": [
     "S3 · Lambda",
     "Platform & runtime",
     "Data & IAM",
     "+minimal ops"
    ],
    "chg": [
     [
      "+",
      "AWS runs hardware, OS/runtime, and service; you own data, IAM, and policies"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "How the split shifts by service",
    "p": [
     "As you move from IaaS (EC2) to managed databases (RDS) to abstracted and serverless services (S3 and Lambda), AWS manages more layers underneath and your team focuses more on data, IAM, and configuration.",
     "The trade-off is control vs operational effort: EC2 gives full OS control with full patching duty, while managed and serverless services reduce maintenance at the cost of less OS-level control."
    ],
    "tbl": {
     "h": [
      "Layer",
      "EC2",
      "RDS",
      "S3 · λ"
     ],
     "r": [
      [
       "Facilities & HW",
       "AWS",
       "AWS",
       "AWS"
      ],
      [
       "Host & VM",
       "AWS",
       "AWS",
       "AWS"
      ],
      [
       "OS / runtime",
       "You",
       "AWS",
       "AWS"
      ],
      [
       "Firewall / VPC",
       "You",
       "You",
       "You"
      ],
      [
       "Data & IAM",
       "You",
       "You",
       "You"
      ]
     ]
    },
    "m": [
     "All tiers",
     "Shifting boundary",
     "3 service types",
     "+compared"
    ],
    "chg": [
     [
      "+",
      "Side-by-side comparison showing AWS scope growing from EC2 to S3 and Lambda"
     ]
    ]
   }
  ]
 },
 "rootuser": {
  "t": "Protecting the AWS Root User",
  "lede": "Understand why the AWS account root user has unrestricted power, how to lock it down with MFA and no access keys, and which tasks actually require it.",
  "ml": [
   "Identity",
   "Access",
   "Protection",
   "Status"
  ],
  "goals": [
   [
    "Explain what the AWS account root user is and why it has unrestricted access",
    1
   ],
   [
    "Enable MFA and avoid creating root access keys to protect the account",
    3
   ],
   [
    "Use an IAM admin identity instead of the root user for daily work",
    4
   ],
   [
    "Identify the few tasks that genuinely require root user credentials",
    5
   ]
  ],
  "steps": [
   {
    "n": "Root user",
    "h": "Meet the AWS account root user",
    "p": [
     "When you first create an AWS account, you sign up with a single email address and password. That login creates the AWS account root user — the founding identity of the account.",
     "The root user has complete, unrestricted access to every AWS service, billing setting, and resource in the account, and cannot be restricted by IAM permission policies inside that standalone account."
    ],
    "key": "One email and password at account creation gives the root user total control over everything inside the account.",
    "m": [
     "Root user",
     "Unrestricted",
     "Account-wide",
     "+created"
    ],
    "chg": [
     [
      "+",
      "Account email creating the root user with unrestricted access to EC2, S3, and billing"
     ]
    ]
   },
   {
    "n": "Daily risk",
    "h": "Why daily root use is dangerous",
    "p": [
     "Using the root user for everyday work puts the entire account one leaked password or phished browser session away from total takeover.",
     "An attacker with root credentials (especially without multi-factor authentication) could wipe data, run up massive compute bills, lock out administrators, or even close the AWS account."
    ],
    "warn": "Never share root credentials or use the root user for routine tasks or scripting.",
    "m": [
     "Root user",
     "Full takeover risk",
     "No MFA",
     "!exposed"
    ],
    "chg": [
     [
      "+",
      "Attacker targeting unprotected root user and compromising all account resources"
     ]
    ]
   },
   {
    "n": "Enable MFA",
    "h": "Enable MFA and avoid root access keys",
    "p": [
     "Protect the root user immediately by enabling Multi-Factor Authentication (MFA) — requiring a time-based code or hardware security key in addition to the password.",
     "Just as important: do not create long-term access keys for the root user. If root access keys exist on an account, delete them so programmatic tools cannot hold unrestricted root keys."
    ],
    "good": "AWS requires MFA on root users and recommends removing any root access keys.",
    "m": [
     "Root + MFA",
     "Password + token",
     "No root keys",
     "+hardened"
    ],
    "chg": [
     [
      "+",
      "MFA gate protecting account access"
     ],
     [
      "-",
      "Long-term root access keys avoided / disabled"
     ]
    ]
   },
   {
    "n": "Admin identity",
    "h": "Lock away root and use an IAM admin",
    "p": [
     "Once MFA is enabled, lock the root credentials away safely and stop signing in as root for daily administration.",
     "Instead, create an administrative IAM user (or use IAM Identity Center / an IAM admin role) protected by its own MFA, and use that identity for building and managing the Employee Directory."
    ],
    "key": "Create a separate IAM admin identity for daily work and keep root credentials in reserve.",
    "m": [
     "IAM admin",
     "Daily operations",
     "Root locked",
     "+separated"
    ],
    "chg": [
     [
      "~",
      "Root user locked away at the top"
     ],
     [
      "+",
      "Admin IAM identity with MFA handling daily AWS management"
     ]
    ]
   },
   {
    "n": "Root-only tasks",
    "h": "Tasks reserved for the root user",
    "p": [
     "Almost everything in AWS can be done by an IAM administrator, except a small list of root-only tasks: changing account settings (account name, root email, or root password), closing the account, activating IAM access to the Billing console, or restoring permissions if admins accidentally lock themselves out.",
     "In multi-account setups using AWS Organizations, centralized root access lets management admins run privileged tasks with short-lived sessions instead of keeping per-account root passwords."
    ],
    "m": [
     "Root only",
     "Account-level acts",
     "Rarely needed",
     "+scoped"
    ],
    "chg": [
     [
      "+",
      "Root user reserved for account settings, closing the account, and billing access"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Root user protection checklist",
    "p": [
     "Keep the root user strictly for account-level emergencies and the few root-only tasks: enable MFA, delete or avoid root access keys, and lock root credentials away.",
     "For everything else — deploying the Employee Directory, configuring S3, or managing billing once IAM billing access is enabled — sign in with an IAM admin identity."
    ],
    "tbl": {
     "h": [
      "Practice",
      "Root user",
      "IAM admin identity"
     ],
     "r": [
      [
       "Daily AWS work",
       "Never",
       "Yes (with MFA)"
      ],
      [
       "Access keys",
       "Do not create",
       "Avoid; prefer roles"
      ],
      [
       "MFA",
       "Required",
       "Required"
      ],
      [
       "Account closure",
       "Root-only task",
       "Not allowed"
      ]
     ]
    },
    "m": [
     "2 identities",
     "Separated duties",
     "MFA on both",
     "+protected"
    ],
    "chg": [
     [
      "+",
      "Side-by-side split: root user locked for rare root-only tasks vs IAM admin for daily work"
     ]
    ]
   }
  ]
 },
 "iam": {
  "t": "AWS Identity and Access Management (IAM)",
  "lede": "Control who can access AWS and what they are allowed to do using users, groups, roles, AWS STS temporary credentials, and least-privilege JSON policies.",
  "ml": [
   "Control",
   "Credential",
   "Scope",
   "Status"
  ],
  "goals": [
   [
    "Tell authentication (who you are) apart from authorization (what you can do)",
    1
   ],
   [
    "Organize human permissions with IAM users, groups, and JSON policies",
    4
   ],
   [
    "Explain why IAM roles and AWS STS temporary credentials beat long-term access keys",
    6
   ],
   [
    "Walk through securing the Employee Directory with an IAM policy, group, user, and EC2 role",
    10
   ]
  ],
  "steps": [
   {
    "n": "AuthN vs AuthZ",
    "h": "Authentication vs authorization",
    "p": [
     "Every AWS API call passes two distinct checks in IAM. Authentication (AuthN) verifies who is making the request — via a sign-in password and MFA in the Console, or SigV4 cryptographic signing in the CLI and SDKs.",
     "Authorization (AuthZ) checks what that authenticated identity is permitted to do against IAM policies before touching any AWS resource."
    ],
    "key": "Authentication proves who you are; authorization decides which actions on which resources are allowed.",
    "m": [
     "AuthN + AuthZ",
     "Identity + policy",
     "Every request",
     "+gated"
    ],
    "chg": [
     [
      "+",
      "Sequential gate from identity to AuthN, AuthZ, and AWS resources"
     ]
    ]
   },
   {
    "n": "Users & groups",
    "h": "IAM users and IAM groups",
    "p": [
     "An IAM user is a long-term identity for a person or workload, while an IAM group is a collection of IAM users. Attaching policies to a group gives every member of that group the same permissions.",
     "Using groups keeps access clean as staff join or leave: you move a user between groups rather than editing individual user policies. Groups cannot be nested inside other groups."
    ],
    "m": [
     "Users & groups",
     "Shared policies",
     "Human teams",
     "+organized"
    ],
    "chg": [
     [
      "+",
      "IAM group holding two users and sharing a policy to access S3 and EC2"
     ]
    ]
   },
   {
    "n": "IAM roles & STS",
    "h": "IAM roles and temporary credentials",
    "p": [
     "An IAM role is an identity with permissions, but no permanent password or long-term access keys. Instead, a trusted entity — such as an EC2 instance, an AWS service, or a federated user — assumes the role.",
     "When a role is assumed, AWS Security Token Service (STS) issues short-term temporary credentials (an access key ID, secret access key, and session token) that rotate and expire automatically."
    ],
    "good": "Because STS credentials expire automatically, a leaked token has a much shorter window of risk than a permanent key.",
    "m": [
     "IAM role",
     "AWS STS tokens",
     "Temporary",
     "+auto-expiring"
    ],
    "chg": [
     [
      "+",
      "EC2 assuming an IAM role backed by AWS STS temporary credentials to call S3"
     ]
    ]
   },
   {
    "n": "JSON policies",
    "h": "JSON policies and evaluation logic",
    "p": [
     "IAM permissions are written as JSON policy documents with statements containing Effect (Allow or Deny), Action (the API calls, such as s3:GetObject), Resource (the target ARN), and optional Condition rules.",
     "By default, every request is implicitly denied unless an applicable policy explicitly allows it. If any applicable policy has an explicit Deny, that explicit Deny overrides every Allow."
    ],
    "warn": "Explicit Deny always wins — even if another policy explicitly says Allow.",
    "m": [
     "JSON policy",
     "Effect · Action",
     "Implicit deny",
     "+evaluated"
    ],
    "chg": [
     [
      "+",
      "Policy evaluation gate separating allowed requests from explicit denies"
     ]
    ]
   },
   {
    "n": "Least privilege",
    "h": "Least privilege and MFA",
    "p": [
     "The principle of least privilege means granting only the exact actions and resources needed to do the job — never wildcard admin permissions when read-only access to one bucket will do.",
     "The trade-off is initial setup time: scoping actions and resources carefully takes longer than attaching AdministratorAccess, but shrinks the blast radius if a credential is misused. Pair least privilege with MFA for all human sign-ins."
    ],
    "m": [
     "Least privilege",
     "Scoped ARNs",
     "MFA enforced",
     "+minimized"
    ],
    "chg": [
     [
      "+",
      "Comparison between high-risk overbroad Action:* and scoped least-privilege access with MFA"
     ]
    ]
   },
   {
    "n": "Keys vs roles",
    "h": "Access keys vs temporary credentials",
    "p": [
     "Long-term IAM user access keys (an Access Key ID and Secret Access Key) stay valid indefinitely until you rotate or delete them. Hardcoding them into Employee Directory source code or Git repositories is a classic breach path.",
     "AWS strongly recommends IAM roles and temporary STS credentials for workloads (such as EC2) and federated human access (such as IAM Identity Center) instead of long-term access keys."
    ],
    "m": [
     "Roles vs keys",
     "Short-lived STS",
     "No hardcoded keys",
     "+safer"
    ],
    "chg": [
     [
      "+",
      "Long-term access keys flagged as risky compared beside short-term IAM role credentials"
     ]
    ]
   },
   {
    "n": "Demo: Policy",
    "h": "Demo: Create a least-privilege IAM policy",
    "p": [
     "Now let us secure the Employee Directory in IAM. First, in the IAM console (or via the AWS CLI), create a customer managed policy named DirPhotosRead with a JSON document allowing only s3:GetObject and s3:PutObject on arn:aws:s3:::employee-photos-example-123456/*.",
     "Scoping the Resource ARN to that single bucket prevents the policy from granting access to any other S3 buckets in the account."
    ],
    "key": "Customer managed policies are reusable across groups and roles and versioned in IAM.",
    "m": [
     "Demo 1 of 4",
     "DirPhotosRead",
     "1 bucket ARN",
     "+created"
    ],
    "chg": [
     [
      "+",
      "IAM policy DirPhotosRead scoped to S3 Get/Put on the photos bucket"
     ]
    ]
   },
   {
    "n": "Demo: Group",
    "h": "Demo: Attach the policy to an IAM group",
    "p": [
     "Next, create an IAM group named DirAdmins for operators who manage Employee Directory media, and attach the DirPhotosRead policy to the group.",
     "Attaching policies to groups instead of individual users means you manage permissions in one place even as team members change."
    ],
    "m": [
     "Demo 2 of 4",
     "DirAdmins group",
     "Group policy",
     "+attached"
    ],
    "chg": [
     [
      "+",
      "DirPhotosRead attached to the DirAdmins IAM group"
     ]
    ]
   },
   {
    "n": "Demo: User",
    "h": "Demo: Create an IAM user with MFA",
    "p": [
     "Create an IAM user named dir-operator, require MFA on their console profile, and add the user to the DirAdmins group.",
     "Because dir-operator belongs to DirAdmins, they inherit DirPhotosRead immediately without needing root credentials or standalone inline policies."
    ],
    "m": [
     "Demo 3 of 4",
     "dir-operator",
     "MFA + group",
     "+inherited"
    ],
    "chg": [
     [
      "+",
      "User dir-operator with MFA added to DirAdmins to reach S3"
     ]
    ]
   },
   {
    "n": "Demo: EC2 role",
    "h": "Demo: Create an IAM role for EC2",
    "p": [
     "Finally, the Employee Directory app server itself needs S3 access without stored keys. Create an IAM role named DirEC2Role whose trust policy allows ec2.amazonaws.com to assume it, and attach DirPhotosRead.",
     "When attached to the EC2 instance via an instance profile, the AWS SDK fetches short-term AWS STS credentials automatically whenever the app reads or uploads employee photos."
    ],
    "key": "Human operators use groups + MFA; EC2 applications use an IAM role with temporary STS credentials.",
    "m": [
     "Demo 4 of 4",
     "DirEC2Role",
     "STS on EC2",
     "+secured"
    ],
    "chg": [
     [
      "+",
      "DirEC2Role trusting EC2 and receiving temporary STS credentials to call S3"
     ]
    ]
   }
  ]
 },
 "hosting": {
  "t": "Hosting the Employee Directory Application on AWS",
  "lede": "Translate the Employee Directory application into five core AWS building blocks and preview the architecture you will build across Modules 2–6.",
  "ml": [
   "Layer",
   "AWS service",
   "Job",
   "Status"
  ],
  "goals": [
   [
    "Break the Employee Directory into compute, object storage, database, network, and IAM needs",
    1
   ],
   [
    "Match each application need to an AWS service (EC2, S3, RDS, VPC, IAM)",
    4
   ],
   [
    "Explain how VPC isolation and IAM roles protect the architecture",
    6
   ],
   [
    "Connect the initial architecture sketch to upcoming Modules 2–6",
    7
   ]
  ],
  "steps": [
   {
    "n": "Directory app",
    "h": "What the Employee Directory needs",
    "p": [
     "Our Employee Directory lets staff search colleagues, view departments, and see profile photos. On the old office machine, web code, staff records, and image files all fought over one server.",
     "To host it cleanly on AWS, we separate five needs: compute to run the app server, object storage for photos, a database for structured staff records, a virtual network for isolation, and IAM for permissions."
    ],
    "key": "Splitting the monolith into dedicated services lets each layer scale, fail over, and be secured independently.",
    "m": [
     "5 needs",
     "App breakdown",
     "Decoupled",
     "+analyzed"
    ],
    "chg": [
     [
      "+",
      "Employee Directory split into app compute, database records, and photo storage"
     ]
    ]
   },
   {
    "n": "Compute tier",
    "h": "Compute for the application server",
    "p": [
     "First, the Employee Directory needs compute to run its web pages and API handlers. Amazon EC2 gives you resizable virtual servers in an AWS Region, billed on demand.",
     "In Module 2, you will explore EC2 instance types, AMIs, and lifecycle states — and see when containers (ECS/Fargate) or serverless functions (Lambda) fit even better."
    ],
    "m": [
     "Compute",
     "Amazon EC2",
     "Run app code",
     "+planned"
    ],
    "chg": [
     [
      "+",
      "Users routed to an Amazon EC2 app server inside an AWS Region"
     ]
    ]
   },
   {
    "n": "Object storage",
    "h": "Object storage for employee photos",
    "p": [
     "Storing thousands of profile photos on an EC2 server disk makes scaling or replacing that server painful. Amazon S3 stores photos as objects inside a bucket outside any single server.",
     "Your EC2 app reads and writes photos over the S3 API using an AWS SDK, keeping the compute tier stateless. You will dive into S3 and storage options in Module 4."
    ],
    "good": "Decoupling photos into Amazon S3 means replacing an EC2 server never loses staff images.",
    "m": [
     "Storage",
     "Amazon S3",
     "Profile photos",
     "+decoupled"
    ],
    "chg": [
     [
      "+",
      "EC2 sending and fetching employee photos in Amazon S3"
     ]
    ]
   },
   {
    "n": "Database tier",
    "h": "Database for directory records",
    "p": [
     "Employee names, emails, titles, and reporting lines belong in a database rather than flat files. Amazon RDS runs managed relational databases (such as PostgreSQL or MySQL) so AWS handles OS and engine patching.",
     "Depending on query patterns, teams can also pick purpose-built stores like Amazon DynamoDB — a trade-off you will compare in Module 5."
    ],
    "m": [
     "Database",
     "Amazon RDS",
     "Staff records",
     "+managed"
    ],
    "chg": [
     [
      "+",
      "EC2 querying structured employee records in Amazon RDS"
     ]
    ]
   },
   {
    "n": "Virtual network",
    "h": "Virtual network isolation with Amazon VPC",
    "p": [
     "Where do EC2 and RDS sit safely? Inside an Amazon Virtual Private Cloud (VPC) — your logically isolated virtual network inside a Region.",
     "A VPC lets you separate public-facing entry points from private app and database tiers and control traffic with security groups. You will design subnets, routes, and firewalls in Module 3."
    ],
    "key": "Amazon VPC gives you your own private network boundary inside the shared AWS Cloud.",
    "m": [
     "Network",
     "Amazon VPC",
     "Isolated tiers",
     "+contained"
    ],
    "chg": [
     [
      "+",
      "Amazon VPC wrapping EC2 (with security group) and isolated RDS"
     ]
    ]
   },
   {
    "n": "IAM permissions",
    "h": "IAM permissions connecting the pieces",
    "p": [
     "No service talks to S3 or manages AWS infrastructure without authorization. An IAM role attached to the EC2 instance grants least-privilege, temporary STS credentials to read and write the photos bucket.",
     "Meanwhile, your team signs in through IAM with MFA rather than the root user — putting Module 1 security directly into the Employee Directory design."
    ],
    "m": [
     "Security",
     "IAM Role + STS",
     "Least privilege",
     "+authorized"
    ],
    "chg": [
     [
      "+",
      "IAM Role providing temporary credentials to EC2 to access S3 photos"
     ]
    ]
   },
   {
    "n": "Initial sketch",
    "h": "Your initial Employee Directory architecture",
    "p": [
     "Putting all five building blocks together gives our starting AWS architecture: users connect to EC2 inside an Amazon VPC, EC2 queries Amazon RDS inside the VPC, EC2 accesses Amazon S3 for photos, and IAM governs permissions without static keys.",
     "Across Modules 2–6, you will build and refine each layer — adding Multi-AZ high availability, load balancing, and Auto Scaling until the final redesign."
    ],
    "tbl": {
     "h": [
      "App need",
      "Initial AWS service",
      "Where we go deeper"
     ],
     "r": [
      [
       "Compute",
       "Amazon EC2",
       "Mod 2: Compute"
      ],
      [
       "Virtual network",
       "Amazon VPC",
       "Mod 3: VPC"
      ],
      [
       "Photo storage",
       "Amazon S3",
       "Mod 4: Storage"
      ],
      [
       "Directory records",
       "Amazon RDS",
       "Mod 5: DBs"
      ],
      [
       "Scaling & health",
       "ELB + Auto Scaling",
       "Mod 6: Scaling"
      ]
     ]
    },
    "m": [
     "5 services",
     "Initial sketch",
     "Modules 2–6",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Complete initial sketch linking Users, VPC, EC2, RDS, S3, and IAM"
     ]
    ]
   }
  ]
 },
 "computeservice": {
  "t": "Compute as a Service",
  "lede": "See what compute does for the Employee Directory app and compare virtual servers, containers, and serverless compute on AWS.",
  "ml": [
   "Compute",
   "Unit",
   "Control",
   "Scaling"
  ],
  "goals": [
   [
    "Explain what compute resources do for an application",
    1
   ],
   [
    "Contrast buying physical servers with Compute as a Service",
    3
   ],
   [
    "Compare virtual machines, containers, and serverless functions on AWS",
    4
   ],
   [
    "Weigh control against operational overhead across compute families",
    5
   ]
  ],
  "steps": [
   {
    "n": "What is compute",
    "h": "What compute actually does",
    "p": [
     "Whenever staff search the Employee Directory, something must execute code, render pages, and talk to Amazon RDS and Amazon S3. That processing engine — CPU, memory (RAM), and the runtime environment — is compute.",
     "Storage keeps photos and records at rest, while compute brings the application to life for every incoming request."
    ],
    "key": "Compute supplies the CPU, memory, and execution environment that turn stored data and code into live responses.",
    "m": [
     "Processing",
     "CPU + RAM",
     "App code",
     "+active"
    ],
    "chg": [
     [
      "+",
      "Compute layer processing user requests and querying RDS and S3"
     ]
    ]
   },
   {
    "n": "Fixed hardware",
    "h": "Physical servers lock you into guesses",
    "p": [
     "Buying physical rack servers means ordering hardware weeks ahead, estimating peak demand up front, and running fixed CPU and RAM whether staff traffic is busy or quiet.",
     "When demand spikes, users wait on overloaded hardware; when demand drops overnight, you still own and power idle capacity."
    ],
    "warn": "Physical servers cannot shrink or grow on Monday morning — upgrades mean buying and cabling new boxes.",
    "m": [
     "On-premises",
     "Physical host",
     "Fixed",
     "!CPU 90%"
    ],
    "chg": [
     [
      "+",
      "Physical host with fixed capacity and idle spare hardware"
     ]
    ]
   },
   {
    "n": "Compute as Svc",
    "h": "Compute as a Service in minutes",
    "p": [
     "Compute as a Service (CaaS) turns servers into an API call. AWS operates the physical data centers and hosts, and you provision virtual compute capacity in minutes when the Employee Directory needs it.",
     "You choose the CPU-to-memory profile that fits your workload and release capacity when traffic drops instead of paying for idle metal."
    ],
    "m": [
     "CaaS",
     "Virtual pool",
     "API-driven",
     "+elastic"
    ],
    "chg": [
     [
      "+",
      "AWS Cloud pool provisioning EC2 and Fargate capacity via API"
     ]
    ]
   },
   {
    "n": "Compute options",
    "h": "Three AWS compute families",
    "p": [
     "AWS offers three main ways to run compute workloads. Virtual machines with Amazon EC2 give you a full virtual server with OS-level control. Containers with Amazon ECS or Amazon EKS package your app and dependencies into portable units.",
     "Serverless compute with AWS Lambda runs functions directly in response to events without provisioning servers, while AWS Fargate runs containers without managing server fleets."
    ],
    "m": [
     "3 families",
     "VM / Pod / Fn",
     "Pick one",
     "+options"
    ],
    "chg": [
     [
      "+",
      "Three compute paths: EC2 (VMs), ECS/EKS (containers), and Lambda (serverless)"
     ]
    ]
   },
   {
    "n": "Control vs ops",
    "h": "Trading control for less maintenance",
    "p": [
     "Moving from virtual machines toward serverless shifts operational work to AWS. On EC2, you choose and patch the guest OS and configure scaling; on Fargate, AWS manages the underlying host servers for your containers.",
     "With Lambda, AWS handles scaling, runtime patching, and idle shutdown down to zero, while you focus solely on function code and event triggers."
    ],
    "tbl": {
     "h": [
      "Family",
      "Unit",
      "You manage",
      "Best fit"
     ],
     "r": [
      [
       "Amazon EC2",
       "Virtual machine",
       "Guest OS, patches, app, scaling config",
       "Full OS control and lift-and-shift apps"
      ],
      [
       "ECS / EKS + Fargate",
       "Container",
       "Container image and task/pod config",
       "Microservices and portable workloads"
      ],
      [
       "AWS Lambda",
       "Function",
       "Code, triggers, and IAM permissions",
       "Event-driven APIs and short tasks"
      ]
     ]
    },
    "m": [
     "Trade-off",
     "Abstraction",
     "Shared ops",
     "+compared"
    ],
    "chg": [
     [
      "~",
      "EC2, Fargate, and Lambda arranged from full OS control to code-only"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Starting with EC2 and growing forward",
    "p": [
     "Because the Employee Directory already runs as a traditional web application, Amazon EC2 is the most direct first landing spot in the cloud.",
     "As features break into smaller services or event jobs, you can adopt containers or Lambda alongside EC2 without rebuilding everything at once."
    ],
    "m": [
     "Directory",
     "EC2 first",
     "Flexible",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "AWS Compute mapped for Directory app starting on EC2"
     ]
    ]
   }
  ]
 },
 "ec2start": {
  "t": "Getting Started with Amazon EC2",
  "lede": "Learn the building blocks of launching an Amazon EC2 instance — from AMIs and instance types to security groups, Session Manager, and user data.",
  "ml": [
   "Service",
   "Blueprint",
   "Firewall",
   "Bootstrap"
  ],
  "goals": [
   [
    "Describe an Amazon EC2 instance and what an AMI provides",
    2
   ],
   [
    "Read EC2 instance family, generation, and size naming",
    3
   ],
   [
    "Explain how security groups filter traffic at the instance network interface",
    4
   ],
   [
    "Compare key pairs with Session Manager and automate setup with user data",
    6
   ]
  ],
  "steps": [
   {
    "n": "EC2 instance",
    "h": "Your virtual server in Amazon VPC",
    "p": [
     "Amazon Elastic Compute Cloud (Amazon EC2) provides resizable virtual servers — called instances — inside your Amazon VPC.",
     "AWS manages the physical server and hypervisor underneath, while you receive root-level access to the operating system and installed software for the Employee Directory."
    ],
    "m": [
     "Amazon EC2",
     "Virtual server",
     "In VPC",
     "+launched"
    ],
    "chg": [
     [
      "+",
      "EC2 instance running inside Amazon VPC serving users"
     ]
    ]
   },
   {
    "n": "AMI blueprint",
    "h": "Amazon Machine Image (AMI) as a template",
    "p": [
     "Every EC2 instance starts from an Amazon Machine Image (AMI). An AMI includes a root volume template (operating system, application server, and software), launch permissions, and block device mappings.",
     "You can pick an AWS-provided Linux or Windows AMI, choose one from AWS Marketplace, or bake your own custom AMI so new Directory instances launch identically."
    ],
    "key": "One AMI can launch one instance or dozens of identical instances.",
    "m": [
     "AMI",
     "OS + packages",
     "Template",
     "+reusable"
    ],
    "chg": [
     [
      "+",
      "One AMI launching two identical EC2 instances"
     ]
    ]
   },
   {
    "n": "Instance types",
    "h": "Instance families, types, and sizes",
    "p": [
     "Instance types pair different mixes of vCPU, memory, storage, and networking. A name like c7i.xlarge tells you the family (c = compute optimized), generation (7), processor/attribute (i = Intel), and size (xlarge).",
     "Start small with a general-purpose type such as t3.micro for testing, then resize later if profiling shows the Employee Directory needs more CPU or memory."
    ],
    "tbl": {
     "h": [
      "Family",
      "Example",
      "Built for"
     ],
     "r": [
      [
       "General purpose",
       "t3, m6i",
       "Balanced web servers like Employee Directory"
      ],
      [
       "Compute optimized",
       "c7i",
       "Batch jobs, video encoding, high CPU tasks"
      ],
      [
       "Memory optimized",
       "r6i",
       "In-memory caches and large datasets"
      ],
      [
       "Storage / Accelerated",
       "i4i / g5",
       "High local I/O or GPU workloads"
      ]
     ]
    },
    "m": [
     "Families",
     "t3 / c7i / r6i",
     "CPU : RAM",
     "+sized"
    ],
    "chg": [
     [
      "+",
      "General-purpose, compute-optimized, and memory-optimized instance families"
     ]
    ]
   },
   {
    "n": "Security groups",
    "h": "Stateful firewalls on the instance ENI",
    "p": [
     "A security group acts as a virtual firewall associated directly with an EC2 instance's Elastic Network Interface (ENI) — not with the subnet as a whole.",
     "By default, security groups block all inbound traffic until you add allow rules (such as TCP port 443 for HTTPS). Because security groups are stateful, return traffic for an allowed request is automatically permitted back out."
    ],
    "warn": "Avoid opening SSH port 22 or RDP port 3389 to 0.0.0.0/0 on the public internet.",
    "m": [
     "Security group",
     "On ENI",
     "Stateful",
     "+filtered"
    ],
    "chg": [
     [
      "+",
      "Security group allowing TCP 443 to EC2 ENI and blocking open SSH"
     ]
    ]
   },
   {
    "n": "Key pair vs SSM",
    "h": "Key pairs vs Session Manager",
    "p": [
     "Traditionally, you connect to EC2 with a key pair: AWS places the public key on the instance and you safeguard the private key file for SSH (Linux) or password decryption (Windows), which requires network reachability to SSH/RDP ports.",
     "AWS Systems Manager Session Manager offers a safer alternative: using the SSM Agent and an IAM role, admins open a browser or CLI shell without inbound SSH ports, bastion hosts, or shared .pem files, while logging session activity."
    ],
    "good": "Session Manager relies on IAM policies instead of distributing static private keys.",
    "m": [
     "Access",
     "Key pair / SSM",
     "No port 22",
     "+secured"
    ],
    "chg": [
     [
      "+",
      "Traditional key pair path compared beside Session Manager with IAM role"
     ]
    ]
   },
   {
    "n": "User data",
    "h": "Automating first boot with user data",
    "p": [
     "Manually signing in to install web packages on every new server is slow and error-prone. EC2 user data lets you pass a shell script or cloud-init directives (up to 16 KB raw) when launching an instance.",
     "By default, user data runs with root privileges on first boot — installing dependencies, pulling the Employee Directory code, and starting the service automatically."
    ],
    "m": [
     "User data",
     "Shell / cloud-init",
     "First boot",
     "+automated"
    ],
    "chg": [
     [
      "+",
      "User data script bootstrapping EC2 into a live web app"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Launch checklist for an EC2 instance",
    "p": [
     "Launching the Employee Directory on EC2 combines six choices: an AMI for the OS, an instance type for CPU and memory, a VPC subnet, a security group on the ENI, Session Manager (or a key pair) for admin access, and user data for startup configuration.",
     "Next, we look at what happens across an instance's life after it boots."
    ],
    "m": [
     "6 pieces",
     "AMI + Type + SG",
     "SSM + Script",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Complete EC2 launch blueprint assembled with AMI, SG, SSM, and user data"
     ]
    ]
   }
  ]
 },
 "ec2lifecycle": {
  "t": "Amazon EC2 Instance Lifecycle",
  "lede": "Follow an EC2 instance from pending through stopped and terminated, see how billing and storage behave, and launch the Employee Directory via AWS CLI.",
  "ml": [
   "State",
   "Billing",
   "EBS & IP",
   "Pricing"
  ],
  "goals": [
   [
    "Trace EC2 states from pending and running to stopped and terminated",
    2
   ],
   [
    "Compare what happens to compute billing, EBS volumes, and public IPs on stop vs terminate",
    4
   ],
   [
    "Match On-Demand, Savings Plans, Reserved, Spot, and Dedicated options to workloads",
    6
   ],
   [
    "Launch, inspect, stop, and terminate an EC2 instance with the AWS CLI",
    10
   ]
  ],
  "steps": [
   {
    "n": "Lifecycle intro",
    "h": "Every EC2 instance follows a lifecycle",
    "p": [
     "From launch to cleanup, an EC2 instance moves through six primary states: pending, running, stopping, stopped, shutting-down, and terminated.",
     "Knowing which state an instance is in tells you whether you are paying for compute, whether attached disks survive, and whether you can start it again."
    ],
    "m": [
     "6 states",
     "Launch to end",
     "Tracked",
     "+overview"
    ],
    "chg": [
     [
      "+",
      "Instance lifecycle flow across pending, running, stopped, and terminated"
     ]
    ]
   },
   {
    "n": "Launch to run",
    "h": "From pending to running and billing rules",
    "p": [
     "When you launch an instance, it enters pending while AWS allocates host hardware, attaches EBS volumes, configures networking, and starts booting — you are not billed for compute during pending.",
     "Once it enters running, compute billing begins. Standard Linux, Windows, Windows with SQL Server, and RHEL instances are billed per second (with a 60-second minimum), while some commercial distributions such as SLES are billed per full hour."
    ],
    "key": "Compute billing starts when the instance reaches running — not while it is pending.",
    "m": [
     "running",
     "Per-second*",
     "EBS + IP",
     "+active"
    ],
    "chg": [
     [
      "+",
      "Transition from pending (unbilled) to running with active usage meter"
     ]
    ]
   },
   {
    "n": "Stop & terminate",
    "h": "Stopping vs terminating an instance",
    "p": [
     "Stopping an EBS-backed instance moves it through stopping to stopped. Compute billing stops (except brief usage if hibernating to disk), and you can restart it later with aws ec2 start-instances.",
     "Terminating moves the instance through shutting-down to terminated. Compute billing stops as soon as it enters shutting-down, and the instance is permanently gone and cannot be restarted."
    ],
    "warn": "Only EBS-backed instances can be stopped; instance-store-backed instances can only be rebooted or terminated.",
    "m": [
     "Stop vs End",
     "Stops at transition",
     "EBS-backed",
     "+contrasted"
    ],
    "chg": [
     [
      "+",
      "Running instance branching to reversible stopped state vs permanent terminated state"
     ]
    ]
   },
   {
    "n": "IP & EBS rules",
    "h": "What happens to EBS volumes and IPs",
    "p": [
     "In the stopped state, you pay zero compute charges, yet attached Amazon EBS volumes remain intact and continue accruing storage charges.",
     "An auto-assigned public IPv4 address is released when you stop an instance (a new one is assigned when you start again), unless you attach an Elastic IP. On termination, the root EBS volume is deleted by default (DeleteOnTermination=true)."
    ],
    "tbl": {
     "h": [
      "State",
      "Compute bill",
      "EBS volumes",
      "Public IPv4"
     ],
     "r": [
      [
       "running",
       "Billed",
       "Kept and billed",
       "Active"
      ],
      [
       "stopped",
       "Not billed",
       "Kept and billed",
       "Released (unless Elastic IP)"
      ],
      [
       "terminated",
       "Not billed",
       "Root deleted by default",
       "Permanently released"
      ]
     ]
    },
    "m": [
     "stopped",
     "No compute $",
     "EBS kept · IP lost",
     "+retained"
    ],
    "chg": [
     [
      "~",
      "Stopped state keeping EBS storage while releasing auto-assigned public IPv4"
     ]
    ]
   },
   {
    "n": "Purchase options",
    "h": "Five EC2 purchasing options",
    "p": [
     "AWS offers multiple ways to pay for EC2 capacity. On-Demand requires no commitment and suits short or unpredictable runs. Savings Plans and Reserved Instances offer lower rates in exchange for a 1- or 3-year commitment.",
     "Spot Instances tap spare AWS capacity at steep discounts, though AWS can reclaim them with a 2-minute interruption notice. Dedicated Hosts and Dedicated Instances isolate physical hardware for compliance or core-based software licenses (BYOL)."
    ],
    "m": [
     "5 options",
     "Cost vs flex",
     "1-3 yr or none",
     "+choices"
    ],
    "chg": [
     [
      "+",
      "On-Demand, Savings Plans, Reserved, Spot, and Dedicated options"
     ]
    ]
   },
   {
    "n": "Pick a pricing",
    "h": "Matching pricing to Employee Directory",
    "p": [
     "A single application often mixes purchasing options. Keep dev and test Employee Directory servers on On-Demand and stop them outside working hours.",
     "Cover your steady 24/7 production baseline with a Savings Plan or Reserved Instance, and send fault-tolerant background jobs (like bulk photo thumbnails) to Spot Instances."
    ],
    "tbl": {
     "h": [
      "Option",
      "Commitment",
      "Risk / constraint",
      "Good for"
     ],
     "r": [
      [
       "On-Demand",
       "None",
       "Highest standard rate",
       "Dev/test and spiky short runs"
      ],
      [
       "Savings Plans",
       "1 or 3 years ($/hr)",
       "Hourly spend commitment",
       "Steady compute across families"
      ],
      [
       "Reserved Instances",
       "1 or 3 years",
       "Tied to instance specs (Standard)",
       "Steady predictable capacity"
      ],
      [
       "Spot Instances",
       "None",
       "2-minute reclamation notice",
       "Stateless or batch jobs"
      ],
      [
       "Dedicated Hosts",
       "Hourly / SP / RI",
       "Higher hardware cost",
       "BYOL and strict tenancy rules"
      ]
     ]
    },
    "m": [
     "Mixed",
     "Right-priced",
     "By workload",
     "+optimized"
    ],
    "chg": [
     [
      "+",
      "Dev/test mapped to On-Demand, 24/7 base to Savings Plan, batch to Spot"
     ]
    ]
   },
   {
    "n": "Demo: Launch",
    "h": "Demo: launch the Directory instance",
    "p": [
     "Let's walk through launching an Employee Directory test instance with the AWS CLI. Pass the AMI ID, instance type t3.micro, subnet, security group, and the bootstrap user-data script.",
     "EC2 returns an instance ID (such as i-0123456789abcdef0) and places the instance into pending while provisioning and running user data."
    ],
    "m": [
     "pending",
     "Unbilled",
     "t3.micro",
     "+launching"
    ],
    "chg": [
     [
      "+",
      "AWS CLI launching t3.micro in subnet (pending state)"
     ]
    ]
   },
   {
    "n": "Demo: Verify",
    "h": "Demo: inspect state and verify the app",
    "p": [
     "Run aws ec2 describe-instances with the instance ID to confirm the state has changed from pending to running and note its IP address.",
     "Because user data installed the web server on boot and the security group permits port 443, staff requests now reach the live Employee Directory."
    ],
    "m": [
     "running",
     "Billed",
     "IP active",
     "+verified"
    ],
    "chg": [
     [
      "~",
      "Instance transitions to running and serves HTTPS traffic through security group"
     ]
    ]
   },
   {
    "n": "Demo: Stop",
    "h": "Demo: stop the dev instance after hours",
    "p": [
     "When testing finishes for the day, run aws ec2 stop-instances. The guest OS shuts down cleanly and the state moves from stopping to stopped.",
     "Compute charges stop right away while the EBS root volume preserves your Directory files; running aws ec2 start-instances tomorrow boots it again with a fresh auto-assigned public IPv4."
    ],
    "m": [
     "stopped",
     "Compute $0",
     "EBS kept",
     "+paused"
    ],
    "chg": [
     [
      "~",
      "AWS CLI stops instance; compute billing pauses while EBS volume persists"
     ]
    ]
   },
   {
    "n": "Demo: Terminate",
    "h": "Demo: terminate when cleanup is complete",
    "p": [
     "Once the test environment is no longer needed, run aws ec2 terminate-instances. The instance moves into shutting-down (stopping compute billing immediately) and then terminated.",
     "With the default DeleteOnTermination setting, its root EBS volume is automatically deleted so no stray storage charges remain."
    ],
    "m": [
     "terminated",
     "Bill stopped",
     "Root deleted",
     "+cleaned"
    ],
    "chg": [
     [
      "~",
      "AWS CLI terminates instance and deletes default root EBS volume"
     ]
    ]
   }
  ]
 },
 "containers": {
  "t": "Container Services",
  "lede": "See how containers package code and dependencies, how they differ from virtual machines, and how Amazon ECR, ECS, and EKS work together.",
  "ml": [
   "Package",
   "Isolation",
   "Registry",
   "Orchestrator"
  ],
  "goals": [
   [
    "Explain why containers eliminate environment drift across laptop and cloud",
    1
   ],
   [
    "Compare containers sharing a host OS kernel against VMs with guest OSes",
    2
   ],
   [
    "Describe Docker images, running containers, and Amazon ECR",
    4
   ],
   [
    "Contrast Amazon ECS and Amazon EKS for orchestrating containers on AWS",
    5
   ]
  ],
  "steps": [
   {
    "n": "Why containers",
    "h": "Solving “works on my machine”",
    "p": [
     "As the Employee Directory grows, developers write code on laptops while production runs in AWS. Small differences in Node, Python, or OS libraries can break deployments.",
     "A container packages the application code, runtime, and system libraries into one standardized, portable unit that behaves identically everywhere it runs."
    ],
    "m": [
     "Container",
     "App + deps",
     "Portable",
     "+consistent"
    ],
    "chg": [
     [
      "+",
      "Packaged container moving consistently from laptop to AWS Cloud"
     ]
    ]
   },
   {
    "n": "Container vs VM",
    "h": "Containers vs virtual machines",
    "p": [
     "Virtual machines (like EC2 instances) virtualize hardware with a hypervisor, so each VM boots its own full guest OS. That gives strong OS-level isolation, at the cost of larger footprints and slower boot times.",
     "Containers share the underlying host OS kernel while isolating processes, file systems, and networking. Because they skip booting a separate guest OS, containers start in seconds and pack tightly onto hosts."
    ],
    "key": "VMs virtualize hardware and carry a guest OS; containers share the host OS kernel.",
    "m": [
     "Shared kernel",
     "Process iso",
     "Fast start",
     "+dense"
    ],
    "chg": [
     [
      "+",
      "VM with guest OS compared beside containers sharing one host OS kernel"
     ]
    ]
   },
   {
    "n": "Docker & images",
    "h": "From Dockerfile and image to container",
    "p": [
     "Using Docker, you write a Dockerfile listing the base OS layer, runtime, and Employee Directory files, then build an immutable container image.",
     "An image is the read-only blueprint; a container is a live, running instance of that image. You can launch multiple identical containers from one tested image."
    ],
    "m": [
     "Dockerfile",
     "Image -> live",
     "Immutable",
     "+repeatable"
    ],
    "chg": [
     [
      "+",
      "Dockerfile building an image that runs as multiple live containers"
     ]
    ]
   },
   {
    "n": "Amazon ECR",
    "h": "Storing images in Amazon ECR",
    "p": [
     "Teams need a private, reliable place to store and share container images between CI/CD builds and production clusters. Amazon Elastic Container Registry (Amazon ECR) is a fully managed container registry for Docker and OCI images.",
     "ECR integrates with IAM for push/pull permissions, scans images for known vulnerabilities, and sits close to your compute in the same AWS Region for fast pulls."
    ],
    "m": [
     "Amazon ECR",
     "Image registry",
     "IAM + scan",
     "+stored"
    ],
    "chg": [
     [
      "+",
      "CI pipeline pushing scanned images to Amazon ECR for orchestrators to pull"
     ]
    ]
   },
   {
    "n": "ECS vs EKS",
    "h": "Orchestrators: Amazon ECS vs Amazon EKS",
    "p": [
     "Running dozens of containers by hand is brittle — an orchestrator schedules containers across hosts, restarts crashed ones, and wires up load balancers. AWS offers two managed orchestrators: Amazon ECS and Amazon EKS.",
     "Amazon ECS is AWS-native, organizing work into tasks and services with minimal setup and tight AWS integration. Amazon EKS runs upstream Kubernetes across AZs for teams using kubectl, Helm, and Kubernetes ecosystems. Both run on EC2 or serverless AWS Fargate."
    ],
    "tbl": {
     "h": [
      "Orchestrator",
      "Model",
      "Compute options",
      "Best fit"
     ],
     "r": [
      [
       "Amazon ECS",
       "AWS-native tasks & services",
       "EC2 or AWS Fargate",
       "Teams wanting simple, deep AWS integration"
      ],
      [
       "Amazon EKS",
       "Managed Kubernetes control plane",
       "EC2 or AWS Fargate",
       "Teams standardizing on Kubernetes tooling"
      ]
     ]
    },
    "m": [
     "ECS / EKS",
     "Orchestration",
     "EC2 / Fargate",
     "+compared"
    ],
    "chg": [
     [
      "+",
      "Amazon ECR feeding Amazon ECS and Amazon EKS onto EC2 or Fargate"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "The AWS container workflow",
    "p": [
     "To containerize the Employee Directory, build a Docker image, store it securely in Amazon ECR, and let Amazon ECS or Amazon EKS keep healthy tasks running across your cluster.",
     "Next, we look at serverless compute — starting with how AWS Fargate removes server management for containers altogether."
    ],
    "m": [
     "Docker -> ECR",
     "ECS or EKS",
     "Auto-managed",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "End-to-end flow: Docker image -> Amazon ECR -> ECS/EKS running tasks"
     ]
    ]
   }
  ]
 },
 "serverlessintro": {
  "t": "Introduction to Serverless",
  "lede": "See what serverless means on AWS—no servers to provision or patch, automatic scaling, and pay-for-use billing—across compute, storage, and data services.",
  "ml": [
   "Model",
   "Scaling",
   "Ops duty",
   "Status"
  ],
  "goals": [
   [
    "Define the four core characteristics of serverless services on AWS",
    2
   ],
   [
    "Distinguish AWS Lambda functions from AWS Fargate serverless containers",
    3
   ],
   [
    "Identify serverless AWS services beyond compute, including storage, databases, and APIs",
    4
   ],
   [
    "Weigh serverless operational benefits against host-control and cold-start trade-offs",
    5
   ]
  ],
  "steps": [
   {
    "n": "Beyond VMs",
    "h": "Moving past server administration",
    "p": [
     "With virtual machines like Amazon EC2, your team gains full control over the operating system, yet you also inherit OS patching, capacity planning, and paying for servers that sit idle overnight.",
     "Serverless computing removes that infrastructure management layer so the Employee Directory team can ship features instead of maintaining host operating systems."
    ],
    "key": "Serverless still runs on real AWS servers—you simply never provision, patch, or manage them.",
    "m": [
     "VM vs Serverless",
     "Manual vs Auto",
     "OS vs Code",
     "+abstracted"
    ],
    "chg": [
     [
      "+",
      "Managed EC2 servers compared beside AWS-managed serverless code"
     ]
    ]
   },
   {
    "n": "4 pillars",
    "h": "What serverless means on AWS",
    "p": [
     "AWS describes serverless services with four traits: no infrastructure to provision or manage, automatic scaling up and down with demand, pay-for-value billing for active consumption, and built-in availability and fault tolerance.",
     "Instead of guessing how many instances to keep warm, the service adapts to traffic automatically and survives hardware faults across Availability Zones."
    ],
    "m": [
     "4 pillars",
     "Automatic",
     "AWS handles HA",
     "+elastic"
    ],
    "chg": [
     [
      "+",
      "No servers, auto-scale, pay for use, and built-in HA linked to Serverless"
     ]
    ]
   },
   {
    "n": "Compute",
    "h": "Two serverless compute styles: Lambda and Fargate",
    "p": [
     "On AWS, serverless compute comes in two main forms. AWS Lambda runs event-driven functions directly from your code in response to triggers.",
     "AWS Fargate is a serverless compute engine for containers that runs Amazon ECS tasks and Amazon EKS pods without requiring you to manage EC2 worker nodes."
    ],
    "good": "Pick Lambda for short event-driven functions and Fargate when your team already packages workloads as containers.",
    "m": [
     "2 engines",
     "Event or task",
     "Zero EC2 ops",
     "+choices"
    ],
    "chg": [
     [
      "+",
      "AWS Lambda functions compared beside AWS Fargate containers"
     ]
    ]
   },
   {
    "n": "Full stack",
    "h": "The serverless spectrum across AWS",
    "p": [
     "Serverless extends beyond compute to every layer of an application. Amazon API Gateway exposes HTTP endpoints, Amazon S3 stores employee photos without disk management, and Amazon DynamoDB or Amazon Aurora Serverless handles data automatically.",
     "Messaging and workflow services such as Amazon SQS, Amazon EventBridge, and AWS Step Functions connect components without provisioning broker servers."
    ],
    "m": [
     "Full stack",
     "On-demand",
     "Managed layers",
     "+integrated"
    ],
    "chg": [
     [
      "+",
      "API Gateway, Lambda, DynamoDB, and S3 forming a serverless stack"
     ]
    ]
   },
   {
    "n": "Trade-offs",
    "h": "Serverless benefits and trade-offs",
    "p": [
     "The biggest wins are speed and lower operational burden: no OS patching, automatic scaling during Monday-morning searches, and zero charges for idle functions.",
     "The trade-offs are less host customization—you cannot SSH into the underlying machine—service limits such as timeouts and occasional cold-start latency, and higher unit cost for steady 24/7 high-load workloads compared to optimized EC2."
    ],
    "warn": "Distributed serverless apps also rely on strong logging and tracing, such as Amazon CloudWatch, to debug across services.",
    "m": [
     "Trade-off",
     "Bursty friendly",
     "No host SSH",
     "+balanced"
    ],
    "chg": [
     [
      "+",
      "Benefits (no patching, faster delivery) weighed against trade-offs (no host SSH, cold starts)"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Serverless in the Employee Directory",
    "p": [
     "Combining API Gateway, Lambda or Fargate, DynamoDB, and S3 lets the Employee Directory scale smoothly while freeing engineers from server maintenance.",
     "Next, you will explore AWS Fargate in detail to see how serverless containers work without EC2 clusters."
    ],
    "m": [
     "Serverless",
     "Per-use scale",
     "Code & IAM",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Directory requests flowing through API Gateway to serverless compute, DynamoDB, and S3"
     ]
    ]
   }
  ]
 },
 "fargate": {
  "t": "Serverless with AWS Fargate",
  "lede": "See how AWS Fargate runs Amazon ECS tasks and Amazon EKS pods without EC2 nodes, and compare the Fargate and EC2 launch types.",
  "ml": [
   "Engine",
   "Unit",
   "Host ops",
   "Status"
  ],
  "goals": [
   [
    "Explain why containers orchestrated by ECS or EKS still require compute capacity",
    1
   ],
   [
    "Describe the operational duties of running containers with the EC2 launch type",
    2
   ],
   [
    "Explain how AWS Fargate provisions isolated compute for ECS tasks and EKS pods",
    4
   ],
   [
    "Compare the EC2 launch type and Fargate launch type to pick the right fit",
    5
   ]
  ],
  "steps": [
   {
    "n": "Container host",
    "h": "Containers still need underlying compute",
    "p": [
     "Docker images package your Employee Directory app cleanly, and Amazon ECS or Amazon EKS schedules where containers run, restarts failed ones, and connects them to load balancers.",
     "Even with an orchestrator, containers still need CPU, memory, and an operating system kernel underneath—the question is who manages those host servers."
    ],
    "m": [
     "ECS · EKS",
     "Containers",
     "Needs host",
     "+orchestrated"
    ],
    "chg": [
     [
      "+",
      "ECS/EKS scheduling containers onto an undecided compute host"
     ]
    ]
   },
   {
    "n": "EC2 launch type",
    "h": "The EC2 launch type: you manage the nodes",
    "p": [
     "With the EC2 launch type in ECS (or self-managed / managed EC2 node groups in EKS), your containers run inside an Amazon EC2 cluster you maintain.",
     "You choose instance families, patch host AMIs, configure Auto Scaling for the node pool, and pack tasks tightly onto instances—meaning spare room on an underutilized EC2 instance still costs money."
    ],
    "warn": "Managing EC2 container hosts brings back AMI patching and cluster capacity planning.",
    "m": [
     "EC2 launch",
     "Instances + tasks",
     "You patch AMIs",
     "!node overhead"
    ],
    "chg": [
     [
      "+",
      "EC2 cluster running tasks with Auto Scaling and AMI patching duties"
     ]
    ]
   },
   {
    "n": "AWS Fargate",
    "h": "AWS Fargate: serverless compute for containers",
    "p": [
     "AWS Fargate is a serverless, pay-as-you-go compute engine for containers. You specify the vCPU and memory each task or pod needs, and Fargate automatically provisions and scales the underlying compute.",
     "There are no EC2 instances to select, configure, patch, or scale—you pay by the second for the vCPU and memory reserved while your containers run."
    ],
    "key": "With Fargate, your unit of management is the task or pod, not an EC2 server cluster.",
    "m": [
     "AWS Fargate",
     "Task / pod",
     "AWS patches host",
     "+serverless"
    ],
    "chg": [
     [
      "+",
      "Fargate running isolated tasks/pods directly under ECS/EKS without EC2 nodes"
     ]
    ]
   },
   {
    "n": "ECS & EKS",
    "h": "Using Fargate with Amazon ECS and Amazon EKS",
    "p": [
     "In Amazon ECS, you select the Fargate launch type (or a Fargate capacity provider) in your service. In Amazon EKS, a Fargate profile matches Kubernetes namespaces and labels so matching pods run on Fargate.",
     "By design, each Fargate task or pod runs in its own isolated compute boundary—never sharing a kernel, CPU, memory, or network interface with another task—and uses an IAM execution role to pull images from Amazon ECR."
    ],
    "good": "Task-level isolation gives each container workload its own dedicated micro-environment.",
    "m": [
     "ECS & EKS",
     "Dedicated boundary",
     "IAM + ECR",
     "+isolated"
    ],
    "chg": [
     [
      "+",
      "ECS tasks and EKS pods running on Fargate with ECR images and IAM execution role"
     ]
    ]
   },
   {
    "n": "EC2 vs Fargate",
    "h": "Comparing EC2 launch type vs. Fargate launch type",
    "p": [
     "Choosing between EC2 and Fargate trades host-level control for operational simplicity. EC2 gives you SSH access, custom AMIs, GPU instances, and dense bin-packing with Savings Plans or Spot for steady 24/7 loads.",
     "Fargate removes node management and fits spiky or small-team container workloads, while limiting you to predefined vCPU/memory shapes without GPU hardware. ECS capacity providers can even combine both in one cluster."
    ],
    "tbl": {
     "h": [
      "Dimension",
      "Fargate launch type",
      "EC2 launch type"
     ],
     "r": [
      [
       "Host OS & patching",
       "Managed by AWS",
       "Managed by you (AMIs & agents)"
      ],
      [
       "Scaling unit",
       "Per task or pod",
       "Tasks plus EC2 Auto Scaling nodes"
      ],
      [
       "Hardware & SSH",
       "Predefined vCPU/RAM; no host SSH",
       "Custom AMIs, GPUs, full host access"
      ],
      [
       "Billing",
       "Per second for task vCPU & memory",
       "For running EC2 instances"
      ]
     ]
    },
    "m": [
     "Comparison",
     "Task vs Node",
     "Ops vs Control",
     "+evaluated"
    ],
    "chg": [
     [
      "+",
      "EC2 launch type compared beside Fargate launch type"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Employee Directory containers on Fargate",
    "p": [
     "Running the Employee Directory web container on ECS or EKS with AWS Fargate preserves Docker portability and long-running request handling while eliminating EC2 cluster maintenance.",
     "Next, see when you can skip containers altogether and run individual functions with AWS Lambda."
    ],
    "m": [
     "Fargate",
     "Web container",
     "Zero node ops",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Traffic flowing through ALB to Directory container on Fargate and Amazon RDS"
     ]
    ]
   }
  ]
 },
 "lambda": {
  "t": "Serverless with AWS Lambda",
  "lede": "Learn how AWS Lambda runs stateless code in response to events like S3 uploads and API Gateway requests, scaling automatically and billing only for execution.",
  "ml": [
   "Model",
   "Trigger",
   "State & IAM",
   "Status"
  ],
  "goals": [
   [
    "Explain why event-driven functions beat always-on servers for sporadic tasks",
    1
   ],
   [
    "Trace how Amazon S3 and Amazon API Gateway trigger AWS Lambda functions",
    4
   ],
   [
    "Describe Lambda stateless execution environments and IAM execution roles",
    5
   ],
   [
    "Connect Lambda memory configuration, timeout limits, and pay-per-use billing",
    6
   ]
  ],
  "steps": [
   {
    "n": "Event-driven",
    "h": "Why keep a server running for rare events?",
    "p": [
     "Suppose staff upload new Employee Directory profile photos only a few dozen times per day. Running an EC2 instance 24/7 just to wait for occasional uploads keeps the CPU near idle most of the day while still costing money and requiring OS patches.",
     "For intermittent work triggered by events, it makes more sense for compute to wake up only when an event actually happens."
    ],
    "m": [
     "Sporadic work",
     "Rare uploads",
     "Idle EC2 waste",
     "!inefficient"
    ],
    "chg": [
     [
      "+",
      "Occasional S3 uploads beside an idle EC2 server"
     ]
    ]
   },
   {
    "n": "AWS Lambda",
    "h": "AWS Lambda: code triggered by events",
    "p": [
     "AWS Lambda is a serverless, event-driven compute service that runs your code in response to events and automatically manages the underlying compute fleet.",
     "You provide the function code—using managed runtimes like Python, Node.js, Java, Go, or .NET, or a container image—and AWS allocates capacity whenever an event arrives."
    ],
    "key": "With Lambda, you deploy functions, not servers or long-running daemon processes.",
    "m": [
     "Lambda",
     "Event-driven",
     "AWS manages fleet",
     "+on-demand"
    ],
    "chg": [
     [
      "+",
      "Event triggering AWS Lambda function without managed servers"
     ]
    ]
   },
   {
    "n": "Triggers: S3",
    "h": "Asynchronous trigger: resizing photos from S3",
    "p": [
     "Over 200 AWS services and SaaS tools can invoke Lambda. For example, when an employee uploads a large photo to an Amazon S3 bucket, S3 sends an event notification to trigger a Lambda resize function.",
     "Lambda scales up automatically—whether one photo arrives or a hundred arrive during onboarding week—creates a thumbnail, and writes it to the thumbnails bucket."
    ],
    "m": [
     "S3 trigger",
     "ObjectCreated",
     "Auto-concurrent",
     "+event flow"
    ],
    "chg": [
     [
      "+",
      "S3 photo upload triggering Lambda to produce thumbnails in S3"
     ]
    ]
   },
   {
    "n": "Triggers: API",
    "h": "Synchronous trigger: APIs via API Gateway",
    "p": [
     "Lambda also serves live web requests. Amazon API Gateway acts as the HTTPS front door, converts an incoming Employee Directory search request into a JSON event, and invokes Lambda synchronously.",
     "Your function queries Amazon DynamoDB for matching staff records and returns a JSON response through API Gateway to the user."
    ],
    "good": "API Gateway and Lambda scale down to zero overnight when nobody searches the directory.",
    "m": [
     "API Gateway",
     "HTTPS → JSON",
     "Sync response",
     "+serverless API"
    ],
    "chg": [
     [
      "+",
      "API Gateway routing user requests through Lambda to DynamoDB"
     ]
    ]
   },
   {
    "n": "Stateless + IAM",
    "h": "Stateless execution and IAM execution roles",
    "p": [
     "Lambda execution environments are stateless: local memory and temporary disk space do not reliably persist across separate invocations, so durable data must be stored externally in S3 or a database.",
     "To access S3, DynamoDB, or send logs to Amazon CloudWatch, Lambda assumes an IAM execution role attached to the function—always scope that role using least privilege."
    ],
    "warn": "Never hardcode access keys in Lambda code; attach permissions to the function execution role instead.",
    "m": [
     "Stateless",
     "External DB/S3",
     "IAM Role",
     "+least privilege"
    ],
    "chg": [
     [
      "+",
      "IAM execution role attached to stateless Lambda writing to CloudWatch and DynamoDB"
     ]
    ]
   },
   {
    "n": "Limits & cost",
    "h": "Memory, timeouts, cold starts, and billing",
    "p": [
     "In Lambda, you choose the function memory size, and AWS scales CPU and network share proportionally—raising memory can speed up CPU-heavy tasks like image resizing. Functions enforce a finite maximum execution timeout and are built for short-lived tasks, not forever-running servers.",
     "When a new execution environment initializes after idle periods, a brief cold start can add latency. Billing is strictly pay-per-use: you pay per request and for compute duration (memory × execution time), with zero charge when idle."
    ],
    "m": [
     "Pay-per-use",
     "Memory → CPU",
     "Short-lived max",
     "+$0 idle"
    ],
    "chg": [
     [
      "+",
      "Memory/CPU scaling, timeout limit, and pay-per-request billing linked to Lambda"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Lambda in the Employee Directory",
    "p": [
     "AWS Lambda cleanly handles both sporadic background jobs like photo resizing and spiky HTTPS endpoints via API Gateway without idle server costs.",
     "Next, let us compare EC2, containers on EC2, Fargate, and Lambda side by side so you can choose the right compute service for any workload."
    ],
    "m": [
     "Lambda",
     "API + S3 jobs",
     "Zero idle bill",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Two Lambda pipelines: API lookup with DynamoDB and S3 photo resizing"
     ]
    ]
   }
  ]
 },
 "choosecompute": {
  "t": "Choosing the Right Compute Service",
  "lede": "Compare Amazon EC2, ECS/EKS on EC2, AWS Fargate, and AWS Lambda using control, traffic shape, and packaging criteria across Employee Directory workloads.",
  "ml": [
   "Scope",
   "Criteria",
   "Decision",
   "Status"
  ],
  "goals": [
   [
    "List the four main AWS compute models covered in Module 2",
    1
   ],
   [
    "Evaluate workloads by operational control, traffic duration, and packaging",
    2
   ],
   [
    "Distinguish when EC2 or self-managed container hosts outperform serverless",
    3
   ],
   [
    "Match real Employee Directory components to EC2, Fargate, and Lambda",
    5
   ]
  ],
  "steps": [
   {
    "n": "Four choices",
    "h": "Four ways to run compute on AWS",
    "p": [
     "Across this module, you have seen four compute options: Amazon EC2 virtual machines, Amazon ECS or EKS on EC2 nodes, AWS Fargate serverless containers, and AWS Lambda serverless functions.",
     "No single compute service fits every task. Good cloud architecture matches each piece of an application to the service that fits it best."
    ],
    "m": [
     "4 options",
     "VM to Function",
     "Mix & match",
     "+catalog"
    ],
    "chg": [
     [
      "+",
      "EC2, ECS/EKS on EC2, Fargate, and Lambda lined up as alternatives"
     ]
    ]
   },
   {
    "n": "Criteria",
    "h": "Three questions that guide the choice",
    "p": [
     "Start with three questions. First, control vs. operations: do you need root/OS access, custom kernels, or GPUs, or do you want AWS patching the host?",
     "Second, runtime duration and traffic shape: does the workload run 24/7 at steady load, or spike unpredictably and go quiet? Third, packaging: is it a traditional server install, a container image, or a small event-driven function?"
    ],
    "key": "Let workload shape and team operational capacity—not hype—decide the compute layer.",
    "m": [
     "3 criteria",
     "Control · Shape · Pkg",
     "Workload-first",
     "+framework"
    ],
    "chg": [
     [
      "+",
      "Control vs ops, traffic shape, and packaging linked to workload"
     ]
    ]
   },
   {
    "n": "VMs & clusters",
    "h": "When to choose EC2 or containers on EC2",
    "p": [
     "Choose Amazon EC2 when you need complete OS control, legacy lift-and-shift software, custom drivers, or specialized hardware like GPUs.",
     "Choose ECS or EKS on EC2 when your team runs steady 24/7 containerized services and wants tight bin-packing, custom host tuning, or EC2 Savings Plans and Spot discounts."
    ],
    "m": [
     "Host control",
     "Steady / GPU",
     "You patch OS",
     "+flexible"
    ],
    "chg": [
     [
      "+",
      "EC2 for OS/GPU control compared beside ECS/EKS on EC2 for dense steady loads"
     ]
    ]
   },
   {
    "n": "Serverless",
    "h": "When to choose AWS Fargate or AWS Lambda",
    "p": [
     "Choose AWS Fargate when you want container portability and continuous HTTP servers or long-running workers without provisioning or patching EC2 worker nodes.",
     "Choose AWS Lambda when your workload is event-driven, completes within function timeout limits, and benefits from scaling all the way down to zero between bursts."
    ],
    "good": "Fargate and Lambda both remove host OS patching while supporting different packaging and duration needs.",
    "m": [
     "Serverless",
     "Containers vs Fn",
     "AWS manages host",
     "+low ops"
    ],
    "chg": [
     [
      "+",
      "Fargate for long-running containers compared beside Lambda for event-driven functions"
     ]
    ]
   },
   {
    "n": "Directory app",
    "h": "Worked example: Employee Directory compute mix",
    "p": [
     "Modern AWS apps often combine compute models. In the Employee Directory, the main web API container runs steadily during business hours on AWS Fargate with Amazon RDS—portable and free of EC2 patching.",
     "Profile photo resizing runs on AWS Lambda triggered by S3 uploads ($0 when nobody uploads), while a legacy HR sync agent needing specific OS drivers stays on a small Amazon EC2 instance."
    ],
    "m": [
     "Hybrid mix",
     "3 services",
     "Right tool/job",
     "+architected"
    ],
    "chg": [
     [
      "+",
      "Directory split across Fargate (web API), Lambda (photo job), and EC2 (HR agent)"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "AWS compute comparison summary",
    "p": [
     "Moving right along the spectrum—from EC2 to ECS/EKS on EC2, to Fargate, to Lambda—reduces infrastructure management while trading away low-level host control.",
     "Use the comparison table as a quick reference whenever a new feature joins the Employee Directory."
    ],
    "tbl": {
     "h": [
      "Service",
      "Packaging",
      "Host OS duty",
      "Best fit"
     ],
     "r": [
      [
       "Amazon EC2",
       "AMI / VM",
       "You manage",
       "Legacy apps, full OS/GPU control"
      ],
      [
       "ECS / EKS on EC2",
       "Container",
       "You manage nodes",
       "Steady 24/7 containers, cost packing"
      ],
      [
       "AWS Fargate",
       "Container",
       "AWS managed",
       "Long-running containers, zero node ops"
      ],
      [
       "AWS Lambda",
       "Function / image",
       "AWS managed",
       "Short event-driven jobs, spiky APIs"
      ]
     ]
    },
    "m": [
     "4 models",
     "Control ↔ Ops",
     "Reference",
     "+complete"
    ],
    "chg": [
     [
      "+",
      "Compute continuum from EC2 (more control) to Lambda (least operational overhead)"
     ]
    ]
   }
  ]
 },
 "netintro": {
  "t": "Introduction to Networking",
  "lede": "Understand IPv4 addresses, CIDR blocks, public vs private ranges, and TCP/UDP ports before building your VPC.",
  "ml": [
   "Layer",
   "Address / Port",
   "Scope",
   "Status"
  ],
  "goals": [
   [
    "Read IPv4 addresses and CIDR blocks such as /16 and /24",
    2
   ],
   [
    "Separate globally routable public IPs from private RFC 1918 ranges",
    3
   ],
   [
    "Use TCP and UDP port numbers to direct traffic to the right service",
    5
   ],
   [
    "Explain why cloud workloads belong inside an isolated virtual network",
    7
   ]
  ],
  "steps": [
   {
    "n": "Network basics",
    "h": "How networked apps find each other",
    "p": [
     "Every time a staff member opens the Employee Directory, packets travel from their browser to an EC2 web server and on to an Amazon RDS database.",
     "To deliver each packet to the right machine and the right process on that machine, networks pair an IP address (the building) with a port number (the apartment)."
    ],
    "key": "An IP address identifies the network interface; a port identifies the listening application.",
    "m": [
     "IP + Port",
     "10.0.1.12 :443",
     "Host + app",
     "+connected"
    ],
    "chg": [
     [
      "+",
      "Users reaching EC2 on :443 and EC2 querying RDS on :5432"
     ]
    ]
   },
   {
    "n": "IPv4 & CIDR",
    "h": "IPv4 addresses and CIDR notation",
    "p": [
     "An IPv4 address is a 32-bit number written as four decimal octets separated by dots (each 0–255), such as 10.0.1.12. Classless Inter-Domain Routing (CIDR) appends /N to state how many leading bits form the fixed network prefix.",
     "A /16 block fixes the first 16 bits (10.0.x.x = 65,536 addresses), while a /24 block fixes 24 bits (10.0.1.x = 256 addresses). Amazon VPC accepts IPv4 CIDR blocks between /16 and /28."
    ],
    "good": "Smaller prefix numbers (/16) mean larger IP pools; larger prefix numbers (/24, /28) mean smaller subnets.",
    "m": [
     "CIDR",
     "/16 vs /24",
     "65,536 vs 256",
     "+carved"
    ],
    "chg": [
     [
      "+",
      "A /16 network block divided into two non-overlapping /24 subnets"
     ]
    ]
   },
   {
    "n": "Public/private",
    "h": "Public IPv4 vs private RFC 1918 ranges",
    "p": [
     "Public IPv4 addresses are globally unique and routable across the internet. Private IPv4 addresses defined in RFC 1918 — 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 — are never routed on the public internet.",
     "Because private ranges are non-routable externally, thousands of AWS customers can each use 10.0.0.0/16 inside their own isolated VPCs without colliding."
    ],
    "m": [
     "IPv4 scope",
     "RFC 1918",
     "Non-routable",
     "+reusable"
    ],
    "chg": [
     [
      "+",
      "Public internet IP separated from the three private RFC 1918 address blocks"
     ]
    ]
   },
   {
    "n": "TCP & UDP",
    "h": "TCP vs UDP transport protocols",
    "p": [
     "IP routes packets to a host, while a transport protocol governs delivery. TCP sets up a connection, numbers segments, and retransmits lost packets — making it reliable for HTTPS web pages, SSH, and database queries.",
     "UDP sends datagrams without a handshake or retransmission, trading delivery guarantees for lower overhead in workloads like DNS lookups and live media."
    ],
    "m": [
     "Transport",
     "TCP vs UDP",
     "Reliable / fast",
     "+matched"
    ],
    "chg": [
     [
      "+",
      "App traffic split between reliable TCP and low-overhead UDP paths"
     ]
    ]
   },
   {
    "n": "Ports & services",
    "h": "Ports match traffic to listening services",
    "p": [
     "Ports (0–65535) let one server run multiple services on a single IP address. Combining an IP and port creates a socket endpoint such as 10.0.1.12:443.",
     "Common Employee Directory ports include 443 (HTTPS), 22 (SSH administration), 5432 (PostgreSQL on RDS), and 53 (DNS)."
    ],
    "m": [
     "Sockets",
     ":443 · :22 · :5432",
     "Single host",
     "+multiplexed"
    ],
    "chg": [
     [
      "+",
      "Inbound HTTPS traffic arriving on port 443 alongside SSH (:22) and Postgres (:5432)"
     ]
    ]
   },
   {
    "n": "Why isolate?",
    "h": "Why isolate workloads in a virtual network",
    "p": [
     "Placing every cloud VM and database on one flat shared network would expose databases directly to internet scanners and cause address collisions across tenants.",
     "A virtual network solves this by giving your workloads private address space and explicit traffic boundaries. The trade-off is extra setup: you must plan CIDR ranges, routes, and firewall rules so legitimate tiers can communicate."
    ],
    "warn": "Never place a production database directly on a flat public network without private network isolation.",
    "m": [
     "Isolation",
     "10.0.0.0/16",
     "Private boundary",
     "+protected"
    ],
    "chg": [
     [
      "+",
      "Exposed database risk contrasted beside an isolated VPC enclosing EC2 and RDS"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Networking foundations for the Employee Directory",
    "p": [
     "With networking basics clear, our Employee Directory uses a private RFC 1918 CIDR block (10.0.0.0/16), divides it into /24 subnets, serves users over TCP port 443, and reaches RDS over TCP port 5432.",
     "Next, we build the virtual network itself with Amazon VPC."
    ],
    "m": [
     "Ready",
     "10.0.0.0/16",
     ":443 & :5432",
     "+designed"
    ],
    "chg": [
     [
      "+",
      "Complete networking sketch connecting users to EC2 (:443) and RDS (:5432) inside 10.0.0.0/16"
     ]
    ]
   }
  ]
 },
 "vpc": {
  "t": "Amazon VPC",
  "lede": "Partition a Regional Amazon VPC into Availability Zone subnets and connect them safely with an Internet Gateway and NAT Gateway.",
  "ml": [
   "Component",
   "Scope",
   "IPs / Role",
   "Connectivity"
  ],
  "goals": [
   [
    "Define an Amazon VPC as a Regional virtual network with an IPv4 CIDR block",
    1
   ],
   [
    "Place subnets inside single Availability Zones and reserve 5 AWS IPs per subnet",
    3
   ],
   [
    "Distinguish public subnets from private subnets by internet reachability",
    4
   ],
   [
    "Deploy a NAT gateway in a public subnet for outbound traffic from private subnets",
    6
   ]
  ],
  "steps": [
   {
    "n": "VPC & Region",
    "h": "Amazon VPC spans an AWS Region",
    "p": [
     "Amazon Virtual Private Cloud (Amazon VPC) gives you a logically isolated virtual network inside a single AWS Region. It closely resembles a traditional data-center network, backed by AWS infrastructure.",
     "When creating a VPC, you choose a primary IPv4 CIDR block (between /16 and /28), typically from RFC 1918 such as 10.0.0.0/16."
    ],
    "key": "A VPC is Regional and spans all Availability Zones in that Region.",
    "m": [
     "Amazon VPC",
     "1 Region",
     "10.0.0.0/16",
     "+isolated"
    ],
    "chg": [
     [
      "+",
      "Regional boundary containing VPC 10.0.0.0/16 with EC2 and RDS"
     ]
    ]
   },
   {
    "n": "AZ subnets",
    "h": "Subnets live inside a single Availability Zone",
    "p": [
     "Inside a VPC, you carve out smaller, non-overlapping CIDR blocks called subnets (such as 10.0.1.0/24 and 10.0.2.0/24). Unlike a VPC, each subnet belongs to exactly one Availability Zone and cannot span multiple AZs.",
     "Creating subnets across two or more AZs lets you deploy Employee Directory servers in separate fault-isolation zones."
    ],
    "m": [
     "Subnets",
     "1 AZ each",
     "Non-overlapping",
     "+multi-AZ"
    ],
    "chg": [
     [
      "+",
      "VPC split into AZ 1 (10.0.1.0/24) and AZ 2 (10.0.2.0/24) subnets"
     ]
    ]
   },
   {
    "n": "5 reserved IPs",
    "h": "AWS reserves five IPs in every IPv4 subnet",
    "p": [
     "In every IPv4 subnet CIDR block, AWS reserves the first four IP addresses and the last IP address for internal networking — they cannot be assigned to EC2 instances.",
     "For 10.0.1.0/24 (256 total IPs), .0 (network), .1 (VPC router), .2 (Amazon DNS server), .3 (future use), and .255 (broadcast) are reserved, leaving 251 usable host addresses (.4 through .254)."
    ],
    "warn": "Always subtract 5 when sizing IPv4 subnets: a tiny /28 (16 IPs) only leaves 11 usable addresses.",
    "m": [
     "Subnet math",
     "256 − 5 = 251",
     ".0–.3 & .255",
     "+sized"
    ],
    "chg": [
     [
      "+",
      "Subnet 10.0.1.0/24 split into 5 AWS-reserved IPs and 251 usable IPs"
     ]
    ]
   },
   {
    "n": "Public/private",
    "h": "Public subnets vs private subnets",
    "p": [
     "Workloads have different exposure needs. A public subnet hosts internet-facing entry points (such as web servers or public load balancers) that need direct reachability from users.",
     "A private subnet holds backend application servers and databases like Amazon RDS that should never accept unsolicited connections from the public internet."
    ],
    "m": [
     "Two tiers",
     "Public + private",
     "Least exposure",
     "+segmented"
    ],
    "chg": [
     [
      "+",
      "VPC segmented into a public subnet for EC2 web and a private subnet for RDS"
     ]
    ]
   },
   {
    "n": "Internet Gateway",
    "h": "Connecting public subnets with an Internet Gateway",
    "p": [
     "An Internet Gateway (IGW) is a horizontally scaled, redundant, highly available VPC component that connects your VPC to the internet. You attach one IGW to a VPC.",
     "For an instance in a public subnet to talk to the internet, it needs a public IPv4 (or Elastic IP) address; the IGW performs 1-to-1 network address translation between that public IP and the instance’s private VPC IP."
    ],
    "m": [
     "IGW",
     "VPC boundary",
     "1-to-1 NAT",
     "+reachable"
    ],
    "chg": [
     [
      "+",
      "Internet Gateway bridging users and a public-subnet EC2 instance with a public IP"
     ]
    ]
   },
   {
    "n": "NAT Gateway",
    "h": "Outbound internet for private subnets via NAT Gateway",
    "p": [
     "Private-subnet instances have no public IP addresses, yet they still need outbound internet access to fetch OS patches or call external APIs. A NAT Gateway provides outbound-only internet connectivity while blocking unsolicited inbound connections.",
     "Because a NAT Gateway itself needs to reach the IGW using an Elastic IP, you deploy the NAT Gateway inside a public subnet and send private-subnet outbound traffic through it."
    ],
    "good": "NAT Gateways live in a public subnet even though they serve instances in private subnets.",
    "m": [
     "NAT Gateway",
     "In public subnet",
     "Outbound only",
     "+patched"
    ],
    "chg": [
     [
      "+",
      "Private App routing outbound through a NAT Gateway in the public subnet to the IGW"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Your Multi-tier Amazon VPC building blocks",
    "p": [
     "Putting the pieces together: a Regional VPC hosts AZ-scoped subnets (minus 5 reserved IPs each), an IGW serves public subnets, and a NAT Gateway in a public subnet lets private resources reach the internet safely.",
     "Next, we inspect the route tables that actually tell packets where to go."
    ],
    "m": [
     "VPC ready",
     "IGW + NAT GW",
     "Public & private",
     "+architected"
    ],
    "chg": [
     [
      "+",
      "End-to-end VPC path from users through IGW and public web tier to private RDS"
     ]
    ]
   }
  ]
 },
 "routing": {
  "t": "Amazon VPC Routing",
  "lede": "Control how packets move inside and outside your VPC with route tables, subnet associations, and longest-prefix matching.",
  "ml": [
   "Route rule",
   "Destination",
   "Target",
   "Behavior"
  ],
  "goals": [
   [
    "Explain how VPC route tables pair destination CIDRs with targets",
    1
   ],
   [
    "Use the mandatory local route and isolate main vs custom route tables",
    3
   ],
   [
    "Predict packet paths using longest-prefix match across overlapping CIDRs",
    5
   ],
   [
    "Distinguish a public subnet (route to igw-*) from a private subnet (route to nat-*)",
    7
   ]
  ],
  "steps": [
   {
    "n": "Route tables",
    "h": "How VPC route tables direct network traffic",
    "p": [
     "An Amazon VPC contains an implicit router guided by route tables. Each route table holds a set of rules (routes) mapping a destination CIDR block to a target such as local, an Internet Gateway, or a NAT Gateway.",
     "Every subnet in a VPC must be governed by a route table so the router knows where to forward packets leaving that subnet."
    ],
    "key": "A route table answers one question for every outbound packet: which target matches this destination IP?",
    "m": [
     "Route table",
     "CIDR → Target",
     "Per subnet",
     "+evaluated"
    ],
    "chg": [
     [
      "+",
      "EC2 traffic passing through a route table toward igw-* or local"
     ]
    ]
   },
   {
    "n": "Local route",
    "h": "The mandatory local VPC route",
    "p": [
     "Every VPC route table automatically starts with a local route matching the VPC’s own CIDR block (for example, 10.0.0.0/16 → local). You cannot delete or remove this rule.",
     "Because of the local route, instances in different subnets and different Availability Zones inside the same VPC can communicate directly without leaving the VPC."
    ],
    "m": [
     "Local route",
     "10.0.0.0/16",
     "Target: local",
     "+internal"
    ],
    "chg": [
     [
      "+",
      "Two subnets inside 10.0.0.0/16 communicating directly via the local route"
     ]
    ]
   },
   {
    "n": "Main vs custom",
    "h": "Main route table vs custom route tables",
    "p": [
     "Every new VPC comes with a default main route table that cannot be deleted. Any subnet without an explicit association automatically uses the main route table.",
     "Best practice is to leave the main route table private (local-only) and create custom route tables for public and private tiers — so a new subnet never becomes internet-reachable by accident."
    ],
    "warn": "If you add a 0.0.0.0/0 → igw-* route to the main route table, every unassociated subnet becomes public.",
    "m": [
     "Main vs custom",
     "Implicit vs explicit",
     "Safer defaults",
     "+isolated"
    ],
    "chg": [
     [
      "+",
      "Implicit main table for Subnet C compared beside an explicit custom table for public subnet"
     ]
    ]
   },
   {
    "n": "Associations",
    "h": "Associating subnets with route tables",
    "p": [
     "Each subnet can be associated with only one route table at a time, whereas one route table can be associated with multiple subnets.",
     "For example, your Employee Directory public subnets in AZ 1 and AZ 2 can share a single custom public route table explicitly."
    ],
    "m": [
     "Associations",
     "1 table / subnet",
     "Many subnets / 1",
     "+shared"
    ],
    "chg": [
     [
      "+",
      "One custom public route table explicitly associated with public subnets in AZ 1 and AZ 2"
     ]
    ]
   },
   {
    "n": "Longest prefix",
    "h": "Longest-prefix match resolves overlapping routes",
    "p": [
     "When multiple routes in a table match a packet’s destination IP, the VPC router always selects the most specific route — the CIDR with the longest prefix (largest /N number).",
     "For a packet headed to RDS at 10.0.2.20, both 10.0.0.0/16 → local and 0.0.0.0/0 → igw-* match. Because /16 is more specific than /0, the local route wins and traffic stays inside the VPC."
    ],
    "key": "Longest-prefix match guarantees intra-VPC traffic stays internal even when a 0.0.0.0/0 internet route exists.",
    "m": [
     "Longest prefix",
     "/16 beats /0",
     "10.0.2.20 → local",
     "+internal"
    ],
    "chg": [
     [
      "+",
      "Packet to 10.0.2.20 matching /16 → local instead of the broader /0 → igw-*"
     ]
    ]
   },
   {
    "n": "igw-* vs nat-*",
    "h": "What actually makes a subnet public vs private",
    "p": [
     "Naming a subnet “public” does not expose it to the internet. What makes a subnet a public subnet is an associated route table directing 0.0.0.0/0 to an Internet Gateway (igw-*).",
     "A private subnet’s route table has no direct route to igw-*. Instead, if private instances need outbound updates, its route table points 0.0.0.0/0 to a NAT Gateway (nat-*) in a public subnet."
    ],
    "m": [
     "0.0.0.0/0",
     "igw-* vs nat-*",
     "Defines subnet type",
     "+routed"
    ],
    "chg": [
     [
      "+",
      "Public route table targeting igw-* contrasted with private route table targeting nat-*"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Complete Employee Directory VPC routing",
    "p": [
     "In our Employee Directory VPC, the public subnet routes 0.0.0.0/0 → igw-* for inbound/outbound web traffic, the private subnet routes 0.0.0.0/0 → nat-* for outbound patches, and both use 10.0.0.0/16 → local to talk to each other.",
     "Next, we lock down which ports and sources are allowed through with Security Groups and Network ACLs."
    ],
    "m": [
     "Routing set",
     "igw-* & nat-*",
     "local 10.0/16",
     "+complete"
    ],
    "chg": [
     [
      "+",
      "Full VPC routing map linking igw-*, nat-*, public subnet, and private subnet"
     ]
    ]
   }
  ]
 },
 "vpcsecurity": {
  "t": "Amazon VPC Security",
  "lede": "Protect VPC workloads with stateful Security Groups and stateless Network ACLs, then relaunch the Employee Directory in a custom VPC.",
  "ml": [
   "Control",
   "Boundary",
   "State",
   "Rule model"
  ],
  "goals": [
   [
    "Configure stateful Security Groups at the ENI/instance level using allow rules",
    2
   ],
   [
    "Contrast stateless Network ACLs at the subnet boundary with numbered allow/deny rules",
    4
   ],
   [
    "Apply layered defense across private subnets, NACLs, and chained Security Groups",
    6
   ],
   [
    "Relaunch the Employee Directory in a custom VPC with public/private subnets and SGs",
    10
   ]
  ],
  "steps": [
   {
    "n": "VPC firewalls",
    "h": "Two complementary virtual firewalls in Amazon VPC",
    "p": [
     "Routing gets packets from A to B, while virtual firewalls decide which packets are allowed to enter or leave. Amazon VPC provides two layers: Network ACLs at the subnet edge and Security Groups at the instance network interface (ENI).",
     "Used together, they create layered defense around the Employee Directory."
    ],
    "m": [
     "2 layers",
     "NACL + SG",
     "Subnet + ENI",
     "+guarded"
    ],
    "chg": [
     [
      "+",
      "Traffic entering VPC through subnet-level NACL and ENI-level Security Group to EC2"
     ]
    ]
   },
   {
    "n": "Security Groups",
    "h": "Security Groups: instance-level allow-only firewalls",
    "p": [
     "A Security Group attaches to an Elastic Network Interface (ENI) — the virtual network card on an EC2 instance or RDS database. It supports allow rules only (no explicit deny rules) and evaluates all rules together.",
     "By default, a newly created Security Group denies all inbound traffic and allows all outbound traffic."
    ],
    "key": "Security Groups attach to the ENI/instance, not the subnet — two instances in the same subnet can have different Security Groups.",
    "m": [
     "Security Group",
     "ENI / instance",
     "Allow only",
     "+default-deny in"
    ],
    "chg": [
     [
      "+",
      "WebSG guarding the EC2 ENI inside the public subnet on port 443"
     ]
    ]
   },
   {
    "n": "Stateful SG",
    "h": "Security Groups are stateful",
    "p": [
     "Security Groups track connection state automatically. When an inbound HTTPS request on TCP port 443 is permitted into your EC2 instance, the return response back to the user is automatically allowed out — regardless of outbound rules.",
     "The reverse also holds: if your instance initiates an allowed outbound request, the reply packet is automatically allowed back in."
    ],
    "good": "Because Security Groups are stateful, you do not have to open wide ephemeral port ranges for return traffic.",
    "m": [
     "Security Group",
     "ENI level",
     "Stateful",
     "+auto-return"
    ],
    "chg": [
     [
      "+",
      "Round-trip request and return response automatically allowed by stateful WebSG"
     ]
    ]
   },
   {
    "n": "Network ACLs",
    "h": "Network ACLs: subnet-level allow and deny rules",
    "p": [
     "A Network ACL (NACL) acts as a firewall at the subnet boundary, applying to every resource inside that subnet. Unlike Security Groups, NACLs support both Allow and Deny rules.",
     "NACL rules are numbered (1 to 32766) and evaluated in order from lowest number first — the first matching rule wins. Every subnet must belong to one NACL; the default NACL allows all traffic, whereas a custom NACL starts by denying everything."
    ],
    "m": [
     "Network ACL",
     "Subnet boundary",
     "Numbered order",
     "+allow & deny"
    ],
    "chg": [
     [
      "+",
      "NACL at subnet edge blocking an attacker IP (#100 Deny) while allowing :443 (#200 Allow)"
     ]
    ]
   },
   {
    "n": "Stateless NACL",
    "h": "Trade-off: Network ACLs are stateless",
    "p": [
     "Network ACLs do not remember connections. Allowing inbound TCP port 443 into a subnet is not enough to send a response back: you must also add an outbound NACL rule permitting ephemeral ports (1024–65535).",
     "That extra rule overhead is the trade-off. Keep fine-grained application rules in stateful Security Groups, and reserve NACLs for broad subnet guardrails such as explicitly denying an abusive IP CIDR."
    ],
    "warn": "Forgetting outbound ephemeral ports (1024–65535) on a custom NACL silently breaks return traffic.",
    "m": [
     "Network ACL",
     "Subnet edge",
     "Stateless",
     "+needs out rule"
    ],
    "chg": [
     [
      "+",
      "Stateless NACL requiring separate inbound (:443) and outbound (1024+) rules"
     ]
    ]
   },
   {
    "n": "Layered defense",
    "h": "Defense in depth for the Employee Directory",
    "p": [
     "Combining all VPC controls gives defense in depth: the database sits in a private subnet with no igw-* route, subnet NACLs guard the perimeter, and Security Groups chain trust by ID.",
     "Instead of allowing PostgreSQL (:5432) from an IP range, DBSG allows :5432 only from WebSG — so even if another resource enters the VPC, it cannot reach RDS."
    ],
    "key": "Referencing a source Security Group ID (DBSG ← WebSG) keeps tier-to-tier access tight even when EC2 IPs change.",
    "m": [
     "Defense in depth",
     "Subnets + NACL + SG",
     "SG chaining",
     "+layered"
    ],
    "chg": [
     [
      "+",
      "Public EC2 (WebSG :443) reaching private RDS (DBSG ← WebSG)"
     ]
    ]
   },
   {
    "n": "Demo: VPC & subs",
    "h": "Demo: Create a custom VPC and two subnets",
    "p": [
     "Now let us relaunch the Employee Directory inside a custom VPC. First, create the VPC with CIDR 10.0.0.0/16 using the VPC console or AWS CLI.",
     "Next, carve two subnets in the same Region: a public subnet (10.0.1.0/24) for the web server and a private subnet (10.0.2.0/24) for the database."
    ],
    "m": [
     "Demo 1 of 4",
     "10.0.0.0/16",
     "2 subnets",
     "+created"
    ],
    "chg": [
     [
      "+",
      "Custom VPC 10.0.0.0/16 with public 10.0.1.0/24 and private 10.0.2.0/24 subnets"
     ]
    ]
   },
   {
    "n": "Demo: IGW route",
    "h": "Demo: Attach an IGW and configure route tables",
    "p": [
     "Create and attach an Internet Gateway to the VPC, then create a custom public route table with a default route (0.0.0.0/0 → igw-*) and associate it with 10.0.1.0/24.",
     "Leave 10.0.2.0/24 associated with a private route table containing only 10.0.0.0/16 → local so the database stays unreachable from the internet."
    ],
    "m": [
     "Demo 2 of 4",
     "igw-* attached",
     "Public + private RT",
     "+routed"
    ],
    "chg": [
     [
      "+",
      "Public subnet routed to IGW via custom route table while private subnet stays internal"
     ]
    ]
   },
   {
    "n": "Demo: Web/DB SG",
    "h": "Demo: Create WebSG and DBSG security groups",
    "p": [
     "Create two Security Groups inside the custom VPC. On WebSG, add an inbound rule allowing TCP port 443 from 0.0.0.0/0 so staff browsers can connect over HTTPS.",
     "On DBSG, add an inbound rule allowing TCP port 5432 with --source-group set to WebSG’s ID — denying all direct connections from anywhere else."
    ],
    "m": [
     "Demo 3 of 4",
     "WebSG + DBSG",
     ":443 & :5432",
     "+chaining set"
    ],
    "chg": [
     [
      "+",
      "WebSG allowing :443 from 0/0 and DBSG allowing :5432 only from WebSG"
     ]
    ]
   },
   {
    "n": "Demo: Launch app",
    "h": "Demo: Relaunch Employee Directory in the custom VPC",
    "p": [
     "Finally, launch the Employee Directory EC2 instance into the public subnet (10.0.1.0/24) with WebSG attached, and place the RDS tier inside the private subnet (10.0.2.0/24) with DBSG attached.",
     "User HTTPS traffic enters through the IGW and WebSG, then EC2 queries RDS across the local VPC route — cleanly segmented and protected at every layer."
    ],
    "m": [
     "Demo 4 of 4",
     "Custom VPC live",
     "Public + private",
     "+relaunched"
    ],
    "chg": [
     [
      "+",
      "Employee Directory running across public EC2 (WebSG) and private RDS (DBSG) inside custom VPC"
     ]
    ]
   }
  ]
 },
 "storagetypes": {
  "t": "Storage Types",
  "lede": "Why AWS separates file, block, and object storage—and how each one organizes, addresses, and updates data.",
  "ml": [
   "Storage type",
   "Addressed by",
   "Update style",
   "Best fit"
  ],
  "goals": [
   [
    "Distinguish file, block, and object storage architectures",
    2
   ],
   [
    "See how each storage type handles updates and concurrency",
    4
   ],
   [
    "Compare trade-offs in latency, sharing, and scale",
    5
   ],
   [
    "Map Employee Directory needs to AWS storage services",
    6
   ]
  ],
  "steps": [
   {
    "n": "Three needs",
    "h": "One app, three different storage needs",
    "p": [
     "Our Employee Directory server does not treat every byte the same way. Its operating system needs a fast raw disk, multiple servers may need a shared folder of templates, and thousands of staff profile photos need durable web storage.",
     "No single storage mechanism excels at all three jobs, which is why AWS offers file, block, and object storage services."
    ],
    "m": [
     "3 models",
     "Disk · Path · Key",
     "Mixed",
     "Employee Directory"
    ],
    "chg": [
     [
      "+",
      "Directory app branching to block, file, and object storage"
     ]
    ]
   },
   {
    "n": "File storage",
    "h": "File storage: folders and shared paths",
    "p": [
     "File storage organizes data into a hierarchy of folders and files addressed by a path such as /staff/list.csv. Clients mount the share over standard network protocols—NFS on Linux or SMB on Windows.",
     "Because the file system manages locking and POSIX or Windows permissions, multiple servers can read and update files concurrently in shared directories."
    ],
    "key": "File storage gives many servers a shared hierarchical directory tree at the same time.",
    "m": [
     "File storage",
     "Folder path",
     "Edit file in share",
     "Shared folders · CMS"
    ],
    "chg": [
     [
      "+",
      "Two EC2 instances mounting a shared file directory over NFS/SMB"
     ]
    ]
   },
   {
    "n": "Block storage",
    "h": "Block storage: fixed-size raw blocks",
    "p": [
     "Block storage splits data into fixed-size chunks called blocks, each with a low-level block address and no folder hierarchy. Attached to an EC2 instance as a raw drive, your operating system formats it with a file system like ext4 or NTFS.",
     "When a database updates a single row, the OS rewrites only the changed blocks—delivering sub-millisecond to single-digit millisecond latency."
    ],
    "m": [
     "Block storage",
     "Block address",
     "In-place block write",
     "OS boot · Databases"
    ],
    "chg": [
     [
      "+",
      "EC2 server attached to raw formatted blocks"
     ]
    ]
   },
   {
    "n": "Object storage",
    "h": "Object storage: buckets, keys, and HTTP",
    "p": [
     "Object storage keeps each item as a self-contained object—data bytes, custom metadata, and a unique key—inside a flat container called a bucket rather than a mounted drive.",
     "Applications call HTTP/HTTPS APIs (GET, PUT) instead of OS file calls. Updating an object replaces the whole object (saving a new version if enabled), enabling massive scale for photos, videos, and backups."
    ],
    "good": "Slashes in a key like staff/ana.jpg act as prefixes, not real OS folders.",
    "m": [
     "Object storage",
     "Bucket + key",
     "Whole-object replace",
     "Photos · Backups · Lakes"
    ],
    "chg": [
     [
      "+",
      "App sending HTTP GET/PUT requests to an object bucket"
     ]
    ]
   },
   {
    "n": "Update & scale",
    "h": "How updates, sharing, and scale compare",
    "p": [
     "Each model makes a clear engineering trade-off. Block storage gives the lowest latency for in-place writes, though volumes usually attach to one host at a time.",
     "File storage shares familiar folders across many hosts concurrently, while object storage trades local mount semantics for virtually unlimited HTTP scale and high durability."
    ],
    "m": [
     "Trade-off",
     "Block · Path · Key",
     "Partial vs whole",
     "Pick by access"
    ],
    "chg": [
     [
      "+",
      "Side-by-side comparison of block, file, and object storage"
     ]
    ]
   },
   {
    "n": "Storage map",
    "h": "Matching data types to AWS services",
    "p": [
     "On AWS, each paradigm maps to dedicated services: Amazon EBS and EC2 Instance Store for block, Amazon EFS and Amazon FSx for file, and Amazon S3 for object storage.",
     "In the next four lessons, you will explore how each service works under the hood and pick the right mix for the Employee Directory."
    ],
    "tbl": {
     "h": [
      "Storage type",
      "Addressed by",
      "AWS services",
      "Typical workloads"
     ],
     "r": [
      [
       "Block",
       "Block address (OS formatted)",
       "Amazon EBS, EC2 Instance Store",
       "Boot volumes, transactional databases"
      ],
      [
       "File",
       "Hierarchical path (NFS / SMB)",
       "Amazon EFS, Amazon FSx",
       "Shared team files, CMS, HPC"
      ],
      [
       "Object",
       "Bucket + unique key (HTTP)",
       "Amazon S3",
       "Profile photos, backups, media, data lakes"
      ]
     ]
    },
    "m": [
     "3 families",
     "Block · File · Object",
     "Workload-driven",
     "Summary map"
    ],
    "chg": [
     [
      "+",
      "Employee Directory mapped across EBS/Instance Store, EFS/FSx, and S3"
     ]
    ]
   }
  ]
 },
 "filestorage": {
  "t": "File Storage with Amazon EFS and Amazon FSx",
  "lede": "Share managed file systems across servers and containers with serverless NFS in Amazon EFS or specialized engines in Amazon FSx.",
  "ml": [
   "Service",
   "Protocol",
   "Scope",
   "Best fit"
  ],
  "goals": [
   [
    "Explain why shared network file storage solves multi-AZ sync issues",
    1
   ],
   [
    "Describe how Amazon EFS scales elastically across EC2, containers, and Lambda",
    2
   ],
   [
    "Trace how VPC mount targets route NFS traffic inside each Availability Zone",
    3
   ],
   [
    "Distinguish the four Amazon FSx file system families by workload",
    6
   ]
  ],
  "steps": [
   {
    "n": "Shared files",
    "h": "When multiple servers need the same files",
    "p": [
     "Once the Employee Directory runs across multiple EC2 instances in separate Availability Zones, storing shared templates or export folders on a local server disk breaks consistency.",
     "Each instance needs concurrent read/write access to the exact same files without manual copying."
    ],
    "m": [
     "Multi-instance",
     "Local disk gap",
     "2+ AZs",
     "Shared directories"
    ],
    "chg": [
     [
      "+",
      "EC2 instances in AZ 1 and AZ 2 needing one shared file store"
     ]
    ]
   },
   {
    "n": "Amazon EFS",
    "h": "Amazon EFS: serverless elastic NFS",
    "p": [
     "Amazon Elastic File System (Amazon EFS) is a serverless, fully managed NFSv4 file system for Linux workloads on EC2, Amazon ECS, Amazon EKS, AWS Fargate, and AWS Lambda.",
     "You do not pre-provision disk capacity—EFS grows and shrinks automatically as files change, and EFS Standard stores data redundantly across multiple Availability Zones in a Region."
    ],
    "good": "With Standard POSIX permissions and EFS access points, apps see a normal Linux directory tree.",
    "m": [
     "Amazon EFS",
     "NFSv4.0 / v4.1",
     "Multi-AZ (Standard)",
     "Linux · Containers"
    ],
    "chg": [
     [
      "+",
      "Amazon EFS serving EC2, ECS/EKS, and Lambda concurrently"
     ]
    ]
   },
   {
    "n": "Mount targets",
    "h": "How compute reaches EFS via mount targets",
    "p": [
     "To connect a VPC subnet to EFS, you create an EFS mount target—an elastic network interface with a private IP and security group permitting inbound NFS on TCP port 2049.",
     "Create one mount target in each AZ where compute runs. When an instance mounts the EFS DNS name, DNS resolves to the mount target in its own AZ for low latency and AZ resilience."
    ],
    "key": "Place one EFS mount target in each active AZ so instances talk locally over port 2049.",
    "m": [
     "Mount target",
     "TCP 2049 (NFS)",
     "1 per active AZ",
     "Local AZ traffic"
    ],
    "chg": [
     [
      "+",
      "VPC subnets in AZ 1 and AZ 2 each with a mount target reaching EFS"
     ]
    ]
   },
   {
    "n": "EFS classes",
    "h": "EFS storage classes and lifecycle trade-offs",
    "p": [
     "EFS Standard replicates across multiple AZs, while EFS One Zone stores data in a single AZ at lower cost for development or easily rebuilt files.",
     "EFS Lifecycle Management can automatically move files untouched for days into EFS Infrequent Access (IA) or EFS Archive—lowering storage cost in exchange for slightly higher first-byte access latency."
    ],
    "m": [
     "EFS tiers",
     "NFSv4",
     "Standard vs 1-Zone",
     "Auto-tiering"
    ],
    "chg": [
     [
      "+",
      "Lifecycle policy moving cold EFS files to IA and Archive tiers"
     ]
    ]
   },
   {
    "n": "Amazon FSx",
    "h": "Amazon FSx: managed third-party file systems",
    "p": [
     "What if your organization relies on Windows file shares with Active Directory, supercomputer-speed scratch storage, or NetApp and ZFS enterprise features?",
     "Amazon FSx provides four managed file system engines—handling hardware provisioning, software patching, and backups while keeping native protocols and features intact."
    ],
    "m": [
     "Amazon FSx",
     "4 engines",
     "Managed service",
     "Specialized files"
    ],
    "chg": [
     [
      "+",
      "Amazon FSx branching into Windows, Lustre, ONTAP, and OpenZFS"
     ]
    ]
   },
   {
    "n": "FSx families",
    "h": "Picking among the four FSx file systems",
    "p": [
     "Choose FSx for Windows File Server for SMB shares, NTFS ACLs, and Microsoft Active Directory integration; choose FSx for Lustre for sub-millisecond Linux HPC and machine learning linked with S3.",
     "Choose FSx for NetApp ONTAP for multiprotocol (NFS, SMB, iSCSI) with enterprise snapshots and deduplication, or FSx for OpenZFS for high-IOPS Linux NFS with instant ZFS clones."
    ],
    "m": [
     "4 FSx engines",
     "SMB · Lustre · NFS",
     "Single / Multi-AZ",
     "Enterprise & HPC"
    ],
    "chg": [
     [
      "+",
      "Protocol and workload tags on all four FSx families"
     ]
    ]
   },
   {
    "n": "EFS vs FSx",
    "h": "When to choose EFS vs Amazon FSx",
    "p": [
     "Start with Amazon EFS when you want serverless, elastic Linux NFS across AZs with zero capacity planning. Pick Amazon FSx when you need Windows SMB/Active Directory, Lustre HPC throughput, or native ONTAP/OpenZFS data features."
    ],
    "tbl": {
     "h": [
      "Service",
      "Protocols",
      "Key strength",
      "Ideal workload"
     ],
     "r": [
      [
       "Amazon EFS",
       "NFSv4.0 / v4.1",
       "Serverless elastic growth across AZs",
       "Linux web apps, containers, Lambda"
      ],
      [
       "FSx for Windows",
       "SMB (v2–3.1.1)",
       "NTFS ACLs + Active Directory",
       "Windows apps, shared team drives"
      ],
      [
       "FSx for Lustre",
       "Lustre (POSIX)",
       "Sub-ms throughput, S3 dataset sync",
       "ML training, HPC, media rendering"
      ],
      [
       "FSx ONTAP / OpenZFS",
       "NFS, SMB, iSCSI / NFS",
       "Snapshots, instant clones, compression",
       "Enterprise migrations, ZFS/NetApp apps"
      ]
     ]
    },
    "m": [
     "EFS + FSx",
     "NFS · SMB · Lustre",
     "Region / AZ",
     "Shared file summary"
    ],
    "chg": [
     [
      "+",
      "Side-by-side summary of Amazon EFS and Amazon FSx"
     ]
    ]
   }
  ]
 },
 "blockstorage": {
  "t": "Block Storage with Amazon EC2 Instance Store and Amazon EBS",
  "lede": "Compare host-attached ephemeral instance store disks against persistent network-attached Amazon EBS volumes and S3-backed snapshots.",
  "ml": [
   "Storage",
   "Attachment",
   "Persistence",
   "Backup path"
  ],
  "goals": [
   [
    "Explain why EC2 Instance Store data is ephemeral across stops and terminations",
    2
   ],
   [
    "Show how Amazon EBS provides persistent single-AZ block volumes over the network",
    3
   ],
   [
    "Distinguish SSD-backed and HDD-backed EBS volume families",
    4
   ],
   [
    "Trace how incremental EBS snapshots in S3 enable AZ and Region recovery",
    6
   ]
  ],
  "steps": [
   {
    "n": "EC2 disks",
    "h": "Two ways to attach block storage to EC2",
    "p": [
     "Every EC2 instance needs raw block storage formatted by its guest operating system. AWS offers two fundamentally different block options for EC2.",
     "EC2 Instance Store uses disks physically built into the host server, while Amazon EBS attaches virtual block volumes over the AWS network."
    ],
    "m": [
     "2 options",
     "Host vs network",
     "AZ-scoped",
     "EC2 block disks"
    ],
    "chg": [
     [
      "+",
      "EC2 connected to both Instance Store and Amazon EBS"
     ]
    ]
   },
   {
    "n": "Instance Store",
    "h": "EC2 Instance Store: fast, local, and ephemeral",
    "p": [
     "An EC2 instance store sits directly on physical disks (often high-speed NVMe SSD) attached to the host computer, giving ultra-low latency and high IOPS for temporary buffers or caches.",
     "Because it is physically tied to that host, data survives an OS reboot—but is permanently erased if the instance stops, hibernates, terminates, or the host drive fails."
    ],
    "warn": "Never store irreplaceable data on an EC2 instance store unless your app replicates it elsewhere.",
    "m": [
     "Instance Store",
     "Physical host",
     "Lost on stop/term",
     "No snapshots"
    ],
    "chg": [
     [
      "+",
      "Host-attached NVMe instance store marked ephemeral on stop or failure"
     ]
    ]
   },
   {
    "n": "Amazon EBS",
    "h": "Amazon EBS: persistent network-attached volumes",
    "p": [
     "Amazon Elastic Block Store (Amazon EBS) provides persistent block volumes connected over the network to EC2 instances in the same Availability Zone.",
     "EBS automatically replicates volume data within that single AZ to protect against component failure, and data survives instance stops and restarts (and terminations if DeleteOnTermination is off)."
    ],
    "key": "An EBS volume lives in one Availability Zone and persists independently of the EC2 instance lifecycle.",
    "m": [
     "Amazon EBS",
     "Network (1 AZ)",
     "Persistent",
     "AZ-replicated"
    ],
    "chg": [
     [
      "+",
      "Network-attached EBS volume persisting inside AZ 1 with internal replica"
     ]
    ]
   },
   {
    "n": "Volume types",
    "h": "EBS volume families: SSD vs HDD",
    "p": [
     "EBS offers SSD-backed volumes for IOPS-sensitive workloads: General Purpose (gp3, gp2) for OS boot disks and most applications, and Provisioned IOPS (io2, io1) for critical databases (with Multi-Attach support on io2/io1).",
     "For sequential big-data streams or cold logs, HDD-backed volumes (st1 Throughput Optimized and sc1 Cold HDD) lower cost per GB—though HDD volumes cannot serve as EC2 boot volumes."
    ],
    "m": [
     "SSD & HDD",
     "gp3 · io2 · st1 · sc1",
     "Tunable IOPS",
     "Boot & data vols"
    ],
    "chg": [
     [
      "+",
      "EBS branching into SSD (gp3/io2) and HDD (st1/sc1) families"
     ]
    ]
   },
   {
    "n": "EBS snapshots",
    "h": "EBS snapshots: incremental backups in S3",
    "p": [
     "AWS does not back up EBS volumes automatically by default, and a single EBS volume stays inside one AZ. You protect it by taking point-in-time EBS snapshots.",
     "AWS stores snapshots durably in Amazon S3 (replicated across multiple AZs). The first snapshot copies all written blocks; subsequent snapshots are incremental, storing only blocks changed since the prior snapshot."
    ],
    "good": "Deleting an earlier snapshot automatically keeps all blocks needed by newer snapshots.",
    "m": [
     "EBS Snapshots",
     "Stored in S3",
     "Multi-AZ durable",
     "Incremental deltas"
    ],
    "chg": [
     [
      "+",
      "Full and incremental EBS snapshots stored durably in Amazon S3"
     ]
    ]
   },
   {
    "n": "Restore & move",
    "h": "Moving volumes across AZs and Regions with snapshots",
    "p": [
     "Because an EBS volume cannot attach directly to an instance in another AZ, snapshots also act as your portability tool.",
     "Create a snapshot from AZ 1, then restore a brand-new EBS volume from that snapshot in AZ 2—or copy the snapshot to another AWS Region for disaster recovery."
    ],
    "m": [
     "Cross-AZ move",
     "Via S3 snapshot",
     "Multi-AZ copy",
     "DR & migration"
    ],
    "chg": [
     [
      "+",
      "Snapshot in S3 restored into a new EBS volume attached in AZ 2"
     ]
    ]
   },
   {
    "n": "Block summary",
    "h": "Instance Store vs Amazon EBS at a glance",
    "p": [
     "Use EC2 Instance Store for high-speed scratch data, caches, or self-replicated clusters where loss on stop is acceptable. Use Amazon EBS for EC2 boot disks, stateful apps, and any block data you need to snapshot and keep."
    ],
    "tbl": {
     "h": [
      "Feature",
      "EC2 Instance Store",
      "Amazon EBS"
     ],
     "r": [
      [
       "Attachment",
       "Physically attached to host",
       "Network-attached within one AZ"
      ],
      [
       "On stop / terminate",
       "Data is erased",
       "Volume and data persist (if kept)"
      ],
      [
       "Performance tuning",
       "Fixed by instance type",
       "Selectable SSD (gp3/io2) or HDD (st1/sc1)"
      ],
      [
       "Built-in backups",
       "None (app must replicate)",
       "Incremental snapshots stored in Amazon S3"
      ]
     ]
    },
    "m": [
     "Block summary",
     "Host vs Network",
     "Ephemeral vs Keep",
     "S3 snapshots"
    ],
    "chg": [
     [
      "+",
      "Side-by-side summary of EC2 Instance Store and Amazon EBS"
     ]
    ]
   }
  ]
 },
 "s3": {
  "t": "Object Storage with Amazon S3",
  "lede": "Store employee photos and backups in Amazon S3 buckets with 11-nines durability, lifecycle tiers, Block Public Access, and presigned URLs.",
  "ml": [
   "Scope",
   "Durability",
   "Access control",
   "Example action"
  ],
  "goals": [
   [
    "Explain globally unique bucket names, Regions, object keys, and 11-nines durability",
    2
   ],
   [
    "Match S3 Standard, Intelligent-Tiering, IA, and Glacier classes to access patterns",
    4
   ],
   [
    "Protect buckets with Versioning, Lifecycle rules, Block Public Access, and policies",
    6
   ],
   [
    "Create a bucket, upload an object, verify it, and generate a presigned URL",
    11
   ]
  ],
  "steps": [
   {
    "n": "Buckets & keys",
    "h": "Buckets and keys: the core of Amazon S3",
    "p": [
     "Amazon Simple Storage Service (Amazon S3) stores files—like our Employee Directory staff photos—as objects inside buckets. Every bucket name must be globally unique across all AWS accounts in the partition, yet you create each bucket inside one chosen Region.",
     "Inside a bucket, objects sit in a flat address space identified by a unique key (such as staff/ana.jpg) paired with data bytes and metadata."
    ],
    "m": [
     "Regional bucket",
     "Unique global name",
     "Key + metadata",
     "Flat object store"
    ],
    "chg": [
     [
      "+",
      "Regional S3 bucket holding an object identified by key staff/ana.jpg"
     ]
    ]
   },
   {
    "n": "11-nines durable",
    "h": "Designed for 99.999999999% durability across AZs",
    "p": [
     "Why trust S3 with critical staff photos and backups? By default, multi-AZ S3 storage classes automatically replicate your objects across at least three Availability Zones inside your Region.",
     "That architecture delivers 99.999999999% (11 nines) of durability—protecting objects against disk failures or even an entire AZ outage."
    ],
    "key": "Your data stays in the Region you chose unless you configure replication to another Region.",
    "m": [
     ">= 3 AZs",
     "99.999999999%",
     "Automatic sync",
     "Regional durability"
    ],
    "chg": [
     [
      "+",
      "S3 replicating object data across AZ 1, AZ 2, and AZ 3"
     ]
    ]
   },
   {
    "n": "Storage classes",
    "h": "S3 storage classes for active and infrequent data",
    "p": [
     "S3 Standard is the default for frequently accessed data with millisecond latency. When access patterns change unpredictably, S3 Intelligent-Tiering automatically moves objects between frequent, infrequent, and archive tiers with no retrieval fees.",
     "For predictable infrequent reads, S3 Standard-IA keeps multi-AZ durability at lower storage cost, while S3 One Zone-IA cuts cost further by storing in a single AZ (data is lost if that AZ fails)."
    ],
    "m": [
     "4 active/IA classes",
     "11 nines (except 1-AZ)",
     "ms access",
     "Cost optimization"
    ],
    "chg": [
     [
      "+",
      "Comparison across Standard, Intelligent-Tiering, Standard-IA, and One Zone-IA"
     ]
    ]
   },
   {
    "n": "Glacier tiers",
    "h": "Glacier classes for long-term archives",
    "p": [
     "For compliance records or historical backups rarely opened, S3 Glacier offers three archival classes trading retrieval speed for lower storage rates.",
     "Glacier Instant Retrieval returns archived data in milliseconds; Glacier Flexible Retrieval restores in minutes to hours; and Glacier Deep Archive offers the lowest storage cost with retrieval in 12–48 hours."
    ],
    "m": [
     "3 Glacier classes",
     "11 nines",
     "ms to 48 hours",
     "Long-term archive"
    ],
    "chg": [
     [
      "+",
      "Glacier Instant, Flexible, and Deep Archive retrieval trade-offs"
     ]
    ]
   },
   {
    "n": "Versioning",
    "h": "Versioning and lifecycle rules work together",
    "p": [
     "Turn on S3 Versioning to guard against accidental overwrites or deletes: uploading a photo with the same key keeps earlier versions, and deleting places a delete marker instead of wiping history.",
     "Combine Versioning with S3 Lifecycle rules to automatically transition older versions or aging files to cheaper tiers like Glacier, or expire them after a set retention window."
    ],
    "m": [
     "Versioning + Rules",
     "11 nines",
     "Delete markers",
     "Auto-transition"
    ],
    "chg": [
     [
      "+",
      "Versioned bucket using lifecycle rules to archive or expire old versions"
     ]
    ]
   },
   {
    "n": "Access & BPA",
    "h": "Block Public Access guardrail and policies",
    "p": [
     "New S3 buckets are private by default with Block Public Access enabled. Block Public Access is a safety guardrail—not the sole access control—that overrides any bucket policy or ACL attempting to grant anonymous public access.",
     "Authorized access is still governed explicitly by IAM policies (for your team and EC2 roles) and S3 bucket policies (resource-based rules attached to the bucket)."
    ],
    "warn": "Never turn off Block Public Access just to serve private Employee Directory photos.",
    "m": [
     "Private default",
     "BPA guardrail",
     "IAM + Bucket policy",
     "Blocks anonymous"
    ],
    "chg": [
     [
      "+",
      "Block Public Access blocking anonymous traffic while IAM/bucket policy permits EC2"
     ]
    ]
   },
   {
    "n": "Presigned URLs",
    "h": "Presigned URLs for Employee Directory photos",
    "p": [
     "How does a staff browser display a private photo while Block Public Access stays on? The Employee Directory backend uses its IAM role to sign a short-lived presigned URL for that specific object key.",
     "The browser sends an HTTPS GET (or PUT for uploads) directly to S3 with that signed URL, gaining temporary access without exposing AWS credentials or making the bucket public."
    ],
    "good": "Presigned URLs work seamlessly with Block Public Access enabled because they are authenticated by the signer’s IAM credentials.",
    "m": [
     "Signed URL",
     "BPA stays ON",
     "Time-limited IAM",
     "Direct photo load"
    ],
    "chg": [
     [
      "+",
      "EC2 issuing a time-limited presigned URL for the browser to read S3 directly"
     ]
    ]
   },
   {
    "n": "Demo: Bucket",
    "h": "Demo: Create a globally unique S3 bucket",
    "p": [
     "In the Amazon S3 console (choose Create bucket) or with the AWS CLI command below, pick your Region and a globally unique example bucket name such as employee-photos-example-123456.",
     "Leave Block all public access checked (enabled by default) so the bucket starts with full public-exposure protection."
    ],
    "m": [
     "ap-southeast-1",
     "Bucket created",
     "BPA enabled",
     "aws s3 mb"
    ],
    "chg": [
     [
      "+",
      "New private S3 bucket employee-photos-example-123456 created via CLI"
     ]
    ]
   },
   {
    "n": "Demo: Upload",
    "h": "Demo: Upload a photo object with a key",
    "p": [
     "In the console, open the bucket and click Upload, or run aws s3 cp to copy local file ana.jpg to key staff/ana.jpg.",
     "Notice how staff/ana.jpg organizes the photo under a staff/ prefix inside the flat bucket—no separate mkdir step is needed."
    ],
    "m": [
     "staff/ana.jpg",
     "Object stored",
     "Private object",
     "aws s3 cp"
    ],
    "chg": [
     [
      "+",
      "ana.jpg uploaded as staff/ana.jpg inside the bucket"
     ]
    ]
   },
   {
    "n": "Demo: Verify",
    "h": "Demo: List objects and check bucket state",
    "p": [
     "Refresh the Objects tab in the console or run aws s3 ls --recursive to confirm staff/ana.jpg exists with its upload timestamp, byte size, and default STANDARD storage class."
    ],
    "m": [
     "STANDARD class",
     "1 object listed",
     "Private verified",
     "aws s3 ls"
    ],
    "chg": [
     [
      "+",
      "Verified staff/ana.jpg stored in STANDARD class"
     ]
    ]
   },
   {
    "n": "Demo: Presign",
    "h": "Demo: Share temporarily with a presigned URL",
    "p": [
     "From the object Actions menu choose Share with a presigned URL (or run aws s3 presign with --expires-in 300) to generate a 5-minute HTTPS link for staff/ana.jpg.",
     "Opening that URL in a browser displays the photo directly from S3 while Block Public Access remains turned on."
    ],
    "m": [
     "300s expiry",
     "11 nines",
     "BPA stays ON",
     "aws s3 presign"
    ],
    "chg": [
     [
      "+",
      "Temporary presigned URL generated for browser access to private staff/ana.jpg"
     ]
    ]
   }
  ]
 },
 "choosestorage": {
  "t": "Choosing the Right Storage Service",
  "lede": "Apply a five-question storage checklist to pick cleanly among Instance Store, EBS, EFS, FSx, and S3 for the Employee Directory.",
  "ml": [
   "Decision axis",
   "Block",
   "File",
   "Object"
  ],
  "goals": [
   [
    "Evaluate workloads by access method, sharing, durability, latency, and cost",
    1
   ],
   [
    "Choose between Instance Store and Amazon EBS for single-AZ EC2 block needs",
    2
   ],
   [
    "Choose between Amazon EFS, Amazon FSx, and Amazon S3 for shared or web data",
    4
   ],
   [
    "Map every Employee Directory storage component to the right AWS service",
    5
   ]
  ],
  "steps": [
   {
    "n": "Decision lens",
    "h": "Four practical questions before picking storage",
    "p": [
     "Before choosing a service name, check four traits of your workload: how the app reads and writes data (raw block, POSIX/SMB file path, or HTTP API), and how many compute nodes share it.",
     "Then verify your durability target (ephemeral, single-AZ, or multi-AZ) and the trade-off between microsecond/millisecond latency and storage cost."
    ],
    "m": [
     "4 questions",
     "OS disk vs API",
     "1 host vs many",
     "Latency vs cost"
    ],
    "chg": [
     [
      "+",
      "Decision criteria framing workload access, sharing, durability, and latency"
     ]
    ]
   },
   {
    "n": "Block choice",
    "h": "When to choose Instance Store vs Amazon EBS",
    "p": [
     "Choose block storage whenever an OS or local database requires a formatted raw disk with very low latency. Use EC2 Instance Store only for temporary caches, buffers, or clusters that replicate data themselves.",
     "Use Amazon EBS for EC2 boot volumes and persistent single-AZ disks—picking gp3/io2 SSDs for random I/O or st1/sc1 HDDs for sequential throughput, backed up via S3 snapshots."
    ],
    "m": [
     "Block",
     "Inst. Store · EBS",
     "Single host (1 AZ)",
     "Boot & scratch"
    ],
    "chg": [
     [
      "+",
      "EC2 choosing between ephemeral Instance Store and persistent EBS"
     ]
    ]
   },
   {
    "n": "File choice",
    "h": "When to choose Amazon EFS vs Amazon FSx",
    "p": [
     "Choose file storage when multiple servers, containers, or functions must concurrently read and write a shared hierarchical folder tree.",
     "Pick Amazon EFS for serverless, elastic Linux NFS across AZs. Pick Amazon FSx when you need Windows SMB with Active Directory, Lustre HPC/ML speed, or NetApp ONTAP / OpenZFS features."
    ],
    "m": [
     "File",
     "EFS · FSx",
     "Multi-host POSIX/SMB",
     "Shared directories"
    ],
    "chg": [
     [
      "+",
      "Compute fleet choosing between serverless EFS and specialized FSx"
     ]
    ]
   },
   {
    "n": "Object choice",
    "h": "When to choose Amazon S3",
    "p": [
     "Choose Amazon S3 whenever your application can talk over HTTP/HTTPS APIs rather than mounting a drive—making compute tiers stateless and scalable.",
     "With 11-nines multi-AZ durability, Block Public Access, presigned URLs, and lifecycle transitions to IA and Glacier, S3 fits user media, backups, logs, and data lakes."
    ],
    "m": [
     "Object",
     "Amazon S3",
     "Global HTTP API",
     "Photos & archives"
    ],
    "chg": [
     [
      "+",
      "Stateless app writing objects to S3 with lifecycle tiering"
     ]
    ]
   },
   {
    "n": "Directory map",
    "h": "Mapping the Employee Directory storage layers",
    "p": [
     "Applying this checklist to our Employee Directory: EC2 runs its OS on an Amazon EBS gp3 boot volume, optional shared app templates live on Amazon EFS across AZs, and all employee profile photos plus EBS snapshots live in Amazon S3.",
     "Structured employee names, titles, and departments belong in a database—which you will design in Module 5."
    ],
    "good": "Keeping photos in S3 and shared templates in EFS keeps EC2 servers stateless so Auto Scaling can replace them cleanly.",
    "m": [
     "3 layers",
     "EBS gp3",
     "EFS (optional)",
     "S3 (photos + snaps)"
    ],
    "chg": [
     [
      "+",
      "Complete Employee Directory storage wiring across EBS, EFS, and S3"
     ]
    ]
   },
   {
    "n": "Module summary",
    "h": "AWS storage comparison summary",
    "p": [
     "Across AWS Storage, match block storage (Instance Store, EBS) to single-host disks, file storage (EFS, FSx) to shared network folders, and object storage (S3) to web-scale files and backups."
    ],
    "tbl": {
     "h": [
      "Service",
      "Type",
      "Scope & sharing",
      "Best fit"
     ],
     "r": [
      [
       "EC2 Instance Store",
       "Block (ephemeral)",
       "Single host, lost on stop/terminate",
       "Scratch space, temp caches"
      ],
      [
       "Amazon EBS",
       "Block (persistent)",
       "Single AZ, attached to EC2",
       "OS boot disks, local DB storage"
      ],
      [
       "Amazon EFS",
       "File (NFSv4)",
       "Multi-AZ elastic share",
       "Linux shared files, containers, Lambda"
      ],
      [
       "Amazon FSx",
       "File (SMB/Lustre/ZFS)",
       "Managed third-party engines",
       "Windows AD shares, HPC, ONTAP/ZFS"
      ],
      [
       "Amazon S3",
       "Object (HTTP API)",
       "Regional multi-AZ, any scale",
       "Photos, backups, static assets, lakes"
      ]
     ]
    },
    "m": [
     "5 services",
     "EBS · Inst. Store",
     "EFS · FSx",
     "Amazon S3"
    ],
    "chg": [
     [
      "+",
      "All five AWS storage services aligned side by side"
     ]
    ]
   }
  ]
 },
 "dbintro": {
  "t": "Introduction to Databases on AWS",
  "lede": "Compare relational and non-relational data models, and see what changes when you hand database operations to managed AWS services instead of running them on EC2.",
  "ml": [
   "Model",
   "Schema",
   "Management",
   "Status"
  ],
  "goals": [
   [
    "Explain why the Employee Directory needs a database rather than flat files",
    1
   ],
   [
    "Distinguish relational databases (tables, schemas, joins, ACID) from NoSQL databases",
    3
   ],
   [
    "Compare self-managing a database on Amazon EC2 against using managed AWS database services",
    5
   ],
   [
    "Map each database approach to its operational trade-offs",
    6
   ]
  ],
  "steps": [
   {
    "n": "Directory data",
    "h": "Why the Employee Directory needs a database",
    "p": [
     "As the Employee Directory grows beyond a handful of colleagues, flat files on a server disk break down. Searching by department, updating a job title while dozens of users read profiles, and keeping records accurate require concurrent reads and writes.",
     "A database organizes records for fast lookup, enforces safe concurrent updates, and separates structured data from your application servers."
    ],
    "key": "Databases let multiple application servers read and update shared records safely at the same time.",
    "m": [
     "Shared store",
     "Structured",
     "Concurrent",
     "+needed"
    ],
    "chg": [
     [
      "+",
      "Employee Directory app querying a dedicated staff database"
     ]
    ]
   },
   {
    "n": "Relational DB",
    "h": "Relational databases: tables, joins, and ACID",
    "p": [
     "A relational database stores records in tables with fixed columns and rows, enforcing a predefined schema. An Employees table links to a Departments table through primary and foreign keys, letting SQL JOIN queries combine them cleanly.",
     "Relational engines provide ACID transactions (Atomicity, Consistency, Isolation, Durability), guaranteeing that multi-step updates either finish completely or roll back cleanly."
    ],
    "m": [
     "Relational",
     "Fixed schema",
     "SQL · ACID",
     "+structured"
    ],
    "chg": [
     [
      "+",
      "Employees and Departments tables linked with SQL JOINs and ACID guarantees"
     ]
    ]
   },
   {
    "n": "NoSQL DB",
    "h": "Non-relational (NoSQL) databases",
    "p": [
     "Non-relational (NoSQL) databases skip rigid multi-table schemas in favor of flexible models such as key-value items, JSON documents, graphs, or wide-column stores.",
     "Because items can carry different attributes without altering a whole table, and data partitions horizontally across nodes, NoSQL databases excel at predictable high-speed lookups when complex SQL joins are not required."
    ],
    "good": "NoSQL trades multi-table ad-hoc joins for flexible schemas and horizontal scaling across partitions.",
    "m": [
     "NoSQL",
     "Flexible",
     "Horizontal",
     "+fast scale"
    ],
    "chg": [
     [
      "+",
      "Schemaless NoSQL items scaling horizontally without table-wide joins"
     ]
    ]
   },
   {
    "n": "Self-managed",
    "h": "Self-managed databases on Amazon EC2",
    "p": [
     "You can install MySQL, PostgreSQL, or MongoDB directly on an Amazon EC2 instance. You gain root OS access, custom kernel tuning, and freedom to install any plugin or exact minor version.",
     "In exchange, you take on all undifferentiated heavy lifting: patching the OS and database engine, configuring automated backups, monitoring storage growth, and engineering your own Multi-AZ failover."
    ],
    "warn": "Self-managed databases on EC2 give full control, but every patch, backup, and failover script is on your team.",
    "m": [
     "Any engine",
     "Full control",
     "Self-managed (EC2)",
     "!high ops"
    ],
    "chg": [
     [
      "+",
      "Database on EC2 showing manual patching and backup overhead"
     ]
    ]
   },
   {
    "n": "Managed DB",
    "h": "Managed AWS database services",
    "p": [
     "With managed services such as Amazon RDS or Amazon DynamoDB, AWS handles hardware provisioning, OS and engine patching, automated backups, and Multi-AZ replication.",
     "The trade-off is less low-level host access — you do not SSH into an RDS host OS — while freeing your engineers to focus on data modeling, query tuning, IAM, and VPC security."
    ],
    "key": "Managed services shift host and engine maintenance to AWS so you focus on schema, queries, and access control.",
    "m": [
     "RDS · DDB",
     "Schema & IAM",
     "AWS managed",
     "+less ops"
    ],
    "chg": [
     [
      "+",
      "AWS handling patching and ops while your team focuses on schema and data"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Choosing model and management together",
    "p": [
     "Picking a database involves two orthogonal choices: data model (relational SQL vs NoSQL) and operational model (self-managed on EC2 vs AWS managed).",
     "For most cloud workloads, managed AWS services beat self-hosting on EC2 unless a strict custom extension or OS requirement demands direct server control."
    ],
    "tbl": {
     "h": [
      "Dimension",
      "Relational (SQL)",
      "Non-Relational (NoSQL)"
     ],
     "r": [
      [
       "Structure",
       "Tables, rows, fixed schema",
       "Key-value, document, graph, wide-column"
      ],
      [
       "Queries",
       "SQL JOINs and ad-hoc queries",
       "Key lookups and targeted indexes"
      ],
      [
       "Scaling",
       "Scale up + Read Replicas",
       "Horizontal partitioning across nodes"
      ],
      [
       "AWS managed",
       "Amazon RDS, Amazon Aurora",
       "Amazon DynamoDB, DocumentDB, Neptune"
      ]
     ]
    },
    "m": [
     "SQL + NoSQL",
     "2 axes",
     "Managed preferred",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Comparison linking both relational and NoSQL paths to managed AWS services"
     ]
    ]
   }
  ]
 },
 "rds": {
  "t": "Amazon RDS",
  "lede": "Run managed relational databases with Amazon RDS — explore supported engines and Aurora, automated backups and patching, and how Multi-AZ standby differs from Read Replicas.",
  "ml": [
   "Engine",
   "Deployment",
   "Replication",
   "Status"
  ],
  "goals": [
   [
    "List the relational database engines supported by Amazon RDS and Amazon Aurora",
    2
   ],
   [
    "Describe the operational tasks Amazon RDS automates for your team",
    3
   ],
   [
    "Explain why a Multi-AZ DB instance standby provides synchronous HA but does not serve reads",
    4
   ],
   [
    "Contrast Multi-AZ automatic failover with asynchronous Read Replicas for read scaling",
    6
   ]
  ],
  "steps": [
   {
    "n": "RDS overview",
    "h": "Managed relational databases with Amazon RDS",
    "p": [
     "Amazon Relational Database Service (Amazon RDS) sets up, operates, and scales relational databases inside your Amazon VPC without you managing the underlying servers.",
     "Our Employee Directory EC2 servers connect to an RDS endpoint over standard SQL ports, guarded by VPC security groups and IAM controls around RDS management APIs."
    ],
    "key": "Amazon RDS gives you standard SQL engines inside your VPC without OS administration.",
    "m": [
     "SQL endpoint",
     "In VPC",
     "Managed",
     "+connected"
    ],
    "chg": [
     [
      "+",
      "EC2 app connecting to Amazon RDS inside a VPC"
     ]
    ]
   },
   {
    "n": "7 engines",
    "h": "Supported engines and Amazon Aurora",
    "p": [
     "Amazon RDS supports six classic relational engines: PostgreSQL, MySQL, MariaDB, Oracle, Microsoft SQL Server, and IBM Db2. You pick the engine your team or existing app already speaks.",
     "Amazon RDS also offers Amazon Aurora, an AWS cloud-native relational engine compatible with MySQL and PostgreSQL that separates compute from distributed, multi-AZ cluster storage for higher throughput and fast recovery."
    ],
    "m": [
     "6 + Aurora",
     "Standard SQL",
     "Cloud storage",
     "+engines"
    ],
    "chg": [
     [
      "+",
      "Six RDS engines alongside cloud-native Amazon Aurora (MySQL and PostgreSQL)"
     ]
    ]
   },
   {
    "n": "Managed ops",
    "h": "Automated backups, patching, and monitoring",
    "p": [
     "Amazon RDS automates routine database administration: automated daily backups with transaction logs for point-in-time recovery (PITR) within your retention window, scheduled minor/major engine patching, and metrics streaming to Amazon CloudWatch.",
     "The trade-off is control: standard RDS disables host OS SSH access and superuser OS privileges, though RDS Custom exists for specialized Oracle or SQL Server customization needs."
    ],
    "good": "Automated backups and point-in-time recovery protect against accidental deletes without custom cron scripts.",
    "m": [
     "All RDS",
     "PITR + patches",
     "Automated",
     "+protected"
    ],
    "chg": [
     [
      "+",
      "RDS automating PITR backups, engine patches, and CloudWatch metrics"
     ]
    ]
   },
   {
    "n": "Multi-AZ DB",
    "h": "Multi-AZ DB instance: synchronous standby for HA",
    "p": [
     "For production high availability, enable a Multi-AZ DB instance deployment. RDS runs a primary instance in one Availability Zone and synchronously replicates every write to a standby instance in a second AZ.",
     "In a Multi-AZ DB instance deployment, that standby is strictly passive: it does not accept read or write traffic. (If you want readable standbys plus HA, RDS also offers Multi-AZ DB clusters with one writer and two readable standbys across three AZs for MySQL and PostgreSQL.)"
    ],
    "warn": "A standard Multi-AZ DB instance standby cannot offload SELECT queries — it exists purely for failover.",
    "m": [
     "Multi-AZ DB",
     "2 AZs (1 standby)",
     "Synchronous",
     "+HA ready"
    ],
    "chg": [
     [
      "+",
      "Primary DB in AZ 1 replicating synchronously to a passive standby in AZ 2"
     ]
    ]
   },
   {
    "n": "Failover",
    "h": "Automatic failover when an AZ fails",
    "p": [
     "If the primary DB instance fails, loses storage connectivity, or its entire Availability Zone goes offline, Amazon RDS automatically promotes the synchronous standby in AZ 2 and updates the database DNS endpoint.",
     "Because writes were committed synchronously to the standby before the failure, failover completes automatically with zero committed-data loss, while your app reconnects to the same endpoint."
    ],
    "key": "Multi-AZ failover is automatic and protects against AZ outages without changing application endpoints.",
    "m": [
     "Failover",
     "AZ 2 promoted",
     "Zero data loss",
     "+recovered"
    ],
    "chg": [
     [
      "!",
      "AZ 1 primary failed"
     ],
     [
      "+",
      "AZ 2 standby promoted automatically to new primary"
     ]
    ]
   },
   {
    "n": "Read Replicas",
    "h": "Read Replicas: asynchronous read scaling",
    "p": [
     "When Employee Directory traffic becomes read-heavy — thousands of staff searches and reporting queries hitting one primary — add one or more Read Replicas. RDS replicates changes asynchronously from the primary to read-only replicas in the same Region or across Regions.",
     "Because replication is asynchronous, Read Replicas can show brief replication lag and are not automatic HA failover targets (though you can manually promote a replica to standalone if needed). Multi-AZ and Read Replicas are often combined."
    ],
    "m": [
     "Read Replica",
     "Same/cross Region",
     "Asynchronous",
     "+scaled reads"
    ],
    "chg": [
     [
      "+",
      "EC2 routing read queries to asynchronous Read Replicas while writes hit Primary"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Multi-AZ vs Read Replicas vs Aurora",
    "p": [
     "Remember the core rule on AWS exams and in real designs: Multi-AZ DB instances solve high availability via synchronous replication; Read Replicas solve read scaling via asynchronous replication.",
     "When running MySQL or PostgreSQL at larger scale, Amazon Aurora combines Multi-AZ distributed storage durability with up to 15 low-lag Aurora Replicas that also serve as automatic failover targets."
    ],
    "tbl": {
     "h": [
      "Feature",
      "Multi-AZ DB instance",
      "Multi-AZ DB cluster",
      "Read Replica"
     ],
     "r": [
      [
       "Primary goal",
       "High availability",
       "HA + read scaling",
       "Read scaling"
      ],
      [
       "Replication",
       "Synchronous",
       "Synchronous",
       "Asynchronous"
      ],
      [
       "Standbys serve reads?",
       "No (passive standby)",
       "Yes (2 readable standbys)",
       "Yes (read-only)"
      ],
      [
       "Auto failover",
       "Yes",
       "Yes",
       "No (manual promote)"
      ]
     ]
    },
    "m": [
     "RDS + Aurora",
     "HA vs scaling",
     "Sync vs async",
     "+compared"
    ],
    "chg": [
     [
      "+",
      "Summary pairing Multi-AZ HA, Read Replicas, and Aurora cloud-native storage"
     ]
    ]
   }
  ]
 },
 "purposebuilt": {
  "t": "Purpose-Built Databases",
  "lede": "Match specialized workloads to the right AWS database family — key-value, document, in-memory cache, graph, time-series, wide-column, and ledger.",
  "ml": [
   "Data model",
   "AWS service",
   "Latency / fit",
   "Use case"
  ],
  "goals": [
   [
    "Explain why a single general-purpose relational database struggles with every workload",
    1
   ],
   [
    "Match key-value, document, in-memory, and graph workloads to DynamoDB, DocumentDB, ElastiCache, and Neptune",
    5
   ],
   [
    "Recognize specialized time-series, wide-column, and ledger patterns on AWS",
    6
   ],
   [
    "Select the right purpose-built database family from an application access pattern",
    7
   ]
  ],
  "steps": [
   {
    "n": "One DB trap",
    "h": "Why one database rarely fits every workload",
    "p": [
     "Teams often start by putting everything into one relational database: staff records, active login sessions, flexible JSON preferences, and org-chart reporting chains.",
     "As traffic grows, forcing every access pattern into fixed SQL tables creates slow recursive joins, hot disk locks, and costly vertical scaling. AWS offers purpose-built databases tuned for each data shape."
    ],
    "key": "Choose the database engine around how your application stores and queries data, not habit.",
    "m": [
     "Single DB",
     "Mixed workloads",
     "Disk/join bound",
     "!bottleneck"
    ],
    "chg": [
     [
      "+",
      "Single overloaded database struggling under sessions, graphs, and JSON documents"
     ]
    ]
   },
   {
    "n": "Key-value",
    "h": "Key-value: Amazon DynamoDB",
    "p": [
     "Amazon DynamoDB is a serverless, fully managed key-value and document NoSQL database built for consistent single-digit millisecond latency at virtually any scale.",
     "Use it when your app fetches records by known keys — such as looking up an Employee Directory profile by ID, shopping carts, or high-traffic mobile/web backends."
    ],
    "m": [
     "Key-value",
     "Amazon DynamoDB",
     "Single-digit ms",
     "+serverless"
    ],
    "chg": [
     [
      "+",
      "App querying Amazon DynamoDB for millisecond key-value lookups"
     ]
    ]
   },
   {
    "n": "Document",
    "h": "Document: Amazon DocumentDB",
    "p": [
     "Amazon DocumentDB (with MongoDB compatibility) stores semi-structured JSON documents where fields can vary or nest deeply inside each document.",
     "It is a strong fit when your team already uses MongoDB drivers, aggregation pipelines, and document modeling for user profiles, product catalogs, or content management."
    ],
    "good": "DocumentDB decouples compute and storage so clusters scale independently for MongoDB-compatible workloads.",
    "m": [
     "Document (JSON)",
     "Amazon DocumentDB",
     "MongoDB API",
     "+flexible"
    ],
    "chg": [
     [
      "+",
      "App storing and indexing flexible JSON documents in Amazon DocumentDB"
     ]
    ]
   },
   {
    "n": "In-memory",
    "h": "In-memory cache: Amazon ElastiCache",
    "p": [
     "Disk-based databases slow down when thousands of users repeatedly read the exact same popular pages. Amazon ElastiCache runs managed in-memory caches compatible with Valkey, Redis OSS, and Memcached.",
     "Serving hot data from RAM delivers microsecond latency. In a cache-aside pattern, your app checks ElastiCache first and queries RDS only on a cache miss, dramatically reducing database CPU load."
    ],
    "key": "ElastiCache speeds up reads to microseconds and shields primary databases from repeated hot queries.",
    "m": [
     "In-memory",
     "Amazon ElastiCache",
     "Microseconds",
     "+cached"
    ],
    "chg": [
     [
      "+",
      "ElastiCache sitting in front of RDS to absorb repeated reads in memory"
     ]
    ]
   },
   {
    "n": "Graph",
    "h": "Graph: Amazon Neptune",
    "p": [
     "Org charts, team collaborations, fraud rings, and recommendation engines care less about isolated rows and more about relationships connecting entities.",
     "Amazon Neptune is a managed graph database supporting property graph (Gremlin, openCypher) and RDF (SPARQL) queries, traversing billions of multi-hop connections in milliseconds without expensive SQL self-joins."
    ],
    "m": [
     "Graph",
     "Amazon Neptune",
     "Multi-hop ms",
     "+connected"
    ],
    "chg": [
     [
      "+",
      "Amazon Neptune modeling connected employees and reporting edges"
     ]
    ]
   },
   {
    "n": "More families",
    "h": "Time-series, wide-column, and ledger overview",
    "p": [
     "AWS covers three more specialized families: Amazon Timestream for timestamped IoT telemetry and DevOps metrics (time-series); Amazon Keyspaces (for Apache Cassandra) for massive sparse wide-column tables; and ledger/audit workloads needing tamper-evident history.",
     "Note on ledger databases: Amazon QLDB reached end of support in July 2025, so AWS now recommends immutable audit tables or ledger extensions on Amazon Aurora PostgreSQL for verifiable transaction histories."
    ],
    "warn": "Do not confuse DynamoDB (key-value) with Timestream (time-series) or Keyspaces (Cassandra wide-column).",
    "m": [
     "Specialized",
     "Timestream · Keyspaces",
     "Telemetry / audit",
     "+covered"
    ],
    "chg": [
     [
      "+",
      "Timestream (time-series), Keyspaces (wide-column), and ledger audit pattern"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Purpose-built database family map",
    "p": [
     "Modern cloud apps often combine more than one database: for instance, RDS or DynamoDB as the durable source of truth, ElastiCache for microsecond hot reads, and Neptune if deep relationship queries matter.",
     "Use the summary table to match each data model to its AWS service before diving deep into DynamoDB next."
    ],
    "tbl": {
     "h": [
      "Family",
      "AWS service",
      "Best fit"
     ],
     "r": [
      [
       "Key-value",
       "Amazon DynamoDB",
       "Millisecond lookups at any scale"
      ],
      [
       "Document",
       "Amazon DocumentDB",
       "JSON documents with MongoDB compatibility"
      ],
      [
       "In-memory",
       "Amazon ElastiCache",
       "Microsecond caching, sessions, leaderboards"
      ],
      [
       "Graph",
       "Amazon Neptune",
       "Multi-hop relationships, fraud, org graphs"
      ],
      [
       "Time-series",
       "Amazon Timestream",
       "IoT sensors, metrics, time-ordered events"
      ],
      [
       "Wide-column",
       "Amazon Keyspaces",
       "Apache Cassandra high-scale sparse tables"
      ]
     ]
    },
    "m": [
     "6+ families",
     "Right tool/job",
     "Polyglot persistence",
     "+mapped"
    ],
    "chg": [
     [
      "+",
      "App routing each specialized workload to its purpose-built AWS database"
     ]
    ]
   }
  ]
 },
 "dynamodb": {
  "t": "Amazon DynamoDB",
  "lede": "Master Amazon DynamoDB tables, keys, capacity modes, read consistency, and secondary indexes — then build and query an Employees table with the AWS CLI.",
  "ml": [
   "Concept",
   "Key / mode",
   "Latency / cost",
   "Status"
  ],
  "goals": [
   [
    "Describe DynamoDB tables, items, attributes, and simple vs composite primary keys",
    3
   ],
   [
    "Compare on-demand vs provisioned capacity and eventual vs strong read consistency",
    5
   ],
   [
    "Explain when to add a Global Secondary Index (GSI) vs Local Secondary Index (LSI)",
    6
   ],
   [
    "Create, populate, query, and contrast scanning on an Employees table via the AWS CLI",
    10
   ]
  ],
  "steps": [
   {
    "n": "What is DynamoDB",
    "h": "Serverless NoSQL at single-digit millisecond speed",
    "p": [
     "Amazon DynamoDB is a fully managed, serverless NoSQL database. There are no database servers to size, patch, or cluster — DynamoDB automatically partitions data across SSD-backed storage in multiple Availability Zones.",
     "Whether the Employee Directory holds 50 staff or 50 million records, properly keyed lookups stay at consistent single-digit millisecond latency."
    ],
    "key": "DynamoDB scales storage and throughput seamlessly with built-in multi-AZ durability.",
    "m": [
     "Serverless",
     "Multi-AZ built-in",
     "Single-digit ms",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "App calling serverless Amazon DynamoDB replicated automatically across AZs"
     ]
    ]
   },
   {
    "n": "Data model",
    "h": "Tables, items, and attributes",
    "p": [
     "DynamoDB organizes data into tables (collections of records), items (individual records, similar to rows), and attributes (fields inside each item, such as strings, numbers, lists, or nested maps).",
     "Aside from the required primary key, items are schemaless: Employee E-101 can store Name and Department, while E-102 can also include Phone or Certifications without altering the table."
    ],
    "m": [
     "Data model",
     "Table · Item · Attr",
     "Schemaless items",
     "+flexible"
    ],
    "chg": [
     [
      "+",
      "Employees table holding two schemaless items with different optional attributes"
     ]
    ]
   },
   {
    "n": "Primary keys",
    "h": "Partition key vs partition + sort key",
    "p": [
     "Every item needs a unique primary key, defined in one of two ways. A simple primary key uses only a partition key (e.g., EmployeeId): DynamoDB hashes it to locate the storage partition directly.",
     "A composite primary key pairs a partition key with a sort key (e.g., Department + EmployeeId). Items sharing a partition key are stored together sorted by the sort key, enabling fast range queries within a department."
    ],
    "good": "Choose a partition key with high cardinality so traffic spreads evenly across partitions without hot keys.",
    "m": [
     "Primary key",
     "HASH vs HASH+RANGE",
     "Partitioned",
     "+keyed"
    ],
    "chg": [
     [
      "+",
      "Side-by-side comparison of simple partition key vs composite partition + sort key"
     ]
    ]
   },
   {
    "n": "Capacity modes",
    "h": "On-demand vs provisioned capacity mode",
    "p": [
     "DynamoDB offers two throughput billing modes. On-demand capacity automatically scales to handle sudden traffic spikes and charges strictly per read and write request — great for unpredictable workloads or new apps.",
     "Provisioned capacity lets you specify Read Capacity Units (RCUs) and Write Capacity Units (WCUs), optionally paired with Auto Scaling. For steady, predictable traffic, provisioned mode typically lowers cost."
    ],
    "m": [
     "Capacity",
     "On-demand vs RCU/WCU",
     "Spike vs steady",
     "+selectable"
    ],
    "chg": [
     [
      "+",
      "On-demand pay-per-request mode contrasted with provisioned RCU/WCU capacity"
     ]
    ]
   },
   {
    "n": "Consistency",
    "h": "Eventually vs strongly consistent reads",
    "p": [
     "By default, DynamoDB reads (GetItem, Query, Scan) are eventually consistent: they can read from any storage replica, meaning a read milliseconds after a write might briefly return the prior value before replicas converge (usually within a second).",
     "Setting ConsistentRead to true requests a strongly consistent read guaranteed to reflect all prior completed writes. The trade-off: strong reads consume double the read capacity (1 RCU vs 0.5 RCU per up to 4 KB item)."
    ],
    "warn": "Global Secondary Indexes (GSIs) only support eventually consistent reads — never strongly consistent reads.",
    "m": [
     "Consistency",
     "Eventual (default)",
     "0.5x vs 1x RCU",
     "+tunable"
    ],
    "chg": [
     [
      "+",
      "Write path splitting into default 0.5x eventual reads and 1x strongly consistent reads"
     ]
    ]
   },
   {
    "n": "Indexes",
    "h": "Secondary indexes for alternate queries",
    "p": [
     "What if our Employees table uses EmployeeId as its primary key, but users often search by Email? Without an index, DynamoDB would have to read the entire table.",
     "A Global Secondary Index (GSI) defines an alternate partition key (and optional sort key) across the whole table with its own throughput and eventual consistency. A Local Secondary Index (LSI) keeps the base partition key, swaps only the sort key, shares table capacity, and must be defined at table creation."
    ],
    "m": [
     "Indexes",
     "GSI vs LSI",
     "Alternate keys",
     "+indexed"
    ],
    "chg": [
     [
      "+",
      "GSI (different PK across table) and LSI (same PK, new sort key) attached to Employees"
     ]
    ]
   },
   {
    "n": "Demo: Create",
    "h": "Demo: Create the Employees table",
    "p": [
     "Now let us build the Employee Directory table using the AWS CLI. Run aws dynamodb create-table with table name Employees, defining Department (S) as the HASH partition key and EmployeeId (S) as the RANGE sort key.",
     "Setting --billing-mode PAY_PER_REQUEST enables on-demand capacity so you pay per request with no capacity planning up front. Within seconds, the table status moves from CREATING to ACTIVE."
    ],
    "key": "Defining Department + EmployeeId as a composite key lets us query an entire department in one fast call.",
    "m": [
     "Demo 1 of 4",
     "Employees table",
     "On-demand",
     "+created"
    ],
    "chg": [
     [
      "+",
      "AWS CLI creating active Employees table with composite key"
     ]
    ]
   },
   {
    "n": "Demo: PutItem",
    "h": "Demo: Insert employee items with PutItem",
    "p": [
     "Next, add employee records using aws dynamodb put-item. Notice that the low-level CLI JSON explicitly tags attribute types — {\"S\": \"Engineering\"} for strings and {\"N\": \"...\"} for numbers.",
     "Running put-item with a new Department and EmployeeId inserts the item; running it again with the exact same primary key replaces the existing item."
    ],
    "m": [
     "Demo 2 of 4",
     "PutItem (E-101)",
     "Pay per write",
     "+stored"
    ],
    "chg": [
     [
      "+",
      "Employees table populated with E-101 (Engineering, Sokha) and E-102"
     ]
    ]
   },
   {
    "n": "Demo: Query",
    "h": "Demo: Query one department efficiently",
    "p": [
     "To list everyone in Engineering, use aws dynamodb query with --key-condition-expression \"Department = :d\". DynamoDB hashes \"Engineering\" and jumps directly to that partition.",
     "Because Query reads only matching partition items (and can optionally filter further by sort key range), it stays fast and cheap even when the table holds millions of employees in other departments."
    ],
    "good": "Always prefer Query (with a primary key or GSI) on application read paths instead of Scan.",
    "m": [
     "Demo 3 of 4",
     "Query (Dept=Eng)",
     "Targeted read",
     "+fast"
    ],
    "chg": [
     [
      "+",
      "Query hitting only the Engineering partition while skipping Sales"
     ]
    ]
   },
   {
    "n": "Demo: Scan",
    "h": "Demo: Scan vs Query and why Scan costs more",
    "p": [
     "What if someone searches by Role (\"Backend\") without specifying Department or a secondary index? You could run aws dynamodb scan with --filter-expression \"Role = :r\".",
     "However, Scan reads every single item across every partition in the table before applying the filter! Save Scan for rare admin exports or small tables, and add a GSI whenever an attribute becomes a frequent query path."
    ],
    "warn": "Filter expressions on Scan do NOT reduce read capacity consumed — DynamoDB still reads the whole table first.",
    "m": [
     "Demo 4 of 4",
     "Scan (full table)",
     "Reads all items",
     "!costly"
    ],
    "chg": [
     [
      "~",
      "Scan reading both Engineering and Sales partitions before filtering"
     ]
    ]
   }
  ]
 },
 "choosedb": {
  "t": "Choosing the Right Database Service",
  "lede": "Apply a clear four-question framework to compare Amazon RDS, Amazon Aurora, Amazon DynamoDB, and Amazon ElastiCache for real workloads.",
  "ml": [
   "Criterion",
   "Option A",
   "Option B",
   "Best fit"
  ],
  "goals": [
   [
    "Evaluate database choices using data shape, query needs, scale/latency, and ops burden",
    1
   ],
   [
    "Decide between Amazon RDS and Amazon Aurora for relational SQL workloads",
    2
   ],
   [
    "Compare relational (RDS/Aurora) against NoSQL (DynamoDB) and in-memory caching (ElastiCache)",
    4
   ],
   [
    "Choose an appropriate database stack for the Employee Directory as it scales",
    6
   ]
  ],
  "steps": [
   {
    "n": "4 questions",
    "h": "Four questions before picking a database",
    "p": [
     "Instead of guessing by service name, evaluate every workload with four questions: (1) What is the data shape (fixed tables, JSON documents, or key-value)? (2) Do you need SQL JOINs and multi-row ACID transactions, or predictable key lookups?",
     "(3) What scale and latency does the app require (vertical + read replicas, horizontal millisecond, or microsecond cache)? (4) How much operational work can your team absorb?"
    ],
    "key": "Data shape, query patterns, latency/scale, and ops effort point directly to the right AWS service.",
    "m": [
     "4 criteria",
     "Shape & queries",
     "Scale & ops",
     "+framework"
    ],
    "chg": [
     [
      "+",
      "Four decision criteria feeding into database selection"
     ]
    ]
   },
   {
    "n": "RDS vs Aurora",
    "h": "Amazon RDS vs Amazon Aurora",
    "p": [
     "If your workload is relational, pick between Amazon RDS and Amazon Aurora. Choose standard Amazon RDS when you require Oracle, SQL Server, IBM Db2, MariaDB, or modest-scale MySQL/PostgreSQL deployments.",
     "Choose Amazon Aurora when you want MySQL or PostgreSQL compatibility with higher throughput, distributed multi-AZ cluster storage that auto-scales, and up to 15 low-lag read replicas."
    ],
    "m": [
     "Relational",
     "RDS (6 engines)",
     "Aurora (MySQL/PG)",
     "+narrowed"
    ],
    "chg": [
     [
      "+",
      "Side-by-side choice between standard Amazon RDS and cloud-native Amazon Aurora"
     ]
    ]
   },
   {
    "n": "SQL vs NoSQL",
    "h": "Relational (RDS/Aurora) vs Amazon DynamoDB",
    "p": [
     "Choose RDS or Aurora when relationships, foreign keys, ad-hoc reporting JOINs, and normalized schemas matter — or when migrating an existing SQL application.",
     "Choose Amazon DynamoDB when access patterns are well-known (lookup by key or GSI), you want zero server/storage management, and you need consistent single-digit millisecond latency at massive scale."
    ],
    "m": [
     "Core store",
     "SQL + JOINs",
     "Key + serverless",
     "+contrasted"
    ],
    "chg": [
     [
      "+",
      "Trade-off comparing SQL JOIN flexibility (RDS/Aurora) with DynamoDB serverless scaling"
     ]
    ]
   },
   {
    "n": "Add a cache",
    "h": "When to add Amazon ElastiCache",
    "p": [
     "Amazon ElastiCache (Valkey, Redis OSS, or Memcached) is an in-memory speed tier — not a replacement for durable relational or NoSQL primary storage.",
     "Add ElastiCache in front of RDS or DynamoDB when repeated read queries (such as homepage org charts, session tokens, or hot staff profiles) saturate your primary database and need microsecond response times."
    ],
    "good": "Caching hot reads in ElastiCache often delays expensive database scale-ups by an order of magnitude.",
    "m": [
     "Speed layer",
     "ElastiCache (RAM)",
     "RDS / DDB (disk)",
     "+accelerated"
    ],
    "chg": [
     [
      "+",
      "ElastiCache accelerating hot reads in front of a durable RDS or DynamoDB store"
     ]
    ]
   },
   {
    "n": "Directory fit",
    "h": "Worked example: Employee Directory evolution",
    "p": [
     "For our Employee Directory: if HR needs complex reporting across departments, managers, and locations, start with Amazon RDS (PostgreSQL) in Multi-AZ, and add ElastiCache later if read traffic spikes.",
     "If the directory is a high-traffic mobile lookup service queried strictly by EmployeeId, Department, or Email GSI with zero DB server admin, Amazon DynamoDB (on-demand) fits naturally."
    ],
    "m": [
     "Directory app",
     "RDS + ElastiCache",
     "Or DynamoDB",
     "+applied"
    ],
    "chg": [
     [
      "+",
      "Worked architecture showing RDS + ElastiCache or DynamoDB for Employee Directory"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Database selection matrix across the big four",
    "p": [
     "Most AWS architectures rely on these four database services: Amazon RDS for managed classic SQL engines, Amazon Aurora for cloud-native high-throughput MySQL/PostgreSQL, Amazon DynamoDB for serverless millisecond NoSQL, and Amazon ElastiCache for microsecond caching.",
     "Match the service to the access pattern — and remember you can pair them together as the Employee Directory grows."
    ],
    "tbl": {
     "h": [
      "Service",
      "Model",
      "Primary strength",
      "Best fit"
     ],
     "r": [
      [
       "Amazon RDS",
       "Relational (6 engines)",
       "Managed SQL, Multi-AZ HA, Read Replicas",
       "Existing SQL apps, rich JOINs"
      ],
      [
       "Amazon Aurora",
       "Relational (MySQL/PG)",
       "Cloud-native storage, up to 15 replicas",
       "High-throughput relational apps"
      ],
      [
       "Amazon DynamoDB",
       "NoSQL key-value/doc",
       "Serverless, single-digit ms at any scale",
       "Known key patterns, spiky/huge scale"
      ],
      [
       "Amazon ElastiCache",
       "In-memory key-value",
       "Microsecond RAM reads (Valkey/Redis/Memcached)",
       "Caching hot DB reads, sessions"
      ]
     ]
    },
    "m": [
     "4 services",
     "Pattern-driven",
     "Combine as needed",
     "+complete"
    ],
    "chg": [
     [
      "+",
      "Four-service overview linking RDS, Aurora, DynamoDB, and ElastiCache"
     ]
    ]
   }
  ]
 },
 "monitoring": {
  "t": "Monitoring",
  "lede": "Learn why continuous monitoring prevents user-reported outages by combining metrics, logs, events, and alarms.",
  "ml": [
   "Signal",
   "Question answered",
   "Detection",
   "Outcome"
  ],
  "goals": [
   [
    "Explain why waiting for user-reported tickets hurts reliability",
    2
   ],
   [
    "Distinguish metrics, logs, events, and alarms in operational monitoring",
    4
   ],
   [
    "Show how alarms turn rising metrics or events into automated responses",
    5
   ],
   [
    "Connect continuous telemetry to keeping the Employee Directory healthy",
    6
   ]
  ],
  "steps": [
   {
    "n": "No visibility",
    "h": "Running blind without monitoring",
    "p": [
     "Our Employee Directory now runs on Amazon EC2, Amazon RDS, and Amazon S3 inside a VPC. Yet if nothing watches CPU load, error counts, or disk latency, operators are flying blind.",
     "Small slowdowns build up silently until a component saturates and users lose access."
    ],
    "m": [
     "None",
     "Is it healthy?",
     "Unknown",
     "+baseline"
    ],
    "chg": [
     [
      "+",
      "Employee Directory running without monitoring telemetry"
     ]
    ]
   },
   {
    "n": "User-reported",
    "h": "Problem: learning about outages from users",
    "p": [
     "Suppose a sudden surge drives EC2 CPU to 95% and database queries time out. Without monitoring, the first alert your team gets is an angry support ticket from staff who cannot open the directory.",
     "Reactive troubleshooting starts after damage is already done, leaving engineers scrambling without historical data."
    ],
    "warn": "If users report the outage first, your detection loop is already too late.",
    "m": [
     "Support ticket",
     "Who noticed first?",
     "Reactive",
     "+95% load"
    ],
    "chg": [
     [
      "+",
      "EC2 overloaded at 95% while users report failures to operator"
     ]
    ]
   },
   {
    "n": "Proactive check",
    "h": "Proactive detection catches trouble early",
    "p": [
     "Monitoring streams live health signals from every tier so you see rising CPU, latency spikes, or 5xx errors before users feel them.",
     "Instead of reacting to outages, operators (or automated rules) respond while headroom still exists."
    ],
    "good": "Spotting a rising trend at 75% load gives you time to scale or fix code before requests fail.",
    "m": [
     "Telemetry",
     "What is trending?",
     "Proactive",
     "+early alert"
    ],
    "chg": [
     [
      "+",
      "Monitoring layer watching EC2 and alerting operator proactively"
     ]
    ]
   },
   {
    "n": "Metrics & logs",
    "h": "Metrics measure numbers; logs explain why",
    "p": [
     "Metrics are time-ordered numeric measurements such as CPU utilization, request count, or error rate. They tell you how much and how fast something is changing.",
     "Logs are timestamped text records written by your app, OS, or AWS services. Once a metric spikes, logs show the exact stack trace or query error behind it."
    ],
    "key": "Metrics tell you something changed; logs tell you why it changed.",
    "m": [
     "Metrics + Logs",
     "How much / Why?",
     "Continuous",
     "+2 signals"
    ],
    "chg": [
     [
      "+",
      "App emitting numeric metrics and detailed text logs"
     ]
    ]
   },
   {
    "n": "Events & alarms",
    "h": "Events mark changes; alarms trigger action",
    "p": [
     "Events capture discrete state changes—such as an EC2 instance stopping or a deployment finishing—that happen at a specific moment.",
     "Alarms continuously compare a metric against a threshold over time and automatically fire notifications or scaling actions when that threshold is crossed."
    ],
    "m": [
     "Events + Alarms",
     "What changed / Act",
     "Automated",
     "+4 signals"
    ],
    "chg": [
     [
      "+",
      "Events and threshold alarms driving automated responses"
     ]
    ]
   },
   {
    "n": "Observe & act",
    "h": "Closing the Employee Directory feedback loop",
    "p": [
     "Together, metrics, logs, events, and alarms turn raw infrastructure activity into actionable observability.",
     "Next, you will see how Amazon CloudWatch implements all of these monitoring building blocks on AWS."
    ],
    "m": [
     "All 4 signals",
     "Full loop",
     "Proactive",
     "+ready"
    ],
    "chg": [
     [
      "+",
      "Closed monitoring loop protecting EC2 and RDS"
     ]
    ]
   }
  ]
 },
 "cloudwatch": {
  "t": "Amazon CloudWatch",
  "lede": "Use Amazon CloudWatch metrics, logs, dashboards, and alarms to observe workloads and trigger automated responses—and separate it from CloudTrail.",
  "ml": [
   "Feature",
   "Data type",
   "Trigger / View",
   "Role"
  ],
  "goals": [
   [
    "Explain how CloudWatch collects default and custom metrics",
    2
   ],
   [
    "Describe how CloudWatch Logs and Logs Insights centralize troubleshooting",
    3
   ],
   [
    "Identify the three CloudWatch alarm states and automated actions",
    5
   ],
   [
    "Distinguish Amazon CloudWatch from AWS CloudTrail",
    7
   ]
  ],
  "steps": [
   {
    "n": "CloudWatch hub",
    "h": "Amazon CloudWatch: your observability hub",
    "p": [
     "Amazon CloudWatch is the AWS monitoring and observability service for AWS resources, hybrid setups, and custom applications.",
     "Services such as EC2, RDS, and Elastic Load Balancing automatically send operational data into CloudWatch in near real time."
    ],
    "m": [
     "CloudWatch",
     "Telemetry hub",
     "Real-time",
     "+connected"
    ],
    "chg": [
     [
      "+",
      "EC2, RDS, and ELB streaming operational data to CloudWatch"
     ]
    ]
   },
   {
    "n": "CW Metrics",
    "h": "Metrics: built-in vended and custom data points",
    "p": [
     "CloudWatch Metrics stores time-ordered data points organized into namespaces (such as AWS/EC2) and filtered by dimensions (such as InstanceId).",
     "AWS services publish baseline metrics automatically at no extra charge, and your Employee Directory code can publish custom business metrics such as searches per second."
    ],
    "m": [
     "Metrics",
     "Time-series numbers",
     "Namespace/Dim",
     "+vended + custom"
    ],
    "chg": [
     [
      "+",
      "Built-in EC2 metrics and custom app metrics stored in CloudWatch"
     ]
    ]
   },
   {
    "n": "CW Logs",
    "h": "Centralized logs and Logs Insights queries",
    "p": [
     "With CloudWatch Logs, EC2 instances and AWS services stream log files into durable log groups instead of leaving logs trapped on a single server disk.",
     "Using CloudWatch Logs Insights, engineers run interactive queries across millions of log lines to isolate HTTP 500 errors or slow database calls in seconds."
    ],
    "good": "Even if an EC2 instance is terminated, its logs remain safely searchable in CloudWatch Logs.",
    "m": [
     "CW Logs",
     "Log streams",
     "Logs Insights",
     "+centralized"
    ],
    "chg": [
     [
      "+",
      "EC2 streaming logs into CloudWatch Logs for Insights queries"
     ]
    ]
   },
   {
    "n": "CW Dashboards",
    "h": "Dashboards: one screen for operational health",
    "p": [
     "CloudWatch Dashboards let you build customizable homepages combining metric graphs, log query widgets, and alarm status badges.",
     "One dashboard can display metrics across multiple AWS Regions and accounts so operators see Employee Directory health at a glance."
    ],
    "m": [
     "Dashboards",
     "Graphs + widgets",
     "Cross-Region",
     "+single pane"
    ],
    "chg": [
     [
      "+",
      "CloudWatch Dashboard combining metrics and logs for ops team"
     ]
    ]
   },
   {
    "n": "Alarm states",
    "h": "Three CloudWatch alarm states",
    "p": [
     "A CloudWatch alarm watches a single metric (or metric math expression) over evaluation periods and is always in one of three states: OK, ALARM, or INSUFFICIENT_DATA.",
     "OK means the metric is within threshold, ALARM means it breached the threshold for the required periods, and INSUFFICIENT_DATA means the alarm just started or data points are missing."
    ],
    "key": "Alarms run actions only when transitioning between states, such as OK to ALARM.",
    "m": [
     "Alarms",
     "3 states",
     "Threshold eval",
     "+state model"
    ],
    "chg": [
     [
      "+",
      "Three alarm states: OK, ALARM, and INSUFFICIENT_DATA"
     ]
    ]
   },
   {
    "n": "Alarm actions",
    "h": "Automating notifications and scaling on ALARM",
    "p": [
     "When CPU stays above 70% and an alarm transitions to ALARM, CloudWatch can automatically publish an alert to an Amazon SNS topic (sending email or SMS to engineers).",
     "The same state transition can also invoke an EC2 Auto Scaling policy to launch additional capacity before users experience slowdowns."
    ],
    "m": [
     "Alarm action",
     "State change",
     "SNS + ASG",
     "+automated"
    ],
    "chg": [
     [
      "+",
      "CloudWatch Alarm notifying Amazon SNS and triggering Auto Scaling"
     ]
    ]
   },
   {
    "n": "Watch vs Trail",
    "h": "CloudWatch vs AWS CloudTrail",
    "p": [
     "Beginners often mix up CloudWatch and AWS CloudTrail. CloudWatch monitors operational performance and health (CPU metrics, app logs, dashboards, and threshold alarms).",
     "AWS CloudTrail records an audit trail of AWS API calls—answering who called which API, when, and from what source IP across the Console, CLI, and SDKs."
    ],
    "warn": "Need to know why CPU spiked? Check CloudWatch. Need to know who deleted a security group? Check CloudTrail.",
    "m": [
     "CW vs CT",
     "Obs vs Audit",
     "Distinct roles",
     "+clarified"
    ],
    "chg": [
     [
      "+",
      "Side-by-side split: CloudWatch observability vs CloudTrail API auditing"
     ]
    ]
   }
  ]
 },
 "optimization": {
  "t": "Solution Optimization",
  "lede": "Compare availability and reliability, eliminate single points of failure, and choose horizontal scaling across Availability Zones.",
  "ml": [
   "Dimension",
   "Approach",
   "SPOF risk",
   "Outcome"
  ],
  "goals": [
   [
    "Distinguish availability from reliability in cloud design",
    1
   ],
   [
    "Identify why a single EC2 instance in one AZ is a single point of failure",
    2
   ],
   [
    "Compare the trade-offs of vertical scaling vs horizontal scaling",
    3
   ],
   [
    "Explain how Multi-AZ horizontal scaling improves aggregate availability",
    5
   ]
  ],
  "steps": [
   {
    "n": "Avail vs Rel",
    "h": "Availability vs reliability",
    "p": [
     "Availability measures the percentage of time a workload is reachable and serving valid responses when users call it.",
     "Reliability is broader: the ability of a workload to perform its intended function consistently, absorb failures, and recover automatically when components break."
    ],
    "m": [
     "Goals",
     "Avail + Rel",
     "Design target",
     "+defined"
    ],
    "chg": [
     [
      "+",
      "Availability (reachable) paired with Reliability (recovers from failure)"
     ]
    ]
   },
   {
    "n": "Single point",
    "h": "Problem: one EC2 instance in one AZ is a SPOF",
    "p": [
     "In Chapter 1, our Employee Directory ran on a single EC2 instance in a single Availability Zone. That single instance—and that single AZ—is a Single Point of Failure (SPOF).",
     "If the server crashes, a host fails, or AZ 1 experiences an outage, the entire Employee Directory goes offline even though AZ 2 is completely healthy."
    ],
    "warn": "A single server with no backup path guarantees downtime whenever maintenance or hardware faults occur.",
    "m": [
     "1 EC2 / 1 AZ",
     "Monolithic node",
     "High SPOF",
     "+outage risk"
    ],
    "chg": [
     [
      "+",
      "AZ 1 outage taking down the sole EC2 instance"
     ]
    ]
   },
   {
    "n": "Scale up",
    "h": "Trade-off: vertical scaling hits hard limits",
    "p": [
     "Vertical scaling (scaling up) replaces a small instance like t3.small with a bigger one like m5.4xlarge to add more CPU and RAM.",
     "While simple for legacy apps, vertical scaling hits hardware ceilings, usually requires downtime to stop and resize the instance, and still leaves one machine as a SPOF."
    ],
    "m": [
     "Vertical",
     "Bigger instance",
     "Still 1 SPOF",
     "+capped"
    ],
    "chg": [
     [
      "+",
      "Resizing up to one larger EC2 instance hits hardware ceiling"
     ]
    ]
   },
   {
    "n": "Scale out",
    "h": "Solution: horizontal scaling distributes load",
    "p": [
     "Horizontal scaling (scaling out) runs multiple smaller EC2 instances in parallel behind a load balancer instead of one giant server.",
     "If one instance fails, the remaining instances keep serving Employee Directory requests, shrinking the blast radius of any single failure."
    ],
    "good": "Horizontal scaling matches the AWS Well-Architected Reliability principle: replace large resources with multiple smaller ones.",
    "m": [
     "Horizontal",
     "Multiple small EC2",
     "Reduced blast",
     "+resilient"
    ],
    "chg": [
     [
      "+",
      "Load balancer spreading traffic across three EC2 instances"
     ]
    ]
   },
   {
    "n": "Across AZs",
    "h": "Spreading horizontally across Availability Zones",
    "p": [
     "Running three EC2 instances inside the same AZ still leaves an AZ-level SPOF. Placing instances across multiple Availability Zones isolates each copy from power, cooling, or fiber disruptions in another zone.",
     "If AZ 1 fails, traffic shifts seamlessly to healthy EC2 instances running in AZ 2."
    ],
    "m": [
     "Multi-AZ",
     "2+ zones",
     "No AZ SPOF",
     "+fault isolated"
    ],
    "chg": [
     [
      "+",
      "Traffic rerouted to healthy EC2 in AZ 2 when AZ 1 fails"
     ]
    ]
   },
   {
    "n": "Resilient path",
    "h": "The two pillars of optimization on AWS",
    "p": [
     "To make horizontal Multi-AZ scaling work automatically, the Employee Directory needs two partners: Elastic Load Balancing to route traffic only to healthy instances, and EC2 Auto Scaling to adjust instance count as load changes.",
     "The next two lessons examine how ELB and Auto Scaling deliver this end to end."
    ],
    "m": [
     "ELB + ASG",
     "Multi-AZ fleet",
     "Eliminated",
     "+optimized"
    ],
    "chg": [
     [
      "+",
      "ELB and Auto Scaling coordinating a Multi-AZ EC2 fleet"
     ]
    ]
   }
  ]
 },
 "elb": {
  "t": "Traffic Routing with Elastic Load Balancing",
  "lede": "Route HTTP/HTTPS traffic across healthy targets in multiple Availability Zones using Elastic Load Balancing listeners, target groups, and health checks.",
  "ml": [
   "Component",
   "Layer / Protocol",
   "Scope",
   "Behavior"
  ],
  "goals": [
   [
    "Compare Application, Network, and Gateway Load Balancers by OSI layer and use case",
    2
   ],
   [
    "Explain how listeners and routing rules direct incoming requests",
    3
   ],
   [
    "Describe how target groups organize registered targets across AZs",
    4
   ],
   [
    "Trace how ELB health checks isolate unhealthy targets automatically",
    5
   ]
  ],
  "steps": [
   {
    "n": "Why ELB?",
    "h": "One stable entry point for a changing fleet",
    "p": [
     "When you run multiple EC2 instances across Availability Zones, individual instance IP addresses come and go during scaling or replacements.",
     "Elastic Load Balancing (ELB) gives users a single DNS name, automatically scales to absorb traffic spikes, and distributes incoming requests across your backend fleet."
    ],
    "m": [
     "ELB",
     "Single DNS",
     "Multi-AZ",
     "+entry point"
    ],
    "chg": [
     [
      "+",
      "ELB fronting multiple EC2 instances with one DNS endpoint"
     ]
    ]
   },
   {
    "n": "ELB types",
    "h": "Three ELB load balancer types at a glance",
    "p": [
     "AWS offers three load balancer types as alternatives depending on your traffic layer: Application Load Balancer (ALB) works at Layer 7 for HTTP/HTTPS with content-based routing.",
     "Network Load Balancer (NLB) operates at Layer 4 for ultra-low-latency TCP/UDP/TLS at millions of requests per second. Gateway Load Balancer (GWLB) operates at Layer 3/4 to steer traffic through virtual security appliances."
    ],
    "key": "Pick ALB for web/API HTTP(S) apps, NLB for extreme TCP/UDP performance, and GWLB for firewall/inspection fleets.",
    "m": [
     "ALB/NLB/GWLB",
     "L7 / L4 / L3+L4",
     "Pick one",
     "+3 options"
    ],
    "chg": [
     [
      "+",
      "Three ELB alternatives compared side by side"
     ]
    ]
   },
   {
    "n": "Listeners",
    "h": "Listeners inspect protocol, port, and rules",
    "p": [
     "A load balancer cannot accept traffic until you configure at least one listener—a process checking for client connections on a specific protocol and port (such as HTTPS:443 or HTTP:80).",
     "On an ALB, listener rules evaluate request attributes like URL paths (/api/*) or host headers, and terminate TLS certificates before forwarding to targets."
    ],
    "m": [
     "Listener",
     "HTTP / HTTPS",
     "Port + rules",
     "+routes traffic"
    ],
    "chg": [
     [
      "+",
      "ALB listener matching HTTPS:443 and path rules toward target group"
     ]
    ]
   },
   {
    "n": "Target groups",
    "h": "Target groups pool registered backend targets",
    "p": [
     "Listener rules forward requests to a target group—a logical pool of targets registered on a specified protocol and port (such as HTTP port 80).",
     "Depending on the load balancer, targets can be EC2 instances, IP addresses (containers), or AWS Lambda functions spread across multiple Availability Zones."
    ],
    "m": [
     "Target group",
     "HTTP:80",
     "Cross-AZ pool",
     "+registered"
    ],
    "chg": [
     [
      "+",
      "Target group pooling EC2 instances across AZ 1 and AZ 2"
     ]
    ]
   },
   {
    "n": "Health checks",
    "h": "Health checks send traffic only to healthy targets",
    "p": [
     "ELB continuously runs periodic health checks against every registered target—for example, sending HTTP GET /health requests at a configured interval.",
     "If a target fails consecutive checks past the unhealthy threshold, ELB marks it unhealthy and stops routing user requests to it until it passes consecutive healthy checks again."
    ],
    "good": "If every target fails health checks across enabled AZs, ELB fails open and routes across all targets to maximize availability.",
    "m": [
     "Health check",
     "HTTP /health",
     "Per-target",
     "+isolated bad"
    ],
    "chg": [
     [
      "+",
      "ALB probing targets and bypassing unhealthy EC2 #2"
     ]
    ]
   },
   {
    "n": "AZ failover",
    "h": "Surviving an instance or AZ outage automatically",
    "p": [
     "Because target groups span multiple Availability Zones, an ALB detects when instances in AZ 1 fail health checks and routes 100% of requests to healthy instances in AZ 2.",
     "Users keep browsing the Employee Directory using the same DNS endpoint with zero manual DNS edits."
    ],
    "m": [
     "Multi-AZ ELB",
     "Cross-zone",
     "AZ failover",
     "+zero manual"
    ],
    "chg": [
     [
      "+",
      "ALB routing around failed AZ 1 to healthy EC2 in AZ 2"
     ]
    ]
   },
   {
    "n": "ALB for app",
    "h": "Why Employee Directory uses an ALB",
    "p": [
     "Because the Employee Directory is an HTTP/HTTPS web application, an Application Load Balancer is the ideal fit: it terminates HTTPS, routes web requests to EC2 target groups across AZs, and guards health continuously.",
     "Next, we pair this ALB with Amazon EC2 Auto Scaling so failed or overloaded servers are replaced and scaled automatically."
    ],
    "m": [
     "ALB",
     "Layer 7 HTTPS",
     "2 AZ targets",
     "+ready for ASG"
    ],
    "chg": [
     [
      "+",
      "ALB distributing Employee Directory traffic across healthy Multi-AZ EC2s"
     ]
    ]
   }
  ]
 },
 "autoscaling": {
  "t": "Amazon EC2 Auto Scaling",
  "lede": "Automate fleet size and self-healing with launch templates, capacity limits, target tracking policies, and a live ALB + Auto Scaling CLI walkthrough.",
  "ml": [
   "Component",
   "Setting",
   "Trigger",
   "Result"
  ],
  "goals": [
   [
    "Explain what a launch template defines for an Auto Scaling group",
    2
   ],
   [
    "Describe minimum, desired, and maximum capacity boundaries",
    4
   ],
   [
    "Configure dynamic scaling using target tracking policies and CloudWatch",
    5
   ],
   [
    "Build a Multi-AZ ALB and Auto Scaling setup step by step with AWS CLI",
    7
   ]
  ],
  "steps": [
   {
    "n": "Static fleet?",
    "h": "Why a fixed fleet fails peaks and wastes valleys",
    "p": [
     "Running a static pair of EC2 instances works on an average afternoon, but Monday morning searches can push both servers past 90% CPU.",
     "Conversely, provisioning six servers permanently keeps five mostly idle overnight. Amazon EC2 Auto Scaling adjusts capacity to match actual demand."
    ],
    "m": [
     "Static (2x)",
     "Fixed capacity",
     "Peak/valley",
     "+mismatch"
    ],
    "chg": [
     [
      "+",
      "Fixed EC2 pair overloaded on peak and wasteful off-peak"
     ]
    ]
   },
   {
    "n": "Launch template",
    "h": "Launch templates: the versioned instance blueprint",
    "p": [
     "Before Auto Scaling can launch EC2 instances, it needs a blueprint called a launch template. It defines the AMI ID, instance type, security groups, key pair, IAM instance profile, and user data startup script.",
     "Launch templates support versioning, making it easy to roll out a new Employee Directory AMI safely without rebuilding the group."
    ],
    "key": "AWS recommends versioned launch templates over legacy launch configurations.",
    "m": [
     "Launch Tmpl",
     "AMI + Type + SG",
     "Versioned",
     "+blueprint"
    ],
    "chg": [
     [
      "+",
      "Launch template defining standardized EC2 configuration"
     ]
    ]
   },
   {
    "n": "Auto Scaling Grp",
    "h": "Auto Scaling group: logical fleet across AZs",
    "p": [
     "An Auto Scaling group (ASG) treats a collection of EC2 instances as a single managed fleet spanning subnets in multiple Availability Zones.",
     "The ASG reads your launch template and balances launched instances evenly across the configured AZs."
    ],
    "m": [
     "ASG",
     "Multi-AZ fleet",
     "Uses template",
     "+grouped"
    ],
    "chg": [
     [
      "+",
      "Auto Scaling group launching instances in AZ 1 and AZ 2"
     ]
    ]
   },
   {
    "n": "Min/Des/Max",
    "h": "Minimum, desired, and maximum capacity limits",
    "p": [
     "Three numbers bound every Auto Scaling group: Minimum capacity is the floor (e.g., 2 so at least one instance sits in each of two AZs). Maximum capacity is the cost ceiling (e.g., 6).",
     "Desired capacity is how many instances the ASG tries to keep running right now—always between Minimum and Maximum, and updated dynamically by scaling policies."
    ],
    "m": [
     "2 / 3 / 6",
     "Min / Des / Max",
     "Hard bounds",
     "+bounded"
    ],
    "chg": [
     [
      "+",
      "Capacity bounds: Minimum 2, Desired 3, Maximum 6"
     ]
    ]
   },
   {
    "n": "Target tracking",
    "h": "Dynamic scaling with target tracking policies",
    "p": [
     "A target tracking scaling policy works like a home thermostat: you choose a CloudWatch metric (such as average CPU utilization) and set a target value (such as 50%).",
     "Amazon EC2 Auto Scaling automatically creates and manages the underlying CloudWatch alarms—scaling out when load exceeds 50% and scaling back in when traffic drops."
    ],
    "good": "Target tracking avoids manually tuning separate high and low step alarms for most workloads.",
    "m": [
     "Target Track",
     "CPU = 50%",
     "CloudWatch",
     "+elastic"
    ],
    "chg": [
     [
      "+",
      "Target tracking policy scaling out fleet when CPU exceeds 50%"
     ]
    ]
   },
   {
    "n": "Health replace",
    "h": "Self-healing with EC2 and ELB health checks",
    "p": [
     "By default, Auto Scaling monitors EC2 status checks. When attached to an Application Load Balancer, you can enable ELB health checks as well so application-level failures are caught.",
     "After a startup grace period, if an instance fails health checks, the ASG terminates it and launches a healthy replacement to restore desired capacity."
    ],
    "m": [
     "Self-healing",
     "EC2 + ELB checks",
     "Health failure",
     "+replaced"
    ],
    "chg": [
     [
      "+",
      "Unhealthy EC2 #1 terminated and replaced by healthy EC2 #2"
     ]
    ]
   },
   {
    "n": "Demo: Target grp",
    "h": "Demo step 1: Create the ALB target group",
    "p": [
     "Now let us make the Employee Directory highly available via the AWS CLI. First, create an HTTP target group inside our VPC so the ALB knows how to forward requests and check port 80 health.",
     "The command returns a TargetGroupArn that we will link to both the load balancer listener and the Auto Scaling group."
    ],
    "m": [
     "Demo 1/4",
     "dir-tg",
     "create-target-group",
     "+tg ready"
    ],
    "chg": [
     [
      "+",
      "Created HTTP:80 target group dir-tg inside VPC"
     ]
    ]
   },
   {
    "n": "Demo: Create ALB",
    "h": "Demo step 2: Provision the Multi-AZ ALB",
    "p": [
     "Next, create an Application Load Balancer named dir-alb spanning two public subnets in different Availability Zones, protected by a web security group.",
     "Then add an HTTP port 80 listener (via create-listener) whose default action forwards incoming Employee Directory traffic to dir-tg."
    ],
    "m": [
     "Demo 2/4",
     "dir-alb (2 AZs)",
     "create-load-balancer",
     "+alb ready"
    ],
    "chg": [
     [
      "+",
      "Provisioned Multi-AZ ALB dir-alb forwarding to dir-tg"
     ]
    ]
   },
   {
    "n": "Demo: Create ASG",
    "h": "Demo step 3: Launch the Multi-AZ Auto Scaling group",
    "p": [
     "Create the Auto Scaling group dir-asg referencing our launch template dir-lt, setting minimum 2, desired 2, and maximum 6 instances across two private subnets.",
     "Passing --target-group-arns automatically registers every new EC2 instance with dir-tg so the ALB starts routing traffic once health checks pass."
    ],
    "m": [
     "Demo 3/4",
     "dir-asg (2..6)",
     "create-auto-scaling-group",
     "+Multi-AZ fleet"
    ],
    "chg": [
     [
      "+",
      "Created Multi-AZ Auto Scaling group dir-asg registered with dir-tg"
     ]
    ]
   },
   {
    "n": "Demo: Scale rule",
    "h": "Demo step 4: Attach the CPU target tracking policy",
    "p": [
     "Finally, attach a TargetTrackingScaling policy to dir-asg targeting an ASGAverageCPUUtilization of 50.0%.",
     "Auto Scaling provisions the CloudWatch alarms automatically—giving the Employee Directory high availability across AZs and elastic scaling under traffic surges."
    ],
    "m": [
     "Demo 4/4",
     "Target 50% CPU",
     "put-scaling-policy",
     "+self-scaling"
    ],
    "chg": [
     [
      "+",
      "Target tracking policy keeping Employee Directory CPU near 50%"
     ]
    ]
   }
  ]
 },
 "redesign": {
  "t": "Employee Directory Application Redesign",
  "lede": "Bring together Chapters 1–6 into a Multi-AZ, auto-scaled, monitored Employee Directory architecture and review everything that evolved.",
  "ml": [
   "Layer",
   "Chapter 6 service",
   "Benefit",
   "Status"
  ],
  "goals": [
   [
    "Compare the Chapter 1 single-EC2 baseline with the redesigned Multi-AZ architecture",
    1
   ],
   [
    "Place ALB, NAT Gateways, EC2 ASG, and databases in the proper public or private subnets",
    3
   ],
   [
    "Explain how IAM roles, S3, Multi-AZ databases, and CloudWatch complete the design",
    6
   ],
   [
    "Summarize every architectural upgrade made from Chapter 1 through Chapter 6",
    8
   ]
  ],
  "steps": [
   {
    "n": "Ch.1 baseline",
    "h": "Where we started in Chapter 1",
    "p": [
     "Our Chapter 1 sketch put one EC2 instance and one RDS database inside a single Availability Zone, with staff photos in S3 and IAM controlling access.",
     "It separated concerns, yet still had critical gaps: a single EC2 instance was a SPOF, the database lacked standby failover, and there was no load balancer, Auto Scaling, or monitoring."
    ],
    "warn": "A single server in one AZ cannot survive hardware failures or absorb unexpected traffic spikes.",
    "m": [
     "Baseline",
     "1x EC2 + 1x RDS",
     "Single AZ SPOF",
     "+starting point"
    ],
    "chg": [
     [
      "+",
      "Chapter 1 single-AZ Employee Directory baseline"
     ]
    ]
   },
   {
    "n": "Multi-AZ VPC",
    "h": "Network upgrade: Multi-AZ VPC with public and private tiers",
    "p": [
     "In the redesign, our Amazon VPC spans two Availability Zones. Each AZ has a public subnet (routed to an Internet Gateway) and a private subnet (no direct inbound internet route).",
     "Public-facing components such as the ALB and NAT Gateways sit in public subnets, while application servers and databases stay protected in private subnets."
    ],
    "m": [
     "Networking",
     "VPC (2 AZs)",
     "Public / Private",
     "+isolated"
    ],
    "chg": [
     [
      "+",
      "Amazon VPC split into public and private subnets across 2 AZs"
     ]
    ]
   },
   {
    "n": "ALB + Auto Scale",
    "h": "Compute upgrade: ALB fronting private EC2 Auto Scaling",
    "p": [
     "Users reach the Employee Directory through the Internet Gateway into the Application Load Balancer in the public subnets.",
     "The ALB forwards HTTP/HTTPS requests to our EC2 Auto Scaling group spread across private subnets in both AZs—scaling out automatically on load and replacing unhealthy instances."
    ],
    "m": [
     "Compute + ELB",
     "ALB + EC2 ASG",
     "Elastic Multi-AZ",
     "+highly avail"
    ],
    "chg": [
     [
      "+",
      "IGW and ALB routing to Multi-AZ private EC2 Auto Scaling group"
     ]
    ]
   },
   {
    "n": "IAM + Outbound",
    "h": "Security & outbound: IAM role and NAT Gateways",
    "p": [
     "Every EC2 instance launched by the Auto Scaling group assumes an IAM role via its launch template instance profile, obtaining short-lived STS credentials to read and write S3 without static keys.",
     "When private EC2 instances need outbound internet access for OS patches or package updates, private route tables send traffic through NAT Gateways in the public subnets."
    ],
    "m": [
     "Security/Route",
     "IAM Role + NAT",
     "Least privilege",
     "+hardened"
    ],
    "chg": [
     [
      "+",
      "IAM role granting S3 access and NAT Gateway handling private outbound"
     ]
    ]
   },
   {
    "n": "Decoupled data",
    "h": "Storage & database: S3 photos and Multi-AZ records",
    "p": [
     "Employee profile photos stay completely decoupled in Amazon S3, allowing any stateless EC2 instance in the Auto Scaling group to be replaced without losing images.",
     "Structured staff records move to a Multi-AZ Amazon RDS deployment with synchronous standby failover—or Amazon DynamoDB for serverless, single-digit-millisecond key-value access."
    ],
    "m": [
     "Data tier",
     "S3 + RDS/DDB",
     "Decoupled + HA",
     "+durable"
    ],
    "chg": [
     [
      "+",
      "Stateless EC2 ASG backed by S3 and Multi-AZ RDS / DynamoDB"
     ]
    ]
   },
   {
    "n": "CloudWatch guard",
    "h": "Observability: CloudWatch watching every tier",
    "p": [
     "Amazon CloudWatch collects metrics and logs from the ALB, EC2 Auto Scaling group, and database layer continuously.",
     "CloudWatch alarms feed target tracking scaling policies to add capacity automatically and notify operators via Amazon SNS if error rates or latency cross thresholds."
    ],
    "m": [
     "Monitoring",
     "CloudWatch + SNS",
     "Proactive alerts",
     "+observed"
    ],
    "chg": [
     [
      "+",
      "CloudWatch collecting ALB/EC2 telemetry and driving SNS + Auto Scaling"
     ]
    ]
   },
   {
    "n": "Final design",
    "h": "The complete redesigned Employee Directory",
    "p": [
     "Putting every chapter together: Users enter via IGW and ALB in public subnets across two AZs, hit private EC2 Auto Scaling instances with an IAM role, read/write Multi-AZ RDS (or DynamoDB) and S3, and stay continuously observed by CloudWatch.",
     "Every single point of failure in the compute, network, and data tiers has been eliminated."
    ],
    "good": "This production-ready pattern balances high availability, least-privilege security, elasticity, and observability.",
    "m": [
     "Full stack",
     "Multi-AZ + HA",
     "No SPOFs",
     "+complete"
    ],
    "chg": [
     [
      "+",
      "End-to-end redesigned Employee Directory architecture"
     ]
    ]
   },
   {
    "n": "Since Chapter 1",
    "h": "How the Employee Directory evolved across Chapters 1–6",
    "p": [
     "Compare where we started in Chapter 1 with the final Chapter 6 system. Each module upgraded one foundational layer until the whole application became resilient and self-healing."
    ],
    "tbl": {
     "h": [
      "Layer",
      "Chapter 1 baseline",
      "Chapter 6 final design"
     ],
     "r": [
      [
       "Compute",
       "1 static EC2 instance",
       "EC2 Auto Scaling group (2..6 across AZs)"
      ],
      [
       "Network",
       "Basic single-AZ VPC",
       "Multi-AZ VPC with public/private subnets, IGW, NAT"
      ],
      [
       "Traffic routing",
       "Direct user to EC2",
       "Application Load Balancer with health checks"
      ],
      [
       "Data & photos",
       "Single RDS + S3",
       "Multi-AZ RDS (or DynamoDB) + S3 photos"
      ],
      [
       "Security",
       "IAM Role on 1 EC2",
       "IAM Role in launch template + private subnets"
      ],
      [
       "Monitoring",
       "None (reactive)",
       "CloudWatch metrics, logs, alarms + SNS alerts"
      ]
     ]
    },
    "m": [
     "Chapters 1–6",
     "6 layers upgraded",
     "Production HA",
     "+graduated"
    ],
    "chg": [
     [
      "+",
      "Full comparison from Chapter 1 baseline to Chapter 6 redesign"
     ]
    ]
   }
  ]
 },
 "bedrockq": {
  "t": "Amazon Bedrock and Amazon Q",
  "lede": "Build custom generative AI features with Amazon Bedrock, or deploy a permission-aware workplace assistant (Amazon Quick for new teams, or existing Amazon Q Business).",
  "ml": [
   "Service",
   "Capability",
   "Data Control",
   "Fit"
  ],
  "goals": [
   [
    "Explain what foundation models are and how Amazon Bedrock exposes them via one serverless API",
    2
   ],
   [
    "Describe how Knowledge Bases implement RAG over private documents in Amazon S3",
    3
   ],
   [
    "Explain how Guardrails filter model calls, how AI agents use tools with IAM, and how Bedrock protects data",
    5
   ],
   [
    "Choose between building custom features with Amazon Bedrock and using a turnkey workplace assistant (Amazon Quick / Q Business)",
    7
   ]
  ],
  "steps": [
   {
    "n": "GenAI & FMs",
    "h": "Foundation models and generative AI",
    "p": [
     "Traditional machine learning models usually do one narrow job, such as classifying a single image. Foundation models (FMs) are large models pre-trained on broad data so the same model can summarize text, answer questions, draft messages, or generate code from a natural-language prompt.",
     "Now that the Employee Directory runs reliably on AWS, staff want to ask plain-English questions—like “Who covers onboarding in Phnom Penh?”—instead of clicking through dozens of pages."
    ],
    "key": "Foundation models generate new text, summaries, and answers from prompts rather than returning only fixed rows.",
    "m": [
     "Foundation Model",
     "Prompt to output",
     "Pre-trained",
     "+general purpose"
    ],
    "chg": [
     [
      "+",
      "Staff prompt sent to a foundation model to generate an answer"
     ]
    ]
   },
   {
    "n": "Amazon Bedrock",
    "h": "Unified serverless access with Amazon Bedrock",
    "p": [
     "Hosting large foundation models yourself means sizing expensive GPU clusters and maintaining inference servers. Amazon Bedrock removes that undifferentiated heavy lifting by giving you serverless access to FMs from leading AI providers (and Amazon) behind a unified API.",
     "Your Employee Directory app calls one consistent Bedrock API (such as Converse) from its backend, so switching or testing a newer model does not require rewriting infrastructure or managing GPUs."
    ],
    "good": "Amazon Bedrock is serverless: you pay for inference usage without provisioning or patching GPU instances.",
    "m": [
     "Amazon Bedrock",
     "Unified API",
     "IAM + VPC",
     "+serverless"
    ],
    "chg": [
     [
      "+",
      "Directory app calling multiple FMs through one Amazon Bedrock API"
     ]
    ]
   },
   {
    "n": "Knowledge Bases",
    "h": "Grounding answers with Knowledge Bases (RAG)",
    "p": [
     "A base foundation model knows nothing about your company’s private HR policies or Employee Directory notes, and retraining a model every time a policy changes is slow and costly. Retrieval-Augmented Generation (RAG) solves this by fetching relevant snippets from your documents at question time and adding them to the prompt.",
     "Amazon Bedrock Knowledge Bases automate that RAG pipeline: point it at documents stored in Amazon S3, and Bedrock chunks the files, creates vector embeddings, retrieves matching passages, and grounds the FM’s response in your real data."
    ],
    "key": "RAG keeps answers up to date with your Amazon S3 documents without retraining the underlying foundation model.",
    "m": [
     "Knowledge Bases",
     "Managed RAG",
     "Amazon S3 source",
     "+grounded"
    ],
    "chg": [
     [
      "+",
      "Amazon S3 company documents indexed by a Bedrock Knowledge Base for RAG"
     ]
    ]
   },
   {
    "n": "Guardrail/Agent",
    "h": "Safety with Guardrails and actions with AI agents",
    "p": [
     "Production apps need boundaries around model calls. Amazon Bedrock Guardrails evaluate both user prompts and foundation model responses to apply content filters, block denied topics, run contextual grounding checks against RAG sources, and mask or block sensitive PII such as phone numbers.",
     "When a question also requires multi-step planning—querying Knowledge Bases and invoking IAM-authorized AWS Lambda functions or APIs—an AI agent coordinates those steps. Note that classic Bedrock Agents is now Amazon Bedrock Agents Classic (in maintenance mode and closed to new customers); AWS directs new agent workloads to Amazon Bedrock AgentCore and code-defined SDKs."
    ],
    "warn": "Guardrails filter prompts and responses around the FM call, while IAM roles and policies still govern which AWS APIs an agent or Lambda function can invoke.",
    "m": [
     "Guardrails / Agents",
     "Filter + orchestrate",
     "PII + grounding",
     "+controlled"
    ],
    "chg": [
     [
      "+",
      "Guardrails wrapping Bedrock FM calls while Agents / AgentCore invoke Knowledge Base and IAM-authorized Lambda"
     ]
    ]
   },
   {
    "n": "Data privacy",
    "h": "Keeping prompts and company data private",
    "p": [
     "A common concern when adopting generative AI is whether confidential HR records or prompts leak into public models. In Amazon Bedrock, your prompts, completions, Knowledge Base documents, and fine-tuning data stay isolated to your AWS environment.",
     "AWS does not share your inputs with third-party model providers or use your data to train base foundation models. Data is encrypted in transit and at rest, and IAM policies govern who can invoke models."
    ],
    "key": "Your prompts and private customizations in Amazon Bedrock are not used to train base foundation models.",
    "m": [
     "Bedrock Security",
     "Encrypted + IAM",
     "No base training",
     "+private"
    ],
    "chg": [
     [
      "~",
      "Prompts and private model copies stay inside your AWS Account boundary"
     ]
    ]
   },
   {
    "n": "Workplace AI",
    "h": "Turnkey workplace Q&A with connectors and ACLs",
    "p": [
     "What if you do not want to build a custom chat UI, ingestion pipeline, and permission layer yourself? A turnkey workplace AI assistant uses enterprise data connectors to bring in repositories such as Amazon S3, SharePoint, and Salesforce, and gives permissions-aware answers, so each employee only sees answers based on content they already have permission to access.",
     "On AWS, Amazon Q Business introduced this turnkey assistant pattern and continues serving existing customers, but it is closed to new customers. For new workplace AI assistant deployments, AWS recommends Amazon Quick."
    ],
    "good": "Permissions-aware answers mean restricted HR files stay hidden from staff who are not allowed to see them.",
    "m": [
     "Quick / Q Business",
     "Enterprise connectors",
     "ACL-aware",
     "+turnkey"
    ],
    "chg": [
     [
      "+",
      "Turnkey workplace assistant (Amazon Quick for new teams; existing Amazon Q Business) connecting S3 and other sources with permissions-aware answers"
     ]
    ]
   },
   {
    "n": "Build vs Turnkey",
    "h": "Choosing Amazon Bedrock vs a turnkey workplace assistant",
    "p": [
     "Pick Amazon Bedrock when you are building custom generative AI features inside your own product—such as embedding smart Q&A, custom Guardrails, or AgentCore / agent workflows directly into the Employee Directory application.",
     "Pick a managed workplace assistant—Amazon Quick for new deployments (or existing Amazon Q Business)—when you want an out-of-the-box internal knowledge assistant that connects quickly to company repositories and respects existing user permissions without writing custom orchestration code."
    ],
    "tbl": {
     "h": [
      "Service",
      "Best for",
      "What you manage"
     ],
     "r": [
      [
       "Amazon Bedrock",
       "Custom GenAI in your app",
       "Code, prompts, Guardrails, RAG"
      ],
      [
       "Quick / Q Business",
       "Turnkey company assistant",
       "Connectors, ACLs, settings"
      ]
     ]
    },
    "m": [
     "Decision",
     "Build vs Turnkey",
     "IAM & ACLs",
     "+clear fit"
    ],
    "chg": [
     [
      "+",
      "Side-by-side choice: Bedrock for custom app features vs Amazon Quick (or existing Q Business) for turnkey chat"
     ]
    ]
   }
  ]
 },
 "qdeveloper": {
  "t": "Amazon Q Developer",
  "lede": "Accelerate building and operating AWS workloads with AI developer assistants across your IDE (Amazon Q Developer / Kiro), the AWS Console (AWS assistant), and Kiro CLI—while keeping human engineering review in the loop.",
  "ml": [
   "Surface",
   "Capability",
   "Safety",
   "Role"
  ],
  "goals": [
   [
    "Identify developer assistant surfaces across IDEs (Amazon Q Developer / Kiro), the AWS Console (AWS assistant), and Kiro CLI",
    2
   ],
   [
    "Describe how IDE assistants help write, explain, test, and refactor application code",
    3
   ],
   [
    "Use Console/CLI guidance for AWS troubleshooting, IDE scans for SAST/IaC issues, and agents for code upgrades",
    5
   ],
   [
    "Explain why human engineers must still review AI-generated code and least-privilege IAM policies",
    6
   ]
  ],
  "steps": [
   {
    "n": "Builder need",
    "h": "Why builders use an AWS-aware AI assistant",
    "p": [
     "Maintaining the Employee Directory means writing backend code, writing tests, tuning IAM policies, and debugging AWS errors. Switching constantly between documentation tabs, terminal logs, and code files slows down small teams.",
     "Amazon Q Developer is a generative AI assistant built specifically for software developers and AWS operators—combining general coding fluency with deep knowledge of AWS services, APIs, and best practices."
    ],
    "key": "Amazon Q Developer supports both writing application code and operating AWS infrastructure.",
    "m": [
     "Q Developer",
     "Code + AWS ops",
     "Shared context",
     "+context"
    ],
    "chg": [
     [
      "+",
      "Developer juggling code, IAM policies, and AWS CLI troubleshooting"
     ]
    ]
   },
   {
    "n": "Builder surfaces",
    "h": "In your IDE, the AWS Console, and the terminal",
    "p": [
     "Rather than forcing you into a separate browser tab, AWS builder assistance meets you across three surfaces: inside IDEs (such as VS Code and JetBrains), inside the AWS Management Console, and in the command-line terminal. Sign in with AWS Builder ID or enterprise IAM Identity Center.",
     "Note the current surface transitions: the Console assistant is now called AWS assistant, Amazon Q Developer IDE plugins reach end of support on April 30, 2027 (with AWS recommending agentic environments such as Kiro), and command-line capabilities are transitioning to Kiro CLI."
    ],
    "good": "Meeting builders inside the IDE, AWS Console (AWS assistant), and terminal (Kiro CLI) reduces context switching across daily tasks.",
    "m": [
     "3 surfaces",
     "IDE · Console · CLI",
     "Builder ID / IAM",
     "+integrated"
    ],
    "chg": [
     [
      "+",
      "Builder AI surfaces across IDE (Q Developer transitioning to Kiro), AWS Console (AWS assistant), and Kiro CLI"
     ]
    ]
   },
   {
    "n": "Code & tests",
    "h": "Inline completions, chat, tests, and refactoring",
    "p": [
     "As you edit Employee Directory files in your IDE, an AI coding assistant such as Amazon Q Developer (or Kiro) suggests real-time inline code completions ranging from a single line to full functions.",
     "In the IDE chat panel, you can highlight a function and ask the assistant to explain legacy logic, generate unit tests, or refactor repetitive database calls into cleaner helper functions."
    ],
    "m": [
     "IDE assistant",
     "Inline + chat",
     "Workspace context",
     "+faster drafts"
    ],
    "chg": [
     [
      "+",
      "Inline code suggestions, chat explanations, and generated unit tests in the IDE"
     ]
    ]
   },
   {
    "n": "Console & CLI",
    "h": "AWS guidance in the Console (AWS assistant) and CLI",
    "p": [
     "When an EC2 role fails to read an S3 photo bucket or an ELB health check fails, you can ask AWS assistant in the AWS Management Console (and Console Mobile App) to diagnose the error and walk through recommended fixes.",
     "In the terminal, the old Q Developer CLI has become Kiro CLI, which runs the Kiro agent in your terminal so you can chat with it in plain English. By default Kiro asks for your approval before running anything beyond a small set of safe actions."
    ],
    "warn": "Always read the proposed AWS CLI command and parameters before confirming execution in a terminal.",
    "m": [
     "Console + CLI",
     "Troubleshoot & shell",
     "Confirm before run",
     "+guided ops"
    ],
    "chg": [
     [
      "+",
      "AWS assistant Console diagnosis and Kiro CLI with approval prompts"
     ]
    ]
   },
   {
    "n": "Scans & agents",
    "h": "SAST/IaC security scans and autonomous upgrade agents",
    "p": [
     "Amazon Q Developer code reviews in the IDE include SAST scanning for security vulnerabilities (such as SQL injection and cross-site scripting), secrets detection for things like hardcoded passwords, and checks of Infrastructure as Code files for misconfiguration.",
     "For upgrades, Amazon Q Developer can transform Java applications in the IDE (for example from Java 8 or 11 to Java 17 or 21), and you verify and accept the changes. Note that Amazon Q Developer IDE plugins reach end of support on April 30, 2027, and AWS points to Kiro for similar capabilities."
    ],
    "good": "Running SAST, secrets, and IaC scans in your IDE catches hardcoded secrets and misconfigurations before code even reaches CI/CD.",
    "m": [
     "Scans & Agents",
     "SAST + IaC + upgrades",
     "PR / diff output",
     "+shift left"
    ],
    "chg": [
     [
      "+",
      "IDE SAST/IaC security scanning and Java upgrade transformations"
     ]
    ]
   },
   {
    "n": "Human review",
    "h": "Human engineers still own the final review",
    "p": [
     "Generative AI can occasionally hallucinate an API option, miss an edge case in Employee Directory permissions, or propose an overly permissive IAM policy like Action:* to make a quick fix work.",
     "Under the AWS Shared Responsibility Model, your team remains responsible for code correctness, security, and least-privilege IAM—whether drafts come from Amazon Q Developer, Kiro, Kiro CLI, or AWS assistant. Always review diffs, run tests, and verify IAM policies before deploying."
    ],
    "warn": "Never apply AI-generated IAM policies or production diffs blindly—human engineers remain accountable for security in the cloud.",
    "m": [
     "All surfaces",
     "Draft + verify",
     "Human accountable",
     "+safe delivery"
    ],
    "chg": [
     [
      "+",
      "Mandatory human review gate checking logic and IAM before production"
     ]
    ]
   }
  ]
 },
 "sdrequirements": {
  "t": "Gathering Requirements and Constraints",
  "lede": "Our Employee Directory is graduating from a single department into a company-wide platform—learn how architects translate business goals and hard constraints into measurable AWS targets.",
  "ml": [
   "Focus",
   "Driver",
   "Target",
   "Status"
  ],
  "goals": [
   [
    "Distinguish functional features from non-functional quality attributes",
    2
   ],
   [
    "Identify immutable project constraints such as budget, compliance, skills, and timeline",
    3
   ],
   [
    "Translate continuity goals into availability targets, RPO, and RTO",
    4
   ],
   [
    "Weigh architectural trade-offs before choosing AWS services",
    6
   ]
  ],
  "steps": [
   {
    "n": "Company-wide",
    "h": "The Employee Directory goes company-wide",
    "p": [
     "In Employee Directory Application Redesign, our app reached Multi-AZ availability for one department. Now it is graduating into a company-wide platform serving regional offices, HR compliance audits, and Monday 9 AM login spikes.",
     "Before picking new AWS services, a solutions architect steps back to gather clear requirements and constraints so every design choice solves a real business need."
    ],
    "m": [
     "Scope",
     "Multi-office HR",
     "Production SLA",
     "+requirements"
    ],
    "chg": [
     [
      "+",
      "Company-wide Employee Directory expansion drives formal architecture requirements"
     ]
    ]
   },
   {
    "n": "Func vs NFR",
    "h": "Functional vs. non-functional requirements",
    "p": [
     "Functional requirements describe what the system must do—such as searching staff profiles, uploading portraits, and exporting HR rosters. Non-functional requirements (NFRs) describe how well the system behaves: availability, latency, security, scalability, and cost efficiency.",
     "While features define APIs and screens, NFRs drive the heavy architectural choices such as Multi-AZ failover, caching, and asynchronous decoupling."
    ],
    "key": "Features tell you what to build; non-functional requirements tell you how to architect the AWS infrastructure underneath.",
    "m": [
     "Classification",
     "What vs how well",
     "Drives NFR design",
     "+classified"
    ],
    "chg": [
     [
      "+",
      "Separated functional features from non-functional quality attributes"
     ]
    ]
   },
   {
    "n": "Constraints",
    "h": "Constraints bound every architecture choice",
    "p": [
     "Unlike flexible wish-list items, constraints are fixed boundaries you must work within: a monthly spend cap, legal data-residency rules (keeping HR data in a specific Region, as covered in AWS Global Infrastructure), your team's operational skills, and launch deadlines.",
     "For example, if your engineers only know containers and you have six weeks to launch, adopting an unfamiliar orchestrator adds unacceptable delivery risk."
    ],
    "warn": "Do not confuse a hard regulatory or budget constraint with a negotiable feature—constraints narrow your valid AWS Region and service options early.",
    "m": [
     "Boundaries",
     "Budget/Law/Skill",
     "Fixed limits",
     "+scoped"
    ],
    "chg": [
     [
      "+",
      "Documented budget, data residency, team skill, and timeline constraints"
     ]
    ]
   },
   {
    "n": "Uptime & DR",
    "h": "Availability targets, RPO, and RTO",
    "p": [
     "Business continuity splits into ongoing availability and disaster recovery (DR). An availability target such as 99.9% allows about 8 hours 45 minutes of downtime per year (AWS lists internal tools like knowledge management and project tracking at this tier) and sets how much everyday interruption is acceptable.",
     "Disaster recovery prepares for rare major disruptions using two metrics: Recovery Point Objective (RPO)—how much data loss measured in time is acceptable—and Recovery Time Objective (RTO)—how quickly service must be restored."
    ],
    "m": [
     "Continuity",
     "99.9% · RPO/RTO",
     "Measurable SLA",
     "+quantified"
    ],
    "chg": [
     [
      "+",
      "Converted uptime and disaster recovery needs into availability, RPO, and RTO targets"
     ]
    ]
   },
   {
    "n": "Traffic & growth",
    "h": "Traffic patterns and growth projections",
    "p": [
     "Ask how traffic arrives and how data grows over three years. Our Employee Directory sees quiet nights, sharp 3x–5x Monday morning bursts, and mostly read-heavy profile searches rather than writes.",
     "Those answers connect directly to choices from Choosing the Right Compute Service and Choosing the Right Database Service: Auto Scaling or serverless for spikes, plus caching or read replicas for hot reads."
    ],
    "m": [
     "Workload shape",
     "3x–5x burst",
     "Read-heavy scale",
     "+profiled"
    ],
    "chg": [
     [
      "+",
      "Mapped Monday burst traffic, read-heavy ratio, and 3-year growth targets"
     ]
    ]
   },
   {
    "n": "Trade-offs",
    "h": "Negotiating cost against resilience",
    "p": [
     "Every extra 'nine' of availability or tighter RPO/RTO usually increases spend and operational effort; AWS notes that designing for higher availability typically costs more. In AWS's disaster recovery guidance, multi-site active/active across Regions is the most complex and costly approach, so ask whether the business really needs it.",
     "An architect shows stakeholders the cost of each option so business leaders—not guesswork—decide whether, for example, 99.9% with Multi-AZ is enough for the Employee Directory budget."
    ],
    "good": "Align uptime, RPO, and RTO targets with actual business criticality rather than defaulting to the most expensive architecture.",
    "m": [
     "Decision",
     "Multi-AZ vs Reg",
     "Cost-balanced",
     "+aligned"
    ],
    "chg": [
     [
      "+",
      "Evaluated Multi-AZ vs. Multi-Region cost and operational trade-offs"
     ]
    ]
   },
   {
    "n": "Design brief",
    "h": "From requirements brief to AWS design",
    "p": [
     "When functional needs, NFRs, constraints, continuity targets, and traffic shape are written down together, architecture decisions become transparent and testable.",
     "Next, you will evaluate this Employee Directory design brief systematically using the AWS Well-Architected Framework."
    ],
    "m": [
     "Blueprint",
     "Brief → Targets",
     "Ready for review",
     "+complete"
    ],
    "chg": [
     [
      "+",
      "Completed architecture targets brief ready for Well-Architected design"
     ]
    ]
   }
  ]
 },
 "sdwaf": {
  "t": "The AWS Well-Architected Framework",
  "lede": "Evaluate your cloud architecture consistently across six pillars, general design principles, pillar trade-offs, and the AWS Well-Architected Tool.",
  "ml": [
   "Dimension",
   "Core focus",
   "Practice",
   "Status"
  ],
  "goals": [
   [
    "Explain the six pillars of the AWS Well-Architected Framework and the core question each asks",
    2
   ],
   [
    "Apply the framework's general design principles to cloud-native workloads",
    4
   ],
   [
    "Identify competing trade-offs and natural alignments across pillars",
    5
   ],
   [
    "Use the AWS Well-Architected Tool and Shared Responsibility Model in ongoing reviews",
    6
   ]
  ],
  "steps": [
   {
    "n": "Why a framework",
    "h": "Why use the AWS Well-Architected Framework?",
    "p": [
     "Once the Employee Directory serves the entire company, ad-hoc reviews miss subtle gaps—an unmonitored queue, an over-privileged IAM role, or idle test servers burning budget.",
     "The AWS Well-Architected Framework gives teams a consistent vocabulary, design principles, and review questions across six pillars to build and improve cloud architectures over time."
    ],
    "m": [
     "Framework",
     "6 pillars",
     "Consistent review",
     "+adopted"
    ],
    "chg": [
     [
      "+",
      "Adopted the AWS Well-Architected Framework to guide design reviews"
     ]
    ]
   },
   {
    "n": "Pillars 1–3",
    "h": "Operational Excellence, Security, and Reliability",
    "p": [
     "Operational Excellence asks: how do we support development and run workloads effectively, gain insight into operations, and continuously improve to deliver business value? Security asks: how do we use cloud technologies to protect data, systems, and assets and improve our security posture?",
     "Reliability asks: can the workload perform its intended function correctly and consistently when expected to, and can we operate and test it across its whole lifecycle?"
    ],
    "m": [
     "Pillars 1–3",
     "Run · Guard · Heal",
     "Foundation",
     "+assessed"
    ],
    "chg": [
     [
      "+",
      "Reviewed Operational Excellence, Security, and Reliability pillar questions"
     ]
    ]
   },
   {
    "n": "Pillars 4–6",
    "h": "Performance Efficiency, Cost Optimization, and Sustainability",
    "p": [
     "Performance Efficiency asks: how do we use computing resources efficiently to meet requirements, and keep that efficiency as demand changes and technology evolves? Cost Optimization asks: how do we run systems to deliver business value at the lowest price point?",
     "Sustainability asks: how do we continually reduce energy consumption and raise efficiency across all components of a workload, by getting the most from provisioned resources and minimizing the total resources required?"
    ],
    "m": [
     "Pillars 4–6",
     "Speed · Spend · Eco",
     "Efficiency",
     "+assessed"
    ],
    "chg": [
     [
      "+",
      "Reviewed Performance Efficiency, Cost Optimization, and Sustainability pillars"
     ]
    ]
   },
   {
    "n": "Principles",
    "h": "General design principles for the cloud",
    "p": [
     "AWS lists six general design principles: stop guessing your capacity needs (scale in and out automatically instead), test systems at production scale (create the test environment on demand, then decommission it), and automate with architectural experimentation in mind.",
     "The other three: consider evolutionary architectures that change as the business changes, drive architectures using data, and improve through game days that simulate events in production."
    ],
    "key": "Cloud elasticity lets you spin up a full production-scale test environment for an hour and tear it down—something impossible on fixed office hardware.",
    "m": [
     "Principles",
     "6 cloud habits",
     "Test & learn",
     "+applied"
    ],
    "chg": [
     [
      "+",
      "Applied general design principles including elastic capacity and game days"
     ]
    ]
   },
   {
    "n": "Trade-offs",
    "h": "Balancing competing and aligned pillars",
    "p": [
     "No architecture maximizes all six pillars at once. AWS notes you might accept lower reliability in development environments to cut cost and energy use, while a mission-critical solution may add reliability at higher cost and sustainability impact. Security and Operational Excellence are generally not traded off against the other pillars.",
     "Cost Optimization and Sustainability often point the same way: provisioning only the resources a workload needs lowers both your bill and your energy footprint."
    ],
    "good": "Cost Optimization and Sustainability often reinforce each other when you avoid idle capacity and raise resource utilization.",
    "m": [
     "Trade-offs",
     "Rel vs Cost",
     "Cost + Sust align",
     "+balanced"
    ],
    "chg": [
     [
      "+",
      "Mapped competing trade-offs and where Cost and Sustainability align"
     ]
    ]
   },
   {
    "n": "AWS WA Tool",
    "h": "Reviewing workloads with the AWS Well-Architected Tool",
    "p": [
     "The AWS Well-Architected Tool gives you a consistent process for reviewing and measuring your architecture against the Framework, at no charge in the AWS Management Console. You define a Workload (such as the Employee Directory), apply Lenses (the Framework plus others, such as the Serverless Applications Lens), and answer review questions.",
     "A Milestone records the state of a workload at a point in time: save one after you first complete the questions, and more as you act on your improvement plan. The review flags High-Risk Issues (HRIs) and Medium-Risk Issues (MRIs) and produces an improvement plan based on your answers."
    ],
    "m": [
     "WA Tool",
     "Workload + Lens",
     "Milestones & HRI",
     "+tracked"
    ],
    "chg": [
     [
      "+",
      "Tracked workload milestones and HRI improvement plan in AWS WA Tool"
     ]
    ]
   },
   {
    "n": "Shared duty",
    "h": "Well-Architected and the Shared Responsibility Model",
    "p": [
     "As introduced in Security and the AWS Shared Responsibility Model, AWS operates the host operating system and virtualization layer down to the physical facilities, while you manage the guest operating system and its patches, your application software, and the configuration of the AWS resources you use.",
     "The Framework describes a shared model for sustainability too: AWS is responsible for sustainability of the cloud (efficient shared infrastructure, water stewardship, renewable power), and you are responsible for sustainability in the cloud (optimizing workloads and resource utilization and minimizing the resources you deploy)."
    ],
    "m": [
     "Shared model",
     "OF vs IN cloud",
     "Sec + Sustain",
     "+complete"
    ],
    "chg": [
     [
      "+",
      "Connected Security and Sustainability duties to the Shared Responsibility Model"
     ]
    ]
   }
  ]
 },
 "sdpatterns": {
  "t": "Common Solution Patterns",
  "lede": "Compare the four foundational AWS architecture patterns—three-tier web, serverless API, event-driven pipeline, and container microservices—and learn when each fits.",
  "ml": [
   "Pattern",
   "Core AWS stack",
   "Strength",
   "Trade-off"
  ],
  "goals": [
   [
    "Explain the three-tier web, serverless API, event-driven, and container microservices patterns",
    2
   ],
   [
    "Match each pattern to workload traffic, state, and team requirements",
    3
   ],
   [
    "Compare operational overhead, coupling, and scaling trade-offs across patterns",
    6
   ],
   [
    "Combine multiple patterns cleanly inside the company-wide Employee Directory",
    7
   ]
  ],
  "steps": [
   {
    "n": "Pattern toolbox",
    "h": "Four core AWS solution patterns",
    "p": [
     "As the Employee Directory grows, different features behave differently: live profile pages, fast API lookups, background thumbnail generation, and separate HR modules.",
     "Solutions architects keep four proven patterns in their toolbox—three-tier web apps, serverless APIs, event-driven pipelines, and containerized microservices—and choose the right fit for each workload."
    ],
    "m": [
     "Toolbox",
     "4 core patterns",
     "Fit per workload",
     "+overview"
    ],
    "chg": [
     [
      "+",
      "Introduced four core AWS architectural patterns for solution design"
     ]
    ]
   },
   {
    "n": "Three-tier web",
    "h": "Pattern 1: Three-tier web application",
    "p": [
     "The three-tier pattern splits a web application into a web tier (where users connect—here an Application Load Balancer spreading traffic over EC2 instances in several Availability Zones), an application tier (the business logic—here an EC2 Auto Scaling group), and a data tier (stores and retrieves information—here Multi-AZ Amazon RDS). AWS's Security Reference Architecture is itself built around a simple three-tier web architecture.",
     "It suits apps with a clear web, logic, and data split and relational data. The trade-off is operations: on EC2 you manage the guest operating system and its patches plus your application software, and instances keep running (and billing) whether busy or idle."
    ],
    "m": [
     "3-tier web",
     "ALB + EC2 + RDS",
     "Clear tiers",
     "~OS patching"
    ],
    "chg": [
     [
      "+",
      "Mapped presentation, application, and data tiers on ALB, EC2 ASG, and RDS"
     ]
    ]
   },
   {
    "n": "Serverless API",
    "h": "Pattern 2: Serverless web API",
    "p": [
     "A serverless web application serves static assets (HTML, CSS, JavaScript, images) from Amazon S3 through Amazon CloudFront, while API calls go to Amazon API Gateway, which invokes AWS Lambda functions that read and write Amazon DynamoDB. This is the web application shape in AWS's Serverless Applications Lens.",
     "AWS describes serverless as no infrastructure to provision or manage, automatic scaling by unit of consumption, pay-for-value billing, and built-in availability. That suits Monday peaks and quiet nights. Trade-offs: each function has a maximum run time (minutes, not hours—check the current quota), cold starts add latency to some invocations, and DynamoDB asks you to design around access patterns."
    ],
    "m": [
     "Serverless",
     "APIGW + Lambda",
     "No server ops",
     "~cold start/limits"
    ],
    "chg": [
     [
      "+",
      "Built serverless request-response flow with API Gateway, Lambda, and DynamoDB"
     ]
    ]
   },
   {
    "n": "Event-driven",
    "h": "Pattern 3: Event-driven pipeline",
    "p": [
     "In an event-driven pipeline, producers such as S3 photo uploads or the Directory API emit events to Amazon EventBridge or Amazon SQS queues, decoupling them from asynchronous Lambda workers that resize photos or update HR audit logs.",
     "Producers respond immediately without waiting on slow downstream systems, and queues buffer traffic spikes. Trade-offs: eventual consistency, duplicate deliveries (events can arrive more than once because of retries, so handlers should be idempotent), and the need to trace requests across services."
    ],
    "key": "Decoupling with EventBridge or SQS ensures a slow downstream HR system never blocks an employee updating their profile.",
    "m": [
     "Event-driven",
     "EventBridge/SQS",
     "Spike buffering",
     "~eventual/trace"
    ],
    "chg": [
     [
      "+",
      "Decoupled asynchronous workers via EventBridge/SQS and Lambda"
     ]
    ]
   },
   {
    "n": "Microservices",
    "h": "Pattern 4: Microservices on containers",
    "p": [
     "Container microservices put an ALB or API Gateway in front of small, independent services running on container services such as Amazon ECS or Amazon EKS (with AWS Fargate or EC2). Each microservice maintains its own data (here RDS for the org hierarchy and DynamoDB for profiles).",
     "Autonomous teams can build, scale, and deploy their services at their own pace. The trade-off is added complexity in service discovery, networking, and cross-service monitoring and tracing—and AWS notes that a monolith can be the better fit in some cases."
    ],
    "m": [
     "Microservices",
     "ECS/EKS Fargate",
     "Team autonomy",
     "~net complexity"
    ],
    "chg": [
     [
      "+",
      "Designed isolated containerized services with database-per-service ownership"
     ]
    ]
   },
   {
    "n": "Trade-offs",
    "h": "Comparing architectural trade-offs",
    "p": [
     "Each pattern trades operational simplicity, runtime control, coupling, and cost predictability differently. Use the table below to match workload needs before committing to one architecture."
    ],
    "tbl": {
     "h": [
      "Pattern",
      "Best fit",
      "Main trade-off"
     ],
     "r": [
      [
       "Three-tier web",
       "Clear web/logic/data split, relational data",
       "You manage guest OS patches; instances run while idle"
      ],
      [
       "Serverless API",
       "Spiky traffic, short request/response work",
       "Run-time limit, cold starts, access-pattern design"
      ],
      [
       "Event-driven",
       "Async jobs, fan-out, spike buffering",
       "Eventual consistency, duplicate delivery, cross-service tracing"
      ],
      [
       "Microservices",
       "Independent teams, separate data per service",
       "More routing, deployment, and monitoring complexity"
      ]
     ]
    },
    "m": [
     "Comparison",
     "4 patterns",
     "Pick per need",
     "~cost vs ops"
    ],
    "chg": [
     [
      "+",
      "Compared best-fit workloads and trade-offs across all four patterns"
     ]
    ]
   },
   {
    "n": "Hybrid directory",
    "h": "Combining patterns in the Employee Directory",
    "p": [
     "Production AWS systems rarely rely on a single pattern. Our company-wide Employee Directory serves static assets from CloudFront + S3, handles synchronous APIs through ALB/API Gateway to Fargate or Lambda with RDS/DynamoDB, and offloads photo resizing and HR sync onto SQS/EventBridge + Lambda.",
     "Combining patterns lets each part of the platform optimize for its own requirements—setting the stage for Module 2 on Designing Secure Architectures."
    ],
    "good": "Match the pattern to each component's traffic, state, and coupling needs instead of forcing one architecture everywhere.",
    "m": [
     "Production",
     "Hybrid stack",
     "Right tool/job",
     "+complete"
    ],
    "chg": [
     [
      "+",
      "Combined synchronous APIs, managed data stores, and async event pipelines"
     ]
    ]
   }
  ]
 },
 "secaccess": {
  "t": "Secure Access to AWS Resources",
  "lede": "Go beyond the Essentials IAM lesson: combine identity-based and resource-based policies, apply least privilege, use roles and temporary credentials, and give people access across accounts with IAM Identity Center.",
  "ml": [
   "Who",
   "Mechanism",
   "Limit",
   "Status"
  ],
  "goals": [
   [
    "Explain how identity-based and resource-based policies work together",
    2
   ],
   [
    "Apply least privilege and name the tools that help you narrow permissions",
    3
   ],
   [
    "Use IAM roles, temporary credentials, and AssumeRole for apps and other accounts",
    5
   ],
   [
    "Choose IAM Identity Center for workforce access and explain how boundaries and SCPs cap permissions",
    7
   ]
  ],
  "steps": [
   {
    "n": "Who needs access",
    "h": "More people, apps, and accounts",
    "p": [
     "The Employee Directory now has staff, HR admins, an app running on EC2, and a contractor who must update photos. Each of them is a principal, and each should get only what the job needs.",
     "In Essentials you met IAM users, groups, and policies. This lesson adds the choices an architect makes: which policy type, which kind of credential, and how to reach other accounts."
    ],
    "m": [
     "Staff · app · partner",
     "IAM policies",
     "Not set yet",
     "+listed"
    ],
    "chg": [
     [
      "+",
      "Listed who and what needs access to the directory data"
     ]
    ]
   },
   {
    "n": "Policy types",
    "h": "Identity-based and resource-based policies",
    "p": [
     "An identity-based policy is attached to a user, group, or role and says what that identity may do. A resource-based policy is attached to a resource, such as an S3 bucket policy, and says who may use it. A role’s trust policy is also a resource-based policy.",
     "Inside one account, a resource-based policy that names a specific principal (a user or role) from that account is enough on its own. Across accounts, both sides must agree: the bucket policy trusts the other account, and an identity-based policy in that account allows its principal to use it."
    ],
    "key": "Cross-account access needs two yes answers: the resource owner trusts the other account, and the other account lets its principal use that resource.",
    "m": [
     "Role · bucket",
     "Two policy types",
     "Same vs other account",
     "+understood"
    ],
    "chg": [
     [
      "+",
      "Chose where to attach each policy: on the identity or on the resource"
     ]
    ]
   },
   {
    "n": "Least privilege",
    "h": "Grant only what the task needs",
    "p": [
     "Least privilege means allowing only the actions on the resources a task requires, under the conditions you expect. Start with a small set and add permissions when needed; this is safer than starting wide and trying to tighten later. AWS managed policies are a handy start, but they serve every customer, so they may allow more than you need.",
     "IAM can help you narrow: IAM Access Analyzer validates policies and can generate a policy from CloudTrail activity, and last accessed information shows permissions nobody uses."
    ],
    "warn": "A wildcard such as s3:* on every resource is quick to write and hard to take back once other things depend on it.",
    "m": [
     "AppRole",
     "GetObject only",
     "One bucket",
     "+narrowed"
    ],
    "chg": [
     [
      "+",
      "Replaced a broad policy with one narrow action on one bucket"
     ]
    ]
   },
   {
    "n": "Roles",
    "h": "Roles hand out temporary credentials",
    "p": [
     "Instead of access keys stored on a server, give the app an IAM role. On compute such as EC2 or Lambda, AWS delivers the role’s temporary credentials to the resource, and AWS SDKs find and use them, so there is no long-term key to leak or rotate by hand.",
     "A role has two policies: a trust policy that says who may assume it, and a permissions policy that says what it may do. Temporary credentials come from AWS STS and expire."
    ],
    "good": "Prefer roles over IAM users for people and workloads; keep long-term access keys only for cases that cannot use roles.",
    "m": [
     "EC2 app",
     "Role + STS",
     "Credentials expire",
     "+no stored key"
    ],
    "chg": [
     [
      "+",
      "Gave the app a role instead of stored access keys"
     ]
    ]
   },
   {
    "n": "Cross-account",
    "h": "Cross-account access with AssumeRole",
    "p": [
     "Developers work in a Dev account but must update a bucket in the Prod account. Prod creates a role whose trust policy names the Dev account. Dev then lets its developers call sts:AssumeRole on that role’s ARN. Both halves are needed.",
     "STS returns temporary credentials for the Prod role, and while the developer uses them only that role’s permissions apply. You can require MFA in the trust policy, and for a third party you do not control you can add an external ID."
    ],
    "m": [
     "Dev to Prod",
     "AssumeRole",
     "Role’s policy only",
     "+no extra users"
    ],
    "chg": [
     [
      "+",
      "Granted Prod access through a role instead of creating users in Prod"
     ]
    ]
   },
   {
    "n": "Identity Center",
    "h": "Workforce access with IAM Identity Center",
    "p": [
     "For people, AWS recommends federation instead of IAM users: staff sign in through an identity provider and get temporary credentials by assuming roles. AWS IAM Identity Center is the AWS service for this. It connects your existing identity provider or its own directory, and gives users one AWS access portal for their assigned accounts and applications.",
     "With an organization instance you can create permission sets for job functions and assign them to users and groups across accounts. Turn on MFA for sign-in; phishing-resistant options such as passkeys and security keys are recommended where possible."
    ],
    "m": [
     "Staff",
     "Identity Center",
     "Permission sets",
     "+one portal"
    ],
    "chg": [
     [
      "+",
      "Moved staff sign-in to IAM Identity Center with MFA"
     ]
    ]
   },
   {
    "n": "Guardrails",
    "h": "Cap the maximum: boundaries and SCPs",
    "p": [
     "Some policies never grant access; they only set a ceiling. A permissions boundary caps what identity-based policies can give one user or role. A service control policy (SCP) from AWS Organizations caps what IAM users and roles can do in a member account, including its root user. A request succeeds only if every layer allows it, and an explicit deny always wins.",
     "The gain is safe delegation: developers can create roles without going past the boundary. The cost is harder troubleshooting, because an action can fail even though an identity policy allows it."
    ],
    "warn": "A boundary or an SCP alone grants nothing. You still need an identity-based or resource-based policy.",
    "m": [
     "Role",
     "Boundary · SCP",
     "Ceiling only",
     "+delegated"
    ],
    "chg": [
     [
      "+",
      "Set a ceiling that identity policies cannot exceed"
     ]
    ]
   },
   {
    "n": "Recap",
    "h": "Pick the right access tool",
    "p": [
     "People: IAM Identity Center with MFA. Apps on AWS: IAM roles. Another account: AssumeRole with a trust policy. Ceilings: permissions boundaries and SCPs. Everywhere: least privilege.",
     "Next, you protect the network and the application edge."
    ],
    "good": "Ask three questions for every access: who, what exactly, and for how long.",
    "m": [
     "All principals",
     "Four tools",
     "Least privilege",
     "+secured"
    ],
    "chg": [
     [
      "+",
      "Matched each kind of access to the right IAM tool"
     ]
    ]
   }
  ]
 },
 "secnetapp": {
  "t": "Securing Networks and Applications",
  "lede": "Build layered defense for the employee directory: security groups and network ACLs, private access with Session Manager and VPC endpoints, and edge protection with AWS WAF, AWS Shield, and CloudFront.",
  "ml": [
   "Layer",
   "Protects",
   "Trade-off",
   "Status"
  ],
  "goals": [
   [
    "Describe the layers between the internet and the data",
    1
   ],
   [
    "Compare security groups with network ACLs, stateful with stateless",
    2
   ],
   [
    "Reach private instances with Session Manager and AWS services with VPC endpoints",
    4
   ],
   [
    "Match each threat to AWS WAF, AWS Shield, CloudFront, or a network layer",
    8
   ]
  ],
  "steps": [
   {
    "n": "Layers",
    "h": "Defense in layers",
    "p": [
     "As the directory grows, one lock is not enough. A request passes several places, and each one can check it: the edge, the load balancer, and the instance. If one layer is misconfigured, another may still stop the problem.",
     "This lesson walks those layers from the outside in. You already know the VPC pieces from the Networking module; here we decide what protects what."
    ],
    "m": [
     "Edge to instance",
     "Web traffic",
     "More to maintain",
     "+layered"
    ],
    "chg": [
     [
      "+",
      "Mapped the checkpoints between users and the instance"
     ]
    ]
   },
   {
    "n": "Groups and ACLs",
    "h": "Security groups and network ACLs",
    "p": [
     "A security group is associated with a resource such as an EC2 instance and controls the traffic allowed to reach and leave it. It is stateful: if a request is allowed in, the response is allowed out whatever the outbound rules say. A network ACL works at the subnet level and is stateless; its numbered rules can allow or deny, and the lowest matching number wins.",
     "Because a network ACL is stateless, you must allow the return traffic yourself. In the drawing a request first meets the subnet’s network ACL and then the instance’s security group."
    ],
    "warn": "Neither one filters every kind of traffic: for example, DNS and instance metadata traffic is not filtered by security groups or network ACLs.",
    "m": [
     "Subnet · instance",
     "Traffic filter",
     "Return traffic",
     "+compared"
    ],
    "chg": [
     [
      "+",
      "Placed the network ACL at the subnet and the security group at the instance"
     ]
    ]
   },
   {
    "n": "Private access",
    "h": "Private instances and Session Manager",
    "p": [
     "Keep application instances in private subnets, so they usually have no route from the internet. Admins still need to log in sometimes. A bastion host means opening an inbound port such as SSH and managing keys. AWS Systems Manager Session Manager avoids that: IAM policies control access, you do not need inbound ports, bastion hosts, or SSH keys, and session history can be logged to S3 or CloudWatch Logs, while Session Manager API calls are recorded in CloudTrail.",
     "The trade-off is setup: the instance needs SSM Agent and a network path to Systems Manager, which for instances without public IP addresses can be VPC endpoints."
    ],
    "m": [
     "Admin to EC2",
     "Session Manager",
     "Agent and path",
     "+no open port"
    ],
    "chg": [
     [
      "+",
      "Replaced the bastion host with Session Manager"
     ]
    ]
   },
   {
    "n": "VPC endpoints",
    "h": "Reach AWS services without the internet",
    "p": [
     "An instance in a private subnet often needs S3 or another service. A gateway endpoint is the type of VPC endpoint that sends traffic to Amazon S3 or DynamoDB; it does not use AWS PrivateLink. An interface endpoint, powered by AWS PrivateLink, puts an endpoint network interface with a private IP address in your subnet, and traffic to the service is resolved with DNS and stays on the AWS network, not the public internet.",
     "An endpoint policy limits which principals can use the endpoint. The default policy allows everything, so tighten it for sensitive data."
    ],
    "m": [
     "Private EC2",
     "Gateway · PrivateLink",
     "Policy to tighten",
     "+private path"
    ],
    "chg": [
     [
      "+",
      "Added endpoints so private instances reach AWS services privately"
     ]
    ]
   },
   {
    "n": "AWS WAF",
    "h": "Filter web requests with AWS WAF",
    "p": [
     "AWS WAF is a web application firewall for HTTP(S) requests. You protect a resource such as an Amazon CloudFront distribution, an Application Load Balancer, or an Amazon API Gateway REST API with a web ACL. Rules check criteria you choose, for example the IP address a request comes from or values in the query string.",
     "When a request is blocked, the protected service can answer with HTTP 403 (Forbidden) or a custom response; allowed requests continue to the app. WAF inspects web requests, so it complements security groups instead of replacing them."
    ],
    "key": "Test new rules before relying on them: AWS publishes guidance on testing and tuning WAF protections.",
    "m": [
     "Web request",
     "HTTP(S) rules",
     "Rules to tune",
     "+403 on block"
    ],
    "chg": [
     [
      "+",
      "Attached a web ACL to the front door"
     ]
    ]
   },
   {
    "n": "Edge defense",
    "h": "Absorb floods: Shield and CloudFront",
    "p": [
     "A DDoS attack tries to flood a target with traffic so real users cannot get in. AWS Shield protects AWS resources against DDoS attacks at the network and transport layers (3 and 4) and the application layer (7). Shield Standard is provided automatically at no extra charge; Shield Advanced is a subscription for higher levels of protection.",
     "CloudFront delivers content from edge locations around the world, so requests are answered close to the user. It is a natural front door: the origin can sit behind it and you can attach AWS WAF to it."
    ],
    "m": [
     "Edge",
     "DDoS floods",
     "Advanced: optional",
     "+Standard on"
    ],
    "chg": [
     [
      "+",
      "Put CloudFront in front, protected by Shield Standard"
     ]
    ]
   },
   {
    "n": "Layer trade-offs",
    "h": "More layers: more safety, more to run",
    "p": [
     "AWS suggests considering network ACLs with rules similar to your security groups as an extra layer. The gain is a second check at the subnet edge; the cost is two rule sets to keep consistent, and return traffic rules to get right.",
     "Shield follows the same pattern. Standard is automatic and has no extra charge. Advanced is an optional subscription, so the business should decide whether the extra protection fits the risk and the budget."
    ],
    "good": "Add a layer when it answers a real risk, not just because it exists.",
    "m": [
     "Subnet + instance",
     "Defense in depth",
     "Two rule sets",
     "+decided"
    ],
    "chg": [
     [
      "+",
      "Weighed extra layers against extra upkeep"
     ]
    ]
   },
   {
    "n": "Recap",
    "h": "Match each threat to a layer",
    "p": [
     "Web attacks: AWS WAF. Floods: Shield and CloudFront. Traffic to subnets and instances: network ACLs and security groups. Admin logins: Session Manager. Private paths to AWS services: VPC endpoints.",
     "Next, you protect the data itself with encryption, keys, and secrets."
    ],
    "m": [
     "Four layers",
     "Edge to endpoint",
     "Keep it simple",
     "+protected"
    ],
    "chg": [
     [
      "+",
      "Matched each threat to the layer that answers it"
     ]
    ]
   }
  ]
 },
 "secdata": {
  "t": "Protecting Data",
  "lede": "Protect employee data at rest and in transit: AWS KMS keys, S3 encryption, Block Public Access and Object Lock, certificates from ACM, and secrets in Secrets Manager.",
  "ml": [
   "Data",
   "Control",
   "Who decides",
   "Status"
  ],
  "goals": [
   [
    "Separate data at rest, data in transit, and secrets",
    1
   ],
   [
    "Explain how AWS KMS works and compare its three key types",
    3
   ],
   [
    "Protect an S3 bucket with encryption, Block Public Access, Macie, and Object Lock",
    5
   ],
   [
    "Secure traffic with ACM certificates and keep credentials in Secrets Manager",
    7
   ]
  ],
  "steps": [
   {
    "n": "What to protect",
    "h": "Data at rest, in transit, and secrets",
    "p": [
     "The directory stores photos and HR records, sends them to browsers, and uses a database password. These are three different jobs: protect stored data (at rest), protect data moving over the network (in transit), and protect credentials (secrets).",
     "Encryption turns readable data into ciphertext that is useless without the key, so the key matters as much as the data."
    ],
    "m": [
     "Employee data",
     "Three jobs",
     "The key holder",
     "+classified"
    ],
    "chg": [
     [
      "+",
      "Split the protection work into at rest, in transit, and secrets"
     ]
    ]
   },
   {
    "n": "KMS",
    "h": "Encrypt at rest with AWS KMS",
    "p": [
     "AWS Key Management Service (AWS KMS) creates and controls the keys used to encrypt data. KMS keys are protected by validated hardware security modules and never leave KMS unencrypted. A key policy limits who may use a key, and key use can be audited in CloudTrail.",
     "AWS services that integrate with KMS, such as S3 and EBS, ask KMS to protect the data keys and store only the encrypted result. Your application code does not handle the key."
    ],
    "m": [
     "Plain data",
     "KMS encrypts",
     "Key policy",
     "+ciphertext"
    ],
    "chg": [
     [
      "+",
      "Encrypted stored data with a KMS-protected key"
     ]
    ]
   },
   {
    "n": "Key types",
    "h": "AWS owned, AWS managed, customer managed",
    "p": [
     "Three kinds of keys cover different needs. AWS owned keys belong to an AWS service: free, invisible to you, and you cannot change or audit them. AWS managed keys live in your account with names like aws/s3: no monthly fee, AWS rotates them every year, and you can view and audit them but not change them.",
     "Customer managed keys are created and controlled by you: key policy, rotation, deletion, and CloudTrail audit. They have a monthly fee plus usage fees. Choose the type that matches how much control you must prove."
    ],
    "key": "More control means more work and cost. Use a customer managed key when you must control or audit the key, and an AWS managed or owned key when convenience matters more.",
    "m": [
     "Any stored data",
     "Three key types",
     "AWS or you",
     "+chosen"
    ],
    "chg": [
     [
      "+",
      "Picked a key type by how much control the data needs"
     ]
    ]
   },
   {
    "n": "Protect S3",
    "h": "Protect an S3 bucket",
    "p": [
     "Since January 5, 2023, Amazon S3 applies server-side encryption with S3 managed keys (SSE-S3) to every new object upload at no additional cost, and you can choose SSE-KMS when you need a KMS key. Objects uploaded before that are not encrypted automatically.",
     "S3 Block Public Access overrides bucket policies and ACLs that would make data public; AWS recommends turning on all four settings unless you host public content such as a static website. Amazon Macie scans S3 buckets to discover sensitive data and flags buckets that become publicly accessible."
    ],
    "warn": "Block Public Access does not change existing policies. Removing the setting makes a bucket with a public policy public again.",
    "m": [
     "Photos bucket",
     "SSE-S3 · Block Public",
     "Bucket owner",
     "+hardened"
    ],
    "chg": [
     [
      "+",
      "Turned on encryption, Block Public Access, and Macie for the bucket"
     ]
    ]
   },
   {
    "n": "Object Lock",
    "h": "Make data tamper-proof with Object Lock",
    "p": [
     "S3 Object Lock stores objects with a write-once-read-many (WORM) model, so an object version cannot be overwritten or deleted for a retention period, or until a legal hold is removed. It works only in buckets that have S3 Versioning enabled.",
     "Governance mode blocks most users but lets people with special permission bypass it. Compliance mode cannot be overridden by any user, including the root user, until the retention date ends. Choose compliance only when rules really demand it."
    ],
    "m": [
     "HR records",
     "WORM retention",
     "You pick mode",
     "+locked"
    ],
    "chg": [
     [
      "+",
      "Locked HR records against deletion for a retention period"
     ]
    ]
   },
   {
    "n": "TLS and ACM",
    "h": "Encrypt in transit with TLS and ACM",
    "p": [
     "HTTPS relies on TLS certificates. AWS Certificate Manager (ACM) handles creating, storing, and renewing public and private SSL/TLS certificates for integrated AWS services, so nobody has to renew by hand. You can use ACM certificates with services such as Elastic Load Balancing and Amazon CloudFront.",
     "Certificates are regional: request one in each Region where a load balancer needs it. For CloudFront, the certificate must be in the US East (N. Virginia) Region. ACM does not add a charge for certificates you manage in it; you pay for the resources you run."
    ],
    "m": [
     "Browser traffic",
     "HTTPS · TLS",
     "ACM renews",
     "+encrypted"
    ],
    "chg": [
     [
      "+",
      "Served the app over HTTPS with an ACM certificate"
     ]
    ]
   },
   {
    "n": "Secrets",
    "h": "Keep credentials in Secrets Manager",
    "p": [
     "A password written in source code can be found by anyone who can inspect the app. AWS Secrets Manager stores credentials and other secrets, and the app retrieves them at runtime with a call, using its IAM role. Secrets are encrypted with KMS, and automatic rotation can replace long-term secrets with short-lived ones without redeploying the app.",
     "Systems Manager Parameter Store suits ordinary settings such as endpoint URLs. For credentials, AWS recommends Secrets Manager because it adds rotation. Secrets Manager bills per secret and per API call, so plan for that."
    ],
    "m": [
     "DB password",
     "Secrets Manager",
     "App role reads",
     "+rotated"
    ],
    "chg": [
     [
      "+",
      "Moved the database password out of the code"
     ]
    ]
   },
   {
    "n": "Recap",
    "h": "Match each data risk to a control",
    "p": [
     "Stored data: KMS keys. Buckets: default encryption, Block Public Access, Macie, and Object Lock where required. Traffic: TLS with ACM. Credentials: Secrets Manager.",
     "Next, you govern many accounts and audit what happens in them."
    ],
    "good": "Protect the key and the secret as carefully as the data: access to them is access to the data.",
    "m": [
     "All employee data",
     "Four controls",
     "Owner decides",
     "+protected"
    ],
    "chg": [
     [
      "+",
      "Matched each data risk to a protective control"
     ]
    ]
   }
  ]
 },
 "secgovern": {
  "t": "Governance and Auditing",
  "lede": "Govern many accounts and prove what happened: AWS Organizations and SCPs, CloudTrail, AWS Config, GuardDuty and Security Hub CSPM, plus Control Tower, AWS Artifact, and tagging.",
  "ml": [
   "Question",
   "Service",
   "Scope",
   "Status"
  ],
  "goals": [
   [
    "Ask the three governance questions: who did it, what changed, any threats",
    1
   ],
   [
    "Organize accounts with AWS Organizations and cap them with SCPs",
    3
   ],
   [
    "Use CloudTrail, AWS Config, GuardDuty, and Security Hub CSPM for visibility",
    6
   ],
   [
    "Choose Control Tower, AWS Artifact, or Audit Manager for compliance work",
    7
   ]
  ],
  "steps": [
   {
    "n": "Three questions",
    "h": "Who did it, what changed, are we attacked?",
    "p": [
     "The directory now runs in several AWS accounts. When something goes wrong, three questions come up: who did what, what changed in the configuration, and is anyone attacking us?",
     "Each question has its own AWS service. Governance also means setting limits before things go wrong, so we start with how accounts are organized."
    ],
    "m": [
     "Who · what · threat",
     "Three services",
     "Many accounts",
     "+questions"
    ],
    "chg": [
     [
      "+",
      "Framed governance as three questions, each with its own service"
     ]
    ]
   },
   {
    "n": "Organizations",
    "h": "Organize accounts with AWS Organizations",
    "p": [
     "AWS Organizations lets you create and group accounts into organizational units (OUs), apply policies, and receive one consolidated bill. Accounts are natural boundaries for permissions, security, cost, and workloads, so using several is a recommended practice as you scale, for example a Dev OU and a Prod OU.",
     "Tags are labels (a key and an optional value) that you add to resources to track purpose, team, environment, and cost; tag policies in Organizations help classify resources consistently. Agree the tag names once and apply them everywhere."
    ],
    "m": [
     "Accounts",
     "Organizations",
     "Whole organization",
     "+grouped"
    ],
    "chg": [
     [
      "+",
      "Grouped accounts into OUs and planned a tagging scheme"
     ]
    ]
   },
   {
    "n": "SCPs",
    "h": "Set the ceiling with service control policies",
    "p": [
     "A service control policy (SCP) attached to the organization, an OU, or an account sets the maximum permissions for IAM users and roles in member accounts, including each member account’s root user. An SCP never grants permissions: identity-based or resource-based policies still do that.",
     "SCPs do not affect the management account and do not restrict service-linked roles. Test an SCP on one OU before attaching it near the root, and do not remove FullAWSAccess unless you replace it with a policy that allows actions."
    ],
    "warn": "An SCP that is too tight can lock people out of key services. Test it on a small OU first.",
    "m": [
     "Permissions",
     "SCP",
     "Member accounts",
     "+guardrail"
    ],
    "chg": [
     [
      "+",
      "Attached an SCP to the Prod OU as a permissions ceiling"
     ]
    ]
   },
   {
    "n": "CloudTrail",
    "h": "Record who did what with CloudTrail",
    "p": [
     "AWS CloudTrail records actions taken by a user, role, or AWS service in the console, CLI, SDKs, and APIs. Event history shows the past 90 days of management events in a Region at no charge. A trail delivers events to an S3 bucket (optionally CloudWatch Logs and EventBridge) so you can keep them longer.",
     "In an organization you can log activity across accounts, and member accounts cannot turn off or modify that log. CloudTrail answers who, what, and when; it does not show how a resource is configured over time."
    ],
    "m": [
     "Who did what",
     "CloudTrail",
     "All accounts",
     "+logged"
    ],
    "chg": [
     [
      "+",
      "Turned on an organization-wide trail to S3"
     ]
    ]
   },
   {
    "n": "AWS Config",
    "h": "Track what changed with AWS Config",
    "p": [
     "AWS Config records the configuration of supported resources and how it changed over time, such as the rules of a security group. Config rules evaluate that configuration; a resource that breaks a rule is flagged noncompliant and Config sends a notification.",
     "Conformance packs bundle rules, and an aggregator gives a view across accounts and Regions. Config records the state; CloudTrail records the API call that changed it. Together they answer what changed and who changed it."
    ],
    "m": [
     "What changed",
     "AWS Config",
     "Per resource",
     "+evaluated"
    ],
    "chg": [
     [
      "+",
      "Recorded configurations and flagged noncompliant resources"
     ]
    ]
   },
   {
    "n": "Threat detection",
    "h": "Detect threats and collect findings",
    "p": [
     "Amazon GuardDuty analyzes AWS data sources such as CloudTrail management events, VPC flow logs, and DNS logs, using threat intelligence and machine learning, and produces findings about suspicious activity such as compromised credentials. Amazon Macie adds findings about sensitive data in S3.",
     "AWS Security Hub CSPM collects findings from services such as GuardDuty and Macie, runs security checks against standards, and shows one prioritized view; EventBridge can trigger automatic responses. It needs AWS Config recording to produce most control findings."
    ],
    "m": [
     "Any threats?",
     "GuardDuty · CSPM",
     "Per Region",
     "+one view"
    ],
    "chg": [
     [
      "+",
      "Collected GuardDuty and Macie findings into Security Hub CSPM"
     ]
    ]
   },
   {
    "n": "Compliance tools",
    "h": "Control Tower, Artifact, and Audit Manager",
    "p": [
     "AWS Control Tower sets up and governs a multi-account environment: a landing zone, controls (guardrails), and an Account Factory that creates accounts from approved templates. It builds on Organizations, Service Catalog, and IAM Identity Center.",
     "AWS Artifact gives free, on-demand downloads of AWS’s own compliance reports and certifications for your auditors. AWS Audit Manager collects evidence about your own usage, but AWS states it is no longer open to new customers, so treat it as a legacy option and check its current status."
    ],
    "key": "AWS Artifact shows how AWS meets its part of shared responsibility; your own evidence about your part still has to come from you.",
    "m": [
     "Compliance",
     "Control Tower",
     "Landing zone",
     "+audit-ready"
    ],
    "chg": [
     [
      "+",
      "Chose tools for account setup, AWS reports, and audit evidence"
     ]
    ]
   },
   {
    "n": "Recap",
    "h": "Match each question to a service",
    "p": [
     "Who did what: CloudTrail. What changed: AWS Config. Any threats: GuardDuty, collected in Security Hub CSPM. Limits across accounts: Organizations and SCPs.",
     "Next, you design for resilience: loosely coupled systems that survive failures."
    ],
    "good": "Turn these on early: AWS Config can only show history from when it was recording, and Event history keeps just 90 days.",
    "m": [
     "Four jobs",
     "Four services",
     "All accounts",
     "+governed"
    ],
    "chg": [
     [
      "+",
      "Matched each governance question to the service that answers it"
     ]
    ]
   }
  ]
 },
 "resdecouple": {
  "t": "Loosely Coupled Designs",
  "lede": "Stop one slow or failed part from taking down the rest: queues with SQS, fan-out with SNS, event routing with EventBridge, and Step Functions for multi-step flows.",
  "ml": [
   "Question",
   "Service",
   "Coupling",
   "Status"
  ],
  "goals": [
   [
    "Explain tight and loose coupling and why loose coupling isolates failure",
    2
   ],
   [
    "Buffer a spike with an SQS queue, a visibility timeout, and a dead-letter queue",
    4
   ],
   [
    "Fan out one message with SNS and route events by rule with EventBridge",
    6
   ],
   [
    "Weigh the costs: duplicates, ordering, stale work, and extra moving parts",
    7
   ]
  ],
  "steps": [
   {
    "n": "Tight coupling",
    "h": "When each part waits for the next",
    "p": [
     "In the employee directory, uploading a profile photo makes the web app call a photo resizer, which then calls an email sender. The web app waits for the whole chain before it answers the user. This is tight coupling: every part needs the next one to be up, fast, and ready right now.",
     "AWS’s reliability guidance (best practice REL04-BP02) lists such designs as anti-patterns: direct calls between tiers with no failover and no asynchronous step, and shared data between components. In a tightly coupled system, a change to one component can force changes in the others."
    ],
    "m": [
     "Upload a photo",
     "Web app → resizer → email",
     "Tight",
     "~fragile chain"
    ],
    "chg": [
     [
      "+",
      "Showed the upload path as a chain of direct calls that each wait for the next"
     ]
    ]
   },
   {
    "n": "Spike & failure",
    "h": "A slow part slows everyone",
    "p": [
     "On Monday morning hundreds of staff upload photos at once. The resizer cannot keep up, so the web app waits, requests pile up, and users see time-outs. If the resizer is down, uploads fail even though the web app itself is healthy.",
     "Two problems arrive together: a spike that the slowest part cannot absorb, and a failure that travels back along the chain. Loose coupling breaks the chain so each part can slow down, fail, or change on its own."
    ],
    "m": [
     "Monday burst",
     "Resizer overloaded",
     "Tight",
     "~time-outs"
    ],
    "chg": [
     [
      "+",
      "Showed a traffic spike overloading the resizer and blocking the web app"
     ]
    ]
   },
   {
    "n": "SQS queue",
    "h": "Put a queue in the middle",
    "p": [
     "Amazon SQS is a hosted message queue for decoupling distributed software. The web app sends a message (“resize this photo”) to the queue and answers the user at once. Workers take messages from the queue and process them at their own pace. SQS stores each message redundantly across multiple Availability Zones.",
     "The queue buffers the spike: SQS can process buffered requests independently, scaling to absorb a burst without you provisioning anything for it. If the workers are slow or briefly down, messages wait in the queue instead of failing the upload. Workers poll (ask) the queue, so nobody has to push work onto a busy server."
    ],
    "key": "A queue turns “do it now or fail” into “do it soon”.",
    "m": [
     "Upload a photo",
     "SQS queue",
     "Loose",
     "+buffered"
    ],
    "chg": [
     [
      "+",
      "Placed an SQS queue between the web app and the workers"
     ]
    ]
   },
   {
    "n": "Retries and DLQ",
    "h": "Visibility timeout and dead-letter queue",
    "p": [
     "When a worker receives a message, SQS does not delete it. The message stays in the queue but is hidden for the visibility timeout. If the worker finishes, it deletes the message. If the worker crashes and the message is not deleted before the timeout ends, it becomes visible again and another worker can try. Choose a timeout longer than a normal job, but not so long that retries are delayed. SQS does not promise that a message is never delivered twice (standard queues especially), even inside the timeout.",
     "Some messages can never succeed, for example a corrupt photo. A dead-letter queue (DLQ) is a second queue for them: after a message has been received maxReceiveCount times without success, SQS moves it to the DLQ so it stops blocking the work and you can inspect it. The DLQ must be in the same account and Region as the source queue."
    ],
    "warn": "If you need exact order, do not attach a dead-letter queue to a FIFO queue: moving a message out breaks the order.",
    "m": [
     "Worker crashes",
     "Visibility timeout",
     "Retry",
     "+DLQ"
    ],
    "chg": [
     [
      "+",
      "Added retries through the visibility timeout and a dead-letter queue for failures"
     ]
    ]
   },
   {
    "n": "SNS fan-out",
    "h": "One message, many receivers",
    "p": [
     "Amazon SNS is a publish/subscribe service: the web app publishes one message to a topic and SNS pushes a copy to every subscriber. Subscribers can be SQS queues, Lambda functions, HTTP(S) endpoints, and Firehose delivery streams, as well as email, SMS, and mobile push. Sending one message to many receivers is called fan-out.",
     "SNS is push-based and retries failed deliveries according to a delivery policy, but it is not a buffer that workers pull from, so a common design subscribes one SQS queue per consumer: each queue gives its consumer its own backlog and its own pace. The resize queue and the HR audit queue each keep their own copy until their workers are ready. An SQS queue is typically read by one group of consumers; an SNS topic has many subscribers; together they give durable fan-out."
    ],
    "m": [
     "New photo",
     "SNS → SQS",
     "Loose",
     "+fan-out"
    ],
    "chg": [
     [
      "+",
      "Published once to an SNS topic with two queues and an email as subscribers"
     ]
    ]
   },
   {
    "n": "EventBridge",
    "h": "Route events by rule with EventBridge",
    "p": [
     "Event-driven architecture is a style of building loosely coupled systems that work together by emitting and responding to events. Amazon EventBridge is a serverless event router: sources send events to an event bus, rules say which events (matched by an event pattern) go to which targets, and one rule can send to several targets in parallel. The source does not know who is listening.",
     "Use SNS to broadcast the same message to everyone. Use EventBridge when you want to choose targets by what is inside the event. EventBridge also offers Pipes for point-to-point links and Scheduler for cron-style or one-time schedules; AWS now recommends Scheduler and calls scheduled rules a legacy feature. EventBridge now offers two event buses. This lesson teaches the classic rules-and-targets model; the newer Custom Event Bus routes events to subscribers instead of rules and adds retention and ordered delivery, and AWS recommends it for new applications. Check the current guide before building."
    ],
    "m": [
     "An event",
     "EventBridge",
     "Loose",
     "+routed by rule"
    ],
    "chg": [
     [
      "+",
      "Routed events to two different targets with EventBridge rules"
     ]
    ]
   },
   {
    "n": "Trade-offs",
    "h": "What loose coupling costs",
    "p": [
     "A standard SQS queue delivers each message at least once and makes a best effort to keep order, so a message can arrive twice or out of order. Make consumers idempotent: handling the same message twice must give the same result (“set the photo size”, not “add 1 to the counter”). A FIFO queue keeps order and gives exactly-once processing, but has a limited number of transactions per second. The two queue types are alternatives: you choose one.",
     "Queues are not always right. For hard real-time requests, work older than some threshold is stale and should be dropped instead of processed. Every queue, topic, and bus is also one more thing to monitor, secure, and pay for, and a message is “done” later than it was “sent”. Decoupling is a trade, not a free upgrade."
    ],
    "warn": "Two services that share one database are still tightly coupled, even with a queue between them.",
    "m": [
     "Duplicates · order",
     "Standard or FIFO",
     "Pick one",
     "~more parts"
    ],
    "chg": [
     [
      "+",
      "Compared standard and FIFO queues and added idempotent workers"
     ]
    ]
   },
   {
    "n": "Pick the tool",
    "h": "Match the tool to the job",
    "p": [
     "Buffer work for one group of workers: SQS. Broadcast one message to many receivers: SNS. Route events by their content from many sources to many targets: EventBridge. Run several steps in order, with branches, retries, and error handling: AWS Step Functions, a serverless workflow service. AWS also lists streaming with Amazon Kinesis as another way to keep interactions asynchronous.",
     "For the directory: the web app publishes once, SNS fans out to a resize queue and an audit queue, workers handle each at their own pace, failures land in a dead-letter queue, and the upload page stays fast."
    ],
    "m": [
     "Pick by job",
     "Four tools",
     "Loose",
     "+toolkit"
    ],
    "chg": [
     [
      "+",
      "Mapped each coupling problem to the service that solves it"
     ]
    ]
   }
  ]
 },
 "reshighavail": {
  "t": "High Availability and Fault Tolerance",
  "lede": "Remove single points of failure: Multi-AZ web and data tiers, health checks that replace broken parts, Route 53 failover between Regions, and how much each level costs.",
  "ml": [
   "Question",
   "Service",
   "Scope",
   "Status"
  ],
  "goals": [
   [
    "Find single points of failure and explain why redundancy raises availability",
    2
   ],
   [
    "Build a Multi-AZ web tier with an ALB and Auto Scaling that replaces unhealthy instances",
    4
   ],
   [
    "Protect the data tier with RDS Multi-AZ and durable S3 storage",
    5
   ],
   [
    "Choose between Single AZ, Multi-AZ, and Multi-Region by weighing recovery against cost",
    7
   ]
  ],
  "steps": [
   {
    "n": "Single point",
    "h": "One server, one failure",
    "p": [
     "The directory runs on one EC2 instance and one RDS database, all in one Availability Zone (AZ). If that instance, that database, or that AZ has a problem, every user is affected. A part whose failure stops the whole service is a single point of failure.",
     "AWS’s reliability guidance says to run production workloads in at least two AZs in a Region. Each AZ is one or more discrete data centers with its own power, networking, and connectivity, and AZs are physically separated so that one problem does not usually hit them all."
    ],
    "m": [
     "One server",
     "EC2 + RDS",
     "One AZ",
     "~fragile"
    ],
    "chg": [
     [
      "+",
      "Found the single points of failure in a one-AZ design"
     ]
    ]
   },
   {
    "n": "Availability",
    "h": "Chains lower it, copies raise it",
    "p": [
     "Availability is the percentage of time a workload is available for use, often written in “nines”. When a request needs several parts in a row, their availability multiplies: three parts at 99.99% each give about 99.97% together, so every extra hard dependency lowers the total. For scale, AWS’s own table shows 99.99% allows roughly 52 minutes of downtime a year.",
     "Redundancy goes the other way. If two independent copies each reach 99.9% and either one can serve, the pair fails only when both fail at once, which gives about 99.9999%. The key word is independent: two copies that share a failure, such as the same AZ, do not add up like this. These numbers are an example of the arithmetic, not a promise from any AWS service."
    ],
    "warn": "Higher availability usually costs more. Pick the level the business needs, not the biggest number.",
    "m": [
     "99.99% × 3",
     "Chain vs copies",
     "Independent",
     "+copies win"
    ],
    "chg": [
     [
      "+",
      "Compared a chain of dependencies with independent redundant copies"
     ]
    ]
   },
   {
    "n": "Multi-AZ web",
    "h": "Spread the web tier over two AZs",
    "p": [
     "An Application Load Balancer (ALB) accepts traffic and sends it to targets in more than one AZ; for an ALB you must enable at least two AZs. An EC2 Auto Scaling group lists several AZs and spreads its instances across them, and if one AZ becomes unavailable it can launch instances in another.",
     "Now one instance, or a whole AZ, can fail while the other AZ keeps serving. Keep enough capacity in each AZ so that the remaining one can carry the load, which is part of the cost of this design."
    ],
    "m": [
     "Web tier",
     "ALB + Auto Scaling",
     "Two AZs",
     "+redundant"
    ],
    "chg": [
     [
      "+",
      "Placed an ALB and an Auto Scaling group across two AZs"
     ]
    ]
   },
   {
    "n": "Health checks",
    "h": "Detect, stop sending, replace",
    "p": [
     "The load balancer monitors its registered targets and sends traffic only to healthy ones. When a check fails, the instance stops receiving requests. Auto Scaling always uses the EC2 status checks, and it also acts on load balancer health when you turn on Elastic Load Balancing health checks for the group; when it decides an instance is unhealthy, it replaces it to keep the desired capacity.",
     "The result is self-healing: a failed instance stops receiving traffic and is then replaced without a person logging in. Health checks only help if they test something meaningful, so make sure the check reflects whether the app can really serve users."
    ],
    "m": [
     "One instance fails",
     "ALB + Auto Scaling",
     "Per instance",
     "+self-healing"
    ],
    "chg": [
     [
      "+",
      "Added health checks, bypass, and automatic replacement of a failed instance"
     ]
    ]
   },
   {
    "n": "Data tier",
    "h": "RDS Multi-AZ and durable storage",
    "p": [
     "An RDS Multi-AZ DB instance deployment keeps a synchronous standby copy in a second AZ and fails over to it automatically. The standby only waits for a failure: you cannot read from it. For read scaling, use read replicas or a Multi-AZ DB cluster, which has two readable standbys. Synchronous copying can add a little write latency.",
     "Amazon S3 is built for durability: S3 Standard stores objects redundantly across a minimum of three AZs, and AWS states 99.999999999% as the durability design goal. Durability is not the same as availability. S3 One Zone-IA keeps data in one AZ only, so it does not survive losing that AZ. With self-managed storage such as EBS volumes or instance store, copying data across AZs is your job."
    ],
    "good": "Multi-AZ is for availability, read replicas are for read scaling. Do not mix the two up.",
    "m": [
     "Database + files",
     "RDS Multi-AZ · S3",
     "Across AZs",
     "+standby"
    ],
    "chg": [
     [
      "+",
      "Added an RDS standby in a second AZ and durable S3 object storage"
     ]
    ]
   },
   {
    "n": "DNS failover",
    "h": "When a whole Region must be covered",
    "p": [
     "Multi-AZ does not protect against the loss of a whole Region. Amazon Route 53 can watch the health of your endpoints and stop answering with unhealthy records. A failover routing policy is active-passive: all traffic goes to the primary until its health check fails, then to the secondary. Other routing policies combined with health checks give active-active.",
     "DNS-based failover is not instant: clients and resolvers cache answers, so keep the TTL of failover records short. The data must be there too, for example a DynamoDB global table, whose replicas in several Regions can all serve reads and writes. The next lesson covers backup and disaster recovery strategies in depth."
    ],
    "m": [
     "Region down",
     "Route 53 failover",
     "Two Regions",
     "+cross-Region"
    ],
    "chg": [
     [
      "+",
      "Added Route 53 health checks and failover to a second Region with replicated data"
     ]
    ]
   },
   {
    "n": "Choose the level",
    "h": "How much resilience do you buy?",
    "p": [
     "Three levels, each costing more: Single AZ (cheapest, nothing spare), Multi-AZ (survives the loss of one AZ), and Multi-Region (survives the loss of a Region, with the most cost and complexity). AWS’s guidance warns against building multi-Region when a Multi-AZ design already meets the business need.",
     "You will hear the terms high availability and fault tolerance. In this course we use them as our own teaching shorthand, not as an AWS definition: high availability means the service keeps running with at most a short interruption when a part fails, while fault tolerance means users do not notice the failure at all. The closer you get to “not noticeable”, the more spare capacity and cost you carry."
    ],
    "m": [
     "Cost vs recovery",
     "Three levels",
     "Pick one",
     "~more cost"
    ],
    "chg": [
     [
      "+",
      "Compared Single AZ, Multi-AZ, and Multi-Region designs by cost and recovery"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "No single point of failure",
    "p": [
     "A resilient design has a spare for every layer: the web tier across AZs with health checks, the data tier with a standby or replicas, storage that is built for durability, and DNS failover when the whole Region must be covered.",
     "Start by listing single points of failure, decide how much downtime the business accepts, and add redundancy up to that level and no further."
    ],
    "m": [
     "Four layers",
     "ALB · RDS · Route 53 · S3",
     "AZ and Region",
     "+resilient"
    ],
    "chg": [
     [
      "+",
      "Summarized the layers that remove single points of failure"
     ]
    ]
   }
  ]
 },
 "resdr": {
  "t": "Backup and Disaster Recovery",
  "lede": "Decide how much downtime and data loss you can accept (RTO and RPO), then pick one of four recovery strategies, from backup and restore to multi-site active/active, and weigh speed against cost.",
  "ml": [
   "Question",
   "Strategy",
   "Scope",
   "Status"
  ],
  "goals": [
   [
    "Define RTO and RPO and tell them apart",
    2
   ],
   [
    "Protect data with AWS Backup, cross-Region copies, and point-in-time backups",
    3
   ],
   [
    "Describe pilot light, warm standby, and multi-site active/active, and where AWS Elastic Disaster Recovery fits",
    4
   ],
   [
    "Choose a strategy by weighing recovery speed against cost",
    8
   ]
  ],
  "steps": [
   {
    "n": "Disaster",
    "h": "When a whole Region is lost",
    "p": [
     "So far the directory has survived the loss of an instance or an Availability Zone. A disaster is bigger: a whole Region becomes unavailable, or data is damaged or deleted by a mistake or an attack. Here everything sits in Region A, so there is nothing left to recover from.",
     "Disaster recovery (DR) is the plan for getting back to work after an event like that. AWS’s DR guidance says the right plan depends on the disaster you prepare for: a well-architected, highly available workload may need only backups to survive the loss of one data center, while a Region-level event or a regulation points to a copy in another Region."
    ],
    "m": [
     "Region lost",
     "None yet",
     "Region A",
     "~no recovery"
    ],
    "chg": [
     [
      "+",
      "Showed what a Region-level or data disaster does to a one-Region design"
     ]
    ]
   },
   {
    "n": "RTO and RPO",
    "h": "How long down, how much lost",
    "p": [
     "Two targets drive the plan. The Recovery Time Objective (RTO) is the maximum acceptable delay between the interruption of service and its restoration: how long you can be down. The Recovery Point Objective (RPO) is the maximum acceptable time since the last data recovery point: how much recent data you can lose, measured in time. If the last backup ran at night and the disaster hits mid-morning, everything written since then is gone.",
     "Set both from the business impact, not from wishes. AWS warns against unrealistic goals such as zero time to recover or zero data loss, and against objectives tighter than the business needs, because they cost more. How often you copy data decides your RPO; how much you have prepared in advance decides your RTO."
    ],
    "warn": "RTO is time down. RPO is data lost. Do not swap them.",
    "m": [
     "How long? How much?",
     "RTO · RPO",
     "Per workload",
     "+targets"
    ],
    "chg": [
     [
      "+",
      "Defined RTO and RPO on a timeline from the last backup to the restored service"
     ]
    ]
   },
   {
    "n": "Backup & restore",
    "h": "Back up, copy away, rebuild",
    "p": [
     "The simplest strategy is backup and restore: keep copies of your data, and of the templates and images that rebuild your servers, in a safe place, and rebuild in a recovery Region when you need to. It is the cheapest and slowest strategy, because after a disaster you must redeploy the infrastructure (ideally from infrastructure as code) and restore the data before the app works again.",
     "AWS Backup is a managed service that centralizes and automates backups across AWS services. A backup plan is a policy for what to back up and when; backups are stored in a backup vault; and copies can go to other Regions automatically or on demand, and to other accounts through AWS Organizations. AWS Backup Vault Lock, in compliance mode, makes backups write-once, read-many: after a grace period nobody, including the root user, can delete them early."
    ],
    "warn": "Replication is not a backup. A copy that updates all the time also copies a mistaken delete or corrupted data. Point-in-time backups and S3 versioning let you go back.",
    "m": [
     "Data protected",
     "AWS Backup",
     "Cross-Region",
     "+copies"
    ],
    "chg": [
     [
      "+",
      "Added AWS Backup with a backup vault and a copy in a second Region"
     ]
    ]
   },
   {
    "n": "Pilot light",
    "h": "Data always on, servers off",
    "p": [
     "In a pilot light strategy you replicate your data to the recovery Region and provision a copy of the core infrastructure, but the application servers stay switched off. Like the small flame in a boiler, the data stores are always on and the rest can be started when needed. Cost stays lower than running a full copy because the servers are off.",
     "The catch: a pilot light cannot process requests until you take extra action, such as starting the servers and then sending traffic to them. Recovery is simpler than starting from backups. Database choices include DynamoDB global tables, Aurora Global Database, or a cross-Region RDS read replica, which has to be promoted when you recover."
    ],
    "m": [
     "Data copy on",
     "Pilot light",
     "Region B",
     "+data replicated"
    ],
    "chg": [
     [
      "+",
      "Added a Region B with always-on data and switched-off application servers"
     ]
    ]
   },
   {
    "n": "Elastic DR",
    "h": "AWS Elastic Disaster Recovery",
    "p": [
     "AWS Elastic Disaster Recovery (AWS DRS) protects servers: it continuously replicates their disks at block level into a low-cost staging area in your AWS account, using affordable storage and minimal compute. The source can be a server on-premises, in another cloud, or an application hosted on EC2.",
     "When you need it, you launch recovery instances on demand, from the most recent server state or from an earlier point in time, and you can fail back afterwards. AWS’s DR guidance describes the service as following the pilot light strategy, and as meant for applications and databases on EC2, not RDS, which has its own backup and replication options."
    ],
    "m": [
     "Server DR",
     "AWS DRS",
     "Staging area",
     "+continuous"
    ],
    "chg": [
     [
      "+",
      "Added AWS DRS replicating a source server to a staging area and launching a recovery server on demand"
     ]
    ]
   },
   {
    "n": "Warm standby",
    "h": "A small copy that already runs",
    "p": [
     "Warm standby keeps a scaled-down but fully functional copy of the production environment in another Region, running all the time and fed with replicated data. Because it is already running, it can handle traffic at reduced capacity straight away, which is the difference from a pilot light.",
     "When disaster strikes you send traffic to it and scale it up to full size. It costs more than a pilot light because the small copy runs all the time, and recovery is faster because you only scale up instead of starting from nothing."
    ],
    "m": [
     "Small copy runs",
     "Warm standby",
     "Region B",
     "+serves traffic"
    ],
    "chg": [
     [
      "+",
      "Added a scaled-down running copy in Region B that can take traffic at once"
     ]
    ]
   },
   {
    "n": "Active/active",
    "h": "Every Region serves traffic",
    "p": [
     "Multi-site active/active runs the workload in more than one Region at the same time, and all of them serve traffic. AWS’s guidance says there is no such thing as failover in this scenario: if one Region fails, the others keep serving. It is the most complex and costly approach, and it can reduce recovery time to near zero.",
     "The data must be written to several Regions, for example a DynamoDB global table where every replica serves reads and writes. Even here, deleted or corrupted data is copied everywhere, so you still need point-in-time backups, and for that kind of disaster the recovery point is not zero."
    ],
    "good": "Names differ: the AWS DR whitepaper says multi-site active/active and the SAA-C03 exam guide says active-active failover. It is the same strategy.",
    "m": [
     "Both serve",
     "Multi-site",
     "Two Regions",
     "+near-zero RTO"
    ],
    "chg": [
     [
      "+",
      "Added two Regions that both serve users, sharing a global table"
     ]
    ]
   },
   {
    "n": "Choose",
    "h": "Match the strategy to the targets",
    "p": [
     "The four strategies form a ladder: backup and restore, pilot light, warm standby, multi-site active/active. Each step up shortens recovery and raises cost and complexity. AWS’s guidance says that if a recovery option costs more than the failure it protects against, you should not put it in place, unless regulation or another driver requires it.",
     "Whichever you pick, automate the recovery steps and test the plan regularly. Use only data plane operations for the failover itself, because data planes are designed for higher availability than control planes, and be careful with fully automatic failover from health checks. A recovery plan that was never tested is only a guess."
    ],
    "m": [
     "Speed vs cost",
     "Four levels",
     "Pick one",
     "~more cost"
    ],
    "chg": [
     [
      "+",
      "Compared the four strategies by recovery speed and cost"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Set targets, then pick a level",
    "p": [
     "Start from RTO and RPO. Protect data with AWS Backup and copies in another Region. When backups alone recover too slowly, move up to pilot light, warm standby, or active/active, and use AWS Elastic Disaster Recovery for servers.",
     "Keep point-in-time backups even when you replicate, choose the cheapest level that meets the targets, and test your recovery."
    ],
    "m": [
     "Four parts",
     "RTO · Backup · DR",
     "Region level",
     "+prepared"
    ],
    "chg": [
     [
      "+",
      "Summarized targets, backups, recovery strategies, and server recovery"
     ]
    ]
   }
  ]
 },
 "resserverless": {
  "t": "Serverless and Event-Driven Solutions",
  "lede": "Build the directory without servers to manage: API Gateway, Lambda, and DynamoDB; react to S3 uploads and SQS messages; coordinate steps with Step Functions; and know the limits that remain.",
  "ml": [
   "Question",
   "Service",
   "Trigger",
   "Status"
  ],
  "goals": [
   [
    "Describe a serverless API made of API Gateway, Lambda, and DynamoDB",
    1
   ],
   [
    "Explain how Lambda scales and why it keeps running when one AZ fails",
    2
   ],
   [
    "Start Lambda from S3 events and SQS messages, and use Step Functions for multi-step flows",
    3
   ],
   [
    "Choose between Lambda and Fargate and name the trade-offs of serverless",
    7
   ]
  ],
  "steps": [
   {
    "n": "No servers",
    "h": "API Gateway, Lambda, DynamoDB",
    "p": [
     "Serverless means you do not provision or manage servers: AWS handles capacity, scaling, and patching, and Lambda is billed by use. Servers still exist, they are just not yours to look after. The directory API can be built from three managed pieces: Amazon API Gateway receives the HTTP requests, AWS Lambda runs your code for each request, and Amazon DynamoDB stores the records.",
     "API Gateway does not run your code. It is the front door that creates, publishes, secures, and monitors REST, HTTP, and WebSocket APIs and hands each request to a backend such as Lambda. Together with Lambda, it forms the app-facing part of the serverless setup on AWS."
    ],
    "m": [
     "Who runs servers?",
     "API · Lambda · DB",
     "Request",
     "+managed"
    ],
    "chg": [
     [
      "+",
      "Built a serverless API from API Gateway, Lambda, and DynamoDB"
     ]
    ]
   },
   {
    "n": "Scaling",
    "h": "One copy per request, across AZs",
    "p": [
     "Lambda scales by creating an execution environment for each request that is running at the same time. When many requests arrive together, many copies of your function run in parallel; the number you need is about requests per second multiplied by how long each request takes. Lambda runs your function in multiple Availability Zones, and DynamoDB replicates data across three AZs by default, so one failed AZ is not a single point of failure.",
     "Scaling is not unlimited. There is a concurrency limit per account in each Region, which can be raised, and a function that runs out of concurrency is throttled, which means Lambda starts rejecting its requests. Reserved concurrency can cap a function or guarantee it room."
    ],
    "warn": "If you attach a Lambda function to a VPC, give it subnets in more than one AZ.",
    "m": [
     "Many requests",
     "Lambda · DynamoDB",
     "Parallel copies",
     "+auto scale"
    ],
    "chg": [
     [
      "+",
      "Showed parallel Lambda copies behind API Gateway and a DynamoDB table across three AZs"
     ]
    ]
   },
   {
    "n": "S3 events",
    "h": "An upload triggers code",
    "p": [
     "Event-driven means that something happening starts the work. Amazon S3 can send an event notification when an object is created, to Lambda, SQS, SNS, or EventBridge. When an employee uploads a photo, S3 can start a Lambda function that makes a thumbnail and writes a record to DynamoDB.",
     "Notifications are designed to be delivered at least once, so your code must cope with a repeat. Also, if the function writes its output into the same bucket that triggers it, it can start an endless loop. Write results to a different bucket, or use a prefix filter."
    ],
    "warn": "Never write a function’s output into the bucket that triggers it.",
    "m": [
     "What starts it?",
     "S3 → Lambda",
     "Object created",
     "+event-driven"
    ],
    "chg": [
     [
      "+",
      "Added an S3 upload event that starts Lambda and writes to a second bucket and a table"
     ]
    ]
   },
   {
    "n": "Queue + Lambda",
    "h": "Buffer work with SQS",
    "p": [
     "The decoupling lesson put a queue between the web app and its workers. Lambda fits that spot: an event source mapping polls the SQS queue and invokes your function with batches of messages. A batch that fails goes back to the queue after the visibility timeout, and messages that keep failing can move to a dead-letter queue.",
     "Processing is at least once, so duplicates can happen: make the function idempotent, meaning safe to run twice on the same message. Use partial batch responses so that one bad message does not make you repeat the whole batch."
    ],
    "m": [
     "Spike of work",
     "SQS → Lambda",
     "Batches",
     "+buffered"
    ],
    "chg": [
     [
      "+",
      "Added an SQS queue between the web app and Lambda, with a dead-letter queue"
     ]
    ]
   },
   {
    "n": "Step Functions",
    "h": "Orchestrate a multi-step flow",
    "p": [
     "A Lambda function should do one small job. When a job has several steps in order, with decisions and retries, use AWS Step Functions: a serverless workflow service where you describe a state machine and it runs each state. It has built-in Retry and Catch for errors, Choice, Parallel, and Map states, and it connects to many AWS services.",
     "There are two kinds of workflow. Standard workflows run each execution exactly once and can run for a long time; Express workflows are for high event rates, run at least once, and are short. Choose Standard when every run matters, and Express for high-volume short flows."
    ],
    "m": [
     "Many steps",
     "Step Functions",
     "State machine",
     "+orchestrated"
    ],
    "chg": [
     [
      "+",
      "Added a Step Functions state machine that runs validate, resize, and notify steps in order"
     ]
    ]
   },
   {
    "n": "Lambda/Fargate",
    "h": "Functions or containers",
    "p": [
     "Lambda is built for short pieces of code that react to an event. For work that runs for a long time, or software already packaged as a container, AWS Fargate is the serverless way to run containers: it runs ECS or EKS containers without you managing servers or clusters of EC2 instances.",
     "Both remove server management, so the choice is about the shape of the work. Our own rule of thumb: short, event-driven, stateless work fits Lambda; long-running or container-based work fits Fargate. Lambda has a maximum run time per invocation that has changed over the years, so check the current limit instead of memorizing a number."
    ],
    "m": [
     "Which compute?",
     "Lambda · Fargate",
     "Pick one",
     "~by workload"
    ],
    "chg": [
     [
      "+",
      "Compared Lambda and Fargate as alternatives for different kinds of work"
     ]
    ]
   },
   {
    "n": "Trade-offs",
    "h": "What serverless still costs you",
    "p": [
     "No servers to manage does not mean no limits. A cold start happens when Lambda must prepare a new execution environment (download your code, start the environment, run your setup code), so that request is slower; provisioned concurrency keeps environments ready, for an extra cost. Each function also has a maximum run time, and the account concurrency limit can throttle it.",
     "Environments are temporary, so keep no state in them and put it in DynamoDB or S3. Events arrive at least once, so handlers must be safe to repeat. And our own view: you lean on service limits and service-specific features, which can make moving elsewhere harder."
    ],
    "m": [
     "What it costs",
     "Four trade-offs",
     "Per function",
     "~limits"
    ],
    "chg": [
     [
      "+",
      "Listed the trade-offs of serverless: cold starts, time limits, throttling, and stateless code"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Events in, managed services out",
    "p": [
     "Triggers such as API Gateway, S3, and SQS start Lambda. DynamoDB keeps the data, Step Functions coordinates multi-step flows, and Fargate takes the long-running or container work.",
     "Serverless gives you automatic scaling, availability across AZs, and no servers to patch, in return for limits, cold starts, and at-least-once events. It suits bursty, event-driven work."
    ],
    "m": [
     "Four parts",
     "Lambda · DynamoDB",
     "Event-driven",
     "+no servers"
    ],
    "chg": [
     [
      "+",
      "Summarized triggers, code, data, and workflow in a serverless design"
     ]
    ]
   }
  ]
 },
 "perfcompute": {
  "t": "High-Performing Compute and Scaling",
  "lede": "Match compute to the workload: pick an EC2 family or a runtime, let Auto Scaling follow demand, understand Lambda concurrency, and right-size with real measurements.",
  "ml": [
   "Focus",
   "Service",
   "Signal",
   "Effect"
  ],
  "goals": [
   [
    "Match an EC2 instance family to the bottleneck of a workload",
    2
   ],
   [
    "Choose between Lambda, containers (ECS, Fargate, EKS) and EC2 by how much control you need",
    4
   ],
   [
    "Configure target tracking scaling and explain which metrics suit it",
    5
   ],
   [
    "Explain scheduled and predictive scaling, Lambda reserved and provisioned concurrency, and right-sizing",
    8
   ]
  ],
  "steps": [
   {
    "n": "Peak slowdown",
    "h": "One server, busy at peak",
    "p": [
     "The directory now serves the whole company. Every morning many people sign in at once, and the single EC2 instance is overloaded: CPU stays high and pages are slow. The team picked one size and one count, and neither changes when the load does.",
     "In this lesson, performance means matching compute to the workload and letting the count follow demand. You met Auto Scaling and the compute options in the Essentials course; here we choose between them with more care."
    ],
    "m": [
     "Morning peak",
     "1 EC2",
     "CPU high",
     "~slow"
    ],
    "chg": [
     [
      "+",
      "Saw why a fixed server falls behind at peak"
     ]
    ]
   },
   {
    "n": "Families",
    "h": "Match the family to the bottleneck",
    "p": [
     "An EC2 instance type is a hardware profile: it sets the compute, memory and storage capabilities, and types with similar capabilities are grouped into a family. AWS lists categories such as general purpose, compute optimized, memory optimized, storage optimized, accelerated computing and high-performance computing (HPC). Choose by what your application runs out of first.",
     "The directory web tier mixes a little of everything, so general purpose is a sensible start. A job that mostly crunches numbers points to compute optimized; a large in-memory dataset points to memory optimized. New generations appear often, so learn the categories, not model numbers, and check the current instance types page when you choose."
    ],
    "warn": "A bigger instance is not automatically faster. A different family may fit the bottleneck better than a larger size of the same family.",
    "m": [
     "Bottleneck",
     "EC2 family",
     "CPU · RAM · disk",
     "+fit"
    ],
    "chg": [
     [
      "+",
      "Matched instance families to bottlenecks"
     ]
    ]
   },
   {
    "n": "T and Graviton",
    "h": "Burstable, fixed and Graviton",
    "p": [
     "Burstable performance (T) instances give a baseline level of CPU and can burst above it, governed by CPU credits. Fixed performance instances can deliver and sustain full CPU at any time. A mostly quiet workload with short peaks suits T; a steady, busy one suits fixed performance.",
     "AWS Graviton is a family of processors designed by AWS for price performance, and their instance names carry a g. AWS describes savings against comparable instances, but your result depends on your workload, so test your own application before you switch."
    ],
    "warn": "T instances run on CPU credits. They do not give full CPU forever.",
    "m": [
     "Load shape",
     "T · fixed · g",
     "CPU credits",
     "~test"
    ],
    "chg": [
     [
      "+",
      "Compared burstable, fixed performance and Graviton instances"
     ]
    ]
   },
   {
    "n": "Runtime choice",
    "h": "Lambda, containers or EC2",
    "p": [
     "AWS Lambda runs your code in response to events, with no servers to manage. Amazon ECS with AWS Fargate runs containers without you choosing server types or managing clusters; the servers still exist, AWS manages them. Amazon EKS is managed Kubernetes for teams that need Kubernetes. EC2 gives you the whole instance.",
     "Pick the option that leaves you the least to manage while still fitting the job: short event-driven work to Lambda, long-running containers to Fargate, Kubernetes needs to EKS, special hardware or full control to EC2. The trade-off is control against effort: more control also means more to patch, size and scale."
    ],
    "m": [
     "Workload",
     "4 options",
     "Control",
     "+less ops"
    ],
    "chg": [
     [
      "+",
      "Chose a compute runtime by control versus effort"
     ]
    ]
   },
   {
    "n": "Target tracking",
    "h": "Scale toward a target, like a thermostat",
    "p": [
     "An EC2 Auto Scaling group scales with policies, and AWS recommends target tracking. You choose a metric and a target value, and the group adds or removes instances to keep the metric near the target, much as a thermostat holds a room at one temperature. Example: keep average CPU near 50%; above it the group scales out, below it the group scales in.",
     "Choose a metric that moves opposite to capacity, such as average CPU utilization or ALB request count per target. The load balancer’s total request count or latency do not work for target tracking, because adding instances does not lower them in proportion. Scaling in is gradual to protect availability, and an instance warmup keeps new instances out of the metric until they are ready. A simple scaling policy, by contrast, makes one fixed adjustment per alarm and must wait for a cooldown before it responds again, so AWS recommends target tracking or step scaling instead."
    ],
    "good": "Default EC2 metrics arrive every 5 minutes. Turn on detailed monitoring for 1-minute data when you need faster reactions.",
    "m": [
     "Policy",
     "Auto Scaling",
     "Avg CPU",
     "+elastic"
    ],
    "chg": [
     [
      "+",
      "Added a target tracking policy to the group"
     ]
    ]
   },
   {
    "n": "Scheduled",
    "h": "Dynamic, scheduled and predictive",
    "p": [
     "Dynamic scaling is reactive: it responds after the load has changed. Scheduled scaling changes the desired capacity at times you set, for predictable changes such as the morning sign-in rush; it uses cron-style recurrence and can be combined with scaling policies.",
     "Predictive scaling analyses historical load to find daily or weekly patterns and forecasts demand, so capacity is added ahead of time. It suits cyclical traffic and applications that take a long time to initialize. It does not replace dynamic scaling: the reactive policy still handles surprises."
    ],
    "m": [
     "Trigger",
     "Auto Scaling",
     "Time · history",
     "+ahead"
    ],
    "chg": [
     [
      "+",
      "Added scheduled and predictive scaling for known patterns"
     ]
    ]
   },
   {
    "n": "Lambda scaling",
    "h": "Lambda concurrency: reserved and provisioned",
    "p": [
     "Lambda scales by running more copies of your function at the same time. Concurrency is the number of requests handled at once, roughly average requests per second times average duration in seconds: 10 requests a second at half a second each means about 5 at once.",
     "Reserved concurrency sets capacity aside for one function: it both guarantees that capacity and caps the function, at no extra charge. Provisioned concurrency pre-initializes execution environments to reduce cold starts, and it incurs additional charges. Reserved concurrency does not remove cold starts."
    ],
    "m": [
     "Question",
     "Lambda",
     "Concurrent",
     "+warm"
    ],
    "chg": [
     [
      "+",
      "Compared reserved and provisioned concurrency"
     ]
    ]
   },
   {
    "n": "Right-size",
    "h": "Measure, then right-size",
    "p": [
     "Measure before you resize. AWS Compute Optimizer turns the utilization metrics of your resources into rightsizing recommendations. The Cost-Optimised Design lesson covers what it analyses and how to opt in.",
     "A recommendation may be a smaller size, or a different family that fits better. The performance trade-off is headroom: an instance sized to the average load slows down at the peak, while one sized to the peak sits mostly idle. So look at maximum as well as average use, size for the steady part, and let target tracking add instances for spikes."
    ],
    "m": [
     "Input",
     "Compute Optimizer",
     "Peak and average",
     "+fit"
    ],
    "chg": [
     [
      "+",
      "Used measurements to right-size a resource"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Pick, scale, right-size",
    "p": [
     "A well-performing compute layer starts with fit: the instance family or runtime that matches the workload. Auto Scaling then lets the count follow demand, with target tracking as the usual choice and scheduled or predictive scaling for known patterns.",
     "Last, measure and adjust. Compute Optimizer shows where a size is wrong, and the answer may change as the app grows. The next lesson does the same for data stores and caches."
    ],
    "m": [
     "Fit",
     "EC2 · Lambda",
     "Auto Scaling",
     "+ongoing"
    ],
    "chg": [
     [
      "+",
      "Pulled fit, scaling and right-sizing together"
     ]
    ]
   }
  ]
 },
 "perfdata": {
  "t": "High-Performing Data Stores, Caching and Data Pipelines",
  "lede": "Choose storage and databases by access pattern, take reads off the primary with replicas and caches, then move data in with streams and transfer services and make it queryable with Glue, Athena and Lake Formation.",
  "ml": [
   "Focus",
   "Service",
   "Pattern",
   "Effect"
  ],
  "goals": [
   [
    "Match block, file and object storage to an access pattern",
    2
   ],
   [
    "Scale reads with read replicas, Aurora or DynamoDB, and explain the Multi-AZ difference",
    4
   ],
   [
    "Place ElastiCache or DAX in front of a database and name their limits",
    5
   ],
   [
    "Choose Kinesis Data Streams or Amazon Data Firehose for ingestion, and Glue, Athena and Lake Formation for the lake",
    7
   ],
   [
    "Choose DataSync, Storage Gateway, or DMS to get on-premises data in",
    8
   ]
  ],
  "steps": [
   {
    "n": "One database",
    "h": "Everything hits one database",
    "p": [
     "The directory now has search, reports and photos. Every page view reads from the one RDS database, and reads far outnumber writes. At peak the database is busy answering the same questions again and again, and pages slow down.",
     "The fix depends on the access pattern: how much is read or written, how often the same data is asked for, and how fresh it must be. Part one of this lesson takes the load off the primary. Part two moves data into the cloud and prepares it for analysis."
    ],
    "m": [
     "Pattern",
     "1 RDS",
     "Read heavy",
     "~slow"
    ],
    "chg": [
     [
      "+",
      "Named the access pattern behind the slowdown"
     ]
    ]
   },
   {
    "n": "Storage",
    "h": "Block, file or object",
    "p": [
     "Pick storage by how it is accessed. EBS is block storage for one instance: SSD volumes (gp, io) suit transactional work with small, frequent I/O, while HDD volumes (st1, sc1) suit large streaming reads and cannot be boot volumes. EFS is a shared file system; AWS recommends General Purpose performance mode, and Elastic throughput suits spiky or unpredictable load. FSx for Windows File Server is a managed Windows file system over SMB.",
     "S3 is object storage for many clients. Its request rate scales per partitioned prefix, and spreading requests over prefixes and parallel connections helps. For higher speed on hot objects, put CloudFront or ElastiCache in front of S3. Limits and sizes change, so check the pages before you size."
    ],
    "warn": "Provisioned IOPS (io) is not automatic for databases. General Purpose gp volumes cover many workloads; choose io when you need sustained high IOPS.",
    "m": [
     "Access",
     "EBS · EFS · S3",
     "Block · file",
     "+fit"
    ],
    "chg": [
     [
      "+",
      "Matched storage types to access patterns"
     ]
    ]
   },
   {
    "n": "Read replicas",
    "h": "Take reads off the primary",
    "p": [
     "You met read replicas in the Amazon RDS lesson and the Multi-AZ split in the High Availability lesson, so this is only the data-store view. A read replica is a read-only copy that RDS fills asynchronously: the directory app sends writes to the primary, and search and report reads to a replica. Replicas can lag, so reports may be slightly stale.",
     "For this app the two features answer different questions: a replica asks “can the database handle all these reads?”, and a Multi-AZ standby asks “does the directory survive losing an AZ?”. The directory needs both, and RDS does not autoscale replicas: you add and remove them yourself."
    ],
    "warn": "A read replica is not high availability: the standby, not the replica, is the Multi-AZ failover target.",
    "m": [
     "Pattern",
     "RDS",
     "Read scale",
     "+reads"
    ],
    "chg": [
     [
      "+",
      "Added a read replica to share the read load"
     ]
    ]
   },
   {
    "n": "Aurora, DynamoDB",
    "h": "Aurora, DynamoDB and keys",
    "p": [
     "Amazon Aurora separates compute from a shared storage volume, so a cluster can have up to 15 Aurora Replicas that read the same volume as the primary (replicas and failover are covered in the Amazon RDS lesson). DynamoDB capacity modes: on-demand is the default and recommended mode for most workloads, while provisioned suits steady load that grows predictably.",
     "In DynamoDB, design the partition key for uniform activity across partitions: a few hot keys can limit throughput even when the table as a whole has room. Choose the engine from the access pattern: relational queries and joins point to RDS or Aurora, key lookups at any scale point to DynamoDB."
    ],
    "m": [
     "Pattern",
     "Aurora · DynamoDB",
     "Keys",
     "+scale"
    ],
    "chg": [
     [
      "+",
      "Chose between Aurora and DynamoDB and designed keys"
     ]
    ]
   },
   {
    "n": "Caching",
    "h": "Cache the hot reads",
    "p": [
     "A cache keeps frequently read data in memory in front of the database. Amazon ElastiCache works with the Valkey, Memcached and Redis OSS engines, as a serverless cache or a node-based cluster. The app checks the cache first and goes to RDS only on a miss. DAX is a cache built for DynamoDB and is API-compatible with it: it brings eventually consistent reads from milliseconds to microseconds.",
     "Caches pay off when many reads repeat. DAX is not ideal for strongly consistent reads, write-heavy apps or low hit rates, and it only works with DynamoDB. If you need an in-memory database that is also durable, look at Amazon MemoryDB. CloudFront caches content at the edge; that is next lesson’s topic."
    ],
    "warn": "A cache can return stale data. Decide how fresh each kind of data must be before you cache it.",
    "m": [
     "Pattern",
     "ElastiCache · DAX",
     "Repeat reads",
     "+speed"
    ],
    "chg": [
     [
      "+",
      "Placed a cache in front of the data stores"
     ]
    ]
   },
   {
    "n": "Streaming in",
    "h": "Streams, Firehose and ingestion",
    "p": [
     "Ingestion means getting data into AWS. Kinesis Data Streams collects large streams of records in real time, makes them available to consumers within about a second, and lets several consumers read the same records; you write the consumers, and you can replay. Capacity is either on-demand, suited to unpredictable traffic, or provisioned shards for predictable traffic.",
     "Amazon Data Firehose (you may still see the older name Kinesis Data Firehose) is fully managed delivery to destinations such as S3, Redshift and OpenSearch Service, with optional transformation and no consumer code. It buffers by size and interval, so delivery is near real time, not instant. Rule of thumb: Data Streams for custom processing, Firehose for plain delivery. Amazon MSK is a streaming option beside Kinesis: fully managed Apache Kafka, so existing Kafka applications and tools work without code changes."
    ],
    "good": "Batch ingestion, such as a nightly file copy, needs no stream. Streams fit data that arrives continuously.",
    "m": [
     "Pattern",
     "Kinesis · Firehose",
     "Streaming",
     "+ingest"
    ],
    "chg": [
     [
      "+",
      "Chose a streaming ingestion service"
     ]
    ]
   },
   {
    "n": "Glue, Athena",
    "h": "Transform, query and govern",
    "p": [
     "AWS Glue is a serverless data integration service. Crawlers infer schemas into the Glue Data Catalog, and ETL jobs transform data, for example converting .csv files to the columnar Parquet format. Amazon Athena then runs standard SQL directly on data in S3 with no servers to manage. Columnar formats and partitioning are among the official tuning levers for Athena.",
     "AWS Lake Formation governs the data lake: it adds fine-grained permissions (columns, rows and cells) for data in S3 and its catalog, enforced across services such as Athena, Redshift Spectrum, EMR and Glue. It adds to IAM permissions. Glue prepares the data, Athena queries it, Lake Formation decides who may see what. Amazon QuickSight (now AWS Quick Sight) then turns data such as Athena query results into dashboards."
    ],
    "warn": "Lake Formation is about permissions. It is not the tool that transforms data; Glue does that.",
    "m": [
     "Pipeline",
     "Glue · Athena",
     "S3 lake",
     "+insight"
    ],
    "chg": [
     [
      "+",
      "Built a lake: transform, query and govern"
     ]
    ]
   },
   {
    "n": "Data transfer",
    "h": "Getting data in from on-premises",
    "p": [
     "AWS DataSync is a managed transfer service for moving file or object data to, from and between AWS storage services, such as S3, EFS and FSx, from sources like NFS and SMB shares. Use it for one-time migrations, scheduled copies and archiving. It encrypts data in transit and validates data integrity, and its agent can use a VPC endpoint so that traffic stays off the public internet.",
     "AWS Storage Gateway connects an on-premises appliance to cloud storage. S3 File Gateway presents an S3 bucket to local apps over NFS and SMB with local caching, so on-premises apps keep working as before. Rule of thumb: DataSync for moving data, Storage Gateway for ongoing hybrid access. To move a database and keep it in sync, AWS DMS replicates ongoing changes, even between different engines."
    ],
    "m": [
     "Pattern",
     "DataSync · Gateway",
     "Hybrid",
     "+transfer"
    ],
    "chg": [
     [
      "+",
      "Chose a transfer service for on-premises data"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Right store, right path",
    "p": [
     "Match each store to its access pattern, then take repeated reads off the primary with replicas and caches. Choose the engine to fit the data: relational for joins, DynamoDB for key access at scale.",
     "For analytics, stream or copy data in (DMS for databases), transform it with Glue, query it with Athena and govern it with Lake Formation. Next: how users reach all this quickly, at the edge."
    ],
    "m": [
     "Fit",
     "Stores · pipeline",
     "Access pattern",
     "+ongoing"
    ],
    "chg": [
     [
      "+",
      "Pulled stores, caches and pipelines together"
     ]
    ]
   }
  ]
 },
 "perfedge": {
  "t": "Edge and Network Performance",
  "lede": "Bring content close to users, improve the path to your Regions, pick a Route 53 routing policy, link your own networks, and cut hops inside the VPC.",
  "ml": [
   "Need",
   "Service",
   "Reach",
   "Trade-off"
  ],
  "goals": [
   [
    "Explain how CloudFront caches content at edge locations and what it costs",
    2
   ],
   [
    "Tell CloudFront and Global Accelerator apart",
    3
   ],
   [
    "Choose a Route 53 routing policy for a goal",
    4
   ],
   [
    "Compare Site-to-Site VPN, Direct Connect, and Transit Gateway",
    5
   ],
   [
    "Use S3 Transfer Acceleration and gateway endpoints where they fit",
    7
   ]
  ],
  "steps": [
   {
    "n": "Distance",
    "h": "Far users, long trips",
    "p": [
     "The employee directory now has staff on several continents, but it runs in one Region. Every request travels from the user to that Region and back, so people far away usually wait longer than people nearby. Better app code does not shorten the trip.",
     "AWS has several edge and network services that shorten or improve the path, and each solves a different problem: caching content (CloudFront), a better path to your endpoints (Global Accelerator), smarter DNS answers (Route 53), links to your own networks (VPN, Direct Connect, Transit Gateway), and private paths inside the VPC (endpoints). The skill is choosing the right one."
    ],
    "m": [
     "Users abroad",
     "EC2 + S3",
     "One Region",
     "~slow trips"
    ],
    "chg": [
     [
      "+",
      "Named the distance problem for users far from the Region"
     ]
    ]
   },
   {
    "n": "CloudFront",
    "h": "Cached copies near users",
    "p": [
     "Amazon CloudFront speeds up delivery of static and dynamic web content through a worldwide network of data centers called edge locations. A request is routed to the edge location with the lowest latency. On a cache hit the edge serves the file at once; on a miss it fetches the file from the origin (for example an S3 bucket, an ALB, or another HTTP server) and keeps a copy.",
     "On cost: data transfer from your origin to CloudFront is free when the origin is an AWS origin such as S3 or Elastic Load Balancing, while CloudFront charges for data sent out from its edge locations and for HTTP or HTTPS requests. Copies are kept for a time that you can configure."
    ],
    "warn": "A cache serves stored copies. A file that changes often needs a short expiry, or users may keep seeing the old copy.",
    "m": [
     "Web content",
     "CloudFront",
     "Edge locations",
     "+requests billed"
    ],
    "chg": [
     [
      "+",
      "Added CloudFront with an S3 and an ALB origin"
     ]
    ]
   },
   {
    "n": "Accelerator",
    "h": "Static IPs and a better path",
    "p": [
     "AWS Global Accelerator gives your application static IP addresses (two IPv4 addresses for a standard accelerator) that are announced from the AWS edge network. User traffic enters the AWS global network at an edge and is directed to the endpoints in the Region nearest to the client. Endpoints can be Network Load Balancers, Application Load Balancers, EC2 instances, or Elastic IP addresses.",
     "It reacts to changes in endpoint health and configuration, so traffic can move away from a failed endpoint. It is not a cache: nothing is stored at the edge. Pick CloudFront to cache web content, and Global Accelerator when you want fixed addresses and a better path to endpoints, including for TCP and UDP applications. Deleting an accelerator releases its static IP addresses."
    ],
    "m": [
     "Fixed addresses",
     "Global Accelerator",
     "Nearest Region",
     "~no caching"
    ],
    "chg": [
     [
      "+",
      "Added Global Accelerator in front of two Regions"
     ]
    ]
   },
   {
    "n": "Route 53",
    "h": "Pick a routing policy",
    "p": [
     "Route 53 answers DNS queries according to a routing policy. There are currently nine: simple, failover, geolocation, geoproximity, latency, IP-based, multivalue answer, weighted, and AZ affinity (the newest). Start with the four in the drawing (latency, geolocation, weighted, and failover), then geoproximity below.",
     "Latency routing picks the Region with the best network latency for the user, which is not always the nearest on a map. Geolocation chooses by where the user is. Weighted splits traffic in the proportions you set, for example to send a small share to a new version. Failover is active-passive: traffic goes to the secondary only when health checks fail. Geoproximity routes by the location of your resources and can shift traffic towards or away from them."
    ],
    "good": "Latency is about network speed, geolocation is about where the user is. They can give different answers.",
    "m": [
     "Direct users",
     "Route 53",
     "DNS answers",
     "+one policy per goal"
    ],
    "chg": [
     [
      "+",
      "Compared four Route 53 routing policies"
     ]
    ]
   },
   {
    "n": "VPN or Direct",
    "h": "Linking your own network",
    "p": [
     "Offices and data centers can reach a VPC in two ways. AWS Site-to-Site VPN uses IPsec connections over the internet, and each VPN connection includes two tunnels that you can use at the same time for high availability. AWS Direct Connect links your network to a Direct Connect location over a standard Ethernet fiber-optic cable, with virtual interfaces (private for a VPC, public for services such as S3, transit for Transit Gateways), bypassing internet service providers in your network path.",
     "Billing differs: a VPN is charged per connection-hour, Direct Connect for port hours and outbound data transfer. Direct Connect needs a physical connection at a Direct Connect location, so plan ahead. Check the current encryption options of each before you rely on either for sensitive data."
    ],
    "m": [
     "Office link",
     "VPN · Direct Connect",
     "Internet vs dedicated",
     "+port or tunnel fees"
    ],
    "chg": [
     [
      "+",
      "Compared a VPN with Direct Connect as two ways in"
     ]
    ]
   },
   {
    "n": "Transit Gateway",
    "h": "One hub for many networks",
    "p": [
     "As networks multiply, linking every VPC to every other one and to the office gets messy. AWS Transit Gateway is a network transit hub that interconnects VPCs and on-premises networks. Each network connects once through an attachment: a VPC, a VPN connection, a Direct Connect gateway, a peering with another transit gateway, and more.",
     "Inside the hub, transit gateway route tables use associations and route propagation to decide where traffic goes. It is a router, not a link: your office still reaches it by VPN or Direct Connect. You are charged hourly for each attachment and for the amount of traffic processed."
    ],
    "m": [
     "Many networks",
     "Transit Gateway",
     "Hub and spoke",
     "+hourly per attachment"
    ],
    "chg": [
     [
      "+",
      "Added a Transit Gateway hub for VPCs and the office"
     ]
    ]
   },
   {
    "n": "Transfer Accel",
    "h": "Faster uploads from far away",
    "p": [
     "S3 Transfer Acceleration is a bucket-level feature for fast and secure file transfers over long distances between a client and an S3 general purpose bucket. It uses the edge locations of Amazon CloudFront: the client sends data to a nearby edge, which routes it to S3 over an optimized network path. You turn it on for the bucket and use its s3-accelerate endpoint.",
     "It suits users who upload from around the world, or regular transfers across continents. The bucket name must be DNS-compliant and contain no periods, it takes some time to take effect, it is not offered in every Region, and extra data transfer charges may apply. It is not always faster, so use the Speed Comparison tool to check your own case."
    ],
    "m": [
     "Far uploads",
     "S3",
     "Bucket level",
     "+extra charges may apply"
    ],
    "chg": [
     [
      "+",
      "Enabled S3 Transfer Acceleration for photo uploads"
     ]
    ]
   },
   {
    "n": "VPC endpoints",
    "h": "Skip the NAT gateway for S3",
    "p": [
     "A private subnet that needs S3 or DynamoDB would otherwise send that traffic through a NAT device. A gateway endpoint gives reliable connectivity to S3 and DynamoDB without an internet gateway or NAT device. You add it as a route in the route table, using the service prefix list, so the traffic takes a shorter path.",
     "There is no additional charge for gateway endpoints, so the NAT gateway charges for that traffic disappear too. Gateway endpoints exist only for S3 and DynamoDB, and they do not reach the service in another Region. For other services, an interface endpoint (AWS PrivateLink) places a network interface in your subnet, and its traffic stays within the AWS network. Gateway versus interface endpoints is covered in the Securing Networks and Applications lesson."
    ],
    "m": [
     "Private subnet to S3",
     "Gateway endpoint",
     "Same Region",
     "+no endpoint charge"
    ],
    "chg": [
     [
      "+",
      "Added a gateway endpoint as a second path to S3"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Pick the tool for the problem",
    "p": [
     "Cache web content near users: CloudFront. Static IP addresses and a better path to endpoints: Global Accelerator. Different DNS answers by latency, place, share, or health: Route 53 policies. Link your own networks: VPN or Direct Connect, with Transit Gateway as the hub. Long-distance uploads to S3: Transfer Acceleration. Private access to S3 and DynamoDB: gateway endpoints."
    ],
    "m": [
     "Match problem",
     "Six services",
     "Edge to VPC",
     "~each has a cost"
    ],
    "chg": [
     [
      "+",
      "Summarized which edge or network service fits which problem"
     ]
    ]
   }
  ]
 },
 "costoptimize": {
  "t": "Cost-Optimised Design",
  "lede": "Spend where it matters: storage tiers and lifecycle, compute purchasing and right-sizing, database capacity modes, cheaper network paths, and the tools that show where the money goes.",
  "ml": [
   "Area",
   "Lever",
   "Commitment",
   "Catch"
  ],
  "goals": [
   [
    "Choose S3 storage classes and lifecycle rules by access pattern",
    2
   ],
   [
    "Compare On-Demand, Savings Plans, Reserved Instances, and Spot",
    3
   ],
   [
    "Right-size compute and decide where serverless saves money",
    4
   ],
   [
    "Pick a database capacity mode that matches the traffic",
    5
   ],
   [
    "Cut NAT gateway and data transfer charges",
    6
   ],
   [
    "Use the Pricing Calculator, Cost Explorer, tags, and Budgets to see and control spend",
    7
   ]
  ],
  "steps": [
   {
    "n": "Four bills",
    "h": "Where the money goes",
    "p": [
     "A cost-optimized workload delivers its business outcomes at the lowest appropriate price while still meeting its requirements for performance, reliability, and security. The goal is not to cut cost alone, but to get the best ratio between cost and business value.",
     "The SAA-C03 exam guide splits cost design into four tasks: storage, compute, databases, and networks. This lesson takes them in that order, then shows how to see and control spending. The directory is growing, so each choice now shows up on the bill."
    ],
    "m": [
     "Cost pillar",
     "Four areas",
     "Lowest appropriate",
     "~value, not just less"
    ],
    "chg": [
     [
      "+",
      "Named the four areas that make up the bill"
     ]
    ]
   },
   {
    "n": "Storage",
    "h": "The right tier, moved automatically",
    "p": [
     "Each S3 storage class trades price against access. By default objects are stored in S3 Standard. Standard-IA and One Zone-IA suit data that is read less often, but they add per-GB retrieval fees, and One Zone-IA lives in one AZ. The S3 Glacier classes go colder: Instant Retrieval (rarely read, still fast), Flexible Retrieval (minutes to hours, restore first), and Deep Archive (hours, restore first), each with a minimum storage time. Your objects stay in S3.",
     "An S3 Lifecycle rule automates the move: transition actions move objects to another class and expiration actions delete them. Transitions have no retrieval charge but do cost a per-request fee, so do not move masses of tiny objects. When access is unknown, S3 Intelligent-Tiering moves objects between tiers for you, with no retrieval fees but a small monitoring fee per object."
    ],
    "good": "Other storage has levers too: EBS HDD volumes cannot be boot volumes, and Cold HDD (sc1) has the lowest storage cost. EFS lifecycle management can move rarely used files to its Infrequent Access and Archive classes.",
    "m": [
     "Storage",
     "Lifecycle · tiers",
     "Minimum storage time",
     "+retrieval fees"
    ],
    "chg": [
     [
      "+",
      "Added a lifecycle rule that moves objects to colder classes"
     ]
    ]
   },
   {
    "n": "Buy compute",
    "h": "Commitment buys a discount",
    "p": [
     "On-Demand means paying as you go with no long commitment. Savings Plans commit to a steady amount of usage, in USD per hour, for 1 or 3 years. There are now four types: Compute, EC2 Instance, Database, and SageMaker AI. Compute Savings Plans apply whatever the instance family, size, Region, OS, or tenancy, and also cover Fargate and Lambda. Reserved Instances commit to a specific configuration; they are a billing discount, not physical instances, and cannot be cancelled. AWS recommends Savings Plans over Reserved Instances.",
     "Spot Instances use spare EC2 capacity and suit flexible work that can be interrupted: EC2 sends a notice two minutes before it stops or terminates one (best effort), so design for it. The rule of thumb: more commitment, bigger discount, less flexibility, and a Savings Plan cannot be changed after purchase. Match the steady base load to commitments and the flexible rest to On-Demand or Spot."
    ],
    "m": [
     "Compute",
     "Purchase option",
     "1 or 3 years",
     "~less flexible"
    ],
    "chg": [
     [
      "+",
      "Compared four purchase options for EC2"
     ]
    ]
   },
   {
    "n": "Right-size",
    "h": "Pay for what you need",
    "p": [
     "AWS Compute Optimizer analyzes configuration and utilization metrics to give right-sizing recommendations and to find idle resources, for EC2, Auto Scaling groups, EBS volumes, Lambda, and more. You opt in, it looks at CloudWatch metrics (the last 14 days by default), and its default recommendations cost nothing extra. Auto Scaling saves money by launching instances only when they are needed and terminating them when they are not.",
     "Two more levers. AWS Graviton is a family of processors that AWS designed for best price performance; check that your software supports it before moving. And Lambda is pay-per-use with no upfront commitment, priced by requests and execution time. Lambda against EC2 against Fargate is a cost decision: a rarely used function pays only for what runs, while, as a rule of thumb, a busy, steady load may be cheaper on committed EC2."
    ],
    "m": [
     "Compute",
     "Right-size · scale",
     "No commitment",
     "+measure first"
    ],
    "chg": [
     [
      "+",
      "Added right-sizing, scaling, and Lambda as cost levers"
     ]
    ]
   },
   {
    "n": "Databases",
    "h": "Capacity mode is a cost choice",
    "p": [
     "DynamoDB has two capacity modes. On-demand is pay-per-request, and the docs call it the default and recommended option for most workloads. Provisioned charges for the read and write capacity you provision, not for what you actually use, so it fits steady workloads with predictable growth.",
     "Aurora Serverless v2 measures capacity in ACUs, scales in small steps, and charges only for what the cluster consumes: good for variable or unpredictable workloads and dev/test. With a minimum of 0 ACUs an idle instance can pause, and you pay no instance capacity while paused (storage is still billed), but resuming takes a moment, so avoid it where response time is strict."
    ],
    "good": "A steady RDS database can use Reserved DB instances: a billing discount for 1 or 3 years that cannot be cancelled and covers instance hours only, not storage, backups, or I/O. Database Savings Plans are a newer, more flexible commitment.",
    "m": [
     "Database",
     "Capacity mode",
     "Variable or steady",
     "+pay for use"
    ],
    "chg": [
     [
      "+",
      "Compared database capacity and billing modes"
     ]
    ]
   },
   {
    "n": "Network",
    "h": "Cut paid hops",
    "p": [
     "A NAT gateway is charged for each hour it is available and for each GB it processes. To lower the bill, keep resources in the same AZ as the NAT gateway (or use one NAT gateway per AZ with its resources), and when most traffic goes to S3 or DynamoDB, create a gateway endpoint, which has no additional charge. Other services may offer interface endpoints.",
     "Data transfer is easy to miss until it shows up on the bill. The exam guide lists transfer between Regions, between AZs, and from private to public among the costs to minimize. CloudFront charges for data sent out of its edge locations and for requests, while transfer from AWS origins such as S3 or ELB to CloudFront is free, so serving repeated requests from the cache can reduce what leaves your origin."
    ],
    "m": [
     "Network",
     "Endpoints · same AZ",
     "Hours + GB",
     "+watch transfer"
    ],
    "chg": [
     [
      "+",
      "Compared the NAT gateway path with a gateway endpoint"
     ]
    ]
   },
   {
    "n": "See costs",
    "h": "Estimate, look back, spot surprises",
    "p": [
     "AWS Pricing Calculator is a free web tool for modelling a solution before you build it, and estimates export as CSV or PDF. After launch, AWS Cost Explorer shows past spending (by default, up to 13 months), forecasts future spend, and gives purchase recommendations, including for Savings Plans. Its data refreshes at least every 24 hours.",
     "AWS Cost Anomaly Detection uses machine learning to flag unusual spending and alerts you by email or SNS, ranking root causes by dollar impact; detection can take up to 24 hours. Together they give you a loop: plan before, review during, get warned when something looks off."
    ],
    "m": [
     "Visibility",
     "Calculator · Explorer",
     "Before and after",
     "+fewer surprises"
    ],
    "chg": [
     [
      "+",
      "Added planning, reporting, and anomaly alerts"
     ]
    ]
   },
   {
    "n": "Tags, Budgets",
    "h": "Know who spends, get alerted",
    "p": [
     "Cost allocation tags label spending by project or team. They come in two types, AWS-generated (aws: prefix) and user-defined, and you must activate both separately before they appear in Cost Explorer or on a cost allocation report; this can take up to 24 hours. Choose a tag scheme early and apply it consistently.",
     "AWS Budgets tracks cost, usage, and for commitments Savings Plans or RI utilization and coverage, and sends alerts for actual or forecast spend by SNS or email. Budgets update up to three times a day, so a notice can arrive after the charge. A budget action can apply an IAM policy when a threshold is crossed."
    ],
    "warn": "A budget alert tells you about spend. By itself it does not stop the spend.",
    "m": [
     "Governance",
     "Tags · Budgets",
     "Per project",
     "+alerts, not blocks"
    ],
    "chg": [
     [
      "+",
      "Added cost allocation tags and a budget alert"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "Four tasks, one habit",
    "p": [
     "Storage: the right class plus lifecycle rules. Compute: right-size, then pick the purchase option that matches how steady the load is. Databases: a capacity mode that matches the traffic. Network: fewer paid hops. The habit: estimate, tag, watch, and re-check, because prices, discounts, and options change often."
    ],
    "m": [
     "Four tasks",
     "Tiers to endpoints",
     "Match the load",
     "~re-check often"
    ],
    "chg": [
     [
      "+",
      "Summarized the four cost areas and the habit of reviewing"
     ]
    ]
   }
  ]
 },
 "sdcapstone": {
  "t": "Capstone: Designing a Complete Solution",
  "lede": "Walk one realistic scenario from requirements to Well-Architected pillars to architecture: build a three-tier Employee Directory in console order, weigh what each choice costs, and review the result.",
  "ml": [
   "Layer",
   "Service",
   "Scope",
   "Status"
  ],
  "goals": [
   [
    "Turn a requirements brief into one decision per Well-Architected pillar",
    3
   ],
   [
    "Follow the console order for a three-tier build: VPC, ALB with Auto Scaling, Multi-AZ RDS, S3 with CloudFront, CloudWatch alarm",
    4
   ],
   [
    "Explain what each design choice costs and why the brief sets how much to buy",
    9
   ],
   [
    "Review a design against the six pillars and list its risks",
    10
   ]
  ],
  "steps": [
   {
    "n": "Brief",
    "h": "The brief we are about to build",
    "p": [
     "In the requirements lesson we wrote a brief for the company-wide Employee Directory: an example availability target of 99.9%, Monday-morning bursts of 3x–5x, mostly reads, HR data that stays in one Region, a monthly spend cap, and a small operations team. Now we turn that brief into a running design.",
     "There are no new services here. The capstone is about choosing and connecting the ones you already know, and about saying why."
    ],
    "m": [
     "Brief",
     "Directory app",
     "Company-wide",
     "+requirements"
    ],
    "chg": [
     [
      "+",
      "Recalled the requirements brief for the company-wide directory"
     ]
    ]
   },
   {
    "n": "Method",
    "h": "Requirements, pillars, architecture, review",
    "p": [
     "This course uses a simple walk: write down the requirements, ask each Well-Architected pillar what they mean for the design, draw the architecture that answers them, then review the result. This walk is our own teaching method, not a procedure published by AWS.",
     "The Framework itself calls a review “a constructive conversation about architectural decisions, and is not an audit mechanism”, and suggests reviewing at key milestones in the life of a workload."
    ],
    "good": "Write each decision down with its reason. AWS suggests a lightweight, consistent format such as architecture decision records.",
    "m": [
     "Method",
     "4 stages",
     "Course’s own",
     "+walk"
    ],
    "chg": [
     [
      "+",
      "Introduced the course’s walk from requirements to review"
     ]
    ]
   },
   {
    "n": "Decisions",
    "h": "One decision per pillar",
    "p": [
     "Security: keep the instances and the database in private subnets, give the instances an IAM role, and encrypt data. Reliability: use two Availability Zones for the web tier and the database. Performance efficiency: cache static files at the edge and let Auto Scaling follow the Monday burst. Cost optimization: size for the real load and keep S3 traffic off the NAT gateway. Operational excellence: alarms that tell the team before users do.",
     "Each choice answers a requirement from the brief. If you cannot name the requirement behind a choice, question the choice."
    ],
    "m": [
     "Pillars",
     "5 decisions",
     "Brief-driven",
     "+choices"
    ],
    "chg": [
     [
      "+",
      "Chose a decision for five of the six pillars"
     ]
    ]
   },
   {
    "n": "Demo: VPC",
    "h": "Demo, part 1: build the network",
    "p": [
     "Open the VPC console, choose Create VPC, and under Resources to create choose “VPC and more”. Enter an IPv4 CIDR range, set the number of Availability Zones to two (AWS recommends at least two for production), then choose the number of public and private subnets: here two public and four private, so each AZ has one public subnet, one app subnet, and one data subnet.",
     "For NAT gateways choose one per AZ (AWS’s production advice; a NAT gateway has a cost), and for VPC endpoints choose S3 Gateway, which has no additional charge. The Preview pane shows how the pieces connect before you choose Create VPC. The CLI line beside this step creates only the VPC itself; the wizard also creates the subnets, the NAT gateways, and the endpoint."
    ],
    "m": [
     "Network",
     "VPC",
     "2 AZs",
     "+subnets"
    ],
    "chg": [
     [
      "+",
      "Created a two-AZ VPC with public and private subnets"
     ]
    ]
   },
   {
    "n": "Demo: ALB + ASG",
    "h": "Demo, part 2: load balancer and web tier",
    "p": [
     "In the EC2 console choose Create load balancer, then Application Load Balancer. Set the scheme to Internet-facing, pick your VPC, and select subnets from at least two AZs (the public ones). Keep the default HTTP listener on port 80 and, as its default action, forward to a target group, creating one if needed.",
     "Then create an Auto Scaling group in the two private app subnets. Under Load balancing choose Attach to an existing load balancer and pick the target group; instances register automatically. Turn on Elastic Load Balancing health checks so an unhealthy instance is replaced, and add a target tracking scaling policy (AWS recommends it, with a metric such as average CPU utilization or request count per target). Check that the instances’ security groups allow traffic from the load balancer on the listener and health check ports."
    ],
    "m": [
     "Web tier",
     "ALB + EC2",
     "2 AZs",
     "+scaling"
    ],
    "chg": [
     [
      "+",
      "Added an ALB and an Auto Scaling group across two AZs"
     ]
    ]
   },
   {
    "n": "Demo: RDS",
    "h": "Demo, part 3: a Multi-AZ database",
    "p": [
     "In the RDS console create a database (for example MySQL) and place it in the private data subnets through a DB subnet group. Keep it not publicly accessible, turn on storage encryption, and choose the Multi-AZ option. RDS then provisions a synchronous standby replica in a different AZ.",
     "The standby is there for failover, not for reads: in a Multi-AZ DB instance deployment you can’t use the standby to serve read traffic, and writes can be a little slower because of the synchronous copy. In this design only the app tier is allowed to reach the database port."
    ],
    "m": [
     "Data tier",
     "RDS",
     "Multi-AZ",
     "+standby"
    ],
    "chg": [
     [
      "+",
      "Added an encrypted Multi-AZ RDS database in private subnets"
     ]
    ]
   },
   {
    "n": "Demo: CloudFront",
    "h": "Demo, part 4: S3 and CloudFront",
    "p": [
     "Create an S3 bucket for photos and static files and keep it private. In the CloudFront console create a distribution with the bucket as its origin, then under Origin access create a control setting (origin type S3, Sign requests) and attach it to the S3 origin. Finally add a bucket policy that lets the CloudFront service principal, cloudfront.amazonaws.com, read objects only on behalf of your distribution.",
     "Viewers now get cached copies from a nearby edge location while the bucket stays private. CloudFront can serve dynamic content too, with the ALB as an origin, and data moving from an AWS origin such as S3 or an Elastic Load Balancing load balancer to CloudFront is free."
    ],
    "m": [
     "Edge",
     "CloudFront + S3",
     "Global",
     "+cached"
    ],
    "chg": [
     [
      "+",
      "Put CloudFront in front of a private S3 bucket and the ALB"
     ]
    ]
   },
   {
    "n": "Demo: Alarms",
    "h": "Demo, part 5: watch it with CloudWatch",
    "p": [
     "EC2 and RDS publish metrics to CloudWatch. In the CloudWatch console create an alarm on a metric such as CPUUtilization, taken across the whole Auto Scaling group: set the statistic, a threshold, and how many periods must breach, then choose an Amazon SNS topic so the team gets an email. A new alarm starts in INSUFFICIENT_DATA and then moves to OK or ALARM.",
     "An alarm runs its actions only when its state changes, so a long ALARM does not send a new email every minute (alarms with Auto Scaling actions are the exception). The same kind of alarm can start an Auto Scaling action instead of an email."
    ],
    "m": [
     "Watch",
     "CloudWatch",
     "Alarm → SNS",
     "+alerts"
    ],
    "chg": [
     [
      "+",
      "Added a CloudWatch alarm that emails through SNS"
     ]
    ]
   },
   {
    "n": "Trade-offs",
    "h": "What each choice costs",
    "p": [
     "Every gain in this design has a price. Multi-AZ means a second database copy and spare web capacity in each AZ. Private subnets mean a NAT gateway per AZ, and you are charged for each hour it is available and each gigabyte it processes; the S3 gateway endpoint keeps S3 traffic off it at no additional charge. Auto Scaling saves money by launching instances only when they are needed.",
     "The brief decides how much to buy: 99.9% with Multi-AZ is the example target here, and a Multi-Region design would add complexity and cost that the brief does not ask for."
    ],
    "good": "The Cost Optimization pillar aims for the best ratio between cost and business value, not the lowest bill.",
    "m": [
     "Trade-off",
     "Gain vs cost",
     "Across pillars",
     "~balanced"
    ],
    "chg": [
     [
      "+",
      "Weighed what each design choice costs"
     ]
    ]
   },
   {
    "n": "Review",
    "h": "Review the design against the pillars",
    "p": [
     "Walk the six pillars and ask what is met and what is a risk. Here, security, performance efficiency, and operational excellence look met. Reliability has a gap: besides the Multi-AZ standby there is no tested restore of backups. Cost optimization still needs a budget alert and cost allocation tags, and sustainability has not been reviewed yet.",
     "The AWS Well-Architected Tool gives a guided self-review: you answer questions per pillar, record your decisions, and get an improvement plan that lists high-risk and medium-risk issues. Review again at milestones, and treat it as a conversation, not an audit."
    ],
    "m": [
     "Review",
     "6 pillars",
     "3 risks",
     "+plan"
    ],
    "chg": [
     [
      "+",
      "Reviewed the design and listed three risks"
     ]
    ]
   },
   {
    "n": "Summary",
    "h": "From brief to running design",
    "p": [
     "Requirements became decisions and decisions became a design: CloudFront and a private S3 bucket at the edge, an ALB and an Auto Scaling group across two AZs, an encrypted Multi-AZ RDS database in private subnets, and CloudWatch watching the web tier.",
     "Keep the walk for your own projects: requirements, pillars, architecture, trade-offs, review, and review again whenever the workload changes."
    ],
    "key": "Good design is a chain of reasons: every component answers a requirement, and every cost buys something you named.",
    "m": [
     "Design",
     "Edge · ALB · RDS",
     "2 AZs",
     "+complete"
    ],
    "chg": [
     [
      "+",
      "Combined the pieces into one reviewed design"
     ]
    ]
   }
  ]
 }
},
cap:{
 "whatisaws": [
  "Users reach the Employee Directory on one on-premises server holding the app, database, and photos.",
  "Peak traffic drives the fixed office server to 90% CPU while the database sits idle at night.",
  "Users reach the Employee Directory inside the AWS Cloud across EC2, S3, and RDS on demand.",
  "Side-by-side trade-off: paid-upfront office server on the left vs pay-per-use metered cloud compute on the right.",
  "Three deployment alternatives: cloud-based on AWS (left), hybrid linking AWS and local (center), and on-premises (right).",
  "Six core AWS service categories: compute, storage, database, network, security, and monitor.",
  "The Employee Directory on AWS: users hit compute, which reads the database and storage, guarded by IAM."
 ],
 "globalinfra": [
  "Users reach an Edge location (CloudFront) and two AWS Regions around the world.",
  "Two isolated Regions: ap-southeast-1 holds EC2 and S3 data that stays in the Region; us-east-1 is separate.",
  "Four Region selection factors — compliance, latency, services, and cost — feeding into the Region choice.",
  "One Region containing three Availability Zones (AZ 1, AZ 2, AZ 3), each with discrete data centers linked together.",
  "Single-AZ failure: AZ 1 is down (red) so user requests fail, even though AZ 2 sits healthy and empty.",
  "Multi-AZ resilience: ELB routes around failed AZ 1 (red) to the active EC2 instance in AZ 2 (green).",
  "CloudFront at an Edge location serves users near them and fetches uncached files from the S3 origin inside a Region."
 ],
 "interacting": [
  "Three alternatives on the left — Console, AWS CLI, and AWS SDK — all sending HTTPS calls to the AWS API on the right.",
  "You use a browser to interact with the AWS Management Console, which calls the AWS API.",
  "You run commands in a terminal with the AWS CLI, which calls the AWS API.",
  "The Employee Directory app calls an AWS SDK, which sends requests to the S3 API.",
  "CLI/SDK requests are signed with SigV4 over HTTPS to reach the AWS API; tampered requests with bad signatures are rejected.",
  "All three paths — Console, AWS CLI, and AWS SDK — pass through SigV4 signing to hit the AWS API."
 ],
 "sharedresp": [
  "Your security duties IN the cloud (orange stack on the left) vs AWS security duties OF the cloud (blue stack on the right).",
  "Security OF the cloud: AWS protects physical data centers, hardware, network, and virtualization.",
  "Security IN the cloud: you protect your data, IAM permissions, and service configurations.",
  "Amazon EC2 (IaaS): AWS manages hardware and virtualization (left); you manage guest OS, security groups, and app data (right).",
  "Amazon RDS (Managed): AWS also handles OS patching and the DB engine (left); you keep DB users, security groups, and encryption (right).",
  "S3 and Lambda (Abstracted/Serverless): AWS runs hardware, OS/runtime, and the service (left); you keep data, IAM, and policies (right).",
  "Responsibility boundary shifting from EC2 (left) to RDS (center) to S3 and Lambda (right): AWS takes on more operational layers as abstraction rises."
 ],
 "rootuser": [
  "The account email creates the root user with unrestricted access across EC2, S3, and billing inside the AWS Account.",
  "An attacker targeting a root user without MFA puts every resource in the AWS Account at risk.",
  "MFA protects root user access to the account, while long-term root access keys are avoided.",
  "The root user is locked away while a separate IAM admin identity with MFA handles daily AWS operations.",
  "The root user is reserved strictly for root-only tasks: account settings, closing the account, and activating IAM billing access.",
  "Side-by-side split: root user locked away for root-only tasks (left) vs IAM admin with MFA for daily work (right)."
 ],
 "iam": [
  "Sequential access check: an identity passes authentication (who?) and authorization (allowed?) before reaching AWS resources.",
  "Two IAM users inside an IAM group inherit a shared policy that grants access to S3 and EC2.",
  "An EC2 instance assumes an IAM role backed by AWS STS temporary credentials to access S3.",
  "Policy evaluation checks an incoming request: an explicit Allow permits it, whereas an explicit Deny overrides every Allow.",
  "Trade-off comparison: overly broad Action:* permissions (left) vs scoped least-privilege access with MFA (right).",
  "Long-term access keys (top, risky) compared beside an IAM role with temporary STS credentials (bottom, recommended).",
  "Demo step 1: an admin creates the least-privilege DirPhotosRead policy in IAM.",
  "Demo step 2: the DirPhotosRead policy is attached to the DirAdmins IAM group.",
  "Demo step 3: user dir-operator with MFA is added to DirAdmins and inherits access to S3.",
  "Demo step 4: DirEC2Role trusts EC2 and uses AWS STS temporary credentials so the app can reach S3 photos."
 ],
 "hosting": [
  "The Employee Directory app needs compute, a database for staff records, and storage for profile photos.",
  "Users connect to Amazon EC2 compute running the Employee Directory inside an AWS Region.",
  "The EC2 application server stores and retrieves employee profile photos in Amazon S3.",
  "The EC2 application server queries structured employee directory records in Amazon RDS.",
  "Users reach EC2 inside an isolated Amazon VPC that also houses the Amazon RDS database.",
  "An IAM role supplies temporary credentials to EC2 so the application can access S3 photos securely.",
  "Initial Employee Directory sketch: users hit EC2 inside a VPC, talking to RDS and S3 under IAM permissions."
 ],
 "computeservice": [
  "Compute provides the CPU, RAM, and runtime executing Employee Directory requests and calling storage and databases.",
  "Physical servers lock you into fixed capacity bought weeks ahead — overloading on peaks and sitting idle off-hours.",
  "Compute as a Service lets you provision EC2 or Fargate capacity via API in minutes.",
  "AWS compute falls into three families: virtual machines (EC2), containers (ECS/EKS), and serverless (Lambda).",
  "Moving from EC2 to Fargate and Lambda trades OS-level control for less server maintenance.",
  "Employee Directory can start on EC2 and adopt containers or Lambda as parts of the app evolve."
 ],
 "ec2start": [
  "An Amazon EC2 instance is a virtual server running inside your Amazon VPC.",
  "One AMI template contains the OS and software needed to launch multiple identical EC2 instances.",
  "EC2 instance families balance compute, memory, storage, and accelerators for different workloads.",
  "Security groups act as stateful firewalls on the instance ENI, permitting HTTPS 443 while blocking unallowed ports.",
  "Session Manager connects via SSM Agent and IAM without open port 22 or static private key files.",
  "EC2 user data runs bootstrap scripts on first boot so the instance configures itself automatically.",
  "Six building blocks — AMI, type, VPC subnet, security group, Session Manager, and user data — define an EC2 launch."
 ],
 "ec2lifecycle": [
  "An EC2 instance moves from pending to running, and later to stopped or terminated.",
  "Compute billing starts once the instance enters running — per-second (60s min) for Linux, Windows, and RHEL, or hourly for some commercial OSes like SLES.",
  "Stopping preserves EBS volumes for restart later; terminating permanently deletes the instance.",
  "While stopped, compute billing is zero, EBS volumes keep incurring storage fees, and auto-assigned public IPv4 is released.",
  "Five EC2 purchasing options balance flexibility, commitment discounts, spare-capacity savings, and hardware isolation.",
  "Different Employee Directory jobs pair well with On-Demand, Savings Plans, and Spot Instances.",
  "Demo step 1: run-instances launches a t3.micro into pending using your AMI, subnet, security group, and user data.",
  "Demo step 2: describe-instances confirms running state and the live web server behind TCP 443.",
  "Demo step 3: stop-instances pauses compute billing while keeping the EBS root volume intact.",
  "Demo step 4: terminate-instances enters shutting-down, stops compute billing immediately, and deletes the default root EBS volume."
 ],
 "containers": [
  "Containers bundle code and dependencies into one portable unit so apps run identically from laptop to cloud.",
  "Unlike VMs with separate guest OSes, containers share the host OS kernel for faster startup and higher density.",
  "A Dockerfile builds an immutable image from which multiple running containers are launched.",
  "Amazon ECR stores, scans, and secures container images with IAM for ECS and EKS to pull.",
  "Amazon ECS offers AWS-native orchestration while Amazon EKS runs managed Kubernetes; both support EC2 or Fargate.",
  "End-to-end AWS container flow: build with Docker, push to Amazon ECR, and run on ECS or EKS."
 ],
 "serverlessintro": [
  "Virtual machines need OS patching and charge while idle; serverless shifts host upkeep to AWS.",
  "AWS serverless rests on four pillars: no server ops, auto-scaling, pay-for-use, and built-in HA.",
  "Serverless compute splits into event-driven functions (Lambda) and serverless containers (Fargate).",
  "Serverless spans API Gateway, Lambda, DynamoDB, and S3 working together without managed hosts.",
  "Serverless cuts patching and speeds delivery, trading away host SSH and risking cold starts.",
  "The Employee Directory routes traffic through API Gateway to serverless compute, DynamoDB, and S3."
 ],
 "fargate": [
  "ECS and EKS schedule containers, but those containers still need underlying compute hosts.",
  "With the EC2 launch type, you size, scale, and patch the EC2 cluster holding your tasks.",
  "AWS Fargate runs ECS tasks and EKS pods without provisioning or patching EC2 instances.",
  "ECS tasks and EKS pods run isolated on Fargate, pulling ECR images with an IAM execution role.",
  "EC2 gives host/GPU control and bin-packing; Fargate eliminates node management per task.",
  "Traffic flows through an Application Load Balancer to the Directory container on Fargate and RDS."
 ],
 "lambda": [
  "Keeping an EC2 server running all day for occasional photo uploads wastes idle compute.",
  "AWS Lambda runs your function code on demand when events arrive, with no servers to manage.",
  "An S3 upload event triggers a Lambda function to resize employee photos into thumbnails.",
  "API Gateway turns HTTPS requests into events for Lambda to query DynamoDB synchronously.",
  "Stateless Lambda environments rely on external stores and an IAM execution role for permissions.",
  "Raising memory scales CPU proportionally; tasks face timeout limits and pay per request/duration.",
  "Lambda cleanly handles both live API Gateway lookups and asynchronous S3 photo jobs."
 ],
 "choosecompute": [
  "AWS offers four compute tiers: EC2, ECS/EKS on EC2, Fargate, and Lambda.",
  "Weigh control vs. ops overhead, traffic duration/spikiness, and app packaging.",
  "Choose EC2 for full OS/GPU control, or ECS/EKS on EC2 for steady, densely packed containers.",
  "Choose Fargate for serverless long-running containers, or Lambda for short event-driven jobs.",
  "The Employee Directory pairs Fargate for its web API, Lambda for S3 photos, and EC2 for an HR agent.",
  "Moving from EC2 toward Lambda trades host-level control for lower operational overhead."
 ],
 "netintro": [
  "Users connect to the Employee Directory EC2 server on 10.0.1.12:443, which queries RDS on 10.0.2.20:5432.",
  "A /16 CIDR block (10.0.0.0/16) holds smaller non-overlapping /24 subnets (10.0.1.0/24 and 10.0.2.0/24).",
  "A globally routable public IP (left) compared with the three private RFC 1918 ranges (right).",
  "App traffic to the server split across reliable TCP (top) and low-overhead UDP (bottom).",
  "Inbound request hitting port 443 (HTTPS) on 10.0.1.12 alongside ports 22 (SSH) and 5432 (Postgres).",
  "An exposed database on a flat network (top left) contrasted with EC2 and RDS isolated inside a VPC (bottom right).",
  "Summary: users reach EC2 (:443) and RDS (:5432) safely inside the 10.0.0.0/16 virtual network."
 ],
 "vpc": [
  "An AWS Region containing a logically isolated Amazon VPC (10.0.0.0/16) with EC2 and RDS.",
  "One VPC spanning two Availability Zones, each containing its own single-AZ subnet.",
  "Inside 10.0.1.0/24, AWS reserves 5 IPs (.0, .1, .2, .3, .255), leaving 251 usable host addresses.",
  "Users reach EC2 in the public subnet (left), while RDS stays isolated in the private subnet (right).",
  "Users pass through the Internet Gateway (IGW) to reach an EC2 instance with a public IP in a public subnet.",
  "A private-subnet app sends outbound traffic through a NAT Gateway inside the public subnet to reach the IGW.",
  "Summary: users flow via IGW to the public web subnet and onward to RDS in the private subnet."
 ],
 "routing": [
  "EC2 traffic consults a route table mapping destination CIDRs to targets such as igw-* or local.",
  "The mandatory 10.0.0.0/16 → local route enables direct communication between two subnets in the VPC.",
  "Implicit main route table (top) compared beside an explicit custom route table for the public subnet (bottom).",
  "One custom public route table explicitly associated with public subnets in both AZ 1 and AZ 2.",
  "For destination 10.0.2.20, /16 → local wins over the broader /0 → igw-* by longest-prefix match.",
  "Public route table sending 0.0.0.0/0 to igw-* (top) vs private route table sending 0.0.0.0/0 to nat-* (bottom).",
  "Summary: public subnet routes to igw-*, private subnet routes outbound via nat-*, and both share local VPC routing."
 ],
 "vpcsecurity": [
  "Users pass through two VPC security layers: a subnet-edge NACL and an ENI-level Security Group protecting EC2.",
  "An inbound request passes WebSG attached to the EC2 ENI inside the public subnet, using allow rules only.",
  "Stateful WebSG permits an inbound :443 request and automatically allows the return response back to users.",
  "A subnet NACL evaluates numbered rules in order: #100 Deny blocks the attacker while #200 Allow passes users to EC2.",
  "Stateless NACL requires separate inbound (:443) and outbound (1024+) rules for request and return traffic.",
  "Layered defense: users hit WebSG on EC2 in the public subnet, which talks to private RDS protected by DBSG ← WebSG.",
  "Demo step 1: custom VPC 10.0.0.0/16 created with public 10.0.1.0/24 and private 10.0.2.0/24 subnets.",
  "Demo step 2: Internet Gateway attached and custom public route table pointing 0.0.0.0/0 to igw-*.",
  "Demo step 3: WebSG allows :443 from 0/0, and DBSG allows :5432 only from WebSG.",
  "Demo step 4: Employee Directory relaunched with EC2 (WebSG) in the public subnet and RDS (DBSG) in the private subnet."
 ],
 "storagetypes": [
  "The Employee Directory app connects to three distinct storage needs: block disk, shared folders, and staff photos.",
  "Two EC2 servers mount and update shared hierarchical folders over NFS or SMB in file storage.",
  "An EC2 instance reads and writes fixed-size raw blocks in place after formatting a block volume.",
  "An app accesses flat objects by key inside an object bucket using HTTP GET and PUT calls.",
  "Side-by-side trade-off across block (in-place low latency), file (shared POSIX), and object (HTTP web scale).",
  "The Employee Directory maps its workloads to EBS/Instance Store (block), EFS/FSx (file), and Amazon S3 (object)."
 ],
 "filestorage": [
  "EC2 instances in AZ 1 and AZ 2 need one shared file system so files stay synchronized across zones.",
  "Amazon EFS provides serverless, elastic NFSv4 storage shared concurrently by EC2, ECS/EKS, and Lambda.",
  "VPC subnets in AZ 1 and AZ 2 each host an EFS mount target (port 2049) so compute accesses EFS locally.",
  "EFS Standard (Multi-AZ) and One Zone use lifecycle rules to move untouched files to IA and Archive.",
  "Amazon FSx offers four managed third-party file engines: Windows, Lustre, NetApp ONTAP, and OpenZFS.",
  "Each FSx family targets specific protocols: Windows SMB/AD, Lustre HPC+S3, ONTAP multiprotocol, and OpenZFS.",
  "Summary comparison: serverless elastic NFS in Amazon EFS (left) vs four specialized engines in Amazon FSx (right)."
 ],
 "blockstorage": [
  "An EC2 instance in AZ 1 can use host-attached Instance Store disks or network-attached Amazon EBS volumes.",
  "EC2 Instance Store sits on physical host disks: fast NVMe storage that is erased on stop, termination, or host failure.",
  "Amazon EBS attaches persistent block volumes over the network inside one AZ with automatic AZ-level replication.",
  "Amazon EBS offers SSD families (gp3/gp2, io2/io1) for IOPS and HDD families (st1, sc1) for sequential throughput.",
  "EBS snapshots capture an initial full copy and subsequent incremental block changes durably inside Amazon S3.",
  "Restoring an S3-backed snapshot creates a new EBS volume in AZ 2 to move data across Availability Zones.",
  "Side-by-side summary: ephemeral host-attached Instance Store (left) vs persistent Amazon EBS with S3 snapshots (right)."
 ],
 "s3": [
  "A Regional S3 bucket with a globally unique name holds objects addressed by key and metadata.",
  "Amazon S3 automatically replicates objects across at least three AZs for 99.999999999% durability.",
  "Four S3 classes for active and infrequent data: Standard, Intelligent-Tiering, Standard-IA, and One Zone-IA.",
  "Three S3 Glacier archive tiers trade millisecond-to-48-hour retrieval times for lower long-term storage costs.",
  "S3 Versioning preserves object versions while lifecycle rules transition or expire older versions into Glacier.",
  "Block Public Access acts as a guardrail blocking anonymous traffic while IAM and bucket policies permit EC2.",
  "The EC2 app signs a short-lived presigned URL so browsers read S3 photos directly with Block Public Access on.",
  "Demo step 1: AWS CLI creates private bucket employee-photos-example-123456 with Block Public Access enabled.",
  "Demo step 2: aws s3 cp uploads local file ana.jpg under object key staff/ana.jpg.",
  "Demo step 3: aws s3 ls --recursive verifies staff/ana.jpg is stored in the STANDARD class.",
  "Demo step 4: aws s3 presign creates a 300-second URL so a browser loads staff/ana.jpg from the private bucket."
 ],
 "choosestorage": [
  "Workload storage selection depends on four criteria: access model, sharing, durability, and latency vs cost.",
  "For single-AZ EC2 block disks, pick Instance Store for temporary caches or Amazon EBS for persistent boot and data.",
  "For shared network folders across servers or pods, pick Amazon EFS for elastic NFS or Amazon FSx for specialized engines.",
  "For HTTP-accessed files, pick Amazon S3 for 11-nines durability and lifecycle tiering into IA and Glacier.",
  "Employee Directory storage wiring: EC2 inside a VPC uses EBS gp3 for boot, EFS for shared files, and S3 for photos.",
  "Five-service storage spectrum: Instance Store, Amazon EBS, EFS/FSx, and Amazon S3 side by side."
 ],
 "dbintro": [
  "The Employee Directory application sends concurrent read and write requests to a dedicated staff database.",
  "Relational databases link structured tables such as Employees and Departments with SQL JOINs and ACID guarantees.",
  "Non-relational (NoSQL) databases store flexible schemaless items designed to scale horizontally.",
  "Self-managing a database on EC2 requires manual patching, backups, and operational upkeep.",
  "Managed AWS database services automate host and engine maintenance while you focus on schema and data.",
  "Summary: choose both your data model (Relational SQL vs NoSQL) and managed AWS operations."
 ],
 "rds": [
  "EC2 connects to an Amazon RDS managed relational database inside your VPC.",
  "Amazon RDS supports six classic SQL engines plus cloud-native Amazon Aurora (MySQL and PostgreSQL compatible).",
  "Amazon RDS automates point-in-time backups, engine patching, and CloudWatch monitoring.",
  "Multi-AZ DB instance: EC2 writes and reads from the AZ 1 primary while AZ 2 standby syncs passively with no reads.",
  "When AZ 1 fails (red), Amazon RDS automatically fails over to promote the AZ 2 standby.",
  "Read Replicas replicate asynchronously from primary so EC2 can offload read-only queries.",
  "Summary: Multi-AZ DB provides synchronous HA, Read Replicas scale reads asynchronously, and Aurora unifies cloud-native SQL."
 ],
 "purposebuilt": [
  "A single general-purpose database becomes a bottleneck when overloaded with sessions, graphs, and JSON docs.",
  "Amazon DynamoDB serves key-value workloads at single-digit millisecond latency and serverless scale.",
  "Amazon DocumentDB stores flexible JSON documents using MongoDB-compatible APIs.",
  "Amazon ElastiCache serves hot reads from memory in microseconds and hits RDS only on a cache miss.",
  "Amazon Neptune models connected people and reporting edges for fast multi-hop graph queries.",
  "Specialized families: Amazon Timestream (time-series), Amazon Keyspaces (wide-column), and ledger audit patterns.",
  "Summary: route each application workload to the purpose-built AWS database family that fits its data shape."
 ],
 "dynamodb": [
  "Applications call serverless Amazon DynamoDB for single-digit millisecond latency backed by automatic multi-AZ durability.",
  "The Employees table stores schemaless items (E-101, E-102) whose optional attributes can differ.",
  "Simple primary keys hash one partition key; composite keys combine a partition key with a sorted range key.",
  "Capacity modes: choose on-demand pay-per-request scaling or provisioned RCU/WCU throughput.",
  "Read consistency: writes replicate so default eventual reads cost 0.5x RCU while strongly consistent reads cost 1x RCU.",
  "Secondary indexes: a GSI queries across the table with a new partition key; an LSI reuses the base partition key.",
  "Demo step 1: AWS CLI creates the active Employees table with composite key and on-demand billing.",
  "Demo step 2: PutItem stores employee items E-101 and E-102 inside the Employees table.",
  "Demo step 3: Query targets only the Engineering partition and skips unrelated partitions like Sales.",
  "Demo step 4: Scan reads every item across both Engineering and Sales partitions before filtering."
 ],
 "choosedb": [
  "Four decision criteria — data shape, query needs, scale & speed, and ops effort — guide database choice.",
  "Choose between Amazon RDS (six engines) and Amazon Aurora (cloud-native MySQL and PostgreSQL).",
  "Trade-off: RDS/Aurora for SQL JOINs and ACID relationships vs DynamoDB for serverless millisecond key access.",
  "Amazon ElastiCache sits in front of durable databases like RDS or DynamoDB for microsecond hot reads.",
  "Employee Directory fit: pair RDS/Aurora with ElastiCache for relational searches, or pick DynamoDB for key lookups.",
  "Summary comparison across Amazon RDS, Amazon Aurora, Amazon DynamoDB, and Amazon ElastiCache."
 ],
 "monitoring": [
  "Users reach EC2 inside a VPC connected to RDS and S3, with no monitoring telemetry watching system health.",
  "An overloaded EC2 instance at 95% CPU causes user failures; the operator only finds out from a user ticket.",
  "Monitoring collects live telemetry from EC2 at 75% load and warns the operator proactively before an outage.",
  "The app tier emits numeric metrics (gauge) and detailed text logs (log), helping engineers find the root cause.",
  "Events and threshold metrics feed into alarms, which automatically trigger notifications or scaling actions.",
  "Monitoring closes the loop across EC2 and RDS using all four telemetry signals for proactive response."
 ],
 "cloudwatch": [
  "EC2, RDS, and ELB stream operational telemetry into the Amazon CloudWatch observability hub for the ops team.",
  "Built-in AWS metrics and custom application metrics flow into CloudWatch Metrics.",
  "EC2 streams application and system logs into CloudWatch Logs, where Logs Insights runs fast queries.",
  "CloudWatch Dashboards combine metrics and logs into a single operational view for the operator.",
  "A CloudWatch alarm sits in one of three states: OK (within limit), ALARM (breached), or INSUFFICIENT_DATA.",
  "When CPU crosses 70%, the CloudWatch Alarm triggers an Amazon SNS email alert and an Auto Scaling action.",
  "Side-by-side distinction: Amazon CloudWatch (left, operational health metrics and logs) vs AWS CloudTrail (right, API call auditing)."
 ],
 "optimization": [
  "Two optimization goals side by side: availability (app is reachable) and reliability (app absorbs and recovers from failures).",
  "An outage in AZ 1 takes down the sole EC2 instance—a single point of failure—even while AZ 2 sits unused.",
  "Vertical scaling replaces t3.small with a larger m5.4xlarge, hitting a hardware ceiling and still leaving one SPOF.",
  "Horizontal scaling places an ELB in front of three smaller EC2 instances so load is shared.",
  "Spreading instances across AZ 1 and AZ 2 lets ELB route around a failed AZ 1 to active EC2 in AZ 2.",
  "ELB distributes traffic while Auto Scaling adjusts the Multi-AZ EC2 fleet for resilient optimization."
 ],
 "elb": [
  "Users connect to one ELB DNS endpoint, which distributes requests across multiple EC2 instances.",
  "Three ELB alternatives side by side: ALB (Layer 7 HTTP/HTTPS), NLB (Layer 4 TCP/UDP), and GWLB (Layer 3/4 appliance inspection).",
  "An ALB listener accepts HTTPS:443 traffic and applies path rules to forward matching requests to a target group.",
  "A target group pools registered EC2 targets listening on port 80 across AZ 1 and AZ 2.",
  "ALB sends periodic /health checks to targets and routes live traffic only to healthy EC2 #1, skipping unhealthy EC2 #2.",
  "When AZ 1 goes down, ALB fails over automatically and sends all traffic to healthy EC2 in AZ 2.",
  "The Employee Directory uses an ALB on HTTPS:443 performing continuous health checks across healthy EC2 targets in two AZs."
 ],
 "autoscaling": [
  "A fixed pair of EC2 instances saturates past 90% CPU under peak traffic and wastes idle capacity off-peak.",
  "A versioned Launch Template supplies the standardized blueprint for launching EC2 #1 and EC2 #2.",
  "An Auto Scaling Group uses the launch template to maintain EC2 instances across AZ 1 and AZ 2.",
  "Capacity limits define Minimum 2 (floor), Desired 3 (running target), and Maximum 6 (cost ceiling).",
  "A target tracking policy watches CloudWatch CPU against a 50% target and scales out EC2 #2 under high load.",
  "When ELB/EC2 health checks fail, Auto Scaling terminates unhealthy EC2 #1 and launches healthy EC2 #2.",
  "Demo step 1: AWS CLI creates HTTP:80 target group dir-tg inside the VPC.",
  "Demo step 2: AWS CLI provisions Multi-AZ ALB dir-alb with a listener forwarding to dir-tg.",
  "Demo step 3: AWS CLI launches Multi-AZ Auto Scaling group dir-asg (2..6) from dir-lt and registers it with dir-alb.",
  "Demo step 4: AWS CLI attaches a 50% CPU target tracking policy to keep the Employee Directory elastic and highly available."
 ],
 "redesign": [
  "Chapter 1 baseline: a single EC2 instance and single RDS database in one AZ create a single point of failure.",
  "Network upgrade: an Amazon VPC spans two AZs with an Internet Gateway, public subnets (ALB + NAT), and private subnets (EC2 + DB).",
  "Traffic enters through the IGW to the public ALB, which distributes requests to private EC2 instances in AZ 1 and AZ 2.",
  "Private EC2 instances assume an IAM role with temporary STS credentials for S3 and reach the internet outbound via NAT Gateway.",
  "S3 stores employee photos while Multi-AZ RDS (with standby failover) or DynamoDB handles structured directory records.",
  "CloudWatch gathers metrics and logs from ALB and EC2 ASG to fire SNS alerts and drive Auto Scaling policies.",
  "Final redesigned architecture linking Users, IGW/ALB, Multi-AZ private EC2 ASG with IAM, RDS/DynamoDB, S3, and CloudWatch.",
  "Before-and-after evolution from Chapter 1 single-EC2 SPOF (left) to Chapter 6 Multi-AZ ALB + Auto Scaling + CloudWatch (right)."
 ],
 "bedrockq": [
  "A staff member sends a natural-language prompt to a pre-trained foundation model, which generates a contextual answer.",
  "The Employee Directory backend calls one unified Amazon Bedrock API to reach multiple serverless foundation models without managing GPUs.",
  "Amazon Bedrock Knowledge Bases ingest private company docs from Amazon S3 and retrieve relevant RAG snippets to ground FM answers.",
  "Guardrails wrap the Bedrock FM call for safety and PII while Agents / AgentCore query Knowledge Bases and invoke IAM-authorized Lambda tools.",
  "Prompts and private Bedrock model copies stay encrypted inside your AWS Account and are never used to train base foundation models.",
  "A turnkey workplace AI assistant (Amazon Quick for new deployments; existing Amazon Q Business) connects S3 and other company sources and gives answers that respect each user’s permissions.",
  "Comparison: choose Amazon Bedrock (left) to build custom GenAI features inside your app, or a turnkey workplace assistant—Amazon Quick or existing Q Business (right)."
 ],
 "qdeveloper": [
  "A developer maintaining the Employee Directory switches between code, IAM policies, and AWS CLI troubleshooting.",
  "AWS builder assistance runs across three surfaces: IDEs (Amazon Q Developer until 2027-04-30, transitioning to Kiro), the AWS Console (AWS assistant), and Kiro CLI.",
  "Inside the IDE, developers use inline completions and workspace chat to explain code, generate unit tests, and refactor safely.",
  "In the AWS Console, AWS assistant helps diagnose AWS errors, while Kiro CLI runs the Kiro agent in your terminal and asks for approval before most actions.",
  "IDE security scans detect SAST flaws, secrets, and IaC issues, while a Java upgrade transformation proposes changes that you review as a diff.",
  "AI assistants generate drafts quickly, and human engineers review business logic, tests, and least-privilege IAM policies before shipping to production."
 ],
 "sdrequirements": [
  "Regional offices connect to the Employee Directory app while HR compliance audits and Monday peaks add new demands.",
  "Functional requirements (what the app does) compared beside non-functional requirements (how well it performs).",
  "Four immutable constraints — budget, compliance/data residency, team skills, and timeline — bound the Directory design.",
  "A disruption event maps to RPO (max acceptable data loss), RTO (max downtime), and an example 99.9% availability target.",
  "Traffic shape drives architecture: Monday bursts suggest Auto Scaling, read-heavy queries suggest caching, and 3-year growth needs elastic scaling.",
  "An example trade-off: 99.9% with Multi-AZ fitting the budget (left) vs a 99.99% Multi-Region design that typically costs more (right).",
  "Requirements and constraints combine into measurable architecture targets that guide the final AWS design."
 ],
 "sdwaf": [
  "The growing Employee Directory design passes through the 6-pillar AWS Well-Architected Framework to become production-ready.",
  "First three pillars: Operational Excellence (run & improve), Security (protect data), and Reliability (recover & scale).",
  "Second three pillars: Performance Efficiency (right resources), Cost Optimization (avoid waste), and Sustainability (lower energy).",
  "Six general design principles: stop guessing capacity, test at production scale, automate, evolve, use data, and run game days.",
  "Reliability vs Cost Optimization involves a spend trade-off (top), whereas Cost Optimization and Sustainability align together (bottom).",
  "The AWS Well-Architected Tool evaluates your workload with lenses, records point-in-time milestones, and builds an HRI/MRI improvement plan.",
  "Shared responsibility for Security and Sustainability: AWS owns OF the cloud (left), while you own IN the cloud, from IAM and configuration to right-sizing (right)."
 ],
 "sdpatterns": [
  "The Employee Directory workloads map across four core patterns: 3-tier web, Serverless API, Event-driven, and Microservices.",
  "Three-tier web pattern: users enter through ALB (web tier) to EC2 Auto Scaling (app tier) backed by Multi-AZ RDS (data tier).",
  "Serverless API pattern: CloudFront + S3 serve static UI while API Gateway invokes pay-per-request Lambda functions backed by DynamoDB.",
  "Event-driven pipeline: S3 or app producers emit events to EventBridge/SQS to decouple async photo-resizing and HR-audit Lambda workers.",
  "Microservices on containers: ALB or API Gateway routes to independent ECS/Fargate services, each owning its own RDS or DynamoDB store.",
  "Trade-off map contrasting OS control and team agility (3-tier & microservices) against zero host ops and async buffering (serverless & event-driven).",
  "Hybrid Employee Directory: CloudFront + S3 and ALB/API Gateway route synchronous APIs to Fargate/Lambda + RDS/DDB while SQS/EventBridge offload async Lambda jobs."
 ],
 "secaccess": [
  "Staff, an app on EC2, and a contractor all ask IAM what they may do with the photos in S3 and the records in DynamoDB.",
  "AppRole is allowed by its identity policy; PartnerRole from another account needs both policies; the S3 bucket carries its own bucket policy.",
  "A role with a broad s3:* on everything (top, red) versus a narrow GetObject-only policy (bottom, green) that IAM Access Analyzer can help you build from activity.",
  "AWS STS delivers temporary credentials to the EC2 app, which reads S3; the IAM role defines what those credentials allow.",
  "A developer asks AWS STS to assume the Prod role (its trust policy names the Dev account) and then reaches the Prod S3 bucket as that role.",
  "Staff sign in once to IAM Identity Center with MFA and receive a permission set in the Dev account and in the Prod account.",
  "The identity policy, the permissions boundary, and the SCP all feed one result: the effective permissions are what every layer allows.",
  "People use Identity Center, apps use roles, other accounts use AssumeRole, and limits come from boundaries and SCPs."
 ],
 "secnetapp": [
  "Users reach CloudFront (WAF and Shield), then an ALB and an EC2 instance; the ALB and the instance each carry a security group.",
  "A request enters the subnet through the network ACL (orange), then the security group (blue) lets it reach the EC2 instance.",
  "The admin reaches the private EC2 instance through Session Manager with IAM (top); the bastion host with port 22 open (bottom, dashed) is the older way.",
  "The private EC2 instance reaches S3 through a gateway endpoint and a service in another VPC through an interface endpoint powered by PrivateLink.",
  "Users send requests to ALB or CloudFront; the AWS WAF web ACL attached to it decides; allowed requests reach the app, blocked ones get a 403.",
  "A traffic flood is absorbed at CloudFront’s edge locations before the app; Shield Standard is automatic and Shield Advanced is an optional upgrade (dashed).",
  "Two pairs of alternatives: one layer or two layers for subnets and instances (left), and Shield Standard or Shield Advanced (right).",
  "Edge: WAF and Shield. VPC: security groups and network ACLs. Admin: Session Manager. Private paths: VPC endpoints."
 ],
 "secdata": [
  "Employee data splits into three jobs: protect it at rest (S3, RDS), in transit (TLS), and secrets such as passwords.",
  "Plain data goes into S3, which asks AWS KMS to protect the key, and is stored as encrypted data.",
  "Three key types in order of control: AWS owned, AWS managed (such as aws/s3), and customer managed; they are alternatives, not a chain.",
  "The S3 bucket is protected by encryption (SSE-S3 by default), Block Public Access with four settings, and Amazon Macie, which finds sensitive data.",
  "Object Lock needs Versioning; its two retention modes are alternatives: Governance (can be bypassed with permission) or Compliance (not even root).",
  "Users connect to ALB or CloudFront over HTTPS; ACM issues and renews the certificate attached to it before traffic reaches the app.",
  "The app’s IAM role fetches the password from Secrets Manager at runtime; Secrets Manager encrypts with KMS. The hard-coded password (dashed) is the pattern to avoid.",
  "At rest: KMS. S3: Block Public Access and Object Lock. In transit: ACM and TLS. Secrets: Secrets Manager."
 ],
 "secgovern": [
  "Our accounts raise three questions: who did what, what changed, and are there any threats.",
  "Organizations groups accounts into a Dev OU and a Prod OU, with one bill and tags on each account.",
  "An SCP on the Prod OU caps the Prod account; the management account is not limited by SCPs (dashed).",
  "Console, CLI, and SDK actions are recorded by CloudTrail; Event history keeps the past 90 days and a trail delivers to S3.",
  "Resources are recorded by AWS Config, checked against a rule, and noncompliant ones raise a notification.",
  "GuardDuty analyzes AWS logs and Macie finds sensitive data; both send findings to Security Hub CSPM for one view.",
  "Three different tools: Control Tower (landing zone), AWS Artifact (AWS reports), and Audit Manager (existing customers only); they are separate options.",
  "Who did what: CloudTrail. What changed: AWS Config. Threats: GuardDuty. Limits: Organizations and SCP."
 ],
 "resdecouple": [
  "Users upload to the web app, which calls the photo resizer and then the email sender, waiting for each reply in turn.",
  "A burst of uploads overloads the resizer (red) and the web app (red text) is stuck waiting; the email sender is never reached.",
  "Users reach the web app, which puts work in an Amazon SQS queue and replies at once; workers take the work at their own pace.",
  "The queue hides a received message while the worker is busy; a message that keeps failing (red arrow) moves to the dead-letter queue to inspect later.",
  "The web app publishes once to Amazon SNS; the topic pushes a copy to a resize queue, an audit queue, and an email.",
  "A source sends an event to an EventBridge classic bus; its rules send matching events to Target A or Target B.",
  "Standard queue (order may vary) and FIFO queue (strict order) are alternatives, pick one; a standard queue needs idempotent workers; stale work can be skipped.",
  "Buffer work: SQS. Broadcast: SNS. Route events: EventBridge. Orchestrate steps: Step Functions."
 ],
 "reshighavail": [
  "Users reach one EC2 instance and one RDS database, both in a single AZ (red): either one failing stops the service.",
  "Three parts in a chain at 99.99% each give about 99.97% (top); two independent copies at 99.9% each give about 99.9999% (bottom).",
  "Users reach an ALB that sends traffic to EC2 instances in AZ a and AZ b; Auto Scaling spreads the instances over both AZs.",
  "The ALB checks both instances; the unhealthy one (red) is bypassed, and if ELB health checks are turned on for the group, Auto Scaling launches a new healthy instance (bottom right).",
  "The app tier writes to the RDS primary in AZ a, which copies to a standby in AZ b; S3 stores objects across three or more AZs.",
  "Route 53 sends users to Region A and uses its health check to switch to Region B (dashed); both Regions use DynamoDB global tables.",
  "Three levels from left to right: Single AZ, Multi-AZ, and Multi-Region; each step to the right survives more failures (and, as the text explains, costs more).",
  "ALB with Auto Scaling for the web tier, RDS Multi-AZ for data, Route 53 for DNS failover, and S3 for durable objects."
 ],
 "resdr": [
  "Users reach the app and database, both in Region A; a red Disaster block (Region lost) hits the database.",
  "A timeline from the last backup to the disaster to the service coming back; RPO sits between the first two and RTO between the last two.",
  "The database feeds AWS Backup, which stores backups in a vault in Region A and a copy in a vault in Region B.",
  "Region A runs EC2 and RDS; Region B has a running RDS copy (replicated) and a grey, switched-off EC2; Switch on starts it.",
  "A source server replicates continuously into the AWS DRS staging area, and a recovery server is launched on demand.",
  "Users reach Route 53, which sends traffic to the full-size copy in Region A; the scaled-down copy in Region B can take traffic, and its database receives replicated data.",
  "Users reach Route 53, which sends traffic to both Region A and Region B; both use a DynamoDB global table.",
  "Four levels from left to right: backup and restore, pilot light, warm standby, and active/active; each step to the right costs more and recovers faster.",
  "Objectives (RTO and RPO), backups (AWS Backup), strategy (cost versus speed), and servers (AWS DRS)."
 ],
 "resserverless": [
  "Users reach API Gateway (the front door), which calls Lambda, which stores records in DynamoDB.",
  "Many users reach API Gateway, which calls three parallel Lambda copies that all use one DynamoDB table across three AZs.",
  "An upload to an S3 bucket starts Lambda, which writes a thumbnail to a different bucket and a record to DynamoDB.",
  "The web app puts work in an SQS queue; Lambda polls the queue; messages that keep failing (red arrow) go to the dead-letter queue.",
  "A Step Functions state machine (top) runs a validate step, a resize step, and a notify step in order.",
  "Lambda for short event work and Fargate for long-running work are alternatives, pick one.",
  "Four trade-offs: cold start, time limit, throttling, and stateless code that is safe to repeat.",
  "Triggers, Lambda code, DynamoDB data, and a Step Functions workflow make up the serverless design."
 ],
 "perfcompute": [
  "Many users reach one EC2 instance (red) that is overloaded; CloudWatch shows high CPU (red text).",
  "Four EC2 families, each fitted to a bottleneck: general purpose (balanced), compute optimized (CPU), memory optimized (memory) and storage optimized (disk).",
  "Three options side by side: burstable T instances running on CPU credits, fixed performance instances, and Graviton instances.",
  "Four compute options: Lambda for short event-driven work, ECS with Fargate for containers without servers, EKS for Kubernetes, and EC2 for full control.",
  "CloudWatch reports the group’s average CPU, a target tracking policy compares it with the target, and Auto Scaling adds or removes EC2 instances.",
  "Reactive, scheduled and predictive scaling side by side: reacting now, acting at known times, or forecasting from history.",
  "Concurrency is requests per second times seconds; reserved concurrency guarantees and caps it, and provisioned concurrency pre-initializes environments.",
  "CloudWatch metrics feed Compute Optimizer, which recommends a right-sized EC2 instance (green) in place of the oversized one (grey).",
  "Four habits: pick the hardware, pick the runtime, scale with Auto Scaling, and right-size with Compute Optimizer."
 ],
 "perfdata": [
  "Users reach the web app, which sends heavy traffic to one RDS database; the database (red) is busy with reads.",
  "Four storage choices: EBS for block storage on one instance, EFS for shared files, S3 for objects, and FSx for Windows over SMB.",
  "The web app writes to the primary and reads from a replica; the primary copies to the replica and to a Multi-AZ standby that does not serve reads (grey).",
  "Four choices: Aurora with a shared volume, DynamoDB on-demand as the recommended default, DynamoDB provisioned for steady load, and a partition key that spreads load.",
  "The web app asks ElastiCache first and reads RDS on a miss; for DynamoDB, the app asks DAX first and reads DynamoDB on a miss.",
  "App events go to Kinesis Data Streams for your own consumer, or to Amazon Data Firehose, which delivers to S3 in buffered batches.",
  "Raw .csv in S3 is transformed by Glue into Parquet in S3; Athena queries it, and Lake Formation (top) controls who can see which data.",
  "On-premises files travel through a DataSync copy job to S3; an on-premises app reaches S3 through Storage Gateway, which keeps a local cache. For databases, AWS DMS replicates ongoing changes (not drawn).",
  "Four habits: match the store, offload reads, ingest streams, and move, transform and query data."
 ],
 "perfedge": [
  "Users reach an EC2 instance in one Region, with S3 behind it; the red label marks that the Region is far from the users.",
  "Users reach CloudFront edge caches, which fetch from an S3 origin or an ALB origin on a cache miss.",
  "Users reach Global Accelerator, which has two static IPs and sends traffic to an ALB in Region A or an NLB in Region B.",
  "Four Route 53 routing policies as separate options: Latency, Geolocation, Weighted, and Failover.",
  "The office network reaches the VPC by a Site-to-Site VPN (IPsec over the internet) or by Direct Connect (dedicated link); the dashed line shows they are two options.",
  "A Transit Gateway hub joins three VPCs and the on-premises network, which connects over VPN or Direct Connect.",
  "Users upload to a nearby edge location, which carries the data to the S3 bucket through its accelerate endpoint.",
  "An EC2 instance in a private subnet reaches S3 either through a NAT gateway (top) or through a gateway endpoint (bottom).",
  "Cache near users: CloudFront. Fast path and static IPs: Global Accelerator. Pick by policy: Route 53. Link networks: VPN, Direct Connect, and Transit Gateway."
 ],
 "costoptimize": [
  "Four areas of cost for the directory app: storage, compute, database, and network.",
  "Objects move from S3 Standard to Standard-IA, then to Glacier Flexible Retrieval, and are finally deleted by an expiration action.",
  "Four purchase options for EC2 from left to right: On-Demand, Savings Plans, Reserved Instances, and Spot.",
  "Compute Optimizer advises on the EC2 size, Auto Scaling follows demand, and Lambda (dashed) is the pay-per-use alternative.",
  "Four database cost options: DynamoDB on-demand, DynamoDB provisioned, Aurora Serverless v2, and a Reserved DB instance.",
  "An EC2 instance reaches the internet through a NAT gateway (per hour and per GB) and reaches S3 through a gateway endpoint (no extra charge).",
  "Pricing Calculator before building, Cost Explorer for past and forecast spend, and Anomaly Detection for odd spend alerts.",
  "A tag on an EC2 instance flows to a cost allocation tag and Cost Explorer (top); AWS Budgets sends alerts through SNS or email (bottom).",
  "Storage lifecycle, compute purchase options, database capacity mode, and network endpoints are the four levers."
 ],
 "sdcapstone": [
  "Users reach the Directory app; four requirements sit beside it: Monday peak, 99.9%, one Region, and a spend cap.",
  "Four stages from left to right: requirements, pillars, architecture, and review.",
  "Five pillars, each with its decision: Security with private subnets, Reliability with Multi-AZ, Performance with cache and scaling, Cost with right-sizing, Operations with CloudWatch.",
  "An internet gateway, then public subnets, private app subnets, and private data subnets, each spread over two AZs.",
  "Users reach an ALB in the public subnets; it sends traffic to EC2 instances in AZ a and AZ b, and Auto Scaling manages them with target tracking.",
  "The app tier writes to the RDS primary in AZ a, which copies to the standby in AZ b; a KMS key (dashed line) encrypts the database.",
  "Users reach CloudFront, which fetches files from a private S3 bucket and dynamic pages from the ALB.",
  "EC2 and RDS send metrics to CloudWatch, which raises an alarm that sends an email through SNS.",
  "Three columns, each with a gain in the top row and its cost below it: Multi-AZ and a second copy, private subnets and a NAT gateway per AZ, Auto Scaling and spare capacity.",
  "Six pillars reviewed: security, performance, and operations are met (marked ok); reliability, cost, and sustainability show risks (marked bad).",
  "Users reach CloudFront, which serves S3 and the ALB; the ALB feeds EC2 with Auto Scaling, which uses RDS Multi-AZ; CloudWatch watches the EC2 tier (dashed line)."
 ]
}};
