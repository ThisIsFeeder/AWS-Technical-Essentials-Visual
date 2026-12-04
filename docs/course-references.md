# Course references

Official AWS documentation pages verified for each lesson are listed here, one `## <lessonid>` section per lesson (37 lessons across 7 modules).

## Index by Module
1. **Introduction to Amazon Web Services:** [`whatisaws`](#whatisaws) · [`globalinfra`](#globalinfra) · [`interacting`](#interacting) · [`sharedresp`](#sharedresp) · [`rootuser`](#rootuser) · [`iam`](#iam) · [`hosting`](#hosting)
2. **AWS Compute:** [`computeservice`](#computeservice) · [`ec2start`](#ec2start) · [`ec2lifecycle`](#ec2lifecycle) · [`containers`](#containers) · [`serverlessintro`](#serverlessintro) · [`fargate`](#fargate) · [`lambda`](#lambda) · [`choosecompute`](#choosecompute)
3. **AWS Networking:** [`netintro`](#netintro) · [`vpc`](#vpc) · [`routing`](#routing) · [`vpcsecurity`](#vpcsecurity)
4. **AWS Storage:** [`storagetypes`](#storagetypes) · [`filestorage`](#filestorage) · [`blockstorage`](#blockstorage) · [`s3`](#s3) · [`choosestorage`](#choosestorage)
5. **Databases on AWS:** [`dbintro`](#dbintro) · [`rds`](#rds) · [`purposebuilt`](#purposebuilt) · [`dynamodb`](#dynamodb) · [`choosedb`](#choosedb)
6. **Monitoring, Load Balancing, and Scaling:** [`monitoring`](#monitoring) · [`cloudwatch`](#cloudwatch) · [`optimization`](#optimization) · [`elb`](#elb) · [`autoscaling`](#autoscaling) · [`redesign`](#redesign)
7. **Generative AI Services on AWS:** [`bedrockq`](#bedrockq) · [`qdeveloper`](#qdeveloper)

## whatisaws
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html (steps 1–3, 6: AWS definition of cloud computing as on-demand delivery of IT resources over the internet with pay-as-you-go pricing, replacing upfront hardware and undifferentiated heavy lifting; core service areas)
- https://docs.aws.amazon.com/whitepapers/latest/overview-aws/cloud-computing-models.html (step 5: the three cloud computing deployment models — cloud-based, hybrid, and on-premises/private cloud — and how hybrid connects cloud and non-cloud resources)
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html (step 4: trade-off between upfront capital expense and variable pay-as-you-go expense, stopping capacity guessing, and turning off unused resources)

## globalinfra
- https://docs.aws.amazon.com/about-aws/global-infrastructure/regions_az/ (steps 1, 2, 4, 5, 6: AWS Regions as separate geographic areas, Availability Zones as one or more discrete data centers with redundant power, cooling, and networking connected by low-latency redundant metro fiber, and fault isolation across multiple AZs)
- https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html (steps 4–6: AZ fault-isolation boundary, why single-AZ deployments face a single point of failure, and Multi-AZ trade-offs)
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Locations.html (step 7: CloudFront edge locations / Points of Presence outside Regions, caching content closer to end users and fetching from the origin on cache miss)
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html (step 7: how CloudFront routes requests to the nearest edge location to lower latency)

## interacting
- https://docs.aws.amazon.com/console/latest/userguide/ (steps 1, 2, 6: AWS Management Console as a browser-based graphical interface for visual management and billing)
- https://docs.aws.amazon.com/cli/latest/userguide/ (steps 1, 3, 6: AWS CLI as a unified open-source command-line tool translating shell commands into AWS service API calls and handling request signing)
- https://docs.aws.amazon.com/sdkref/latest/guide/reference.html (steps 1, 4, 6: AWS SDKs wrapping API calls into language-native methods with automatic credential handling, retries, and signing)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-sigv4.html (steps 5, 6: AWS Signature Version 4 signing protocol over HTTPS, canonical requests, signing keys, and `Authorization` headers; SDKs and CLI sign automatically)
- https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html (step 3: verified `aws sts get-caller-identity` command returning `UserId`, `Account`, and `Arn`)
- https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-regions.html (step 5: verified `aws ec2 describe-regions` command)

## sharedresp
- https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/the-shared-responsibility-model.html (steps 1–7: security *of* the cloud vs security *in* the cloud, and how customer responsibilities shift depending on service abstraction)
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html (step 4: IaaS model on Amazon EC2 where customer manages guest OS patching, application software, and security group firewall rules while AWS manages physical host and virtualization)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.Security.html (step 5: managed database responsibility shift on Amazon RDS where AWS patches host OS and DB engine while customer manages DB accounts, VPC/security groups, and encryption settings)
- https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html (step 6: serverless responsibility shift on AWS Lambda where AWS manages underlying compute, OS, and runtime patching while customer owns function code, IAM execution roles, and data protection)

## rootuser
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html (steps 1–6: root user creation with account email, unrestricted access across account services and billing, enabling MFA, avoiding daily root use, and using administrative IAM identities instead)
- https://docs.aws.amazon.com/accounts/latest/reference/root-user-tasks.html (steps 4–6: tasks that require root user credentials—changing account settings, closing an AWS account, activating IAM access to Billing, and restoring locked-out IAM permissions—plus centralized root access in AWS Organizations)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user_manage_add-key.html (step 3: avoiding and removing long-term root user access keys)

## iam
- https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html (steps 1, 5, 6: least-privilege permissions, enforcing MFA on human identities, using IAM roles and federation with temporary credentials instead of long-term access keys)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html (steps 2, 8, 9: organizing IAM users into IAM groups, attaching policies to groups, and noting that groups cannot be nested)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html (steps 3, 6, 10: IAM roles with no permanent credentials assumed by trusted principals and receiving short-lived temporary credentials via AWS STS)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html (step 4: JSON policy structure with Effect, Action, Resource, Condition; default implicit deny; explicit Deny overriding Allow)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html (step 10: granting permissions to applications on Amazon EC2 via IAM roles and temporary credentials without embedding access keys)
- https://docs.aws.amazon.com/cli/latest/reference/iam/create-policy.html (step 7: verified `aws iam create-policy` CLI syntax)
- https://docs.aws.amazon.com/cli/latest/reference/iam/attach-group-policy.html (step 8: verified `aws iam attach-group-policy` CLI syntax)
- https://docs.aws.amazon.com/cli/latest/reference/iam/add-user-to-group.html (step 9: verified `aws iam add-user-to-group` CLI syntax)
- https://docs.aws.amazon.com/cli/latest/reference/iam/create-role.html (step 10: verified `aws iam create-role` CLI syntax)

## hosting
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html (steps 1–4, 7: mapping application requirements across AWS compute, storage, and database building blocks)
- https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html (steps 5, 7: logically isolated virtual networking in Amazon VPC with subnets, routing, and security groups)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html (step 3: Amazon S3 object storage in buckets decoupled from compute servers)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html (step 4: Amazon RDS managed relational databases)
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html (steps 6, 7: attaching IAM roles to EC2 instances via instance profiles for temporary credentials)

## computeservice
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html — AWS compute service categories (Amazon EC2, Amazon ECS, Amazon EKS, AWS Fargate, AWS Lambda) and core characteristics
- https://docs.aws.amazon.com/decision-guides/latest/compute-on-aws-how-to-choose/compute-on-aws-how-to-choose.html — Comparing VMs, containers, and serverless compute by operational responsibility, control, and workload patterns

## ec2start
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html — Amazon EC2 instance overview and launch fundamentals
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html — Amazon Machine Image (AMI) components: root volume template, launch permissions, and block device mapping
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html — EC2 instance families, naming, and hardware specialization
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-security-groups.html — Stateful security groups attached at the instance/ENI level
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html — Amazon EC2 key pairs for instance login verification
- https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html — AWS Systems Manager Session Manager shell access without inbound SSH/RDP ports or static keys
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html — EC2 user data bootstrap scripts (16 KB limit, first-boot root execution)

## ec2lifecycle
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html — EC2 instance states (pending, running, stopping, stopped, shutting-down, terminated), billing boundaries (per-second with 60s min vs per-hour for SLES), EBS persistence, and public IPv4 release behavior
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html — EC2 purchasing options: On-Demand, Savings Plans, Reserved Instances, Spot Instances (2-minute interruption notice), and Dedicated Hosts/Instances
- https://docs.aws.amazon.com/cli/latest/reference/ec2/run-instances.html — Verified aws ec2 run-instances CLI syntax
- https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html — Verified aws ec2 describe-instances CLI syntax
- https://docs.aws.amazon.com/cli/latest/reference/ec2/stop-instances.html — Verified aws ec2 stop-instances CLI syntax
- https://docs.aws.amazon.com/cli/latest/reference/ec2/terminate-instances.html — Verified aws ec2 terminate-instances CLI syntax

## containers
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html — Amazon ECS overview, tasks/services model, and EC2 vs AWS Fargate launch capacity
- https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html — Amazon EKS managed Kubernetes control plane across Availability Zones
- https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html — Amazon ECR managed Docker/OCI container image registry with IAM permissions and scanning

## serverlessintro
- <https://docs.aws.amazon.com/decision-guides/latest/serverless-on-aws-how-to-choose/what-is-serverless.html> — Verified AWS definition of serverless (no infrastructure management, automatic scaling, pay-for-value, built-in availability) and spectrum across Lambda, Fargate, S3, DynamoDB, API Gateway, and integration services.
- <https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency/perf-compute.html> — Verified compute selection guidance balancing virtual machines, containers, and serverless functions.

## fargate
- <https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html> — Verified Fargate serverless compute model for Amazon ECS tasks, task-level isolation, CPU/memory specification, and IAM execution role usage with Amazon ECR.
- <https://docs.aws.amazon.com/eks/latest/userguide/fargate.html> — Verified AWS Fargate integration with Amazon EKS pods via Fargate profiles, dedicated micro-VM isolation per pod, and automated OS patching.

## lambda
- <https://docs.aws.amazon.com/lambda/latest/dg/welcome.html> — Verified AWS Lambda event-driven compute overview, supported runtimes and container images, stateless execution, and proportional CPU/network allocation from memory configuration.
- <https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html> — Verified Amazon S3 event notifications triggering Lambda functions for object processing such as image thumbnail generation.
- <https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway.html> — Verified synchronous Lambda invocation via Amazon API Gateway for HTTP APIs.
- <https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html> — Verified IAM execution role model granting Lambda functions permissions to access CloudWatch Logs, S3, and DynamoDB.
- <https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html> — Verified Lambda function timeout and resource quota concepts without relying on unstable hard limits.

## choosecompute
- <https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency/perf-compute.html> — Verified AWS Well-Architected criteria for selecting among instances (EC2), containers (ECS/EKS, Fargate), and functions (Lambda).
- <https://docs.aws.amazon.com/decision-guides/latest/serverless-on-aws-how-to-choose/what-is-serverless.html> — Verified serverless decision criteria contrasting AWS Lambda and AWS Fargate against EC2-hosted compute.

## netintro
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html (steps 2, 3, 6: allowed VPC IPv4 CIDR sizes from /16 to /28 and recommended RFC 1918 private IPv4 ranges)
- https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html (steps 1, 6, 7: logically isolated virtual networking, IP addressing, and separating workloads in Amazon VPC)

## vpc
- https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html (steps 1, 2, 4: Regional VPC scope, single-AZ subnet boundary, and public vs private subnets)
- https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html (step 3: AWS reserves the first four IP addresses and the last IP address in every IPv4 subnet CIDR block)
- https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html (step 5: Internet Gateway role providing 1-to-1 NAT for public IPv4 instances and target for internet-routable traffic)
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html (step 6: NAT Gateway deployed in a public subnet with an Elastic IP for outbound-only internet from private subnets)

## routing
- https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html (steps 1–7: route tables, mandatory local VPC route, main vs custom route tables, subnet associations, longest-prefix match, and routes to igw-* vs nat-*)
- https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html (steps 6, 7: a route to an Internet Gateway defines a public subnet)

## vpcsecurity
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html (steps 1–3, 6, 9: Security Groups attached at the ENI/instance level, stateful behavior, allow rules only, and referencing source security group IDs)
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html (steps 1, 4, 5: Network ACLs at the subnet boundary, stateless evaluation, numbered allow/deny rules evaluated lowest-first)
- https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Security.html (steps 1, 6: comparing Security Groups and Network ACLs for layered defense)
- https://docs.aws.amazon.com/cli/latest/reference/ec2/create-vpc.html (step 7: verified `aws ec2 create-vpc` CLI syntax)
- https://docs.aws.amazon.com/cli/latest/reference/ec2/create-route.html (step 8: verified `aws ec2 create-route` CLI syntax)
- https://docs.aws.amazon.com/cli/latest/reference/ec2/authorize-security-group-ingress.html (step 9: verified `aws ec2 authorize-security-group-ingress` CLI syntax with `--source-group`)
- https://docs.aws.amazon.com/cli/latest/reference/ec2/run-instances.html (step 10: verified `aws ec2 run-instances` CLI syntax with `--subnet-id` and `--security-group-ids`)

## storagetypes
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html (steps 1–6: AWS storage paradigms across block, file, and object storage services)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html (steps 4–6: object storage model with buckets, keys, metadata, and HTTP API access)
- https://docs.aws.amazon.com/ebs/latest/userguide/ (steps 3, 5, 6: block-level raw volumes formatted by the guest OS)

## filestorage
- https://docs.aws.amazon.com/efs/latest/ug/whatis.html (steps 2, 4, 7: Amazon EFS serverless elastic NFSv4 storage, Standard Multi-AZ vs One Zone, and lifecycle tiering)
- https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html (steps 1–3: VPC mount targets per Availability Zone on TCP port 2049 and AZ-local DNS resolution)
- https://docs.aws.amazon.com/efs/latest/ug/accessing-fs.html (steps 2, 3: concurrent access from EC2, containers, and Lambda with POSIX permissions)
- https://docs.aws.amazon.com/fsx/latest/WindowsGuide/ (steps 5–7: Amazon FSx for Windows File Server with SMB, NTFS ACLs, and Active Directory)
- https://docs.aws.amazon.com/fsx/latest/LustreGuide/ (steps 5–7: Amazon FSx for Lustre for high-throughput HPC/ML and S3 integration)
- https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/ (steps 5–7: Amazon FSx for NetApp ONTAP with multiprotocol NFS/SMB/iSCSI, snapshots, and tiering)
- https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/ (steps 5–7: Amazon FSx for OpenZFS with NFSv3–v4.2, snapshots, and clones)

## blockstorage
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html (steps 1, 2, 7: EC2 Instance Store physically attached to host hardware and ephemeral data loss on stop, hibernation, or termination)
- https://docs.aws.amazon.com/ebs/latest/userguide/ (steps 1, 3, 7: Amazon EBS persistent network-attached block volumes replicated within a single AZ)
- https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html (steps 4, 7: SSD-backed gp3/gp2/io2/io1 and HDD-backed st1/sc1 volume types and boot volume rules)
- https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html (steps 5–7: incremental EBS snapshots stored in Amazon S3 and cross-AZ/cross-Region volume restoration)

## s3
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html (steps 1, 2: globally unique bucket names, Regional buckets, object keys, and 99.999999999% durability across AZs)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html (steps 3, 4: S3 Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, and Glacier Instant/Flexible/Deep Archive)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html (step 5: S3 Versioning and delete markers)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html (step 5: S3 Lifecycle transition and expiration rules)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html (steps 6, 8: S3 Block Public Access as an account/bucket guardrail overriding public policies/ACLs)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html (steps 7, 11: temporary access via presigned URLs while Block Public Access stays enabled)
- https://docs.aws.amazon.com/cli/latest/reference/s3/mb.html (step 8: verified `aws s3 mb` command)
- https://docs.aws.amazon.com/cli/latest/reference/s3/cp.html (step 9: verified `aws s3 cp` command)
- https://docs.aws.amazon.com/cli/latest/reference/s3/ls.html (step 10: verified `aws s3 ls --recursive` command)
- https://docs.aws.amazon.com/cli/latest/reference/s3/presign.html (step 11: verified `aws s3 presign` command)

## choosestorage
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html (steps 1–6: comparing AWS block, file, and object services against workload requirements)
- https://docs.aws.amazon.com/ebs/latest/userguide/ (steps 2, 5, 6: when to pick Amazon EBS vs EC2 Instance Store)
- https://docs.aws.amazon.com/efs/latest/ug/whatis.html (steps 3, 5, 6: when to pick Amazon EFS vs Amazon FSx)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html (steps 4–6: when to pick Amazon S3 for stateless application media and backups)

## dbintro
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database-services.html (steps 1–6: overview of AWS managed relational and purpose-built non-relational database services)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html (steps 2, 4–6: relational database management offload compared with self-managed installations on EC2)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html (steps 3, 5, 6: non-relational key-value/document model, flexible item schemas, and serverless management)

## rds
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html (steps 1–3: Amazon RDS supported engines including PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, Db2, automated backups, and patching)
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html (steps 2, 7: Amazon Aurora MySQL/PostgreSQL compatibility, distributed multi-AZ cluster volume, and Aurora Replicas)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html (steps 4, 5, 7: Multi-AZ DB instance synchronous standby without read traffic, automatic failover, and Multi-AZ DB clusters with two readable standbys)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html (steps 6, 7: asynchronous Read Replicas for read scaling, replication lag, and manual promotion)

## purposebuilt
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database-services.html (steps 1–7: purpose-built database portfolio across key-value, document, in-memory, graph, time-series, and wide-column workloads)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html (steps 2, 7: Amazon DynamoDB key-value/document single-digit millisecond performance)
- https://docs.aws.amazon.com/documentdb/latest/developerguide/what-is.html (steps 3, 7: Amazon DocumentDB JSON document store with MongoDB compatibility)
- https://docs.aws.amazon.com/AmazonElastiCache/latest/userguide/WhatIs.html (steps 4, 7: Amazon ElastiCache in-memory caching supporting Valkey, Redis OSS, and Memcached)
- https://docs.aws.amazon.com/neptune/latest/userguide/what-is.html (steps 5, 7: Amazon Neptune graph database supporting Gremlin, openCypher, and SPARQL)
- https://docs.aws.amazon.com/timestream/ (step 6: Amazon Timestream serverless time-series database)
- https://docs.aws.amazon.com/keyspaces/ (step 6: Amazon Keyspaces managed Apache Cassandra wide-column database)

## dynamodb
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html (step 1: serverless, multi-AZ, single-digit millisecond NoSQL overview)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html (steps 2, 3: tables, items, attributes, simple partition keys, and composite partition + sort keys)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html (step 4: on-demand pay-per-request vs provisioned RCU/WCU capacity modes)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html (step 5: eventually consistent default reads vs strongly consistent reads and 2x RCU trade-off)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html (steps 5, 6: Global Secondary Indexes vs Local Secondary Indexes and GSI eventual consistency)
- https://docs.aws.amazon.com/cli/latest/reference/dynamodb/create-table.html (step 7: verified `aws dynamodb create-table` syntax)
- https://docs.aws.amazon.com/cli/latest/reference/dynamodb/put-item.html (step 8: verified `aws dynamodb put-item` syntax)
- https://docs.aws.amazon.com/cli/latest/reference/dynamodb/query.html (step 9: verified `aws dynamodb query` syntax)
- https://docs.aws.amazon.com/cli/latest/reference/dynamodb/scan.html (step 10: verified `aws dynamodb scan` syntax)

## choosedb
- https://aws.amazon.com/getting-started/decision-guides/choosing-an-aws-database-service/ (steps 1–6: AWS decision criteria for choosing relational, NoSQL, and in-memory database services)
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database-services.html (steps 1–6: comparison across Amazon RDS, Amazon Aurora, Amazon DynamoDB, and Amazon ElastiCache)
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html (steps 2, 6: Amazon Aurora cloud-native storage and replica scaling vs standard RDS)
- https://docs.aws.amazon.com/AmazonElastiCache/latest/userguide/WhatIs.html (steps 4–6: using ElastiCache in front of durable primary databases for microsecond read caching)

## monitoring
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html (steps 1–6: operational monitoring with metrics, logs, alarms, and proactive observability)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html (steps 4, 6: centralizing log records to explain metric spikes and troubleshoot errors)

## cloudwatch
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html (steps 1, 2: built-in vended and custom metrics organized by namespace and dimensions)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html (step 3: CloudWatch Logs groups, streams, and CloudWatch Logs Insights querying)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html (step 4: customizable single-pane CloudWatch Dashboards across resources and Regions)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Using-CloudWatch-Alarms.html (steps 5, 6: OK, ALARM, and INSUFFICIENT_DATA states, state-transition actions, SNS notifications, and EC2 Auto Scaling triggers)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html (step 6: configuring Amazon SNS email notifications on CloudWatch alarm transitions)
- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html (step 7: distinguishing AWS CloudTrail API call auditing and governance from CloudWatch operational monitoring)

## optimization
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html (steps 1–6: scaling horizontally to increase aggregate workload availability, avoiding single points of failure, and comparing vertical vs horizontal scaling)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html (steps 4–6: distributing traffic across multiple Availability Zones to eliminate single-instance and single-AZ SPOFs)

## elb
- https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html (steps 1–3, 6, 7: Elastic Load Balancing overview, ALB/NLB/GWLB types at Layers 7, 4, and 3/4, and Multi-AZ traffic distribution)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html (steps 3, 4: target groups routing requests to registered targets across Availability Zones)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health.html (steps 5–7: periodic health checks, unhealthy thresholds, routing only to healthy targets, and fail-open behavior)

## autoscaling
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html (steps 1–6: Auto Scaling groups, launch templates, min/desired/max capacity, target tracking scaling policies, and health check replacement)
- https://docs.aws.amazon.com/cli/latest/reference/elbv2/create-target-group.html (step 7: verified `aws elbv2 create-target-group` CLI command syntax)
- https://docs.aws.amazon.com/cli/latest/reference/elbv2/create-load-balancer.html (step 8: verified `aws elbv2 create-load-balancer` CLI command syntax)
- https://docs.aws.amazon.com/cli/latest/reference/autoscaling/create-auto-scaling-group.html (step 9: verified `aws autoscaling create-auto-scaling-group` CLI command syntax)
- https://docs.aws.amazon.com/cli/latest/reference/autoscaling/put-scaling-policy.html (step 10: verified `aws autoscaling put-scaling-policy` CLI command syntax for TargetTrackingScaling)

## redesign
- https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html (steps 1, 2, 7: logically isolated Multi-AZ Amazon VPC design)
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets.html (steps 2–4, 7: public and private subnets across Availability Zones with Internet Gateway and NAT Gateways)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html (steps 3, 7, 8: Application Load Balancer routing traffic across Multi-AZ targets)
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html (steps 3–5, 7, 8: EC2 Auto Scaling group maintaining resilient private compute capacity)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html (steps 6–8: CloudWatch metrics, logs, and alarms closing the observability loop)

## bedrockq
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html (steps 1-2: Bedrock as a fully managed service giving access to foundation models from several providers through its runtime APIs, including Converse and InvokeModel)
- https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html (step 3: Knowledge Bases for RAG over your own data, with citations; S3 among the data sources)
- https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html (step 4: Guardrails content filters, denied topics, word filters, sensitive information filters, contextual grounding checks)
- https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html and https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html (step 4: Agents is now Agents Classic, in maintenance mode and no longer open to new customers from 2026-07-30; existing agents keep working; AWS recommends Amazon Bedrock AgentCore)
- https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html (step 4: AgentCore services such as Harness, Runtime, Memory, Gateway, Identity, Observability, Policy)
- https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html and https://docs.aws.amazon.com/bedrock/latest/userguide/data-encryption.html (step 5: model providers have no access to Bedrock's deployment accounts, logs, prompts or completions; TLS in transit; KMS keys for custom models and knowledge-base data sources)
- https://aws.amazon.com/bedrock/faqs/ (step 5 and quiz m7-03: "your content is not used to improve the base models and is not shared with any model providers")
- https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/what-is.html and https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html (steps 6-7: Amazon Q Business no longer open to new customers, existing customers keep bug fixes and security updates, AWS recommends Amazon Quick; permissions-aware answers; S3, SharePoint, Salesforce connectors)

Tried but not readable (the fetch returned only the page title): https://docs.aws.amazon.com/bedrock/latest/userguide/security-privacy.html and https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/connectors.html. They are no longer cited. Note: the data-retention page (https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html, read) says AWS may retain data for abuse detection or review for some models, so "stays private" is not the same as "never stored".

## qdeveloper
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html (steps 1-4, 6: Amazon Q Developer overview; the console experience is now the AWS assistant; IDE plugins end support on 2027-04-30 and AWS points to Kiro)
- https://docs.aws.amazon.com/assistant/latest/userguide/what-is.html (step 4: AWS assistant answers questions, troubleshoots resources, alarms and supported console errors, analyses costs, can create a Support case)
- https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/command-line.html (step 4: only says the Q CLI has become the Kiro CLI and links to the Kiro guide)
- https://kiro.dev/docs/cli/ and https://kiro.dev/docs/permissions/ (step 4: "Kiro CLI runs the Kiro agent in your terminal", chat; by default the agent asks for approval before anything beyond a small set of safe actions). These pages do NOT say that Kiro CLI translates plain English into aws/git/docker commands or offers shell autocompletion, so the lesson no longer claims it.
- https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/code-reviews.html (step 5: SAST scanning, secrets detection, IaC issues in IDE code reviews)
- https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/code-transformation.html (step 5: Java upgrades, source Java 8/11/17/21 to 17/21; you verify and accept changes). The earlier ".NET Framework porting" and "multi-file feature agents" claims could not be confirmed and were removed.

Tried but not readable (title only): https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/security-scans.html, .../q-in-IDEs.html, .../q-in-IDE-code-reviews.html. Not cited. The lesson title "Amazon Q Developer" is kept per the syllabus, but it now mostly covers Kiro and the AWS assistant (see docs/STATUS.md).

## mockexam
Pages really read (fetched and read) to verify the 40 Mock exam questions (`data/exam/course.js`, ids x1-01 to x7-02). Answers and distractors were checked against these pages; the pages of the reworded Task 3 questions (x1-01, x1-02, x1-08, x2-01, x2-02, x2-03, x2-04, x2-05, x2-08, x2-09, x3-01, x3-02, x3-04) were read again after their answer options were reworded for answer-length balancing, with no change of meaning.
- https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html (x1-01: definition of cloud-based, private cloud (on-premises) and hybrid deployment)
- https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html (x1-02: Regions can be chosen to meet legal requirements and lower latency; each Region lists its geography, e.g. Frankfurt = Germany, Ireland = Ireland)
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html (x1-03: edge locations cache content and serve the lowest-latency copy; S3 origin fetched on a cache miss)
- https://aws.amazon.com/compliance/shared-responsibility-model/ (x1-05: customers manage the EC2 guest operating system and its patches; AWS protects the infrastructure)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html (x1-04: custom requests must be signed with SigV4; SDK and CLI sign for you; invalid signatures are rejected)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-tasks.html (x1-06: restoring IAM permissions when the only administrator revokes their own needs the root user)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html (x1-07: temporary credentials from AWS STS expire, no long-term credentials to embed, basis of roles and roles for EC2)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html (x1-08: implicit deny by default, explicit allow needed, explicit deny overrides allow)
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html (x2-01: public IPv4 changes on stop/start unless an Elastic IP is associated; private IPv4 and EBS root volume kept)
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html (x2-02: Spot suits flexible, interruptible work; Savings Plans = 1- or 3-year commitment)
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html (x2-03: user data runs only at first launch by default; editing a stopped instance's user data does not run it on start)
- https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html (x2-04: Session Manager needs no open inbound ports, bastion hosts or SSH keys; access through IAM)
- https://aws.amazon.com/compare/the-difference-between-containers-and-virtual-machines/ (x2-05: VM images contain their own operating system (GB); container images are lighter (MB))
- https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html (x2-06: EKS is certified Kubernetes-conformant and works with community tooling; EKS Auto Mode patches nodes)
- https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html (x2-07: /tmp is a transient cache; environments are recycled, do not assume persistence)
- https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html (x2-08: Amazon S3 invokes Lambda asynchronously; the caller does not wait for a result)
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html (x2-09: EC2 virtual servers from AMIs that hold the OS and software)
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html (x2-06, x2-09 distractors: Fargate runs containers without managing servers; it is used with ECS, not an orchestrator)
- https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html (x3-01, x3-02: a subnet resides in one Availability Zone; public subnet = direct route to an internet gateway; private subnet needs a NAT device)
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html (x3-02 distractor: NAT gateway is outbound-only, no unsolicited inbound connections)
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html and https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html (x3-03: network ACLs allow and deny at subnet level in numbered order; security groups allow rules only)
- https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html (x3-04: implicit association with the main route table; recommendation to leave the main route table in its default state)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeleteMarker.html (x4-01: a simple DELETE in a versioning-enabled bucket does not delete the object; a delete marker becomes the current version and a plain GET returns 404)
- https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html (x4-02: snapshots are incremental, store only changed blocks, are kept in S3 buckets you cannot open, and are replicated across the Region's zones so volumes can be restored in any zone)
- https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html (x4-03: FSx for Windows File Server = Windows file servers, SMB, Windows ACLs, Active Directory) and https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html (x4-03 distractor: EFS is NFS and "using Amazon EFS with Microsoft Windows-based Amazon EC2 instances is not supported") and https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html (x4-03 distractor: FSx for Lustre is a POSIX file system for Linux-based compute, HPC and machine learning)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html (x4-04: Glacier Instant Retrieval = rarely accessed, millisecond retrieval; Flexible Retrieval and Deep Archive are archived and not available for real-time access; Standard-IA = infrequently accessed with millisecond access, about once a month)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html (x4-05: strong read-after-write consistency for PUT and DELETE; a read or LIST after a successful PUT returns the data; bucket configuration is eventually consistent; also used for S3 being an object store with a REST API)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html (x5-01: point-in-time restore creates a new DB instance without modifying the source; any time within the retention period; transaction logs uploaded every five minutes)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html (x5-01 distractor: Multi-AZ DB instance standby is synchronous; x5-05: supported engines include Oracle Database; RDS manages backups, patching and failover while on EC2 these stay with the customer)
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html (x5-05 distractor: Aurora is compatible with MySQL and PostgreSQL)
- https://docs.aws.amazon.com/neptune/latest/userguide/intro.html (x5-02: managed graph database for highly connected datasets, billions of relationships, millisecond queries, Gremlin/openCypher/SPARQL; SQL queries for highly connected data are complex and hard to tune; x5-05 distractor: Neptune is a graph database)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html (x5-02 distractor: DynamoDB does not support a JOIN operator) and https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html (x5-02 distractor: ElastiCache is an in-memory data store or cache)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html (x5-03: a Scan always scans the entire table or index and then filters; design tables so applications can use Query; page size and parallel scans only change the impact on throughput)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html (x5-04: provisioned mode = you specify reads/writes per second and are charged for provisioned, not consumed, capacity; suits steady workloads with predictable growth; on-demand = pay per request)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html (x6-01: CloudWatch Logs Insights lets you interactively search and analyze log data) with https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html, https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html and https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html (x6-01 distractors: CloudTrail records actions in the account; dashboards give a single view; a metric alarm watches one metric against a threshold)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html (x6-02: the agent collects memory metrics such as mem_used_percent in addition to the default EC2 metrics, namespace CWAgent by default) and https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html (x6-02: the AWS/EC2 metric list has no memory metric; detailed monitoring only changes the period) and https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html (agent metrics are billed as custom metrics)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-rules.html (x6-03: rule conditions host-header, path-pattern, etc., forward action) with https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html (x6-03/x6-04 distractor: NLB works at the fourth layer, selects targets by protocol, addresses and ports) and https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html (load balancer types)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html (x6-04: Gateway Load Balancer deploys, scales and manages virtual appliances such as firewalls; transparent gateway; third (network) layer; x6-03 distractor)
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-capacity-limits.html (x6-05: scaling policies cannot decrease desired capacity below the minimum) and https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html (x6-05: scale to 0 only if minimum is 0; x6-07: Auto Scaling creates and manages the alarms of a target tracking policy, do not create, edit or delete them)
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html (x6-06: EC2 status checks are the default; by default Auto Scaling ignores Elastic Load Balancing health check results until you turn them on) and https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html
- https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html (x7-01: Guardrails evaluate inputs and model responses; sensitive information filters block or mask PII; content filters detect harmful categories; contextual grounding checks detect hallucinations) and https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html (x7-01 distractor: Knowledge Bases = RAG over your data)
- https://aws.amazon.com/what-is/foundation-models/ (x7-02: foundation models are large deep learning models trained on a broad spectrum of generalized, unlabeled data; their distinguishing feature is adaptability; traditional ML models typically perform specific tasks)

Could not read or confirm: https://docs.aws.amazon.com/AmazonRDS/latest/userguide/shared-responsibility.html and the whitepapers "aws-regions-availability-zones" page returned 404 or no body, so no claim rests on them; the Spot Instances page itself (using-spot-instances) was not opened, so no question states the 2-minute interruption notice; the container-vs-VM page does not discuss start-up time, so that question is about image size only; no page was found stating that a VPC spans all AZs of a Region, so no question depends on it; no question states a model name, version, price, quota or Region availability for any generative AI service.

Content drift seen while verifying (the lessons or other places may need an update, the exam questions avoid the affected facts): the Bedrock Agents page says Agents is now "Agents Classic" and in maintenance mode; the Amazon Q Developer page says IDE plugins reach end of support on 30 April 2027 and that the AWS Management Console conversational experience is now the "AWS assistant"; the Amazon Q Business page says it is no longer open to new customers; the Session Manager "legacy page" is announced to be deprecated on 31 December 2026 (the x2-04 reference link may move).

## certpath
Certification path tab (data/certpath.js), as of 2026-12. Facts only (names, levels, role paths); descriptions are our own words; no AWS artwork. Pages actually read (WebFetch, 2026-12-03):
- https://d1.awsstatic.com/training-and-certification/docs/AWS_certification_paths.pdf (the poster "AWS Certification Paths", (c) AWS, dated July 2024; text via pypdf, certification names inside the path graphics read from the rendered page: 16 roles in 8 groups, the three "which certification should I start with" boxes)
- https://aws.amazon.com/certification/ (current catalog: Foundational Cloud Practitioner and AI Practitioner; Associate Solutions Architect, Machine Learning Engineer, Data Engineer, CloudOps Engineer, Developer; Specialty Security and Advanced Networking, which "retires December 31, 2026"; AI Business Strategist in beta; the Professional list did not load)
- https://aws.amazon.com/certification/certified-sysops-admin-associate/ (now AWS Certified CloudOps Engineer - Associate; last exam day 29 September 2025) and https://aws.amazon.com/certification/certified-cloudops-engineer-associate/ (formerly SysOps Administrator; renamed with exam SOA-C03)
- https://aws.amazon.com/certification/certified-machine-learning-specialty/ (retired, last exam day 31 March 2026; AWS suggests Machine Learning Engineer - Associate)
- https://aws.amazon.com/certification/certified-advanced-networking-specialty/ (retiring, last exam day 31 December 2026; no replacement named)
- https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/ (name unchanged; updated exam in beta from 29 September 2026)
- https://aws.amazon.com/certification/certified-cloud-practitioner/, .../certified-ai-practitioner/, .../certified-solutions-architect-associate/, .../certified-solutions-architect-professional/, .../certified-developer-associate/, .../certified-devops-engineer-professional/, .../certified-security-specialty/, .../certified-data-engineer-associate/ (names and levels unchanged and offered; only some exam languages retire at the end of 2026)
- https://aws.amazon.com/certification/certified-generative-ai-developer-professional/ (new Professional certification not on the poster; page found, beta or launch status not stated)

Could not read or confirm: the Professional list on the main catalog page failed to load, so the full set of current Professional certifications is not confirmed (only the three on the poster plus Generative AI Developer were checked individually); https://aws.amazon.com/certification/certification-prep/ was read but holds no catalog. The poster's tiny captions under some badges (optional, recommended) were read at low resolution and cross-checked with the poster's text layer. Not read: AWS announcements or blog posts about the renames.

## solutions-outline
Read (WebFetch or, for the PDF, the local copy of the fetched file) on 2026-12-03:
- https://aws.amazon.com/certification/certified-solutions-architect-associate/ (SAA-C03 overview; the page itself does not list domains, it links to the exam guide)
- https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf (text extracted locally: Domain 1 Design Secure Architectures 30%, Domain 2 Design Resilient Architectures 26%, Domain 3 Design High-Performing Architectures 24%, Domain 4 Design Cost-Optimized Architectures 20%; task statements 3.1-3.5 and 4.1-4.4, where 3.5 is "Determine high-performing data ingestion and transformation solutions" (Athena, Lake Formation, QuickSight, DataSync, Storage Gateway) and 4.1-4.4 are cost-optimized storage, compute, database and network)
- https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html (the six pillars: Operational excellence, Security, Reliability, Performance efficiency, Cost optimization, Sustainability; milestones, HRI/MRI terms)
- https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html (page "last updated November 16, 2026"; its "Lens availability" section says the "Cloud Workloads custom lens contains the updated Well-Architected Framework pillars" while the definitions page still lists the six pillars above, so sdwaf teaches those six)

## sdrequirements
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/availability.html (step 4 and 6: availability as a percentage over time; table with 99.9% = 8 hours 45 minutes per year for internal tools such as knowledge management and project tracking; "designing applications for higher levels of availability typically results in increased cost". The page is marked "for historical reference only", so the table is used as an example, not as a current guarantee)
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html (step 4, quiz s1-01: RTO = maximum acceptable delay between interruption and restoration of service; RPO = maximum acceptable time after the last data recovery point; objectives stricter than the business needs cost more)
- https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html (step 4 and 6: DR strategy based on business requirements and cost; RTO/RPO definitions)
- https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html (step 6: multi-site active/active is the most complex and costly DR approach; warm standby is more economical)
The earlier claim that Multi-Region "roughly doubles" cost, and any pairing of 99.9% with Multi-AZ or 99.99% with Multi-Region as AWS fact, was removed: no page read says this, so the lesson now says "for example". Not read: disaster-recovery-objectives.html returned only its title.

## sdwaf
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html (steps 2-3, 5: pillar names and one-sentence descriptions; trade-offs between pillars; "Security and operational excellence are generally not traded-off")
- https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html (step 1: purpose of the Framework; lens availability note, see solutions-outline)
- https://docs.aws.amazon.com/wellarchitected/latest/framework/design-principles.html (step 4: the six general design principles: stop guessing your capacity needs; test systems at production scale; automate with architectural experimentation in mind; consider evolutionary architectures; drive architectures using data; improve through game days)
- https://docs.aws.amazon.com/wellarchitected/latest/userguide/well-architected.html and https://docs.aws.amazon.com/wellarchitected/latest/userguide/milestones.html (step 6: the Well-Architected Tool reviews workloads using workloads, lenses and milestones, identifies HRIs and MRIs and an improvement plan; a milestone records the state of a workload at a point in time, saved after the first complete review and after improvements). "At no charge" comes from https://docs.aws.amazon.com/whitepapers/latest/microservices-on-aws/microservices-on-aws.html. The Serverless Applications Lens is named in https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/scenarios.html
- https://docs.aws.amazon.com/wellarchitected/latest/framework/shared-responsibility.html, https://docs.aws.amazon.com/wellarchitected/latest/framework/sus-shared-responsibility.html and https://docs.aws.amazon.com/wellarchitected/latest/framework/sustainability.html (step 7 and 5: of-the-cloud vs in-the-cloud for security and for sustainability; sustainability = provision only what a workload needs)
Not read successfully: https://docs.aws.amazon.com/wellarchitected/latest/framework/the-pillars-of-the-framework.html (404, removed), https://docs.aws.amazon.com/wellarchitected/latest/userguide/intro.html (title only, removed). The earlier statements about strict inspection layers adding latency and about "Infrastructure as Code" being a design principle were removed (not on the pages read).

## sdpatterns
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/architecture.html (step 2: "a simple, three-tier web architecture": web tier, application tier handling business logic, data tier; EC2 and Aurora in the example)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html (step 2: an Application Load Balancer distributes traffic across targets in multiple Availability Zones and routes only to healthy targets)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html (step 2: a Multi-AZ DB instance deployment has a standby that provides failover support)
- https://docs.aws.amazon.com/wellarchitected/latest/framework/shared-responsibility.html (steps 2 and 6: with EC2 you manage the guest OS, patches and application software)
- https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/web-application.html and https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/restful-microservices.html (step 3: CloudFront + S3 static assets, API Gateway, Lambda CRUD, DynamoDB; Cognito for users)
- https://docs.aws.amazon.com/whitepapers/latest/microservices-on-aws/microservices-on-aws.html and https://docs.aws.amazon.com/whitepapers/latest/microservices-on-aws/distributed-data-management.html (steps 3-5: serverless principles; API-driven, event-driven and data-streaming microservices; each component keeps its own data, eventual consistency, events may be delivered more than once because of retries; monoliths can be the better fit)
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html (step 4 and quiz s1-05: SQS decouples components and buffers load spikes, standard queues deliver at least once; EventBridge connects loosely coupled components with events)
- https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html and https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html (step 3: functions have a configurable maximum run time and cold starts add latency; the exact limit is not stated in the lesson because it changes, check current quotas)
Removed because not supported by a readable page: the 15-minute Lambda limit (the timeout page now says up to 30 minutes), "AWS X-Ray", Amazon ECR, and the old links https://docs.aws.amazon.com/whitepapers/latest/web-application-hosting-best-practices/welcome.html (now serves the Elastic Beanstalk guide) and https://docs.aws.amazon.com/whitepapers/latest/serverless-multi-tier-architectures-api-gateway-lambda/welcome.html (serves the Serverless Applications Lens introduction only).

## s1 (quiz refs)
s1-01 rel_planning_for_recovery_objective_defined_recovery.html; s1-02 availability.html; s1-03 userguide/milestones.html; s1-04 framework/definitions.html; s1-05 SQS welcome.html. All were read as listed above.

## secaccess
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html (step 2, 3, 7: identity-based vs resource-based policies; a cross-account resource-based policy needs an identity-based policy on the other side, while a same-account principal needs no additional identity-based policy; role trust policy is a resource-based policy; permissions boundaries and SCPs set maximums and grant nothing; explicit deny overrides allow; least privilege, Access Analyzer policy validation and generation from CloudTrail, last accessed information)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html (steps 3-6: human users should use federation and temporary credentials, workloads should use roles, AWS delivers role credentials to compute such as EC2 and Lambda, require MFA with phishing-resistant options, AWS managed policies may not be least privilege, SCPs as multi-account guardrails, permissions boundaries to delegate)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user.html and https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html (step 5, quiz s2-01: trust policy in the trusting account, the trusted account must grant sts:AssumeRole on the role ARN, temporary credentials, one set of permissions at a time while using the role, MFA condition and external ID)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html (step 7: effective permissions are the intersection of identity policy, boundary, SCP; boundary alone grants nothing)
- https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html (step 6: IAM Identity Center connects an identity provider or its own directory, AWS access portal, permission sets only for organization instances)
- https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html (step 2, fix pass: cross-account needs both a resource-based policy naming the trusted principal and an identity-based policy; the page says you can specify the entire account or its users, roles and sessions; the same-account claim names a specific user or role, it is not taken from this page)
Not read: the IAM Identity Center MFA page (the MFA statement comes from best-practices.html).

## secnetapp
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html (steps 1, 2, 7, quiz s2-02: security group attached to resources such as an instance, stateful, best practice of adding network ACLs as an extra layer; DNS, DHCP and instance metadata traffic is not filtered)
- https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html (steps 2, 7, quiz s2-02: subnet level, stateless, rules allow or deny, lowest number first; DNS and metadata not filtered)
- https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html (step 4: interface endpoint powered by PrivateLink with endpoint network interfaces and DNS, gateway endpoint for S3 and DynamoDB does not use PrivateLink, traffic stays on the AWS network, endpoint policy with a default that allows all)
- https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html (step 5: AWS WAF for HTTP(S) requests, protected resource types such as CloudFront, API Gateway REST API and Application Load Balancer, criteria such as IP address and query string, HTTP 403 or custom response; the topics list includes "Testing and tuning your AWS WAF protections")
- https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html (step 6, 7: Shield protects layers 3, 4 and 7; Standard automatic at no extra charge; Advanced by subscription)
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html (step 6: edge locations, origins)
- https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html (step 3: no inbound ports, bastion hosts or SSH keys; IAM access control; session history logged to S3 and CloudWatch Logs, Session Manager API calls recorded in CloudTrail (the page lists CloudTrail, S3, CloudWatch Logs and EventBridge/SNS under logging); PrivateLink for nodes without public IP addresses; the page says the legacy Session Manager page will be deprecated on 2026-12-31 and capabilities move to the Systems Manager unified console)
Not read: the gateway endpoint page (the mechanism of route tables is therefore not stated), the Security group vs network ACL comparison table, the CloudFront page about WAF integration (the WAF page lists CloudFront as a protected resource type).

## secdata
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/kms/latest/developerguide/overview.html (step 2: KMS creates and controls keys, keys protected by validated HSMs and never leave KMS unencrypted, key policies)
- https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html (steps 2, 3, quiz s2-03: AWS owned, AWS managed (aws/<service>, rotated every year, no monthly fee) and customer managed keys (you control policy, rotation, deletion; monthly fee); CloudTrail audit; data keys)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html (step 4: SSE-S3 applied to all new object uploads since 2023-01-05 at no extra cost, existing objects are not encrypted automatically, SSE-KMS configurable)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html (step 4: four settings, override policies and ACLs, existing policies are not altered, recommendation to turn on all four unless public content is needed)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html (step 5: WORM, retention periods and legal holds, requires Versioning, governance vs compliance mode)
- https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html (step 4: discovers sensitive data in S3 and flags publicly accessible buckets)
- https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html (step 6: ACM creates, stores and renews public and private SSL/TLS certificates, regional resources, CloudFront needs US East (N. Virginia), no additional charge for certificates managed in ACM)
- https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html and https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html (step 7, quiz s2-04: runtime retrieval instead of hard-coded credentials, automatic rotation, KMS encryption, billed per secret and per API call; Parameter Store types and AWS recommendation of Secrets Manager for credentials)
Not read: Backup and AWS Backup pages (backups are covered in a later lesson, resdr), the KMS envelope encryption page (only the key hierarchy text on concepts.html was used), the Macie findings pages in detail.

## secgovern
Pages read (WebFetch, HTTP 200 with the relevant text) on 2026-12-03:
- https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html (step 2: accounts, OUs, policies, consolidated billing, tag policies, an organization-wide CloudTrail log that member accounts cannot turn off or modify)
- https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html (step 3, quiz s2-05: SCPs set maximum permissions, grant nothing, apply to member account root users, not to the management account or service-linked roles, FullAWSAccess note, test before attaching to the root)
- https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html (step 4: Event history 90 days, trails to S3 with optional CloudWatch Logs and EventBridge)
- https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html (step 5: configuration history, rules, noncompliant flag and notification, conformance packs, aggregators)
- https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html (step 6: data sources CloudTrail management events, VPC flow logs, DNS logs, threat intelligence, findings)
- https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html (step 6: the page is titled "AWS Security Hub CSPM" and describes aggregating findings from GuardDuty, Macie and others, security standards, EventBridge automation, dependence on AWS Config for most control findings)
- https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html (step 7: landing zone, controls, Account Factory, built on Organizations, Service Catalog and IAM Identity Center)
- https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html (step 7: on-demand AWS compliance reports, free of charge)
- https://docs.aws.amazon.com/audit-manager/latest/userguide/what-is.html (step 7: banner says AWS Audit Manager is no longer open to new customers; existing customers can continue)
- https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html (step 2: tags as key and optional value, consistent tagging strategy for cost, operations and access; publication date March 2023)
Re-read on 2026-12-03 (fix pass): the same Security Hub page is titled "Introduction to AWS Security Hub CSPM" and says nothing about a newer unified Security Hub, so all labels and body text use "Security Hub CSPM".
Not read: the AWS Audit Manager availability change page, the Control Tower controls pages (only the overview was used), the Security Hub page for the newer unified "AWS Security Hub" product (only the CSPM guide page was read, so the lesson uses the name Security Hub CSPM).

## resdecouple
Pages read on 2026-12-03 (fetched with WebFetch during the research pass for the resilience lessons; the page text came back, no redirect notice):
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_prevent_interaction_failure_loosely_coupled_system.html (steps 1, 2, 8: loose coupling isolates behavior and increases resiliency; tight coupling means changes ripple; asynchronous interactions through SQS, Kinesis or Step Functions; anti-patterns include direct tier-to-tier calls and shared data; stale requests in hard real-time systems. The page carries a "historical reference" banner, so the lesson cites best practice REL04-BP02 in the text)
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html and https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html (steps 3, 5, 7: hosted queue for decoupling, messages stored redundantly across AZs, buffered requests processed independently and spikes absorbed, standard queue at-least-once with best-effort ordering)
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html (step 4: message hidden then visible again if not deleted; no guarantee against a second delivery inside the timeout; numbers deliberately not taught)
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html (step 4: maxReceiveCount, DLQ in the same account and Region, do not use a DLQ with a FIFO queue if exact order matters)
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-fifo-queues.html (step 7: strict order, exactly-once processing, limited transactions per second; no numbers taught)
- https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html (step 5, re-read 2026-12-03 in the fix pass: SNS retries failed deliveries according to a delivery policy and discards the message when the policy is exhausted unless a dead-letter queue is attached to the subscription; retry counts deliberately not taught)
- https://docs.aws.amazon.com/sns/latest/dg/welcome.html and https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html (step 5: publish/subscribe topic, fan-out to SQS, Lambda, HTTP(S), Firehose; email, SMS, mobile push; SNS push versus SQS polling)
- https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rules.html (step 6: event-driven definition, event bus, rules and targets, one rule to several targets, Pipes, Scheduler recommended over scheduled rules which are called legacy; the what-is page, re-read in the fix pass, says EventBridge offers two event buses: the Custom Event Bus routes events to subscribers, retains events and supports ordered delivery, and Custom Event Bus - Classic uses rules and targets; "For new applications, start with the Custom Event Bus". The lesson says it teaches the classic model. The page did not mention a filter per subscriber, so that is not taught)
- https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html (step 8: serverless workflow orchestration; limits and Standard/Express details not taught)
Not read: any EventBridge target list (so the diagram says only "target A/B"), the SNS-to-SQS durability numbers, the Step Functions pricing and quota pages. Reliability-pillar pages carry a "historical reference" banner.

## reshighavail
Pages read on 2026-12-03 (same research pass, page text returned):
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/availability.html (step 2: definition of availability, hard dependencies multiply (three at 99.99% give 99.97%), redundant independent parts (two at 99.9% give 99.9999%), 99.99% is about 52 minutes a year, higher availability costs more)
- https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html and https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_fault_isolation_multiaz_region_system.html (steps 1, 6, 7: an AZ is one or more discrete data centers with independent power, networking and connectivity; run production in at least two AZs; multi-Region only when needed because of cost and complexity; services that are Multi-AZ by default versus those that need Multi-AZ switched on; self-managed storage replication is the owner's job)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html (steps 3, 4: ALB needs at least two AZs, routes only to healthy targets)
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html and https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html (steps 3, 4: replaces unhealthy instances, health sources including EC2 and Elastic Load Balancing, spreads over AZs and launches in another AZ if one is unavailable)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html, https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html (step 5: synchronous standby with automatic failover, standby cannot serve reads, Multi-AZ DB cluster has two readable standbys, possible write latency)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html (step 5: S3 Standard across at least three AZs, designed for 99.999999999% durability, One Zone-IA is a single AZ, durability is not availability)
- https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html and https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html (step 6: health checks, failover routing is active-passive, other policies with health checks are active-active, short TTL advice from the REL10-BP01 page)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html (step 6: global table replicas can serve reads and writes)
Not read or not found: no AWS page I read defines "high availability" versus "fault tolerance" in one sentence, so step 7 teaches those two terms as the course's own shorthand and says so in the text; the whitepaper "Availability and Beyond" opened with its introduction only. The Auto Scaling health checks page (re-read in the fix pass) says instances get the built-in EC2 status checks plus any optional health checks enabled for the group, with Elastic Load Balancing as one health source; step 4 therefore says load balancer health counts when ELB health checks are turned on. DynamoDB global table default consistency was not read, so it is not taught.

## resdr
Pages read on 2026-12-03 (the same WebFetch research pass as the other resilience lessons, page text returned; no extra pages were fetched while writing the lesson):
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html and https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html (step 2, 8: definitions of RTO and RPO, unrealistic goals such as zero time or zero data loss, objectives tighter than the business needs cost more, do not pay more for recovery than the failure costs unless a regulation requires it, a multi-AZ design may already meet much of the risk. The reliability page carries a "historical reference" banner)
- https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html (steps 1, 3-8: the four strategies and their order from low cost and complexity to multi-site active/active, definitions of pilot light, warm standby and multi-site active/active, "no such thing as failover" in active/active, non-zero recovery point for corrupted data, replication does not replace point-in-time backups, S3 versioning, data plane operations for failover, caution with automatic failover, regular testing, AWS Elastic Disaster Recovery section, the exam-guide name "active-active failover" versus the whitepaper name)
- https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html (step 3: centralized and automated backups, backup plans, vaults, cross-Region and cross-account copies through AWS Organizations, Vault Lock write-once-read-many)
- https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html (step 5: continuous block-level replication to a low-cost staging area, recovery instances launched on demand from the latest state or a point in time, failback)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html and https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html (steps 4, 7: global table replicas serve reads and writes; Aurora Global Database as a cross-Region option; a cross-Region RDS read replica needs promotion, stated on the DR options page)
- https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf (task 2.2: the strategy list that names "active-active failover")
Not read or not taught: no numeric RTO or RPO ranges (none on the pages read); the whitepaper sentence that AWS Backup does not currently schedule restores was not taught because it was not re-checked; the "disaster-recovery-dr-objectives" whitepaper page returned only its title and was discarded; the relation of AWS Elastic Disaster Recovery to CloudEndure Disaster Recovery was not read and is not stated.

## resserverless
Pages read on 2026-12-03 (same research pass, page text returned; no extra pages were fetched while writing the lesson):
- https://docs.aws.amazon.com/lambda/latest/dg/welcome.html (step 1: run code without provisioning or managing servers, AWS handles capacity, scaling and patching, pay by use. The page now names "Event Functions"; the lesson says "Lambda function")
- https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html and https://docs.aws.amazon.com/lambda/latest/dg/security-resilience.html (step 2, 7: one execution environment per concurrent request, concurrency is requests per second times duration, account concurrency limit, throttling when concurrency runs out, reserved and provisioned concurrency, functions run in multiple AZs, subnets in more than one AZ for VPC-attached functions)
- https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html (step 7: what a cold start is, environments are temporary so keep no state)
- https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html (step 6, 7: Lambda has a maximum run time per invocation; the page now says 30 minutes, which used to be 15, so no number is taught)
- https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html (step 4: event source mapping polls the queue and invokes with batches, at-least-once so be idempotent, partial batch responses)
- https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html (step 1: REST, HTTP and WebSocket APIs, the "front door", forms the app-facing part of the serverless setup with Lambda)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html (steps 1, 2: serverless NoSQL, replicated across three AZs by default)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html (step 3: notifications to Lambda, SQS, SNS or EventBridge, delivered at least once, writing back to the triggering bucket can loop)
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html and https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html (step 4: dead-letter queue, a message reappears after the visibility timeout if not deleted)
- https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html (step 5: serverless workflow orchestration, state machines, Retry, Catch, Choice, Parallel, Map, Standard versus Express)
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html (step 6: serverless compute for containers on ECS and EKS)
Not read or not taught: Lambda timeout, concurrency, scale-rate and cold-start numbers; Lambda async retry counts; the REST versus HTTP API differences; Step Functions limits. The Lambda versus Fargate rule of thumb is the course's own framing, not an AWS statement, and says so in the text. "Our own view" about lock-in in step 7 is also course framing.

## s3
Module knowledge check for Designing Resilient Architectures (resdecouple, reshighavail, resdr, resserverless). Each question's `ref` is a page read in the research pass (listed above under the lesson sections):
- s3-01: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html (maxReceiveCount, dead-letter queue; visibility timeout page read for the distractor)
- s3-02: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html (the standby cannot serve read traffic; read replica or Multi-AZ DB cluster for reads)
- s3-03: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html (RTO and RPO definitions; the reliability-pillar page for the same definitions has a "historical reference" banner)
- s3-04: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html (warm standby versus pilot light versus active/active)
- s3-05: https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html (at-least-once delivery, execution loop warning)
Not read: no extra pages. The question wording avoids every volatile number.

## perfcompute
Pages read on 2026-12-03 (fetched with WebFetch; page text returned, summarised by the tool, so wording is paraphrased; no redirect notices):
- https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-types.html (steps 2, 3: instance type = compute, memory and storage profile grouped into families; the listed categories; burstable T instances with CPU credits versus fixed performance instances; generation names move fast so none are taught)
- https://aws.amazon.com/ec2/graviton/ (step 3: Graviton = processors designed by AWS for price performance, with AWS's claim of savings against comparable instances; the page did not explain the "g" in names, which is visible in the instance list on the page above; the lesson says only that Graviton names carry a g and tells learners to test their own workload; no software-compatibility claim is made because no page read states one)
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html and https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html (step 4: ECS as managed container orchestration, Fargate runs containers without choosing server types or managing clusters, EKS as managed Kubernetes; the Lambda / Fargate / EKS / EC2 decision rule is the course's own framing, not an AWS quote)
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html and https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html (step 5: target tracking recommended, thermostat comparison, 50% average CPU example, metrics that should fall as capacity rises (average CPU, ALB request count per target), ELB RequestCount and Latency listed as not working, gradual scale in, instance warmup, 5-minute default metrics and optional detailed monitoring)
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html and https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html (step 6: scheduled actions for predictable changes, cron recurrence, combinable with policies; predictive scaling forecasts from daily or weekly patterns, suits cyclical traffic and slow-to-initialize apps; dynamic scaling is reactive)
- https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html (step 7: concurrency = average requests per second times average duration, reserved concurrency guarantees and caps at no extra charge, provisioned concurrency pre-initializes environments and is charged; this page calls functions "Event Functions", which the lesson does not copy and calls them Lambda functions; quota numbers are not taught)
- https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html (step 8: rightsizing recommendations from configuration and utilization metrics, supported resources include EC2 instances, Auto Scaling groups, EBS volumes, Lambda functions and ECS services on Fargate, opt-in required, 14 days of CloudWatch metrics by default, default analysis at no additional cost)
Not read: the EC2 instance-family detail pages (so storage optimized is described only as "needs fast disk"), placement group, Savings Plans and Spot pages (not taught here), any page that states Graviton software compatibility, the EKS Auto Mode and ECS Managed Instances pages (not taught).
- Added in the fix pass (opened with WebFetch on 2026-12-03): https://docs.aws.amazon.com/autoscaling/ec2/userguide/simple-scaling-policies.html and https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html (step 5: a simple scaling policy makes a single scaling adjustment, must wait for a cooldown and any in-progress activity before responding to further alarms, and AWS recommends target tracking or step scaling instead). Step 8 no longer repeats the Compute Optimizer detail (opt-in, 14-day default, resource list); that lives in the costoptimize lesson, and step 8 keeps the headroom trade-off, which is the author's reasoning, not a quoted claim.

## perfdata
Pages read on 2026-12-03 (fetched with WebFetch; summarised by the tool, so wording is paraphrased). Two pages gave less than needed and are noted below:
- https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html (step 2: SSD volumes for transactional IOPS-driven work, HDD st1 and sc1 for streaming throughput and not boot volumes, io volumes for sustained IOPS; limits not taught)
- https://docs.aws.amazon.com/efs/latest/ug/performance.html and https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html (step 2: EFS General Purpose recommended, Elastic throughput recommended for spiky or unpredictable load; FSx for Windows File Server is a managed Windows file system over SMB; the purposes of other FSx variants were not read and are not taught)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html (step 2: request rates scale per partitioned prefix, parallelism, CloudFront or ElastiCache in front of S3 for hot data; rate numbers not taught)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html (step 3: read-only copy, asynchronous replication, read scaling and reports, promotion, possible staleness, Multi-AZ standby is synchronous and cannot serve reads, RDS does not autoscale read replicas)
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html and https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html (step 4: up to 15 Aurora Replicas on the same cluster volume, three-AZ cluster volume, failover to a replica; the number of copies is not taught)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html and https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html (step 4: on-demand is the default and recommended mode, provisioned for steady predictable growth; design for uniform activity across partition keys; per-partition limit numbers are on the page but not taught)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html, https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html and https://docs.aws.amazon.com/memorydb/latest/devguide/what-is-memorydb.html (step 5: DAX is API-compatible with DynamoDB and cuts eventually consistent reads from milliseconds to microseconds but is not ideal for strongly consistent reads, write-heavy apps or low hit rates; ElastiCache supports Valkey, Memcached and Redis OSS, serverless or node-based; MemoryDB is a durable in-memory database)
- https://docs.aws.amazon.com/streams/latest/dev/introduction.html and https://docs.aws.amazon.com/streams/latest/dev/how-do-i-size-a-stream.html (step 6: real-time collection, records available to consumers within a second, several consumers, on-demand versus provisioned; the default retention period was not on the page and is not taught)
- https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html (step 6: Amazon Data Firehose is managed delivery to S3, Redshift, OpenSearch Service and others, optional transformation, buffering by size and interval; the page does not say the old name, so "formerly Kinesis Data Firehose" is worded only as "you may still see the older name")
- https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html, https://docs.aws.amazon.com/athena/latest/ug/what-is.html and https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html (step 7: Glue serverless data integration, crawlers and Data Catalog, ETL; Athena serverless SQL on S3; Lake Formation column, row and cell permissions across Athena, Redshift Spectrum, EMR and Glue, augmenting IAM). The Athena performance-tuning page returned only its table of contents (columnar formats, partitioning), so no benefit numbers or pricing claims are made. The exam guide and Lake Formation page mention QuickSight or "AWS Quick"; the lesson does not name it
- https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html and https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html (step 8: DataSync moves file or object data to, from and between AWS storage with encryption and integrity validation; S3 File Gateway gives a file interface to S3 over NFS and SMB with local caching). The old Storage Gateway user guide URL returned only a landing page, which lists the gateway types, so only the S3 File Gateway guide is relied on
- https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html (step 8: AWS DMS migrates databases and can replicate ongoing changes, including between different engines)
- https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf (scope: task 3.5 names Kinesis, Glue, Athena, Lake Formation, DataSync and Storage Gateway; text was recovered from the PDF only partly)
Not read: Kinesis pricing and retention, Aurora Serverless, Global Database, S3 storage-class and lifecycle details (left to the cost lesson), the DynamoDB partition sharding sub-pages.
- Added in the fix pass (opened with WebFetch on 2026-12-03): https://docs.aws.amazon.com/quicksight/latest/user/welcome.html and https://docs.aws.amazon.com/quicksight/latest/user/create-a-data-set-athena.html (step 7: AWS Quick Sight, formerly Amazon QuickSight, is interactive data visualization and BI that builds dashboards from connected data sources, and Athena is a supported dataset source; the welcome page says QuickSight continues as AWS Quick Sight inside AWS Quick, so the lesson writes "Amazon QuickSight (now AWS Quick Sight)"), https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html (step 6: Amazon MSK is a fully managed service for applications that use Apache Kafka for streaming data and runs open-source Kafka, so existing applications and tools work without code changes), https://docs.aws.amazon.com/datasync/latest/userguide/choose-service-endpoint.html (step 8: a DataSync agent can use a VPC service endpoint, provided by AWS PrivateLink, so data goes through the VPC instead of the public internet). DMS was already taught in step 8 (page above); the fix pass adds it to the step 8 goal and caption and the step 9 summary, with no new block because the drawing is full. Read replica versus Multi-AZ detail in steps 3 and 4 now points to the Amazon RDS and High Availability lessons instead of restating them.

## perfedge
Pages read on 2026-12-03 (research pass, page text returned):
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html (steps 2, 9: static and dynamic content, edge locations, lowest-latency routing, cache hit and miss, origins, free transfer from AWS origins to CloudFront, charges for transfer out and requests, copies kept for a configurable time)
- https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html (step 3: static anycast IPs from the AWS edge network, two IPv4 addresses for a standard accelerator, nearest-Region routing, endpoint types, reacts to health changes, deleting an accelerator releases its IPs; "it is not a cache" is the author's inference from the description, the page does not compare it with CloudFront)
- https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html (step 4: the nine policies including AZ affinity, one-line description of latency, geolocation, geoproximity, weighted and failover; per-policy detail pages not opened)
- https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html and https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html (step 5: Direct Connect over fiber to a Direct Connect location, virtual interface types, bypasses ISPs in your network path, port-hour and outbound transfer billing; Site-to-Site VPN IPsec, two tunnels per connection, per connection-hour billing)
- https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html (step 6: transit hub, attachment types, route tables with association and propagation, hourly per-attachment and per-traffic charges)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html (step 7: bucket-level, via CloudFront edge locations, DNS-compliant name without periods, accelerate endpoint, time to take effect, Region support, extra charges, Speed Comparison tool)
- https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html and https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html (step 8: gateway endpoints for S3 and DynamoDB, route-table entry with prefix list, no additional charge, not to another Region; interface endpoints use PrivateLink and an ENI)
Not read or not taught: lead time to provision Direct Connect, whether Direct Connect or VPN encrypt by default (the step tells learners to check), interface endpoint pricing, regional edge caches, bandwidth figures, TTL and MTU numbers.

## costoptimize
Pages read on 2026-12-03 (research pass; the Lambda page was opened again while writing):
- https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html (steps 1-6: the four task statements 4.1 storage, 4.2 compute, 4.3 database, 4.4 network and the cost items the guide lists, including AZ and Region transfer)
- https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html (steps 1, 6: definition of a cost-optimized workload, best ratio between cost and value, data transfer costs easy to miss)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html, https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html and https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html (step 2: storage classes, retrieval fees and minimum storage time, Glacier classes stay in S3, Intelligent-Tiering without retrieval fees, lifecycle transition and expiration actions, per-request transition charges)
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-volume-types.html and https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html (step 2: HDD volumes cannot be boot volumes, sc1 lowest storage cost; EFS lifecycle to IA and Archive; gp2 versus gp3 pricing and EFS One Zone not taught)
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html, https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html and https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-instance-termination-notices.html (step 3: purchasing options, four Savings Plans types, Compute Savings Plans coverage including Fargate and Lambda, plan terms cannot be changed, Reserved Instances are a billing discount and cannot be cancelled, AWS recommends Savings Plans, two-minute Spot notice; discount percentages not taught)
- https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html, https://aws.amazon.com/ec2/graviton/, https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html and https://docs.aws.amazon.com/lambda/latest/dg/welcome.html (step 4: right-sizing recommendations, opt-in, 14-day default, no extra cost for default recommendations; Graviton described as designed for price performance; Auto Scaling cost benefit; Lambda pay-per-use with no upfront commitment and request plus GB-second pricing)
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html (step 5: DynamoDB on-demand and provisioned, Aurora Serverless v2 ACUs and pause at 0 ACU, reserved DB instances cover instance hours only; DynamoDB Standard-IA table class not taught)
- https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html, https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html and https://docs.aws.amazon.com/vpc/latest/privatelink/vpce-gateway.html (step 6: NAT gateway hourly and per-GB charges, same-AZ tips, gateway endpoint no additional charge)
- https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ce-what-is.html, https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html and https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html (step 7: Cost Explorer history, forecast, recommendations, refresh interval; Pricing Calculator; Cost Anomaly Detection)
- https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html and https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html (step 8: AWS-generated and user-defined cost allocation tags, activation, delay; Budgets types, alerts, update frequency, budget actions)
Not read or not taught: Savings Plans and Graviton discount figures, interface endpoint pricing, cross-AZ and inbound transfer rules, Glacier retrieval option names, EFS One Zone, DynamoDB Standard-IA, backfilling cost allocation tags, any prices. The sentence that a busy steady load "may be cheaper on committed EC2" and "check that your software supports Graviton" are the author's cautious advice, not quoted from a page.
- Fix pass note (page already listed above, https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ce-what-is.html, and re-opened as https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html on 2026-12-03): "Cost Explorer by default can display up to 13 months of historical data (if you have that much)", so step 7 says "by default, up to 13 months".

## sdcapstone
Pages opened by the implementer (WebFetch, text returned) on 2026-12-03:
- https://docs.aws.amazon.com/vpc/latest/userguide/create-vpc.html (step 4: "VPC and more" option, number of AZs with the recommendation of at least two for production, public and private subnet counts, NAT gateway per AZ in production with a cost note, S3 Gateway endpoint option, Preview pane)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html (step 5: scheme Internet-facing or Internal, subnets from at least two AZs, default HTTP listener on port 80, default action to a target group, security group prerequisites for targets)
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/attach-load-balancer-asg.html (step 5: attach an existing target group when creating an Auto Scaling group, instances register automatically, optional Elastic Load Balancing health checks so unhealthy instances are replaced)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html (step 6: Multi-AZ choice at creation, synchronous standby in another AZ, standby cannot serve reads, possible extra write latency)
- https://docs.aws.amazon.com/cli/latest/reference/rds/create-db-instance.html (step 6: flag names --multi-az, --storage-encrypted, --no-publicly-accessible, --db-subnet-group-name; not used as a `cmd` because a complete command needs master credentials)
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html (step 7 and quiz s4-03: origin access control, bucket policy for the cloudfront.amazonaws.com service principal with a distribution condition, Origin access > Create control setting, Sign requests)
- https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html and https://docs.aws.amazon.com/cli/latest/reference/cloudwatch/put-metric-alarm.html (step 8: metric alarm, SNS action, new alarm starts in INSUFFICIENT_DATA, actions run only on state change except Auto Scaling actions; the CLI example with InstanceId and an SNS ARN)
Facts taken from the verified fact sheet of the same research pass (pages read by the fact-sheet author, not re-opened by the implementer): https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html (step 2: a review is "a constructive conversation about architectural decisions, and is not an audit mechanism", review at milestones, architecture decision records), https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html (step 9: best ratio between cost and business value), https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html and https://docs.aws.amazon.com/vpc/latest/privatelink/vpce-gateway.html (step 9: NAT gateway charged per hour and per GB processed; gateway endpoints for S3 have no additional charge), https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html (step 7: edge locations, static and dynamic content, free transfer from AWS origins), https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html (step 10: guided self-review, decisions, improvement plan), https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html (step 5: target tracking is recommended).
The walk "requirements, pillars, architecture, review" is this course's own teaching method; no AWS page publishes it, and the lesson says so. Not read: the AWS Well-Architected optimization (AI-powered) service now described beside the Tool, so it is not taught; the VPC "VPC and more" wizard labels beyond the page above; the security group "recommended rules" page (the lesson only says to check that the load balancer can reach the instances on the listener and health check ports); any EC2 launch template page for this lesson (Auto Scaling is taught in Essentials). The CLI lines are examples with placeholder IDs; only the vpc, elbv2, cloudfront and cloudwatch lines are shown as `cmd` and each follows its reference page. Khmer wording needs native-speaker review.
- Fix pass (opened with WebFetch on 2026-12-03): https://docs.aws.amazon.com/cli/latest/reference/cloudfront/create-origin-access-control.html (step 7 cmd: the --origin-access-control-config shorthand is Name,Description,SigningProtocol,SigningBehavior,OriginAccessControlOriginType; sigv4 and always are valid values and s3 is a valid origin type), https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html (step 8 cmd: the AWS/EC2 AutoScalingGroupName dimension filters data for all instances in a group, with basic or detailed monitoring, and CPUUtilization is an AWS/EC2 metric) and https://docs.aws.amazon.com/cli/latest/reference/cloudwatch/put-metric-alarm.html (re-opened: every flag in the cmd, --dimensions Name=string,Value=string, is valid). The VPC cmd stays a bare create-vpc and the text now says so.

## s4
Module 4 knowledge check (Performance and Cost). Pages used for the questions and explanations (from the verified fact sheets, read by the fact-sheet author unless marked):
- https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html and https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html (s4-01: target tracking recommended, thermostat comparison, metrics that change inversely to capacity such as average CPU or request count per target, ELB RequestCount listed as not suitable)
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html (s4-02: asynchronous read replica, no autoscaling of read replicas, Multi-AZ standby cannot serve reads; the second page was also opened by the implementer) and https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html (DAX is DynamoDB-compatible only)
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html (s4-03, opened by the implementer) and https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html and https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html (Global Accelerator endpoints are NLB, ALB, EC2, Elastic IP and the page describes no caching; latency routing picks a Region)
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html and https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html (s4-04: no retrieval fees, per-object monitoring fee, Standard-IA retrieval fees, Deep Archive restore in hours, One Zone-IA not resilient to AZ loss)
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_fault_isolation_multiaz_region_system.html (s4-05: production in at least two AZs; multi-Region only when business requirements call for it, with extra complexity and cost)
Not read: any official page stating a price, percentage or quota, so none appears in the questions. The "99.9%" in s4-05 is the example target from the sdrequirements lesson, not an AWS promise. Khmer wording needs native-speaker review.
Fix pass: the claim that objects under 128 KB are not auto-tiered was removed from the s4-04 explanation because the costoptimize lesson does not teach it and no S3 page was re-opened to support it here. s4-01: the "simple scaling" distractor is now taught in perfcompute step 5 (pages listed in the perfcompute section), and option 4 no longer carries the cue "which AWS recommends".
