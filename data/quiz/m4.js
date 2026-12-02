/* AWS Technical Essentials — data/quiz/m4.js
   Module 4 knowledge check: five original questions covering Module 4 (AWS Storage).
   Fields: ok = index of the correct option (0-3), ref = official AWS documentation (https). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.m4 = {
  id: 'm4', module: 3,
  q: [
    { id: 'm4-01', ok: 1, ref: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html',
      en: {
        q: 'You want your Employee Directory EC2 instances to stay stateless so Auto Scaling can replace any server without losing uploaded staff profile photos. Which storage model and service best fits those photos?',
        o: [
          'Block storage on each instance’s EC2 Instance Store volume',
          'Object storage in an Amazon S3 bucket accessed over HTTPS APIs',
          'A local ext4 directory stored only on the EC2 root EBS boot disk',
          'An HDD-backed sc1 EBS volume formatted with NTFS on one host'
        ],
        e: 'Amazon S3 stores photos as objects in a Regional bucket outside any single EC2 instance, replicating across multiple Availability Zones so replacing servers never loses user-uploaded images.'
      },
      km: {
        q: 'អ្នកចង់ឱ្យ EC2 instance របស់ Employee Directory មិនជាប់ស្ថានភាព (stateless) ដើម្បីឱ្យ Auto Scaling អាចជំនួស server ណាមួយដោយមិនបាត់រូបថតបុគ្គលិក។ តើគំរូ storage និងសេវាកម្មមួយណាសមស្របបំផុត?',
        o: [
          'Block storage នៅលើ EC2 Instance Store របស់ instance នីមួយៗ',
          'Object storage ក្នុង Amazon S3 bucket ដែលចូលប្រើតាម HTTPS API',
          'ថតឯកសារ ext4 នៅលើថាស root EBS boot របស់ EC2 តែមួយ',
          'EBS volume ប្រភេទ sc1 HDD ដែល format ជា NTFS លើ host មួយ'
        ],
        e: 'Amazon S3 រក្សាទុករូបថតជា object ក្នុង Regional bucket ដាច់ចេញពី EC2 instance ណាមួយ ហើយចម្លងឆ្លង Availability Zone ច្រើន ដូច្នេះការជំនួស server មិនធ្វើឱ្យបាត់រូបភាពឡើយ។'
      } },
    { id: 'm4-02', ok: 3, ref: 'https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html',
      en: {
        q: 'Two Linux EC2 instances running in different Availability Zones need concurrent read/write access to the same shared POSIX folder over NFS. How should you connect them to Amazon EFS?',
        o: [
          'Attach the same single-AZ EBS gp3 volume to both EC2 instances across AZs',
          'Enable S3 Block Public Access and mount the S3 bucket as an SMB share',
          'Use EC2 Instance Store and copy files between zones every hour with cron',
          'Create an EFS mount target in a subnet of each active AZ with security groups allowing TCP port 2049'
        ],
        e: 'Amazon EFS connects to VPC clients through mount targets. Creating one mount target in each active Availability Zone (allowing NFS on TCP port 2049) lets instances resolve DNS to their local AZ target.'
      },
      km: {
        q: 'EC2 instance Linux ពីរដែលរត់ក្នុង Availability Zone ផ្សេងគ្នា ត្រូវការសិទ្ធិអាន និងសរសេរដំណាលគ្នាលើថត POSIX រួមតាម NFS។ តើអ្នកគួរភ្ជាប់ពួកវាទៅ Amazon EFS យ៉ាងដូចម្តេច?',
        o: [
          'ភ្ជាប់ EBS gp3 volume តែមួយទៅ EC2 instance ទាំងពីរឆ្លង AZ',
          'បើក S3 Block Public Access ហើយ mount S3 bucket ជា SMB share',
          'ប្រើ EC2 Instance Store ហើយចម្លងឯកសារឆ្លង zone រៀងរាល់ម៉ោងដោយ cron',
          'បង្កើត EFS mount target ក្នុង subnet នៃ AZ សកម្មនីមួយៗជាមួយ security group អនុញ្ញាត TCP port 2049'
        ],
        e: 'Amazon EFS ភ្ជាប់ទៅ client ក្នុង VPC តាម mount target។ ការបង្កើត mount target មួយក្នុង AZ សកម្មនីមួយៗ (អនុញ្ញាត NFS លើ TCP port 2049) អនុញ្ញាតឱ្យ instance ភ្ជាប់ក្នុង AZ ផ្ទាល់។'
      } },
    { id: 'm4-03', ok: 0, ref: 'https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html',
      en: {
        q: 'An EC2 instance in AZ 1 has both an EC2 Instance Store scratch volume and a persistent Amazon EBS volume. If you stop the instance and also want to launch a copy of the EBS data in AZ 2, what happens?',
        o: [
          'Instance Store data is lost on stop, while EBS data persists and can be restored into AZ 2 from an S3-backed EBS snapshot',
          'Both Instance Store and EBS volumes automatically migrate across Availability Zones when stopped',
          'EBS data is erased on stop, while Instance Store automatically backs up incremental blocks to S3',
          'An existing EBS volume can attach directly to an instance in AZ 2 without taking a snapshot'
        ],
        e: 'Instance Store data is ephemeral and erased when an instance stops or terminates. EBS volumes persist in their single AZ; taking an EBS snapshot stores incremental backups in S3 that you can restore as a new volume in AZ 2.'
      },
      km: {
        q: 'EC2 instance មួយក្នុង AZ 1 មានទាំង EC2 Instance Store scratch volume និង Amazon EBS volume ស្ថិតស្ថេរ។ ប្រសិនបើអ្នក stop instance ហើយចង់បង្កើតច្បាប់ចម្លងទិន្នន័យ EBS ក្នុង AZ 2 តើមានអ្វីកើតឡើង?',
        o: [
          'ទិន្នន័យ Instance Store បាត់ពេល stop ចំណែកទិន្នន័យ EBS នៅគង់វង្ស ហើយអាចស្តារក្នុង AZ 2 តាម EBS snapshot ក្នុង S3',
          'ទាំង Instance Store និង EBS volume ផ្លាស់ទីដោយស្វ័យប្រវត្តិឆ្លង Availability Zone ពេល stop',
          'ទិន្នន័យ EBS ត្រូវលុបពេល stop ចំណែក Instance Store ចម្លងប្លុកបន្ថែមបន្តទៅ S3 ដោយស្វ័យប្រវត្តិ',
          'EBS volume ដែលមានស្រាប់អាចភ្ជាប់ផ្ទាល់ទៅ instance ក្នុង AZ 2 ដោយមិនបាច់ថត snapshot'
        ],
        e: 'ទិន្នន័យ Instance Store គឺបណ្តោះអាសន្ន ហើយត្រូវលុបពេល instance stop ឬ terminate។ EBS volume ស្ថិតស្ថេរក្នុង AZ របស់វា ហើយការថត EBS snapshot រក្សាទុក backup ក្នុង S3 ដែលអាចស្តារជា volume ថ្មីក្នុង AZ 2។'
      } },
    { id: 'm4-04', ok: 2, ref: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html',
      en: {
        q: 'Your Employee Directory photos bucket has S3 Block Public Access enabled. How should the web app let a signed-in employee’s browser download their private photo directly from S3 for a few minutes?',
        o: [
          'Turn off Block Public Access on the bucket and add Principal: "*" to the bucket policy',
          'Embed the team’s long-term IAM administrator access keys inside browser JavaScript',
          'Generate a short-lived S3 presigned URL on the backend using the app’s IAM role credentials',
          'Move the photo onto an EC2 Instance Store volume and disable HTTPS'
        ],
        e: 'Presigned URLs are signed with the backend IAM role’s credentials and an expiration time, granting temporary access to one object while Block Public Access continues guarding against public exposure.'
      },
      km: {
        q: 'photos bucket នៃ Employee Directory របស់អ្នកបានបើក S3 Block Public Access។ តើកម្មវិធី web គួរឱ្យកម្មវិធីរុករករបស់បុគ្គលិកទាញយករូបថតឯកជនផ្ទាល់ពី S3 រយៈពេលពីរបីនាទីយ៉ាងដូចម្តេច?',
        o: [
          'បិទ Block Public Access លើ bucket ហើយបន្ថែម Principal: "*" ក្នុង bucket policy',
          'ដាក់ long-term IAM administrator access key ចូលក្នុងកូដ JavaScript នៃកម្មវិធីរុករក',
          'បង្កើត S3 presigned URL រយៈពេលខ្លីនៅផ្នែកខាងក្រោយដោយប្រើ IAM role credentials របស់កម្មវិធី',
          'ផ្លាស់ទីរូបថតទៅលើ EC2 Instance Store volume ហើយបិទ HTTPS'
        ],
        e: 'Presigned URL ត្រូវចុះហត្ថលេខាដោយ IAM role credentials របស់ផ្នែកខាងក្រោយជាមួយពេលផុតកំណត់ ដែលផ្តល់សិទ្ធិបណ្តោះអាសន្នលើ object មួយ ខណៈ Block Public Access នៅតែការពារពីការបើកជាសាធារណៈ។'
      } },
    { id: 'm4-05', ok: 1, ref: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html',
      en: {
        q: 'Which Amazon S3 storage class automatically moves objects between frequent, infrequent, and archive access tiers as access patterns change unpredictably—without charging retrieval fees?',
        o: [
          'S3 One Zone-Infrequent Access',
          'S3 Intelligent-Tiering',
          'S3 Glacier Deep Archive',
          'S3 Standard'
        ],
        e: 'S3 Intelligent-Tiering monitors access patterns and automatically shifts objects between frequent, infrequent, and archive tiers with no retrieval fees when read patterns are unknown or changing.'
      },
      km: {
        q: 'តើថ្នាក់ Amazon S3 storage មួយណាផ្លាស់ទី object ដោយស្វ័យប្រវត្តិរវាងថ្នាក់ប្រើញឹកញាប់ មិនញឹកញាប់ និង archive ពេលលំនាំការប្រើផ្លាស់ប្តូរមិនអាចទាយទុកមុនបាន ដោយមិនគិតថ្លៃទាញយក?',
        o: [
          'ថ្នាក់ S3 One Zone-Infrequent Access (រក្សាទុកក្នុង AZ តែមួយ)',
          'ថ្នាក់ S3 Intelligent-Tiering (ប្តូរថ្នាក់ស្វ័យប្រវត្តិ គ្មានថ្លៃទាញយក)',
          'ថ្នាក់ S3 Glacier Deep Archive (រក្សាទុកយូរបំផុត 12–48 ម៉ោង)',
          'ថ្នាក់ S3 Standard (សម្រាប់ទិន្នន័យប្រើញឹកញាប់តាមលំនាំដើម)'
        ],
        e: 'S3 Intelligent-Tiering តាមដានលំនាំការចូលប្រើ ហើយផ្លាស់ទី object ដោយស្វ័យប្រវត្តិរវាងថ្នាក់ប្រើញឹកញាប់ មិនញឹកញាប់ និង archive ដោយគ្មានថ្លៃទាញយក នៅពេលលំនាំការអានមិនទៀងទាត់។'
      } }
  ]
};
