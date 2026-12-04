/* AWS Technical Essentials — data/quiz/m7.js
   Module 7 knowledge check: five original questions covering Module 7 (Generative AI Services on AWS).
   Fields: ok = index of the correct option (0-3), ref = official AWS documentation (https). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.m7 = {
  id: 'm7', module: 6,
  q: [
    { id: 'm7-01', ok: 2, ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
      en: {
        q: 'Your team wants to add custom generative AI summarization to the Employee Directory and compare foundation models from different providers without managing GPU servers. Which service fits best?',
        o: [
          'Amazon EC2 Auto Scaling with custom GPU AMIs',
          'AWS CloudTrail for API event auditing',
          'Amazon Bedrock using its unified serverless API',
          'Amazon CloudWatch Logs Insights'
        ],
        e: 'Amazon Bedrock provides serverless access to foundation models from multiple providers behind one unified API, letting your application switch or evaluate models without provisioning or patching GPU infrastructure.'
      },
      km: {
        q: 'ក្រុមរបស់អ្នកចង់បន្ថែមមុខងារសង្ខេបដោយ generative AI ទៅក្នុង Employee Directory និងប្រៀបធៀប foundation model ពីអ្នកផ្តល់ផ្សេងៗដោយមិនចាំបាច់គ្រប់គ្រងម៉ាស៊ីន GPU។ តើសេវាកម្មមួយណាសមស្របបំផុត?',
        o: [
          'Amazon EC2 Auto Scaling ជាមួយ GPU AMI ផ្ទាល់ខ្លួន',
          'AWS CloudTrail សម្រាប់កត់ត្រា API event',
          'Amazon Bedrock ដោយប្រើ unified serverless API របស់វា',
          'Amazon CloudWatch Logs Insights'
        ],
        e: 'Amazon Bedrock ផ្តល់ការចូលប្រើ foundation model ពីអ្នកផ្តល់ច្រើនតាម unified API បែប serverless ដែលជួយឱ្យកម្មវិធីរបស់អ្នកប្តូរ ឬវាយតម្លៃ model ដោយមិនបាច់បង្កើត ឬថែទាំម៉ាស៊ីន GPU ទេ។'
      } },
    { id: 'm7-02', ok: 0, ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
      en: {
        q: 'How do Amazon Bedrock Knowledge Bases keep answers grounded in your company’s up-to-date HR policies stored in Amazon S3?',
        o: [
          'They ingest S3 files into vector embeddings and retrieve relevant snippets via RAG at query time',
          'They upload your private S3 files into the public base foundation model for every customer',
          'They replace IAM permissions with open public bucket policies',
          'They require retraining the base foundation model from scratch each night'
        ],
        e: 'Amazon Bedrock Knowledge Bases implement managed Retrieval-Augmented Generation (RAG): they chunk and embed your S3 documents into a vector store and retrieve matching passages at query time so the model answers from current company data without retraining.'
      },
      km: {
        q: 'តើ Amazon Bedrock Knowledge Bases រក្សាឱ្យចម្លើយផ្អែកលើគោលការណ៍ HR ទាន់សម័យរបស់ក្រុមហ៊ុនដែលរក្សាទុកក្នុង Amazon S3 ដោយរបៀបណា?',
        o: [
          'វាទាញឯកសារ S3 បង្កើត vector embedding និងស្វែងរកផ្នែកពាក់ព័ន្ធតាម RAG នៅពេលមានសំណួរ',
          'វាផ្ទុកឯកសារ S3 ឯកជនរបស់អ្នកទៅក្នុង base foundation model សាធារណៈសម្រាប់អតិថិជនទាំងអស់',
          'វាប្តូរ IAM permission ទៅជា public bucket policy បើកចំហ',
          'វាតម្រូវឱ្យបង្ហាត់ base foundation model ឡើងវិញពីដំបូងរៀងរាល់យប់'
        ],
        e: 'Amazon Bedrock Knowledge Bases អនុវត្ត RAG ដោយស្វ័យប្រវត្តិ៖ វាកាត់ និងបំលែងឯកសារ S3 ទៅជា vector store ហើយទាញកថាខណ្ឌត្រូវគ្នានៅពេលសួរ ដើម្បីឱ្យ model ឆ្លើយផ្អែកលើទិន្នន័យក្រុមហ៊ុនបច្ចុប្បន្នដោយមិនបាច់បង្ហាត់ឡើងវិញ។'
      } },
    { id: 'm7-03', ok: 3, ref: 'https://aws.amazon.com/bedrock/faqs/',
      en: {
        q: 'Which statement accurately describes data privacy and safety controls when using Amazon Bedrock?',
        o: [
          'Prompts sent through Bedrock are automatically used to retrain third-party provider base models',
          'Bedrock Guardrails bypass IAM policies so any user can call any AWS Lambda function',
          'Customer data in Knowledge Bases is stored unencrypted outside your AWS Region',
          'Customer prompts and data are not used to train base FMs, and Guardrails can filter harmful content and redact PII'
        ],
        e: 'In Amazon Bedrock, your prompts and data are encrypted, stay within your AWS environment, and are not used to train base foundation models, while Amazon Bedrock Guardrails filter harmful inputs/outputs and redact sensitive PII.'
      },
      km: {
        q: 'តើសេចក្តីថ្លែងការណ៍មួយណាបរិយាយបានត្រឹមត្រូវអំពីឯកជនភាពទិន្នន័យ និងការគ្រប់គ្រងសុវត្ថិភាពពេលប្រើ Amazon Bedrock?',
        o: [
          'Prompt ដែលផ្ញើតាម Bedrock ត្រូវបានប្រើដោយស្វ័យប្រវត្តិដើម្បីបង្ហាត់ base model របស់ភាគីទីបី',
          'Bedrock Guardrails រំលង IAM policy ដើម្បីឱ្យអ្នកប្រើណាក៏អាចហៅ AWS Lambda function បានដែរ',
          'ទិន្នន័យអតិថិជនក្នុង Knowledge Bases ត្រូវបានរក្សាទុកដោយគ្មានការអ៊ិនគ្រីបនៅក្រៅ AWS Region របស់អ្នក',
          'Prompt និងទិន្នន័យអតិថិជនមិនត្រូវបានប្រើដើម្បីបង្ហាត់ base FM ទេ ហើយ Guardrails អាចត្រងខ្លឹមសារគ្រោះថ្នាក់ និងលាក់ PII'
        ],
        e: 'ក្នុង Amazon Bedrock រាល់ prompt និងទិន្នន័យរបស់អ្នកត្រូវបានអ៊ិនគ្រីប ស្ថិតក្នុងបរិស្ថាន AWS របស់អ្នក និងមិនត្រូវបានប្រើដើម្បីបង្ហាត់ base foundation model ឡើយ ចំណែក Bedrock Guardrails ជួយត្រងខ្លឹមសារគ្រោះថ្នាក់ និងលាក់ PII។'
      } },
    { id: 'm7-04', ok: 1, ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html',
      en: {
        q: 'An AI agent built on Amazon Bedrock queries a Knowledge Base and invokes an AWS Lambda function to update Employee Directory records. You want to ensure the agent can only invoke that specific Lambda function and read that S3 prefix—while separately blocking harmful prompts. Which combination enforces both boundaries?',
        o: [
          'Amazon Bedrock Guardrails alone, because content filters replace IAM execution roles for Lambda',
          'IAM policies/roles to restrict AWS API and Lambda access, plus Guardrails around model calls',
          'Amazon Bedrock Knowledge Bases alone, because vector retrieval automatically restricts Lambda APIs',
          'Amazon CloudWatch Logs Insights to block unauthorized Lambda invocations before they execute'
        ],
        e: 'Amazon Bedrock Guardrails evaluate prompts and foundation model responses (harmful content, denied topics, PII), whereas IAM policies and execution roles govern which AWS APIs, Knowledge Bases, and Lambda tools an agent or workload is authorized to call.'
      },
      km: {
        q: 'AI agent ដែលបង្កើតលើ Amazon Bedrock ទាញទិន្នន័យពី Knowledge Base និងហៅ AWS Lambda function ដើម្បីកែប្រែកំណត់ត្រា Employee Directory។ អ្នកចង់ធានាថា agent អាចហៅតែ Lambda function នោះ និងអានតែ S3 prefix នោះ — ខណៈទប់ស្កាត់ prompt គ្រោះថ្នាក់ដោយឡែក។ តើការរួមបញ្ចូលមួយណាអនុវត្តព្រំដែនទាំងពីរ?',
        o: [
          'Amazon Bedrock Guardrails តែមួយគត់ ព្រោះ content filter ជំនួស IAM execution role សម្រាប់ Lambda',
          'IAM policy/role ដើម្បីកំណត់សិទ្ធិ AWS API និង Lambda បូករួម Guardrails ជុំវិញការហៅ model',
          'Amazon Bedrock Knowledge Bases តែមួយគត់ ព្រោះ vector retrieval កំណត់សិទ្ធិ Lambda API ដោយស្វ័យប្រវត្តិ',
          'Amazon CloudWatch Logs Insights ដើម្បីរាំងខ្ទប់ការហៅ Lambda គ្មានសិទ្ធិមុនពេលដំណើរការ'
        ],
        e: 'Amazon Bedrock Guardrails ពិនិត្យ prompt និងចម្លើយរបស់ foundation model (ខ្លឹមសារគ្រោះថ្នាក់ ប្រធានបទហាមឃាត់ PII) ចំណែក IAM policy និង execution role គ្រប់គ្រងថា agent ឬកម្មវិធីអាចហៅ AWS API, Knowledge Base និង Lambda ណាខ្លះ។'
      } },
    { id: 'm7-05', ok: 2, ref: 'https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/code-reviews.html',
      en: {
        q: 'An engineer uses Amazon Q Developer in VS Code to generate unit tests and run security scans, and asks AWS assistant in the AWS Management Console to suggest an IAM policy fix. What must happen before deploying those changes to production?',
        o: [
          'Nothing, because Q Developer automatically assumes root user permissions to deploy to production',
          'Disable all unit tests because AI-generated code is guaranteed bug-free',
          'Human engineers must review the generated code, tests, and least-privilege IAM policy before merging or applying',
          'Move the repository out of version control so AI agents can edit production servers directly'
        ],
        e: 'Developer assistants such as Amazon Q Developer (in IDEs), AWS assistant (in the AWS Console), and Kiro CLI speed up coding, testing, troubleshooting, and security scanning, but human engineers remain responsible for reviewing logic, tests, and least-privilege IAM policies before shipping.'
      },
      km: {
        q: 'វិស្វករម្នាក់ប្រើ Amazon Q Developer ក្នុង VS Code ដើម្បីបង្កើត unit test និងស្កេនសុវត្ថិភាព ហើយសួរ AWS assistant ក្នុង AWS Management Console ឱ្យស្នើកែ IAM policy។ តើត្រូវធ្វើអ្វីមុននឹងដាក់ការកែប្រែទាំងនោះចូលប្រព័ន្ធពិត?',
        o: [
          'មិនចាំបាច់ធ្វើអ្វីទេ ព្រោះ Q Developer ប្រើសិទ្ធិ root user ដោយស្វ័យប្រវត្តិដើម្បី deploy ចូលប្រព័ន្ធពិត',
          'បិទ unit test ទាំងអស់ ព្រោះកូដដែលបង្កើតដោយ AI ត្រូវបានធានាថាគ្មាន bug',
          'វិស្វករត្រូវពិនិត្យកូដដែលបានបង្កើត តេស្ត និង least-privilege IAM policy មុនពេល merge ឬអនុវត្ត',
          'ដក repository ចេញពី version control ដើម្បីឱ្យ AI agent កែម៉ាស៊ីន production ដោយផ្ទាល់'
        ],
        e: 'ជំនួយការអភិវឌ្ឍន៍ដូចជា Amazon Q Developer (ក្នុង IDE), AWS assistant (ក្នុង AWS Console) និង Kiro CLI ជួយពន្លឿនការសរសេរកូដ ការតេស្ត ការវិភាគបញ្ហា និងការស្កេនសុវត្ថិភាព ប៉ុន្តែវិស្វករនៅតែទទួលខុសត្រូវពិនិត្យតក្កវិជ្ជា តេស្ត និង least-privilege IAM policy មុន deploy។'
      } }
  ]
};
