/* AWS Technical Essentials — data/quiz/final.js
   Final course assessment: 15 original questions spanning all 7 chapters (Modules 1-7).
   Fields: ok = index of the correct option (0-3), ref = official AWS documentation (https). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.final = {
  id: 'final', module: -1,
  q: [
    { id: 'fin-01', ok: 1, ref: 'https://docs.aws.amazon.com/about-aws/global-infrastructure/regions_az/',
      en: {
        q: 'You need to deploy the Employee Directory so it keeps data inside a specific country for compliance while surviving a single data-center power failure. How should you place it?',
        o: [
          'Run one EC2 instance in a single Availability Zone and rely on edge locations for database writes',
          'Pick an AWS Region in that country and spread compute and database resources across multiple Availability Zones',
          'Store the database in two different Regions without enabling Multi-AZ inside either Region',
          'Disable Availability Zones so AWS places all instances on the same physical rack'
        ],
        e: 'Regions are isolated geographic locations that help meet data residency rules, while Availability Zones inside a Region provide separate fault-isolation boundaries so Multi-AZ deployments survive a single-AZ power or network failure.'
      },
      km: {
        q: 'អ្នកត្រូវដាក់ឱ្យដំណើរការ Employee Directory ដើម្បីរក្សាទិន្នន័យនៅក្នុងប្រទេសជាក់លាក់មួយតាមច្បាប់តម្រូវ និងនៅតែដំណើរការបានពេល data center មួយដាច់ភ្លើង។ តើអ្នកគួរដាក់វាដោយរបៀបណា?',
        o: [
          'ដំណើរការ EC2 instance តែមួយក្នុង Availability Zone តែមួយ ហើយពឹងផ្អែកលើ edge location សម្រាប់ការសរសេរ database',
          'ជ្រើសរើស AWS Region នៅក្នុងប្រទេសនោះ ហើយចែករំលែកធនធានគណនា និង database ឆ្លង Availability Zone ច្រើន',
          'រក្សាទុក database ក្នុង Region ពីរផ្សេងគ្នាដោយមិនបើក Multi-AZ ក្នុង Region ណាមួយទេ',
          'បិទ Availability Zones ដើម្បីឱ្យ AWS ដាក់ instance ទាំងអស់លើ rack រូបវន្តតែមួយ'
        ],
        e: 'Region គឺជាតំបន់ភូមិសាស្ត្រដាច់ដោយឡែកដែលជួយបំពេញលក្ខខណ្ឌទីតាំងទិន្នន័យ ចំណែក Availability Zones ក្នុង Region តែមួយផ្តល់ព្រំដែនញែកកំហុស ដូច្នេះការដាក់ Multi-AZ អាចទប់ទល់ការដាច់ភ្លើង ឬបណ្តាញក្នុង AZ មួយបាន។'
      } },
    { id: 'fin-02', ok: 3, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/the-shared-responsibility-model.html',
      en: {
        q: 'An Employee Directory web server running on Amazon EC2 needs read/write access to an Amazon S3 photo bucket. Which combination follows the AWS Shared Responsibility Model and IAM best practices?',
        o: [
          'Save root user access keys in an environment file on the EC2 instance',
          'Ask AWS Support to patch your application code and manage your bucket policy',
          'Make the S3 bucket public so the EC2 instance needs no credentials',
          'Attach an IAM role with least-privilege S3 permissions to the EC2 instance and keep the guest OS patched yourself'
        ],
        e: 'Under the Shared Responsibility Model for EC2, you remain responsible for guest OS patching and security in the cloud. Using an IAM role gives the instance temporary STS credentials with least-privilege access instead of static keys.'
      },
      km: {
        q: 'Web server របស់ Employee Directory ដែលដំណើរការលើ Amazon EC2 ត្រូវការសិទ្ធិអាន និងសរសេរទៅកាន់ Amazon S3 photo bucket។ តើការរួមបញ្ចូលមួយណាគោរពតាម AWS Shared Responsibility Model និង IAM best practice?',
        o: [
          'រក្សាទុក root user access key ក្នុងឯកសារ environment លើ EC2 instance',
          'ស្នើឱ្យ AWS Support patch កូដកម្មវិធីរបស់អ្នក និងគ្រប់គ្រង bucket policy',
          'បើក S3 bucket ជាសាធារណៈដើម្បីឱ្យ EC2 instance មិនបាច់ប្រើលិខិតសម្គាល់',
          'ភ្ជាប់ IAM role ដែលមានសិទ្ធិ S3 តិចបំផុតទៅ EC2 instance ហើយ patch guest OS ដោយខ្លួនឯង'
        ],
        e: 'ក្រោម Shared Responsibility Model សម្រាប់ EC2 អ្នកទទួលខុសត្រូវលើការ patch guest OS និងសុវត្ថិភាព IN the cloud។ ការប្រើ IAM role ផ្តល់លិខិតសម្គាល់ STS បណ្តោះអាសន្នតាមគោលការណ៍ least privilege ជំនួសឱ្យ static key។'
      } },
    { id: 'fin-03', ok: 0, ref: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html',
      en: {
        q: 'Your team packages the Employee Directory API as a Docker container and wants to run it on Amazon ECS without provisioning or patching underlying EC2 host servers. Which compute option fits?',
        o: [
          'AWS Fargate as the serverless launch type for Amazon ECS',
          'Amazon EC2 Dedicated Hosts managed manually via SSH',
          'Amazon EBS gp3 volumes attached directly to an Internet Gateway',
          'Amazon CloudFront edge locations running stateful SQL databases'
        ],
        e: 'AWS Fargate is a serverless compute engine for containers on Amazon ECS and Amazon EKS. You define container CPU, memory, and networking without provisioning, scaling, or patching underlying EC2 instances.'
      },
      km: {
        q: 'ក្រុមរបស់អ្នកវេចខ្ចប់ Employee Directory API ជា Docker container ហើយចង់ដំណើរការលើ Amazon ECS ដោយមិនចាំបាច់បង្កើត ឬ patch ម៉ាស៊ីន EC2 host ខាងក្រោម។ តើជម្រើស compute មួយណាសមស្រប?',
        o: [
          'AWS Fargate ជា serverless launch type សម្រាប់ Amazon ECS',
          'Amazon EC2 Dedicated Hosts ដែលគ្រប់គ្រងដោយដៃតាម SSH',
          'Amazon EBS gp3 volume ដែលភ្ជាប់ផ្ទាល់ទៅ Internet Gateway',
          'Amazon CloudFront edge location ដែលដំណើរការ SQL database'
        ],
        e: 'AWS Fargate គឺជា serverless compute engine សម្រាប់ container លើ Amazon ECS និង EKS។ អ្នកកំណត់ត្រឹម CPU, memory និងបណ្តាញរបស់ container ដោយមិនបាច់បង្កើត ឬ patch EC2 instance ឡើយ។'
      } },
    { id: 'fin-04', ok: 2, ref: 'https://docs.aws.amazon.com/lambda/latest/dg/welcome.html',
      en: {
        q: 'Whenever a staff member uploads a new profile photo to Amazon S3, you want a thumbnail resized automatically and you only want to pay when an upload occurs. Which compute service should run that code?',
        o: [
          'An EC2 instance running 24/7 in a private subnet polling S3 every second',
          'An Amazon RDS read replica running a cron job',
          'AWS Lambda triggered by Amazon S3 object-created events',
          'A VPC Network ACL rule configured to resize images in transit'
        ],
        e: 'AWS Lambda is an event-driven, serverless compute service that runs your code in response to triggers such as Amazon S3 object uploads, scales automatically, and charges only for the compute duration you consume.'
      },
      km: {
        q: 'រាល់ពេលបុគ្គលិកផ្ទុករូបថតប្រវត្តិរូបថ្មីទៅ Amazon S3 អ្នកចង់ឱ្យកូដបង្រួមទំហំរូបភាពដោយស្វ័យប្រវត្តិ ហើយបង់ថ្លៃតែពេលមានការផ្ទុកឡើងប៉ុណ្ណោះ។ តើសេវាកម្ម compute មួយណាគួរដំណើរការកូដនោះ?',
        o: [
          'EC2 instance ដែលបើក 24/7 ក្នុង private subnet ដើម្បីពិនិត្យ S3 រៀងរាល់វិនាទី',
          'Amazon RDS read replica ដែលរត់ cron job',
          'AWS Lambda ដែលដំណើរការដោយ event ពេលបង្កើត object ក្នុង Amazon S3',
          'ច្បាប់ VPC Network ACL ដែលកំណត់ឱ្យបង្រួមទំហំរូបភាពពេលបញ្ជូន'
        ],
        e: 'AWS Lambda គឺជាសេវា serverless compute ដំណើរការតាម event ដែលរត់កូដពេលមានការជំរុញដូចជាការផ្ទុក object ក្នុង Amazon S3 ពង្រីកខ្លួនដោយស្វ័យប្រវត្តិ និងគិតថ្លៃតែពេលកូដដំណើរការប៉ុណ្ណោះ។'
      } },
    { id: 'fin-05', ok: 1, ref: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html',
      en: {
        q: 'Inside an Amazon VPC, what makes one subnet a public subnet while another remains a private subnet?',
        o: [
          'Public subnets disable encryption while private subnets turn on TLS',
          'The public subnet’s route table has a route to an Internet Gateway, whereas the private subnet’s route table does not',
          'Public subnets exist outside any AWS Region, whereas private subnets stay inside an Availability Zone',
          'Private subnets cannot communicate with other subnets inside the same VPC'
        ],
        e: 'A subnet becomes public when its associated VPC route table routes outbound internet traffic (0.0.0.0/0) to an Internet Gateway. Private subnets omit a direct route to an Internet Gateway so resources inside stay isolated from direct inbound internet access.'
      },
      km: {
        q: 'នៅក្នុង Amazon VPC តើអ្វីធ្វើឱ្យ subnet មួយក្លាយជា public subnet ចំណែក subnet មួយទៀតជា private subnet?',
        o: [
          'Public subnet បិទការអ៊ិនគ្រីប ចំណែក private subnet បើក TLS',
          'Route table របស់ public subnet មាន route ទៅ Internet Gateway ចំណែក route table របស់ private subnet គ្មានទេ',
          'Public subnet ស្ថិតនៅក្រៅ AWS Region ចំណែក private subnet ស្ថិតក្នុង Availability Zone',
          'Private subnet មិនអាចទាក់ទងជាមួយ subnet ផ្សេងទៀតក្នុង VPC ដូចគ្នាបានទេ'
        ],
        e: 'Subnet ក្លាយជា public នៅពេល VPC route table របស់វាមាន route បញ្ជូនចរាចរណ៍អ៊ីនធឺណិត (0.0.0.0/0) ទៅ Internet Gateway។ Private subnet គ្មាន route ផ្ទាល់ទៅ Internet Gateway ទេ ដូច្នេះធនធានខាងក្នុងត្រូវបានញែកដាច់ពីការចូលប្រើផ្ទាល់ពីអ៊ីនធឺណិត។'
      } },
    { id: 'fin-06', ok: 3, ref: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html',
      en: {
        q: 'You allow inbound HTTPS (port 443) in an EC2 instance’s security group without adding any outbound rule for that response traffic. Why can the server still send replies back to the browser?',
        o: [
          'Security groups block all outbound traffic unless a Network ACL overrides them',
          'AWS automatically converts HTTPS traffic into SSH on port 22',
          'Security groups are stateless and ignore return packets completely',
          'Security groups are stateful, so return traffic for an allowed inbound connection is automatically permitted'
        ],
        e: 'A security group acts as a stateful virtual firewall at the instance/ENI level: once an inbound request is allowed, the matching outbound response is allowed automatically, unlike stateless Network ACLs at the subnet boundary.'
      },
      km: {
        q: 'អ្នកអនុញ្ញាត inbound HTTPS (port 443) ក្នុង security group របស់ EC2 instance ដោយមិនបន្ថែម outbound rule សម្រាប់ចម្លើយតប។ ហេតុអ្វី server នៅតែអាចផ្ញើចម្លើយត្រឡប់ទៅកម្មវិធីរុករកបាន?',
        o: [
          'Security group បិទ outbound traffic ទាំងអស់ លើកលែងតែ Network ACL បដិសេធវា',
          'AWS បំលែង HTTPS traffic ទៅជា SSH លើ port 22 ដោយស្វ័យប្រវត្តិ',
          'Security group ជា stateless ហើយមិនពិនិត្យ packet ត្រឡប់មកវិញឡើយ',
          'Security group ជា stateful ដូច្នេះចរាចរណ៍ត្រឡប់សម្រាប់ការតភ្ជាប់ inbound ដែលអនុញ្ញាតត្រូវបានអនុញ្ញាតដោយស្វ័យប្រវត្តិ'
        ],
        e: 'Security group ដើរតួជា stateful virtual firewall នៅកម្រិត instance/ENI៖ ពេលសំណើ inbound ត្រូវបានអនុញ្ញាត ចម្លើយ outbound ដែលត្រូវគ្នាត្រូវបានអនុញ្ញាតដោយស្វ័យប្រវត្តិ ខុសពី Network ACL ដែលជា stateless នៅកម្រិត subnet។'
      } },
    { id: 'fin-07', ok: 0, ref: 'https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html',
      en: {
        q: 'Multiple EC2 instances across two Availability Zones need simultaneous read/write access to a shared POSIX file directory. Which storage service fits instead of an Amazon EBS volume?',
        o: [
          'Amazon EFS, a managed elastic file system shared across multiple EC2 instances and AZs',
          'EC2 Instance Store, which is ephemeral local storage tied to one physical host',
          'An Amazon EBS volume attached to only one AZ without multi-attach filesystem clustering',
          'AWS Lambda environment variables'
        ],
        e: 'Amazon EFS provides shared, elastic NFS file storage that multiple EC2 instances across Availability Zones can mount concurrently, whereas standard Amazon EBS volumes provide block storage scoped to a single Availability Zone.'
      },
      km: {
        q: 'EC2 instance ច្រើនគ្រឿងឆ្លង Availability Zone ពីរត្រូវការអាន និងសរសេរព្រមគ្នាទៅកាន់ថតឯកសារ POSIX រួមមួយ។ តើសេវាផ្ទុកទិន្នន័យមួយណាសមស្របជំនួសឱ្យ Amazon EBS volume?',
        o: [
          'Amazon EFS ដែលជា managed elastic file system អាចចែករំលែកឆ្លង EC2 instance និង AZ ច្រើន',
          'EC2 Instance Store ដែលជាកន្លែងផ្ទុកបណ្តោះអាសន្នជាប់នឹង host រូបវន្តតែមួយ',
          'Amazon EBS volume ដែលភ្ជាប់តែក្នុង AZ មួយ',
          'AWS Lambda environment variable'
        ],
        e: 'Amazon EFS ផ្តល់ប្រព័ន្ធឯកសារ NFS រួមដែល EC2 instance ច្រើនឆ្លង Availability Zone អាច mount ប្រើព្រមគ្នាបាន ខណៈ Amazon EBS volume ធម្មតាគឺជា block storage ដែលស្ថិតក្នុង Availability Zone តែមួយ។'
      } },
    { id: 'fin-08', ok: 2, ref: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html',
      en: {
        q: 'Why does the Employee Directory store staff profile photos in Amazon S3 rather than on each EC2 instance’s local disk?',
        o: [
          'Amazon S3 lets you run SQL joins across JPEG pixels faster than a local disk',
          'EC2 instances cannot access Amazon S3 over the network without a VPN',
          'Amazon S3 decouples durable object storage from compute so replacing or scaling EC2 instances never loses photos',
          'Amazon S3 stores files as bootable operating system block devices'
        ],
        e: 'Storing photos as objects in Amazon S3 keeps your EC2 compute tier stateless. Instances can be terminated, replaced, or scaled in and out without losing profile images or syncing local folders across servers.'
      },
      km: {
        q: 'ហេតុអ្វី Employee Directory រក្សាទុករូបថតបុគ្គលិកក្នុង Amazon S3 ជំនួសឱ្យថាសមូលដ្ឋានរបស់ EC2 instance នីមួយៗ?',
        o: [
          'Amazon S3 អនុញ្ញាតឱ្យអ្នករត់ SQL join លើរូបភាព JPEG លឿនជាងថាសមូលដ្ឋាន',
          'EC2 instance មិនអាចចូលប្រើ Amazon S3 តាមបណ្តាញបានទេបើគ្មាន VPN',
          'Amazon S3 ផ្តាច់ object storage ជាប់លាប់ចេញពី compute ដូច្នេះការប្តូរ ឬ scale EC2 មិនធ្វើឱ្យបាត់បង់រូបថតទេ',
          'Amazon S3 រក្សាទុកឯកសារជា bootable OS block device'
        ],
        e: 'ការរក្សាទុករូបថតជា object ក្នុង Amazon S3 ធ្វើឱ្យស្រទាប់ EC2 compute នៅ stateless។ Instance អាចត្រូវបានបិទ ប្តូរ ឬ scale ចុះឡើងដោយមិនបាត់បង់រូបភាព ឬចាំបាច់ចម្លងថតឯកសារឆ្លង server ទេ។'
      } },
    { id: 'fin-09', ok: 1, ref: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html',
      en: {
        q: 'When moving the Employee Directory’s PostgreSQL database from a self-managed EC2 instance to Amazon RDS, what operational work does AWS take over?',
        o: [
          'Writing your application’s SQL queries and choosing which columns to index',
          'Provisioning, patching the OS and database engine, and managing automated backups and Multi-AZ replication',
          'Granting IAM permissions to your end users’ laptops',
          'Eliminating the need for VPC security groups around the database'
        ],
        e: 'Amazon RDS is a managed relational database service where AWS handles underlying infrastructure, OS and DB engine patching, automated backups, and optional Multi-AZ standby failover, while you still own schemas, queries, and VPC security.'
      },
      km: {
        q: 'នៅពេលផ្លាស់ប្តូរ PostgreSQL database របស់ Employee Directory ពី EC2 instance ដែលគ្រប់គ្រងខ្លួនឯងទៅ Amazon RDS តើការងារប្រតិបត្តិការអ្វីខ្លះដែល AWS ជួយគ្រប់គ្រងជំនួស?',
        o: [
          'ការសរសេរ SQL query របស់កម្មវិធី និងការជ្រើសរើស column សម្រាប់ index',
          'ការបង្កើត ការ patch OS និង DB engine និងការគ្រប់គ្រង backup ស្វ័យប្រវត្តិ និង Multi-AZ replication',
          'ការផ្តល់ IAM permission ដល់កុំព្យូទ័រយួរដៃរបស់អ្នកប្រើប្រាស់',
          'ការលុបបំបាត់តម្រូវការប្រើ VPC security group ជុំវិញ database'
        ],
        e: 'Amazon RDS គឺជាសេវា managed relational database ដែល AWS គ្រប់គ្រងហេដ្ឋារចនាសម្ព័ន្ធខាងក្រោម ការ patch OS និង DB engine, backup ស្វ័យប្រវត្តិ និង Multi-AZ failover ខណៈអ្នកនៅតែគ្រប់គ្រង schema, query និងសុវត្ថិភាព VPC។'
      } },
    { id: 'fin-10', ok: 0, ref: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html',
      en: {
        q: 'A new session-token lookup microservice needs single-digit millisecond key-value reads at massive scale with no relational joins and zero server management. Which database service fits best?',
        o: [
          'Amazon DynamoDB, a serverless NoSQL key-value and document database',
          'Amazon RDS for PostgreSQL running on a single-AZ db.t3.micro instance',
          'Amazon EBS snapshots stored in Amazon S3',
          'Amazon EFS mounted over NFS to a NAT Gateway'
        ],
        e: 'Amazon DynamoDB is a fully managed, serverless NoSQL key-value and document database engineered for consistent single-digit millisecond performance at any scale without servers to manage.'
      },
      km: {
        q: 'Microservice ថ្មីសម្រាប់ស្វែងរក session-token ត្រូវការការអាន key-value ក្នុងល្បឿន single-digit millisecond នៅកម្រិតទំហំធំ ដោយគ្មាន relational join និងមិនចាំបាច់គ្រប់គ្រង server។ តើសេវា database មួយណាសមស្របបំផុត?',
        o: [
          'Amazon DynamoDB ដែលជា serverless NoSQL key-value និង document database',
          'Amazon RDS សម្រាប់ PostgreSQL លើ db.t3.micro instance ក្នុង AZ តែមួយ',
          'Amazon EBS snapshot រក្សាទុកក្នុង Amazon S3',
          'Amazon EFS ដែល mount តាម NFS ទៅ NAT Gateway'
        ],
        e: 'Amazon DynamoDB គឺជា serverless NoSQL key-value និង document database ដែលគ្រប់គ្រងពេញលេញដោយ AWS រចនាសម្រាប់ល្បឿន single-digit millisecond ថេរគ្រប់ទំហំដោយមិនចាំបាច់គ្រប់គ្រង server ទេ។'
      } },
    { id: 'fin-11', ok: 3, ref: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html',
      en: {
        q: 'On Monday mornings, Employee Directory traffic spikes and pushes EC2 CPU past 80%. How do Amazon CloudWatch and Amazon EC2 Auto Scaling work together to handle this automatically?',
        o: [
          'CloudWatch deletes old S3 photos to free up CPU on the EC2 instance',
          'Auto Scaling converts the EC2 instance into an AWS Lambda function without downtime',
          'CloudWatch rewrites the application code in Python while Auto Scaling updates IAM roles',
          'CloudWatch tracks CPU metrics and triggers an alarm when the threshold is crossed, prompting Auto Scaling to launch extra EC2 capacity'
        ],
        e: 'Amazon CloudWatch collects metrics such as CPU utilization and fires an alarm when a threshold is breached; Amazon EC2 Auto Scaling responds to that scaling policy by launching additional instances from a launch template and scaling back in when load drops.'
      },
      km: {
        q: 'នៅព្រឹកថ្ងៃច័ន្ទ ចរាចរណ៍ Employee Directory កើនឡើងខ្លាំង ហើយជំរុញ CPU របស់ EC2 លើស 80%។ តើ Amazon CloudWatch និង Amazon EC2 Auto Scaling សហការគ្នាដោយរបៀបណាដើម្បីដោះស្រាយដោយស្វ័យប្រវត្តិ?',
        o: [
          'CloudWatch លុបរូបថត S3 ចាស់ៗដើម្បីបន្ធូរ CPU លើ EC2 instance',
          'Auto Scaling បំលែង EC2 instance ទៅជា AWS Lambda function ដោយគ្មានការរអាក់រអួល',
          'CloudWatch សរសេរកូដកម្មវិធីឡើងវិញជា Python ខណៈ Auto Scaling កែប្រែ IAM role',
          'CloudWatch តាមដាន CPU metric និងបញ្ចេញ alarm ពេលឆ្លងកម្រិត ដែលជំរុញឱ្យ Auto Scaling បើក EC2 instance បន្ថែម'
        ],
        e: 'Amazon CloudWatch ប្រមូល metric ដូចជាការប្រើ CPU ហើយបង្កឱ្យមាន alarm ពេលឆ្លងកម្រិតកំណត់ បន្ទាប់មក Amazon EC2 Auto Scaling ឆ្លើយតបតាម scaling policy ដោយបង្កើត instance បន្ថែមពី launch template និងបង្រួមវិញពេលចរាចរណ៍ថយចុះ។'
      } },
    { id: 'fin-12', ok: 2, ref: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html',
      en: {
        q: 'In a Multi-AZ Employee Directory setup, how does an Application Load Balancer protect users if one EC2 target crashes?',
        o: [
          'It restarts the failed physical data center automatically within one millisecond',
          'It copies the crashed server’s RAM onto Amazon S3 for users to download',
          'Health checks detect the unhealthy target and stop routing requests to it, sending traffic only to healthy instances in other AZs',
          'It bypasses all security groups and sends traffic directly to Amazon RDS'
        ],
        e: 'Elastic Load Balancing continuously runs health checks against registered targets across Availability Zones. When an instance fails health checks, the load balancer stops sending traffic to it and distributes requests across remaining healthy targets.'
      },
      km: {
        q: 'ក្នុងការដំឡើង Employee Directory បែប Multi-AZ តើ Application Load Balancer ការពារអ្នកប្រើប្រាស់ដោយរបៀបណាប្រសិនបើ EC2 target មួយគាំង?',
        o: [
          'វាចាប់ផ្តើម data center រូបវន្តដែលខូចឡើងវិញដោយស្វ័យប្រវត្តិក្នុងរយៈពេល 1 millisecond',
          'វាចម្លង RAM របស់ server ដែលគាំងទៅ Amazon S3 ដើម្បីឱ្យអ្នកប្រើទាញយក',
          'Health check រកឃើញ target ដែលមិនមានសុខភាពល្អ ហើយឈប់បញ្ជូនសំណើទៅវា ដោយប្តូរចរាចរណ៍ទៅតែ instance ល្អក្នុង AZ ផ្សេងទៀត',
          'វារំលង security group ទាំងអស់ ហើយបញ្ជូនចរាចរណ៍ផ្ទាល់ទៅ Amazon RDS'
        ],
        e: 'Elastic Load Balancing ធ្វើ health check ជាបន្តបន្ទាប់លើ target ដែលបានចុះឈ្មោះឆ្លង Availability Zones។ ពេល instance មួយធ្លាក់ health check នោះ load balancer ឈប់បញ្ជូនចរាចរណ៍ទៅវា ហើយចែកចាយសំណើទៅ target ល្អដែលនៅសល់។'
      } },
    { id: 'fin-13', ok: 0, ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
      en: {
        q: 'The Employee Directory wants an embedded AI Q&A feature that cites current company handbooks stored in Amazon S3 without training a custom model or exposing prompts to train base FMs. Which architecture meets these goals?',
        o: [
          'Amazon Bedrock with a Knowledge Base connected to the S3 bucket for RAG',
          'Uploading the company handbooks directly into a public foundation model provider’s web chat',
          'Running a single-AZ EC2 instance with public root credentials in user data',
          'Storing handbook PDFs in an Amazon DynamoDB session cache without an FM'
        ],
        e: 'Amazon Bedrock Knowledge Bases connect directly to Amazon S3 for managed RAG so responses are grounded in current company handbooks, while Bedrock keeps your prompts and data private and does not use them to train base FMs.'
      },
      km: {
        q: 'Employee Directory ចង់បញ្ចូលមុខងារសួរ-ឆ្លើយ AI ដែលយោងតាមសៀវភៅណែនាំក្រុមហ៊ុនបច្ចុប្បន្នក្នុង Amazon S3 ដោយមិនចាំបាច់បង្ហាត់ model ផ្ទាល់ខ្លួន ឬបង្ហាញ prompt ទៅបង្ហាត់ base FM។ តើស្ថាបត្យកម្មមួយណាបំពេញគោលដៅទាំងនេះ?',
        o: [
          'Amazon Bedrock ជាមួយ Knowledge Base ដែលភ្ជាប់ទៅ S3 bucket សម្រាប់ RAG',
          'ផ្ទុកសៀវភៅណែនាំក្រុមហ៊ុនផ្ទាល់ទៅក្នុង web chat សាធារណៈរបស់អ្នកផ្តល់ foundation model',
          'ដំណើរការ EC2 instance ក្នុង AZ តែមួយដោយដាក់ root credential ក្នុង user data',
          'រក្សាទុក PDF សៀវភៅណែនាំក្នុង Amazon DynamoDB session cache ដោយគ្មាន FM'
        ],
        e: 'Amazon Bedrock Knowledge Bases ភ្ជាប់ផ្ទាល់ទៅ Amazon S3 សម្រាប់ RAG ដែលគ្រប់គ្រងស្រាប់ ដើម្បីឱ្យចម្លើយផ្អែកលើសៀវភៅណែនាំទាន់សម័យ ខណៈ Bedrock រក្សា prompt និងទិន្នន័យជាឯកជន ហើយមិនប្រើវាបង្ហាត់ base FM ទេ។'
      } },
    { id: 'fin-14', ok: 1, ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html',
      en: {
        q: 'Your Employee Directory RAG chatbot uses an Amazon Bedrock Knowledge Base, and you want to block questions about personal tax advice while catching answers unsupported by the retrieved HR sources. Which Bedrock Guardrails features address both needs?',
        o: [
          'Amazon Bedrock Knowledge Bases vector chunking, because indexing S3 documents automatically blocks off-topic prompts',
          'Denied topics to block out-of-scope subjects and contextual grounding checks to filter hallucinations',
          'AWS IAM permission boundaries on the S3 bucket, which rewrite generated model answers to match HR citations',
          'Amazon Bedrock Agents Classic orchestration alone, without configuring any Guardrails policy'
        ],
        e: 'Amazon Bedrock Guardrails provides denied topics to block unwanted subjects by natural-language description and contextual grounding checks to verify that RAG responses remain grounded in and relevant to retrieved source passages.'
      },
      km: {
        q: 'Chatbot RAG របស់ Employee Directory ប្រើ Amazon Bedrock Knowledge Base ហើយអ្នកចង់ទប់ស្កាត់សំណួរអំពីការប្រឹក្សាពន្ធផ្ទាល់ខ្លួន និងរកឃើញចម្លើយដែលគ្មានការគាំទ្រពីឯកសារ HR ដែលបានទាញ។ តើមុខងារ Bedrock Guardrails មួយណាដោះស្រាយទាំងពីរ?',
        o: [
          'Amazon Bedrock Knowledge Bases vector chunking ព្រោះការ index ឯកសារ S3 ទប់ស្កាត់ prompt ក្រៅប្រធានបទដោយស្វ័យប្រវត្តិ',
          'Denied topics ដើម្បីទប់ស្កាត់ប្រធានបទក្រៅវិសាលភាព និង contextual grounding check ដើម្បីត្រង hallucination',
          'AWS IAM permission boundary លើ S3 bucket ដែលសរសេរចម្លើយ model ឡើងវិញឱ្យត្រូវតាមឯកសារ HR',
          'Amazon Bedrock Agents Classic orchestration តែមួយគត់ ដោយមិនបាច់កំណត់ Guardrails policy ទេ'
        ],
        e: 'Amazon Bedrock Guardrails ផ្តល់ denied topics ដើម្បីទប់ស្កាត់ប្រធានបទដែលមិនចង់បាន និង contextual grounding check ដើម្បីផ្ទៀងផ្ទាត់ថាចម្លើយ RAG ផ្អែកលើ និងពាក់ព័ន្ធនឹងអត្ថបទប្រភពដែលបានទាញ។'
      } },
    { id: 'fin-15', ok: 3, ref: 'https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html',
      en: {
        q: 'How should an engineering team use AWS AI developer assistants—such as Amazon Q Developer in the IDE, AWS assistant in the AWS Management Console, and Kiro CLI—safely?',
        o: [
          'Let the assistant deploy straight to production without running unit tests or checking any diffs',
          'Use Console and IDE assistants only for billing spreadsheets because they cannot help with code or AWS ops',
          'Switch off IDE security scans so that code transformations can skip all SAST and IaC checks entirely',
          'Use them for drafts, troubleshooting, and scans while engineers still review code and IAM policies'
        ],
        e: 'AI assistants across IDEs (Amazon Q Developer / Kiro), the AWS Console (AWS assistant), and the terminal (Kiro CLI) speed up coding, AWS troubleshooting, security scanning, and upgrades, but human engineers must still review generated logic, commands, and least-privilege IAM policies.'
      },
      km: {
        q: 'តើក្រុមវិស្វកម្មគួរប្រើជំនួយការ AI របស់ AWS — ដូចជា Amazon Q Developer ក្នុង IDE, AWS assistant ក្នុង AWS Management Console និង Kiro CLI — ដោយសុវត្ថិភាពដោយរបៀបណា?',
        o: [
          'អនុញ្ញាតឱ្យជំនួយការ deploy ផ្ទាល់ទៅប្រព័ន្ធពិតដោយមិនបាច់រត់ unit test ឬពិនិត្យ diff សោះ',
          'ប្រើជំនួយការ Console និង IDE សម្រាប់តែតារាងវិក្កយបត្រ ព្រោះវាមិនអាចជួយកូដ ឬ AWS ops បានទេ',
          'បិទការស្កេនសុវត្ថិភាពក្នុង IDE ដើម្បីឱ្យ code transformation រំលងការត្រួតពិនិត្យ SAST និង IaC',
          'ប្រើវាសម្រាប់បំពេញកូដ វិភាគបញ្ហា ស្កេន និងដំឡើងកំណែ ខណៈវិស្វករពិនិត្យកូដ និង IAM policy'
        ],
        e: 'ជំនួយការ AI ឆ្លង IDE (Amazon Q Developer / Kiro), AWS Console (AWS assistant) និង terminal (Kiro CLI) ជួយបង្កើនល្បឿនការសរសេរកូដ ការវិភាគបញ្ហា AWS ការស្កេនសុវត្ថិភាព និងការដំឡើងកំណែកូដ ប៉ុន្តែវិស្វករនៅតែត្រូវពិនិត្យតក្កវិជ្ជា command និង least-privilege IAM policy ជានិច្ច។'
      } }
  ]
};
