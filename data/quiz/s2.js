/* Creating Cloud Solutions using AWS — data/quiz/s2.js
   Module 2 knowledge check: five scenario questions covering Designing Secure Architectures. */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.s2 = {
  id: 's2', module: 1,
  q: [
    { id: 's2-01', ok: 1, ref: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html',
      en: {
        q: 'Developers in the Dev account must update an S3 bucket in the Prod account, and the team does not want to create IAM users in Prod. Which setup works?',
        o: [
          'Create a role in the Dev account that trusts the Prod account, and let Prod administrators assume that role',
          'Create a role in the Prod account that trusts Dev, then let Dev developers call sts:AssumeRole on its ARN',
          'Share the Dev developers’ long-term access keys with the Prod account and store them in the bucket policy',
          'Attach a service control policy to the Dev account that grants its developers access to the Prod bucket'
        ],
        e: 'The account that owns the resource creates the role and its trust policy names the other account; the other account must also allow its developers to call sts:AssumeRole. An SCP is tempting, but it never grants permissions.'
      },
      km: {
        q: 'អ្នកអភិវឌ្ឍក្នុងគណនី Dev ត្រូវធ្វើបច្ចុប្បន្នភាព S3 bucket ក្នុងគណនី Prod ហើយក្រុមមិនចង់បង្កើត IAM user ក្នុង Prod ទេ។ តើការរៀបចំណាដំណើរការ?',
        o: [
          'បង្កើត role ក្នុងគណនី Dev ដែលទុកចិត្តគណនី Prod ហើយឱ្យអ្នកគ្រប់គ្រង Prod assume role នោះ',
          'បង្កើត role ក្នុងគណនី Prod ដែលទុកចិត្ត Dev រួចឱ្យអ្នកអភិវឌ្ឍ Dev ហៅ sts:AssumeRole លើ ARN របស់វា',
          'ចែករំលែក access key រយៈពេលវែងរបស់អ្នកអភិវឌ្ឍ Dev ទៅគណនី Prod ហើយផ្ទុកក្នុង bucket policy',
          'ភ្ជាប់ service control policy ទៅគណនី Dev ដែលផ្តល់សិទ្ធិអ្នកអភិវឌ្ឍរបស់វាចូល bucket ក្នុង Prod'
        ],
        e: 'គណនីដែលជាម្ចាស់ធនធានបង្កើត role ហើយ trust policy របស់វាចង្អុលទៅគណនីផ្សេង ហើយគណនីផ្សេងនោះក៏ត្រូវអនុញ្ញាតឱ្យអ្នកអភិវឌ្ឍរបស់ខ្លួនហៅ sts:AssumeRole ដែរ។ SCP គួរឱ្យចាប់អារម្មណ៍ ប៉ុន្តែវាមិនដែលផ្តល់សិទ្ធិទេ។'
      } },
    { id: 's2-02', ok: 3, ref: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html',
      en: {
        q: 'A team must block one abusive IP range from reaching every instance in a subnet, and wants return traffic for allowed requests handled automatically. Which pairing fits?',
        o: [
          'Security groups alone, because they attach to the subnet and can deny any address range',
          'Network ACLs alone, because they attach to each instance and track connection state',
          'A security group on the subnet plus a network ACL on each instance, which is how they attach',
          'A network ACL deny rule on the subnet, with stateful security groups on the instances'
        ],
        e: 'A network ACL works at the subnet level and its rules can deny, while security groups sit on the instance and are stateful, so responses to allowed traffic are allowed automatically. The swapped attachment is a common mix-up.'
      },
      km: {
        q: 'ក្រុមមួយត្រូវទប់ស្កាត់ជួរ IP អាក្រក់មួយមិនឱ្យទៅដល់រាល់ instance ក្នុង subnet ហើយចង់ឱ្យចរាចរត្រឡប់នៃសំណើដែលអនុញ្ញាតត្រូវដោះស្រាយដោយស្វ័យប្រវត្តិ។ តើគូផ្សំណាសមស្រប?',
        o: [
          'security group តែឯង ព្រោះវាភ្ជាប់ទៅ subnet ហើយអាចបដិសេធជួរអាសយដ្ឋានណាក៏បាន',
          'network ACL តែឯង ព្រោះវាភ្ជាប់ទៅ instance នីមួយៗ ហើយតាមដានស្ថានភាពការតភ្ជាប់',
          'security group លើ subnet បូក network ACL លើ instance នីមួយៗ ដែលជារបៀបវាភ្ជាប់',
          'rule បដិសេធនៃ network ACL លើ subnet ជាមួយ security group ដែល stateful លើ instance'
        ],
        e: 'network ACL ធ្វើការនៅកម្រិត subnet ហើយ rule របស់វាអាចបដិសេធ ចំណែក security group នៅលើ instance ហើយជា stateful ដូច្នេះចម្លើយតបនៃចរាចរដែលអនុញ្ញាតត្រូវបានអនុញ្ញាតដោយស្វ័យប្រវត្តិ។ ការភ្ជាប់ដោយប្តូរកន្លែងគឺជាការច្រឡំទូទៅ។'
      } },
    { id: 's2-03', ok: 0, ref: 'https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html',
      en: {
        q: 'A rule says the company must control the rotation and audit every use of the key that encrypts HR files in S3. Which key choice meets it?',
        o: [
          'A customer managed key, because the team sets its key policy and rotation and can audit its use',
          'The AWS owned key S3 uses by default, because customers can audit every use of it in CloudTrail',
          'An AWS managed key such as aws/s3, because the team can edit its key policy and rotation schedule',
          'Default SSE-S3 only, because new objects are encrypted and that gives the team control of the key'
        ],
        e: 'Only a customer managed key lets you control its policy and rotation and audit its use. AWS owned keys cannot be audited by you, and AWS managed keys can be viewed and audited but not changed.'
      },
      km: {
        q: 'ច្បាប់មួយចែងថាក្រុមហ៊ុនត្រូវគ្រប់គ្រង rotation និង audit រាល់ការប្រើសោដែលអ៊ិនគ្រីបឯកសារ HR ក្នុង S3។ តើជម្រើសសោណាបំពេញបាន?',
        o: [
          'customer managed key ព្រោះក្រុមកំណត់ key policy និង rotation របស់វា ហើយអាច audit ការប្រើវា',
          'AWS owned key ដែល S3 ប្រើតាមលំនាំដើម ព្រោះអតិថិជនអាច audit រាល់ការប្រើវាក្នុង CloudTrail',
          'AWS managed key ដូចជា aws/s3 ព្រោះក្រុមអាចកែ key policy និងកាលវិភាគ rotation របស់វា',
          'SSE-S3 លំនាំដើមតែប៉ុណ្ណោះ ព្រោះ object ថ្មីត្រូវអ៊ិនគ្រីប ហើយនោះផ្តល់ការត្រួតត្រាសោដល់ក្រុម'
        ],
        e: 'មានតែ customer managed key ប៉ុណ្ណោះដែលអនុញ្ញាតឱ្យអ្នកគ្រប់គ្រង policy និង rotation ហើយ audit ការប្រើវា។ អ្នកមិនអាច audit AWS owned key បានទេ ហើយ AWS managed key អាចមើល និង audit បានប៉ុន្តែកែមិនបាន។'
      } },
    { id: 's2-04', ok: 2, ref: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html',
      en: {
        q: 'An app has its RDS password written in source code, and the team wants the password to change regularly without redeploying. What should the architect do?',
        o: [
          'Move the password into an environment variable committed to the repository with the code',
          'Encrypt the source file with a KMS key and leave the password inside the encrypted file',
          'Keep it in Secrets Manager, read it at runtime via the app’s IAM role, with rotation on',
          'Save it as a plain String parameter in Parameter Store and read it once when the app starts'
        ],
        e: 'Secrets Manager replaces hard-coded credentials with a runtime call and can rotate secrets, so the app needs no redeploy. A plain Parameter Store String is not encrypted, and AWS recommends Secrets Manager for credentials.'
      },
      km: {
        q: 'កម្មវិធីមួយមានពាក្យសម្ងាត់ RDS សរសេរក្នុងកូដ ហើយក្រុមចង់ឱ្យពាក្យសម្ងាត់ផ្លាស់ប្តូរជាប្រចាំដោយមិនចាំបាច់ deploy ឡើងវិញ។ តើស្ថាបត្យករគួរធ្វើអ្វី?',
        o: [
          'ផ្លាស់ពាក្យសម្ងាត់ទៅ environment variable ដែល commit ទៅ repository ជាមួយកូដកម្មវិធី',
          'អ៊ិនគ្រីបឯកសារកូដដោយ KMS key ហើយទុកពាក្យសម្ងាត់ក្នុងឯកសារដែលអ៊ិនគ្រីបនោះ',
          'ទុកក្នុង Secrets Manager អានពេលដំណើរការដោយ IAM role របស់កម្មវិធី ហើយបើក rotation',
          'រក្សាទុកជា String parameter ធម្មតាក្នុង Parameter Store ហើយអានម្តងពេលកម្មវិធីចាប់ផ្តើម'
        ],
        e: 'Secrets Manager ជំនួសទិន្នន័យចូលប្រើដែលសរសេរក្នុងកូដ ដោយការហៅពេលដំណើរការ ហើយអាច rotate secret ដូច្នេះកម្មវិធីមិនត្រូវ deploy ឡើងវិញទេ។ String ធម្មតាក្នុង Parameter Store មិនអ៊ិនគ្រីបទេ ហើយ AWS ណែនាំ Secrets Manager សម្រាប់ទិន្នន័យចូលប្រើ។'
      } },
    { id: 's2-05', ok: 3, ref: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html',
      en: {
        q: 'An SCP that denies ec2:* is attached to the Prod OU. What happens when the root user of a Prod member account and an admin in the management account try EC2 actions?',
        o: [
          'Both are blocked, because an SCP applies to every account in the organization, management included',
          'Both succeed, because an SCP only works on IAM users and never touches root users or admins',
          'The member root user succeeds because root users are exempt, but the management account is blocked',
          'The member account’s root user is blocked, while the management account is not affected by SCPs'
        ],
        e: 'SCPs restrict IAM users and roles in member accounts, including each member account’s root user, but they do not affect the management account. The idea that root users are exempt from SCPs is a common mistake.'
      },
      km: {
        q: 'SCP ដែលបដិសេធ ec2:* ត្រូវបានភ្ជាប់ទៅ Prod OU។ តើមានអ្វីកើតឡើងពេល root user នៃគណនីសមាជិក Prod និង admin ក្នុង management account ព្យាយាមធ្វើសកម្មភាព EC2?',
        o: [
          'ទាំងពីរត្រូវទប់ស្កាត់ ព្រោះ SCP អនុវត្តលើគ្រប់គណនីក្នុងអង្គការ រួមទាំង management account',
          'ទាំងពីរជោគជ័យ ព្រោះ SCP ធ្វើការលើតែ IAM user ហើយមិនប៉ះ root user ឬ admin ឡើយ',
          'root user នៃគណនីសមាជិកជោគជ័យ ព្រោះ root user ត្រូវលើកលែង ប៉ុន្តែ management account ត្រូវទប់ស្កាត់',
          'root user នៃគណនីសមាជិកត្រូវទប់ស្កាត់ ចំណែក management account មិនត្រូវប៉ះពាល់ដោយ SCP ទេ'
        ],
        e: 'SCP កំហិត IAM user និង role ក្នុងគណនីសមាជិក រួមទាំង root user របស់គណនីសមាជិកនីមួយៗ ប៉ុន្តែមិនប៉ះពាល់ management account ទេ។ គំនិតថា root user ត្រូវលើកលែងពី SCP គឺជាកំហុសទូទៅ។'
      } }
  ]
};
