/* Creating Cloud Solutions using AWS — data/quiz/s3.js
   Module 3 knowledge check: five scenario questions covering Designing Resilient Architectures
   (loose coupling, high availability, disaster recovery, serverless and event-driven design). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.s3 = {
  id: 's3', module: 2,
  q: [
    { id: 's3-01', ok: 0, ref: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html',
      en: {
        q: 'A few corrupted messages make the worker crash every time it receives them, so they keep reappearing and slow the whole SQS queue. What is the right fix?',
        o: [
          'Add a dead-letter queue with a maxReceiveCount, so failing messages move out of the way',
          'Raise the visibility timeout, so each failing message stays hidden for longer before it returns',
          'Change the queue to FIFO, because strict ordering stops a failing message from being retried',
          'Publish the messages to an SNS topic instead, because topics drop a message once it has failed'
        ],
        e: 'A dead-letter queue takes a message out of the source queue after it has been received maxReceiveCount times, so you can inspect it later. A longer visibility timeout only delays the next retry, and the bad message still comes back.'
      },
      km: {
        q: 'សារខូចមួយចំនួនធ្វើឱ្យ worker គាំងរាល់ពេលទទួលវា ដូច្នេះវាលេចឡើងម្តងហើយម្តងទៀត ហើយធ្វើឱ្យ SQS queue ទាំងមូលយឺត។ តើដំណោះស្រាយត្រឹមត្រូវជាអ្វី?',
        o: [
          'បន្ថែម dead-letter queue ជាមួយ maxReceiveCount ដើម្បីឱ្យសារដែលបរាជ័យចេញពីផ្លូវ',
          'បង្កើន visibility timeout ដើម្បីឱ្យសារដែលបរាជ័យនីមួយៗនៅលាក់យូរជាងមុន មុនវាត្រឡប់មកវិញ',
          'ប្តូរ queue ទៅជា FIFO ព្រោះលំដាប់តឹងរ៉ឹងបញ្ឈប់សារដែលបរាជ័យមិនឱ្យព្យាយាមម្តងទៀត',
          'ផ្សាយសារទៅ SNS topic ជំនួសវិញ ព្រោះ topic បោះបង់សារ ពេលវាបរាជ័យម្តង'
        ],
        e: 'dead-letter queue ដកសារចេញពី queue ប្រភព បន្ទាប់ពីវាត្រូវបានទទួល maxReceiveCount ដង ដូច្នេះអ្នកអាចពិនិត្យវាពេលក្រោយ។ visibility timeout វែងជាងគ្រាន់តែពន្យារការព្យាយាមបន្ទាប់ ហើយសារអាក្រក់នៅតែត្រឡប់មកវិញ។'
      } },
    { id: 's3-02', ok: 2, ref: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html',
      en: {
        q: 'A team turns on RDS Multi-AZ as a Multi-AZ DB instance deployment and expects reports to run faster on the standby. What actually happens?',
        o: [
          'The standby serves reads as well, so reports move there and the primary gets lighter',
          'Reads are shared across the primary and the standby only when the standby is in another Region',
          'The standby only waits for a failure; use read replicas or a Multi-AZ DB cluster to scale reads',
          'Reads move to the standby once the primary reaches high load, because failover is automatic'
        ],
        e: 'In a Multi-AZ DB instance deployment the standby exists for automatic failover and cannot serve read traffic. For reads, use read replicas or a Multi-AZ DB cluster, whose two standbys are readable. Failover is not triggered by load.'
      },
      km: {
        q: 'ក្រុមមួយបើក RDS Multi-AZ ជា Multi-AZ DB instance deployment ហើយរំពឹងថារបាយការណ៍រត់លឿនជាងលើ standby។ តើពិតជាមានអ្វីកើតឡើង?',
        o: [
          'standby បម្រើការអានផងដែរ ដូច្នេះរបាយការណ៍ទៅទីនោះ ហើយ primary ស្រាលជាងមុន',
          'ការអានត្រូវចែកគ្នារវាង primary និង standby តែពេល standby នៅ Region ផ្សេងប៉ុណ្ណោះ',
          'standby គ្រាន់តែរង់ចាំការបរាជ័យ ត្រូវប្រើ read replica ឬ Multi-AZ DB cluster ដើម្បីពង្រីកការអាន',
          'ការអានផ្លាស់ទៅ standby ពេល primary ទទួលបន្ទុកខ្ពស់ ព្រោះ failover ជាស្វ័យប្រវត្តិ'
        ],
        e: 'ក្នុង Multi-AZ DB instance deployment standby មានសម្រាប់ failover ស្វ័យប្រវត្តិ ហើយមិនអាចបម្រើចរាចរណ៍អានបានទេ។ សម្រាប់ការអាន ត្រូវប្រើ read replica ឬ Multi-AZ DB cluster ដែល standby ទាំងពីររបស់វាអានបាន។ បន្ទុកមិនជំរុញ failover ឡើយ។'
      } },
    { id: 's3-03', ok: 3, ref: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html',
      en: {
        q: 'Backups run every night. A disaster hits mid-morning, and rebuilding and restoring takes the team until the evening. Which statement describes this correctly?',
        o: [
          'The hours spent rebuilding are measured by the RPO, and the data lost is measured by the RTO',
          'Both the lost data and the time down are measured by the RTO; the RPO is the backup schedule',
          'The nightly backup schedule is the RTO, and the time spent rebuilding is the RPO of the plan',
          'The data lost since last night is measured by the RPO; the time down is measured by the RTO'
        ],
        e: 'RPO is about how much data you can lose, measured as time since the last recovery point, so the data written since last night falls under RPO. RTO is how long the service is down. The two are easy to swap, and the backup schedule influences RPO, not RTO.'
      },
      km: {
        q: 'Backup រត់រាល់យប់។ គ្រោះមហន្តរាយកើតនៅពេលព្រឹក ហើយការសាងសង់ និងស្តារឡើងវិញចំណាយពេលរហូតដល់ល្ងាច។ តើសេចក្តីថ្លែងណាពិពណ៌នាត្រឹមត្រូវ?',
        o: [
          'ម៉ោងដែលចំណាយសាងសង់ឡើងវិញត្រូវវាស់ដោយ RPO ហើយទិន្នន័យដែលបាត់ត្រូវវាស់ដោយ RTO',
          'ទាំងទិន្នន័យដែលបាត់ និងពេលដែលដាច់ ត្រូវវាស់ដោយ RTO ហើយ RPO គឺកាលវិភាគ backup',
          'កាលវិភាគ backup រាល់យប់គឺ RTO ហើយពេលដែលចំណាយសាងសង់ឡើងវិញគឺ RPO នៃផែនការ',
          'ទិន្នន័យដែលបាត់តាំងពីយប់មិញត្រូវវាស់ដោយ RPO ហើយពេលដែលដាច់ត្រូវវាស់ដោយ RTO'
        ],
        e: 'RPO និយាយអំពីទិន្នន័យដែលអ្នកអាចបាត់បានប៉ុនណា វាស់ជាពេលវេលាតាំងពីចំណុចស្តារចុងក្រោយ ដូច្នេះទិន្នន័យដែលសរសេរតាំងពីយប់មិញស្ថិតក្នុង RPO។ RTO គឺសេវាកម្មដាច់យូរប៉ុនណា។ ទាំងពីរងាយប្តូរគ្នា ហើយកាលវិភាគ backup ជះឥទ្ធិពលលើ RPO មិនមែន RTO ទេ។'
      } },
    { id: 's3-04', ok: 1, ref: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
      en: {
        q: 'After a Region failure the company needs a second Region to take traffic immediately at reduced capacity, but it cannot afford a full-size copy running all the time. Which strategy fits?',
        o: [
          'Backup and restore, because backups in the second Region are rebuilt quickly when needed',
          'Warm standby, a scaled-down but fully working copy that already runs and is scaled up later',
          'Pilot light, because the always-on data lets the switched-off servers answer requests at once',
          'Multi-site active/active, because it keeps a second Region serving traffic at the lowest cost'
        ],
        e: 'Warm standby runs a small, fully functional copy all the time, so it can handle traffic at reduced capacity straight away and is then scaled up. A pilot light has its servers switched off and needs extra action first. Active/active serves traffic everywhere but is the most costly.'
      },
      km: {
        q: 'ក្រោយ Region បរាជ័យ ក្រុមហ៊ុនត្រូវការ Region ទីពីរទទួលចរាចរណ៍ភ្លាមៗក្នុងសមត្ថភាពតិច ប៉ុន្តែមិនអាចចំណាយលើច្បាប់ចម្លងទំហំពេញដែលដើរគ្រប់ពេលបានទេ។ តើយុទ្ធសាស្ត្រណាសម?',
        o: [
          'Backup និង restore ព្រោះ backup ក្នុង Region ទីពីរត្រូវបានសាងសង់ឡើងវិញយ៉ាងលឿនពេលត្រូវការ',
          'Warm standby ជាច្បាប់ចម្លងបង្រួមទំហំប៉ុន្តែដំណើរការពេញលេញ ដែលដើររួច ហើយពង្រីកក្រោយ',
          'Pilot light ព្រោះទិន្នន័យដែលបើកជានិច្ចឱ្យ server ដែលបិទឆ្លើយសំណើបានភ្លាម',
          'Multi-site active/active ព្រោះវាឱ្យ Region ទីពីរបម្រើចរាចរណ៍ក្នុងថ្លៃទាបបំផុត'
        ],
        e: 'Warm standby ដំណើរការច្បាប់ចម្លងតូចដែលមានមុខងារពេញលេញគ្រប់ពេល ដូច្នេះវាអាចដោះស្រាយចរាចរណ៍ក្នុងសមត្ថភាពតិចភ្លាមៗ រួចពង្រីក។ pilot light មាន server បិទ ហើយត្រូវការសកម្មភាពបន្ថែមជាមុន។ Active/active បម្រើចរាចរណ៍គ្រប់កន្លែង ប៉ុន្តែថ្លៃបំផុត។'
      } },
    { id: 's3-05', ok: 0, ref: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html',
      en: {
        q: 'A Lambda function makes thumbnails when photos are uploaded to a bucket, but it is invoked again and again without end. What is the most likely cause?',
        o: [
          'It saves the thumbnails into the same bucket that triggers it, so every thumbnail starts it again',
          'S3 delivers each notification exactly once, so Lambda must be retrying because its timeout is too low',
          'The account concurrency limit is too high, so Lambda starts too many copies for each upload',
          'API Gateway is missing in front of the function, so uploads are sent to Lambda more than once'
        ],
        e: 'Writing output into the bucket that triggers the function can start an execution loop; write results to another bucket or use a prefix filter. S3 notifications are designed to be delivered at least once, not exactly once, so a repeat can happen, but that does not explain an endless loop.'
      },
      km: {
        q: 'Lambda function មួយបង្កើតរូបតូចពេលរូបភាពត្រូវផ្ទុកឡើង bucket ប៉ុន្តែវាត្រូវបានហៅម្តងហើយម្តងទៀតមិនចេះចប់។ តើមូលហេតុទំនងជាងគេជាអ្វី?',
        o: [
          'វារក្សាទុករូបតូចក្នុង bucket តែមួយដែលជំរុញវា ដូច្នេះរូបតូចនីមួយៗចាប់ផ្តើមវាម្តងទៀត',
          'S3 បញ្ជូន notification នីមួយៗយ៉ាងច្បាស់តែម្តង ដូច្នេះ Lambda ត្រូវតែព្យាយាមម្តងទៀត ព្រោះ timeout ទាបពេក',
          'ដែនកំណត់ concurrency របស់គណនីខ្ពស់ពេក ដូច្នេះ Lambda ចាប់ផ្តើមច្បាប់ចម្លងច្រើនពេកសម្រាប់ការផ្ទុកនីមួយៗ',
          'ខ្វះ API Gateway នៅមុខ function ដូច្នេះការផ្ទុកឡើងត្រូវផ្ញើទៅ Lambda លើសពីម្តង'
        ],
        e: 'ការសរសេរលទ្ធផលទៅ bucket ដែលជំរុញ function អាចចាប់ផ្តើមរង្វិលជុំប្រតិបត្តិ ដូច្នេះត្រូវសរសេរលទ្ធផលទៅ bucket ផ្សេង ឬប្រើ prefix filter។ S3 notification ត្រូវបានរចនាឱ្យបញ្ជូនយ៉ាងតិចម្តង មិនមែនយ៉ាងច្បាស់ម្តងទេ ដូច្នេះការស្ទួនអាចកើតមាន ប៉ុន្តែនោះមិនពន្យល់រង្វិលជុំគ្មានទីបញ្ចប់ទេ។'
      } }
  ]
};
