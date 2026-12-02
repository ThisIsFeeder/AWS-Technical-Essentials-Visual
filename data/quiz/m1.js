/* AWS Technical Essentials — data/quiz/m1.js
   Module 1 knowledge check: five original questions covering Module 1 (Introduction to AWS).
   Fields: ok = index of the correct option (0-3), ref = official AWS documentation (https). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.m1 = {
  id: 'm1', module: 0,
  q: [
    { id: 'm1-01', ok: 1, ref: 'https://docs.aws.amazon.com/about-aws/global-infrastructure/regions_az/',
      en: {
        q: 'Your Employee Directory currently runs on one EC2 instance in a single Availability Zone. What risk does that create?',
        o: [
          'Your data is automatically copied across every AWS Region',
          'A power or networking failure in that one zone takes the whole app offline',
          'The AWS SDK stops signing HTTPS requests',
          'Amazon S3 blocks photo uploads after one hour'
        ],
        e: 'Each Availability Zone is an isolated failure boundary. Running in only one AZ creates a single point of failure, whereas spreading instances across multiple AZs keeps the app available if one zone goes down.'
      },
      km: {
        q: 'បច្ចុប្បន្ន Employee Directory របស់អ្នកដំណើរការលើ EC2 instance តែមួយក្នុង Availability Zone តែមួយ។ តើវាបង្កើតហានិភ័យអ្វី?',
        o: [
          'ទិន្នន័យរបស់អ្នកត្រូវបានចម្លងទៅគ្រប់ AWS Region ដោយស្វ័យប្រវត្តិ',
          'ការដាច់ភ្លើង ឬបណ្តាញក្នុង zone តែមួយនោះ នឹងធ្វើឱ្យកម្មវិធីទាំងមូលដាច់សេវា',
          'AWS SDK ឈប់ចុះហត្ថលេខាលើសំណើ HTTPS',
          'Amazon S3 បិទការផ្ទុករូបថតបន្ទាប់ពីមួយម៉ោង'
        ],
        e: 'Availability Zone នីមួយៗគឺជាព្រំដែនញែកកំហុសដាច់ដោយឡែក។ ការដំណើរការក្នុង AZ តែមួយបង្កើតចំណុចបរាជ័យតែមួយ ចំណែកការចែករំលែកឆ្លង AZ ច្រើនជួយឱ្យកម្មវិធីនៅដំណើរការពេល zone មួយដាច់។'
      } },
    { id: 'm1-02', ok: 3, ref: 'https://docs.aws.amazon.com/sdkref/latest/guide/reference.html',
      en: {
        q: 'When the Employee Directory backend uploads a staff photo to Amazon S3 from code, which AWS interface should it use?',
        o: [
          'The AWS Management Console in a browser',
          'An SSH shell logged into an AWS data center',
          'The root user email and password',
          'An AWS SDK for the application language'
        ],
        e: 'Applications call AWS APIs programmatically using an AWS SDK for their language (such as Python, JavaScript, or Java), which wraps endpoints, handles retries, and signs HTTPS requests automatically.'
      },
      km: {
        q: 'នៅពេលផ្នែកខាងក្រោយនៃ Employee Directory ផ្ទុករូបថតបុគ្គលិកទៅ Amazon S3 ពីក្នុងកូដ តើវាគួរប្រើច្រក AWS មួយណា?',
        o: [
          'AWS Management Console ក្នុងកម្មវិធីរុករក',
          'SSH shell ដែលភ្ជាប់ទៅ data center របស់ AWS',
          'អ៊ីមែល និងពាក្យសម្ងាត់របស់ root user',
          'AWS SDK សម្រាប់ភាសាសរសេរកូដរបស់កម្មវិធី'
        ],
        e: 'កម្មវិធីហៅទៅ AWS API តាមកូដដោយប្រើ AWS SDK សម្រាប់ភាសារបស់វា (ដូចជា Python, JavaScript ឬ Java) ដែលវេចខ្ចប់ endpoint គ្រប់គ្រងការព្យាយាមម្តងទៀត និងចុះហត្ថលេខា HTTPS ដោយស្វ័យប្រវត្តិ។'
      } },
    { id: 'm1-03', ok: 0, ref: 'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/the-shared-responsibility-model.html',
      en: {
        q: 'Under the AWS Shared Responsibility Model, which duty remains yours even when you store Employee Directory photos in Amazon S3?',
        o: [
          'Controlling who has IAM permission to read or write the bucket and encrypting data as needed',
          'Replacing failed physical storage disks inside AWS data centers',
          'Patching the underlying host operating system and hypervisor',
          'Installing perimeter fences and badge readers at AWS facilities'
        ],
        e: 'Even with abstracted services like Amazon S3 where AWS manages physical disks, hosts, and runtime, security IN the cloud—your data, encryption choices, and IAM/bucket policies—always stays your responsibility.'
      },
      km: {
        q: 'ក្រោមគំរូ AWS Shared Responsibility Model តើកាតព្វកិច្ចមួយណានៅតែជារបស់អ្នក សូម្បីពេលផ្ទុករូបថត Employee Directory ក្នុង Amazon S3?',
        o: [
          'ការគ្រប់គ្រងថាអ្នកណាមានសិទ្ធិ IAM អាន ឬសរសេរក្នុង bucket និងការអ៊ិនគ្រីបទិន្នន័យតាមត្រូវការ',
          'ការប្តូរថាសផ្ទុកទិន្នន័យរូបវន្តដែលខូចក្នុង data center របស់ AWS',
          'ការ patch host operating system និង hypervisor ខាងក្រោម',
          'ការដំឡើងរបងសន្តិសុខ និងឧបករណ៍ស្កេនកាតនៅអគារ AWS'
        ],
        e: 'ទោះបីលើសេវាកម្មអរូបីដូចជា Amazon S3 ដែល AWS គ្រប់គ្រងថាសរូបវន្ត host និង runtime ក៏ដោយ សុវត្ថិភាព IN the cloud — ទិន្នន័យ ការអ៊ិនគ្រីប និង IAM/bucket policy — នៅតែជាទំនួលខុសត្រូវរបស់អ្នកជានិច្ច។'
      } },
    { id: 'm1-04', ok: 2, ref: 'https://docs.aws.amazon.com/accounts/latest/reference/root-user-tasks.html',
      en: {
        q: 'Which practice correctly protects the AWS account root user after creating a new account?',
        o: [
          'Create long-term root access keys so team scripts can deploy faster',
          'Share the root password among all senior engineers for daily EC2 work',
          'Enable MFA on the root user, avoid root access keys, and use an IAM admin identity for daily work',
          'Delete the root user immediately so nobody can ever close the account'
        ],
        e: 'The root user has unrestricted account permissions. Best practice is to enable MFA, avoid creating (or delete) root access keys, lock root credentials away for rare root-only tasks, and use an IAM admin identity daily.'
      },
      km: {
        q: 'តើការអនុវត្តមួយណាការពារ AWS account root user បានត្រឹមត្រូវបន្ទាប់ពីបង្កើតគណនីថ្មី?',
        o: [
          'បង្កើត long-term root access key ដើម្បីឱ្យ script របស់ក្រុម deploy លឿនជាងមុន',
          'ចែករំលែកពាក្យសម្ងាត់ root ដល់វិស្វករជាន់ខ្ពស់ទាំងអស់សម្រាប់ការងារ EC2 ប្រចាំថ្ងៃ',
          'បើក MFA លើ root user ជៀសវាង root access key និងប្រើអត្តសញ្ញាណ IAM admin សម្រាប់ការងារប្រចាំថ្ងៃ',
          'លុប root user ភ្លាមៗដើម្បីកុំឱ្យនរណាអាចបិទគណនីបាន'
        ],
        e: 'root user មានសិទ្ធិគ្មានដែនកំណត់ក្នុងគណនី។ វិធីល្អបំផុតគឺបើក MFA ជៀសវាង ឬលុប root access key ចាក់សោទុកសម្រាប់តែកិច្ចការ root-only ហើយប្រើអត្តសញ្ញាណ IAM admin ប្រចាំថ្ងៃ។'
      } },
    { id: 'm1-05', ok: 1, ref: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html',
      en: {
        q: 'An EC2 instance runs with a role that has one policy allowing s3:GetObject and a second policy explicitly denying s3:GetObject on the photos bucket. What happens when the app tries to read a photo?',
        o: [
          'The request succeeds because at least one Allow statement matches',
          'The request is denied because an explicit Deny always overrides any Allow',
          'IAM prompts the user for an MFA code in the terminal',
          'AWS STS rotates the role and retries until it succeeds'
        ],
        e: 'In IAM policy evaluation logic, requests are implicitly denied by default, an Allow grants permission only if no Deny applies, and any explicit Deny statement overrides every Allow statement.'
      },
      km: {
        q: 'EC2 instance មួយដំណើរការជាមួយ role ដែលមាន policy មួយអនុញ្ញាត s3:GetObject និង policy ទីពីរបដិសេធ (Deny) s3:GetObject ច្បាស់លាស់លើ photos bucket។ តើមានអ្វីកើតឡើងពេលកម្មវិធីព្យាយាមអានរូបថត?',
        o: [
          'សំណើជោគជ័យ ព្រោះមាន statement Allow យ៉ាងហោចណាស់មួយត្រូវគ្នា',
          'សំណើត្រូវបានបដិសេធ ព្រោះ explicit Deny តែងតែឈ្នះលើ Allow ទាំងអស់',
          'IAM សួររកកូដ MFA ពីអ្នកប្រើក្នុង terminal',
          'AWS STS ប្តូរ role ហើយព្យាយាមម្តងទៀតរហូតដល់ជោគជ័យ'
        ],
        e: 'ក្នុងតក្កវិជ្ជាវាយតម្លៃ IAM policy សំណើត្រូវបានបដិសេធដោយប្រយោលតាមលំនាំដើម Allow ផ្តល់សិទ្ធិតែពេលគ្មាន Deny ហើយ explicit Deny ណាមួយតែងតែឈ្នះលើ Allow ទាំងអស់។'
      } }
  ]
};
