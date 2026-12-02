/* Creating Cloud Solutions using AWS — data/quiz/s4.js
   Module 4 knowledge check: five scenario questions covering Performance and Cost, ending with the capstone design. */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.s4 = {
  id: 's4', module: 3,
  q: [
    { id: 's4-01', ok: 3, ref: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html',
      en: {
        q: 'A web tier behind an ALB must follow traffic that rises and falls through the day, without hand-tuned thresholds. Which scaling setup fits?',
        o: [
          'A target tracking policy on the load balancer’s total request count, so capacity follows overall traffic',
          'A simple scaling policy with one alarm that adds a single instance each time CPU passes a threshold',
          'Only scheduled actions at fixed times, since dynamic policies cannot react to changing load',
          'A target tracking policy on average CPU or request count per target, so capacity follows demand'
        ],
        e: 'Target tracking holds a metric near a target the way a thermostat holds a temperature, and AWS recommends it with a metric that moves opposite to capacity, such as average CPU or request count per target. The load balancer’s total RequestCount does not fall when you add instances, so it is the tempting but unsuitable metric.'
      },
      km: {
        q: 'ស្រទាប់វេបនៅពីក្រោយ ALB ត្រូវតាមចរាចរដែលឡើងចុះពេញមួយថ្ងៃ ដោយមិនបាច់កែ threshold ដោយដៃ។ តើការរៀបចំ scaling ណាសមស្រប?',
        o: [
          'target tracking policy លើចំនួនសំណើសរុបរបស់ load balancer ដើម្បីឱ្យសមត្ថភាពតាមចរាចរទាំងមូល',
          'simple scaling policy ដែលមាន alarm មួយ ហើយបន្ថែម instance មួយរាល់ពេល CPU ហួស threshold',
          'មានតែ scheduled action នៅម៉ោងថេរ ព្រោះ policy ថាមវន្តមិនអាចឆ្លើយតបនឹងបន្ទុកដែលប្តូរ',
          'target tracking policy លើ CPU មធ្យម ឬចំនួនសំណើក្នុងមួយ target ដើម្បីតាមបន្ទុក'
        ],
        e: 'target tracking រក្សា metric ឱ្យនៅជិតគោលដៅ ដូច thermostat រក្សាសីតុណ្ហភាព ហើយ AWS ណែនាំវាជាមួយ metric ដែលផ្លាស់ប្តូរផ្ទុយនឹងសមត្ថភាព ដូចជា CPU មធ្យម ឬចំនួនសំណើក្នុងមួយ target។ RequestCount សរុបរបស់ load balancer មិនធ្លាក់ចុះពេលអ្នកបន្ថែម instance ទេ ដូច្នេះវាជា metric គួរឱ្យចាប់អារម្មណ៍ ប៉ុន្តែមិនសមស្រប។'
      } },
    { id: 's4-02', ok: 1, ref: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html',
      en: {
        q: 'An RDS MySQL database in a Multi-AZ deployment slows down when analysts run large reports. What offloads those reads?',
        o: [
          'Point the reports at the Multi-AZ standby, which already holds a synchronous copy of the data',
          'Create a read replica and point the reports at it, accepting that its data can lag slightly',
          'Turn on read replica Auto Scaling in RDS, which adds replicas by itself as read load rises',
          'Put DAX in front of the database, since it caches any query for any RDS engine'
        ],
        e: 'A read replica is a read-only copy kept up to date asynchronously, so it takes the report load but can be slightly stale. The Multi-AZ standby exists for failover and can’t serve read traffic; RDS does not autoscale read replicas; and DAX works with DynamoDB only.'
      },
      km: {
        q: 'មូលដ្ឋានទិន្នន័យ RDS MySQL ក្នុងការដាក់ពង្រាយ Multi-AZ យឺតពេលអ្នកវិភាគដំណើរការរបាយការណ៍ធំៗ។ តើអ្វីដែលផ្ទេរបន្ទុកអានទាំងនោះចេញ?',
        o: [
          'ចង្អុលរបាយការណ៍ទៅ standby របស់ Multi-AZ ដែលមានច្បាប់ចម្លងទិន្នន័យស្របគ្នារួចហើយ',
          'បង្កើត read replica ហើយចង្អុលរបាយការណ៍ទៅវា ដោយទទួលយកថាទិន្នន័យរបស់វាអាចយឺតបន្តិច',
          'បើក Auto Scaling របស់ read replica ក្នុង RDS ដែលបន្ថែម replica ដោយខ្លួនឯងពេលបន្ទុកអានកើនឡើង',
          'ដាក់ DAX នៅមុខមូលដ្ឋានទិន្នន័យ ព្រោះវា cache សំណួរណាក៏បានសម្រាប់ engine RDS ណាក៏បាន'
        ],
        e: 'read replica ជាច្បាប់ចម្លងសម្រាប់អានតែប៉ុណ្ណោះ ដែលធ្វើបច្ចុប្បន្នភាពបែបអសមកាល (asynchronous) ដូច្នេះវាទទួលបន្ទុករបាយការណ៍បាន ប៉ុន្តែអាចចាស់បន្តិច។ standby របស់ Multi-AZ មានសម្រាប់ failover ហើយមិនអាចបម្រើចរាចរអានបានទេ RDS មិនមាន autoscaling សម្រាប់ read replica ទេ ហើយ DAX ដំណើរការជាមួយ DynamoDB តែប៉ុណ្ណោះ។'
      } },
    { id: 's4-03', ok: 0, ref: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html',
      en: {
        q: 'Photos in a private S3 bucket load slowly for staff abroad. Which change speeds delivery and keeps the bucket private?',
        o: [
          'Serve them through CloudFront with origin access control, so only it can read the bucket',
          'Put AWS Global Accelerator in front of the bucket, which caches the photos near every viewer',
          'Add a Route 53 latency routing record, which keeps copies of the photos in the nearest Region',
          'Make the bucket public, because S3 already serves every viewer from the closest location'
        ],
        e: 'CloudFront caches copies at edge locations near viewers, and an origin access control plus a bucket policy lets only your distribution read the private bucket. Global Accelerator does not cache and takes ALB, NLB, EC2, or Elastic IP endpoints; latency routing only picks a Region; making the bucket public gives up the privacy requirement.'
      },
      km: {
        q: 'រូបថតក្នុង S3 bucket ឯកជនផ្ទុកយឺតសម្រាប់បុគ្គលិកនៅបរទេស។ តើការផ្លាស់ប្តូរអ្វីបង្កើនល្បឿនដឹកជូន ហើយរក្សា bucket ឱ្យនៅឯកជន?',
        o: [
          'បម្រើតាម CloudFront ជាមួយ origin access control ដើម្បីឱ្យតែវាអាចអាន bucket',
          'ដាក់ AWS Global Accelerator នៅមុខ bucket ហើយវា cache រូបថតក្បែរអ្នកមើលនីមួយៗ',
          'បន្ថែម Route 53 latency routing record ហើយវារក្សាច្បាប់ចម្លងរូបថតក្នុង Region ជិតបំផុត',
          'ធ្វើឱ្យ bucket សាធារណៈ ព្រោះ S3 បម្រើអ្នកមើលគ្រប់គ្នាពីទីតាំងជិតបំផុតរួចហើយ'
        ],
        e: 'CloudFront cache ច្បាប់ចម្លងនៅ edge location ក្បែរអ្នកមើល ហើយ origin access control រួមជាមួយ bucket policy អនុញ្ញាតតែ distribution របស់អ្នកអាន bucket ឯកជន។ Global Accelerator មិន cache ទេ ហើយទទួល endpoint ជា ALB, NLB, EC2 ឬ Elastic IP។ latency routing គ្រាន់តែជ្រើស Region ហើយការធ្វើ bucket សាធារណៈបោះបង់តម្រូវការឯកជនភាព។'
      } },
    { id: 's4-04', ok: 2, ref: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html',
      en: {
        q: 'A team stores photos whose access pattern is unpredictable and wants to avoid retrieval fees. Which S3 storage class fits?',
        o: [
          'S3 Standard-IA, because it automatically moves objects between tiers whenever access changes',
          'S3 Glacier Deep Archive, because it is the cheapest and still fast enough to browse the photos',
          'S3 Intelligent-Tiering, which shifts objects between tiers by access, with no retrieval fees',
          'S3 One Zone-IA, because one AZ lowers the price and nothing is lost if that AZ is lost'
        ],
        e: 'Intelligent-Tiering shifts objects between access tiers automatically and has no retrieval fees; the price is a small monthly monitoring fee per object. Standard-IA is a fixed class with retrieval fees, Deep Archive needs a restore that takes hours, and One Zone-IA data is lost if its AZ is lost.'
      },
      km: {
        q: 'ក្រុមមួយផ្ទុករូបថតដែលគំរូនៃការចូលមើលមិនអាចទាយបាន ហើយចង់ជៀសវាងថ្លៃទាញយកមកវិញ។ តើ S3 storage class ណាសមស្រប?',
        o: [
          'S3 Standard-IA ព្រោះវាផ្លាស់ប្តូរវត្ថុរវាង tier ដោយស្វ័យប្រវត្តិរាល់ពេលការចូលមើលប្តូរ',
          'S3 Glacier Deep Archive ព្រោះវាថោកបំផុត ហើយលឿនគ្រប់គ្រាន់សម្រាប់មើលរូបថតទាំងនេះ',
          'S3 Intelligent-Tiering ផ្លាស់ប្តូរវត្ថុរវាង tier តាមការចូលមើល ហើយគ្មានថ្លៃទាញយក',
          'S3 One Zone-IA ព្រោះ AZ តែមួយបន្ថយតម្លៃ ហើយគ្មានអ្វីបាត់ពេល AZ នោះខូច'
        ],
        e: 'Intelligent-Tiering ផ្លាស់ប្តូរវត្ថុរវាង tier ចូលមើលដោយស្វ័យប្រវត្តិ ហើយគ្មានថ្លៃទាញយកមកវិញ ថ្លៃរបស់វាគឺថ្លៃតាមដានតិចតួចប្រចាំខែក្នុងមួយវត្ថុ។ Standard-IA ជា class ថេរដែលមានថ្លៃទាញយកមកវិញ Deep Archive ត្រូវ restore ដែលចំណាយពេលច្រើនម៉ោង ហើយទិន្នន័យ One Zone-IA ត្រូវបាត់ប្រសិនបើ AZ របស់វាបាត់។'
      } },
    { id: 's4-05', ok: 1, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_fault_isolation_multiaz_region_system.html',
      en: {
        q: 'The Employee Directory brief asks for 99.9% availability, HR data in one Region, and a tight budget. Which design follows from that brief?',
        o: [
          'One AZ with the largest instances, since bigger servers remove the need for redundancy',
          'Two AZs in one Region: an ALB with Auto Scaling, plus Multi-AZ RDS for the data',
          'Active-active in two Regions, because the highest possible availability always wins',
          'One instance and one database with nightly backups, because the budget outranks the target'
        ],
        e: 'Multi-AZ in a single Region meets a 99.9% example target and keeps the data in one Region without the cost and complexity of multi-Region, which AWS says to use only when business requirements call for it. One AZ and single instances stay single points of failure, and active-active in two Regions overbuys for this brief.'
      },
      km: {
        q: 'brief របស់ Employee Directory ស្នើភាពអាចរកបាន 99.9% ទិន្នន័យ HR នៅ Region តែមួយ និងថវិកាតឹងរ៉ឹង។ តើការរចនាណាដែលកើតចេញពី brief នោះ?',
        o: [
          'AZ តែមួយដែលមាន instance ធំបំផុត ព្រោះម៉ាស៊ីនធំជាងលុបបំបាត់តម្រូវការមានបម្រុង',
          'AZ ពីរក្នុង Region តែមួយ៖ ALB ជាមួយ Auto Scaling និង RDS Multi-AZ សម្រាប់ទិន្នន័យ',
          'active-active ក្នុង Region ពីរ ព្រោះភាពអាចរកបានខ្ពស់បំផុតតែងតែឈ្នះ',
          'instance មួយ និងមូលដ្ឋានទិន្នន័យមួយ ជាមួយការបម្រុងទុកពេលយប់ ព្រោះថវិកាសំខាន់ជាងគោលដៅ'
        ],
        e: 'Multi-AZ ក្នុង Region តែមួយបំពេញគោលដៅឧទាហរណ៍ 99.9% ហើយរក្សាទិន្នន័យក្នុង Region តែមួយ ដោយមិនមានថ្លៃ និងភាពស្មុគស្មាញរបស់ multi-Region ដែល AWS ថាត្រូវប្រើតែពេលតម្រូវការអាជីវកម្មទាមទារ។ AZ តែមួយ និង instance តែមួយនៅតែជាចំណុចបរាជ័យតែមួយ ហើយ active-active ក្នុង Region ពីរទិញលើសសម្រាប់ brief នេះ។'
      } }
  ]
};
