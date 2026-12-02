/* AWS Technical Essentials — data/quiz/m6.js
   Module 6 (Chapter 6) knowledge check: five original questions covering Monitoring, Load Balancing, and Scaling.
   Fields: ok = index of the correct option (0-3), ref = official AWS documentation (https). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.m6 = {
  id: 'm6', module: 5,
  q: [
    { id: 'm6-01', ok: 1, ref: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html',
      en: {
        q: 'An engineer wants to find out which IAM user called the API to delete an Employee Directory security group rule yesterday. Which service provides that audit record?',
        o: [
          'Amazon CloudWatch Dashboards for metric graphs',
          'AWS CloudTrail for account API call history',
          'Elastic Load Balancing target health checks',
          'Amazon EC2 Auto Scaling target tracking'
        ],
        e: 'AWS CloudTrail records an audit trail of AWS API calls—showing who made the call, when, and from where—whereas Amazon CloudWatch focuses on operational metrics, logs, and performance alarms.'
      },
      km: {
        q: 'វិស្វករម្នាក់ចង់ដឹងថា IAM user ណាបានហៅ API លុបក្បួន security group របស់ Employee Directory កាលពីម្សិលមិញ។ តើសេវាកម្មមួយណាផ្តល់កំណត់ត្រាសវនកម្មនោះ?',
        o: [
          'Amazon CloudWatch Dashboards សម្រាប់ក្រាហ្វ metric',
          'AWS CloudTrail សម្រាប់ប្រវត្តិការហៅ API ក្នុងគណនី',
          'Elastic Load Balancing សម្រាប់ពិនិត្យសុខភាពគោលដៅ',
          'Amazon EC2 Auto Scaling សម្រាប់ target tracking'
        ],
        e: 'AWS CloudTrail កត់ត្រាសវនកម្មការហៅ AWS API ដោយបង្ហាញថានរណាហៅ ពេលណា និងពីណា ចំណែក Amazon CloudWatch ផ្តោតលើ metrics, logs និង alarms ប្រតិបត្តិការ។'
      } },
    { id: 'm6-02', ok: 3, ref: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Using-CloudWatch-Alarms.html',
      en: {
        q: 'You create a CloudWatch alarm that monitors EC2 CPU utilization, and it immediately shows INSUFFICIENT_DATA. What does this alarm state mean?',
        o: [
          'CPU utilization has exceeded 100% across all Availability Zones',
          'The metric is safely within the threshold and no action is needed',
          'Amazon SNS has permanently blocked email notifications',
          'The alarm just started, the metric is unavailable, or enough data points are missing to evaluate'
        ],
        e: 'A CloudWatch alarm is always in OK (within threshold), ALARM (threshold breached), or INSUFFICIENT_DATA, which indicates the alarm just started or lacks enough metric data points to determine its state.'
      },
      km: {
        q: 'អ្នកបង្កើត CloudWatch alarm តាមដាន CPU របស់ EC2 ហើយវាបង្ហាញ INSUFFICIENT_DATA ភ្លាមៗ។ តើស្ថានភាព alarm នេះមានន័យដូចម្តេច?',
        o: [
          'ការប្រើប្រាស់ CPU បានលើស 100% ឆ្លងកាត់គ្រប់ Availability Zones',
          'metric ស្ថិតក្នុងកម្រិតសុវត្ថិភាព ហើយមិនចាំបាច់មានសកម្មភាពទេ',
          'Amazon SNS បានបិទការជូនដំណឹងតាមអ៊ីមែលជាអចិន្ត្រៃយ៍',
          'alarm ទើបចាប់ផ្តើម metric មិនទាន់មាន ឬខ្វះចំណុចទិន្នន័យគ្រប់គ្រាន់ដើម្បីវាយតម្លៃ'
        ],
        e: 'CloudWatch alarm តែងស្ថិតក្នុង OK (ក្នុងកម្រិត), ALARM (លើសកម្រិត) ឬ INSUFFICIENT_DATA ដែលមានន័យថា alarm ទើបចាប់ផ្តើម ឬខ្វះទិន្នន័យគ្រប់គ្រាន់ដើម្បីកំណត់ស្ថានភាព។'
      } },
    { id: 'm6-03', ok: 0, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html',
      en: {
        q: 'Why does horizontal scaling across multiple Availability Zones eliminate single points of failure better than vertical scaling on one larger EC2 instance?',
        o: [
          'If one instance or Availability Zone fails, healthy instances in another zone keep serving requests',
          'Vertical scaling automatically copies EC2 RAM across every AWS Region',
          'Larger EC2 instance types never experience hardware or operating system failures',
          'Horizontal scaling removes the need for a VPC or security groups'
        ],
        e: 'Upgrading one instance vertically still leaves one machine and one Availability Zone as a single point of failure. Running multiple smaller instances across AZs isolates failures so remaining instances keep serving traffic.'
      },
      km: {
        q: 'ហេតុអ្វីការពង្រីកផ្តេក (horizontal scaling) ឆ្លង Availability Zones ច្រើនលុបបំបាត់ចំណុចបរាជ័យតែមួយប្រសើរជាងការពង្រីកបញ្ឈរ (vertical scaling) លើ EC2 ធំតែមួយ?',
        o: [
          'បើ instance មួយ ឬ Availability Zone មួយដាច់ instances ល្អក្នុង zone ផ្សេងនៅតែបម្រើសំណើ',
          'Vertical scaling ចម្លង RAM របស់ EC2 ទៅគ្រប់ AWS Region ដោយស្វ័យប្រវត្តិ',
          'EC2 instance type ធំៗមិនដែលជួបការខូចផ្នែករឹង ឬប្រព័ន្ធប្រតិបត្តិការឡើយ',
          'Horizontal scaling លុបបំបាត់តម្រូវការប្រើ VPC ឬ security groups'
        ],
        e: 'ការដំឡើងទំហំ instance តែមួយនៅតែបន្សល់ម៉ាស៊ីន និង AZ តែមួយជាចំណុចបរាជ័យតែមួយ។ ការរត់ instances តូចៗច្រើនឆ្លង AZ ញែកកំហុសឱ្យ instances ផ្សេងទៀតបន្តបម្រើចរាចរណ៍។'
      } },
    { id: 'm6-04', ok: 2, ref: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health.html',
      en: {
        q: 'An Application Load Balancer routes Employee Directory HTTPS traffic to a target group spanning AZ 1 and AZ 2. One EC2 instance in AZ 1 stops passing its /health check. What does the ALB do?',
        o: [
          'It shuts down the entire load balancer until an operator restarts the EC2 instance',
          'It switches the listener from HTTPS to TCP Layer 4 automatically',
          'It stops sending traffic to the unhealthy instance and routes requests only to healthy targets',
          'It updates the IAM role attached to the unhealthy EC2 instance'
        ],
        e: 'Elastic Load Balancing runs periodic health checks against registered targets and routes traffic only to targets reporting healthy, isolating failed instances automatically without manual intervention.'
      },
      km: {
        q: 'Application Load Balancer បញ្ជូនចរាចរណ៍ HTTPS របស់ Employee Directory ទៅ target group ឆ្លង AZ 1 និង AZ 2។ EC2 instance មួយក្នុង AZ 1 ឈប់ជាប់ /health check។ តើ ALB ធ្វើអ្វី?',
        o: [
          'វាបិទ load balancer ទាំងមូលរហូតដល់អ្នកគ្រប់គ្រងចាប់ផ្តើម EC2 ឡើងវិញ',
          'វាប្តូរ listener ពី HTTPS ទៅ TCP Layer 4 ដោយស្វ័យប្រវត្តិ',
          'វាឈប់ផ្ញើចរាចរណ៍ទៅ instance គ្មានសុខភាព ហើយបញ្ជូនសំណើតែទៅគោលដៅមានសុខភាពល្អ',
          'វាធ្វើបច្ចុប្បន្នភាព IAM role ដែលភ្ជាប់លើ EC2 instance ខូចនោះ'
        ],
        e: 'Elastic Load Balancing ធ្វើ health checks ជាប្រចាំលើគោលដៅចុះឈ្មោះ ហើយបញ្ជូនចរាចរណ៍តែទៅគោលដៅដែលមានសុខភាពល្អប៉ុណ្ណោះ ដោយញែក instance ខូចចេញដោយស្វ័យប្រវត្តិ។'
      } },
    { id: 'm6-05', ok: 1, ref: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html',
      en: {
        q: 'Your Employee Directory Auto Scaling group uses Minimum 2, Desired 2, Maximum 6, and a target tracking policy at 50% average CPU. When Monday traffic pushes CPU to 78%, what happens?',
        o: [
          'Auto Scaling shrinks the group below Minimum 2 to save money',
          'Auto Scaling launches additional instances from the launch template up to Maximum 6 until average CPU returns near 50%',
          'Auto Scaling upgrades the existing two instances vertically without changing their count',
          'CloudWatch deletes the target group and routes users directly to Amazon S3'
        ],
        e: 'A target tracking scaling policy automatically scales desired capacity out using the launch template when the metric rises above its target (50% CPU), while respecting the Maximum ceiling of 6 instances.'
      },
      km: {
        q: 'Auto Scaling group របស់ Employee Directory ប្រើ Minimum 2, Desired 2, Maximum 6 និងគោលការណ៍ target tracking នៅ CPU មធ្យម 50%។ ពេលចរាចរណ៍ថ្ងៃច័ន្ទរុញ CPU ដល់ 78% តើមានអ្វីកើតឡើង?',
        o: [
          'Auto Scaling បង្រួមចំនួនក្រុមឱ្យទាបជាង Minimum 2 ដើម្បីសន្សំថ្លៃ',
          'Auto Scaling បើក instances បន្ថែមពី launch template រហូតដល់អតិបរមា 6 គ្រឿង រហូតដល់ CPU មធ្យមត្រឡប់ក្បែរ 50%',
          'Auto Scaling ដំឡើងទំហំ instances ទាំងពីរដែលមានស្រាប់ដោយមិនប្តូរចំនួន',
          'CloudWatch លុប target group ហើយបញ្ជូនអ្នកប្រើត្រង់ទៅ Amazon S3'
        ],
        e: 'គោលការណ៍ target tracking scaling បន្ថែម desired capacity ដោយស្វ័យប្រវត្តិតាម launch template ពេល metric ឡើងលើសគោលដៅ (50% CPU) ខណៈគោរពព្រំដែនអតិបរមា 6 instances។'
      } }
  ]
};
