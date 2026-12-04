/* AWS Technical Essentials — data/quiz/m2.js
   Module 2 knowledge check: five original questions covering Module 2 (AWS Compute).
   Fields: ok = index of the correct option (0-3), ref = official AWS documentation (https). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.m2 = {
  id: 'm2', module: 1,
  q: [
    { id: 'm2-01', ok: 2, ref: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html',
      en: {
        q: 'You stop an Amazon EBS-backed EC2 instance used for Employee Directory testing overnight instead of terminating it. How does billing and storage behave while it is stopped?',
        o: [
          'Instance compute charges continue at half rate, and the root EBS volume is deleted',
          'Both instance compute and attached EBS volume charges stop completely',
          'Instance compute charges stop, while attached EBS volumes continue incurring storage charges and remain intact',
          'The instance automatically converts into an AWS Lambda function until morning'
        ],
        e: 'When an EBS-backed EC2 instance is stopped, you stop paying for instance compute usage while the attached EBS volumes remain intact and continue incurring storage charges. Terminating deletes the instance permanently.'
      },
      km: {
        q: 'អ្នកបញ្ឈប់ (stop) EC2 instance ប្រើ EBS-backed សម្រាប់សាកល្បង Employee Directory ពេលយប់ ជំនួសឱ្យការលុប (terminate)។ តើការគិតថ្លៃ និងការផ្ទុកទិន្នន័យដំណើរការយ៉ាងណាពេលវា stopped?',
        o: [
          'ថ្លៃគណនា instance បន្តគិតពាក់កណ្តាល ហើយ root EBS volume ត្រូវបានលុបចោល',
          'ទាំងថ្លៃគណនា instance និងថ្លៃ EBS volume ដែលភ្ជាប់ឈប់គិតទាំងស្រុង',
          'ថ្លៃគណនា instance ឈប់គិត ខណៈ EBS volume ដែលភ្ជាប់នៅរក្សាទុកដដែល និងបន្តគិតថ្លៃផ្ទុក',
          'Instance បម្លែងខ្លួនជា AWS Lambda function ដោយស្វ័យប្រវត្តិរហូតដល់ព្រឹក'
        ],
        e: 'ពេលបញ្ឈប់ (stop) EC2 instance ប្រើ EBS-backed អ្នកឈប់បង់ថ្លៃគណនា instance ខណៈ EBS volume ដែលភ្ជាប់នៅរក្សាទុកដដែល និងបន្តគិតថ្លៃផ្ទុកទិន្នន័យ។ ការ terminate ទើបបិទ instance ជាអចិន្ត្រៃយ៍។'
      } },
    { id: 'm2-02', ok: 0, ref: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html',
      en: {
        q: 'Why does packaging the Employee Directory web app as a container image for Amazon ECS or Amazon EKS solve "it works on my laptop" environment mismatches?',
        o: [
          'A container packages the application code together with its runtime, libraries, and dependencies into one portable unit',
          'Containers remove the need for an operating system kernel anywhere on AWS',
          'Amazon ECS automatically rewrites Python code into compiled machine binaries',
          'Each container includes dedicated physical servers inside an AWS Availability Zone'
        ],
        e: 'Containers bundle application code with its libraries, runtime, and dependencies in a standard image so the same artifact behaves consistently from a developer laptop to Amazon ECS or Amazon EKS.'
      },
      km: {
        q: 'ហេតុអ្វីការវេចខ្ចប់កម្មវិធី web Employee Directory ជា container image សម្រាប់ Amazon ECS ឬ Amazon EKS ដោះស្រាយបញ្ហាខុសគ្នារវាងម៉ាស៊ីនអភិវឌ្ឍន៍ និងម៉ាស៊ីនផលិតកម្ម?',
        o: [
          'Container វេចខ្ចប់កូដកម្មវិធីរួមជាមួយ runtime, library និង dependency ទាំងអស់ជាឯកតាចល័តតែមួយ',
          'Container លុបបំបាត់តម្រូវការ operating system kernel គ្រប់កន្លែងលើ AWS',
          'Amazon ECS បម្លែងកូដ Python ទៅជា binary ម៉ាស៊ីនដោយស្វ័យប្រវត្តិ',
          'Container នីមួយៗរួមបញ្ចូល server រូបវន្តផ្ទាល់ខ្លួនក្នុង AWS Availability Zone'
        ],
        e: 'Container ខ្ចប់កូដកម្មវិធីជាមួយ library, runtime និង dependency ក្នុង image ស្តង់ដារតែមួយ ដើម្បីឱ្យកម្មវិធីដំណើរការដូចគ្នាពីកុំព្យូទ័រអ្នកអភិវឌ្ឍទៅដល់ Amazon ECS ឬ Amazon EKS។'
      } },
    { id: 'm2-03', ok: 3, ref: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html',
      en: {
        q: 'A small team wants to run containerized Employee Directory microservices on Amazon ECS without patching host AMIs or managing EC2 Auto Scaling groups. Which option fits best?',
        o: [
          'The Amazon ECS EC2 launch type with manual SSH patching',
          'Launching standalone Amazon EC2 Spot instances without an orchestrator',
          'Storing the container images in Amazon S3 instead of a compute service',
          'The AWS Fargate launch type on Amazon ECS'
        ],
        e: 'AWS Fargate is the serverless compute engine for containers on ECS and EKS. You define task vCPU and memory, and AWS handles provisioning, patching, and scaling the underlying compute with task-level isolation.'
      },
      km: {
        q: 'ក្រុមការងារតូចមួយចង់រត់ microservice ជា container នៃ Employee Directory លើ Amazon ECS ដោយមិនចាំបាច់ patch host AMI ឬគ្រប់គ្រង EC2 Auto Scaling group។ តើជម្រើសណាសមបំផុត?',
        o: [
          'Amazon ECS EC2 launch type ជាមួយការ patch តាម SSH ដោយដៃ',
          'បើក Amazon EC2 Spot instance ទោលដោយគ្មាន orchestrator',
          'ផ្ទុក container image ក្នុង Amazon S3 ជំនួសសេវាកម្ម compute',
          'AWS Fargate launch type លើ Amazon ECS'
        ],
        e: 'AWS Fargate គឺជាម៉ាស៊ីន compute បែប serverless សម្រាប់ container លើ ECS និង EKS។ អ្នកកំណត់ vCPU និង RAM របស់ task រួច AWS គ្រប់គ្រងការផ្តល់ ការ patch និងការពង្រីក compute ដោយញែកដាច់តាម task។'
      } },
    { id: 'm2-04', ok: 1, ref: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html',
      en: {
        q: 'When an employee uploads a photo to Amazon S3, an AWS Lambda function triggers to resize it and save a thumbnail back to S3. How should the function receive permission to read and write those S3 objects?',
        o: [
          'Embed an IAM user long-term access key directly inside the Lambda source code',
          'Attach an IAM execution role with the required S3 and CloudWatch Logs permissions to the Lambda function',
          'Open port 22 on a security group so S3 can SSH into the Lambda environment',
          'Disable IAM completely inside the AWS Region where the bucket lives'
        ],
        e: 'Lambda assumes an IAM execution role when your function runs. Granting least-privilege S3 and CloudWatch Logs permissions on that execution role avoids hardcoding long-term credentials in code.'
      },
      km: {
        q: 'ពេលបុគ្គលិកផ្ទុករូបថតទៅ Amazon S3 មុខងារ AWS Lambda ត្រូវបានហៅដើម្បីបង្រួមរូប ហើយរក្សាទុករូបតូចទៅ S3 វិញ។ តើមុខងារនេះគួរទទួលសិទ្ធិអាន និងសរសេរ S3 object ដោយរបៀបណា?',
        o: [
          'ដាក់ long-term access key របស់ IAM user ចូលក្នុងកូដ Lambda ដោយផ្ទាល់',
          'ភ្ជាប់ IAM execution role ដែលមានសិទ្ធិ S3 និង CloudWatch Logs ត្រឹមត្រូវទៅមុខងារ Lambda',
          'បើក port 22 លើ security group ដើម្បីឱ្យ S3 ចូល SSH ទៅបរិស្ថាន Lambda',
          'បិទ IAM ទាំងស្រុងនៅក្នុង AWS Region ដែល bucket ស្ថិតនៅ'
        ],
        e: 'Lambda ប្រើ IAM execution role ពេលមុខងាររបស់អ្នកដំណើរការ។ ការផ្តល់សិទ្ធិ S3 និង CloudWatch Logs កម្រិតតិចបំផុតលើ execution role ជៀសវាងការដាក់ credential រឹងក្នុងកូដ។'
      } },
    { id: 'm2-05', ok: 2, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency/perf-compute.html',
      en: {
        q: 'The Employee Directory team needs a compute service for a short-lived job that validates CSV imports for 3 seconds a few times a week, paying nothing when idle. Which compute choice fits best?',
        o: [
          'A dedicated Amazon EC2 instance running 24/7 with full OS control',
          'An Amazon EKS cluster on always-on EC2 nodes',
          'An AWS Lambda function triggered on demand when a CSV file arrives',
          'An on-premises physical server in the office closet'
        ],
        e: 'AWS Lambda is ideal for sporadic, short-lived, event-driven tasks: it scales automatically when a file arrives, finishes quickly well within timeout limits, and charges zero compute cost while idle.'
      },
      km: {
        q: 'ក្រុម Employee Directory ត្រូវការសេវាកម្ម compute សម្រាប់ការងារខ្លីរយៈពេល 3 វិនាទី ដែលពិនិត្យឯកសារ CSV ប៉ុន្មានដងក្នុងមួយសប្តាហ៍ ដោយមិនបង់ថ្លៃពេលទំនេរ។ តើជម្រើស compute ណាសមបំផុត?',
        o: [
          'Amazon EC2 instance ផ្ទាល់ដែលរត់ 24/7 ជាមួយការគ្រប់គ្រង OS ពេញ',
          'ចង្កោម Amazon EKS លើ EC2 node ដែលបើករហូត',
          'មុខងារ AWS Lambda ដែលហៅតាមតម្រូវការពេលឯកសារ CSV មកដល់',
          'server រូបវន្តនៅទីតាំងការិយាល័យផ្ទាល់'
        ],
        e: 'AWS Lambda សមបំផុតសម្រាប់ការងារខ្លី ម្តងម្កាល និងតាម event៖ វាពង្រីកស្វ័យប្រវត្តិពេលមានឯកសារមកដល់ បញ្ចប់លឿនក្នុងដែនកំណត់ timeout និងមិនគិតថ្លៃ compute ពេលទំនេរ។'
      } }
  ]
};
