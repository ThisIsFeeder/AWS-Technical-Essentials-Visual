/* AWS Technical Essentials — data/quiz/m5.js
   Module 5 (index 4) knowledge check: five original questions covering Databases on AWS.
   Fields: ok = index of the correct option (0-3), ref = official AWS documentation (https). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.m5 = {
  id: 'm5', module: 4,
  q: [
    { id: 'm5-01', ok: 2, ref: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html',
      en: {
        q: 'Your team runs PostgreSQL for the Employee Directory on an Amazon EC2 instance today and spends hours each month applying OS patches and scripting backups. Moving to Amazon RDS changes your operational work in which way?',
        o: [
          'AWS writes your SQL schemas and normalizes your tables for you',
          'You gain root SSH access to tune the underlying RDS host operating system',
          'AWS automates host OS patching, DB engine patching, and backups while you keep schema and query control',
          'Your relational tables are converted automatically into schemaless NoSQL items'
        ],
        e: 'Amazon RDS is a managed relational database service: AWS handles hardware provisioning, OS and engine patching, and automated backups, while your team continues to manage schemas, indexes, SQL queries, and IAM/VPC access.'
      },
      km: {
        q: 'ក្រុមរបស់អ្នកដំណើរការ PostgreSQL សម្រាប់ Employee Directory លើ Amazon EC2 instance សព្វថ្ងៃ ហើយចំណាយពេលរាប់ម៉ោងរៀងរាល់ខែដើម្បី patch OS និងសរសេរ script backup។ តើការផ្លាស់ទៅ Amazon RDS ផ្លាស់ប្តូរការងារប្រតិបត្តិការរបស់អ្នកយ៉ាងដូចម្តេច?',
        o: [
          'AWS សរសេរ SQL schema និងរៀបចំតារាងជំនួសអ្នក',
          'អ្នកទទួលបានសិទ្ធិ root SSH ដើម្បីកែតម្រូវ host operating system របស់ RDS',
          'AWS ធ្វើការ patch host OS, patch DB engine និង backup ដោយស្វ័យប្រវត្តិ ខណៈអ្នកគ្រប់គ្រង schema និង query',
          'តារាង relational របស់អ្នកត្រូវបានបំប្លែងជា NoSQL item គ្មាន schema ដោយស្វ័យប្រវត្តិ'
        ],
        e: 'Amazon RDS គឺជាសេវាកម្ម relational database គ្រប់គ្រងស្រាប់៖ AWS ដោះស្រាយផ្នែករឹង ការ patch OS និង engine និង backup ស្វ័យប្រវត្តិ ចំណែកក្រុមអ្នកគ្រប់គ្រង schema, index, SQL query និងសិទ្ធិ IAM/VPC។'
      } },
    { id: 'm5-02', ok: 0, ref: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html',
      en: {
        q: 'The Employee Directory uses an Amazon RDS PostgreSQL Multi-AZ DB instance deployment (one primary and one standby). Can you point reporting SELECT queries to the standby instance to reduce load on the primary?',
        o: [
          'No; in a Multi-AZ DB instance deployment the synchronous standby is passive and cannot serve read traffic — add a Read Replica instead',
          'Yes; Amazon RDS automatically splits half of all SELECT queries to the passive standby',
          'Yes; you only need to add a second security group to the standby endpoint',
          'No; Multi-AZ replication is asynchronous and drops uncommitted tables on every read'
        ],
        e: 'In an Amazon RDS Multi-AZ DB instance deployment, the standby replicates synchronously purely for automatic failover and high availability and does not accept read traffic. To offload read queries, create an asynchronous Read Replica (or use a Multi-AZ DB cluster).'
      },
      km: {
        q: 'Employee Directory ប្រើ Amazon RDS PostgreSQL Multi-AZ DB instance deployment (primary មួយ និង standby មួយ)។ តើអ្នកអាចបញ្ជូន SELECT query របាយការណ៍ទៅ standby instance ដើម្បីបន្ថយបន្ទុក primary បានទេ?',
        o: [
          'មិនបានទេ; ក្នុង Multi-AZ DB instance deployment នោះ standby សមកាលនៅស្ងៀមមិនទទួលចរាចរណ៍អានឡើយ — គួរបន្ថែម Read Replica ជំនួសវិញ',
          'បាន; Amazon RDS បែងចែកពាក់កណ្តាលនៃ SELECT query ទៅ standby ដោយស្វ័យប្រវត្តិ',
          'បាន; អ្នកគ្រាន់តែបន្ថែម security group ទីពីរទៅ standby endpoint',
          'មិនបានទេ; ការចម្លង Multi-AZ ជាអសមកាល និងលុបតារាងរាល់ពេលអាន'
        ],
        e: 'ក្នុង Amazon RDS Multi-AZ DB instance deployment នោះ standby ចម្លងដោយសមកាលសម្រាប់តែ failover ស្វ័យប្រវត្តិ និងភាពអាចរកបានខ្ពស់ប៉ុណ្ណោះ ហើយមិនទទួលការអានទេ។ ដើម្បីពង្រីកការអាន ចូរបង្កើត Read Replica អសមកាល (ឬប្រើ Multi-AZ DB cluster)។'
      } },
    { id: 'm5-03', ok: 3, ref: 'https://docs.aws.amazon.com/AmazonElastiCache/latest/userguide/WhatIs.html',
      en: {
        q: 'A growing company wants microsecond response times for frequently accessed Employee Directory profile lookups and user session state stored in memory, sitting in front of their primary database. Which AWS service is purpose-built for this?',
        o: [
          'Amazon Neptune',
          'Amazon Timestream',
          'Amazon Keyspaces (for Apache Cassandra)',
          'Amazon ElastiCache'
        ],
        e: 'Amazon ElastiCache is a managed in-memory caching and data store service (supporting Valkey, Redis OSS, and Memcached) built to serve hot reads and session data from RAM with microsecond latency.'
      },
      km: {
        q: 'ក្រុមហ៊ុនដែលកំពុងរីកចម្រើនមួយចង់បានការឆ្លើយតបកម្រិតមីក្រូវិនាទីសម្រាប់ប្រវត្តិរូប Employee Directory ដែលគេអានញឹកញាប់ និង session អ្នកប្រើក្នុង RAM ខាងមុខ database មេ។ តើសេវាកម្ម AWS មួយណាបង្កើតឡើងសម្រាប់ការងារនេះ?',
        o: [
          'Amazon Neptune',
          'Amazon Timestream',
          'Amazon Keyspaces (សម្រាប់ Apache Cassandra)',
          'Amazon ElastiCache'
        ],
        e: 'Amazon ElastiCache គឺជាសេវាកម្ម in-memory cache និង data store គ្រប់គ្រងស្រាប់ (គាំទ្រ Valkey, Redis OSS និង Memcached) ដែលបម្រើការអានញឹកញាប់ និងទិន្នន័យ session ពី RAM ក្នុងល្បឿនមីក្រូវិនាទី។'
      } },
    { id: 'm5-04', ok: 1, ref: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html',
      en: {
        q: 'An Employee Directory API updates a staff member’s phone number in an Amazon DynamoDB table and needs the very next read on that base table to guarantee the updated value is returned. What trade-off applies when enabling strongly consistent reads?',
        o: [
          'Strongly consistent reads only work on Global Secondary Indexes (GSIs)',
          'Setting ConsistentRead to true guarantees the latest committed write, but consumes double the read capacity compared to default eventually consistent reads',
          'Strongly consistent reads switch the table billing mode from on-demand to provisioned automatically',
          'Strongly consistent reads bypass the partition key and force a full-table Scan'
        ],
        e: 'By default, DynamoDB reads are eventually consistent and consume half as much read capacity as strongly consistent reads (0.5 vs 1 RCU per up to 4 KB item). Requesting ConsistentRead=true returns the latest committed write on base tables and LSIs at 2x read capacity cost.'
      },
      km: {
        q: 'API របស់ Employee Directory កែប្រែលេខទូរស័ព្ទបុគ្គលិកក្នុងតារាង Amazon DynamoDB ហើយត្រូវការឱ្យការអានបន្ទាប់ភ្លាមៗលើ base table ធានាទទួលបានតម្លៃថ្មី។ តើការដោះដូរអ្វីកើតឡើងពេលបើក strongly consistent read?',
        o: [
          'Strongly consistent read ដំណើរការតែលើ Global Secondary Index (GSI) ប៉ុណ្ណោះ',
          'ការកំណត់ ConsistentRead ជា true ធានាការអានទិន្នន័យថ្មីបំផុត ប៉ុន្តែប្រើ read capacity ទ្វេដងធៀបនឹង eventually consistent read លំនាំដើម',
          'Strongly consistent read ប្តូររបៀបគិតថ្លៃតារាងពី on-demand ទៅ provisioned ស្វ័យប្រវត្តិ',
          'Strongly consistent read រំលង partition key ហើយបង្ខំឱ្យធ្វើ full-table Scan'
        ],
        e: 'តាមលំនាំដើម ការអាន DynamoDB ជា eventual consistency និងប្រើ read capacity ពាក់កណ្តាលនៃ strong read (0.5 ធៀបនឹង 1 RCU ក្នុង 1 item រហូតដល់ 4 KB)។ ការស្នើ ConsistentRead=true ផ្តល់ទិន្នន័យថ្មីបំផុតលើ base table និង LSI ដោយចំណាយ read capacity 2 ដង។'
      } },
    { id: 'm5-05', ok: 2, ref: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database-services.html',
      en: {
        q: 'A new microservice stores staff badges with known key-value lookups (BadgeId), expects unpredictable traffic spikes, and wants serverless scaling with single-digit millisecond latency and zero database server management. Which AWS database fits best?',
        o: [
          'Self-managed PostgreSQL installed on a single Amazon EC2 instance',
          'Amazon RDS for SQL Server without Read Replicas',
          'Amazon DynamoDB in on-demand capacity mode',
          'Amazon Neptune using SPARQL graph queries'
        ],
        e: 'Amazon DynamoDB in on-demand capacity mode is serverless, requires no server provisioning or patching, scales automatically for unpredictable spikes, and delivers single-digit millisecond latency for key-value access patterns.'
      },
      km: {
        q: 'Microservice ថ្មីមួយផ្ទុកកាតបុគ្គលិកដែលស្វែងរកតាម key ច្បាស់លាស់ (BadgeId) រំពឹងថាចរាចរណ៍ឡើងចុះមិនទៀងទាត់ ហើយចង់បានការពង្រីក serverless ល្បឿនមីលីវិនាទីខ្ទង់មួយដោយគ្មានការគ្រប់គ្រង server database។ តើ database AWS មួយណាសមបំផុត?',
        o: [
          'PostgreSQL គ្រប់គ្រងខ្លួនឯងដំឡើងលើ Amazon EC2 instance តែមួយ',
          'Amazon RDS for SQL Server ដោយគ្មាន Read Replica',
          'Amazon DynamoDB ក្នុងរបៀប on-demand capacity mode',
          'Amazon Neptune ដោយប្រើ SPARQL graph query'
        ],
        e: 'Amazon DynamoDB ក្នុងរបៀប on-demand capacity mode គឺ serverless មិនចាំបាច់រៀបចំ ឬ patch server ទេ ពង្រីកស្វ័យប្រវត្តិពេលចរាចរណ៍ឡើងចុះមិនទៀងទាត់ និងផ្តល់ល្បឿនមីលីវិនាទីខ្ទង់មួយសម្រាប់ការស្វែងរកតាម key-value។'
      } }
  ]
};
