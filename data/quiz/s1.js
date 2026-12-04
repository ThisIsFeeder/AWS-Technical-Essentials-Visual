/* Creating Cloud Solutions using AWS — data/quiz/s1.js
   Module 1 knowledge check: five scenario questions covering Foundations of Solution Design. */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.s1 = {
  id: 's1', module: 0,
  q: [
    { id: 's1-01', ok: 2, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html',
      en: {
        q: 'Stakeholders expanding the Employee Directory ask for “pages that load quickly worldwide” and “no lost HR edits if a database crashes.” How should a solutions architect treat these statements?',
        o: [
          'As functional requirements that only change how the frontend screens are laid out',
          'As legal constraints that rule out using any managed AWS database service at all',
          'As non-functional requirements to turn into latency, availability, and RPO targets',
          'As runbook notes that the operations team writes after the application has launched'
        ],
        e: 'Speed, availability, and acceptable data loss are non-functional requirements. They should be turned into measurable targets such as latency, an availability percentage, and an RPO before you choose services.'
      },
      km: {
        q: 'ភាគីពាក់ព័ន្ធដែលពង្រីក Employee Directory ស្នើសុំ “ទំព័រផ្ទុកលឿនទូទាំងពិភពលោក” និង “គ្មានការបាត់បង់ការកែប្រែ HR ពេល database គាំង”។ តើស្ថាបត្យករគួរចាត់ទុកសំណើទាំងនេះដូចម្តេច?',
        o: [
          'ជា functional requirement ដែលប៉ះពាល់តែការរៀបចំអេក្រង់ផ្នែកខាងមុខប៉ុណ្ណោះ',
          'ជាដែនកំណត់ផ្លូវច្បាប់ដែលហាមមិនឱ្យប្រើសេវា database គ្រប់គ្រងរបស់ AWS ទាល់តែសោះ',
          'ជា non-functional requirement ដែលត្រូវបម្លែងជាគោលដៅ latency ភាពអាចរកបាន និង RPO',
          'ជាកំណត់ត្រា runbook ដែលក្រុមប្រតិបត្តិការសរសេរបន្ទាប់ពីកម្មវិធីបានដាក់ឱ្យប្រើរួច'
        ],
        e: 'ល្បឿន ភាពអាចរកបាន និងកម្រិតបាត់បង់ទិន្នន័យដែលទទួលយកបាន គឺជា non-functional requirement។ ត្រូវបម្លែងវាជាគោលដៅវាស់វែងបានដូចជា latency ភាគរយនៃភាពអាចរកបាន និង RPO មុនពេលជ្រើសសេវាកម្ម។'
      } },
    { id: 's1-02', ok: 0, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/availability.html',
      en: {
        q: 'An internal Employee Directory is used mainly during weekday office hours, yet a sponsor asks for 99.99% uptime across two AWS Regions on a tight departmental budget. What should the architect do first?',
        o: [
          'Compare the cost and complexity of Multi-AZ and Multi-Region, then agree an uptime target with the business',
          'Choose Multi-Region because uptime is the only goal that matters and money can be found later',
          'Deploy Multi-Region active-active straight away, because Well-Architected requires two Regions for every app',
          'Remove backups and standby databases so that a Multi-Region design appears to fit the budget'
        ],
        e: 'An availability target is a business trade-off, and AWS notes that designing for higher availability typically increases cost. For example, comparing Multi-AZ with Multi-Region lets the sponsor weigh uptime against budget.'
      },
      km: {
        q: 'Employee Directory ផ្ទៃក្នុងត្រូវប្រើភាគច្រើនតែក្នុងម៉ោងធ្វើការថ្ងៃចន្ទដល់សុក្រ ប៉ុន្តែអ្នកឧបត្ថម្ភស្នើសុំ uptime 99.99% ឆ្លង 2 AWS Region ក្នុងថវិកាផ្នែកមានកំណត់។ តើស្ថាបត្យករគួរធ្វើអ្វីមុនគេ?',
        o: [
          'ប្រៀបធៀបថ្លៃ និងភាពស្មុគស្មាញរវាង Multi-AZ និង Multi-Region រួចឯកភាពគោលដៅ uptime ជាមួយអាជីវកម្ម',
          'ជ្រើស Multi-Region ព្រោះ uptime ជាគោលដៅតែមួយគត់ដែលសំខាន់ ហើយថវិកាអាចរកបានបន្ថែមនៅពេលក្រោយ',
          'ដាក់ Multi-Region active-active ភ្លាម ព្រោះ Well-Architected តម្រូវឱ្យមាន 2 Region សម្រាប់គ្រប់កម្មវិធី',
          'លុប backup និង standby database ចោលទាំងអស់ ដើម្បីឱ្យការរចនា Multi-Region មើលទៅសមនឹងថវិកា'
        ],
        e: 'គោលដៅភាពអាចរកបានគឺជាការដោះដូរផ្អែកលើអាជីវកម្ម ហើយ AWS ចែងថាការរចនាសម្រាប់ភាពអាចរកបានខ្ពស់ជាទូទៅធ្វើឱ្យថ្លៃកើនឡើង។ ឧទាហរណ៍ ការប្រៀបធៀប Multi-AZ និង Multi-Region ជួយឱ្យអ្នកឧបត្ថម្ភថ្លឹងថ្លែង uptime នឹងថវិកា។'
      } },
    { id: 's1-03', ok: 3, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/userguide/milestones.html',
      en: {
        q: 'Before launching the company-wide Employee Directory, a solutions team wants a structured way to review risks against AWS lenses, record a pre-launch snapshot, and track High-Risk Issues over time. Which AWS Well-Architected Tool workflow fits?',
        o: [
          'Attach an IAM permission boundary to every developer role and review CloudTrail each month',
          'Build a CloudWatch dashboard that automatically edits VPC route tables when load rises',
          'Send all HTTPS requests through a Gateway Load Balancer to produce a compliance score',
          'Define a workload, apply lenses, save a baseline milestone, follow the improvement plan'
        ],
        e: 'In the AWS Well-Architected Tool you define a workload, apply lenses, and answer the questions. A milestone records the workload’s state at a point in time, and the improvement plan tracks the risks to fix.'
      },
      km: {
        q: 'មុនពេលបើក Employee Directory ទូទាំងក្រុមហ៊ុន ក្រុមដំណោះស្រាយចង់ពិនិត្យហានិភ័យតាម AWS lens, កត់ត្រារូបភាពមុនដាក់ឱ្យប្រើ និងតាមដាន High-Risk Issues ជាបន្តបន្ទាប់។ តើលំហូរការងារ AWS Well-Architected Tool ណាមួយសមស្រប?',
        o: [
          'ភ្ជាប់ IAM permission boundary លើគ្រប់ role អ្នកអភិវឌ្ឍន៍ ហើយពិនិត្យ CloudTrail ជារៀងរាល់ខែ',
          'បង្កើតផ្ទាំង CloudWatch ដែលកែ VPC route table ដោយស្វ័យប្រវត្តិពេលបន្ទុកកើនឡើង',
          'បញ្ជូនសំណើ HTTPS ទាំងអស់តាម Gateway Load Balancer ដើម្បីបង្កើតពិន្ទុអនុលោមភាព',
          'កំណត់ workload អនុវត្ត lens រក្សាទុក milestone ជា baseline និងធ្វើតាម improvement plan'
        ],
        e: 'ក្នុង AWS Well-Architected Tool អ្នកកំណត់ workload អនុវត្ត lens និងឆ្លើយសំណួរ។ milestone កត់ត្រាស្ថានភាពរបស់ workload នៅពេលជាក់លាក់មួយ ហើយ improvement plan តាមដានហានិភ័យដែលត្រូវកែ។'
      } },
    { id: 's1-04', ok: 1, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html',
      en: {
        q: 'During an architecture review, the team replaces oversized 24/7 EC2 instances with right-sized Auto Scaling compute and Lambda functions for bursty tasks. Beyond Cost Optimization, which Well-Architected pillar is directly served by removing idle compute?',
        o: [
          'Security, because smaller instances automatically block every unauthorized API request',
          'Sustainability, because better use of provisioned resources reduces the resources needed',
          'Operational Excellence, because idle servers are unable to emit any logs or metrics at all',
          'Data residency, because serverless functions never keep data inside any AWS Region at all'
        ],
        e: 'The Sustainability pillar is about reducing energy use and raising efficiency by getting more from provisioned resources and minimizing the total resources required, so removing idle compute serves it as well as cost.'
      },
      km: {
        q: 'ក្នុងការពិនិត្យស្ថាបត្យកម្ម ក្រុមការងារប្តូរ EC2 ធំលើសតម្រូវការដែលរត់ 24/7 ទៅ Auto Scaling ទំហំសមស្រប និង Lambda function សម្រាប់ការងារហក់ឡើង។ ក្រៅពី Cost Optimization តើសសរស្តម្ភ Well-Architected ណាមួយទទួលផលដោយផ្ទាល់ពីការលុបធនធាន compute ដែលនៅទំនេរ?',
        o: [
          'Security ព្រោះ instance តូចជាងរារាំងសំណើ API គ្មានសិទ្ធិទាំងអស់ដោយស្វ័យប្រវត្តិ',
          'Sustainability ព្រោះការប្រើធនធានដែលបានផ្តល់ឱ្យបានល្អជាង កាត់បន្ថយធនធានសរុបដែលត្រូវការ',
          'Operational Excellence ព្រោះ server ដែលទំនេរមិនអាចបញ្ចេញ log ឬ metric បានទាល់តែសោះ',
          'Data residency ព្រោះ serverless function មិនដែលរក្សាទុកទិន្នន័យក្នុង AWS Region ណាមួយឡើយ'
        ],
        e: 'សសរស្តម្ភ Sustainability គឺអំពីការកាត់បន្ថយថាមពល និងបង្កើនប្រសិទ្ធភាពដោយទាញប្រយោជន៍ពីធនធានដែលបានផ្តល់ឱ្យបានច្រើន និងប្រើធនធានសរុបឱ្យតិចបំផុត ដូច្នេះការលុប compute ទំនេរបម្រើវា ក៏ដូចជាបម្រើថ្លៃចំណាយដែរ។'
      } },
    { id: 's1-05', ok: 2, ref: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html',
      en: {
        q: 'When an employee updates their profile, the directory must resize a photo, notify a badge-printing service, and write an HR audit record—without slowing down the user’s browser if the badge service lags. Which pattern fits best?',
        o: [
          'A synchronous three-tier web server that calls all three downstream services before replying',
          'Temporary task queues stored on an EC2 instance store scratch volume in one Availability Zone',
          'An event-driven design using SQS, SNS, or EventBridge to decouple the API from workers',
          'A static S3 website that opens SQL connections to Amazon RDS straight from the browser'
        ],
        e: 'Putting a queue or event bus between the API and the workers decouples them, so a slow consumer or a traffic spike does not block the caller. SQS is described as a queue that lets you integrate and decouple distributed components.'
      },
      km: {
        q: 'ពេលបុគ្គលិកកែប្រវត្តិរូប ប្រព័ន្ធត្រូវបង្រួមរូបថត ជូនដំណឹងសេវាបោះពុម្ពកាត និងកត់ត្រាសវនកម្ម HR — ដោយមិនធ្វើឱ្យកម្មវិធីរុករករបស់អ្នកប្រើយឺត ប្រសិនបើសេវាកាតដើរយឺត។ តើលំនាំណាមួយសមស្របបំផុត?',
        o: [
          'Web server បីស្រទាប់បែបសមកាល ដែលហៅសេវាខាងក្រោយទាំងបីគ្រប់គ្នាមុនពេលឆ្លើយតប',
          'ទុក queue ការងារបណ្តោះអាសន្នលើថាស instance store របស់ EC2 ក្នុង Availability Zone តែមួយ',
          'ការរចនាតាមព្រឹត្តិការណ៍ដែលប្រើ SQS, SNS ឬ EventBridge ដើម្បីញែក API ចេញពី worker',
          'គេហទំព័រ S3 ឋិតិវន្តដែលបើកការតភ្ជាប់ SQL ទៅ Amazon RDS ផ្ទាល់ពីកម្មវិធីរុករក'
        ],
        e: 'ការដាក់ queue ឬ event bus រវាង API និង worker ញែកពួកវាចេញពីគ្នា ដូច្នេះ consumer ដែលយឺត ឬចរាចរណ៍ហក់ឡើងមិនរាំងស្ទះអ្នកហៅឡើយ។ SQS ត្រូវបានពណ៌នាថាជា queue ដែលជួយភ្ជាប់ និងញែកផ្នែកនៃប្រព័ន្ធចែកចាយ។'
      } }
  ]
};
