// The course outlines: the contract every lesson batch must satisfy (mirrors the plans' outline tables).
// d = demo lesson (needs >= 3 steps whose EN tab name starts with "Demo").
const L = (id, title, min, max, demo = false) => ({ id, title, min, max, demo });

export const MODULES = [
  { name: 'Introduction to Amazon Web Services', lessons: [
    L('whatisaws', 'What Is AWS?', 6, 8),
    L('globalinfra', 'AWS Global Infrastructure', 6, 8),
    L('interacting', 'Interacting with AWS', 5, 7),
    L('sharedresp', 'Security and the AWS Shared Responsibility Model', 6, 8),
    L('rootuser', 'Protecting the AWS Root User', 5, 7),
    L('iam', 'AWS Identity and Access Management (IAM)', 9, 12, true),
    L('hosting', 'Hosting the Employee Directory Application on AWS', 7, 9),
  ] },
  { name: 'AWS Compute', lessons: [
    L('computeservice', 'Compute as a Service', 6, 8),
    L('ec2start', 'Getting Started with Amazon EC2', 6, 8),
    L('ec2lifecycle', 'Amazon EC2 Instance Lifecycle', 9, 12, true),
    L('containers', 'Container Services', 6, 8),
    L('serverlessintro', 'Introduction to Serverless', 5, 7),
    L('fargate', 'Serverless with AWS Fargate', 5, 7),
    L('lambda', 'Serverless with AWS Lambda', 6, 8),
    L('choosecompute', 'Choosing the Right Compute Service', 5, 7),
  ] },
  { name: 'AWS Networking', lessons: [
    L('netintro', 'Introduction to Networking', 6, 8),
    L('vpc', 'Amazon VPC', 6, 8),
    L('routing', 'Amazon VPC Routing', 6, 8),
    L('vpcsecurity', 'Amazon VPC Security', 9, 12, true),
  ] },
  { name: 'AWS Storage', lessons: [
    L('storagetypes', 'Storage Types', 5, 7),
    L('filestorage', 'File Storage with Amazon EFS and Amazon FSx', 6, 8),
    L('blockstorage', 'Block Storage with Amazon EC2 Instance Store and Amazon EBS', 6, 8),
    L('s3', 'Object Storage with Amazon S3', 9, 12, true),
    L('choosestorage', 'Choosing the Right Storage Service', 5, 7),
  ] },
  { name: 'Databases on AWS', lessons: [
    L('dbintro', 'Introduction to Databases on AWS', 5, 7),
    L('rds', 'Amazon RDS', 6, 8),
    L('purposebuilt', 'Purpose-Built Databases', 6, 8),
    L('dynamodb', 'Amazon DynamoDB', 9, 12, true),
    L('choosedb', 'Choosing the Right Database Service', 5, 7),
  ] },
  { name: 'Monitoring, Load Balancing, and Scaling', lessons: [
    L('monitoring', 'Monitoring', 5, 7),
    L('cloudwatch', 'Amazon CloudWatch', 6, 8),
    L('optimization', 'Solution Optimization', 5, 7),
    L('elb', 'Traffic Routing with Elastic Load Balancing', 6, 8),
    L('autoscaling', 'Amazon EC2 Auto Scaling', 9, 12, true),
    L('redesign', 'Employee Directory Application Redesign', 7, 9),
  ] },
  { name: 'Generative AI Services on AWS', lessons: [
    L('bedrockq', 'Amazon Bedrock and Amazon Q', 6, 8),
    L('qdeveloper', 'Amazon Q Developer', 5, 7),
  ] },
];

export const QUIZ_IDS = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'final'];

export const SOLUTIONS_MODULES = [
  { name: 'Foundations of Solution Design', lessons: [
    L('sdrequirements', 'Gathering Requirements and Constraints', 6, 9),
    L('sdwaf', 'The AWS Well-Architected Framework', 6, 9),
    L('sdpatterns', 'Common Solution Patterns', 6, 9),
  ] },
  { name: 'Designing Secure Architectures', lessons: [
    L('secaccess', 'Secure Access to AWS Resources', 6, 9),
    L('secnetapp', 'Securing Networks and Applications', 6, 9),
    L('secdata', 'Protecting Data', 6, 9),
    L('secgovern', 'Governance and Auditing', 6, 9),
  ] },
  { name: 'Designing Resilient Architectures', lessons: [
    L('resdecouple', 'Loosely Coupled Designs', 6, 9),
    L('reshighavail', 'High Availability and Fault Tolerance', 6, 9),
    L('resdr', 'Backup and Disaster Recovery', 6, 9),
    L('resserverless', 'Serverless and Event-Driven Solutions', 6, 9),
  ] },
  { name: 'Performance and Cost', lessons: [
    L('perfcompute', 'High-Performing Compute and Scaling', 6, 9),
    L('perfdata', 'High-Performing Data Stores, Caching and Data Pipelines', 6, 9),
    L('perfedge', 'Edge and Network Performance', 6, 9),
    L('costoptimize', 'Cost-Optimised Design', 6, 9),
    L('sdcapstone', 'Capstone: Designing a Complete Solution', 9, 12, true),
  ] },
];

export const SOLUTIONS_QUIZ_IDS = ['s1', 's2', 's3', 's4'];

export const COURSES = [
  {
    id: 'essentials',
    tab: 'learn',
    lvl: 'beg',
    modsKey: 'mods',
    lessonsKey: 'LESSON_ORDER',
    quizzesKey: 'QUIZ_ORDER',
    modules: MODULES,
    quizIds: QUIZ_IDS,
  },
  {
    id: 'solutions',
    tab: 'cloud',
    lvl: 'int',
    modsKey: 'mods2',
    lessonsKey: 'LESSON_ORDER_SOLUTIONS',
    quizzesKey: 'QUIZ_ORDER_SOLUTIONS',
    modules: SOLUTIONS_MODULES,
    quizIds: SOLUTIONS_QUIZ_IDS,
  },
];
