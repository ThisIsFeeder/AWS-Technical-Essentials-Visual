/* AWS Technical Essentials — data/exam/course.js
   Course mock exam: 40 questions, 60 minutes, pass mark 70%. Loaded on demand the first time the Mock exam tab is opened.
   All 40 questions are final and original, each verified against the official AWS documentation (ref). Fields: m = module
   index (0-6), ok = index of the correct option (0-3), ref = official AWS documentation (https). Option order is shuffled
   on every attempt (js/exam.js). Khmer text needs review by a native speaker. */
window.COURSEEXAM = {
  id: 'course', minutes: 60, pass: 70,
  modules: [{ m: 0, n: 8 }, { m: 1, n: 9 }, { m: 2, n: 4 }, { m: 3, n: 5 }, { m: 4, n: 5 }, { m: 5, n: 7 }, { m: 6, n: 2 }],
  q: [
   {
    "id": "x1-01",
    "m": 0,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    "en": {
     "q": "A clinic must keep its patient records database in its own building because of a local regulation, but it wants its public booking website to run on AWS and talk to that database. Which deployment model describes this?",
     "o": [
      "Cloud-based deployment, with every component running in AWS",
      "On-premises deployment, with all resources in its own facility",
      "Hybrid deployment, linking AWS resources with on-site systems",
      "Multi-Region deployment, copying the database into several AWS Regions"
     ],
     "e": "A hybrid deployment connects cloud-based resources with existing resources that are not in the cloud, which fits a database that must stay on site while the website runs in AWS. A fully cloud-based deployment would move the records into AWS, which the regulation rules out here."
    },
    "km": {
     "q": "គ្លីនិកមួយត្រូវរក្សាមូលដ្ឋានទិន្នន័យកំណត់ត្រាអ្នកជំងឺនៅក្នុងអគាររបស់ខ្លួន ដោយសារបទប្បញ្ញត្តិក្នុងស្រុក ប៉ុន្តែចង់ឱ្យគេហទំព័រកក់ម៉ោងសាធារណៈដំណើរការលើ AWS ហើយតភ្ជាប់ទៅមូលដ្ឋានទិន្នន័យនោះ។ តើគំរូ deployment មួយណាពណ៌នាករណីនេះ?",
     "o": [
      "Cloud-based deployment ដែលគ្រប់ផ្នែកទាំងអស់ដំណើរការក្នុង AWS",
      "On-premises deployment ដែលធនធានទាំងអស់នៅក្នុងទីតាំងផ្ទាល់ខ្លួន",
      "Hybrid deployment ដែលតភ្ជាប់ធនធាន AWS ជាមួយប្រព័ន្ធនៅទីតាំង",
      "Multi-Region deployment ដែលចម្លងមូលដ្ឋានទិន្នន័យទៅ AWS Region ច្រើន"
     ],
     "e": "Hybrid deployment តភ្ជាប់ធនធានលើ cloud ជាមួយធនធានដែលមានស្រាប់ ដែលមិននៅលើ cloud ដូច្នេះសមនឹងមូលដ្ឋានទិន្នន័យដែលត្រូវនៅទីតាំង ខណៈគេហទំព័រដំណើរការក្នុង AWS។ Cloud-based deployment ពេញលេញនឹងផ្លាស់ទីកំណត់ត្រាទៅ AWS ដែលបទប្បញ្ញត្តិហាមឃាត់ក្នុងករណីនេះ។"
    }
   },
   {
    "id": "x1-02",
    "m": 0,
    "ok": 0,
    "ref": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html",
    "en": {
     "q": "A company must keep customer data inside Germany by law. The Europe (Ireland) Region is cheaper for its workload, and every service it needs is available there. Which factor should decide the Region?",
     "o": [
      "Compliance and data governance, so it chooses a Region whose geography is Germany",
      "Cost, so it chooses Europe (Ireland) because the same resources are cheaper",
      "Service availability, so it chooses the Region that launched the most services",
      "Latency, so it chooses the Region its staff can reach fastest from the office"
     ],
     "e": "Legal requirements about where data may live come first: a Region whose geography is Germany keeps the data in the country, while price, latency and service choice only matter among Regions that are allowed. Choosing Europe (Ireland) to save money would break the law even though it works technically."
    },
    "km": {
     "q": "ក្រុមហ៊ុនមួយត្រូវរក្សាទិន្នន័យអតិថិជននៅក្នុងប្រទេសអាល្លឺម៉ង់តាមច្បាប់។ Region Europe (Ireland) មានតម្លៃថោកជាងសម្រាប់ workload របស់ខ្លួន ហើយសេវាដែលត្រូវការទាំងអស់មាននៅទីនោះ។ តើកត្តាមួយណាគួរកំណត់ការជ្រើសរើស Region?",
     "o": [
      "ការអនុលោមតាមច្បាប់ ដូច្នេះត្រូវជ្រើស Region ដែលស្ថិតនៅអាល្លឺម៉ង់",
      "តម្លៃ ដូច្នេះជ្រើស Europe (Ireland) ព្រោះធនធានដូចគ្នាថោកជាង",
      "ភាពមានសេវា ដូច្នេះជ្រើស Region ដែលបានចេញសេវាច្រើនជាងគេ",
      "latency ដូច្នេះជ្រើស Region ដែលបុគ្គលិកអាចភ្ជាប់បានលឿនជាងគេពីការិយាល័យ"
     ],
     "e": "តម្រូវការច្បាប់អំពីកន្លែងដែលទិន្នន័យអាចស្ថិតនៅ ត្រូវមកមុន៖ Region ដែលស្ថិតនៅអាល្លឺម៉ង់រក្សាទិន្នន័យក្នុងប្រទេស រីឯតម្លៃ latency និងជម្រើសសេវាសំខាន់តែក្នុងចំណោម Region ដែលត្រូវបានអនុញ្ញាត។ ការជ្រើស Europe (Ireland) ដើម្បីសន្សំថ្លៃនឹងល្មើសច្បាប់ ទោះបីវាដំណើរការបានតាមបច្ចេកទេសក៏ដោយ។"
    }
   },
   {
    "id": "x1-03",
    "m": 0,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html",
    "en": {
     "q": "Staff at branch offices on several continents say employee profile photos load slowly, because the photos are served from one Amazon S3 bucket in a single Region. Which AWS service delivers the photos faster by serving cached copies close to each viewer?",
     "o": [
      "Elastic Load Balancing, which spreads requests across several targets",
      "Amazon RDS, with a read replica in each office",
      "AWS Lambda, which runs a function near each office",
      "Amazon CloudFront, which caches content at edge locations"
     ],
     "e": "Amazon CloudFront delivers content through a worldwide network of edge locations and serves a cached copy from the one with the lowest latency, fetching from the S3 origin only on a cache miss. Elastic Load Balancing distributes traffic among targets but does not cache photos or bring them closer to viewers."
    },
    "km": {
     "q": "បុគ្គលិកនៅសាខាក្នុងទ្វីបជាច្រើនរាយការណ៍ថា រូបថតប្រវត្តិរូបបុគ្គលិកផ្ទុកយឺត ពីព្រោះរូបថតត្រូវបានបម្រើពី Amazon S3 bucket តែមួយក្នុង Region តែមួយ។ តើសេវា AWS មួយណាផ្តល់រូបថតបានលឿនជាងមុន ដោយបម្រើច្បាប់ចម្លងដែលបានរក្សាទុក (cache) ជិតអ្នកមើលម្នាក់ៗ?",
     "o": [
      "Elastic Load Balancing ដែលបែងចែកសំណើទៅ target ច្រើន",
      "Amazon RDS ជាមួយ read replica នៅគ្រប់ការិយាល័យ",
      "AWS Lambda ដែលដំណើរការ function ជិតការិយាល័យនីមួយៗ",
      "Amazon CloudFront ដែល cache មាតិកានៅ edge location"
     ],
     "e": "Amazon CloudFront ផ្តល់មាតិកាតាមបណ្តាញ edge location ទូទាំងពិភពលោក ហើយបម្រើច្បាប់ចម្លងដែល cache ពី edge location ដែលមាន latency ទាបបំផុត ទាញពី S3 origin តែពេលមិនមានក្នុង cache (cache miss) ប៉ុណ្ណោះ។ Elastic Load Balancing ចែកចាយចរាចរណ៍ទៅ target ផ្សេងៗ ប៉ុន្តែមិន cache រូបថត ឬនាំរូបថតមកជិតអ្នកមើលទេ។"
    }
   },
   {
    "id": "x1-04",
    "m": 0,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html",
    "en": {
     "q": "A developer writes custom code that sends raw HTTPS requests straight to an AWS service API, without using an AWS SDK or the CLI. Every request is rejected as unauthenticated. What is missing?",
     "o": [
      "An Elastic IP address on the machine that sends the requests",
      "A Signature Version 4 signature added to each request",
      "An SSH key pair attached to the HTTPS connection",
      "An allow rule in a security group for the AWS API endpoint"
     ],
     "e": "Authentication information in an AWS API request must include a signature; SigV4 calculates it from your credentials and adds it to the Authorization header, and AWS rejects requests whose signature does not verify. The SDKs and CLI do this for you, so hand-written requests must add it themselves. An Elastic IP address does not authenticate a caller."
    },
    "km": {
     "q": "អ្នកអភិវឌ្ឍន៍ម្នាក់សរសេរកូដផ្ទាល់ខ្លួនដែលផ្ញើសំណើ HTTPS ដើមទៅ API របស់សេវា AWS ដោយផ្ទាល់ ដោយមិនប្រើ AWS SDK ឬ CLI ទេ។ សំណើនីមួយៗត្រូវបានបដិសេធថាមិនបានផ្ទៀងផ្ទាត់អត្តសញ្ញាណ។ តើខ្វះអ្វី?",
     "o": [
      "Elastic IP address លើម៉ាស៊ីនដែលផ្ញើសំណើ",
      "signature តាម Signature Version 4 ដែលបន្ថែមទៅសំណើនីមួយៗ",
      "SSH key pair ភ្ជាប់ជាមួយការតភ្ជាប់ HTTPS",
      "ច្បាប់អនុញ្ញាតក្នុង security group សម្រាប់ endpoint របស់ AWS API"
     ],
     "e": "ព័ត៌មានផ្ទៀងផ្ទាត់អត្តសញ្ញាណក្នុងសំណើ AWS API ត្រូវតែមាន signature។ SigV4 គណនាវាពី credentials របស់អ្នក ហើយបន្ថែមក្នុង header Authorization រីឯ AWS បដិសេធសំណើដែល signature មិនត្រូវគ្នា។ SDK និង CLI ធ្វើជំហាននេះឱ្យអ្នក ដូច្នេះសំណើដែលសរសេរដោយដៃត្រូវបន្ថែមវាដោយខ្លួនឯង។ Elastic IP address មិនផ្ទៀងផ្ទាត់អត្តសញ្ញាណអ្នកហៅទេ។"
    }
   },
   {
    "id": "x1-05",
    "m": 0,
    "ok": 0,
    "ref": "https://aws.amazon.com/compliance/shared-responsibility-model/",
    "en": {
     "q": "A critical vulnerability is announced in the Linux operating system inside the AMI that your EC2 web servers were launched from. Who is responsible for patching it?",
     "o": [
      "Your team, because it manages the guest operating system on its EC2 instances",
      "AWS, because it patches every operating system that runs in the cloud",
      "AWS, because its hypervisor update also updates the operating systems of the instances",
      "The AMI publisher, who must release a new image before any instance can be patched"
     ],
     "e": "For Amazon EC2, where you manage the guest operating system, customers are responsible for updates and security patches to that operating system and their applications, while AWS protects the infrastructure underneath. AWS protecting its infrastructure does not patch the software running inside your instances."
    },
    "km": {
     "q": "មានការប្រកាសភាពងាយរងគ្រោះធ្ងន់ធ្ងរមួយក្នុងប្រព័ន្ធប្រតិបត្តិការ Linux នៅក្នុង AMI ដែលម៉ាស៊ីនមេគេហទំព័រ EC2 របស់អ្នកត្រូវបាន launch ពីវា។ តើនរណាទទួលខុសត្រូវក្នុងការ patch វា?",
     "o": [
      "ក្រុមរបស់អ្នក ព្រោះក្រុមគ្រប់គ្រង guest operating system លើ EC2 instance របស់ខ្លួន",
      "AWS ព្រោះ AWS ធ្វើ patch គ្រប់ប្រព័ន្ធប្រតិបត្តិការដែលដំណើរការលើ cloud",
      "AWS ព្រោះការធ្វើបច្ចុប្បន្នភាព hypervisor ក៏ធ្វើបច្ចុប្បន្នភាពប្រព័ន្ធប្រតិបត្តិការរបស់ instance ដែរ",
      "អ្នកផ្សព្វផ្សាយ AMI ដែលត្រូវចេញ image ថ្មី មុនពេលអាច patch instance បាន"
     ],
     "e": "សម្រាប់ Amazon EC2 ដែលអ្នកគ្រប់គ្រង guest operating system អតិថិជនទទួលខុសត្រូវលើបច្ចុប្បន្នភាព និង security patch នៃប្រព័ន្ធប្រតិបត្តិការនោះ និងកម្មវិធីរបស់ខ្លួន ចំណែក AWS ការពារហេដ្ឋារចនាសម្ព័ន្ធនៅខាងក្រោម។ ការការពារហេដ្ឋារចនាសម្ព័ន្ធរបស់ AWS មិនធ្វើ patch កម្មវិធីដែលដំណើរការក្នុង instance របស់អ្នកទេ។"
    }
   },
   {
    "id": "x1-06",
    "m": 0,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-tasks.html",
    "en": {
     "q": "The only IAM administrator in an account accidentally removes their own permissions and can no longer manage any policy. Which action restores access?",
     "o": [
      "Ask another IAM user in the account who has read-only permissions to edit the policy",
      "Use the administrator's access keys from the AWS CLI instead of the console",
      "Sign in as the account root user and fix the IAM policies",
      "Create a new IAM group and add the administrator to it"
     ],
     "e": "Restoring IAM user permissions is a task that needs root user credentials: when the only administrator revokes their own access, nobody else in the account can edit policies, so you sign in as the root user to fix them. The administrator's access keys carry the very same missing permissions, so they do not help."
    },
    "km": {
     "q": "អ្នកគ្រប់គ្រង IAM តែម្នាក់គត់ក្នុងគណនីបានដកសិទ្ធិរបស់ខ្លួនដោយចៃដន្យ ហើយលែងអាចគ្រប់គ្រង policy ណាមួយបាន។ តើសកម្មភាពមួយណាស្តារការចូលប្រើឡើងវិញ?",
     "o": [
      "សុំ IAM user ផ្សេងក្នុងគណនីដែលមានសិទ្ធិអានតែប៉ុណ្ណោះ ឱ្យកែ policy",
      "ប្រើ access keys របស់អ្នកគ្រប់គ្រងតាម AWS CLI ជំនួសកុងសូល",
      "ចូលជា root user របស់គណនី ហើយកែ IAM policy",
      "បង្កើត IAM group ថ្មី ហើយបន្ថែមអ្នកគ្រប់គ្រងចូលក្នុងវា"
     ],
     "e": "ការស្តារសិទ្ធិ IAM user ជាកិច្ចការដែលត្រូវការ root user credentials៖ ពេលអ្នកគ្រប់គ្រងតែម្នាក់គត់ដកសិទ្ធិខ្លួនឯង គ្មាននរណាក្នុងគណនីអាចកែ policy បានទេ ដូច្នេះត្រូវចូលជា root user ដើម្បីជួសជុល។ Access keys របស់អ្នកគ្រប់គ្រងមានសិទ្ធិដែលបាត់ដូចគ្នា ដូច្នេះមិនជួយអ្វីទេ។"
    }
   },
   {
    "id": "x1-07",
    "m": 0,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html",
    "en": {
     "q": "Why is giving an application on Amazon EC2 an IAM role safer than putting an IAM user's access key in its configuration file?",
     "o": [
      "The role has no permissions of its own, so a leaked credential could never be used",
      "AWS permanently binds role credentials to the instance's IP address, so they cannot be reused elsewhere",
      "The role removes the need for any IAM policy on the instance",
      "The role issues temporary AWS STS credentials that expire, so a leaked copy stops working"
     ],
     "e": "A role gives the application temporary security credentials generated by AWS STS, which expire on their own, so nothing long-lived has to be stored or distributed and a leaked copy has a limited lifetime. A role still needs permissions policies, and its credentials are not locked to an IP address, so those reasons are wrong."
    },
    "km": {
     "q": "ហេតុអ្វីបានជាការផ្តល់ IAM role ដល់កម្មវិធីលើ Amazon EC2 មានសុវត្ថិភាពជាងការដាក់ access key របស់ IAM user ក្នុងឯកសារកំណត់រចនាសម្ព័ន្ធ?",
     "o": [
      "role មិនមានសិទ្ធិផ្ទាល់ខ្លួន ដូច្នេះ credential ដែលលេចធ្លាយមិនអាចប្រើបានទេ",
      "AWS ចងភ្ជាប់ credentials របស់ role ជាមួយ IP address របស់ instance ជាអចិន្ត្រៃយ៍ ដូច្នេះមិនអាចយកទៅប្រើកន្លែងផ្សេងបាន",
      "role លុបបំបាត់តម្រូវការ IAM policy ណាមួយលើ instance",
      "role ផ្តល់ credentials បណ្តោះអាសន្នពី AWS STS ដែលផុតកំណត់ដោយស្វ័យប្រវត្តិ ដូច្នេះច្បាប់ចម្លងដែលលេចធ្លាយឈប់ដំណើរការ"
     ],
     "e": "role ផ្តល់ឱ្យកម្មវិធីនូវ credentials សុវត្ថិភាពបណ្តោះអាសន្នដែលបង្កើតដោយ AWS STS ហើយវាផុតកំណត់ដោយខ្លួនឯង ដូច្នេះមិនចាំបាច់រក្សាទុក ឬចែកចាយអ្វីដែលមានអាយុវែង ហើយច្បាប់ចម្លងដែលលេចធ្លាយមានអាយុកាលកំណត់។ role នៅតែត្រូវការ permissions policy ហើយ credentials របស់វាមិនត្រូវបានចងជាប់នឹង IP address ទេ ដូច្នេះហេតុផលទាំងនោះមិនត្រឹមត្រូវ។"
    }
   },
   {
    "id": "x1-08",
    "m": 0,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html",
    "en": {
     "q": "An IAM user belongs to a group whose only policy allows ec2:StartInstances on all instances. The user now calls ec2:TerminateInstances. No other policy applies. What is the result?",
     "o": [
      "Allowed, because anyone who may start an instance may also stop or end it",
      "Denied, because requests are denied unless a policy explicitly allows the action",
      "Allowed, because no policy attached to the user explicitly denies TerminateInstances",
      "Denied, but only because an explicit Deny statement is attached to the group"
     ],
     "e": "By default every request is implicitly denied, and an action is allowed only when a policy explicitly allows it; the group policy allows StartInstances and nothing else. A missing Deny statement does not grant access, which is the tempting mistake here."
    },
    "km": {
     "q": "IAM user ម្នាក់ជាសមាជិកនៃ group ដែល policy តែមួយគត់អនុញ្ញាត ec2:StartInstances លើ instance ទាំងអស់។ ឥឡូវនេះ user នោះហៅ ec2:TerminateInstances។ គ្មាន policy ផ្សេងទៀតអនុវត្តទេ។ តើលទ្ធផលជាអ្វី?",
     "o": [
      "អនុញ្ញាត ព្រោះអ្នកដែលអាចចាប់ផ្តើម instance ក៏អាច stop ឬបញ្ចប់វាបានដែរ",
      "បដិសេធ ព្រោះសំណើត្រូវបានបដិសេធ លុះត្រាតែ policy អនុញ្ញាតសកម្មភាពនោះយ៉ាងច្បាស់លាស់",
      "អនុញ្ញាត ព្រោះគ្មាន policy ណាមួយដែលភ្ជាប់នឹងអ្នកប្រើបដិសេធ TerminateInstances យ៉ាងច្បាស់លាស់",
      "បដិសេធ ប៉ុន្តែដោយសារតែមាន Deny statement ច្បាស់លាស់ភ្ជាប់នឹង group ប៉ុណ្ណោះ"
     ],
     "e": "តាមលំនាំដើម គ្រប់សំណើត្រូវបានបដិសេធដោយ implicit deny ហើយសកម្មភាពមួយត្រូវបានអនុញ្ញាតលុះត្រាតែ policy អនុញ្ញាតវាយ៉ាងច្បាស់លាស់ ចំណែក policy របស់ group អនុញ្ញាតតែ StartInstances ប៉ុណ្ណោះ។ ការគ្មាន statement Deny មិនផ្តល់សិទ្ធិទេ ដែលជាកំហុសដែលងាយច្រឡំនៅទីនេះ។"
    }
   },
   {
    "id": "x2-01",
    "m": 1,
    "ok": 0,
    "ref": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html",
    "en": {
     "q": "A team stops its EBS-backed test instance every evening. After each morning start, the DNS record that points to the instance's public IPv4 address no longer works. What explains this, and what keeps the address stable?",
     "o": [
      "The automatically assigned public IPv4 address is replaced on start; an Elastic IP address keeps it fixed",
      "The private IPv4 address changes on every start; reserving it in the security group keeps the address fixed",
      "Stopping the instance deletes its EBS root volume; attaching a larger volume afterwards keeps the address fixed",
      "Stopping the instance removes it from its subnet; adding it back to the same subnet keeps the address fixed"
     ],
     "e": "When you stop and start an instance it gets a new public IPv4 address unless an Elastic IP address is associated, and the Elastic IP stays associated across stop and start. The private IPv4 address is kept and the EBS root volume is preserved, so those are not the cause."
    },
    "km": {
     "q": "ក្រុមមួយ stop instance សាកល្បងដែលប្រើ EBS រាល់ល្ងាច។ ក្រោយ start វាម្តងទៀតរាល់ព្រឹក DNS record ដែលចង្អុលទៅ public IPv4 address របស់ instance លែងដំណើរការ។ តើអ្វីពន្យល់រឿងនេះ ហើយអ្វីធ្វើឱ្យ address នៅស្ថិតស្ថេរ?",
     "o": [
      "public IPv4 address ដែលកំណត់ស្វ័យប្រវត្តិត្រូវបានជំនួសពេល start Elastic IP ធ្វើឱ្យវាថេរ",
      "private IPv4 address ប្តូររាល់ពេល start ការកក់វាក្នុង security group ធ្វើឱ្យ address ថេរ",
      "ការ stop instance លុប EBS root volume ការភ្ជាប់ volume ធំជាងបន្ទាប់មកធ្វើឱ្យ address ថេរ",
      "ការ stop instance ដក instance ចេញពី subnet ការបន្ថែមវាចូល subnet ដដែលវិញធ្វើឱ្យ address ថេរ"
     ],
     "e": "ពេល stop រួច start instance វានឹងទទួល public IPv4 address ថ្មី លុះត្រាតែមាន Elastic IP address ភ្ជាប់ ហើយ Elastic IP នៅភ្ជាប់ជាប់ជានិច្ចក្នុងអំឡុង stop និង start។ private IPv4 address ត្រូវបានរក្សា ហើយ EBS root volume ត្រូវបានរក្សាទុក ដូច្នេះវាមិនមែនជាមូលហេតុទេ។"
    }
   },
   {
    "id": "x2-02",
    "m": 1,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html",
    "en": {
     "q": "A nightly job generates thumbnails for thousands of photos. It splits into small pieces that can run at any time overnight, and a failed piece is simply retried. The team wants the lowest EC2 cost for this work. Which purchasing option fits?",
     "o": [
      "Savings Plans, with a 1-year commitment to a consistent hourly spend",
      "Spot Instances, which use unused capacity and tolerate being interrupted",
      "Dedicated Hosts, with a whole physical server reserved for the job",
      "On-Demand Instances, paid per second with no commitment and no discount"
     ],
     "e": "Spot Instances use unused EC2 capacity at a significantly lower cost and are a cost-effective choice when the work is flexible about timing and can be interrupted, which describes retryable batch pieces. Savings Plans suit steady usage that you can commit to for 1 or 3 years, not an occasional job."
    },
    "km": {
     "q": "ការងារពេលយប់មួយបង្កើតរូបភាពតូច (thumbnail) សម្រាប់រូបថតរាប់ពាន់សន្លឹក។ វាបំបែកជាបំណែកតូចៗដែលអាចដំណើរការនៅម៉ោងណាក៏បានពេលយប់ ហើយបំណែកណាបរាជ័យគ្រាន់តែព្យាយាមម្តងទៀត។ ក្រុមចង់បានតម្លៃ EC2 ទាបបំផុតសម្រាប់ការងារនេះ។ តើជម្រើសទិញមួយណាសមស្រប?",
     "o": [
      "Savings Plans ដោយសន្យាចំណាយថេរក្នុងមួយម៉ោងរយៈពេល 1 ឆ្នាំ",
      "Spot Instances ដែលប្រើសមត្ថភាពបម្រុងទុក ហើយអាចត្រូវបានរំខាន",
      "Dedicated Hosts ដោយកក់ម៉ាស៊ីនរូបវន្តទាំងមូលសម្រាប់ការងារ",
      "On-Demand Instances បង់ជាវិនាទី ដោយគ្មានការសន្យា និងគ្មានការបញ្ចុះតម្លៃ"
     ],
     "e": "Spot Instances ប្រើសមត្ថភាព EC2 ដែលមិនបានប្រើ ក្នុងតម្លៃទាបជាងច្រើន ហើយជាជម្រើសសន្សំថ្លៃ ពេលការងារអាចបត់បែនពេលវេលា និងអាចត្រូវបានរំខាន ដែលត្រូវនឹងបំណែកបាច់ដែលអាចព្យាយាមម្តងទៀត។ Savings Plans សមនឹងការប្រើប្រាស់ថេរដែលអ្នកអាចសន្យារយៈពេល 1 ឬ 3 ឆ្នាំ មិនមែនការងារដែលកើតមានម្តងម្កាលទេ។"
    }
   },
   {
    "id": "x2-03",
    "m": 1,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html",
    "en": {
     "q": "An engineer stops an EBS-backed Linux instance, edits its user data to install an extra package, and starts it again. The package is not installed. Why?",
     "o": [
      "User data can only be changed while the instance is running, never while it is stopped",
      "The edited user data must first be baked into a new AMI before the instance is allowed to run it",
      "By default, user data runs only during the boot cycle of the first launch",
      "User data runs only if the instance was launched with a key pair"
     ],
     "e": "By default, user data scripts and cloud-init directives run only during the boot cycle when you first launch an instance. Updating the user data of a stopped instance changes the stored attribute, but the new script does not run on the next start unless the instance is configured to run user data on every start. A key pair is unrelated."
    },
    "km": {
     "q": "វិស្វករម្នាក់ stop Linux instance ដែលប្រើ EBS កែ user data របស់វាដើម្បីដំឡើងកញ្ចប់បន្ថែម ហើយ start វាម្តងទៀត។ កញ្ចប់នោះមិនត្រូវបានដំឡើងទេ។ ហេតុអ្វី?",
     "o": [
      "អាចផ្លាស់ប្តូរ user data បានតែពេល instance កំពុងដំណើរការ មិនមែនពេលវា stop ទេ",
      "ត្រូវដាក់ user data ដែលបានកែចូលក្នុង AMI ថ្មីជាមុនសិន ទើប instance អនុញ្ញាតឱ្យវាដំណើរការបាន",
      "តាមលំនាំដើម user data ដំណើរការតែក្នុងវដ្ត boot នៃការ launch ដំបូងប៉ុណ្ណោះ",
      "user data ដំណើរការតែពេល instance ត្រូវបាន launch ជាមួយ key pair"
     ],
     "e": "តាមលំនាំដើម script និង cloud-init directive របស់ user data ដំណើរការតែក្នុងវដ្ត boot ពេលអ្នក launch instance ជាលើកដំបូង។ ការកែ user data របស់ instance ដែលបាន stop ផ្លាស់ប្តូរតែតម្លៃដែលបានរក្សាទុក ហើយ script ថ្មីមិនដំណើរការពេល start បន្ទាប់ទេ លុះត្រាតែកំណត់ instance ឱ្យដំណើរការ user data រាល់ពេល start។ key pair មិនពាក់ព័ន្ធទេ។"
    }
   },
   {
    "id": "x2-04",
    "m": 1,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html",
    "en": {
     "q": "A security policy forbids opening inbound SSH ports and running bastion hosts, yet administrators must still get a shell on private EC2 instances, with access controlled through IAM. Which approach fits?",
     "o": [
      "Create one shared key pair and give the private key to every administrator",
      "Place a bastion host in a public subnet and allow port 22 only from the office",
      "Attach a public Elastic IP address to each instance and restrict port 22 in its security group",
      "Use AWS Systems Manager Session Manager with the SSM Agent and an IAM role on each instance"
     ],
     "e": "Session Manager gives a browser or CLI shell without open inbound ports, bastion hosts or SSH keys; access is granted through IAM policies, and the instance needs the SSM Agent and permissions. A bastion host or key pair still depends on exposed SSH ports, which this policy forbids."
    },
    "km": {
     "q": "គោលការណ៍សុវត្ថិភាពហាមបើក inbound SSH port និងដំណើរការ bastion host ប៉ុន្តែអ្នកគ្រប់គ្រងនៅតែត្រូវការ shell លើ EC2 instance ឯកជន ដោយគ្រប់គ្រងការចូលតាម IAM។ តើវិធីណាសមស្រប?",
     "o": [
      "បង្កើត key pair រួមតែមួយ ហើយឱ្យ private key ដល់អ្នកគ្រប់គ្រងម្នាក់ៗ",
      "ដាក់ bastion host ក្នុង public subnet ហើយអនុញ្ញាត port 22 ពីការិយាល័យតែប៉ុណ្ណោះ",
      "ភ្ជាប់ Elastic IP សាធារណៈទៅ instance នីមួយៗ ហើយកំហិត port 22 ក្នុង security group របស់វា",
      "ប្រើ AWS Systems Manager Session Manager ជាមួយ SSM Agent និង IAM role លើ instance"
     ],
     "e": "Session Manager ផ្តល់ shell តាមកម្មវិធីរុករក ឬ CLI ដោយមិនចាំបាច់បើក inbound port មិនចាំបាច់មាន bastion host ឬ SSH key ទេ ការចូលប្រើត្រូវបានផ្តល់តាម IAM policy ហើយ instance ត្រូវការ SSM Agent និងសិទ្ធិ។ វិធី bastion host ឬ key pair នៅតែពឹងលើ SSH port ដែលបើកចំហ ដែលគោលការណ៍នេះហាម។"
    }
   },
   {
    "id": "x2-05",
    "m": 1,
    "ok": 0,
    "ref": "https://aws.amazon.com/compare/the-difference-between-containers-and-virtual-machines/",
    "en": {
     "q": "A container image for a web application is typically far smaller than a virtual machine image for the same application. What is the main reason?",
     "o": [
      "The container reuses the host's operating system instead of bundling a guest OS",
      "Container images are always compressed with a stronger algorithm than machine images",
      "Containers leave the application's libraries and dependencies out of the image",
      "A container image stores only the application's data, not its code"
     ],
     "e": "A virtual machine image carries its own operating system and is typically measured in gigabytes, while containers virtualize the operating system, so the image holds the application with its runtime and libraries and is typically measured in megabytes. The libraries are still packaged in the image, so leaving them out is not the reason."
    },
    "km": {
     "q": "image របស់ container សម្រាប់កម្មវិធីគេហទំព័រមួយ ជាធម្មតាតូចជាងរូបភាពម៉ាស៊ីននិម្មិត (virtual machine image) សម្រាប់កម្មវិធីដូចគ្នាច្រើន។ តើមូលហេតុចម្បងជាអ្វី?",
     "o": [
      "container ប្រើប្រព័ន្ធប្រតិបត្តិការរបស់ host ជំនួសការបញ្ចូល guest OS",
      "image របស់ container តែងតែត្រូវបានបង្ហាប់ដោយក្បួនដោះស្រាយខ្លាំងជាង image របស់ម៉ាស៊ីននិម្មិត",
      "container ទុក library និង dependency របស់កម្មវិធីចោលពី image",
      "image របស់ container ផ្ទុកតែទិន្នន័យរបស់កម្មវិធី មិនមែនកូដទេ"
     ],
     "e": "virtual machine image ផ្ទុកប្រព័ន្ធប្រតិបត្តិការផ្ទាល់ខ្លួន ហើយជាទូទៅមានទំហំរាប់ GB ចំណែក container ធ្វើ virtualization លើប្រព័ន្ធប្រតិបត្តិការ ដូច្នេះ image ផ្ទុកតែកម្មវិធីជាមួយ runtime និង library របស់វា ហើយជាទូទៅមានទំហំរាប់ MB។ library នៅតែត្រូវបានវេចខ្ចប់ក្នុង image ដូច្នេះការទុកវាចោលមិនមែនជាមូលហេតុទេ។"
    }
   },
   {
    "id": "x2-06",
    "m": 1,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html",
    "en": {
     "q": "A team already deploys its applications on-premises with Kubernetes manifests, kubectl and Helm. It wants a managed AWS service so it can keep that tooling without rewriting the deployments. Which service fits?",
     "o": [
      "Amazon ECS, which uses AWS-specific task definitions",
      "Amazon EKS, a managed Kubernetes service",
      "AWS Fargate, which orchestrates and schedules containers",
      "AWS Lambda, which runs the manifests as functions"
     ],
     "e": "Amazon EKS is certified Kubernetes-conformant, so Kubernetes-compatible applications deploy without refactoring and community tooling keeps working, while AWS manages the control plane. Amazon ECS is also a managed orchestrator, but it has its own task and service model, so the manifests would have to be rewritten."
    },
    "km": {
     "q": "ក្រុមមួយ deploy កម្មវិធីនៅ on-premises រួចហើយដោយប្រើ Kubernetes manifest, kubectl និង Helm។ ពួកគេចង់បានសេវា AWS ដែលគ្រប់គ្រងឱ្យ ដើម្បីរក្សាឧបករណ៍ទាំងនោះដោយមិនសរសេរការ deploy ឡើងវិញ។ តើសេវាមួយណាសមស្រប?",
     "o": [
      "Amazon ECS ដែលប្រើ task definition ជាក់លាក់របស់ AWS",
      "Amazon EKS ជាសេវា Kubernetes ដែលគ្រប់គ្រងឱ្យ",
      "AWS Fargate ដែលរៀបចំ និងកំណត់ពេលដំណើរការ container",
      "AWS Lambda ដែលដំណើរការ manifest ជា function"
     ],
     "e": "Amazon EKS ត្រូវបានបញ្ជាក់ថាស្របតាម Kubernetes ដូច្នេះកម្មវិធីដែលត្រូវគ្នាជាមួយ Kubernetes អាច deploy បានដោយមិនចាំបាច់កែសម្រួលកូដ ហើយឧបករណ៍របស់សហគមន៍នៅតែប្រើបាន ចំណែក AWS គ្រប់គ្រង control plane។ Amazon ECS ក៏ជា orchestrator ដែលគ្រប់គ្រងឱ្យដែរ ប៉ុន្តែមានគំរូ task និង service ផ្ទាល់ខ្លួន ដូច្នេះ manifest ត្រូវសរសេរឡើងវិញ។"
    }
   },
   {
    "id": "x2-07",
    "m": 1,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html",
    "en": {
     "q": "A Lambda function keeps a visit counter in a file under /tmp. In production the counter sometimes resets to zero between invocations. What is the best fix?",
     "o": [
      "Increase the function's memory so the file survives longer",
      "Increase the timeout so the environment is kept alive between calls",
      "Store the counter in a durable service such as Amazon DynamoDB or Amazon S3",
      "Run the function in a different Availability Zone so calls reach the same environment"
     ],
     "e": "Lambda may reuse an execution environment, so /tmp can act as a transient cache, but environments are created, frozen and replaced (even recycled every few hours), so you must not rely on it. Durable state belongs in an external store such as DynamoDB or S3; memory size or timeout does not make /tmp durable."
    },
    "km": {
     "q": "function របស់ Lambda រក្សាទុកអ្នករាប់ការចូលមើលក្នុងឯកសារមួយនៅក្រោម /tmp។ ក្នុង production អ្នករាប់ពេលខ្លះត្រូវបានកំណត់ទៅ 0 វិញរវាងការហៅម្តងៗ។ តើដំណោះស្រាយល្អបំផុតជាអ្វី?",
     "o": [
      "បង្កើនទំហំ memory របស់ function ដើម្បីឱ្យឯកសាររស់បានយូរជាងមុន",
      "បង្កើន timeout ដើម្បីឱ្យ environment ត្រូវបានរក្សាជីវិតរវាងការហៅ",
      "រក្សាទុកអ្នករាប់ក្នុងសេវាដែលមានភាពស្ថិតស្ថេរ ដូចជា Amazon DynamoDB ឬ Amazon S3",
      "ដំណើរការ function ក្នុង Availability Zone ផ្សេង ដើម្បីឱ្យការហៅទៅដល់ environment ដដែល"
     ],
     "e": "Lambda អាចប្រើ execution environment ឡើងវិញ ដូច្នេះ /tmp អាចដើរតួជា cache បណ្តោះអាសន្ន ប៉ុន្តែ environment ត្រូវបានបង្កើត បង្កក និងជំនួស (សូម្បីតែត្រូវបានចាប់ផ្តើមឡើងវិញរាល់ប៉ុន្មានម៉ោង) ដូច្នេះមិនត្រូវពឹងផ្អែកលើវា។ ទិន្នន័យស្ថិតស្ថេរត្រូវនៅក្នុងកន្លែងផ្ទុកខាងក្រៅ ដូចជា DynamoDB ឬ S3 ចំណែកទំហំ memory ឬ timeout មិនធ្វើឱ្យ /tmp ស្ថិតស្ថេរទេ។"
    }
   },
   {
    "id": "x2-08",
    "m": 1,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html",
    "en": {
     "q": "When a new photo lands in an Amazon S3 bucket and S3 triggers a Lambda function through an event notification, how is the function invoked?",
     "o": [
      "Synchronously: S3 keeps the upload request open until the function returns a result",
      "By polling: Lambda checks the bucket for new objects at regular intervals",
      "Through AWS Step Functions, which must sit between S3 and Lambda",
      "Asynchronously: S3 hands the event to Lambda and does not wait for the result"
     ],
     "e": "Services such as Amazon S3 invoke Lambda functions asynchronously: Lambda queues the event, returns a success response, and the caller does not wait for the function's result. S3 does not hold the upload open for the function, and no Step Functions workflow is needed in between."
    },
    "km": {
     "q": "ពេលរូបថតថ្មីចូលក្នុង Amazon S3 bucket ហើយ S3 បង្កឱ្យ Lambda function ដំណើរការតាម event notification តើ function ត្រូវបានហៅ (invoke) តាមរបៀបណា?",
     "o": [
      "Synchronously៖ S3 រក្សាសំណើ upload ឱ្យបើករហូតដល់ function ត្រឡប់លទ្ធផលមកវិញ",
      "ដោយការ polling៖ Lambda ពិនិត្យ bucket រកវត្ថុថ្មីតាមចន្លោះពេលទៀងទាត់",
      "តាមរយៈ AWS Step Functions ដែលត្រូវដាក់រវាង S3 និង Lambda",
      "Asynchronously៖ S3 ប្រគល់ event ឱ្យ Lambda ហើយមិនរង់ចាំលទ្ធផលទេ"
     ],
     "e": "សេវាដូចជា Amazon S3 ហៅ Lambda function ជាបែប asynchronous៖ Lambda ដាក់ event ក្នុងជួររង់ចាំ ត្រឡប់ការឆ្លើយតបជោគជ័យ ហើយអ្នកហៅមិនរង់ចាំលទ្ធផលរបស់ function ទេ។ S3 មិនរក្សា upload ឱ្យបើករង់ចាំ function ហើយក៏មិនចាំបាច់មាន workflow របស់ Step Functions នៅចន្លោះដែរ។"
    }
   },
   {
    "id": "x2-09",
    "m": 1,
    "ok": 0,
    "ref": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
    "en": {
     "q": "A vendor application must be installed with its own installer onto a full operating system that the team configures, adds drivers to and patches itself. Which compute option fits this need?",
     "o": [
      "Amazon EC2, a virtual server whose operating system the team controls",
      "AWS Lambda, which runs the installer whenever an event occurs",
      "AWS Fargate, which manages the servers that containers run on",
      "Amazon EKS Auto Mode, which provisions and patches the nodes automatically"
     ],
     "e": "Amazon EC2 provides virtual servers launched from an AMI that holds the operating system and software, and the customer manages the guest operating system, including its patches. Fargate, Lambda and EKS Auto Mode take server and operating system management away, which is exactly the control this application needs."
    },
    "km": {
     "q": "កម្មវិធីរបស់អ្នកលក់មួយត្រូវដំឡើងដោយ installer ផ្ទាល់ខ្លួនលើប្រព័ន្ធប្រតិបត្តិការពេញលេញ ដែលក្រុមកំណត់រចនាសម្ព័ន្ធ បន្ថែម driver និង patch ដោយខ្លួនឯង។ តើជម្រើស compute មួយណាសមនឹងតម្រូវការនេះ?",
     "o": [
      "Amazon EC2 ម៉ាស៊ីនមេនិម្មិតដែលក្រុមគ្រប់គ្រងប្រព័ន្ធប្រតិបត្តិការបាន",
      "AWS Lambda ដែលដំណើរការ installer ដោយស្វ័យប្រវត្តិរាល់ពេលមាន event កើតឡើង",
      "AWS Fargate ដែលគ្រប់គ្រងម៉ាស៊ីនមេដែល container របស់អ្នកដំណើរការលើ",
      "Amazon EKS Auto Mode ដែលរៀបចំ និង patch node ដោយស្វ័យប្រវត្តិ"
     ],
     "e": "Amazon EC2 ផ្តល់ម៉ាស៊ីនមេនិម្មិតដែលចាប់ផ្តើមពី AMI ដែលមានប្រព័ន្ធប្រតិបត្តិការ និងកម្មវិធី ហើយអតិថិជនគ្រប់គ្រង guest operating system រួមទាំង patch របស់វា។ Fargate, Lambda និង EKS Auto Mode ដកការគ្រប់គ្រងម៉ាស៊ីនមេ និងប្រព័ន្ធប្រតិបត្តិការចេញ ដែលជាការគ្រប់គ្រងដែលកម្មវិធីនេះត្រូវការ។"
    }
   },
   {
    "id": "x3-01",
    "m": 2,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html",
    "en": {
     "q": "A web tier must keep serving users if one Availability Zone fails. Within a single VPC, what must the design include?",
     "o": [
      "One large subnet whose CIDR block is stretched across two Availability Zones",
      "A second Internet Gateway attached to the same VPC",
      "A NAT Gateway placed in each private subnet",
      "Subnets in two or more Availability Zones, with instances in each"
     ],
     "e": "Each subnet must reside entirely within one Availability Zone and cannot span zones, so surviving a zone failure means creating subnets in separate zones and launching instances in each. Launching resources in separate Availability Zones protects against the failure of a single zone; a subnet that spans two zones cannot be created."
    },
    "km": {
     "q": "ស្រទាប់គេហទំព័រ (web tier) ត្រូវបន្តបម្រើអ្នកប្រើ ប្រសិនបើ Availability Zone មួយបរាជ័យ។ ក្នុង VPC តែមួយ តើការរចនាត្រូវមានអ្វី?",
     "o": [
      "subnet ធំតែមួយដែល CIDR block លាតសន្ធឹងកាត់ Availability Zone ពីរផ្សេងគ្នា",
      "Internet Gateway ទីពីរភ្ជាប់ជាមួយ VPC ដដែល",
      "NAT Gateway មួយក្នុង private subnet នីមួយៗ",
      "subnet ក្នុង Availability Zone ពីរ ឬច្រើន ដោយមាន instance នីមួយៗ"
     ],
     "e": "subnet នីមួយៗត្រូវស្ថិតទាំងស្រុងក្នុង Availability Zone តែមួយ ហើយមិនអាចលាតកាត់ zone បានទេ ដូច្នេះដើម្បីរួចផុតពីការបរាជ័យរបស់ zone ត្រូវបង្កើត subnet នៅ zone ផ្សេងគ្នា ហើយបើក instance ក្នុងនីមួយៗ។ ការបើកធនធានក្នុង Availability Zone ផ្សេងគ្នាការពារពីការបរាជ័យរបស់ zone តែមួយ ចំណែក subnet ដែលលាតកាត់ zone ពីរមិនអាចបង្កើតបានទេ។"
    }
   },
   {
    "id": "x3-02",
    "m": 2,
    "ok": 0,
    "ref": "https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html",
    "en": {
     "q": "An EC2 instance with a public IPv4 address sits in a subnet whose route table contains only 10.0.0.0/16 -> local. Its security group allows HTTPS from anywhere, yet users on the internet cannot reach it. What is missing?",
     "o": [
      "A route sending 0.0.0.0/0 to an Internet Gateway attached to the VPC",
      "A route sending 0.0.0.0/0 to a NAT Gateway placed in the same subnet",
      "An outbound rule in the security group for the users' replies",
      "A second route table entry for the VPC CIDR block that points to local"
     ],
     "e": "What makes a subnet public is a route to an Internet Gateway; with only the local route there is no path from the internet, so inbound HTTPS never arrives however open the security group is. A NAT gateway only serves connections that start inside the VPC and cannot accept connections that the internet initiates."
    },
    "km": {
     "q": "EC2 instance ដែលមាន public IPv4 address ស្ថិតក្នុង subnet ដែល route table មានតែ 10.0.0.0/16 -> local។ Security group របស់វាអនុញ្ញាត HTTPS ពីគ្រប់ទីកន្លែង ប៉ុន្តែអ្នកប្រើអ៊ីនធឺណិតមិនអាចភ្ជាប់បានទេ។ តើខ្វះអ្វី?",
     "o": [
      "route ដែលបញ្ជូន 0.0.0.0/0 ទៅ Internet Gateway ដែលភ្ជាប់នឹង VPC",
      "route ដែលបញ្ជូន 0.0.0.0/0 ទៅ NAT Gateway ក្នុង subnet ដដែល",
      "ច្បាប់ outbound ក្នុង security group សម្រាប់ចម្លើយតបរបស់អ្នកប្រើ",
      "ធាតុ route table ទីពីរសម្រាប់ CIDR block របស់ VPC ដែលចង្អុលទៅ local"
     ],
     "e": "អ្វីដែលធ្វើឱ្យ subnet ជា public គឺ route ទៅ Internet Gateway ហើយបើមានតែ local route គ្មានផ្លូវពីអ៊ីនធឺណិតទេ ដូច្នេះ HTTPS ចូលមិនដល់ ទោះ security group បើកចំហប៉ុណ្ណាក៏ដោយ។ NAT gateway បម្រើតែការតភ្ជាប់ដែលចាប់ផ្តើមពីក្នុង VPC ហើយមិនអាចទទួលការតភ្ជាប់ដែលអ៊ីនធឺណិតចាប់ផ្តើមបានទេ។"
    }
   },
   {
    "id": "x3-03",
    "m": 2,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html",
    "en": {
     "q": "Logs show an abusive IP address range hammering every instance in the web subnet. The team wants to block that range for the whole subnet with one rule. What should it use?",
     "o": [
      "A deny rule in each instance's security group",
      "A route in the route table that sends the range to local",
      "A deny rule in the subnet's network ACL",
      "Moving the instances to a different Availability Zone"
     ],
     "e": "A network ACL works at the subnet boundary and supports both allow and deny rules, evaluated in numbered order, so one deny rule covers every instance in the subnet. Security groups let you specify allow rules but not deny rules, so a deny rule there is not possible."
    },
    "km": {
     "q": "log បង្ហាញថាជួរ IP address ដែលមានបំណងអាក្រក់កំពុងវាយប្រហារគ្រប់ instance ក្នុង subnet គេហទំព័រ។ ក្រុមចង់ទប់ស្កាត់ជួរនោះសម្រាប់ទាំង subnet ដោយច្បាប់តែមួយ។ តើគួរប្រើអ្វី?",
     "o": [
      "ច្បាប់ deny ក្នុង security group របស់ instance នីមួយៗ",
      "route ក្នុង route table ដែលបញ្ជូនជួរនោះទៅ local",
      "ច្បាប់ deny ក្នុង network ACL របស់ subnet",
      "ការផ្លាស់ instance ទៅ Availability Zone ផ្សេង"
     ],
     "e": "network ACL ធ្វើការនៅព្រំដែន subnet ហើយគាំទ្រទាំងច្បាប់ allow និង deny ដែលវាយតម្លៃតាមលំដាប់លេខ ដូច្នេះច្បាប់ deny តែមួយគ្របដណ្តប់គ្រប់ instance ក្នុង subnet។ Security group អនុញ្ញាតឱ្យកំណត់ច្បាប់ allow ប៉ុន្តែមិនមែន deny ទេ ដូច្នេះមិនអាចដាក់ច្បាប់ deny ក្នុងនោះបានទេ។"
    }
   },
   {
    "id": "x3-04",
    "m": 2,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html",
    "en": {
     "q": "An administrator adds a 0.0.0.0/0 route to an Internet Gateway into the VPC's main route table. Later a developer creates a new subnet and does not associate any route table with it. What happens?",
     "o": [
      "The new subnet stays private, because a subnet remains private until a NAT Gateway has been added to it",
      "The new subnet becomes public, because it is implicitly associated with the main route table",
      "The new subnet has no routes at all, so it cannot reach other subnets in the VPC",
      "The route is ignored, because the main route table cannot hold internet routes"
     ],
     "e": "A subnet without an explicit association is implicitly associated with the main route table, so it inherits the internet route and becomes public. That is why one recommended way to protect a VPC is to leave the main route table in its default state and explicitly associate each subnet with a custom route table. The local route is always present, so the subnet is not isolated."
    },
    "km": {
     "q": "អ្នកគ្រប់គ្រងបន្ថែម route 0.0.0.0/0 ទៅ Internet Gateway ក្នុង main route table របស់ VPC។ ក្រោយមក អ្នកអភិវឌ្ឍន៍បង្កើត subnet ថ្មី ហើយមិនភ្ជាប់ route table ណាមួយទេ។ តើមានអ្វីកើតឡើង?",
     "o": [
      "subnet ថ្មីនៅតែជា private ព្រោះ subnet ជា private រហូតដល់បន្ថែម NAT Gateway",
      "subnet ថ្មីក្លាយជា public ព្រោះវាភ្ជាប់ដោយ implicit ជាមួយ main route table",
      "subnet ថ្មីគ្មាន route ទាល់តែសោះ ដូច្នេះមិនអាចទៅដល់ subnet ផ្សេងក្នុង VPC បានទេ",
      "route ត្រូវបានមិនអើពើ ព្រោះ main route table មិនអាចមាន route អ៊ីនធឺណិតបានទេ"
     ],
     "e": "subnet ដែលគ្មានការភ្ជាប់ច្បាស់លាស់ ត្រូវបានភ្ជាប់ដោយ implicit ជាមួយ main route table ដូច្នេះវាទទួល route អ៊ីនធឺណិត ហើយក្លាយជា public។ នេះជាមូលហេតុដែលវិធីមួយដើម្បីការពារ VPC គឺទុក main route table នៅស្ថានភាពលំនាំដើម ហើយភ្ជាប់ subnet នីមួយៗជាមួយ custom route table ដោយច្បាស់លាស់។ local route តែងមានជានិច្ច ដូច្នេះ subnet មិនត្រូវបានបំបែកដាច់ទេ។"
    }
   },
   {
    "id": "x4-01",
    "m": 3,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeleteMarker.html",
    "en": {
     "q": "A bucket has S3 Versioning enabled and stores staff/ana.jpg. An application sends a simple delete request for that key, with no version ID, and a plain GET for the key then fails with a Not Found error. What happened to the object?",
     "o": [
      "The current version and every older version were erased for good, because a delete request on a key always removes all of its versions",
      "S3 added a delete marker as the newest version, and the earlier versions of the object are still stored",
      "S3 moved the object into the S3 Glacier Deep Archive storage class, so it has to be restored before it can be read again",
      "The delete request was refused, and the object is still the current version but now needs a version ID in every GET request"
     ],
     "e": "In a versioning-enabled bucket a simple delete does not remove any data: S3 inserts a delete marker that becomes the current version, so a plain GET returns Not Found while the object itself is not deleted. The idea that a delete wipes every version is wrong here for exactly that reason."
    },
    "km": {
     "q": "Bucket មួយបើក S3 Versioning ហើយផ្ទុក staff/ana.jpg។ កម្មវិធីមួយផ្ញើសំណើលុប (delete) សាមញ្ញសម្រាប់ key នោះ ដោយគ្មាន version ID ហើយ GET ធម្មតាសម្រាប់ key នោះបន្ទាប់មកបរាជ័យដោយមានកំហុស Not Found។ តើមានអ្វីកើតឡើងចំពោះ object នោះ?",
     "o": [
      "ជំនាន់បច្ចុប្បន្ន និងជំនាន់ចាស់ទាំងអស់ត្រូវបានលុបចោលជាអចិន្ត្រៃយ៍ ព្រោះសំណើលុបលើ key មួយតែងតែលុបគ្រប់ version របស់វា",
      "S3 បានបន្ថែម delete marker ជា version ថ្មីបំផុត ហើយ version មុនៗនៃ object នៅតែត្រូវបានរក្សាទុក",
      "S3 បានផ្លាស់ object ទៅ storage class ឈ្មោះ S3 Glacier Deep Archive ដូច្នេះត្រូវ restore វាជាមុនសិនទើបអាចអានបាន",
      "សំណើលុបត្រូវបានបដិសេធ ហើយ object នៅតែជាជំនាន់បច្ចុប្បន្ន តែឥឡូវត្រូវការ version ID ក្នុងគ្រប់សំណើ GET"
     ],
     "e": "ក្នុង bucket ដែលបើក versioning សំណើលុបសាមញ្ញមិនលុបទិន្នន័យទេ៖ S3 បញ្ចូល delete marker ដែលក្លាយជា version បច្ចុប្បន្ន ដូច្នេះ GET ធម្មតាត្រឡប់ Not Found ខណៈ object ខ្លួនឯងមិនត្រូវបានលុបទេ។ គំនិតថាការលុបបំផ្លាញគ្រប់ version គឺខុសក្នុងករណីនេះ ដោយសារហេតុផលដូចគ្នា។"
    }
   },
   {
    "id": "x4-02",
    "m": 3,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html",
    "en": {
     "q": "On Monday an administrator takes the first snapshot of a 200 GiB Amazon EBS volume. On Tuesday only a small part of the volume’s data has changed and a second snapshot is taken. What does the second snapshot save?",
     "o": [
      "A complete copy of all 200 GiB again, so the Monday snapshot is no longer needed and can be removed without any effect",
      "Only the files that changed, written to an S3 bucket in the administrator’s own account that can be opened in the S3 console",
      "Only the changed blocks, which can be restored into the Availability Zone of the original volume and into no other zone",
      "Only the blocks that changed since the previous snapshot, kept in Amazon S3 and replicated across the Region’s zones"
     ],
     "e": "A snapshot is an incremental backup: after the first one, only the blocks that changed since the most recent snapshot are saved. They are stored in Amazon S3 buckets that you cannot open directly and are replicated across the zones of the Region, so a volume can be restored in any zone. So the second snapshot is neither a fresh full copy nor tied to the original zone."
    },
    "km": {
     "q": "ថ្ងៃច័ន្ទ អ្នកគ្រប់គ្រងថត snapshot ដំបូងនៃ Amazon EBS volume ទំហំ 200 GiB។ ថ្ងៃអង្គារ ទិន្នន័យតែផ្នែកតូចមួយនៃ volume បានផ្លាស់ប្តូរ ហើយ snapshot ទីពីរត្រូវបានថត។ តើ snapshot ទីពីររក្សាទុកអ្វី?",
     "o": [
      "ច្បាប់ចម្លងពេញលេញនៃ 200 GiB ទាំងមូលម្តងទៀត ដូច្នេះ snapshot ថ្ងៃច័ន្ទលែងចាំបាច់ ហើយអាចលុបបានដោយគ្មានផលប៉ះពាល់",
      "តែឯកសារដែលបានផ្លាស់ប្តូរ ដែលត្រូវសរសេរទៅ S3 bucket ក្នុងគណនីផ្ទាល់ខ្លួនរបស់អ្នកគ្រប់គ្រង ហើយអាចបើកក្នុង S3 console",
      "តែ block ដែលបានផ្លាស់ប្តូរ ដែលអាច restore បានតែក្នុង Availability Zone របស់ volume ដើម ហើយមិនអាចក្នុង zone ផ្សេងទេ",
      "តែ block ដែលបានផ្លាស់ប្តូរចាប់តាំងពី snapshot មុន ដែលរក្សាទុកក្នុង Amazon S3 ហើយចម្លងឆ្លង zone របស់ Region"
     ],
     "e": "Snapshot ជា incremental backup៖ បន្ទាប់ពីលើកដំបូង មានតែ block ដែលបានផ្លាស់ប្តូរចាប់តាំងពី snapshot ចុងក្រោយប៉ុណ្ណោះត្រូវរក្សាទុក។ វាស្ថិតក្នុង Amazon S3 bucket ដែលអ្នកមិនអាចបើកដោយផ្ទាល់ ហើយចម្លងឆ្លង zone របស់ Region ដូច្នេះអាច restore volume ក្នុង zone ណាក៏បាន។ ដូច្នេះ snapshot ទីពីរមិនមែនជាច្បាប់ចម្លងពេញលេញថ្មី ហើយមិនជាប់នឹង zone ដើមទេ។"
    }
   },
   {
    "id": "x4-03",
    "m": 3,
    "ok": 0,
    "ref": "https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html",
    "en": {
     "q": "A company moves a Windows-based business application onto EC2 instances running Windows Server. The application needs shared folders reached over SMB, NTFS-style permissions, and sign-in through the company’s existing Microsoft Active Directory. Which storage service fits?",
     "o": [
      "Amazon FSx for Windows File Server, a managed Windows file system that is accessed over SMB and works with Active Directory",
      "Amazon EFS, a managed file system that Windows Server instances can mount as a shared drive with NFS and POSIX permissions",
      "Amazon FSx for Lustre, a managed high-performance file system built for compute-heavy Linux workloads such as machine learning",
      "Amazon S3, a bucket that every instance mounts as a drive letter and protects with bucket policies and access control lists"
     ],
     "e": "FSx for Windows File Server is built on Windows Server, serves shares over SMB, supports Windows ACLs and authenticates users with Microsoft Active Directory. Amazon EFS looks tempting as a shared file system, but it is NFS-based and its documentation says that using it with Windows-based EC2 instances is not supported."
    },
    "km": {
     "q": "ក្រុមហ៊ុនមួយផ្លាស់ទីកម្មវិធីអាជីវកម្មលើ Windows ទៅ EC2 instance ដែលដំណើរការ Windows Server។ កម្មវិធីត្រូវការថតចែករំលែកដែលចូលតាម SMB សិទ្ធិបែប NTFS និងការចូលតាម Microsoft Active Directory ដែលក្រុមហ៊ុនមានស្រាប់។ តើសេវា storage មួយណាសមស្រប?",
     "o": [
      "Amazon FSx for Windows File Server ជា file system Windows ដែលគ្រប់គ្រងដោយ AWS ចូលតាម SMB ហើយដំណើរការជាមួយ Active Directory",
      "Amazon EFS ជា file system ដែលគ្រប់គ្រងដោយ AWS ដែល Windows Server អាច mount ជាដ្រាយចែករំលែកតាម NFS និងសិទ្ធិ POSIX",
      "Amazon FSx for Lustre ជា file system ល្បឿនខ្ពស់ដែលគ្រប់គ្រងដោយ AWS សម្រាប់ workload Linux ដែលប្រើកុំព្យូទ័រខ្លាំង ដូចជា machine learning",
      "Amazon S3 ជា bucket ដែលគ្រប់ instance mount ជាអក្សរដ្រាយ ហើយការពារដោយ bucket policy និង access control list"
     ],
     "e": "FSx for Windows File Server សាងសង់លើ Windows Server ផ្តល់ share តាម SMB គាំទ្រ ACL របស់ Windows និងផ្ទៀងផ្ទាត់អ្នកប្រើតាម Microsoft Active Directory។ Amazon EFS មើលទៅទាក់ទាញព្រោះជា file system ចែករំលែក ប៉ុន្តែវាផ្អែកលើ NFS ហើយឯកសាររបស់វាចែងថាមិនគាំទ្រការប្រើជាមួយ EC2 instance លើ Windows ទេ។"
    }
   },
   {
    "id": "x4-04",
    "m": 3,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
    "en": {
     "q": "A hospital keeps scanned compliance reports for many years. A report is read about once a quarter at most, but when an auditor asks, the application must open it within milliseconds, with no restore step. Which S3 storage class is designed for this access pattern?",
     "o": [
      "S3 Glacier Deep Archive, the class with the lowest storage cost for archive data that rarely needs to be accessed at all",
      "S3 Glacier Flexible Retrieval, an archive class for data where portions of the archive may need to be retrieved in minutes",
      "S3 Glacier Instant Retrieval, for long-term data that is rarely accessed but still needs millisecond retrieval with no restore step",
      "S3 Standard-IA, a class for long-lived, infrequently accessed data that is read about once a month with millisecond access"
     ],
     "e": "Glacier Instant Retrieval is meant for long-term data that is rarely accessed (about once a quarter) and still needs millisecond retrieval with no restore. Flexible Retrieval and Deep Archive hold archived objects that are not available for real-time access, so the very low storage cost of Deep Archive does not help here. Standard-IA also gives millisecond access but is meant for data read about once a month, whereas Glacier Instant Retrieval suits data accessed about once a quarter."
    },
    "km": {
     "q": "មន្ទីរពេទ្យមួយរក្សាទុករបាយការណ៍អនុលោមភាពដែលបានស្កេនអស់រយៈពេលច្រើនឆ្នាំ។ របាយការណ៍មួយត្រូវបានអានយ៉ាងច្រើនមួយដងក្នុងមួយត្រីមាស ប៉ុន្តែពេលអ្នកសវនកម្មស្នើសុំ កម្មវិធីត្រូវតែបើកវាក្នុងរយៈពេលមិល្លីវិនាទី ដោយគ្មានជំហាន restore។ តើ S3 storage class មួយណាត្រូវបានរចនាសម្រាប់លំនាំចូលប្រើបែបនេះ?",
     "o": [
      "S3 Glacier Deep Archive ជា class ដែលមានតម្លៃផ្ទុកទាបបំផុតសម្រាប់ទិន្នន័យ archive ដែលស្ទើរតែមិនត្រូវការចូលប្រើសោះ",
      "S3 Glacier Flexible Retrieval ជា class archive សម្រាប់ទិន្នន័យដែលផ្នែកខ្លះអាចត្រូវទាញយកវិញក្នុងរយៈពេលប៉ុន្មាននាទី",
      "S3 Glacier Instant Retrieval សម្រាប់ទិន្នន័យរយៈពេលវែងដែលចូលប្រើកម្រ ប៉ុន្តែត្រូវការទាញយកក្នុងមិល្លីវិនាទី",
      "S3 Standard-IA ជា class សម្រាប់ទិន្នន័យអាយុវែងដែលចូលប្រើមិនញឹកញាប់ អានប្រហែលមួយដងក្នុងមួយខែ ដោយចូលប្រើក្នុងមិល្លីវិនាទី"
     ],
     "e": "Glacier Instant Retrieval សម្រាប់ទិន្នន័យរយៈពេលវែងដែលចូលប្រើកម្រ (ប្រហែលមួយដងក្នុងមួយត្រីមាស) ហើយនៅតែត្រូវការទាញយកក្នុងមិល្លីវិនាទីដោយមិនចាំបាច់ restore។ Flexible Retrieval និង Deep Archive រក្សា object ដែលបានទុកជា archive ហើយមិនអាចចូលប្រើភ្លាមៗបានទេ ដូច្នេះតម្លៃផ្ទុកទាបខ្លាំងរបស់ Deep Archive មិនជួយអ្វីក្នុងករណីនេះទេ។ Standard-IA ក៏ចូលប្រើបានក្នុងមិល្លីវិនាទីដែរ ប៉ុន្តែសម្រាប់ទិន្នន័យដែលអានប្រហែលមួយដងក្នុងមួយខែ ចំណែក Glacier Instant Retrieval សមសម្រាប់ទិន្នន័យដែលចូលប្រើប្រហែលមួយដងក្នុងមួយត្រីមាស។"
    }
   },
   {
    "id": "x4-05",
    "m": 3,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
    "en": {
     "q": "A photo app uploads a brand-new object to an S3 bucket with a PUT request. The moment the upload is reported as successful, a second server in the same Region lists the keys in that bucket. What can the team rely on?",
     "o": [
      "The key may be missing from the listing for a short time, because a new object needs a propagation delay before LIST requests can see it",
      "The new key appears in the listing, because S3 gives strong read-after-write consistency for successful PUT requests",
      "The listing is guaranteed to include the key only if the server that wrote it also runs the listing, since S3 promises nothing across clients",
      "The key is visible only to servers in the Availability Zone where the upload landed, until S3 has copied it to the other zones"
     ],
     "e": "S3 provides strong read-after-write consistency: once a PUT succeeds, any later GET or LIST returns that data, so a newly written key shows up in the listing straight away. The older idea of a propagation delay for new objects does not apply to object reads and lists, although bucket configuration changes are still eventually consistent."
    },
    "km": {
     "q": "កម្មវិធីរូបថតមួយ upload object ថ្មីទៅ S3 bucket ដោយសំណើ PUT។ ពេលដែល upload ត្រូវបានរាយការណ៍ថាជោគជ័យ server ទីពីរក្នុង Region ដូចគ្នា រាយបញ្ជី key ក្នុង bucket នោះ។ តើក្រុមអាចពឹងផ្អែកលើអ្វី?",
     "o": [
      "key អាចបាត់ពីបញ្ជីមួយរយៈខ្លី ព្រោះ object ថ្មីត្រូវការពេលផ្សព្វផ្សាយ មុននឹងសំណើ LIST អាចមើលឃើញវា",
      "key ថ្មីលេចក្នុងបញ្ជី ព្រោះ S3 ផ្តល់ strong read-after-write consistency សម្រាប់សំណើ PUT ដែលជោគជ័យ",
      "បញ្ជីធានាថារួមបញ្ចូល key តែនៅពេល server ដែលបានសរសេរវាជាអ្នករាយបញ្ជីដែរ ព្រោះ S3 មិនសន្យាអ្វីឆ្លង client",
      "key មើលឃើញបានតែចំពោះ server ក្នុង Availability Zone ដែល upload ចុះចតប៉ុណ្ណោះ រហូតដល់ S3 ចម្លងវាទៅ zone ផ្សេង"
     ],
     "e": "S3 ផ្តល់ strong read-after-write consistency៖ ពេល PUT ជោគជ័យ GET ឬ LIST ក្រោយមកទាំងអស់ត្រឡប់ទិន្នន័យនោះ ដូច្នេះ key ដែលទើបសរសេរលេចក្នុងបញ្ជីភ្លាមៗ។ គំនិតចាស់ថា object ថ្មីត្រូវការពេលផ្សព្វផ្សាយ មិនអនុវត្តចំពោះការអាន និងការរាយ object ទេ ទោះបីការផ្លាស់ប្តូរ configuration របស់ bucket នៅតែជា eventually consistent ក៏ដោយ។"
    }
   },
   {
    "id": "x5-01",
    "m": 4,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html",
    "en": {
     "q": "At 14:05 a developer runs a DELETE without a WHERE clause on a table in the production Amazon RDS for PostgreSQL database, which uses a Multi-AZ deployment with automated backups turned on. The team wants the data as it was at 14:00. What should they do?",
     "o": [
      "Fail over to the Multi-AZ standby, because the standby applies changes with a delay and still holds the rows that were deleted at 14:05",
      "Rewind the existing DB instance in place to 14:00, so the application keeps its current endpoint and no new instance is created",
      "Restore to 14:00 with point-in-time recovery, which creates a new DB instance holding the data as it was and leaves the original instance unchanged",
      "Wait for the next daily snapshot and restore that one, because point-in-time recovery can only return to the moment a snapshot was taken"
     ],
     "e": "RDS uploads transaction logs, so a DB instance can be restored to any point inside the backup retention period, and a point-in-time restore always creates a new DB instance without modifying the source. The Multi-AZ standby is no rescue: it is updated synchronously, so it received the DELETE as well."
    },
    "km": {
     "q": "ម៉ោង 14:05 អ្នកអភិវឌ្ឍន៍ម្នាក់រត់ DELETE ដោយគ្មាន WHERE clause លើតារាងក្នុងមូលដ្ឋានទិន្នន័យ production Amazon RDS for PostgreSQL ដែលប្រើ Multi-AZ deployment ហើយបើក automated backup។ ក្រុមចង់បានទិន្នន័យដូចនៅម៉ោង 14:00។ តើពួកគេគួរធ្វើអ្វី?",
     "o": [
      "Fail over ទៅ Multi-AZ standby ព្រោះ standby អនុវត្តការផ្លាស់ប្តូរយឺត ហើយនៅតែមានជួរដែលត្រូវលុបនៅម៉ោង 14:05",
      "ទាញ DB instance ដែលមានស្រាប់ត្រឡប់ទៅម៉ោង 14:00 នៅនឹងកន្លែង ដូច្នេះកម្មវិធីរក្សា endpoint បច្ចុប្បន្ន ហើយមិនបង្កើត instance ថ្មី",
      "Restore ទៅម៉ោង 14:00 ដោយ point-in-time recovery ដែលបង្កើត DB instance ថ្មី ហើយទុកដើមមិនប្តូរ",
      "រង់ចាំ snapshot ប្រចាំថ្ងៃបន្ទាប់ ហើយ restore វា ព្រោះ point-in-time recovery អាចត្រឡប់បានតែទៅពេលថត snapshot ប៉ុណ្ណោះ"
     ],
     "e": "RDS ផ្ទុកឡើង transaction log ដូច្នេះអាច restore DB instance ទៅចំណុចពេលណាក៏បានក្នុងរយៈពេលរក្សា backup ហើយ point-in-time restore តែងបង្កើត DB instance ថ្មី ដោយមិនកែប្រែប្រភពឡើយ។ Multi-AZ standby មិនអាចជួយបានទេ ព្រោះវាត្រូវបានអាប់ដេតតាម synchronous ដូច្នេះវាក៏ទទួលបាន DELETE ដែរ។"
    }
   },
   {
    "id": "x5-02",
    "m": 4,
    "ok": 0,
    "ref": "https://docs.aws.amazon.com/neptune/latest/userguide/intro.html",
    "en": {
     "q": "A learning platform wants to answer questions such as “which colleagues are within three connections of this person and also joined the same course?” across billions of relationships, with answers in milliseconds. Which AWS database service is purpose-built for this?",
     "o": [
      "Amazon Neptune, a managed graph database for highly connected data, queried with Gremlin, openCypher or SPARQL",
      "Amazon RDS, a managed relational database where each extra hop in the question needs another SQL JOIN to be written",
      "Amazon DynamoDB, a NoSQL database with single-digit millisecond key lookups but no JOIN operator to combine items",
      "Amazon ElastiCache, a managed in-memory data store that speeds up reads by caching results near the application"
     ],
     "e": "Neptune is a managed graph database optimized for storing billions of relationships and querying them with millisecond latency, while SQL queries over highly connected data become complex and hard to tune. DynamoDB is fast for key lookups but has no JOIN operator, so multi-hop relationship questions do not fit it."
    },
    "km": {
     "q": "វេទិកាសិក្សាមួយចង់ឆ្លើយសំណួរដូចជា “តើសហសេវិកណាខ្លះនៅក្នុងចម្ងាយបីការតភ្ជាប់ពីមនុស្សម្នាក់នេះ ហើយក៏បានចូលរួមវគ្គសិក្សាតែមួយ?” លើទំនាក់ទំនងរាប់ពាន់លាន ដោយចម្លើយមកក្នុងមិល្លីវិនាទី។ តើសេវាមូលដ្ឋានទិន្នន័យ AWS មួយណាត្រូវបានបង្កើតឡើងជាពិសេសសម្រាប់ការនេះ?",
     "o": [
      "Amazon Neptune ជា graph database ដែលគ្រប់គ្រងដោយ AWS សម្រាប់ទិន្នន័យភ្ជាប់គ្នា query ដោយ Gremlin, openCypher ឬ SPARQL",
      "Amazon RDS ជា relational database ដែលគ្រប់គ្រងដោយ AWS ដែលរាល់ជំហានបន្ថែមក្នុងសំណួរត្រូវសរសេរ SQL JOIN មួយទៀត",
      "Amazon DynamoDB ជា NoSQL database ដែលស្វែងរកតាម key បានក្នុងមិល្លីវិនាទីខ្ទង់តែមួយ ប៉ុន្តែគ្មាន JOIN operator ដើម្បីបូកបញ្ចូល item",
      "Amazon ElastiCache ជាកន្លែងផ្ទុកទិន្នន័យក្នុងអង្គចងចាំដែលគ្រប់គ្រងដោយ AWS ដែលពន្លឿនការអានដោយ cache លទ្ធផលជិតកម្មវិធី"
     ],
     "e": "Neptune ជា graph database ដែលគ្រប់គ្រងដោយ AWS ហើយបានបង្កើនប្រសិទ្ធភាពសម្រាប់ផ្ទុកទំនាក់ទំនងរាប់ពាន់លាន និង query ក្នុងរយៈពេលមិល្លីវិនាទី ខណៈ SQL query លើទិន្នន័យដែលភ្ជាប់គ្នាខ្លាំងកាន់តែស្មុគស្មាញ និងពិបាកកែសម្រួលដំណើរការ។ DynamoDB លឿនសម្រាប់ស្វែងរកតាម key ប៉ុន្តែគ្មាន JOIN operator ដូច្នេះសំណួរទំនាក់ទំនងច្រើនជំហានមិនសមនឹងវាទេ។"
    }
   },
   {
    "id": "x5-03",
    "m": 4,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html",
    "en": {
     "q": "The Employees table in DynamoDB has Department as its partition key and EmployeeId as its sort key, and it holds millions of items. A page must list everyone in the Engineering department. Which request is the efficient choice?",
     "o": [
      "A Scan with a filter expression on Department, which reads the whole table first and then removes the other departments",
      "A Scan with a small page size, which makes the Scan as efficient as a Query because each request reads fewer items",
      "A parallel Scan with many workers, which is the recommended way to read one department out of a very large table",
      "A Query with the condition Department = Engineering, which reads only the items stored under that one partition key and skips the rest"
     ],
     "e": "A Query goes straight to the items under one partition key, so it stays fast and cheap however large the table is. A Scan always examines the entire table or index and only then filters, so a filter expression does not make it efficient, and AWS advises designing tables so that applications can use Query instead of Scan."
    },
    "km": {
     "q": "តារាង Employees ក្នុង DynamoDB មាន Department ជា partition key និង EmployeeId ជា sort key ហើយមាន item រាប់លាន។ ទំព័រមួយត្រូវរាយឈ្មោះអ្នកទាំងអស់ក្នុងនាយកដ្ឋាន Engineering។ តើសំណើមួយណាជាជម្រើសដែលមានប្រសិទ្ធភាព?",
     "o": [
      "Scan ដែលមាន filter expression លើ Department ដែលអានតារាងទាំងមូលជាមុន រួចដកនាយកដ្ឋានផ្សេងចេញ",
      "Scan ដែលមានទំហំទំព័រតូច ដែលធ្វើឱ្យ Scan មានប្រសិទ្ធភាពដូច Query ព្រោះសំណើនីមួយៗអាន item តិចជាង",
      "Parallel Scan ដែលមាន worker ច្រើន ដែលជាវិធីត្រូវបានណែនាំសម្រាប់អាននាយកដ្ឋានមួយចេញពីតារាងធំខ្លាំង",
      "Query ដែលមានលក្ខខណ្ឌ Department = Engineering ដែលអានតែ item ដែលស្ថិតក្រោម partition key នោះ"
     ],
     "e": "Query ទៅត្រង់ item ក្រោម partition key មួយ ដូច្នេះនៅតែលឿន និងថោក ទោះតារាងធំប៉ុនណាក៏ដោយ។ Scan តែងពិនិត្យតារាង ឬ index ទាំងមូល រួចទើបច្រោះ ដូច្នេះ filter expression មិនធ្វើឱ្យវាមានប្រសិទ្ធភាពទេ ហើយ AWS ណែនាំឱ្យរចនាតារាងដើម្បីឱ្យកម្មវិធីប្រើ Query ជំនួស Scan។"
    }
   },
   {
    "id": "x5-04",
    "m": 4,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html",
    "en": {
     "q": "A DynamoDB table backs an internal payroll lookup. Reads and writes are steady all day, grow slowly month by month, and the team can forecast them reliably. Finance wants a predictable bill. Which statement about the capacity mode is correct?",
     "o": [
      "On-demand mode fits better, because it bills one constant monthly amount however many requests the application sends to the table",
      "Provisioned mode fits, because the team sets the reads and writes per second it needs and is billed for the amount it provisioned",
      "Provisioned mode cannot be used here, because the table has to be recreated and its data reloaded whenever the traffic level changes",
      "Both modes bill only for capacity that was actually consumed, so the choice has no effect on how predictable the monthly bill is"
     ],
     "e": "In provisioned mode you specify the reads and writes per second you need and are charged for the provisioned capacity rather than the consumed capacity, which gives cost predictability for steady, forecastable workloads. On-demand mode bills per request, so its bill follows traffic instead of staying constant."
    },
    "km": {
     "q": "តារាង DynamoDB មួយគាំទ្រការស្វែងរកប្រាក់ខែផ្ទៃក្នុង។ ការអាន និងការសរសេរមានលំនឹងពេញមួយថ្ងៃ កើនឡើងយឺតៗពីខែមួយទៅខែមួយ ហើយក្រុមអាចព្យាករណ៍បានយ៉ាងជឿជាក់។ ផ្នែកហិរញ្ញវត្ថុចង់បានវិក្កយបត្រដែលអាចទាយទុកបាន។ តើសេចក្តីថ្លែងអំពី capacity mode មួយណាត្រឹមត្រូវ?",
     "o": [
      "On-demand mode សមជាង ព្រោះវាគិតថ្លៃចំនួនថេរមួយក្នុងមួយខែ ទោះកម្មវិធីផ្ញើសំណើប៉ុន្មានទៅតារាងក៏ដោយ",
      "Provisioned mode សម ព្រោះក្រុមកំណត់ចំនួនអាន និងសរសេរក្នុងមួយវិនាទី ហើយត្រូវគិតថ្លៃតាមចំនួនដែលបាន provision",
      "Provisioned mode មិនអាចប្រើបានទេ ព្រោះត្រូវបង្កើតតារាងឡើងវិញ និងផ្ទុកទិន្នន័យសាជាថ្មី រាល់ពេលកម្រិតចរាចរណ៍ផ្លាស់ប្តូរ",
      "Mode ទាំងពីរគិតថ្លៃតែលើ capacity ដែលបានប្រើពិតប្រាកដ ដូច្នេះជម្រើសនេះមិនមានផលដល់ភាពអាចទាយទុកបាននៃវិក្កយបត្រប្រចាំខែទេ"
     ],
     "e": "ក្នុង provisioned mode អ្នកកំណត់ចំនួនអាន និងសរសេរក្នុងមួយវិនាទីដែលត្រូវការ ហើយត្រូវគិតថ្លៃតាម capacity ដែលបាន provision មិនមែនតាមអ្វីដែលបានប្រើទេ ដែលផ្តល់ភាពអាចទាយទុកបាននៃថ្លៃសម្រាប់ workload ដែលមានលំនឹង និងព្យាករណ៍បាន។ On-demand mode គិតថ្លៃតាមសំណើ ដូច្នេះវិក្កយបត្រតាមចរាចរណ៍ មិនថេរទេ។"
    }
   },
   {
    "id": "x5-05",
    "m": 4,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html",
    "en": {
     "q": "An existing business application depends on Oracle Database features. The team wants AWS to take over database software patching, automated backups and failover instead of doing it themselves. Which option fits?",
     "o": [
      "Amazon Aurora, because it is Amazon’s managed relational engine and accepts applications written for any commercial engine",
      "Oracle installed on an EC2 instance, because AWS takes over database patching and backups once the instance is launched",
      "Amazon RDS for Oracle, because RDS manages backups, software patching and failure recovery for the engines it supports",
      "Amazon Neptune, because it is a managed database that can store relational tables as well as graph data"
     ],
     "e": "Amazon RDS lists Oracle Database among its supported engines, and its documentation assigns backups, database software patching and failure recovery to AWS, whereas on EC2 they stay with the customer. Aurora is tempting because it is a managed relational engine, but the RDS guide covers the engines other than Aurora, which has its own guide, and Oracle is on the RDS engine list, not described as an Aurora engine."
    },
    "km": {
     "q": "កម្មវិធីអាជីវកម្មដែលមានស្រាប់មួយពឹងលើមុខងាររបស់ Oracle Database។ ក្រុមចង់ឱ្យ AWS ទទួលភារកិច្ច patch កម្មវិធីមូលដ្ឋានទិន្នន័យ automated backup និង failover ជំនួសឱ្យការធ្វើដោយខ្លួនឯង។ តើជម្រើសមួយណាសមស្រប?",
     "o": [
      "Amazon Aurora ព្រោះវាជា relational engine ដែលគ្រប់គ្រងដោយ Amazon ហើយទទួលកម្មវិធីដែលសរសេរសម្រាប់ engine ពាណិជ្ជកម្មណាក៏បាន",
      "Oracle ដែលដំឡើងលើ EC2 instance ព្រោះ AWS ទទួល patch មូលដ្ឋានទិន្នន័យ និង backup ពេល instance ត្រូវបានចាប់ផ្តើម",
      "Amazon RDS for Oracle ព្រោះ RDS គ្រប់គ្រង backup ការ patch កម្មវិធី និងការស្តារពីការបរាជ័យ សម្រាប់ engine ដែលវាគាំទ្រ",
      "Amazon Neptune ព្រោះវាជាមូលដ្ឋានទិន្នន័យដែលគ្រប់គ្រងដោយ AWS ដែលអាចផ្ទុកតារាង relational ព្រមទាំងទិន្នន័យ graph"
     ],
     "e": "Amazon RDS រាយ Oracle Database ក្នុងចំណោម engine ដែលគាំទ្រ ហើយឯកសាររបស់វាចាត់ទុក backup ការ patch កម្មវិធីមូលដ្ឋានទិន្នន័យ និងការស្តារពីការបរាជ័យជាភារកិច្ចរបស់ AWS ចំណែកលើ EC2 វានៅជាភារកិច្ចរបស់អតិថិជន។ Aurora ទាក់ទាញព្រោះជា relational engine ដែលគ្រប់គ្រងដោយ AWS ប៉ុន្តែមគ្គុទ្ទេសក៍ RDS គ្របដណ្តប់ engine ក្រៅពី Aurora ដែលមានមគ្គុទ្ទេសក៍ផ្ទាល់ខ្លួន ហើយ Oracle នៅក្នុងបញ្ជី engine របស់ RDS មិនត្រូវបានពណ៌នាជា engine របស់ Aurora ទេ។"
    }
   },
   {
    "id": "x6-01",
    "m": 5,
    "ok": 0,
    "ref": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html",
    "en": {
     "q": "Application logs from many EC2 instances already stream into CloudWatch Logs. After an incident, an engineer wants to interactively query millions of log lines to find all HTTP 500 responses and the slowest requests. Which capability is built for this?",
     "o": [
      "CloudWatch Logs Insights, which lets you interactively search and analyze the log data already stored in CloudWatch Logs",
      "A CloudWatch dashboard, which gathers metric graphs and alarms into a single view of resource health",
      "AWS CloudTrail event history, which records the actions taken by users, roles and services in the account",
      "A CloudWatch metric alarm, which watches a single metric against a threshold and then notifies or acts"
     ],
     "e": "CloudWatch Logs Insights lets you interactively search and analyze data that is already in CloudWatch Logs with queries, which is exactly this investigation. A dashboard only presents metrics and alarms in one view, and CloudTrail records account actions rather than the contents of application logs."
    },
    "km": {
     "q": "Log របស់កម្មវិធីពី EC2 instance ជាច្រើនត្រូវបានផ្ញើចូល CloudWatch Logs រួចហើយ។ បន្ទាប់ពីឧប្បត្តិហេតុ វិស្វករម្នាក់ចង់ query ជាអន្តរកម្មលើបន្ទាត់ log រាប់លាន ដើម្បីរកការឆ្លើយតប HTTP 500 ទាំងអស់ និងសំណើយឺតបំផុត។ តើសមត្ថភាពមួយណាត្រូវបានបង្កើតសម្រាប់ការនេះ?",
     "o": [
      "CloudWatch Logs Insights ដែលអនុញ្ញាតឱ្យស្វែងរក និងវិភាគទិន្នន័យ log ជាអន្តរកម្មដោយ query",
      "CloudWatch dashboard ដែលប្រមូលក្រាហ្វិក metric និង alarm ទៅក្នុងទិដ្ឋភាពតែមួយអំពីសុខភាពធនធាន",
      "AWS CloudTrail event history ដែលកត់ត្រាសកម្មភាពដែលធ្វើដោយអ្នកប្រើ role និងសេវាក្នុងគណនី",
      "CloudWatch metric alarm ដែលតាមដាន metric តែមួយប្រៀបនឹង threshold ហើយបន្ទាប់មកជូនដំណឹង ឬធ្វើសកម្មភាព"
     ],
     "e": "CloudWatch Logs Insights អនុញ្ញាតឱ្យស្វែងរក និងវិភាគទិន្នន័យដែលមានក្នុង CloudWatch Logs រួចហើយជាអន្តរកម្មដោយ query ដែលត្រូវនឹងការស៊ើបអង្កេតនេះយ៉ាងពិតប្រាកដ។ Dashboard គ្រាន់តែបង្ហាញ metric និង alarm ក្នុងទិដ្ឋភាពតែមួយ ហើយ CloudTrail កត់ត្រាសកម្មភាពគណនី មិនមែនខ្លឹមសារ log របស់កម្មវិធីទេ។"
    }
   },
   {
    "id": "x6-02",
    "m": 5,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html",
    "en": {
     "q": "An operator browses the AWS/EC2 metrics of a production instance in CloudWatch and cannot find memory utilization. The team wants memory graphs and alarms for the instance. What should they do?",
     "o": [
      "Turn on detailed monitoring for the instance, which adds memory utilization to the AWS/EC2 metrics",
      "Build a metric math expression from CPUUtilization and NetworkIn that calculates the memory in use",
      "Run a CloudWatch Logs Insights query on the instance’s system logs and read the memory use off the results",
      "Install the CloudWatch agent on the instance and configure it to publish memory metrics"
     ],
     "e": "The AWS/EC2 metrics cover things such as CPU, network, disk and status checks, with no memory metric. The CloudWatch agent runs on the instance and collects memory metrics (for example mem_used_percent) in addition to the metrics enabled by default, in the CWAgent namespace by default. Detailed monitoring only changes how often the default metrics are reported."
    },
    "km": {
     "q": "ប្រតិបត្តិករម្នាក់រកមើល metric AWS/EC2 របស់ instance production ក្នុង CloudWatch ហើយរកមិនឃើញការប្រើប្រាស់ memory ទេ។ ក្រុមចង់បានក្រាហ្វិក និង alarm អំពី memory របស់ instance។ តើពួកគេគួរធ្វើអ្វី?",
     "o": [
      "បើក detailed monitoring សម្រាប់ instance ដែលបន្ថែមការប្រើប្រាស់ memory ទៅក្នុង metric AWS/EC2",
      "បង្កើត metric math expression ពី CPUUtilization និង NetworkIn ដើម្បីគណនា memory ដែលកំពុងប្រើ",
      "រត់ CloudWatch Logs Insights query លើ system log របស់ instance ហើយអានការប្រើ memory ពីលទ្ធផល",
      "ដំឡើង CloudWatch agent លើ instance ហើយកំណត់ឱ្យផ្សាយ metric memory"
     ],
     "e": "Metric AWS/EC2 គ្របដណ្តប់លើ CPU បណ្តាញ disk និង status check ដោយគ្មាន metric memory ទេ។ CloudWatch agent ដំណើរការលើ instance ហើយប្រមូល metric memory (ឧទាហរណ៍ mem_used_percent) បន្ថែមលើ metric ដែលបើកតាមលំនាំដើម ក្នុង namespace CWAgent តាមលំនាំដើម។ Detailed monitoring គ្រាន់តែប្តូរភាពញឹកញាប់នៃការរាយការណ៍ metric លំនាំដើមប៉ុណ្ណោះ។"
    }
   },
   {
    "id": "x6-03",
    "m": 5,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-rules.html",
    "en": {
     "q": "A web application serves requests under /api/* from one fleet of EC2 instances and all other requests from a second fleet. Both fleets must sit behind one load balancer and one DNS name. How should the team route the traffic?",
     "o": [
      "Use a Gateway Load Balancer, which reads the URL of every incoming request and sends /api/* to the first fleet of instances",
      "Use an Application Load Balancer with a listener rule whose path-pattern condition forwards /api/* to a separate target group",
      "Use a Network Load Balancer, which works at the connection level but can still pick a fleet from the URL path in each request",
      "Register all instances in one target group and let the health checks send /api/* requests only to the instances that serve them"
     ],
     "e": "An Application Load Balancer evaluates listener rules in priority order, and a rule can combine a path-pattern condition with a forward action, so /api/* can go to one target group while the default rule serves everything else. A Network Load Balancer works at the fourth layer and picks targets from protocol, addresses and ports, not from the URL path."
    },
    "km": {
     "q": "កម្មវិធីគេហទំព័រមួយបម្រើសំណើក្រោម /api/* ពី EC2 instance ក្រុមមួយ ហើយសំណើផ្សេងទៀតទាំងអស់ពីក្រុមទីពីរ។ ក្រុមទាំងពីរត្រូវនៅក្រោយ load balancer តែមួយ និងឈ្មោះ DNS តែមួយ។ តើក្រុមគួរ route ចរាចរណ៍យ៉ាងដូចម្តេច?",
     "o": [
      "ប្រើ Gateway Load Balancer ដែលអាន URL នៃរាល់សំណើចូល ហើយបញ្ជូន /api/* ទៅក្រុម instance ទីមួយ",
      "ប្រើ Application Load Balancer ជាមួយ listener rule ដែល path-pattern បញ្ជូន /api/* ទៅ target group ដាច់ដោយឡែក",
      "ប្រើ Network Load Balancer ដែលដំណើរការនៅកម្រិតការតភ្ជាប់ ប៉ុន្តែនៅតែអាចជ្រើសក្រុមពី URL path ក្នុងរាល់សំណើ",
      "ចុះឈ្មោះ instance ទាំងអស់ក្នុង target group តែមួយ ហើយឱ្យ health check បញ្ជូនសំណើ /api/* ទៅតែ instance ដែលបម្រើវា"
     ],
     "e": "Application Load Balancer វាយតម្លៃ listener rule តាមលំដាប់អាទិភាព ហើយ rule មួយអាចបញ្ចូលលក្ខខណ្ឌ path-pattern ជាមួយសកម្មភាព forward ដូច្នេះ /api/* អាចទៅ target group មួយ ខណៈ default rule បម្រើអ្វីៗផ្សេងទៀត។ Network Load Balancer ដំណើរការនៅស្រទាប់ទីបួន ហើយជ្រើស target ពី protocol អាសយដ្ឋាន និង port មិនមែនពី URL path ទេ។"
    }
   },
   {
    "id": "x6-04",
    "m": 5,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html",
    "en": {
     "q": "A security team must send all traffic entering a VPC through third-party virtual firewall appliances, and wants those appliances to scale with demand behind a single transparent entry and exit point. Which load balancer type is designed for this?",
     "o": [
      "Application Load Balancer, which routes HTTP and HTTPS requests to targets by rules on paths and host headers",
      "Network Load Balancer, which forwards TCP, UDP and TLS connections to targets at the fourth layer of the OSI model",
      "Gateway Load Balancer, which lets you deploy, scale and manage virtual appliances such as firewalls behind one transparent gateway",
      "Amazon CloudFront, which caches content at edge locations and serves each viewer from the lowest-latency copy"
     ],
     "e": "A Gateway Load Balancer combines a transparent network gateway with load distribution so that virtual appliances such as firewalls and intrusion detection systems can be deployed and scaled with demand, working at the network layer on all IP packets. The Application Load Balancer is for HTTP and HTTPS routing, not for steering raw traffic through appliances."
    },
    "km": {
     "q": "ក្រុមសន្តិសុខត្រូវផ្ញើចរាចរណ៍ទាំងអស់ដែលចូល VPC កាត់ virtual firewall appliance ពីភាគីទីបី ហើយចង់ឱ្យ appliance ទាំងនោះ scale តាមតម្រូវការ នៅក្រោយចំណុចចូល និងចេញតែមួយដែលថ្លា។ តើប្រភេទ load balancer មួយណាត្រូវបានរចនាសម្រាប់ការនេះ?",
     "o": [
      "Application Load Balancer ដែល route សំណើ HTTP និង HTTPS ទៅ target តាម rule លើ path និង host header",
      "Network Load Balancer ដែលបញ្ជូនការតភ្ជាប់ TCP, UDP និង TLS ទៅ target នៅស្រទាប់ទីបួននៃម៉ូដែល OSI",
      "Gateway Load Balancer ដែលអនុញ្ញាតឱ្យ deploy, scale និងគ្រប់គ្រង virtual appliance ដូចជា firewall",
      "Amazon CloudFront ដែល cache មាតិកានៅ edge location ហើយបម្រើអ្នកមើលនីមួយៗពីច្បាប់ចម្លងដែលមាន latency ទាបបំផុត"
     ],
     "e": "Gateway Load Balancer បញ្ចូលគ្នានូវ network gateway ថ្លា និងការចែកចរាចរណ៍ ដើម្បីឱ្យ virtual appliance ដូចជា firewall និង intrusion detection system អាច deploy និង scale តាមតម្រូវការ ដោយដំណើរការនៅស្រទាប់បណ្តាញលើ IP packet ទាំងអស់។ Application Load Balancer សម្រាប់ route HTTP និង HTTPS មិនមែនសម្រាប់បញ្ជូនចរាចរណ៍ឆៅកាត់ appliance ទេ។"
    }
   },
   {
    "id": "x6-05",
    "m": 5,
    "ok": 0,
    "ref": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-capacity-limits.html",
    "en": {
     "q": "An Auto Scaling group has minimum 2, desired 4 and maximum 6, with a target tracking policy on average CPU. Overnight the CPU of the group falls close to zero for hours. What is the lowest number of instances the group will run?",
     "o": [
      "2, because scaling policies cannot lower the desired capacity below the minimum capacity of the group",
      "0, because target tracking scales in to zero whenever the metric stays far below its target value",
      "1, because Auto Scaling always keeps a single instance running while it scales in during quiet hours",
      "4, because the desired capacity is fixed when the group is created and policies can only change the maximum"
     ],
     "e": "Minimum capacity is the floor: scaling policies cannot decrease the desired capacity below it, so this group can scale in only to 2. Target tracking scales in to zero only when the minimum capacity is set to 0, and the desired capacity is not fixed but is moved by scaling policies within the minimum and maximum limits."
    },
    "km": {
     "q": "Auto Scaling group មួយមាន minimum 2, desired 4 និង maximum 6 ជាមួយ target tracking policy លើ CPU មធ្យម។ ពេលយប់ CPU របស់ group ធ្លាក់ជិតសូន្យអស់ច្រើនម៉ោង។ តើចំនួន instance ទាបបំផុតដែល group នឹងដំណើរការគឺប៉ុន្មាន?",
     "o": [
      "2 ព្រោះ scaling policy មិនអាចបន្ថយ desired capacity ទាបជាង minimum capacity របស់ group បានទេ",
      "0 ព្រោះ target tracking scale in ទៅសូន្យ រាល់ពេលដែល metric នៅទាបឆ្ងាយពីតម្លៃគោលដៅ",
      "1 ព្រោះ Auto Scaling តែងរក្សា instance មួយដំណើរការ ខណៈ scale in ក្នុងម៉ោងស្ងាត់",
      "4 ព្រោះ desired capacity ត្រូវបានកំណត់ថេរនៅពេលបង្កើត group ហើយ policy អាចផ្លាស់ប្តូរបានតែ maximum"
     ],
     "e": "Minimum capacity ជាកម្រិតទាបបំផុត៖ scaling policy មិនអាចបន្ថយ desired capacity ទាបជាងវាទេ ដូច្នេះ group នេះអាច scale in បានត្រឹម 2។ Target tracking scale in ទៅ 0 តែនៅពេល minimum capacity ត្រូវបានកំណត់ជា 0 ហើយ desired capacity មិនថេរទេ គឺត្រូវ scaling policy ផ្លាស់ប្តូរក្នុងដែនកំណត់ minimum និង maximum។"
    }
   },
   {
    "id": "x6-06",
    "m": 5,
    "ok": 3,
    "ref": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html",
    "en": {
     "q": "An Auto Scaling group sits behind an Application Load Balancer. The web process on one instance crashes while the instance itself stays running and passes its EC2 status checks. The load balancer marks the target unhealthy and stops sending it requests, yet the group never replaces the instance. What explains this and what is the fix?",
     "o": [
      "The maximum capacity is too low, so the group cannot launch a replacement until the maximum capacity has been raised",
      "The health check grace period is too short, so the group needs a longer grace period before it can notice the crash",
      "Only a Network Load Balancer reports target health to Auto Scaling, so the group would have to be moved behind one",
      "The group ignores load balancer health results by default, so turn on Elastic Load Balancing health checks for it"
     ],
     "e": "By default Auto Scaling judges instances by EC2 status checks and ignores the results of Elastic Load Balancing health checks, so an instance with a crashed web process that is still running looks healthy to the group. Turning on Elastic Load Balancing health checks lets the group mark it unhealthy and replace it. The load balancer type does not matter for this."
    },
    "km": {
     "q": "Auto Scaling group មួយនៅក្រោយ Application Load Balancer។ web process លើ instance មួយ crash ខណៈ instance ខ្លួនឯងនៅតែដំណើរការ ហើយជាប់ EC2 status check។ load balancer កំណត់ target ថា unhealthy ហើយឈប់ផ្ញើសំណើទៅវា ប៉ុន្តែ group មិនដែលជំនួស instance នោះទេ។ តើអ្វីជាមូលហេតុ និងដំណោះស្រាយ?",
     "o": [
      "Maximum capacity ទាបពេក ដូច្នេះ group មិនអាចចាប់ផ្តើម instance ជំនួសបានទេ រហូតដល់ maximum capacity ត្រូវបានបង្កើន",
      "Health check grace period ខ្លីពេក ដូច្នេះ group ត្រូវការ grace period វែងជាងមុន មុននឹងអាចកត់សម្គាល់ការ crash",
      "មានតែ Network Load Balancer ទេដែលរាយការណ៍សុខភាព target ទៅ Auto Scaling ដូច្នេះត្រូវផ្លាស់ group ទៅនៅក្រោយវា",
      "Group មិនអើពើនឹងលទ្ធផលសុខភាពរបស់ load balancer តាមលំនាំដើម ដូច្នេះត្រូវបើក ELB health check"
     ],
     "e": "តាមលំនាំដើម Auto Scaling វិនិច្ឆ័យ instance តាម EC2 status check ហើយមិនអើពើនឹងលទ្ធផលនៃ Elastic Load Balancing health check ដូច្នេះ instance ដែល web process crash តែនៅដំណើរការ មើលទៅដូចមានសុខភាពល្អចំពោះ group។ ការបើក Elastic Load Balancing health check អនុញ្ញាតឱ្យ group កំណត់វាជា unhealthy ហើយជំនួសវា។ ប្រភេទ load balancer មិនសំខាន់ក្នុងរឿងនេះទេ។"
    }
   },
   {
    "id": "x6-07",
    "m": 5,
    "ok": 1,
    "ref": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html",
    "en": {
     "q": "An engineer adds a target tracking scaling policy with a target of 50 percent average CPU to an Auto Scaling group and asks what to do about the CloudWatch alarms. What is the right approach?",
     "o": [
      "Create one alarm for scaling out and a second alarm for scaling in, and attach both to the policy by hand",
      "Create nothing, because Auto Scaling creates and manages the alarms and they should not be edited or deleted",
      "Create the alarm for scaling out yourself, because Auto Scaling only creates the alarm that handles scaling in",
      "Let Auto Scaling create the alarms, then lower their thresholds by hand so that the group reacts to load earlier"
     ],
     "e": "With target tracking you pick a metric and a target value, and Amazon EC2 Auto Scaling creates and manages the CloudWatch alarms that trigger scaling; the documentation says not to create, edit or delete those alarms. Hand-made alarms for the same job, or edited thresholds, would work against what the policy maintains."
    },
    "km": {
     "q": "វិស្វករម្នាក់បន្ថែម target tracking scaling policy ដែលមានគោលដៅ CPU មធ្យម 50 ភាគរយ ទៅ Auto Scaling group ហើយសួរថាត្រូវធ្វើអ្វីចំពោះ CloudWatch alarm។ តើវិធីសមស្របគឺអ្វី?",
     "o": [
      "បង្កើត alarm មួយសម្រាប់ scale out និង alarm ទីពីរសម្រាប់ scale in ហើយភ្ជាប់ទាំងពីរទៅ policy ដោយដៃ",
      "កុំបង្កើតអ្វីទាំងអស់ ព្រោះ Auto Scaling បង្កើត និងគ្រប់គ្រង alarm ហើយមិនត្រូវកែ ឬលុបវាទេ",
      "បង្កើត alarm សម្រាប់ scale out ដោយខ្លួនឯង ព្រោះ Auto Scaling បង្កើតតែ alarm ដែលគ្រប់គ្រងការ scale in",
      "ឱ្យ Auto Scaling បង្កើត alarm រួចបន្ថយ threshold របស់វាដោយដៃ ដើម្បីឱ្យ group ឆ្លើយតបនឹងបន្ទុកលឿនជាងមុន"
     ],
     "e": "ជាមួយ target tracking អ្នកជ្រើស metric និងតម្លៃគោលដៅ ហើយ Amazon EC2 Auto Scaling បង្កើត និងគ្រប់គ្រង CloudWatch alarm ដែលបង្កឱ្យមានការ scale។ ឯកសារចែងមិនឱ្យបង្កើត កែ ឬលុប alarm ទាំងនោះទេ។ Alarm ដែលធ្វើដោយដៃសម្រាប់កិច្ចការដូចគ្នា ឬ threshold ដែលបានកែ នឹងប្រឆាំងនឹងអ្វីដែល policy រក្សា។"
    }
   },
   {
    "id": "x7-01",
    "m": 6,
    "ok": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "en": {
     "q": "A support chatbot built on Amazon Bedrock may receive customers’ phone numbers and ID numbers in prompts and may repeat them in its answers. The team wants such personal data blocked or masked in both directions, configured once for the application. Which capability does this?",
     "o": [
      "Contextual grounding checks in Amazon Bedrock Guardrails, which detect answers that are not grounded in the source",
      "Content filters in Amazon Bedrock Guardrails, which detect harmful categories such as hate, insults or violence",
      "Sensitive information filters in Amazon Bedrock Guardrails, which block or mask PII in prompts and responses",
      "An Amazon Bedrock Knowledge Base, which retrieves relevant passages from company data to ground the responses"
     ],
     "e": "Amazon Bedrock Guardrails has sensitive information filters that block or mask PII such as ID numbers in user inputs and model responses. The other Guardrails safeguards are tempting but target different problems: content filters look for harmful categories and contextual grounding checks look for hallucinations, and neither redacts personal data."
    },
    "km": {
     "q": "Chatbot គាំទ្រអតិថិជនដែលសាងសង់លើ Amazon Bedrock អាចទទួលលេខទូរស័ព្ទ និងលេខអត្តសញ្ញាណរបស់អតិថិជនក្នុង prompt ហើយអាចនិយាយឡើងវិញក្នុងចម្លើយរបស់វា។ ក្រុមចង់ឱ្យទិន្នន័យផ្ទាល់ខ្លួនបែបនេះត្រូវបានទប់ស្កាត់ ឬបិទបាំងទាំងសងខាង ដោយកំណត់មួយដងសម្រាប់កម្មវិធី។ តើសមត្ថភាពមួយណាធ្វើការនេះ?",
     "o": [
      "Contextual grounding check ក្នុង Amazon Bedrock Guardrails ដែលរកឃើញចម្លើយដែលមិនផ្អែកលើប្រភព",
      "Content filter ក្នុង Amazon Bedrock Guardrails ដែលរកឃើញប្រភេទមាតិកាគ្រោះថ្នាក់ដូចជាការស្អប់ ការជេរ ឬអំពើហិង្សា",
      "Sensitive information filter ក្នុង Amazon Bedrock Guardrails ដែលទប់ស្កាត់ ឬបិទបាំង PII ក្នុង prompt និងចម្លើយ",
      "Amazon Bedrock Knowledge Base ដែលទាញយកអត្ថបទពាក់ព័ន្ធពីទិន្នន័យក្រុមហ៊ុន ដើម្បីផ្អែកចម្លើយលើទិន្នន័យពិត"
     ],
     "e": "Amazon Bedrock Guardrails មាន sensitive information filter ដែលទប់ស្កាត់ ឬបិទបាំង PII ដូចជាលេខអត្តសញ្ញាណក្នុងការបញ្ចូលរបស់អ្នកប្រើ និងចម្លើយរបស់ model។ Safeguard ផ្សេងទៀតរបស់ Guardrails ទាក់ទាញ ប៉ុន្តែដោះស្រាយបញ្ហាផ្សេង៖ content filter រកមើលប្រភេទមាតិកាគ្រោះថ្នាក់ ហើយ contextual grounding check រកមើល hallucination ហើយទាំងពីរមិនបិទបាំងទិន្នន័យផ្ទាល់ខ្លួនទេ។"
    }
   },
   {
    "id": "x7-02",
    "m": 6,
    "ok": 3,
    "ref": "https://aws.amazon.com/what-is/foundation-models/",
    "en": {
     "q": "A data team has a classic machine learning model that only labels product photos. Staff now want one model that can also summarize text, answer questions and write replies. What makes a foundation model different from the classic model?",
     "o": [
      "It is trained only on labeled examples from the customer’s own account, so it can do nothing outside that data",
      "It is a hand-written rules engine that holds one rule for every question or task the users may ever ask",
      "It is trained for one narrow task, and every new task means building and training a separate model from scratch",
      "It is trained on broad, generalized data, so one model can be adapted to many different tasks"
     ],
     "e": "A foundation model is a large deep learning model trained on a broad spectrum of generalized, unlabeled data, and its distinguishing feature is adaptability: one model can serve many tasks. A traditional model is typically built for one specific task, which is why needing a new task there means a new model, the tempting but wrong description."
    },
    "km": {
     "q": "ក្រុមទិន្នន័យមួយមាន model machine learning បែបបុរាណដែលគ្រាន់តែដាក់ស្លាករូបថតផលិតផល។ ឥឡូវនេះបុគ្គលិកចង់បាន model តែមួយដែលអាចសង្ខេបអត្ថបទ ឆ្លើយសំណួរ និងសរសេរសារបានដែរ។ តើអ្វីធ្វើឱ្យ foundation model ខុសពី model បែបបុរាណ?",
     "o": [
      "វាត្រូវបានបណ្តុះបណ្តាលតែលើឧទាហរណ៍ដែលមានស្លាកពីគណនីផ្ទាល់ខ្លួនរបស់អតិថិជនប៉ុណ្ណោះ ដូច្នេះវាធ្វើអ្វីក្រៅពីទិន្នន័យនោះមិនបាន",
      "វាជាម៉ាស៊ីនច្បាប់ដែលសរសេរដោយដៃ មានច្បាប់មួយសម្រាប់រាល់សំណួរ ឬកិច្ចការដែលអ្នកប្រើអាចសួរ",
      "វាត្រូវបានបណ្តុះបណ្តាលសម្រាប់កិច្ចការតូចតែមួយ ហើយកិច្ចការថ្មីនីមួយៗមានន័យថាត្រូវសាងសង់ និងបណ្តុះបណ្តាល model ថ្មីដាច់ដោយឡែកពីដំបូង",
      "វាត្រូវបានបណ្តុះបណ្តាលលើទិន្នន័យទូលំទូលាយ និងទូទៅ ដូច្នេះ model តែមួយអាចសម្របតាមកិច្ចការច្រើនផ្សេងគ្នា"
     ],
     "e": "Foundation model ជា model deep learning ធំដែលបណ្តុះបណ្តាលលើទិន្នន័យទូលំទូលាយ ទូទៅ និងគ្មានស្លាក ហើយលក្ខណៈពិសេសរបស់វាគឺភាពសម្របខ្លួន៖ model តែមួយអាចបម្រើកិច្ចការច្រើន។ Model បែបបុរាណជាទូទៅត្រូវបានសាងសង់សម្រាប់កិច្ចការជាក់លាក់មួយ ដូច្នេះការត្រូវការកិច្ចការថ្មីមានន័យថាត្រូវការ model ថ្មី ដែលជាការពណ៌នាទាក់ទាញ ប៉ុន្តែខុស។"
    }
   }
  ]
};
