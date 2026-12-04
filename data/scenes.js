/* Scene structure: language-neutral. Text lives in en.js / km.js, keyed by lesson id and step index. */
window.buildScenes=function(H){
const{node,nodes,pod,blk,cp,users,kub,SV,ING,at,tl}=H;
/* local helpers: a slab (container) and a block standing on a slab (z=12) */
const sl=(id,x,y,w,d,c,lb,o={})=>({id,t:'slab',x,y,w,d,th:o.th||12,z:o.z||0,c,lb,lr:o.lr?1:0,st:o.st||''});
const on=(id,x,y,c,lb,o={})=>blk(id,x,y,c,lb,{z:12,s:1.6,h:27,...o});
const cell=(X,Y,i,j)=>[X+1.4+j*2.9,Y+1.3+i*2.6];
return {
whatisaws:{min:7,lvl:'beg',mod:0,steps:[
/* 1 Directory app on-premises */
{k:'context',s:()=>({e:[
 users(4,...at(-12,2)),
 sl('op',0,0,8.8,6.2,'paper',tl('onprem')),
 on('web',1.6,1.6,'blue',tl('app'),{ic:'web'}),
 on('db',7.2,1.6,'violet',tl('database'),{ic:'db',s:1.7,h:28}),
 on('fs',7.2,4.8,'grey',tl('photos'),{ic:'log'})],
 f:[['u','web',2],['web','db',1],['web','fs',1]]})},
/* 2 Problem: fixed hardware struggles on spikes and sits idle at night */
{k:'problem',s:()=>({e:[
 users(8,...at(-14,2)),
 sl('op',0,0,9.4,5.8,'paper',tl('onprem')),
 on('srv',1.8,4.0,'orange',tl('server'),{ic:'srv',m:90,b:[tl('fixed')]}),
 on('db',7.4,1.8,'grey',tl('database'),{ic:'db',s:1.7,h:28,b:[tl('idleNight')]})],
 f:[['u','srv',3,'heavy'],['srv','db',2]]})},
/* 3 Solution: AWS Cloud on-demand pool */
{k:'solution',s:()=>({e:[
 users(6,...at(-14,2)),
 sl('cl',0,0,10.2,5.6,'blue','AWS Cloud'),
 on('c1',1.8,2.8,'blue','EC2',{ic:'srv',b:[tl('onDemand')]}),
 on('c2',7.4,1.4,'green','S3',{ic:'bucket'}),
 on('c3',7.4,4.4,'violet','RDS',{ic:'db'})],
 f:[['u','c1',2],['c1','c2',1],['c1','c3',1]]})},
/* 4 Trade-off: pay-as-you-go vs paid up front */
{k:'tradeoff',s:()=>({e:[
 sl('op',0,0,5.2,4.8,'paper',tl('onprem')),
 on('s1',2.6,2.4,'grey',tl('server'),{ic:'srv',b:[tl('paidUpfront')]}),
 sl('cl',9,-9,8.4,4.8,'blue','AWS Cloud'),
 on('s2',10.6,-6.6,'blue',tl('compute'),{ic:'srv',b:[tl('payPerUse')]}),
 on('s3',15.6,-6.6,'yellow',tl('meter'),{ic:'gauge'})],
 l:[['s3','s2']]})},
/* 5 Deployment models: cloud, hybrid, on-premises */
{k:'concept',s:()=>({e:[
 sl('m1',0,0,4.8,4.6,'blue',tl('cloudModel')),
 on('b1',2.4,2.3,'blue','AWS',{ic:'cloud'}),
 sl('m2',7.6,-7.6,8.2,4.6,'green',tl('hybridModel')),
 on('b2a',9.4,-5.3,'blue','AWS',{ic:'cloud'}),
 on('b2b',14.0,-5.3,'grey',tl('local'),{ic:'srv'}),
 sl('m3',18.2,-18.2,4.8,4.6,'paper',tl('onprem')),
 on('b3',20.6,-15.9,'grey',tl('local'),{ic:'srv'})],
 l:[['b2a','b2b']]})},
/* 6 Core AWS service categories */
{k:'concept',s:()=>({e:[
 sl('aws',0,0,11.8,7.0,'paper','AWS'),
 on('ca',2.0,1.7,'blue',tl('compute'),{ic:'srv',s:1.8,h:30}),
 on('cb',5.9,1.7,'green',tl('storage'),{ic:'bucket',s:1.8,h:30}),
 on('cc',9.8,1.7,'violet',tl('database'),{ic:'db',s:1.8,h:30}),
 on('cd',2.0,5.1,'blue',tl('network'),{ic:'router',s:1.8,h:30}),
 on('ce',5.9,5.1,'yellow',tl('security'),{ic:'key',s:1.8,h:30}),
 on('cf',9.8,5.1,'orange',tl('monitor'),{ic:'gauge',s:1.8,h:30})]})},
/* 7 Summary: Employee Directory on AWS */
{k:'summary',s:()=>({e:[
 users(4,...at(-13,2)),
 sl('aws',0,0,10.2,6.4,'blue','AWS Cloud'),
 on('app',2.0,1.6,'blue',tl('compute'),{ic:'srv',s:1.8,h:30}),
 on('db',7.8,1.6,'violet',tl('database'),{ic:'db',s:1.8,h:30}),
 on('st',7.8,4.8,'green',tl('storage'),{ic:'bucket',s:1.8,h:30}),
 blk('id',...at(-5,13),'yellow','IAM',{s:2.0,h:28,ic:'key'})],
 f:[['u','app',2],['app','db',1],['app','st',1]],l:[['id','app']]})}
]},

globalinfra:{min:8,lvl:'beg',mod:0,steps:[
/* 1 Global reach overview */
{k:'context',s:()=>({e:[
 users(4,...at(-15,0)),
 blk('ed',...at(-2,0),'yellow','Edge',{s:2.1,h:30,ic:'cloud',b:['CloudFront']}),
 blk('r1',...at(11,-9),'blue','Region 1',{s:2.3,h:34,ic:'globe'}),
 blk('r2',...at(11,9),'green','Region 2',{s:2.3,h:34,ic:'globe'})],
 f:[['u','ed',2],['ed','r1',1],['u','r2',1]]})},
/* 2 Regions are isolated geographic areas */
{k:'concept',s:()=>({e:[
 sl('r1',0,0,7.2,5.2,'blue','ap-southeast-1',{lr:1}),
 on('app',1.8,2.6,'blue','EC2',{ic:'srv'}),
 on('s3',5.4,2.6,'green','S3',{ic:'bucket',b:[tl('staysHere')]}),
 sl('r2',10,-10,5.2,5.2,'paper','us-east-1',{lr:1}),
 on('b2',12.6,-7.4,'grey',tl('isolated'),{ic:'lock'})]})},
/* 3 Four factors for choosing a Region */
{k:'tradeoff',s:()=>({e:[
 blk('reg',...at(0,0),'green','Region',{s:2.4,h:36,ic:'globe'}),
 blk('c1',...at(-12,-10),'yellow',tl('compliance'),{s:2.2,h:32,ic:'lock'}),
 blk('c2',...at(-12,10),'blue',tl('latency'),{s:2.2,h:32,ic:'gauge'}),
 blk('c3',...at(12,-10),'violet',tl('services'),{s:2.2,h:32,ic:'svc'}),
 blk('c4',...at(12,10),'orange',tl('cost'),{s:2.2,h:32,ic:'cal'})],
 l:[['c1','reg'],['c2','reg'],['c3','reg'],['c4','reg']]})},
/* 4 Availability Zones inside a Region */
{k:'concept',s:()=>({e:[
 sl('rg',0,0,14.8,7.0,'paper','Region',{lr:1}),
 sl('a1',0.7,0.8,4.0,5.4,'blue','AZ 1',{z:12,th:8}),
 blk('d1',2.7,3.3,'blue',tl('dcShort'),{z:20,s:1.6,h:26,ic:'srv',b:[tl('powerNet')]}),
 sl('a2',5.4,0.8,4.0,5.4,'green','AZ 2',{z:12,th:8}),
 blk('d2',7.4,3.3,'green',tl('dcShort'),{z:20,s:1.6,h:26,ic:'srv'}),
 sl('a3',10.1,0.8,4.0,5.4,'orange','AZ 3',{z:12,th:8}),
 blk('d3',12.1,3.3,'orange',tl('dcShort'),{z:20,s:1.6,h:26,ic:'srv'})],
 l:[['d1','d2'],['d2','d3']]})},
/* 5 Problem: single AZ is a single point of failure */
{k:'problem',s:()=>({e:[
 users(4,...at(-12,2)),
 sl('rg',0,0,10.6,6.4,'paper','Region',{lr:1}),
 sl('a1',0.8,0.8,4.2,4.8,'red','AZ 1',{z:12,th:8,st:'down'}),
 blk('e1',2.9,3.1,'grey','EC2',{z:20,s:1.6,h:26,ic:'srv',st:'dead'}),
 sl('a2',5.6,0.8,4.2,4.8,'green','AZ 2',{z:12,th:8})],
 f:[['u','e1',2,'bad']]})},
/* 6 Solution: Multi-AZ survives an AZ failure */
{k:'solution',s:()=>({e:[
 users(4,...at(-16,8)),
 blk('lb',...at(-7,8),'yellow','ELB',{s:2.0,h:28,ic:'svc'}),
 sl('rg',2,-2,6.4,11.6,'paper','Region',{lr:1}),
 sl('a1',2.9,-1.2,4.6,4.2,'red','AZ 1',{z:12,th:8,st:'down',lr:1}),
 blk('e1',5.2,0.8,'grey','EC2',{z:20,s:1.6,h:26,ic:'srv',st:'dead'}),
 sl('a2',2.9,4.6,4.6,4.2,'green','AZ 2',{z:12,th:8}),
 blk('e2',5.2,6.6,'green','EC2',{z:20,s:1.6,h:26,ic:'srv',b:[tl('active'),'ok']})],
 f:[['u','lb',2],['lb','e1',1,'bad'],['lb','e2',2]]})},
/* 7 Edge locations and CloudFront */
{k:'concept',s:()=>({e:[
 users(4,...at(-16,2)),
 blk('ed',...at(-4,2),'yellow','Edge',{s:2.3,h:34,ic:'cloud',b:['CloudFront']}),
 sl('rg',4,-4,5.6,5.2,'blue','Region',{lr:1}),
 on('s3',6.8,-1.4,'green','S3',{ic:'bucket',b:[tl('origin')]})],
 f:[['u','ed',2],['ed','s3',1]]})}
]},

interacting:{min:6,lvl:'beg',mod:0,steps:[
/* 1 Three alternatives hitting the AWS API */
{k:'context',s:()=>({e:[
 blk('co',...at(-12,-12),'blue','Console',{s:2.1,h:30,ic:'web'}),
 blk('cl',...at(-12,0),'orange','AWS CLI',{s:2.1,h:30,ic:'term'}),
 blk('sd',...at(-12,12),'violet','AWS SDK',{s:2.1,h:30,ic:'pod'}),
 blk('ap',...at(7,0),'green','AWS API',{s:2.5,h:38,ic:'api',b:['HTTPS']})],
 f:[['co','ap',1],['cl','ap',1],['sd','ap',1]]})},
/* 2 AWS Management Console */
{k:'concept',s:()=>({e:[
 blk('ad',...at(-14,0),'orange',tl('you'),{s:2.0,h:28,ic:'user'}),
 blk('co',...at(-1,0),'blue','Console',{s:2.3,h:34,ic:'web',b:[tl('browser')]}),
 blk('ap',...at(12,0),'green','AWS API',{s:2.3,h:34,ic:'api'})],
 f:[['ad','co',2],['co','ap',2]]})},
/* 3 AWS CLI */
{k:'concept',cmd:'aws sts get-caller-identity',s:()=>({e:[
 blk('ad',...at(-14,0),'orange',tl('you'),{s:2.0,h:28,ic:'user'}),
 blk('cl',...at(-1,0),'orange','AWS CLI',{s:2.3,h:34,ic:'term',b:[tl('terminal')]}),
 blk('ap',...at(12,0),'green','AWS API',{s:2.3,h:34,ic:'api'})],
 f:[['ad','cl',2],['cl','ap',2]]})},
/* 4 AWS SDKs */
{k:'concept',s:()=>({e:[
 blk('app',...at(-14,0),'blue',tl('app'),{s:2.1,h:30,ic:'srv'}),
 blk('sd',...at(-1,0),'violet','AWS SDK',{s:2.3,h:34,ic:'pod',b:['Python · JS']}),
 blk('s3',...at(12,0),'green','S3 API',{s:2.3,h:34,ic:'bucket'})],
 f:[['app','sd',2],['sd','s3',2]]})},
/* 5 Signed HTTPS API requests (SigV4) */
{k:'concept',cmd:'aws ec2 describe-regions',s:()=>({e:[
 blk('cl',...at(-14,-4),'orange','CLI / SDK',{s:2.2,h:32,ic:'term'}),
 blk('sg',...at(-1,-4),'yellow','SigV4',{s:2.2,h:32,ic:'key',b:[tl('signed')]}),
 blk('ap',...at(12,-4),'green','AWS API',{s:2.3,h:34,ic:'api',b:['HTTPS']}),
 blk('bad',...at(4,12),'grey',tl('tampered'),{s:1.9,h:26,ic:'bug',b:[tl('rejected'),'bad']})],
 f:[['cl','sg',2],['sg','ap',2],['bad','ap',2,'bad']]})},
/* 6 Summary: three ways, one signed API */
{k:'summary',s:()=>({e:[
 blk('co',...at(-13,-12),'blue','Console',{s:2.0,h:28,ic:'web'}),
 blk('cl',...at(-13,0),'orange','AWS CLI',{s:2.0,h:28,ic:'term'}),
 blk('sd',...at(-13,12),'violet','AWS SDK',{s:2.0,h:28,ic:'pod'}),
 blk('sg',...at(0,0),'yellow','SigV4',{s:2.0,h:28,ic:'key'}),
 blk('ap',...at(13,0),'green','AWS API',{s:2.4,h:36,ic:'api',b:['HTTPS']})],
 f:[['co','sg',1],['cl','sg',1],['sd','sg',1],['sg','ap',2]]})}
]},

sharedresp:{min:7,lvl:'beg',mod:0,steps:[
/* 1 Overview: security OF the cloud vs security IN the cloud */
{k:'context',s:()=>({e:[
 ...[['yourData','orange'],['guestOs','orange'],['iam','orange']].map(([k,c],i)=>sl('y'+i,0,0,5,4.6,c,k==='iam'?'IAM':tl(k),{z:i*42,th:10,lr:1})),
 ...[['hw','blue'],['net','blue'],['dc','blue']].map(([k,c],i)=>sl('w'+i,9,-9,5,4.6,c,tl(k),{z:i*42,th:10,lr:1})),
 blk('you',...at(-5,-4),'orange',tl('you'),{s:1.9,h:30,ic:'user',b:[tl('inCloud')]}),
 blk('aws',...at(24,-4),'blue','AWS',{s:1.9,h:30,ic:'cloud',b:[tl('ofCloud')]})]})},
/* 2 Security OF the cloud (AWS) */
{k:'concept',s:()=>({e:[
 blk('aws',...at(-11,3),'blue','AWS',{s:2.1,h:32,ic:'cloud',b:[tl('ofCloud')]}),
 sl('dc',0,0,8.8,6.2,'blue',tl('dc')),
 on('hw',2.0,1.9,'blue',tl('hw'),{ic:'srv',s:1.8,h:32}),
 on('nt',6.8,1.9,'blue',tl('net'),{ic:'router',s:1.8,h:32}),
 on('hy',4.4,4.4,'blue',tl('hypervisor'),{ic:'shield',s:1.8,h:32})],
 l:[['aws','dc']]})},
/* 3 Security IN the cloud (Customer) */
{k:'concept',s:()=>({e:[
 blk('you',...at(-11,3),'orange',tl('you'),{s:2.1,h:32,ic:'user',b:[tl('inCloud')]}),
 sl('yo',0,0,8.8,6.2,'orange',tl('inCloud')),
 on('da',2.0,1.9,'orange',tl('yourData'),{ic:'db',s:1.8,h:32,b:[tl('encrypted')]}),
 on('im',6.8,1.9,'yellow','IAM',{ic:'key',s:1.8,h:32}),
 on('cf',4.4,4.4,'orange',tl('config'),{ic:'lock',s:1.8,h:32})],
 l:[['you','yo']]})},
/* 4 IaaS example: Amazon EC2 */
{k:'concept',s:()=>({e:[
 sl('aw',0,0,5.6,6.8,'blue','AWS'),
 on('hw',2.8,1.8,'blue',tl('hw'),{ic:'srv',s:1.8,h:32}),
 on('hy',2.8,5.0,'blue',tl('hypervisor'),{ic:'shield',s:1.8,h:32}),
 sl('yo',8.6,-8.6,9.2,6.8,'orange',tl('you')),
 on('os',10.8,-6.8,'orange',tl('guestOs'),{ic:'term',s:1.8,h:32}),
 on('sg',15.6,-6.8,'yellow','SG',{ic:'shield',s:1.8,h:32}),
 on('ap',13.2,-3.6,'orange',tl('appData'),{ic:'db',s:1.8,h:32})]})},
/* 5 Managed service example: Amazon RDS */
{k:'concept',s:()=>({e:[
 sl('aw',0,0,9.2,6.8,'blue','AWS'),
 on('hw',2.2,1.8,'blue',tl('hw'),{ic:'srv',s:1.8,h:32}),
 on('os',7.0,1.8,'blue',tl('osPatch'),{ic:'gear',s:1.8,h:32}),
 on('en',4.6,5.0,'blue',tl('dbEngine'),{ic:'db',s:1.8,h:32}),
 sl('yo',12,-12,7.2,6.8,'orange',tl('you')),
 on('us',14.0,-10.2,'orange',tl('dbUsers'),{ic:'user',s:1.8,h:32}),
 on('sg',17.0,-6.8,'yellow','SG',{ic:'shield',s:1.8,h:32}),
 on('en2',14.0,-6.8,'orange',tl('encrypted'),{ic:'lock',s:1.9,h:34})]})},
/* 6 Abstracted / serverless example: Amazon S3 and AWS Lambda */
{k:'concept',s:()=>({e:[
 sl('aw',0,0,9.2,6.8,'blue','AWS'),
 on('hw',2.2,1.8,'blue',tl('hw'),{ic:'srv',s:1.8,h:32}),
 on('rt',7.0,1.8,'blue',tl('osRuntime'),{ic:'gear',s:1.8,h:32}),
 on('sv',4.6,5.0,'blue',tl('service'),{ic:'bucket',s:1.8,h:32}),
 sl('yo',12,-12,7.2,6.8,'orange',tl('you')),
 on('da',15.6,-10.2,'orange',tl('yourData'),{ic:'db',s:1.8,h:32}),
 on('im',13.8,-6.8,'yellow','IAM',{ic:'key',s:1.8,h:32}),
 on('po',17.2,-6.8,'orange',tl('policies'),{ic:'lock',s:1.8,h:32})]})},
/* 7 Summary: responsibility shifts across service types */
{k:'summary',s:()=>({e:[
 sl('c1',0,0,5.2,6.4,'orange','EC2'),
 on('a1',2.6,1.6,'blue','AWS',{ic:'cloud',h:24}),
 on('y1',2.6,4.6,'orange',tl('you'),{ic:'user',h:42,b:[tl('moreControl')]}),
 sl('c2',8,-8,5.2,6.4,'paper','RDS'),
 on('a2',10.6,-6.4,'blue','AWS',{ic:'cloud',h:32}),
 on('y2',10.6,-3.4,'orange',tl('you'),{ic:'user',h:32}),
 sl('c3',16,-16,5.2,6.4,'blue','S3 · Lambda'),
 on('a3',18.6,-14.4,'blue','AWS',{ic:'cloud',h:42,b:[tl('lessOps')]}),
 on('y3',18.6,-11.4,'orange',tl('you'),{ic:'user',h:24})]})},
]},

rootuser:{min:6,lvl:'beg',mod:0,steps:[
/* 1 Root user created with account email has unrestricted access */
{k:'context',s:()=>({e:[
 blk('em',...at(-13,0),'orange',tl('email'),{s:2.0,h:28,ic:'user'}),
 blk('rt',...at(-1,0),'red',tl('rootUser'),{s:2.4,h:36,ic:'key',b:[tl('fullAccess')]}),
 sl('ac',5,-4,7.6,5.8,'paper','AWS Account',{lr:1}),
 on('ec2',7.2,-2.0,'blue','EC2',{ic:'srv'}),
 on('s3',10.6,-2.0,'green','S3',{ic:'bucket'}),
 on('bi',8.9,0.4,'yellow',tl('billing'),{ic:'cal'})],
 f:[['em','rt',2],['rt','ac',2]]})},
/* 2 Problem: leaked root credentials compromise the entire account */
{k:'problem',s:()=>({e:[
 blk('at',...at(-13,0),'grey',tl('attacker'),{s:2.0,h:28,ic:'bug'}),
 blk('rt',...at(-1,0),'red',tl('rootUser'),{s:2.3,h:34,ic:'key',b:[tl('noMfa'),'bad']}),
 sl('ac',5,-3.5,7.0,5.4,'red','AWS Account',{st:'down'}),
 on('rs',8.5,-0.8,'grey',tl('allResources'),{ic:'db',st:'dead'})],
 f:[['at','rt',2,'bad'],['rt','rs',2,'bad']]})},
/* 3 Solution: enable MFA and avoid root access keys */
{k:'solution',s:()=>({e:[
 blk('rt',...at(-13,-3),'orange',tl('rootUser'),{s:2.2,h:32,ic:'user'}),
 blk('mf',...at(-1,-3),'green','MFA',{s:2.2,h:32,ic:'lock',b:[tl('required'),'ok']}),
 blk('ac',...at(11,-3),'blue',tl('account'),{s:2.3,h:34,ic:'shield'}),
 blk('ak',...at(-1,9),'grey',tl('accessKeys'),{s:1.9,h:26,ic:'key',st:'dead',b:[tl('avoid')]})],
 f:[['rt','mf',2],['mf','ac',2]]})},
/* 4 Solution: lock away root and create an admin IAM identity */
{k:'solution',s:()=>({e:[
 blk('rt',...at(-12,-9),'grey',tl('rootUser'),{s:1.9,h:26,ic:'lock',b:[tl('lockedAway')]}),
 blk('ad',...at(-12,5),'orange',tl('adminUser'),{s:2.2,h:32,ic:'user',b:['MFA','ok']}),
 blk('im',...at(0,5),'yellow','IAM',{s:2.2,h:32,ic:'shield'}),
 blk('aw',...at(12,5),'blue','AWS',{s:2.2,h:32,ic:'cloud'})],
 f:[['ad','im',2],['im','aw',2]]})},
/* 5 Concept: tasks that genuinely require root user */
{k:'concept',s:()=>({e:[
 blk('rt',...at(-14,0),'red',tl('rootUser'),{s:2.2,h:32,ic:'key',b:['MFA']}),
 sl('tk',0,-5,10.6,8.2,'paper',tl('rootOnly'),{lr:1}),
 on('t1',2.4,-2.6,'orange',tl('acctSettings'),{ic:'gear',s:1.7,h:28}),
 on('t2',8.2,-2.6,'red',tl('closeAcct'),{ic:'lock',s:1.7,h:28}),
 on('t3',5.4,1.5,'yellow',tl('billingAccess'),{ic:'cal',s:1.7,h:28})],
 f:[['rt','tk',2]]})},
/* 6 Summary: root user protection checklist */
{k:'summary',s:()=>({e:[
 sl('r',0,0,5.6,5.4,'grey',tl('rootUser')),
 on('rk',2.8,2.7,'orange',tl('rootOnly'),{ic:'lock',b:['MFA']}),
 sl('d',8.5,-8.5,6.2,5.4,'blue',tl('dailyWork')),
 on('da',11.6,-5.8,'green',tl('adminUser'),{ic:'user',b:['MFA','ok']})]})},
]},

iam:{min:10,lvl:'beg',mod:0,steps:[
/* 1 Authentication vs authorization */
{k:'context',s:()=>({e:[
 blk('id',...at(-15,0),'orange',tl('identity'),{s:2.0,h:28,ic:'user'}),
 blk('an',...at(-5,0),'blue',tl('authn'),{s:2.1,h:30,ic:'key',b:[tl('whoAreYou')]}),
 blk('az',...at(5,0),'yellow',tl('authz'),{s:2.1,h:30,ic:'shield',b:[tl('whatAllowed')]}),
 blk('rs',...at(15,0),'green','S3 · EC2',{s:2.1,h:30,ic:'bucket'})],
 f:[['id','an',2],['an','az',2],['az','rs',2]]})},
/* 2 IAM users and groups */
{k:'concept',s:()=>({e:[
 sl('gr',-2,-3.5,5.6,6.2,'blue',tl('iamGroup')),
 on('u1',0.8,-1.8,'orange',tl('user1'),{ic:'user'}),
 on('u2',0.8,1.0,'orange',tl('user2'),{ic:'user'}),
 blk('po',...at(11,0),'yellow',tl('policy'),{s:2.1,h:30,ic:'lock'}),
 blk('rs',...at(21,0),'green','S3 · EC2',{s:2.1,h:30,ic:'bucket'})],
 f:[['gr','po',2],['po','rs',2]]})},
/* 3 IAM roles and AWS STS temporary credentials */
{k:'concept',s:()=>({e:[
 blk('ec',...at(-13,2),'blue','EC2',{s:2.1,h:30,ic:'srv',b:[tl('app')]}),
 blk('rl',...at(-1,2),'yellow',tl('iamRole'),{s:2.2,h:32,ic:'shield'}),
 blk('st',...at(-1,-10),'orange','AWS STS',{s:2.0,h:28,ic:'key',b:[tl('tempCreds')]}),
 blk('s3',...at(12,2),'green','S3',{s:2.2,h:32,ic:'bucket'})],
 f:[['ec','rl',2],['st','rl',1],['rl','s3',2]]})},
/* 4 JSON policies and evaluation logic */
{k:'concept',s:()=>({e:[
 blk('rq',...at(-14,0),'blue',tl('request'),{s:2.0,h:28,ic:'api'}),
 blk('ev',...at(-2,0),'yellow',tl('policyEval'),{s:2.3,h:34,ic:'gear',b:['Effect · Action']}),
 blk('ok',...at(11,-8),'green',tl('allow'),{s:2.0,h:28,ic:'check'}),
 blk('dn',...at(11,8),'red',tl('explicitDeny'),{s:2.0,h:28,ic:'lock',b:[tl('overrides')]})],
 f:[['rq','ev',2],['ev','ok',1],['ev','dn',2,'bad']]})},
/* 5 Trade-off: least privilege and MFA */
{k:'tradeoff',s:()=>({e:[
 sl('br',0,0,5.8,5.4,'red',tl('overbroad'),{st:'down'}),
 on('w1',3.0,2.2,'grey','Action: *',{ic:'bug',b:[tl('highRisk'),'bad']}),
 sl('lp',9.5,-9.5,6.8,5.6,'green',tl('leastPriv')),
 on('w2',13.0,-7.2,'green','s3:GetObject',{ic:'shield',b:['MFA','ok']})]})},
/* 6 Trade-off: long-term access keys vs IAM roles */
{k:'tradeoff',s:()=>({e:[
 blk('ak',...at(-10,-8),'grey',tl('accessKeys'),{s:2.1,h:30,ic:'key',b:[tl('longTerm'),'bad']}),
 blk('ap1',...at(5,-8),'orange','EC2',{s:2.0,h:28,ic:'srv'}),
 blk('rl',...at(-10,8),'green',tl('iamRole'),{s:2.2,h:32,ic:'shield',b:[tl('tempCreds'),'ok']}),
 blk('ap2',...at(5,8),'blue','EC2',{s:2.0,h:28,ic:'srv'})],
 f:[['ak','ap1',1,'bad'],['rl','ap2',2]]})},
/* 7 Demo: create least-privilege IAM policy */
{k:'solution',cmd:'aws iam create-policy --policy-name DirPhotosRead --policy-document file://policy.json',s:()=>({e:[
 blk('ad',...at(-13,0),'orange',tl('adminUser'),{s:2.0,h:28,ic:'user'}),
 blk('im',...at(-1,0),'yellow','IAM',{s:2.2,h:32,ic:'shield'}),
 blk('po',...at(12,0),'green','DirPhotosRead',{s:2.2,h:32,ic:'lock',b:['s3:Get/Put','ok']})],
 f:[['ad','im',2],['im','po',2]]})},
/* 8 Demo: attach policy to an IAM group */
{k:'solution',cmd:'aws iam attach-group-policy --group-name DirAdmins --policy-arn arn:aws:iam::123456789012:policy/DirPhotosRead',s:()=>({e:[
 blk('po',...at(-7,0),'yellow',tl('policy'),{s:2.1,h:30,ic:'lock',b:['DirPhotosRead']}),
 sl('gr',2,-3,6.4,5.4,'blue','DirAdmins'),
 on('at',5.2,-0.3,'green',tl('attached'),{ic:'check',b:['ok']})],
 f:[['po','at',2]]})},
/* 9 Demo: create IAM user with MFA and add to group */
{k:'solution',cmd:'aws iam add-user-to-group --group-name DirAdmins --user-name dir-operator',s:()=>({e:[
 blk('us',...at(-13,0),'orange','dir-operator',{s:2.1,h:30,ic:'user',b:['MFA','ok']}),
 sl('gr',-1,-3,6.8,5.4,'blue','DirAdmins'),
 on('po',2.4,-0.8,'yellow',tl('policy'),{ic:'lock',b:['DirPhotosRead']}),
 blk('s3',...at(15,0),'green','S3',{s:2.1,h:30,ic:'bucket'})],
 f:[['us','po',2],['po','s3',2]]})},
/* 10 Demo: create IAM role for EC2 using STS temporary credentials */
{k:'summary',cmd:'aws iam create-role --role-name DirEC2Role --assume-role-policy-document file://ec2-trust.json',s:()=>({e:[
 blk('ec',...at(-13,2),'blue','EC2',{s:2.1,h:30,ic:'srv',b:[tl('app')]}),
 blk('rl',...at(-1,2),'yellow','DirEC2Role',{s:2.2,h:32,ic:'shield',b:[tl('tempCreds'),'ok']}),
 blk('st',...at(-1,-10),'orange','AWS STS',{s:1.9,h:26,ic:'key'}),
 blk('s3',...at(12,2),'green','S3',{s:2.2,h:32,ic:'bucket',b:[tl('photos')]})],
 f:[['st','rl',1],['ec','rl',2],['rl','s3',2]]})},
]},

hosting:{min:7,lvl:'beg',mod:0,steps:[
/* 1 Employee Directory application needs */
{k:'context',s:()=>({e:[
 users(4,...at(-13,0)),
 blk('ap',...at(-1,0),'blue',tl('app'),{s:2.2,h:32,ic:'web'}),
 blk('db',...at(11,-8),'violet',tl('database'),{s:2.0,h:28,ic:'db'}),
 blk('ph',...at(11,8),'green',tl('photos'),{s:2.0,h:28,ic:'bucket'})],
 f:[['u','ap',2],['ap','db',1],['ap','ph',1]]})},
/* 2 Compute for the app server */
{k:'concept',s:()=>({e:[
 users(4,...at(-13,0)),
 sl('rg',-2,-3,6.8,5.4,'blue','Region'),
 on('ec',1.4,-0.3,'blue','EC2',{ic:'srv',b:[tl('compute'),'ok']})],
 f:[['u','ec',2]]})},
/* 3 Object storage for employee photos */
{k:'concept',s:()=>({e:[
 blk('ec',...at(-10,0),'blue','EC2',{s:2.1,h:30,ic:'srv',b:[tl('app')]}),
 blk('s3',...at(6,0),'green','Amazon S3',{s:2.3,h:34,ic:'bucket',b:[tl('photos'),'ok']})],
 f:[['ec','s3',2]]})},
/* 4 Database for directory records */
{k:'concept',s:()=>({e:[
 blk('ec',...at(-10,0),'blue','EC2',{s:2.1,h:30,ic:'srv',b:[tl('app')]}),
 blk('rd',...at(6,0),'violet','Amazon RDS',{s:2.3,h:34,ic:'db',b:[tl('records'),'ok']})],
 f:[['ec','rd',2]]})},
/* 5 Virtual network isolation with Amazon VPC */
{k:'concept',s:()=>({e:[
 users(4,...at(-15,0)),
 sl('vp',-2,-4,9.2,6.2,'blue','Amazon VPC'),
 on('ec',0.8,-0.9,'orange','EC2',{ic:'srv',b:['SG']}),
 on('rd',5.0,-0.9,'violet','RDS',{ic:'db',b:[tl('isolated')]})],
 f:[['u','ec',2],['ec','rd',1]]})},
/* 6 IAM permissions for app and operators */
{k:'concept',s:()=>({e:[
 blk('im',...at(-2,-10),'yellow','IAM Role',{s:2.1,h:30,ic:'shield',b:[tl('tempCreds')]}),
 blk('ec',...at(-2,2),'blue','EC2',{s:2.2,h:32,ic:'srv'}),
 blk('s3',...at(11,2),'green','S3',{s:2.2,h:32,ic:'bucket',b:[tl('photos')]})],
 f:[['im','ec',1],['ec','s3',2]]})},
/* 7 Summary: initial AWS architecture sketch */
{k:'summary',s:()=>({e:[
 users(4,...at(-15,1)),
 sl('vp',-2,-4,9.2,6.2,'blue','VPC'),
 on('ec',0.6,-0.9,'blue','EC2',{ic:'srv'}),
 on('rd',5.0,-0.9,'violet','RDS',{ic:'db'}),
 blk('s3',...at(14,-6),'green','S3',{s:2.1,h:30,ic:'bucket',b:[tl('photos')]}),
 blk('im',...at(-3,13),'yellow','IAM',{s:2.0,h:28,ic:'key'})],
 f:[['u','ec',2],['ec','rd',1],['ec','s3',1]],l:[['im','ec']]})},
]},
/* mod2a */
...(function buildChunkScenes(H) {
  const { node, nodes, pod, blk, cp, users, at, tl } = H;
  const sl = H.sl || ((id, x, y, w, d, c, lb, o = {}) => ({
    id, t: 'slab', x, y, w, d, th: o.th || 12, z: o.z || 0, c, lb, lr: o.lr ? 1 : 0, st: o.st || ''
  }));
  const on = H.on || ((id, x, y, c, lb, o = {}) => blk(id, x, y, c, lb, { z: 12, s: 1.6, h: 27, ...o }));
  const cell = H.cell || ((X, Y, i, j) => [X + 1.4 + j * 2.9, Y + 1.3 + i * 2.6]);

  return {
    computeservice: {
      min: 6, lvl: 'beg', mod: 1, steps: [
        /* 1 What compute is */
        {
          k: 'context', s: () => ({
            e: [
              users(4, ...at(-13, 0)),
              blk('dir', ...at(-1, 0), 'blue', tl('m2a_compute'), { s: 2.3, h: 34, ic: 'srv', b: [tl('m2a_cpuRam')] }),
              blk('db', ...at(12, -7), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db' }),
              blk('s3', ...at(12, 7), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket' })
            ],
            f: [['u', 'dir', 2], ['dir', 'db', 1], ['dir', 's3', 1]]
          })
        },
        /* 2 Physical servers vs cloud */
        {
          k: 'problem', s: () => ({
            e: [
              sl('rack', 0, 0, 8.2, 5.4, 'paper', tl('m2a_physHost')),
              on('s1', 2.3, 2.7, 'grey', tl('m2a_fixedCap'), { ic: 'srv', m: 90, b: [tl('m2a_weeksWait'), 'bad'] }),
              on('s2', 5.9, 2.7, 'grey', tl('m2a_idleBox'), { ic: 'srv', b: [tl('m2a_upfront')] })
            ]
          })
        },
        /* 3 Compute as a Service */
        {
          k: 'solution', s: () => ({
            e: [
              blk('api', ...at(-13, 0), 'orange', 'AWS API', { s: 2.0, h: 28, ic: 'api' }),
              sl('pool', -1, -3.2, 8.6, 5.8, 'blue', 'AWS Cloud'),
              on('vm', 1.6, -0.3, 'blue', 'EC2', { ic: 'srv', b: [tl('m2a_minutes'), 'ok'] }),
              on('ct', 5.2, -0.3, 'green', 'Fargate', { ic: 'pod', b: [tl('m2a_onDemand')] })
            ],
            f: [['api', 'vm', 2], ['api', 'ct', 1]]
          })
        },
        /* 4 Three AWS compute families */
        {
          k: 'concept', s: () => ({
            e: [
              blk('dir', ...at(0, -10), 'paper', tl('m2a_workload'), { s: 2.1, h: 28, ic: 'web', b: [tl('m2a_pickOne')] }),
              blk('vm', ...at(-13, 2), 'blue', 'EC2', { s: 2.2, h: 32, ic: 'srv', b: [tl('m2a_vm')] }),
              blk('ct', ...at(0, 2), 'orange', 'ECS · EKS', { s: 2.2, h: 32, ic: 'pod', b: [tl('m2a_containers')] }),
              blk('fn', ...at(13, 2), 'green', 'Lambda', { s: 2.2, h: 32, ic: 'fn', b: [tl('m2a_serverless')] })
            ],
            l: [['dir', 'vm'], ['dir', 'ct'], ['dir', 'fn']]
          })
        },
        /* 5 Trade-off: control vs operational effort */
        {
          k: 'tradeoff', s: () => ({
            e: [
              blk('ec2', ...at(-13, 0), 'orange', 'EC2', { s: 2.1, h: 30, ic: 'srv', b: [tl('m2a_fullCtrl')] }),
              blk('fgt', ...at(0, 0), 'blue', 'Fargate', { s: 2.1, h: 30, ic: 'pod', b: [tl('m2a_noServers')] }),
              blk('lmb', ...at(13, 0), 'green', 'Lambda', { s: 2.1, h: 30, ic: 'fn', b: [tl('m2a_codeOnly'), 'ok'] })
            ]
          })
        },
        /* 6 Summary */
        {
          k: 'summary', s: () => ({
            e: [
              users(4, ...at(-14, 0)),
              sl('aws', -1, -4.0, 9.2, 7.2, 'blue', 'AWS Compute'),
              on('e1', 1.5, -0.4, 'blue', 'EC2', { ic: 'srv', b: [tl('m2a_webApp'), 'ok'] }),
              on('e2', 5.8, -2.4, 'orange', 'ECS · EKS', { ic: 'pod' }),
              on('e3', 5.8, 1.6, 'green', 'Lambda', { ic: 'fn' })
            ],
            f: [['u', 'e1', 2]],
            l: [['e1', 'e2'], ['e1', 'e3']]
          })
        }
      ]
    },

    ec2start: {
      min: 7, lvl: 'beg', mod: 1, steps: [
        /* 1 EC2 virtual server */
        {
          k: 'context', s: () => ({
            e: [
              users(4, ...at(-13, 0)),
              sl('vpc', -2, -3.2, 7.6, 5.6, 'blue', 'Amazon VPC'),
              on('ec2', 1.8, -0.4, 'orange', 'EC2', { ic: 'srv', b: [tl('m2a_virtSrv'), 'ok'] })
            ],
            f: [['u', 'ec2', 2]]
          })
        },
        /* 2 AMI blueprint */
        {
          k: 'concept', s: () => ({
            e: [
              blk('ami', ...at(-12, 0), 'violet', 'AMI', { s: 2.3, h: 34, ic: 'box', b: [tl('m2a_osSoftware')] }),
              blk('i1', ...at(6, -7), 'orange', 'EC2 #1', { s: 2.0, h: 28, ic: 'srv', b: [tl('m2a_fromAmi'), 'ok'] }),
              blk('i2', ...at(6, 7), 'orange', 'EC2 #2', { s: 2.0, h: 28, ic: 'srv', b: [tl('m2a_fromAmi'), 'ok'] })
            ],
            f: [['ami', 'i1', 1], ['ami', 'i2', 1]]
          })
        },
        /* 3 Instance families, types, sizes */
        {
          k: 'concept', s: () => ({
            e: [
              blk('gp', ...at(-13, 0), 'blue', 't3 · m6i', { s: 2.1, h: 30, ic: 'srv', b: [tl('m2a_balanced')] }),
              blk('co', ...at(0, 0), 'orange', 'c7i', { s: 2.1, h: 30, ic: 'gauge', b: [tl('m2a_cpuHeavy')] }),
              blk('mo', ...at(13, 0), 'violet', 'r6i', { s: 2.1, h: 30, ic: 'db', b: [tl('m2a_memHeavy')] })
            ]
          })
        },
        /* 4 Security groups at instance ENI */
        {
          k: 'concept', s: () => ({
            e: [
              users(4, ...at(-14, 0)),
              blk('sg', ...at(-2, 0), 'yellow', tl('m2a_secGroup'), { s: 2.2, h: 32, ic: 'shield', b: ['TCP 443', 'ok'] }),
              blk('ec2', ...at(12, 0), 'orange', 'EC2 ENI', { s: 2.2, h: 32, ic: 'srv', b: [tl('m2a_stateful')] }),
              blk('bad', ...at(-2, 11), 'grey', tl('m2a_port22'), { s: 1.9, h: 26, ic: 'bug', b: [tl('m2a_blocked'), 'bad'] })
            ],
            f: [['u', 'sg', 2], ['sg', 'ec2', 2], ['bad', 'sg', 1, 'bad']]
          })
        },
        /* 5 Key pairs vs Session Manager */
        {
          k: 'tradeoff', s: () => ({
            e: [
              blk('kp', ...at(-11, -7), 'grey', tl('m2a_keyPair'), { s: 2.1, h: 30, ic: 'key', b: [tl('m2a_needsPort')] }),
              blk('e1', ...at(7, -7), 'orange', 'EC2 (SSH)', { s: 2.0, h: 28, ic: 'srv' }),
              blk('sm', ...at(-11, 7), 'green', 'Session Mgr', { s: 2.2, h: 32, ic: 'term', b: [tl('m2a_noPort22'), 'ok'] }),
              blk('e2', ...at(7, 7), 'blue', 'EC2 (SSM)', { s: 2.0, h: 28, ic: 'srv', b: ['IAM Role', 'ok'] })
            ],
            f: [['kp', 'e1', 1], ['sm', 'e2', 2]]
          })
        },
        /* 6 User data bootstrap script */
        {
          k: 'concept', s: () => ({
            e: [
              blk('ud', ...at(-12, 0), 'yellow', tl('m2a_userData'), { s: 2.2, h: 32, ic: 'term', b: [tl('m2a_firstBoot')] }),
              blk('ec2', ...at(1, 0), 'orange', 'EC2', { s: 2.2, h: 32, ic: 'srv', b: [tl('m2a_bootstrap')] }),
              blk('app', ...at(14, 0), 'green', tl('m2a_webApp'), { s: 2.1, h: 30, ic: 'web', b: [tl('m2a_ready'), 'ok'] })
            ],
            f: [['ud', 'ec2', 2], ['ec2', 'app', 2]]
          })
        },
        /* 7 Summary */
        {
          k: 'summary', s: () => ({
            e: [
              blk('am', ...at(-13, -7), 'violet', 'AMI', { s: 1.9, h: 26, ic: 'box' }),
              blk('ud', ...at(-13, 7), 'yellow', tl('m2a_userData'), { s: 1.9, h: 26, ic: 'term' }),
              blk('sg', ...at(-1, -10), 'yellow', tl('m2a_secGroup'), { s: 1.9, h: 26, ic: 'shield' }),
              blk('ec', ...at(-1, 2), 'orange', 'EC2 (t3.micro)', { s: 2.3, h: 34, ic: 'srv', b: [tl('m2a_running'), 'ok'] }),
              blk('sm', ...at(13, 2), 'green', 'Session Mgr', { s: 2.0, h: 28, ic: 'lock' })
            ],
            f: [['am', 'ec', 1], ['ud', 'ec', 1], ['sm', 'ec', 1]],
            l: [['sg', 'ec']]
          })
        }
      ]
    },

    ec2lifecycle: {
      min: 10, lvl: 'beg', mod: 1, steps: [
        /* 1 Instance lifecycle overview */
        {
          k: 'context', s: () => ({
            e: [
              blk('p', ...at(-14, 0), 'blue', 'pending', { s: 1.9, h: 26, ic: 'cal', st: 'pend' }),
              blk('r', ...at(-4, 0), 'green', 'running', { s: 2.1, h: 30, ic: 'srv', b: [tl('m2a_billed'), 'ok'] }),
              blk('s', ...at(6, 0), 'orange', 'stopped', { s: 2.0, h: 28, ic: 'lock', b: [tl('m2a_paused')] }),
              blk('t', ...at(16, 0), 'grey', 'terminated', { s: 1.9, h: 26, ic: 'bug', st: 'dead' })
            ],
            f: [['p', 'r', 2], ['r', 's', 1], ['s', 't', 1, 'bad']]
          })
        },
        /* 2 Pending to running and billing rules */
        {
          k: 'concept', s: () => ({
            e: [
              blk('pn', ...at(-12, 0), 'blue', 'pending', { s: 2.1, h: 30, ic: 'cal', st: 'pend', b: [tl('m2a_noCompute')] }),
              blk('rn', ...at(2, 0), 'green', 'running', { s: 2.3, h: 34, ic: 'srv', b: [tl('m2a_perSecMin'), 'ok'] }),
              blk('mt', ...at(14, 0), 'yellow', tl('m2a_billing'), { s: 2.0, h: 28, ic: 'gauge' })
            ],
            f: [['pn', 'rn', 2]],
            l: [['rn', 'mt']]
          })
        },
        /* 3 Stop vs terminate */
        {
          k: 'concept', s: () => ({
            e: [
              blk('rn', ...at(-13, 0), 'green', 'running', { s: 2.1, h: 30, ic: 'srv' }),
              blk('sp', ...at(2, -7), 'orange', 'stopped', { s: 2.1, h: 30, ic: 'lock', b: [tl('m2a_ebsKept')] }),
              blk('eb', ...at(14, -7), 'blue', 'EBS', { s: 1.9, h: 26, ic: 'db', b: [tl('m2a_persists'), 'ok'] }),
              blk('tm', ...at(2, 7), 'grey', 'terminated', { s: 2.1, h: 30, ic: 'bug', st: 'dead', b: [tl('m2a_gone'), 'bad'] })
            ],
            f: [['rn', 'sp', 1], ['rn', 'tm', 1, 'bad']],
            l: [['sp', 'eb']]
          })
        },
        /* 4 EBS and Public IP behavior on stop */
        {
          k: 'tradeoff', s: () => ({
            e: [
              sl('st', 0, 0, 8.8, 5.4, 'orange', 'stopped'),
              on('eb', 2.2, 2.7, 'blue', 'EBS', { ic: 'db', b: [tl('m2a_stillBilled')] }),
              on('ip', 6.4, 2.7, 'grey', 'Public IPv4', { ic: 'globe', st: 'dead', b: [tl('m2a_released')] })
            ]
          })
        },
        /* 5 Purchasing options */
        {
          k: 'concept', s: () => ({
            e: [
              blk('od', ...at(-13, -7), 'blue', 'On-Demand', { s: 2.0, h: 28, ic: 'gauge', b: [tl('m2a_noCommit')] }),
              blk('sp', ...at(0, -7), 'green', 'Savings Plans', { s: 2.0, h: 28, ic: 'cal', b: [tl('m2a_1or3Yr'), 'ok'] }),
              blk('ri', ...at(13, -7), 'violet', 'Reserved', { s: 2.0, h: 28, ic: 'lock', b: [tl('m2a_steady')] }),
              blk('pt', ...at(-7, 7), 'orange', 'Spot', { s: 2.0, h: 28, ic: 'loop', b: [tl('m2a_2MinWarn')] }),
              blk('dh', ...at(7, 7), 'yellow', 'Dedicated', { s: 2.0, h: 28, ic: 'shield', b: [tl('m2a_byol')] })
            ]
          })
        },
        /* 6 Matching purchasing options to Directory workloads */
        {
          k: 'tradeoff', s: () => ({
            e: [
              blk('dv', ...at(-12, 0), 'blue', tl('m2a_devTest'), { s: 2.1, h: 30, ic: 'term', b: ['On-Demand'] }),
              blk('pr', ...at(0, 0), 'green', tl('m2a_prodBase'), { s: 2.1, h: 30, ic: 'srv', b: ['Savings Plan', 'ok'] }),
              blk('bt', ...at(12, 0), 'orange', tl('m2a_batchJob'), { s: 2.1, h: 30, ic: 'loop', b: ['Spot'] })
            ]
          })
        },
        /* 7 Demo: Launch Employee Directory instance */
        {
          k: 'solution',
          cmd: 'aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --subnet-id subnet-0123456789abcdef0 --security-group-ids sg-0123456789abcdef0 --user-data file://install-directory.sh',
          s: () => ({
            e: [
              blk('cli', ...at(-13, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
              sl('vp', -1, -3.2, 8.2, 5.8, 'blue', 'Subnet'),
              on('ec', 3.1, -0.3, 'blue', 'EC2 (t3.micro)', { ic: 'srv', st: 'pend', b: ['pending'] })
            ],
            f: [['cli', 'ec', 2]]
          })
        },
        /* 8 Demo: Verify running state and app */
        {
          k: 'solution',
          cmd: 'aws ec2 describe-instances --instance-ids i-0123456789abcdef0',
          s: () => ({
            e: [
              users(4, ...at(-14, 0)),
              blk('sg', ...at(-2, 0), 'yellow', tl('m2a_secGroup'), { s: 2.0, h: 28, ic: 'shield', b: ['443 OK'] }),
              blk('ec', ...at(11, 0), 'green', 'EC2 (running)', { s: 2.2, h: 32, ic: 'web', b: [tl('m2a_appLive'), 'ok'] })
            ],
            f: [['u', 'sg', 2], ['sg', 'ec', 2]]
          })
        },
        /* 9 Demo: Stop dev instance */
        {
          k: 'solution',
          cmd: 'aws ec2 stop-instances --instance-ids i-0123456789abcdef0',
          s: () => ({
            e: [
              blk('cli', ...at(-13, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
              blk('ec', ...at(0, 0), 'orange', 'EC2 (stopped)', { s: 2.2, h: 32, ic: 'lock', b: [tl('m2a_noCompBill')] }),
              blk('eb', ...at(13, 0), 'blue', 'EBS', { s: 2.0, h: 28, ic: 'db', b: [tl('m2a_kept'), 'ok'] })
            ],
            f: [['cli', 'ec', 1]],
            l: [['ec', 'eb']]
          })
        },
        /* 10 Demo: Terminate instance */
        {
          k: 'summary',
          cmd: 'aws ec2 terminate-instances --instance-ids i-0123456789abcdef0',
          s: () => ({
            e: [
              blk('cli', ...at(-13, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
              blk('ec', ...at(0, 0), 'grey', 'terminated', { s: 2.2, h: 32, ic: 'srv', st: 'dead', b: [tl('m2a_billStop')] }),
              blk('eb', ...at(13, 0), 'grey', 'EBS', { s: 1.9, h: 26, ic: 'db', st: 'dead', b: [tl('m2a_deleted')] })
            ],
            f: [['cli', 'ec', 1, 'bad']],
            l: [['ec', 'eb']]
          })
        }
      ]
    },

    containers: {
      min: 6, lvl: 'beg', mod: 1, steps: [
        /* 1 Why containers */
        {
          k: 'context', s: () => ({
            e: [
              blk('dv', ...at(-12, 0), 'orange', tl('m2a_devBox'), { s: 2.1, h: 30, ic: 'term', b: [tl('m2a_pkgUnit')] }),
              blk('ct', ...at(0, 0), 'blue', 'Container', { s: 2.2, h: 32, ic: 'pod', b: [tl('m2a_portable'), 'ok'] }),
              blk('pr', ...at(12, 0), 'green', 'AWS Cloud', { s: 2.1, h: 30, ic: 'cloud', b: [tl('m2a_sameRun'), 'ok'] })
            ],
            f: [['dv', 'ct', 2], ['ct', 'pr', 2]]
          })
        },
        /* 2 Containers vs VMs */
        {
          k: 'concept', s: () => ({
            e: [
              sl('vm', 0, 0, 7.8, 5.4, 'orange', 'VM (EC2)'),
              on('gos', 1.9, 2.7, 'grey', tl('m2a_guestOs'), { ic: 'srv', b: [tl('m2a_heavy')] }),
              on('va', 5.9, 2.7, 'orange', tl('m2a_appBin'), { ic: 'web' }),
              sl('ch', 10, -10, 7.8, 5.4, 'blue', tl('m2a_hostKernel')),
              on('c1', 11.9, -7.3, 'green', 'App 1', { ic: 'pod', b: [tl('m2a_fastBoot'), 'ok'] }),
              on('c2', 15.9, -7.3, 'green', 'App 2', { ic: 'pod', b: [tl('m2a_sharedOs'), 'ok'] })
            ]
          })
        },
        /* 3 Docker image -> running containers */
        {
          k: 'concept', s: () => ({
            e: [
              blk('df', ...at(-13, 0), 'yellow', 'Dockerfile', { s: 2.0, h: 28, ic: 'log' }),
              blk('im', ...at(-1, 0), 'violet', tl('m2a_img'), { s: 2.2, h: 32, ic: 'box', b: [tl('m2a_immutable')] }),
              blk('c1', ...at(12, -7), 'green', 'Container 1', { s: 2.0, h: 28, ic: 'pod', b: [tl('m2a_running'), 'ok'] }),
              blk('c2', ...at(12, 7), 'green', 'Container 2', { s: 2.0, h: 28, ic: 'pod', b: [tl('m2a_running'), 'ok'] })
            ],
            f: [['df', 'im', 2], ['im', 'c1', 1], ['im', 'c2', 1]]
          })
        },
        /* 4 Amazon ECR */
        {
          k: 'concept', s: () => ({
            e: [
              blk('ci', ...at(-13, 0), 'orange', tl('m2a_build'), { s: 2.0, h: 28, ic: 'gear' }),
              blk('ecr', ...at(0, 0), 'blue', 'Amazon ECR', { s: 2.3, h: 34, ic: 'bucket', b: [tl('m2a_iamScan'), 'ok'] }),
              blk('or', ...at(13, 0), 'green', 'ECS · EKS', { s: 2.1, h: 30, ic: 'pod', b: [tl('m2a_pullImg')] })
            ],
            f: [['ci', 'ecr', 2], ['ecr', 'or', 2]]
          })
        },
        /* 5 Orchestrators: Amazon ECS vs Amazon EKS */
        {
          k: 'tradeoff', s: () => ({
            e: [
              blk('ecr', ...at(-13, 0), 'violet', 'Amazon ECR', { s: 2.0, h: 28, ic: 'bucket' }),
              blk('ecs', ...at(1, -7), 'orange', 'Amazon ECS', { s: 2.2, h: 32, ic: 'svc', b: [tl('m2a_awsNative'), 'ok'] }),
              blk('eks', ...at(1, 7), 'blue', 'Amazon EKS', { s: 2.2, h: 32, ic: 'svc', b: [tl('m2a_k8s')] }),
              blk('cp', ...at(14, 0), 'green', 'EC2 / Fargate', { s: 2.1, h: 30, ic: 'srv', b: [tl('m2a_capacity')] })
            ],
            f: [['ecr', 'ecs', 1], ['ecr', 'eks', 1], ['ecs', 'cp', 1], ['eks', 'cp', 1]]
          })
        },
        /* 6 Summary */
        {
          k: 'summary', s: () => ({
            e: [
              blk('dk', ...at(-14, 0), 'yellow', 'Docker', { s: 1.9, h: 26, ic: 'box', b: [tl('m2a_img')] }),
              blk('ec', ...at(-3, 0), 'violet', 'Amazon ECR', { s: 2.1, h: 30, ic: 'bucket' }),
              sl('cl', 4, -4.0, 6.4, 7.2, 'blue', 'ECS / EKS'),
              on('p1', 7.2, -2.3, 'green', 'Task 1', { ic: 'pod', b: [tl('m2a_running'), 'ok'] }),
              on('p2', 7.2, 1.5, 'green', 'Task 2', { ic: 'pod', b: [tl('m2a_running'), 'ok'] })
            ],
            f: [['dk', 'ec', 2], ['ec', 'p1', 1], ['ec', 'p2', 1]]
          })
        }
      ]
    }
  };
})({ ...H, sl, on, cell }),
/* mod2b */
...(function buildChunkScenes(H) {
  const { node, nodes, pod, blk, cp, users, at, tl } = H;
  const sl = H.sl || ((id, x, y, w, d, c, lb, o = {}) => ({ id, t: 'slab', x, y, w, d, th: o.th || 12, z: o.z || 0, c, lb, lr: o.lr ? 1 : 0, st: o.st || '' }));
  const on = H.on || ((id, x, y, c, lb, o = {}) => blk(id, x, y, c, lb, { z: 12, s: 1.6, h: 27, ...o }));
  const cell = H.cell || ((X, Y, i, j) => [X + 1.4 + j * 2.9, Y + 1.3 + i * 2.6]);

  return {
    serverlessintro: {
      min: 6,
      lvl: 'beg',
      mod: 1,
      steps: [
        /* 1 Beyond managing servers */
        {
          k: 'context',
          s: () => ({
            e: [
              sl('vm', 0, 0, 7.4, 4.8, 'paper', tl('m2b_manageServers')),
              on('ec', 1.9, 2.4, 'orange', 'EC2', { ic: 'srv', b: ['OS'] }),
              on('id', 5.5, 2.4, 'grey', tl('m2b_idleCost'), { ic: 'cal' }),
              sl('sv', 10, -10, 7.4, 4.8, 'blue', tl('m2b_awsManages')),
              on('fn', 13.7, -7.6, 'blue', tl('m2b_yourCode'), { ic: 'fn', s: 1.9, h: 30, b: ['Serverless', 'ok'] })
            ]
          })
        },
        /* 2 Four pillars of AWS serverless */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ct', ...at(0, 0), 'blue', 'Serverless', { s: 2.3, h: 34, ic: 'cloud' }),
              blk('p1', ...at(-12, -9), 'green', tl('m2b_noServers'), { s: 2.0, h: 28, ic: 'gear' }),
              blk('p2', ...at(12, -9), 'orange', tl('m2b_autoScale'), { s: 2.0, h: 28, ic: 'loop' }),
              blk('p3', ...at(-12, 9), 'yellow', tl('m2b_payForUse'), { s: 2.0, h: 28, ic: 'cal' }),
              blk('p4', ...at(12, 9), 'violet', tl('m2b_builtInHA'), { s: 2.0, h: 28, ic: 'shield' })
            ],
            l: [['p1', 'ct'], ['p2', 'ct'], ['p3', 'ct'], ['p4', 'ct']]
          })
        },
        /* 3 Serverless compute options: Lambda & Fargate */
        {
          k: 'concept',
          s: () => ({
            e: [
              sl('c1', 0, 0, 5.4, 4.8, 'orange', 'AWS Lambda'),
              on('b1', 2.7, 2.4, 'orange', tl('m2b_functions'), { ic: 'fn', s: 1.8, h: 30, b: ['events'] }),
              sl('c2', 8.4, -8.4, 5.4, 4.8, 'blue', 'AWS Fargate'),
              on('b2', 11.1, -6.0, 'blue', tl('m2b_containers'), { ic: 'pod', s: 1.8, h: 30, b: ['ECS · EKS'] })
            ]
          })
        },
        /* 4 Spectrum of serverless services */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ap', ...at(-13, 0), 'yellow', 'API Gateway', { s: 2.1, h: 30, ic: 'api' }),
              blk('lm', ...at(-1, 0), 'orange', 'Lambda', { s: 2.2, h: 32, ic: 'fn' }),
              blk('db', ...at(11, -8), 'violet', 'DynamoDB', { s: 2.1, h: 30, ic: 'db' }),
              blk('s3', ...at(11, 8), 'green', 'Amazon S3', { s: 2.1, h: 30, ic: 'bucket' })
            ],
            f: [['ap', 'lm', 2], ['lm', 'db', 1], ['lm', 's3', 1]]
          })
        },
        /* 5 Trade-offs of serverless */
        {
          k: 'tradeoff',
          s: () => ({
            e: [
              sl('bn', 0, 0, 7.6, 4.8, 'green', tl('m2b_benefits')),
              on('g1', 1.9, 2.4, 'green', tl('m2b_noPatch'), { ic: 'check' }),
              on('g2', 5.7, 2.4, 'blue', tl('m2b_fastShip'), { ic: 'gear' }),
              sl('tr', 10, -10, 7.6, 4.8, 'orange', tl('m2b_tradeoffs')),
              on('t1', 11.9, -7.6, 'orange', tl('m2b_lessOsCtrl'), { ic: 'lock' }),
              on('t2', 15.7, -7.6, 'grey', tl('m2b_coldStart'), { ic: 'gauge' })
            ]
          })
        },
        /* 6 Summary: Directory serverless stack */
        {
          k: 'summary',
          s: () => ({
            e: [
              users(4, ...at(-15, 0)),
              blk('ap', ...at(-4, 0), 'yellow', 'API Gateway', { s: 2.0, h: 28, ic: 'api' }),
              blk('cp', ...at(7, 0), 'orange', 'Lambda · Fargate', { s: 2.2, h: 32, ic: 'fn', b: ['ok'] }),
              blk('dt', ...at(18, -7), 'violet', 'DynamoDB', { s: 2.0, h: 28, ic: 'db' }),
              blk('st', ...at(18, 7), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket' })
            ],
            f: [['u', 'ap', 2], ['ap', 'cp', 2], ['cp', 'dt', 1], ['cp', 'st', 1]]
          })
        }
      ]
    },

    fargate: {
      min: 6,
      lvl: 'beg',
      mod: 1,
      steps: [
        /* 1 Containers still need compute */
        {
          k: 'context',
          s: () => ({
            e: [
              blk('or', ...at(-12, 0), 'blue', 'ECS · EKS', { s: 2.2, h: 32, ic: 'svc' }),
              blk('ct', ...at(0, 0), 'orange', tl('m2b_containers'), { s: 2.1, h: 30, ic: 'box' }),
              blk('hs', ...at(12, 0), 'grey', tl('m2b_computeLayer'), { s: 2.2, h: 32, ic: 'srv', b: [tl('m2b_whoManages')] })
            ],
            f: [['or', 'ct', 2], ['ct', 'hs', 2]]
          })
        },
        /* 2 EC2 launch type */
        {
          k: 'problem',
          s: () => ({
            e: [
              sl('cl', 0, 0, 8.6, 5.4, 'orange', tl('m2b_ec2Cluster')),
              on('ec', 2.2, 2.7, 'orange', 'EC2', { ic: 'srv', m: 45, b: [tl('m2b_patchAmi')] }),
              on('t1', 5.2, 1.5, 'blue', tl('m2b_task'), { ic: 'box' }),
              on('t2', 5.2, 3.9, 'blue', tl('m2b_task'), { ic: 'box' }),
              blk('as', ...at(14, 0), 'grey', 'Auto Scaling', { s: 2.0, h: 28, ic: 'loop', b: [tl('m2b_capacityPlan')] })
            ],
            l: [['as', 'cl']]
          })
        },
        /* 3 AWS Fargate serverless container compute */
        {
          k: 'solution',
          s: () => ({
            e: [
              blk('or', ...at(-13, 0), 'blue', 'ECS · EKS', { s: 2.2, h: 32, ic: 'svc' }),
              sl('fg', -1, -3.5, 8.6, 5.8, 'green', 'AWS Fargate'),
              on('p1', 1.4, -0.6, 'green', tl('m2b_taskPod'), { ic: 'pod', s: 1.7, h: 28, b: [tl('m2b_vcpuRam'), 'ok'] }),
              on('p2', 5.2, -0.6, 'blue', tl('m2b_taskPod'), { ic: 'pod', s: 1.7, h: 28, b: [tl('m2b_noEc2Nodes'), 'ok'] })
            ],
            f: [['or', 'p1', 2], ['or', 'p2', 2]]
          })
        },
        /* 4 How Fargate integrates with ECS and EKS */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ec', ...at(-12, -8), 'blue', 'ECS Task', { s: 2.1, h: 30, ic: 'box' }),
              blk('ek', ...at(-12, 8), 'violet', 'EKS Pod', { s: 2.1, h: 30, ic: 'pod' }),
              blk('fg', ...at(1, 0), 'green', 'AWS Fargate', { s: 2.4, h: 36, ic: 'cloud', b: [tl('m2b_isolatedTask'), 'ok'] }),
              blk('er', ...at(13, -8), 'yellow', 'Amazon ECR', { s: 2.0, h: 28, ic: 'bucket', b: [tl('m2b_image')] }),
              blk('im', ...at(13, 8), 'orange', 'IAM Role', { s: 2.0, h: 28, ic: 'shield' })
            ],
            f: [['ec', 'fg', 2], ['ek', 'fg', 2], ['er', 'fg', 1]],
            l: [['im', 'fg']]
          })
        },
        /* 5 EC2 launch type vs Fargate launch type */
        {
          k: 'tradeoff',
          s: () => ({
            e: [
              sl('e1', 0, 0, 7.6, 4.8, 'orange', 'EC2 Launch Type'),
              on('c1', 1.9, 2.4, 'orange', tl('m2b_hostControl'), { ic: 'gear', b: ['GPU · SSH'] }),
              on('c2', 5.7, 2.4, 'grey', tl('m2b_patchOs'), { ic: 'lock' }),
              sl('f1', 10, -10, 7.6, 4.8, 'green', 'Fargate Launch Type'),
              on('d1', 11.9, -7.6, 'green', tl('m2b_zeroHostOps'), { ic: 'check', b: ['ok'] }),
              on('d2', 15.7, -7.6, 'blue', tl('m2b_isolatedTask'), { ic: 'shield' })
            ]
          })
        },
        /* 6 Summary: Directory containers on Fargate */
        {
          k: 'summary',
          s: () => ({
            e: [
              users(4, ...at(-15, 0)),
              blk('lb', ...at(-4, 0), 'yellow', 'ALB', { s: 2.0, h: 28, ic: 'router' }),
              sl('fg', 3, -3.5, 6.2, 5.4, 'green', 'Fargate'),
              on('ap', 6.1, -0.8, 'blue', 'Directory', { ic: 'pod', s: 1.8, h: 30, b: ['ok'] }),
              blk('db', ...at(17, 0), 'violet', 'Amazon RDS', { s: 2.1, h: 30, ic: 'db' })
            ],
            f: [['u', 'lb', 2], ['lb', 'ap', 2], ['ap', 'db', 1]]
          })
        }
      ]
    },

    lambda: {
      min: 7,
      lvl: 'beg',
      mod: 1,
      steps: [
        /* 1 Problem: idling a server for occasional work */
        {
          k: 'context',
          s: () => ({
            e: [
              users(4, ...at(-13, 0)),
              blk('s3', ...at(-1, -7), 'green', 'Amazon S3', { s: 2.1, h: 30, ic: 'bucket', b: [tl('m2b_occasional')] }),
              blk('ec', ...at(-1, 8), 'grey', 'EC2', { s: 2.1, h: 30, ic: 'srv', m: 5, b: [tl('m2b_idleAllDay')] })
            ],
            f: [['u', 's3', 1]],
            l: [['s3', 'ec']]
          })
        },
        /* 2 Solution: AWS Lambda runs code on demand */
        {
          k: 'solution',
          s: () => ({
            e: [
              blk('ev', ...at(-12, 0), 'yellow', tl('m2b_event'), { s: 2.0, h: 28, ic: 'api' }),
              blk('lm', ...at(0, 0), 'orange', 'AWS Lambda', { s: 2.4, h: 36, ic: 'fn', b: [tl('m2b_yourCode'), 'ok'] }),
              blk('ns', ...at(12, 0), 'green', tl('m2b_noServers'), { s: 2.0, h: 28, ic: 'check' })
            ],
            f: [['ev', 'lm', 2]],
            l: [['lm', 'ns']]
          })
        },
        /* 3 S3 event trigger resizing employee photos */
        {
          k: 'concept',
          s: () => ({
            e: [
              users(4, ...at(-15, 0)),
              blk('s1', ...at(-4, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('m2b_upload')] }),
              blk('lm', ...at(7, 0), 'orange', 'Lambda', { s: 2.2, h: 32, ic: 'fn', b: [tl('m2b_resize'), 'ok'] }),
              blk('s2', ...at(18, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('m2b_thumbs')] })
            ],
            f: [['u', 's1', 2], ['s1', 'lm', 2], ['lm', 's2', 2]]
          })
        },
        /* 4 API Gateway trigger for HTTP requests */
        {
          k: 'concept',
          s: () => ({
            e: [
              users(4, ...at(-15, 0)),
              blk('ap', ...at(-4, 0), 'yellow', 'API Gateway', { s: 2.1, h: 30, ic: 'api' }),
              blk('lm', ...at(7, 0), 'orange', 'Lambda', { s: 2.2, h: 32, ic: 'fn', b: [tl('m2b_apiLookup')] }),
              blk('db', ...at(18, 0), 'violet', 'DynamoDB', { s: 2.1, h: 30, ic: 'db' })
            ],
            f: [['u', 'ap', 2], ['ap', 'lm', 2], ['lm', 'db', 2]]
          })
        },
        /* 5 Stateless execution and IAM execution role */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('im', ...at(-2, -10), 'yellow', 'IAM Role', { s: 2.1, h: 30, ic: 'shield', b: [tl('m2b_leastPriv')] }),
              blk('lm', ...at(-2, 2), 'orange', 'AWS Lambda', { s: 2.3, h: 34, ic: 'fn', b: [tl('m2b_stateless')] }),
              blk('cw', ...at(11, -6), 'blue', 'CloudWatch', { s: 2.0, h: 28, ic: 'log' }),
              blk('db', ...at(11, 8), 'violet', 'DynamoDB', { s: 2.0, h: 28, ic: 'db' })
            ],
            f: [['lm', 'cw', 1], ['lm', 'db', 2]],
            l: [['im', 'lm']]
          })
        },
        /* 6 Memory/CPU scaling, timeout limit, and billing */
        {
          k: 'tradeoff',
          s: () => ({
            e: [
              blk('lm', ...at(0, 0), 'orange', 'AWS Lambda', { s: 2.3, h: 34, ic: 'fn' }),
              blk('mc', ...at(-12, -8), 'blue', tl('m2b_memScalesCpu'), { s: 2.1, h: 30, ic: 'gauge' }),
              blk('tm', ...at(12, -8), 'red', tl('m2b_timeoutLimit'), { s: 2.1, h: 30, ic: 'cal', b: [tl('m2b_shortTasks')] }),
              blk('bl', ...at(0, 11), 'green', tl('m2b_payPerReq'), { s: 2.2, h: 32, ic: 'check', b: [tl('m2b_zeroIdle'), 'ok'] })
            ],
            l: [['mc', 'lm'], ['tm', 'lm'], ['bl', 'lm']]
          })
        },
        /* 7 Summary: Directory event-driven jobs on Lambda */
        {
          k: 'summary',
          s: () => ({
            e: [
              blk('ap', ...at(-12, -7), 'yellow', 'API Gateway', { s: 2.0, h: 28, ic: 'api' }),
              blk('l1', ...at(0, -7), 'orange', 'Lambda', { s: 2.1, h: 30, ic: 'fn', b: [tl('m2b_apiLookup')] }),
              blk('db', ...at(12, -7), 'violet', 'DynamoDB', { s: 2.0, h: 28, ic: 'db' }),
              blk('s1', ...at(-12, 8), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('m2b_upload')] }),
              blk('l2', ...at(0, 8), 'orange', 'Lambda', { s: 2.1, h: 30, ic: 'fn', b: [tl('m2b_resize')] }),
              blk('s2', ...at(12, 8), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('m2b_thumbs')] })
            ],
            f: [['ap', 'l1', 2], ['l1', 'db', 1], ['s1', 'l2', 2], ['l2', 's2', 1]]
          })
        }
      ]
    },

    choosecompute: {
      min: 6,
      lvl: 'beg',
      mod: 1,
      steps: [
        /* 1 Four compute choices */
        {
          k: 'context',
          s: () => ({
            e: [
              blk('ec', ...at(-15, 0), 'orange', 'EC2', { s: 2.0, h: 28, ic: 'srv' }),
              blk('cs', ...at(-5, 0), 'blue', 'ECS · EKS', { s: 2.0, h: 28, ic: 'box', b: ['EC2'] }),
              blk('fg', ...at(5, 0), 'green', 'Fargate', { s: 2.0, h: 28, ic: 'pod' }),
              blk('lm', ...at(15, 0), 'yellow', 'Lambda', { s: 2.0, h: 28, ic: 'fn' })
            ]
          })
        },
        /* 2 Three decision criteria */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('wl', ...at(0, 0), 'blue', tl('m2b_workload'), { s: 2.3, h: 34, ic: 'svc' }),
              blk('c1', ...at(-12, -8), 'orange', tl('m2b_ctrlVsOps'), { s: 2.1, h: 30, ic: 'gear' }),
              blk('c2', ...at(12, -8), 'violet', tl('m2b_trafficShape'), { s: 2.1, h: 30, ic: 'gauge' }),
              blk('c3', ...at(0, 11), 'green', tl('m2b_packaging'), { s: 2.1, h: 30, ic: 'box' })
            ],
            l: [['c1', 'wl'], ['c2', 'wl'], ['c3', 'wl']]
          })
        },
        /* 3 When to pick EC2 or ECS/EKS on EC2 */
        {
          k: 'concept',
          s: () => ({
            e: [
              sl('s1', 0, 0, 6.4, 4.8, 'orange', 'Amazon EC2'),
              on('b1', 3.2, 2.4, 'orange', tl('m2b_fullOsCtrl'), { ic: 'srv', s: 1.8, h: 30, b: [tl('m2b_legacyGpu')] }),
              sl('s2', 9, -9, 6.8, 4.8, 'blue', 'ECS / EKS on EC2'),
              on('b2', 12.4, -6.6, 'blue', tl('m2b_densePacking'), { ic: 'box', s: 1.8, h: 30, b: [tl('m2b_steadyLoad')] })
            ]
          })
        },
        /* 4 When to pick Fargate or Lambda */
        {
          k: 'concept',
          s: () => ({
            e: [
              sl('s1', 0, 0, 6.4, 4.8, 'green', 'AWS Fargate'),
              on('b1', 3.2, 2.4, 'green', tl('m2b_longRunning'), { ic: 'pod', s: 1.8, h: 30, b: [tl('m2b_noNodeOps')] }),
              sl('s2', 9, -9, 6.4, 4.8, 'yellow', 'AWS Lambda'),
              on('b2', 12.2, -6.6, 'yellow', tl('m2b_eventDriven'), { ic: 'fn', s: 1.8, h: 30, b: [tl('m2b_scaleToZero')] })
            ]
          })
        },
        /* 5 Worked example: Employee Directory workloads */
        {
          k: 'solution',
          s: () => ({
            e: [
              users(4, ...at(-15, -6)),
              blk('fg', ...at(-3, -6), 'green', 'Fargate', { s: 2.1, h: 30, ic: 'pod', b: [tl('m2b_webApi'), 'ok'] }),
              blk('db', ...at(10, -6), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db' }),
              blk('s3', ...at(-15, 8), 'blue', 'S3', { s: 2.0, h: 28, ic: 'bucket' }),
              blk('lm', ...at(-3, 8), 'yellow', 'Lambda', { s: 2.1, h: 30, ic: 'fn', b: [tl('m2b_photoJob'), 'ok'] }),
              blk('ec', ...at(10, 8), 'orange', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: [tl('m2b_legacySync')] })
            ],
            f: [['u', 'fg', 2], ['fg', 'db', 1], ['s3', 'lm', 2]]
          })
        },
        /* 6 Summary: compute continuum */
        {
          k: 'summary',
          s: () => ({
            e: [
              blk('ec', ...at(-15, 0), 'orange', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: [tl('m2b_moreCtrl')] }),
              blk('cs', ...at(-5, 0), 'blue', 'ECS · EKS', { s: 2.0, h: 28, ic: 'box' }),
              blk('fg', ...at(5, 0), 'green', 'Fargate', { s: 2.0, h: 28, ic: 'pod' }),
              blk('lm', ...at(15, 0), 'yellow', 'Lambda', { s: 2.0, h: 28, ic: 'fn', b: [tl('m2b_lessOps'), 'ok'] })
            ],
            l: [['ec', 'cs'], ['cs', 'fg'], ['fg', 'lm']]
          })
        }
      ]
    }
  };
})({ ...H, sl, on, cell }),
/* mod3 */
...(function buildChunkScenes(H) {
  const { node, nodes, pod, blk, cp, users, at, tl, sl, on, cell } = H;
  return {
    netintro: {
      min: 7, lvl: 'beg', mod: 2, steps: [
        /* 1 Addresses and ports connect the Employee Directory */
        { k: 'context', s: () => ({
          e: [
            users(4, ...at(-15, 0)),
            blk('ec', ...at(-1, 0), 'blue', 'EC2', { s: 2.2, h: 32, ic: 'srv', b: ['10.0.1.12 :443'] }),
            blk('db', ...at(13, 0), 'violet', 'RDS', { s: 2.2, h: 32, ic: 'db', b: ['10.0.2.20 :5432'] })
          ],
          f: [['u', 'ec', 2], ['ec', 'db', 1]]
        }) },
        /* 2 IPv4 addresses and CIDR blocks (/16 and /24) */
        { k: 'concept', s: () => ({
          e: [
            sl('v16', -2, -4.5, 11.2, 6.6, 'blue', '10.0.0.0/16'),
            sl('s1', -1.1, -3.3, 4.4, 4.4, 'green', '10.0.1.0/24', { z: 12, th: 8 }),
            on('h1', 1.1, -1.1, 'blue', '.12', { z: 20, ic: 'srv', s: 1.5, h: 24 }),
            sl('s2', 4.0, -3.3, 4.4, 4.4, 'orange', '10.0.2.0/24', { z: 12, th: 8 }),
            on('h2', 6.2, -1.1, 'violet', '.20', { z: 20, ic: 'db', s: 1.5, h: 24 })
          ]
        }) },
        /* 3 Public IPv4 vs private RFC 1918 ranges */
        { k: 'concept', s: () => ({
          e: [
            blk('pub', ...at(-12, 0), 'yellow', tl('m3_publicIp'), { s: 2.2, h: 32, ic: 'globe', b: ['203.0.113.10'] }),
            sl('pv', 0, -3.5, 9.6, 5.2, 'blue', tl('m3_privateIp')),
            on('r1', 1.7, -0.9, 'blue', '10.0/8', { ic: 'lock', s: 1.6, h: 26 }),
            on('r2', 4.8, -0.9, 'green', '172.16/12', { ic: 'lock', s: 1.6, h: 26 }),
            on('r3', 7.9, -0.9, 'orange', '192.168/16', { ic: 'lock', s: 1.6, h: 26 })
          ]
        }) },
        /* 4 TCP reliable delivery vs UDP low-overhead delivery */
        { k: 'concept', s: () => ({
          e: [
            blk('cl', ...at(-13, 0), 'paper', tl('m3_app'), { s: 2.1, h: 30, ic: 'web' }),
            blk('tc', ...at(0, -8), 'blue', 'TCP', { s: 2.2, h: 32, ic: 'check', b: [tl('m3_reliable')] }),
            blk('ud', ...at(0, 8), 'orange', 'UDP', { s: 2.2, h: 32, ic: 'gauge', b: [tl('m3_fastLowOh')] }),
            blk('sv', ...at(13, 0), 'green', tl('m3_server'), { s: 2.1, h: 30, ic: 'srv' })
          ],
          f: [['cl', 'tc', 2], ['tc', 'sv', 2], ['cl', 'ud', 1], ['ud', 'sv', 1]]
        }) },
        /* 5 Ports direct packets to the right service on a host */
        { k: 'concept', s: () => ({
          e: [
            blk('rq', ...at(-14, 0), 'paper', tl('m3_request'), { s: 2.0, h: 28, ic: 'globe' }),
            sl('ec', -2, -4.2, 9.8, 6.8, 'blue', '10.0.1.12'),
            on('p1', 0.4, -1.8, 'green', ':443', { ic: 'lock', b: ['HTTPS'] }),
            on('p2', 5.2, -1.8, 'orange', ':22', { ic: 'term', b: ['SSH'] }),
            on('p3', 2.8, 1.1, 'violet', ':5432', { ic: 'db', b: ['Postgres'] })
          ],
          f: [['rq', 'p1', 2]]
        }) },
        /* 6 Problem & trade-off: flat shared network vs isolated virtual network */
        { k: 'problem', s: () => ({
          e: [
            blk('at', ...at(-14, -7), 'red', tl('m3_attacker'), { s: 2.0, h: 28, ic: 'bug' }),
            blk('db1', ...at(-2, -7), 'grey', 'RDS', { s: 2.0, h: 28, ic: 'db', b: [tl('m3_exposed'), 'bad'] }),
            sl('vp', 0, 2, 8.6, 5.2, 'blue', 'VPC 10.0.0.0/16'),
            on('ec', 2.2, 4.6, 'blue', 'EC2', { ic: 'srv', b: ['SG'] }),
            on('db2', 6.4, 4.6, 'green', 'RDS', { ic: 'db', b: [tl('m3_isolated'), 'ok'] })
          ],
          f: [['at', 'db1', 2, 'bad']]
        }) },
        /* 7 Summary: addressing, ports, and isolation for Employee Directory */
        { k: 'summary', s: () => ({
          e: [
            users(4, ...at(-15, 0)),
            sl('vp', -2, -3.5, 9.6, 5.8, 'blue', '10.0.0.0/16'),
            on('ec', 0.5, -0.6, 'blue', 'EC2', { ic: 'srv', b: [':443'] }),
            on('db', 5.3, -0.6, 'violet', 'RDS', { ic: 'db', b: [':5432'] })
          ],
          f: [['u', 'ec', 2], ['ec', 'db', 1]]
        }) }
      ]
    },

    vpc: {
      min: 7, lvl: 'beg', mod: 2, steps: [
        /* 1 Amazon VPC is Regional and logically isolated */
        { k: 'context', s: () => ({
          e: [
            sl('rg', -2, -5, 11.4, 7.6, 'paper', 'Region', { lr: 1 }),
            sl('vp', -0.8, -3.6, 8.8, 5.2, 'blue', 'VPC 10.0.0.0/16', { z: 12, th: 8 }),
            on('ec', 1.6, -1.0, 'blue', 'EC2', { z: 20, ic: 'srv' }),
            on('db', 5.6, -1.0, 'violet', 'RDS', { z: 20, ic: 'db' })
          ],
          l: [['ec', 'db']]
        }) },
        /* 2 Subnets live in one Availability Zone each */
        { k: 'concept', s: () => ({
          e: [
            sl('vp', -2, -5, 12.6, 7.8, 'paper', 'VPC 10.0.0.0/16', { lr: 1 }),
            sl('a1', -1.0, -3.6, 4.8, 5.2, 'blue', 'AZ 1 · 10.0.1.0/24', { z: 12, th: 8 }),
            on('w1', 1.4, -1.0, 'blue', 'EC2', { z: 20, ic: 'srv' }),
            sl('a2', 4.8, -3.6, 4.8, 5.2, 'green', 'AZ 2 · 10.0.2.0/24', { z: 12, th: 8 }),
            on('w2', 7.2, -1.0, 'green', 'EC2', { z: 20, ic: 'srv' })
          ]
        }) },
        /* 3 AWS reserves 5 IP addresses in every IPv4 subnet */
        { k: 'concept', s: () => ({
          e: [
            sl('sn', -1, -3.5, 10.6, 5.8, 'blue', '10.0.1.0/24'),
            on('rsv', 1.6, -0.6, 'orange', tl('m3_reserved5'), { ic: 'lock', s: 1.8, h: 28, b: ['.0 .1 .2 .3 .255'] }),
            on('use', 6.8, -0.6, 'green', tl('m3_usable251'), { ic: 'srv', s: 1.8, h: 28, b: ['.4 – .254', 'ok'] })
          ]
        }) },
        /* 4 Public subnets vs private subnets */
        { k: 'concept', s: () => ({
          e: [
            users(4, ...at(-15, -2)),
            sl('vp', -2, -5, 11.4, 6.8, 'paper', 'VPC'),
            sl('pb', -1.0, -3.8, 4.2, 4.4, 'green', tl('m3_publicSub'), { z: 12, th: 8 }),
            on('ec', 1.1, -1.6, 'blue', 'EC2', { z: 20, ic: 'web' }),
            sl('pv', 4.2, -3.8, 4.2, 4.4, 'violet', tl('m3_privateSub'), { z: 12, th: 8 }),
            on('db', 6.3, -1.6, 'violet', 'RDS', { z: 20, ic: 'db', b: [tl('m3_isolated')] })
          ],
          f: [['u', 'ec', 2], ['ec', 'db', 1]]
        }) },
        /* 5 Internet Gateway connects a VPC to the internet */
        { k: 'concept', s: () => ({
          e: [
            users(4, ...at(-15, 0)),
            blk('igw', ...at(-4, 0), 'yellow', 'IGW', { s: 2.1, h: 30, ic: 'router', b: ['1-to-1 NAT'] }),
            sl('pb', 2, -3.5, 6.4, 5.4, 'green', tl('m3_publicSub')),
            on('ec', 5.2, -0.8, 'blue', 'EC2', { ic: 'srv', b: ['Public IP', 'ok'] })
          ],
          f: [['u', 'igw', 2], ['igw', 'ec', 2]]
        }) },
        /* 6 NAT Gateway lives in a public subnet for private outbound internet */
        { k: 'solution', s: () => ({
          e: [
            sl('pv', -8, 1, 5.2, 4.8, 'violet', tl('m3_privateSub')),
            on('app', -5.4, 3.4, 'blue', 'App', { ic: 'srv' }),
            sl('pb', 1, -5, 5.6, 5.2, 'green', tl('m3_publicSub')),
            on('nat', 3.8, -2.4, 'orange', 'NAT GW', { ic: 'router', b: ['Elastic IP'] }),
            blk('igw', ...at(17, -1), 'yellow', 'IGW', { s: 2.0, h: 28, ic: 'globe' })
          ],
          f: [['app', 'nat', 2], ['nat', 'igw', 2]]
        }) },
        /* 7 Summary: VPC, AZ subnets, IGW, and NAT Gateway */
        { k: 'summary', s: () => ({
          e: [
            users(4, ...at(-16, -1)),
            blk('igw', ...at(-6, -1), 'yellow', 'IGW', { s: 1.9, h: 26, ic: 'globe' }),
            sl('pb', 0, -4.5, 5.0, 5.0, 'green', tl('m3_publicSub')),
            on('web', 2.5, -2.0, 'blue', 'Web', { ic: 'web' }),
            sl('pv', 8, -4.5, 5.0, 5.0, 'violet', tl('m3_privateSub')),
            on('db', 10.5, -2.0, 'violet', 'RDS', { ic: 'db' })
          ],
          f: [['u', 'igw', 2], ['igw', 'web', 2], ['web', 'db', 1]]
        }) }
      ]
    },

    routing: {
      min: 7, lvl: 'beg', mod: 2, steps: [
        /* 1 Route tables pair destination CIDRs with targets */
        { k: 'context', s: () => ({
          e: [
            blk('ec', ...at(-13, 0), 'blue', 'EC2', { s: 2.1, h: 30, ic: 'srv' }),
            blk('rt', ...at(-1, 0), 'yellow', tl('m3_routeTable'), { s: 2.3, h: 34, ic: 'router', b: ['CIDR → Target'] }),
            blk('t1', ...at(12, -8), 'green', 'igw-*', { s: 2.0, h: 28, ic: 'globe' }),
            blk('t2', ...at(12, 8), 'violet', 'local', { s: 2.0, h: 28, ic: 'link' })
          ],
          f: [['ec', 'rt', 2], ['rt', 't1', 1], ['rt', 't2', 1]]
        }) },
        /* 2 Mandatory local route enables intra-VPC communication */
        { k: 'concept', s: () => ({
          e: [
            sl('vp', -2, -4.5, 11.4, 6.8, 'paper', 'VPC 10.0.0.0/16'),
            on('s1', 0.8, -1.1, 'blue', '10.0.1/24', { ic: 'srv', s: 1.7, h: 28 }),
            on('rt', 4.6, -1.1, 'yellow', 'local', { ic: 'router', s: 1.7, h: 28, b: ['10.0.0.0/16'] }),
            on('s2', 8.4, -1.1, 'green', '10.0.2/24', { ic: 'db', s: 1.7, h: 28 })
          ],
          f: [['s1', 'rt', 2], ['rt', 's2', 2]]
        }) },
        /* 3 Main route table vs custom route tables */
        { k: 'concept', s: () => ({
          e: [
            blk('mn', ...at(-10, -7), 'orange', tl('m3_mainRt'), { s: 2.1, h: 30, ic: 'router', b: [tl('m3_implicit')] }),
            blk('s3', ...at(4, -7), 'paper', 'Subnet C', { s: 2.0, h: 28, ic: 'box' }),
            blk('cu', ...at(-10, 7), 'green', tl('m3_customRt'), { s: 2.1, h: 30, ic: 'router', b: [tl('m3_explicit'), 'ok'] }),
            blk('s1', ...at(4, 7), 'blue', tl('m3_publicSub'), { s: 2.0, h: 28, ic: 'web' })
          ],
          f: [['mn', 's3', 1], ['cu', 's1', 2]]
        }) },
        /* 4 Subnet associations: 1 table per subnet, many subnets per table */
        { k: 'concept', s: () => ({
          e: [
            blk('rt', ...at(-11, 0), 'yellow', tl('m3_publicRt'), { s: 2.2, h: 32, ic: 'router', b: ['0/0 → igw-*'] }),
            blk('s1', ...at(5, -7), 'green', 'Pub AZ 1', { s: 2.0, h: 28, ic: 'srv', b: [tl('m3_explicit')] }),
            blk('s2', ...at(5, 7), 'green', 'Pub AZ 2', { s: 2.0, h: 28, ic: 'srv', b: [tl('m3_explicit')] })
          ],
          l: [['rt', 's1'], ['rt', 's2']]
        }) },
        /* 5 Longest-prefix match picks the most specific CIDR */
        { k: 'concept', s: () => ({
          e: [
            blk('pk', ...at(-13, 0), 'blue', '10.0.2.20', { s: 2.1, h: 30, ic: 'api' }),
            blk('r1', ...at(1, -8), 'green', '/16 → local', { s: 2.2, h: 32, ic: 'check', b: [tl('m3_wins'), 'ok'] }),
            blk('r2', ...at(1, 8), 'grey', '/0 → igw-*', { s: 2.1, h: 30, ic: 'globe', b: [tl('m3_broader')] }),
            blk('db', ...at(14, -8), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db' })
          ],
          f: [['pk', 'r1', 2], ['r1', 'db', 2]]
        }) },
        /* 6 Route to igw-* (makes a subnet public) vs route to nat-* */
        { k: 'concept', s: () => ({
          e: [
            sl('pb', -5, -7, 5.4, 4.4, 'green', tl('m3_publicRt')),
            on('ri', -2.3, -4.8, 'green', '0.0.0.0/0', { ic: 'router', b: ['→ igw-*'] }),
            blk('igw', ...at(12, -6), 'yellow', 'igw-*', { s: 2.0, h: 28, ic: 'globe' }),
            sl('pv', -5, 2, 5.4, 4.4, 'violet', tl('m3_privateRt')),
            on('rn', -2.3, 4.2, 'orange', '0.0.0.0/0', { ic: 'router', b: ['→ nat-*'] }),
            blk('nat', ...at(12, 5), 'orange', 'nat-*', { s: 2.0, h: 28, ic: 'router' })
          ],
          f: [['ri', 'igw', 2], ['rn', 'nat', 2]]
        }) },
        /* 7 Summary: public route, private route, and local route working together */
        { k: 'summary', s: () => ({
          e: [
            blk('igw', ...at(-14, -6), 'yellow', 'igw-*', { s: 2.0, h: 28, ic: 'globe' }),
            blk('nat', ...at(-1, -6), 'orange', 'nat-*', { s: 2.0, h: 28, ic: 'router' }),
            blk('pb', ...at(-1, 6), 'green', tl('m3_publicSub'), { s: 2.1, h: 30, ic: 'web', b: ['→ igw-*'] }),
            blk('pv', ...at(13, 6), 'violet', tl('m3_privateSub'), { s: 2.1, h: 30, ic: 'db', b: ['→ nat-*'] })
          ],
          f: [['igw', 'pb', 2], ['pv', 'nat', 1], ['nat', 'igw', 1], ['pb', 'pv', 1]]
        }) }
      ]
    },

    vpcsecurity: {
      min: 11, lvl: 'beg', mod: 2, steps: [
        /* 1 Two virtual firewalls in Amazon VPC: NACL and Security Group */
        { k: 'context', s: () => ({
          e: [
            users(4, ...at(-16, 0)),
            sl('vp', -2, -4, 11.8, 6.2, 'blue', 'VPC'),
            on('na', 0.2, -0.9, 'orange', 'NACL', { ic: 'shield', b: [tl('m3_subnetEdge')] }),
            on('sg', 4.1, -0.9, 'yellow', 'SG', { ic: 'lock', b: ['ENI'] }),
            on('ec', 8.0, -0.9, 'blue', 'EC2', { ic: 'srv' })
          ],
          f: [['u', 'na', 2], ['na', 'sg', 2], ['sg', 'ec', 2]]
        }) },
        /* 2 Security Groups operate at the ENI/instance level with allow rules only */
        { k: 'concept', s: () => ({
          e: [
            blk('u', ...at(-15, 0), 'paper', tl('m3_request'), { s: 1.9, h: 26, ic: 'globe' }),
            sl('sn', -3, -4, 9.6, 6.2, 'paper', tl('m3_publicSub')),
            on('sg', -0.2, -0.9, 'yellow', 'WebSG', { ic: 'shield', b: [':443 Allow'] }),
            on('ec', 4.2, -0.9, 'blue', 'EC2 ENI', { ic: 'srv', b: [tl('m3_allowOnly'), 'ok'] })
          ],
          f: [['u', 'sg', 2], ['sg', 'ec', 2]]
        }) },
        /* 3 Security Groups are stateful: allowed inbound automatically permits return traffic */
        { k: 'concept', s: () => ({
          e: [
            users(4, ...at(-14, 0)),
            blk('sg', ...at(-1, 0), 'yellow', 'WebSG', { s: 2.2, h: 32, ic: 'shield', b: [tl('m3_stateful')] }),
            blk('ec', ...at(12, 0), 'blue', 'EC2', { s: 2.2, h: 32, ic: 'srv', b: [':443'] })
          ],
          f: [['u', 'sg', 2, 'hc'], ['sg', 'ec', 2, 'hc']]
        }) },
        /* 4 Network ACLs sit at the subnet boundary with numbered allow and deny rules */
        { k: 'concept', s: () => ({
          e: [
            blk('at', ...at(-14, -7), 'red', tl('m3_attacker'), { s: 1.9, h: 26, ic: 'bug' }),
            blk('u', ...at(-14, 7), 'paper', tl('m3_users'), { s: 1.9, h: 26, ic: 'user' }),
            sl('sn', -2, -4.5, 9.4, 6.8, 'orange', 'NACL'),
            on('r1', 0.4, -2.1, 'red', '#100 Deny', { ic: 'lock', b: ['Bad IP'] }),
            on('r2', 0.4, 0.8, 'green', '#200 Allow', { ic: 'check', b: [':443'] }),
            on('ec', 5.2, -0.7, 'blue', 'EC2', { ic: 'srv' })
          ],
          f: [['at', 'r1', 2, 'bad'], ['u', 'r2', 2], ['r2', 'ec', 2]]
        }) },
        /* 5 Network ACLs are stateless: return traffic needs an explicit outbound rule */
        { k: 'tradeoff', s: () => ({
          e: [
            blk('cl', ...at(-14, 0), 'paper', tl('m3_users'), { s: 2.0, h: 28, ic: 'user' }),
            blk('in', ...at(-1, -7), 'green', 'In :443', { s: 2.1, h: 30, ic: 'shield', b: [tl('m3_stateless')] }),
            blk('ot', ...at(-1, 7), 'orange', 'Out 1024+', { s: 2.1, h: 30, ic: 'shield', b: [tl('m3_explicitRule')] }),
            blk('ec', ...at(12, 0), 'blue', 'EC2', { s: 2.1, h: 30, ic: 'srv' })
          ],
          f: [['cl', 'in', 2], ['in', 'ec', 2], ['ec', 'ot', 2], ['ot', 'cl', 2]]
        }) },
        /* 6 Defense in depth: private subnet + NACL + chained Security Groups */
        { k: 'concept', s: () => ({
          e: [
            users(4, ...at(-16, 0)),
            sl('pb', -5, -4, 5.0, 5.2, 'green', tl('m3_publicSub')),
            on('web', -2.5, -1.4, 'blue', 'EC2', { ic: 'srv', b: ['WebSG :443'] }),
            sl('pv', 4, -4, 5.2, 5.2, 'violet', tl('m3_privateSub')),
            on('db', 6.6, -1.4, 'violet', 'RDS', { ic: 'db', b: ['DBSG ← WebSG'] })
          ],
          f: [['u', 'web', 2], ['web', 'db', 2]]
        }) },
        /* 7 Demo 1 of 4: create custom VPC and public/private subnets */
        { k: 'solution', cmd: 'aws ec2 create-vpc --cidr-block 10.0.0.0/16', s: () => ({
          e: [
            sl('vp', -2, -4.5, 11.4, 6.8, 'blue', 'VPC 10.0.0.0/16', { st: 'new' }),
            sl('pb', -1.0, -3.3, 4.4, 4.4, 'green', '10.0.1.0/24', { z: 12, th: 8 }),
            on('p1', 1.2, -1.1, 'green', tl('m3_publicSub'), { z: 20, ic: 'web', s: 1.5, h: 24 }),
            sl('pv', 4.2, -3.3, 4.4, 4.4, 'violet', '10.0.2.0/24', { z: 12, th: 8 }),
            on('p2', 6.4, -1.1, 'violet', tl('m3_privateSub'), { z: 20, ic: 'db', s: 1.5, h: 24 })
          ]
        }) },
        /* 8 Demo 2 of 4: attach IGW and route public subnet to igw-* */
        { k: 'solution', cmd: 'aws ec2 create-route --route-table-id rtb-0123456789abcdef0 --destination-cidr-block 0.0.0.0/0 --gateway-id igw-0123456789abcdef0', s: () => ({
          e: [
            blk('igw', ...at(-14, -4), 'yellow', 'IGW', { s: 2.0, h: 28, ic: 'globe' }),
            blk('rt', ...at(-2, -4), 'green', tl('m3_publicRt'), { s: 2.1, h: 30, ic: 'router', b: ['0/0 → igw-*'] }),
            blk('pb', ...at(11, -4), 'green', '10.0.1/24', { s: 2.0, h: 28, ic: 'web', b: [tl('m3_publicSub'), 'ok'] }),
            blk('pv', ...at(11, 7), 'violet', '10.0.2/24', { s: 2.0, h: 28, ic: 'db', b: [tl('m3_privateSub')] })
          ],
          f: [['pb', 'rt', 1], ['rt', 'igw', 2]]
        }) },
        /* 9 Demo 3 of 4: create WebSG and DBSG allowing chained access */
        { k: 'solution', cmd: 'aws ec2 authorize-security-group-ingress --group-id sg-0db123456789abcde --protocol tcp --port 5432 --source-group sg-0web123456789abcd', s: () => ({
          e: [
            users(4, ...at(-15, 0)),
            blk('ws', ...at(-3, 0), 'yellow', 'WebSG', { s: 2.1, h: 30, ic: 'shield', b: [':443 ← 0/0', 'ok'] }),
            blk('ds', ...at(11, 0), 'orange', 'DBSG', { s: 2.1, h: 30, ic: 'lock', b: [':5432 ← WebSG', 'ok'] })
          ],
          f: [['u', 'ws', 2], ['ws', 'ds', 2]]
        }) },
        /* 10 Demo 4 of 4: relaunch Employee Directory into custom VPC with subnets and SGs */
        { k: 'summary', cmd: 'aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --subnet-id subnet-0pub123456789abcd --security-group-ids sg-0web123456789abcd', s: () => ({
          e: [
            users(4, ...at(-16, 0)),
            blk('igw', ...at(-7, 0), 'yellow', 'IGW', { s: 1.9, h: 26, ic: 'globe' }),
            sl('pb', -1, -4, 4.8, 5.0, 'green', tl('m3_publicSub')),
            on('ec', 1.4, -1.5, 'blue', 'EC2', { ic: 'srv', b: ['WebSG', 'ok'] }),
            sl('pv', 7, -4, 4.8, 5.0, 'violet', tl('m3_privateSub')),
            on('db', 9.4, -1.5, 'violet', 'RDS', { ic: 'db', b: ['DBSG', 'ok'] })
          ],
          f: [['u', 'igw', 2], ['igw', 'ec', 2], ['ec', 'db', 2]]
        }) }
      ]
    }
  };
})({ ...H, sl, on, cell }),
/* mod4 */
...(function buildChunkScenes(H) {
  const { node, nodes, pod, blk, cp, users, at, tl } = H;
  const sl = H.sl || ((id, x, y, w, d, c, lb, o = {}) => ({ id, t: 'slab', x, y, w, d, th: o.th || 12, z: o.z || 0, c, lb, lr: o.lr ? 1 : 0, st: o.st || '' }));
  const on = H.on || ((id, x, y, c, lb, o = {}) => blk(id, x, y, c, lb, { z: 12, s: 1.6, h: 27, ...o }));
  const cell = H.cell || ((X, Y, i, j) => [X + 1.4 + j * 2.9, Y + 1.3 + i * 2.6]);

  return {
    /* ==================== 1. storagetypes ==================== */
    storagetypes: {
      min: 6, lvl: 'beg', mod: 3, steps: [
        /* 1 One app, three different storage needs */
        { k: 'context', s: () => ({ e: [
          blk('app', ...at(-12, 0), 'blue', tl('m4_dirApp'), { s: 2.2, h: 32, ic: 'srv' }),
          blk('bl', ...at(8, -11), 'orange', tl('m4_blockDisk'), { s: 2.0, h: 28, ic: 'box', b: ['OS · DB'] }),
          blk('fl', ...at(12, 0), 'yellow', tl('m4_sharedDir'), { s: 2.0, h: 28, ic: 'log', b: [tl('m4_folders')] }),
          blk('ob', ...at(8, 11), 'green', tl('m4_photos'), { s: 2.0, h: 28, ic: 'bucket', b: ['HTTP'] })
        ], f: [['app', 'bl', 2], ['app', 'fl', 1], ['app', 'ob', 2]] }) },

        /* 2 File storage: folders and shared paths */
        { k: 'concept', s: () => ({ e: [
          blk('s1', ...at(-13, -7), 'blue', 'EC2 1', { s: 2.0, h: 28, ic: 'srv' }),
          blk('s2', ...at(-13, 7), 'blue', 'EC2 2', { s: 2.0, h: 28, ic: 'srv' }),
          sl('fs', 0, -4, 8.2, 5.6, 'yellow', tl('m4_fileStorage')),
          on('d1', 2.0, -1.2, 'paper', '/staff/', { ic: 'log', b: ['NFS · SMB'] }),
          on('d2', 6.2, -1.2, 'green', 'list.csv', { ic: 'log' })
        ], f: [['s1', 'd1', 2], ['s2', 'd1', 2]], l: [['d1', 'd2']] }) },

        /* 3 Block storage: fixed-size raw blocks */
        { k: 'concept', s: () => ({ e: [
          blk('ec', ...at(-12, 0), 'blue', 'EC2', { s: 2.1, h: 30, ic: 'srv', b: [tl('m4_osFormats')] }),
          sl('bv', 0, -3, 8.2, 5.2, 'orange', tl('m4_blockStorage')),
          on('b1', 2.0, -0.4, 'paper', 'Block 01', { ic: 'box' }),
          on('b2', 6.2, -0.4, 'paper', 'Block 02', { ic: 'box', b: [tl('m4_fastUpdate')] })
        ], f: [['ec', 'b1', 2], ['ec', 'b2', 1]] }) },

        /* 4 Object storage: buckets, keys, and HTTP */
        { k: 'concept', s: () => ({ e: [
          blk('ap', ...at(-13, 0), 'blue', tl('m4_app'), { s: 2.1, h: 30, ic: 'web', b: ['GET · PUT'] }),
          sl('bk', 0, -3.5, 8.4, 5.4, 'green', tl('m4_objectStorage')),
          on('o1', 2.1, -0.8, 'paper', 'ana.jpg', { ic: 'bucket', b: [tl('m4_keyMeta')] }),
          on('o2', 6.3, -0.8, 'paper', 'v2.jpg', { ic: 'box', b: [tl('m4_fullReplace')] })
        ], f: [['ap', 'o1', 2]], l: [['o1', 'o2']] }) },

        /* 5 Trade-off: update style, sharing, and scale */
        { k: 'tradeoff', s: () => ({ e: [
          blk('b', ...at(-13, 0), 'orange', tl('m4_block'), { s: 2.2, h: 32, ic: 'box', b: [tl('m4_inPlace')] }),
          blk('f', ...at(0, 0), 'yellow', tl('m4_file'), { s: 2.2, h: 32, ic: 'log', b: [tl('m4_sharedPosix')] }),
          blk('o', ...at(13, 0), 'green', tl('m4_object'), { s: 2.2, h: 32, ic: 'bucket', b: [tl('m4_webScale')] })
        ] }) },

        /* 6 Summary: AWS storage services by paradigm */
        { k: 'summary', s: () => ({ e: [
          blk('ap', ...at(-14, 0), 'blue', tl('m4_dirApp'), { s: 2.1, h: 30, ic: 'web' }),
          blk('eb', ...at(8, -12), 'orange', 'EBS · Inst.', { s: 2.0, h: 28, ic: 'box', b: [tl('m4_block')] }),
          blk('ef', ...at(13, 0), 'yellow', 'EFS · FSx', { s: 2.0, h: 28, ic: 'log', b: [tl('m4_file')] }),
          blk('s3', ...at(8, 12), 'green', 'Amazon S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('m4_object')] })
        ], f: [['ap', 'eb', 2], ['ap', 'ef', 1], ['ap', 's3', 2]] }) }
      ]
    },

    /* ==================== 2. filestorage ==================== */
    filestorage: {
      min: 7, lvl: 'beg', mod: 3, steps: [
        /* 1 Shared files needed across multiple AZs */
        { k: 'context', s: () => ({ e: [
          sl('z1', -8, -4, 4.8, 4.4, 'blue', 'AZ 1'),
          on('e1', -5.6, -1.8, 'blue', 'EC2', { ic: 'srv' }),
          sl('z2', -1, 3, 4.8, 4.4, 'blue', 'AZ 2'),
          on('e2', 1.4, 5.2, 'blue', 'EC2', { ic: 'srv' }),
          blk('sh', ...at(12, 0), 'yellow', tl('m4_sharedFiles'), { s: 2.2, h: 32, ic: 'log', b: [tl('m4_syncNeeded')] })
        ], f: [['e1', 'sh', 1], ['e2', 'sh', 1]] }) },

        /* 2 Amazon EFS: serverless elastic NFS across compute */
        { k: 'concept', s: () => ({ e: [
          blk('ec', ...at(-13, -10), 'blue', 'EC2', { s: 1.9, h: 28, ic: 'srv' }),
          blk('ct', ...at(-13, 0), 'orange', 'ECS · EKS', { s: 1.9, h: 28, ic: 'pod' }),
          blk('fn', ...at(-13, 10), 'violet', 'Lambda', { s: 1.9, h: 28, ic: 'fn' }),
          sl('ef', 2, -4, 7.6, 5.8, 'green', 'Amazon EFS'),
          on('nf', 5.8, -1.1, 'green', 'NFSv4', { s: 1.9, h: 30, ic: 'log', b: [tl('m4_elasticMultiAz'), 'ok'] })
        ], f: [['ec', 'nf', 2], ['ct', 'nf', 2], ['fn', 'nf', 1]] }) },

        /* 3 Mount targets inside VPC subnets per AZ */
        { k: 'concept', s: () => ({ e: [
          sl('vp', -6, -3, 10.2, 12.2, 'paper', 'Amazon VPC', { lr: 1 }),
          sl('z1', -5, -2, 8.2, 4.4, 'blue', 'AZ 1', { z: 12, th: 8 }),
          blk('e1', -3.0, 0.2, 'blue', 'EC2', { z: 20, s: 1.6, h: 26, ic: 'srv' }),
          blk('m1', 1.2, 0.2, 'yellow', tl('m4_mountTarget'), { z: 20, s: 1.6, h: 26, ic: 'link', b: ['2049'] }),
          sl('z2', -5, 4.0, 8.2, 4.4, 'blue', 'AZ 2', { z: 12, th: 8 }),
          blk('e2', -3.0, 6.2, 'blue', 'EC2', { z: 20, s: 1.6, h: 26, ic: 'srv' }),
          blk('m2', 1.2, 6.2, 'yellow', tl('m4_mountTarget'), { z: 20, s: 1.6, h: 26, ic: 'link', b: ['2049'] }),
          blk('ef', ...at(17, 0), 'green', 'Amazon EFS', { s: 2.2, h: 34, ic: 'log', b: [tl('m4_localAz')] })
        ], f: [['e1', 'm1', 2], ['m1', 'ef', 2], ['e2', 'm2', 2], ['m2', 'ef', 2]] }) },

        /* 4 EFS storage classes and lifecycle trade-off */
        { k: 'tradeoff', s: () => ({ e: [
          blk('st', ...at(-12, -6), 'green', 'EFS Standard', { s: 2.1, h: 32, ic: 'log', b: ['Multi-AZ', 'ok'] }),
          blk('oz', ...at(-12, 8), 'yellow', 'EFS One Zone', { s: 2.1, h: 32, ic: 'log', b: ['1 AZ'] }),
          blk('lf', ...at(2, 0), 'orange', tl('m4_lifecycle'), { s: 2.0, h: 28, ic: 'loop' }),
          blk('ia', ...at(14, 0), 'grey', 'IA · Archive', { s: 2.1, h: 30, ic: 'box', b: [tl('m4_lowerCost')] })
        ], f: [['st', 'lf', 1], ['oz', 'lf', 1], ['lf', 'ia', 2]] }) },

        /* 5 Amazon FSx: managed third-party file systems */
        { k: 'concept', s: () => ({ e: [
          blk('fs', ...at(-13, 0), 'blue', 'Amazon FSx', { s: 2.3, h: 34, ic: 'log', b: [tl('m4_managed')] }),
          blk('w', ...at(10, -13), 'blue', 'Windows', { s: 1.9, h: 26, ic: 'srv' }),
          blk('lu', ...at(10, -4), 'green', 'Lustre', { s: 1.9, h: 26, ic: 'gauge' }),
          blk('on', ...at(10, 5), 'orange', 'NetApp ONTAP', { s: 1.9, h: 26, ic: 'gear' }),
          blk('zf', ...at(10, 14), 'violet', 'OpenZFS', { s: 1.9, h: 26, ic: 'box' })
        ], l: [['fs', 'w'], ['fs', 'lu'], ['fs', 'on'], ['fs', 'zf']] }) },

        /* 6 FSx four families in detail */
        { k: 'concept', s: () => ({ e: [
          blk('w', ...at(-12, -8), 'blue', 'FSx Windows', { s: 2.1, h: 30, ic: 'srv', b: ['SMB · AD'] }),
          blk('lu', ...at(10, -8), 'green', 'FSx Lustre', { s: 2.1, h: 30, ic: 'gauge', b: ['HPC · S3'] }),
          blk('on', ...at(-12, 8), 'orange', 'FSx ONTAP', { s: 2.1, h: 30, ic: 'gear', b: ['NFS · SMB · iSCSI'] }),
          blk('zf', ...at(10, 8), 'violet', 'FSx OpenZFS', { s: 2.1, h: 30, ic: 'box', b: ['NFS · ZFS'] })
        ] }) },

        /* 7 Summary: EFS vs FSx */
        { k: 'summary', s: () => ({ e: [
          sl('ef', -2, -3, 6.2, 5.2, 'green', 'Amazon EFS'),
          on('ef1', 1.1, -0.4, 'green', 'NFSv4', { ic: 'log', b: [tl('m4_serverless')] }),
          sl('fx', 8, -13, 6.8, 5.2, 'blue', 'Amazon FSx'),
          on('fx1', 11.4, -10.4, 'blue', '4 Engines', { ic: 'gear', b: ['SMB · HPC · ZFS'] })
        ] }) }
      ]
    },

    /* ==================== 3. blockstorage ==================== */
    blockstorage: {
      min: 7, lvl: 'beg', mod: 3, steps: [
        /* 1 EC2 block storage options */
        { k: 'context', s: () => ({ e: [
          blk('ec', ...at(-12, 0), 'blue', 'EC2', { s: 2.2, h: 32, ic: 'srv', b: ['AZ 1'] }),
          blk('is', ...at(10, -9), 'grey', 'Instance Store', { s: 2.1, h: 30, ic: 'box', b: [tl('m4_hostDisk')] }),
          blk('eb', ...at(10, 9), 'orange', 'Amazon EBS', { s: 2.1, h: 30, ic: 'box', b: [tl('m4_networkVol')] })
        ], l: [['ec', 'is'], ['ec', 'eb']] }) },

        /* 2 Instance Store: fast, host-attached, ephemeral */
        { k: 'problem', s: () => ({ e: [
          sl('hs', 0, -3, 8.4, 5.4, 'grey', tl('m4_physicalHost')),
          on('ec', 2.0, -0.3, 'blue', 'EC2', { ic: 'srv', b: [tl('m4_stopTerminate')] }),
          on('is', 6.4, -0.3, 'grey', 'NVMe SSD', { ic: 'box', b: [tl('m4_ephemeral'), 'bad'] }),
          blk('st', ...at(-12, 0), 'red', tl('m4_stopFail'), { s: 2.0, h: 28, ic: 'bug' })
        ], f: [['st', 'is', 2, 'bad']], l: [['ec', 'is']] }) },

        /* 3 Amazon EBS: persistent network-attached block storage in 1 AZ */
        { k: 'solution', s: () => ({ e: [
          sl('az', -1, -4, 9.6, 6.4, 'blue', 'AZ 1'),
          on('ec', 1.4, -0.8, 'blue', 'EC2', { ic: 'srv' }),
          on('eb', 6.2, -0.8, 'orange', 'EBS Volume', { ic: 'box', b: [tl('m4_persistent'), 'ok'] }),
          on('rp', 6.2, 2.0, 'paper', tl('m4_azReplica'), { ic: 'db' })
        ], f: [['ec', 'eb', 2], ['eb', 'rp', 1]] }) },

        /* 4 EBS volume types: SSD vs HDD */
        { k: 'concept', s: () => ({ e: [
          blk('eb', ...at(-13, 0), 'orange', 'Amazon EBS', { s: 2.2, h: 32, ic: 'box' }),
          blk('gp', ...at(8, -11), 'blue', 'SSD: gp3 · gp2', { s: 2.0, h: 28, ic: 'gauge', b: [tl('m4_bootApps')] }),
          blk('io', ...at(14, 0), 'violet', 'SSD: io2 · io1', { s: 2.0, h: 28, ic: 'db', b: [tl('m4_highIops')] }),
          blk('hd', ...at(8, 11), 'yellow', 'HDD: st1 · sc1', { s: 2.0, h: 28, ic: 'log', b: [tl('m4_throughput')] })
        ], l: [['eb', 'gp'], ['eb', 'io'], ['eb', 'hd']] }) },

        /* 5 EBS snapshots: incremental backups stored in S3 */
        { k: 'concept', s: () => ({ e: [
          sl('az', -8, 2, 5.0, 4.6, 'blue', 'AZ 1'),
          on('eb', -5.5, 4.3, 'orange', 'EBS', { ic: 'box' }),
          blk('s1', ...at(2, -9), 'yellow', 'Snap 1', { s: 1.8, h: 26, ic: 'box', b: [tl('m4_full')] }),
          blk('s2', ...at(2, 9), 'yellow', 'Snap 2', { s: 1.8, h: 26, ic: 'loop', b: [tl('m4_incremental')] }),
          blk('s3', ...at(14, 0), 'green', 'Amazon S3', { s: 2.2, h: 34, ic: 'bucket', b: ['Multi-AZ', 'ok'] })
        ], f: [['eb', 's1', 1], ['s1', 's3', 2], ['eb', 's2', 1], ['s2', 's3', 1]] }) },

        /* 6 Restore snapshots across AZs or Regions */
        { k: 'concept', s: () => ({ e: [
          sl('z1', -10, 4, 4.8, 4.4, 'blue', 'AZ 1'),
          on('e1', -7.6, 6.2, 'orange', 'EBS 1', { ic: 'box' }),
          blk('s3', ...at(0, 0), 'green', 'Snapshot (S3)', { s: 2.1, h: 30, ic: 'bucket' }),
          sl('z2', 4, -8, 8.0, 4.6, 'green', 'AZ 2'),
          on('e2', 5.8, -5.7, 'orange', 'EBS 2', { ic: 'box', b: ['ok'] }),
          on('ec', 10.1, -5.7, 'blue', 'EC2', { ic: 'srv' })
        ], f: [['e1', 's3', 2], ['s3', 'e2', 2]], l: [['e2', 'ec']] }) },

        /* 7 Summary: Instance Store vs EBS */
        { k: 'summary', s: () => ({ e: [
          sl('is', -1, -3, 6.2, 5.0, 'grey', 'Instance Store'),
          on('i1', 2.1, -0.5, 'grey', tl('m4_ephemeral'), { ic: 'gauge', b: [tl('m4_scratchCache')] }),
          sl('eb', 9, -13, 6.6, 5.0, 'blue', 'Amazon EBS'),
          on('e1', 12.3, -10.5, 'orange', tl('m4_persistent'), { ic: 'box', b: ['S3 Snapshots', 'ok'] })
        ] }) }
      ]
    },

    /* ==================== 4. s3 ==================== */
    s3: {
      min: 11, lvl: 'beg', mod: 3, steps: [
        /* 1 Buckets (globally unique names, Regional) and objects/keys */
        { k: 'context', s: () => ({ e: [
          sl('rg', -1, -4, 8.8, 6.0, 'blue', 'Region'),
          on('bk', 1.4, -1.0, 'green', 'S3 Bucket', { ic: 'bucket', b: [tl('m4_globalName')] }),
          on('ob', 5.8, -1.0, 'paper', 'staff/ana.jpg', { ic: 'box', b: [tl('m4_keyMeta')] })
        ], l: [['bk', 'ob']] }) },

        /* 2 High durability (11 nines) across >= 3 AZs */
        { k: 'concept', s: () => ({ e: [
          blk('bk', ...at(-13, 0), 'green', 'Amazon S3', { s: 2.2, h: 34, ic: 'bucket', b: ['99.999999999%', 'ok'] }),
          blk('z1', ...at(10, -10), 'blue', 'AZ 1', { s: 1.9, h: 26, ic: 'srv' }),
          blk('z2', ...at(10, 0), 'blue', 'AZ 2', { s: 1.9, h: 26, ic: 'srv' }),
          blk('z3', ...at(10, 10), 'blue', 'AZ 3', { s: 1.9, h: 26, ic: 'srv' })
        ], f: [['bk', 'z1', 1], ['bk', 'z2', 1], ['bk', 'z3', 1]] }) },

        /* 3 S3 Storage classes (Standard, Intelligent-Tiering, Standard-IA, One Zone-IA) */
        { k: 'concept', s: () => ({ e: [
          blk('st', ...at(-15, 0), 'blue', 'Standard', { s: 1.9, h: 28, ic: 'gauge', b: [tl('m4_frequent')] }),
          blk('it', ...at(-5, 0), 'green', 'Intel-Tiering', { s: 1.9, h: 28, ic: 'loop', b: [tl('m4_autoTier')] }),
          blk('ia', ...at(5, 0), 'yellow', 'Standard-IA', { s: 1.9, h: 28, ic: 'box', b: ['Multi-AZ'] }),
          blk('oz', ...at(15, 0), 'orange', 'One Zone-IA', { s: 1.9, h: 28, ic: 'box', b: ['1 AZ'] })
        ] }) },

        /* 4 S3 Glacier archive tiers */
        { k: 'tradeoff', s: () => ({ e: [
          blk('gi', ...at(-13, 0), 'blue', 'Glacier Instant', { s: 2.1, h: 30, ic: 'bucket', b: [tl('m4_msRead')] }),
          blk('gf', ...at(0, 0), 'yellow', 'Glacier Flexible', { s: 2.1, h: 30, ic: 'bucket', b: [tl('m4_minHours')] }),
          blk('gd', ...at(13, 0), 'grey', 'Deep Archive', { s: 2.1, h: 30, ic: 'bucket', b: [tl('m4_hoursLowest')] })
        ] }) },

        /* 5 Versioning and lifecycle rules */
        { k: 'concept', s: () => ({ e: [
          sl('bk', -5, -1, 8.4, 5.4, 'green', tl('m4_versioned')),
          on('v1', -2.9, 1.7, 'paper', 'v1', { ic: 'box' }),
          on('v2', 1.3, 1.7, 'blue', 'v2 (cur)', { ic: 'box', b: ['ok'] }),
          blk('lf', ...at(13, -8), 'orange', tl('m4_lifecycle'), { s: 2.0, h: 28, ic: 'loop' }),
          blk('gl', ...at(13, 8), 'grey', 'Glacier · Expire', { s: 2.0, h: 28, ic: 'bucket' })
        ], f: [['v1', 'lf', 1], ['lf', 'gl', 2]], l: [['v1', 'v2']] }) },

        /* 6 Block Public Access guardrail + IAM / bucket policies */
        { k: 'concept', s: () => ({ e: [
          blk('pb', ...at(-14, -9), 'red', tl('m4_publicReq'), { s: 1.9, h: 28, ic: 'globe' }),
          blk('bp', ...at(-1, -9), 'yellow', 'Block Public Access', { s: 2.1, h: 30, ic: 'shield', b: [tl('m4_guardrail')] }),
          blk('ec', ...at(-14, 9), 'blue', 'EC2 (IAM Role)', { s: 2.0, h: 28, ic: 'srv' }),
          blk('po', ...at(-1, 9), 'green', tl('m4_iamBucketPol'), { s: 2.1, h: 30, ic: 'lock', b: ['ok'] }),
          blk('s3', ...at(13, 0), 'green', 'S3 Bucket', { s: 2.2, h: 34, ic: 'bucket' })
        ], f: [['pb', 'bp', 2, 'bad'], ['ec', 'po', 2], ['po', 's3', 2]] }) },

        /* 7 Presigned URLs for Employee Directory photos */
        { k: 'solution', s: () => ({ e: [
          blk('us', ...at(-13, 0), 'paper', tl('m4_browser'), { s: 2.0, h: 28, ic: 'user' }),
          blk('ec', ...at(0, -10), 'blue', 'EC2 App', { s: 2.1, h: 30, ic: 'srv', b: ['IAM Role'] }),
          blk('ur', ...at(0, 10), 'yellow', 'Presigned URL', { s: 2.1, h: 30, ic: 'key', b: [tl('m4_timeLimited')] }),
          blk('s3', ...at(13, 0), 'green', 'S3 Bucket', { s: 2.2, h: 34, ic: 'bucket', b: ['BPA On', 'ok'] })
        ], f: [['us', 'ec', 1], ['ec', 'ur', 1], ['us', 'ur', 1], ['ur', 's3', 2]] }) },

        /* 8 Demo 1: Create a globally unique bucket */
        { k: 'solution', cmd: 'aws s3 mb s3://employee-photos-example-123456 --region ap-southeast-1', s: () => ({ e: [
          blk('tm', ...at(-12, 0), 'orange', 'AWS CLI', { s: 2.1, h: 30, ic: 'term' }),
          sl('bk', 1, -3.5, 7.2, 5.2, 'green', 'employee-photos-example-123456'),
          on('s3', 4.6, -0.9, 'green', 'S3 Bucket', { ic: 'bucket', b: ['BPA On', 'ok'] })
        ], f: [['tm', 's3', 2]] }) },

        /* 9 Demo 2: Upload an employee photo object */
        { k: 'solution', cmd: 'aws s3 cp ana.jpg s3://employee-photos-example-123456/staff/ana.jpg', s: () => ({ e: [
          blk('lc', ...at(-13, 0), 'blue', 'ana.jpg', { s: 2.0, h: 28, ic: 'log', b: [tl('m4_localFile')] }),
          sl('bk', 1, -3.5, 7.2, 5.2, 'green', 'employee-photos-example-123456'),
          on('ob', 4.6, -0.9, 'paper', 'staff/ana.jpg', { ic: 'box', b: [tl('m4_uploaded'), 'ok'] })
        ], f: [['lc', 'ob', 2]] }) },

        /* 10 Demo 3: List and verify uploaded object */
        { k: 'solution', cmd: 'aws s3 ls s3://employee-photos-example-123456/ --recursive', s: () => ({ e: [
          blk('tm', ...at(-13, 0), 'orange', 'aws s3 ls', { s: 2.0, h: 28, ic: 'term' }),
          sl('bk', 1, -3.5, 7.2, 5.2, 'green', 'employee-photos-example-123456'),
          on('ob', 4.6, -0.9, 'green', 'staff/ana.jpg', { ic: 'check', b: ['STANDARD', 'ok'] })
        ], f: [['tm', 'ob', 2]] }) },

        /* 11 Demo 4: Generate a presigned URL to view the private photo */
        { k: 'summary', cmd: 'aws s3 presign s3://employee-photos-example-123456/staff/ana.jpg --expires-in 300', s: () => ({ e: [
          blk('tm', ...at(-13, -8), 'blue', 'EC2 / CLI', { s: 2.0, h: 28, ic: 'key', b: ['SigV4'] }),
          blk('br', ...at(-13, 8), 'paper', tl('m4_browser'), { s: 2.0, h: 28, ic: 'user' }),
          blk('pr', ...at(0, 8), 'yellow', 'Presigned URL', { s: 2.0, h: 28, ic: 'link', b: ['300s'] }),
          blk('s3', ...at(13, 0), 'green', 'staff/ana.jpg', { s: 2.2, h: 32, ic: 'bucket', b: ['BPA On', 'ok'] })
        ], f: [['tm', 'pr', 1], ['br', 'pr', 2], ['pr', 's3', 2]] }) }
      ]
    },

    /* ==================== 5. choosestorage ==================== */
    choosestorage: {
      min: 6, lvl: 'beg', mod: 3, steps: [
        /* 1 Five questions / decision criteria */
        { k: 'context', s: () => ({ e: [
          blk('wk', ...at(0, 0), 'blue', tl('m4_workload'), { s: 2.3, h: 34, ic: 'gear' }),
          blk('c1', ...at(-12, -9), 'orange', tl('m4_accessModel'), { s: 2.0, h: 28, ic: 'api' }),
          blk('c2', ...at(12, -9), 'green', tl('m4_sharing'), { s: 2.0, h: 28, ic: 'svc' }),
          blk('c3', ...at(-12, 9), 'violet', tl('m4_durability'), { s: 2.0, h: 28, ic: 'shield' }),
          blk('c4', ...at(12, 9), 'yellow', tl('m4_latencyCost'), { s: 2.0, h: 28, ic: 'gauge' })
        ], l: [['c1', 'wk'], ['c2', 'wk'], ['c3', 'wk'], ['c4', 'wk']] }) },

        /* 2 Block choice: Instance Store vs Amazon EBS */
        { k: 'concept', s: () => ({ e: [
          blk('ec', ...at(-13, 0), 'blue', 'EC2', { s: 2.1, h: 30, ic: 'srv', b: ['1 AZ'] }),
          blk('is', ...at(9, -9), 'grey', 'Instance Store', { s: 2.1, h: 30, ic: 'gauge', b: [tl('m4_tempCache')] }),
          blk('eb', ...at(9, 9), 'orange', 'Amazon EBS', { s: 2.1, h: 30, ic: 'box', b: [tl('m4_bootPersist'), 'ok'] })
        ], l: [['ec', 'is'], ['ec', 'eb']] }) },

        /* 3 File choice: Amazon EFS vs Amazon FSx */
        { k: 'concept', s: () => ({ e: [
          blk('ap', ...at(-13, 0), 'blue', 'EC2 · Pods', { s: 2.1, h: 30, ic: 'pod', b: [tl('m4_sharedPosix')] }),
          blk('ef', ...at(9, -9), 'green', 'Amazon EFS', { s: 2.1, h: 30, ic: 'log', b: ['Elastic NFS', 'ok'] }),
          blk('fx', ...at(9, 9), 'yellow', 'Amazon FSx', { s: 2.1, h: 30, ic: 'gear', b: ['SMB · Lustre · ZFS'] })
        ], l: [['ap', 'ef'], ['ap', 'fx']] }) },

        /* 4 Object choice: Amazon S3 */
        { k: 'concept', s: () => ({ e: [
          blk('ap', ...at(-12, 0), 'blue', tl('m4_app'), { s: 2.1, h: 30, ic: 'web', b: ['HTTP · SDK'] }),
          blk('s3', ...at(2, 0), 'green', 'Amazon S3', { s: 2.3, h: 34, ic: 'bucket', b: ['11 nines', 'ok'] }),
          blk('gl', ...at(15, 0), 'grey', 'IA · Glacier', { s: 2.0, h: 28, ic: 'loop', b: [tl('m4_lifecycle')] })
        ], f: [['ap', 's3', 2], ['s3', 'gl', 1]] }) },

        /* 5 Worked mapping for the Employee Directory */
        { k: 'solution', s: () => ({ e: [
          sl('vp', -5, -1, 9.0, 5.8, 'blue', 'VPC'),
          on('ec', -2.6, 1.9, 'blue', 'EC2 App', { ic: 'srv' }),
          on('eb', 1.8, 1.9, 'orange', 'EBS gp3', { ic: 'box', b: ['OS Boot'] }),
          blk('ef', ...at(14, -9), 'yellow', 'Amazon EFS', { s: 2.0, h: 28, ic: 'log', b: [tl('m4_sharedFiles')] }),
          blk('s3', ...at(14, 9), 'green', 'Amazon S3', { s: 2.1, h: 30, ic: 'bucket', b: [tl('m4_photos'), 'ok'] })
        ], f: [['ec', 'eb', 2], ['ec', 'ef', 1], ['ec', 's3', 2]] }) },

        /* 6 Summary comparison across AWS storage */
        { k: 'summary', s: () => ({ e: [
          blk('is', ...at(-15, 0), 'grey', 'Inst. Store', { s: 1.9, h: 28, ic: 'gauge', b: [tl('m4_ephemeral')] }),
          blk('eb', ...at(-5, 0), 'orange', 'Amazon EBS', { s: 1.9, h: 28, ic: 'box', b: [tl('m4_block')] }),
          blk('ef', ...at(5, 0), 'yellow', 'EFS · FSx', { s: 1.9, h: 28, ic: 'log', b: [tl('m4_file')] }),
          blk('s3', ...at(15, 0), 'green', 'Amazon S3', { s: 1.9, h: 28, ic: 'bucket', b: [tl('m4_object')] })
        ] }) }
      ]
    }
  };
})({ ...H, sl, on, cell }),
/* mod5 */
...(function buildChunkScenes(H) {
  const { node, nodes, pod, blk, cp, users, at, tl, sl, on, cell } = H;
  return {
    dbintro: {
      min: 7, lvl: 'beg', mod: 4, steps: [
        /* 1 Directory records need a real database */
        { k: 'context', s: () => ({
          e: [
            users(4, ...at(-13, 0)),
            blk('ap', ...at(-1, 0), 'blue', tl('m5_app'), { s: 2.1, h: 30, ic: 'web' }),
            blk('db', ...at(11, 0), 'violet', tl('m5_staffDb'), { s: 2.2, h: 32, ic: 'db', b: [tl('m5_records')] })
          ],
          f: [['u', 'ap', 2], ['ap', 'db', 2]]
        }) },
        /* 2 Relational databases: tables, schemas, joins, ACID */
        { k: 'concept', s: () => ({
          e: [
            sl('rd', -1, -3.5, 8.8, 5.8, 'blue', tl('m5_tablesSql')),
            on('t1', 1.4, -0.6, 'blue', tl('m5_staffTbl'), { ic: 'db', b: ['ID · DeptID'] }),
            on('t2', 5.4, -0.6, 'violet', tl('m5_deptTbl'), { ic: 'db', b: ['DeptID'] }),
            blk('ac', ...at(14, 0), 'green', 'ACID', { s: 2.1, h: 30, ic: 'check', b: [tl('m5_joins')] })
          ],
          l: [['t1', 't2']],
          f: [['rd', 'ac', 1]]
        }) },
        /* 3 Non-relational (NoSQL) databases: flexible schema & horizontal scale */
        { k: 'concept', s: () => ({
          e: [
            sl('ns', -1, -3.5, 8.8, 5.8, 'green', 'NoSQL'),
            on('k1', 1.4, -0.6, 'green', tl('m5_itemA'), { ic: 'key', b: ['{id, role}'] }),
            on('k2', 5.4, -0.6, 'yellow', tl('m5_itemB'), { ic: 'key', b: ['{id, skills}'] }),
            blk('sc', ...at(14, 0), 'orange', tl('m5_scaleOut'), { s: 2.1, h: 30, ic: 'srv' })
          ],
          f: [['ns', 'sc', 2]]
        }) },
        /* 4 Self-managed database on EC2 */
        { k: 'problem', s: () => ({
          e: [
            sl('ec', -1, -3.5, 8.6, 5.8, 'orange', 'EC2'),
            on('db', 1.4, -0.6, 'grey', tl('m5_selfDb'), { ic: 'db', m: 85, b: [tl('m5_youPatch'), 'bad'] }),
            on('op', 5.4, -0.6, 'orange', tl('m5_opsWork'), { ic: 'gear', b: [tl('m5_backups')] })
          ],
          l: [['op', 'db']]
        }) },
        /* 5 Managed AWS database services */
        { k: 'solution', s: () => ({
          e: [
            sl('mg', -1, -3.5, 9.0, 5.8, 'blue', 'AWS'),
            on('aw', 1.6, -0.6, 'blue', tl('m5_awsOps'), { ic: 'shield', b: [tl('m5_autoPatch'), 'ok'] }),
            on('yo', 5.8, -0.6, 'green', tl('m5_yourFocus'), { ic: 'db', b: [tl('m5_schemaData')] })
          ],
          f: [['aw', 'yo', 2]]
        }) },
        /* 6 Summary: model + management choice */
        { k: 'summary', s: () => ({
          e: [
            blk('rl', ...at(-11, -7), 'blue', tl('m5_tablesSql'), { s: 2.1, h: 30, ic: 'db', b: ['SQL · ACID'] }),
            blk('ns', ...at(-11, 7), 'green', 'NoSQL', { s: 2.1, h: 30, ic: 'key', b: [tl('m5_flexSchema')] }),
            blk('mg', ...at(8, 0), 'violet', tl('m5_managed'), { s: 2.3, h: 34, ic: 'cloud', b: ['RDS · DynamoDB', 'ok'] })
          ],
          f: [['rl', 'mg', 1], ['ns', 'mg', 1]]
        }) }
      ]
    },

    rds: {
      min: 8, lvl: 'beg', mod: 4, steps: [
        /* 1 Amazon RDS inside a VPC */
        { k: 'context', s: () => ({
          e: [
            users(4, ...at(-14, 0)),
            blk('ap', ...at(-3, 0), 'blue', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: [tl('m5_app')] }),
            sl('vp', 3, -3.5, 6.6, 5.6, 'violet', 'VPC'),
            on('rd', 6.3, -0.7, 'blue', 'Amazon RDS', { ic: 'db', b: [tl('m5_managed'), 'ok'] })
          ],
          f: [['u', 'ap', 2], ['ap', 'rd', 2]]
        }) },
        /* 2 Supported engines + Amazon Aurora */
        { k: 'concept', s: () => ({
          e: [
            sl('rd', -1, -4.5, 11.6, 7.0, 'paper', 'Amazon RDS'),
            on('pg', 1.2, -2.2, 'blue', 'PostgreSQL', { ic: 'db' }),
            on('my', 4.8, -2.2, 'blue', 'MySQL · MariaDB', { ic: 'db' }),
            on('cm', 8.4, -2.2, 'orange', 'Oracle · SQL · Db2', { ic: 'db' }),
            on('au', 4.8, 0.6, 'violet', 'Amazon Aurora', { ic: 'cloud', b: ['MySQL · PG', 'ok'] })
          ]
        }) },
        /* 3 Managed benefits: backups, patching, monitoring */
        { k: 'concept', s: () => ({
          e: [
            blk('rd', ...at(-8, 0), 'blue', 'Amazon RDS', { s: 2.2, h: 32, ic: 'db' }),
            blk('bk', ...at(6, -9), 'green', tl('m5_autoBackup'), { s: 2.0, h: 28, ic: 'cal', b: ['PITR', 'ok'] }),
            blk('pt', ...at(6, 0), 'yellow', tl('m5_autoPatch'), { s: 2.0, h: 28, ic: 'gear' }),
            blk('mn', ...at(6, 9), 'orange', 'CloudWatch', { s: 2.0, h: 28, ic: 'gauge' })
          ],
          f: [['rd', 'bk', 1], ['pt', 'rd', 1], ['rd', 'mn', 1]]
        }) },
        /* 4 Multi-AZ DB instance: synchronous standby does not serve reads */
        { k: 'concept', s: () => ({
          e: [
            blk('ap', ...at(-11, 0), 'orange', 'EC2', { s: 2.0, h: 28, ic: 'srv' }),
            sl('a1', -2, -3.5, 5.0, 5.2, 'blue', 'AZ 1'),
            on('pr', 0.5, -0.9, 'blue', tl('m5_primary'), { ic: 'db', b: [tl('m5_rw'), 'ok'] }),
            sl('a2', 5.5, -3.5, 5.0, 5.2, 'green', 'AZ 2'),
            on('sb', 8.0, -0.9, 'grey', tl('m5_standby'), { ic: 'db', b: [tl('m5_noReads')] })
          ],
          f: [['ap', 'pr', 2], ['pr', 'sb', 2]]
        }) },
        /* 5 Automatic failover when primary AZ fails */
        { k: 'solution', s: () => ({
          e: [
            blk('ap', ...at(-11, 0), 'orange', 'EC2', { s: 2.0, h: 28, ic: 'srv' }),
            sl('a1', -2, -3.5, 5.0, 5.2, 'red', 'AZ 1', { st: 'down' }),
            on('pr', 0.5, -0.9, 'grey', tl('m5_primary'), { ic: 'db', st: 'dead' }),
            sl('a2', 5.5, -3.5, 5.0, 5.2, 'green', 'AZ 2', { st: 'hi' }),
            on('sb', 8.0, -0.9, 'green', tl('m5_newPrimary'), { ic: 'db', b: [tl('m5_failover'), 'ok'] })
          ],
          f: [['ap', 'sb', 2], ['ap', 'pr', 1, 'bad']]
        }) },
        /* 6 Read Replicas: asynchronous read scaling */
        { k: 'concept', s: () => ({
          e: [
            blk('ap', ...at(-13, 0), 'orange', 'EC2', { s: 2.0, h: 28, ic: 'srv' }),
            blk('pr', ...at(-1, -7), 'blue', tl('m5_primary'), { s: 2.2, h: 32, ic: 'db', b: [tl('m5_writes')] }),
            blk('rr1', ...at(11, -7), 'green', 'Replica 1', { s: 2.0, h: 28, ic: 'db', b: [tl('m5_readsOnly')] }),
            blk('rr2', ...at(11, 7), 'green', 'Replica 2', { s: 2.0, h: 28, ic: 'db', b: [tl('m5_readsOnly')] })
          ],
          f: [['ap', 'pr', 2], ['ap', 'rr2', 2], ['pr', 'rr1', 1], ['pr', 'rr2', 1]]
        }) },
        /* 7 Summary: Multi-AZ HA vs Read Replicas vs Aurora */
        { k: 'summary', s: () => ({
          e: [
            blk('ma', ...at(-10, -6), 'blue', 'Multi-AZ DB', { s: 2.2, h: 32, ic: 'shield', b: [tl('m5_syncHa'), 'ok'] }),
            blk('rr', ...at(-10, 8), 'green', 'Read Replica', { s: 2.2, h: 32, ic: 'db', b: [tl('m5_asyncRead')] }),
            blk('au', ...at(8, 1), 'violet', 'Aurora', { s: 2.4, h: 36, ic: 'cloud', b: [tl('m5_cloudNative'), 'ok'] })
          ],
          l: [['ma', 'au'], ['rr', 'au']]
        }) }
      ]
    },

    purposebuilt: {
      min: 8, lvl: 'beg', mod: 4, steps: [
        /* 1 Problem: one-size-fits-all database bottleneck */
        { k: 'problem', s: () => ({
          e: [
            blk('ap', ...at(-13, 0), 'blue', tl('m5_app'), { s: 2.1, h: 30, ic: 'web' }),
            blk('db', ...at(0, 0), 'red', tl('m5_oneDb'), { s: 2.3, h: 34, ic: 'db', m: 92, b: [tl('m5_bottleneck'), 'bad'] }),
            blk('w1', ...at(12, -8), 'orange', tl('m5_sessions'), { s: 1.8, h: 26, ic: 'gauge' }),
            blk('w2', ...at(12, 0), 'violet', tl('m5_orgGraph'), { s: 1.8, h: 26, ic: 'link' }),
            blk('w3', ...at(12, 8), 'green', tl('m5_docs'), { s: 1.8, h: 26, ic: 'log' })
          ],
          f: [['ap', 'db', 3, 'heavy'], ['db', 'w1', 1, 'bad'], ['db', 'w2', 1, 'bad']]
        }) },
        /* 2 Key-value: Amazon DynamoDB */
        { k: 'concept', s: () => ({
          e: [
            blk('ap', ...at(-11, 0), 'blue', tl('m5_app'), { s: 2.1, h: 30, ic: 'web' }),
            blk('dy', ...at(5, 0), 'green', 'DynamoDB', { s: 2.4, h: 36, ic: 'key', b: [tl('m5_msScale'), 'ok'] })
          ],
          f: [['ap', 'dy', 2]]
        }) },
        /* 3 Document: Amazon DocumentDB */
        { k: 'concept', s: () => ({
          e: [
            blk('ap', ...at(-11, 0), 'blue', tl('m5_app'), { s: 2.1, h: 30, ic: 'web' }),
            blk('dc', ...at(5, 0), 'yellow', 'DocumentDB', { s: 2.4, h: 36, ic: 'log', b: ['JSON · MongoDB', 'ok'] })
          ],
          f: [['ap', 'dc', 2]]
        }) },
        /* 4 In-memory cache: Amazon ElastiCache */
        { k: 'concept', s: () => ({
          e: [
            blk('ap', ...at(-13, 0), 'blue', tl('m5_app'), { s: 2.1, h: 30, ic: 'web' }),
            blk('ec', ...at(-1, 0), 'orange', 'ElastiCache', { s: 2.2, h: 32, ic: 'gauge', b: [tl('m5_microsec'), 'ok'] }),
            blk('rd', ...at(12, 0), 'violet', 'RDS', { s: 2.1, h: 30, ic: 'db', b: [tl('m5_cacheMiss')] })
          ],
          f: [['ap', 'ec', 3], ['ec', 'rd', 1]]
        }) },
        /* 5 Graph: Amazon Neptune */
        { k: 'concept', s: () => ({
          e: [
            blk('ap', ...at(-12, 0), 'blue', tl('m5_app'), { s: 2.1, h: 30, ic: 'web' }),
            sl('np', 0, -3.5, 8.2, 5.6, 'violet', 'Amazon Neptune'),
            on('n1', 2.0, -0.7, 'violet', tl('m5_nodes'), { ic: 'user' }),
            on('n2', 6.2, -0.7, 'green', tl('m5_edges'), { ic: 'link', b: [tl('m5_relations')] })
          ],
          f: [['ap', 'np', 2]],
          l: [['n1', 'n2']]
        }) },
        /* 6 Time-series, wide-column, and ledger overview */
        { k: 'concept', s: () => ({
          e: [
            blk('ts', ...at(-12, 0), 'blue', 'Timestream', { s: 2.1, h: 30, ic: 'cal', b: [tl('m5_timeSeries')] }),
            blk('ks', ...at(0, 0), 'green', 'Keyspaces', { s: 2.1, h: 30, ic: 'srv', b: [tl('m5_wideCol')] }),
            blk('lg', ...at(12, 0), 'grey', tl('m5_ledger'), { s: 2.1, h: 30, ic: 'lock', b: [tl('m5_auditLog')] })
          ]
        }) },
        /* 7 Summary: match each workload to its purpose-built family */
        { k: 'summary', s: () => ({
          e: [
            blk('ap', ...at(-14, 0), 'blue', tl('m5_app'), { s: 2.1, h: 30, ic: 'web' }),
            blk('kv', ...at(3, -10), 'green', 'DynamoDB', { s: 1.9, h: 28, ic: 'key' }),
            blk('dc', ...at(3, -3), 'yellow', 'DocumentDB', { s: 1.9, h: 28, ic: 'log' }),
            blk('ec', ...at(3, 4), 'orange', 'ElastiCache', { s: 1.9, h: 28, ic: 'gauge' }),
            blk('np', ...at(3, 11), 'violet', 'Neptune', { s: 1.9, h: 28, ic: 'link' })
          ],
          f: [['ap', 'kv', 1], ['ap', 'dc', 1], ['ap', 'ec', 1], ['ap', 'np', 1]]
        }) }
      ]
    },

    dynamodb: {
      min: 12, lvl: 'beg', mod: 4, steps: [
        /* 1 What is Amazon DynamoDB */
        { k: 'context', s: () => ({
          e: [
            blk('ap', ...at(-11, 0), 'blue', tl('m5_app'), { s: 2.1, h: 30, ic: 'web' }),
            sl('dy', 0, -3.5, 8.4, 5.6, 'green', 'Amazon DynamoDB'),
            on('p1', 2.2, -0.7, 'green', tl('m5_managed'), { ic: 'key', b: [tl('m5_autoHa'), 'ok'] }),
            on('p2', 6.2, -0.7, 'blue', tl('m5_msScale'), { ic: 'gauge' })
          ],
          f: [['ap', 'dy', 2]]
        }) },
        /* 2 Tables, items, and attributes */
        { k: 'concept', s: () => ({
          e: [
            sl('tb', 0, -3.5, 9.4, 5.8, 'green', 'Employees'),
            on('i1', 2.4, -0.6, 'blue', 'E-101', { ic: 'user', b: ['Name · Dept'] }),
            on('i2', 6.8, -0.6, 'yellow', 'E-102', { ic: 'user', b: ['Name · Phone'] })
          ]
        }) },
        /* 3 Partition key vs partition + sort key */
        { k: 'concept', s: () => ({
          e: [
            sl('pk', -2, -4, 6.4, 5.2, 'blue', tl('m5_simpleKey')),
            on('k1', 1.2, -1.4, 'blue', 'EmployeeId', { ic: 'key', b: ['HASH'] }),
            sl('ck', 6.5, -4, 7.4, 5.2, 'green', tl('m5_compositeKey')),
            on('k2', 10.2, -1.4, 'green', 'Dept + EmpId', { ic: 'key', b: ['HASH + RANGE'] })
          ]
        }) },
        /* 4 Capacity modes: on-demand vs provisioned */
        { k: 'tradeoff', s: () => ({
          e: [
            blk('od', ...at(-9, 0), 'green', tl('m5_onDemand'), { s: 2.2, h: 32, ic: 'gauge', b: [tl('m5_payPerReq')] }),
            blk('pr', ...at(9, 0), 'blue', tl('m5_provisioned'), { s: 2.2, h: 32, ic: 'cal', b: ['RCU · WCU'] })
          ],
          l: [['od', 'pr']]
        }) },
        /* 5 Read consistency: eventual vs strong */
        { k: 'tradeoff', s: () => ({
          e: [
            blk('wr', ...at(-12, 0), 'orange', tl('m5_write'), { s: 2.0, h: 28, ic: 'api' }),
            blk('ev', ...at(5, -7), 'green', tl('m5_eventual'), { s: 2.2, h: 32, ic: 'gauge', b: ['0.5x RCU · default'] }),
            blk('st', ...at(5, 7), 'blue', tl('m5_strongRead'), { s: 2.2, h: 32, ic: 'check', b: ['1x RCU · latest'] })
          ],
          f: [['wr', 'ev', 2], ['wr', 'st', 1]]
        }) },
        /* 6 Secondary indexes: GSI vs LSI */
        { k: 'concept', s: () => ({
          e: [
            blk('tb', ...at(-11, 0), 'blue', 'Employees', { s: 2.2, h: 32, ic: 'db', b: ['PK: EmpId'] }),
            blk('gs', ...at(6, -7), 'green', 'GSI', { s: 2.1, h: 30, ic: 'key', b: ['PK: Email', 'ok'] }),
            blk('ls', ...at(6, 7), 'violet', 'LSI', { s: 2.1, h: 30, ic: 'link', b: [tl('m5_samePk')] })
          ],
          f: [['tb', 'gs', 2], ['tb', 'ls', 1]]
        }) },
        /* 7 Demo 1: create Employees table */
        { k: 'solution', cmd: 'aws dynamodb create-table --table-name Employees --attribute-definitions AttributeName=Department,AttributeType=S AttributeName=EmployeeId,AttributeType=S --key-schema AttributeName=Department,KeyType=HASH AttributeName=EmployeeId,KeyType=RANGE --billing-mode PAY_PER_REQUEST', s: () => ({
          e: [
            blk('cl', ...at(-12, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
            blk('dy', ...at(0, 0), 'green', 'DynamoDB', { s: 2.2, h: 32, ic: 'key' }),
            blk('tb', ...at(12, 0), 'blue', 'Employees', { s: 2.2, h: 32, ic: 'db', b: [tl('m5_active'), 'ok'] })
          ],
          f: [['cl', 'dy', 2], ['dy', 'tb', 2]]
        }) },
        /* 8 Demo 2: add employee items */
        { k: 'solution', cmd: 'aws dynamodb put-item --table-name Employees --item \'{"Department":{"S":"Engineering"},"EmployeeId":{"S":"E-101"},"Name":{"S":"Sokha"},"Role":{"S":"Backend"}}\'', s: () => ({
          e: [
            blk('cl', ...at(-12, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
            sl('tb', -1, -3.5, 8.4, 5.6, 'blue', 'Employees'),
            on('e1', 1.5, -0.7, 'green', 'E-101', { ic: 'user', b: ['Eng · Sokha', 'ok'] }),
            on('e2', 5.1, -0.7, 'yellow', 'E-102', { ic: 'user', b: ['Eng · Dara'] })
          ],
          f: [['cl', 'e1', 2]]
        }) },
        /* 9 Demo 3: query Engineering partition */
        { k: 'solution', cmd: 'aws dynamodb query --table-name Employees --key-condition-expression "Department = :d" --expression-attribute-values \'{\":d\":{\"S\":\"Engineering\"}}\'', s: () => ({
          e: [
            blk('cl', ...at(-12, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
            sl('tb', -1, -3.5, 8.6, 5.6, 'blue', 'Employees'),
            on('p1', 1.6, -0.7, 'green', 'Eng', { ic: 'key', b: [tl('m5_matched'), 'ok'] }),
            on('p2', 5.2, -0.7, 'grey', 'Sales', { ic: 'key', b: [tl('m5_skipped')] })
          ],
          f: [['cl', 'p1', 2]]
        }) },
        /* 10 Demo 4: scan vs query */
        { k: 'summary', cmd: 'aws dynamodb scan --table-name Employees --filter-expression "Role = :r" --expression-attribute-values \'{\":r\":{\"S\":\"Backend\"}}\'', s: () => ({
          e: [
            blk('cl', ...at(-12, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
            sl('tb', -1, -3.5, 8.6, 5.6, 'orange', 'Employees'),
            on('p1', 1.6, -0.7, 'orange', 'Eng', { ic: 'key', b: [tl('m5_readAll')] }),
            on('p2', 5.2, -0.7, 'orange', 'Sales', { ic: 'key', b: [tl('m5_readAll')] })
          ],
          f: [['cl', 'p1', 2, 'heavy'], ['cl', 'p2', 2, 'heavy']]
        }) }
      ]
    },

    choosedb: {
      min: 7, lvl: 'beg', mod: 4, steps: [
        /* 1 Four decision criteria */
        { k: 'context', s: () => ({
          e: [
            blk('ch', ...at(0, 0), 'violet', tl('m5_choice'), { s: 2.3, h: 34, ic: 'db' }),
            blk('c1', ...at(-12, -9), 'blue', tl('m5_dataShape'), { s: 2.0, h: 28, ic: 'box' }),
            blk('c2', ...at(-12, 9), 'green', tl('m5_queries'), { s: 2.0, h: 28, ic: 'api' }),
            blk('c3', ...at(12, -9), 'orange', tl('m5_scaleSpeed'), { s: 2.0, h: 28, ic: 'gauge' }),
            blk('c4', ...at(12, 9), 'yellow', tl('m5_opsLoad'), { s: 2.0, h: 28, ic: 'gear' })
          ],
          l: [['c1', 'ch'], ['c2', 'ch'], ['c3', 'ch'], ['c4', 'ch']]
        }) },
        /* 2 Amazon RDS vs Amazon Aurora */
        { k: 'concept', s: () => ({
          e: [
            blk('rd', ...at(-9, 0), 'blue', 'Amazon RDS', { s: 2.3, h: 34, ic: 'db', b: [tl('m5_sixEngines')] }),
            blk('au', ...at(9, 0), 'violet', 'Amazon Aurora', { s: 2.3, h: 34, ic: 'cloud', b: ['MySQL · PG', 'ok'] })
          ],
          l: [['rd', 'au']]
        }) },
        /* 3 Relational (RDS/Aurora) vs NoSQL (DynamoDB) */
        { k: 'tradeoff', s: () => ({
          e: [
            blk('sq', ...at(-9, 0), 'blue', 'RDS · Aurora', { s: 2.3, h: 34, ic: 'db', b: ['SQL · JOINs'] }),
            blk('no', ...at(9, 0), 'green', 'DynamoDB', { s: 2.3, h: 34, ic: 'key', b: [tl('m5_msAutoScale')] })
          ],
          l: [['sq', 'no']]
        }) },
        /* 4 Adding ElastiCache as a speed layer */
        { k: 'concept', s: () => ({
          e: [
            blk('ap', ...at(-13, 0), 'blue', tl('m5_app'), { s: 2.0, h: 28, ic: 'web' }),
            blk('ec', ...at(-1, 0), 'orange', 'ElastiCache', { s: 2.2, h: 32, ic: 'gauge', b: [tl('m5_microsec'), 'ok'] }),
            blk('db', ...at(12, 0), 'violet', 'RDS · DDB', { s: 2.1, h: 30, ic: 'db', b: [tl('m5_durable')] })
          ],
          f: [['ap', 'ec', 3], ['ec', 'db', 1]]
        }) },
        /* 5 Worked Employee Directory fit */
        { k: 'solution', s: () => ({
          e: [
            blk('ap', ...at(-13, 0), 'blue', tl('m5_app'), { s: 2.0, h: 28, ic: 'web' }),
            blk('ec', ...at(-1, -7), 'orange', 'ElastiCache', { s: 2.0, h: 28, ic: 'gauge', b: [tl('m5_hotReads')] }),
            blk('rd', ...at(-1, 7), 'blue', 'RDS / Aurora', { s: 2.1, h: 30, ic: 'db', b: [tl('m5_staffJoins'), 'ok'] }),
            blk('dy', ...at(12, 0), 'green', 'DynamoDB', { s: 2.1, h: 30, ic: 'key', b: [tl('m5_keyLookups')] })
          ],
          f: [['ap', 'ec', 2], ['ap', 'rd', 2], ['ap', 'dy', 1]]
        }) },
        /* 6 Summary comparison across RDS, Aurora, DynamoDB, ElastiCache */
        { k: 'summary', s: () => ({
          e: [
            blk('rd', ...at(-12, -7), 'blue', 'RDS', { s: 2.0, h: 28, ic: 'db', b: ['SQL · 6 eng'] }),
            blk('au', ...at(12, -7), 'violet', 'Aurora', { s: 2.0, h: 28, ic: 'cloud', b: ['MySQL · PG'] }),
            blk('dy', ...at(-12, 7), 'green', 'DynamoDB', { s: 2.0, h: 28, ic: 'key', b: [tl('m5_msScale')] }),
            blk('ec', ...at(12, 7), 'orange', 'ElastiCache', { s: 2.0, h: 28, ic: 'gauge', b: [tl('m5_microsec')] })
          ],
          l: [['rd', 'au'], ['rd', 'dy'], ['dy', 'ec']]
        }) }
      ]
    }
  };
})({ ...H, sl, on, cell }),
/* mod6 */
...(function buildChunkScenes(H) {
  const { blk, users, at, tl } = H;
  const sl = H.sl || ((id, x, y, w, d, c, lb, o = {}) => ({
    id, t: 'slab', x, y, w, d, th: o.th || 12, z: o.z || 0, c, lb, lr: o.lr ? 1 : 0, st: o.st || '',
  }));
  const on = H.on || ((id, x, y, c, lb, o = {}) => blk(id, x, y, c, lb, { z: 12, s: 1.6, h: 27, ...o }));
  const cell = H.cell || ((X, Y, i, j) => [X + 1.4 + j * 2.9, Y + 1.3 + i * 2.6]);

  return {
    /* ==================== 1. Monitoring ==================== */
    monitoring: {
      min: 6,
      lvl: 'beg',
      mod: 5,
      steps: [
        /* 1 No visibility into production health */
        {
          k: 'context',
          s: () => ({
            e: [
              users(4, ...at(-14, 0), tl('m6_users')),
              sl('vp', -2, -4, 9.2, 6.2, 'blue', 'VPC'),
              on('ec', 0.8, -0.9, 'blue', 'EC2', { ic: 'srv', b: [tl('m6_blind')] }),
              on('rd', 5.2, -0.9, 'violet', 'RDS', { ic: 'db' }),
              blk('s3', ...at(14, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket' }),
            ],
            f: [['u', 'ec', 2], ['ec', 'rd', 1], ['ec', 's3', 1]],
          }),
        },
        /* 2 Problem: reactive user-reported outage */
        {
          k: 'problem',
          s: () => ({
            e: [
              users(6, ...at(-14, 0), tl('m6_users')),
              blk('ec', ...at(-1, 0), 'orange', 'EC2', { s: 2.2, h: 32, ic: 'srv', m: 95, b: [tl('m6_slow'), 'bad'] }),
              blk('op', ...at(13, 0), 'grey', tl('m6_operator'), { s: 2.1, h: 30, ic: 'user', b: [tl('m6_ticket')] }),
            ],
            f: [['u', 'ec', 3, 'bad'], ['u', 'op', 2, 'bad']],
          }),
        },
        /* 3 Solution: proactive monitoring loop */
        {
          k: 'solution',
          s: () => ({
            e: [
              blk('ec', ...at(-12, 0), 'blue', 'EC2', { s: 2.2, h: 32, ic: 'srv', m: 75 }),
              blk('mn', ...at(0, 0), 'yellow', tl('m6_monitor'), { s: 2.2, h: 32, ic: 'gauge', b: [tl('m6_earlyWarn'), 'ok'] }),
              blk('op', ...at(12, 0), 'green', tl('m6_operator'), { s: 2.1, h: 30, ic: 'user', b: [tl('m6_proactive'), 'ok'] }),
            ],
            f: [['ec', 'mn', 2], ['mn', 'op', 2]],
          }),
        },
        /* 4 Metrics and logs: two core signals */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ec', ...at(-12, 0), 'blue', tl('m6_app'), { s: 2.2, h: 32, ic: 'srv' }),
              blk('mt', ...at(2, -7), 'yellow', tl('m6_metrics'), { s: 2.1, h: 30, ic: 'gauge', b: [tl('m6_numbers')] }),
              blk('lg', ...at(2, 7), 'violet', tl('m6_logs'), { s: 2.1, h: 30, ic: 'log', b: [tl('m6_records')] }),
              blk('op', ...at(14, 0), 'green', tl('m6_insight'), { s: 2.0, h: 28, ic: 'check' }),
            ],
            f: [['ec', 'mt', 2], ['ec', 'lg', 2], ['mt', 'op', 1], ['lg', 'op', 1]],
          }),
        },
        /* 5 Events and alarms: state changes and thresholds */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ev', ...at(-11, -7), 'orange', tl('m6_events'), { s: 2.1, h: 30, ic: 'cal', b: [tl('m6_stateChg')] }),
              blk('mt', ...at(-11, 7), 'yellow', tl('m6_metrics'), { s: 2.1, h: 30, ic: 'gauge', m: 85 }),
              blk('al', ...at(1, 0), 'orange', tl('m6_alarms'), { s: 2.2, h: 32, ic: 'bug', b: [tl('m6_threshold')] }),
              blk('ac', ...at(13, 0), 'green', tl('m6_action'), { s: 2.1, h: 30, ic: 'loop', b: [tl('m6_notifyScale'), 'ok'] }),
            ],
            f: [['ev', 'al', 1], ['mt', 'al', 2], ['al', 'ac', 2]],
          }),
        },
        /* 6 Summary: continuous observability keeps the directory healthy */
        {
          k: 'summary',
          s: () => ({
            e: [
              sl('vp', -2, -3, 8.6, 5.4, 'blue', tl('m6_app')),
              on('ec', 0.5, -0.3, 'blue', 'EC2', { ic: 'srv' }),
              on('rd', 4.6, -0.3, 'violet', 'RDS', { ic: 'db' }),
              blk('mn', ...at(11, -6), 'yellow', tl('m6_telemetry'), { s: 2.1, h: 30, ic: 'gauge', b: [tl('m6_fourSignals')] }),
              blk('al', ...at(11, 6), 'green', tl('m6_response'), { s: 2.1, h: 30, ic: 'check', b: [tl('m6_proactive'), 'ok'] }),
            ],
            f: [['ec', 'mn', 2], ['rd', 'mn', 1], ['mn', 'al', 2]],
          }),
        },
      ],
    },

    /* ==================== 2. Amazon CloudWatch ==================== */
    cloudwatch: {
      min: 8,
      lvl: 'beg',
      mod: 5,
      steps: [
        /* 1 CloudWatch collects operational telemetry across AWS */
        {
          k: 'context',
          s: () => ({
            e: [
              blk('ec', ...at(-12, -8), 'blue', 'EC2', { s: 2.0, h: 28, ic: 'srv' }),
              blk('rd', ...at(-12, 0), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db' }),
              blk('lb', ...at(-12, 8), 'orange', 'ELB', { s: 2.0, h: 28, ic: 'svc' }),
              blk('cw', ...at(2, 0), 'yellow', 'CloudWatch', { s: 2.4, h: 36, ic: 'gauge', b: [tl('m6_obsHub'), 'ok'] }),
              blk('op', ...at(14, 0), 'green', tl('m6_team'), { s: 2.0, h: 28, ic: 'user' }),
            ],
            f: [['ec', 'cw', 2], ['rd', 'cw', 1], ['lb', 'cw', 1], ['cw', 'op', 2]],
          }),
        },
        /* 2 CloudWatch Metrics: built-in and custom */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ec', ...at(-12, -6), 'blue', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: ['CPU'] }),
              blk('ap', ...at(-12, 6), 'orange', tl('m6_app'), { s: 2.0, h: 28, ic: 'web', b: [tl('m6_custom')] }),
              sl('ns', -1, -3, 8.6, 5.4, 'yellow', 'CloudWatch Metrics'),
              on('m1', 1.4, -0.3, 'blue', tl('m6_vended'), { ic: 'gauge' }),
              on('m2', 5.2, -0.3, 'green', tl('m6_custom'), { ic: 'gauge' }),
            ],
            f: [['ec', 'm1', 2], ['ap', 'm2', 2]],
          }),
        },
        /* 3 CloudWatch Logs and Logs Insights */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ec', ...at(-13, 0), 'blue', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: ['stdout'] }),
              sl('lg', -2, -3, 8.6, 5.4, 'violet', 'CloudWatch Logs'),
              on('ls', 1.2, -0.3, 'paper', tl('m6_logStream'), { ic: 'log' }),
              on('li', 5.0, -0.3, 'yellow', 'Logs Insights', { ic: 'term', b: [tl('m6_query'), 'ok'] }),
            ],
            f: [['ec', 'ls', 2], ['ls', 'li', 2]],
          }),
        },
        /* 4 CloudWatch Dashboards: single-pane operational view */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('mt', ...at(-12, -7), 'yellow', tl('m6_metrics'), { s: 2.0, h: 28, ic: 'gauge' }),
              blk('lg', ...at(-12, 7), 'violet', tl('m6_logs'), { s: 2.0, h: 28, ic: 'log' }),
              blk('db', ...at(2, 0), 'blue', 'Dashboard', { s: 2.4, h: 36, ic: 'web', b: [tl('m6_singleView'), 'ok'] }),
              blk('op', ...at(14, 0), 'green', tl('m6_operator'), { s: 2.0, h: 28, ic: 'user' }),
            ],
            f: [['mt', 'db', 2], ['lg', 'db', 1], ['db', 'op', 2]],
          }),
        },
        /* 5 CloudWatch Alarms: OK, ALARM, INSUFFICIENT_DATA */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('s1', ...at(-12, 0), 'green', 'OK', { s: 2.1, h: 30, ic: 'check', b: [tl('m6_withinLim'), 'ok'] }),
              blk('s2', ...at(0, 0), 'orange', 'ALARM', { s: 2.1, h: 30, ic: 'bug', m: 88, b: [tl('m6_breached'), 'bad'] }),
              blk('s3', ...at(12, 0), 'grey', 'INSUFFICIENT_DATA', { s: 2.1, h: 30, ic: 'queue', b: [tl('m6_noData')] }),
            ],
            l: [['s1', 's2'], ['s3', 's1', 'd']],
          }),
        },
        /* 6 Alarm actions: SNS notifications and Auto Scaling */
        {
          k: 'solution',
          s: () => ({
            e: [
              blk('mt', ...at(-13, 0), 'yellow', 'CPU > 70%', { s: 2.1, h: 30, ic: 'gauge', m: 85 }),
              blk('al', ...at(-1, 0), 'orange', 'CloudWatch Alarm', { s: 2.2, h: 32, ic: 'bug', b: ['ALARM', 'bad'] }),
              blk('sn', ...at(12, -7), 'green', 'Amazon SNS', { s: 2.1, h: 30, ic: 'queue', b: [tl('m6_emailAlert'), 'ok'] }),
              blk('as', ...at(12, 7), 'blue', 'Auto Scaling', { s: 2.1, h: 30, ic: 'loop', b: [tl('m6_addEc2'), 'ok'] }),
            ],
            f: [['mt', 'al', 2], ['al', 'sn', 2], ['al', 'as', 2]],
          }),
        },
        /* 7 Trade-off / distinction: CloudWatch vs AWS CloudTrail */
        {
          k: 'tradeoff',
          s: () => ({
            e: [
              sl('l1', -8, 1, 7.6, 5.2, 'yellow', 'Amazon CloudWatch'),
              on('c1', -5.7, 3.6, 'blue', tl('m6_metrics'), { ic: 'gauge' }),
              on('c2', -2.5, 3.6, 'violet', tl('m6_logs'), { ic: 'log', b: [tl('m6_healthObs')] }),
              sl('l2', 3, -10, 7.6, 5.2, 'orange', 'AWS CloudTrail', { lr: 1 }),
              on('t1', 5.3, -7.4, 'orange', 'API Calls', { ic: 'lock' }),
              on('t2', 8.5, -7.4, 'green', tl('m6_audit'), { ic: 'shield', b: [tl('m6_whoWhatWhen')] }),
            ],
            l: [['c2', 't1', 'd']],
          }),
        },
      ],
    },

    /* ==================== 3. Solution Optimization ==================== */
    optimization: {
      min: 7,
      lvl: 'beg',
      mod: 5,
      steps: [
        /* 1 Availability vs Reliability */
        {
          k: 'context',
          s: () => ({
            e: [
              blk('av', ...at(-7, 0), 'green', tl('m6_avail'), { s: 2.3, h: 34, ic: 'check', b: [tl('m6_reachable')] }),
              blk('rl', ...at(7, 0), 'blue', tl('m6_reliable'), { s: 2.3, h: 34, ic: 'shield', b: [tl('m6_recovers')] }),
            ],
            l: [['av', 'rl']],
          }),
        },
        /* 2 Problem: single EC2 in one AZ is a SPOF */
        {
          k: 'problem',
          s: () => ({
            e: [
              users(6, ...at(-14, 0), tl('m6_users')),
              sl('a1', -2, -3, 6.4, 5.2, 'red', 'AZ 1', { st: 'down' }),
              on('ec', 1.2, -0.4, 'grey', 'EC2', { ic: 'srv', st: 'dead', b: ['SPOF', 'bad'] }),
              sl('a2', 7, -3, 5.0, 5.2, 'paper', 'AZ 2', { lr: 1 }),
            ],
            f: [['u', 'ec', 3, 'bad']],
          }),
        },
        /* 3 Trade-off: Vertical scaling (scale up) */
        {
          k: 'tradeoff',
          s: () => ({
            e: [
              blk('sm', ...at(-11, 0), 'grey', 't3.small', { s: 1.8, h: 24, ic: 'srv', b: ['2 vCPU'] }),
              blk('lg', ...at(2, 0), 'orange', 'm5.4xlarge', { s: 2.6, h: 44, ic: 'srv', b: [tl('m6_stillSpof'), 'bad'] }),
              blk('st', ...at(14, 0), 'grey', tl('m6_ceiling'), { s: 1.9, h: 28, ic: 'lock' }),
            ],
            f: [['sm', 'lg', 2]],
            l: [['lg', 'st', 'd']],
          }),
        },
        /* 4 Solution: Horizontal scaling (scale out) */
        {
          k: 'solution',
          s: () => ({
            e: [
              users(6, ...at(-14, 0), tl('m6_users')),
              blk('lb', ...at(-4, 0), 'yellow', 'ELB', { s: 2.0, h: 28, ic: 'svc' }),
              blk('e1', ...at(9, -8), 'green', 'EC2 #1', { s: 2.0, h: 28, ic: 'srv', b: ['ok', 'ok'] }),
              blk('e2', ...at(9, 0), 'green', 'EC2 #2', { s: 2.0, h: 28, ic: 'srv', b: ['ok', 'ok'] }),
              blk('e3', ...at(9, 8), 'green', 'EC2 #3', { s: 2.0, h: 28, ic: 'srv', b: ['ok', 'ok'] }),
            ],
            f: [['u', 'lb', 3], ['lb', 'e1', 1], ['lb', 'e2', 1], ['lb', 'e3', 1]],
          }),
        },
        /* 5 Multi-AZ horizontal scaling removes AZ SPOF */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('lb', ...at(-11, 0), 'yellow', 'ELB', { s: 2.1, h: 30, ic: 'svc' }),
              sl('a1', -1, -7, 5.4, 4.6, 'red', 'AZ 1', { st: 'down' }),
              on('e1', 1.7, -4.7, 'grey', 'EC2', { ic: 'srv', st: 'dead' }),
              sl('a2', -1, 1, 5.4, 4.6, 'green', 'AZ 2', { lr: 1 }),
              on('e2', 1.7, 3.3, 'green', 'EC2', { ic: 'srv', b: [tl('m6_active'), 'ok'] }),
            ],
            f: [['lb', 'e1', 1, 'bad'], ['lb', 'e2', 3]],
          }),
        },
        /* 6 Summary: resilient architecture pattern */
        {
          k: 'summary',
          s: () => ({
            e: [
              users(4, ...at(-14, 0), tl('m6_users')),
              blk('lb', ...at(-4, 0), 'yellow', 'ELB', { s: 2.1, h: 30, ic: 'svc', b: [tl('m6_route')] }),
              blk('as', ...at(7, -8), 'blue', 'Auto Scaling', { s: 2.0, h: 28, ic: 'loop', b: [tl('m6_scaleOut')] }),
              blk('e1', ...at(7, 2), 'green', 'EC2 (AZ 1)', { s: 2.0, h: 28, ic: 'srv', b: ['ok', 'ok'] }),
              blk('e2', ...at(7, 10), 'green', 'EC2 (AZ 2)', { s: 2.0, h: 28, ic: 'srv', b: ['ok', 'ok'] }),
            ],
            f: [['u', 'lb', 2], ['lb', 'e1', 1], ['lb', 'e2', 1]],
            l: [['as', 'e1'], ['as', 'e2']],
          }),
        },
      ],
    },

    /* ==================== 4. Traffic Routing with Elastic Load Balancing ==================== */
    elb: {
      min: 8,
      lvl: 'beg',
      mod: 5,
      steps: [
        /* 1 Single DNS entry point in front of changing EC2 IPs */
        {
          k: 'context',
          s: () => ({
            e: [
              users(5, ...at(-14, 0), tl('m6_users')),
              blk('lb', ...at(-3, 0), 'yellow', 'ELB', { s: 2.2, h: 32, ic: 'svc', b: ['DNS'] }),
              blk('e1', ...at(10, -6), 'blue', 'EC2 #1', { s: 2.0, h: 28, ic: 'srv' }),
              blk('e2', ...at(10, 6), 'blue', 'EC2 #2', { s: 2.0, h: 28, ic: 'srv' }),
            ],
            f: [['u', 'lb', 3], ['lb', 'e1', 2], ['lb', 'e2', 2]],
          }),
        },
        /* 2 ELB types as alternatives */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('al', ...at(-11, 0), 'blue', 'ALB', { s: 2.2, h: 32, ic: 'web', b: ['L7 HTTP/S'] }),
              blk('nl', ...at(0, 0), 'green', 'NLB', { s: 2.2, h: 32, ic: 'router', b: ['L4 TCP/UDP'] }),
              blk('gw', ...at(11, 0), 'violet', 'GWLB', { s: 2.2, h: 32, ic: 'shield', b: [tl('m6_appliances')] }),
            ],
            l: [['al', 'nl', 'd'], ['nl', 'gw', 'd']],
          }),
        },
        /* 3 Listeners check protocol, port, and rules */
        {
          k: 'concept',
          s: () => ({
            e: [
              users(4, ...at(-14, 0), tl('m6_users')),
              sl('al', -3, -3, 8.6, 5.4, 'yellow', 'ALB'),
              on('ls', -0.4, -0.3, 'orange', tl('m6_listener'), { ic: 'globe', b: ['HTTPS:443'] }),
              on('rl', 3.4, -0.3, 'blue', tl('m6_rule'), { ic: 'link', b: ['/api/*'] }),
              blk('tg', ...at(12, 0), 'green', tl('m6_targetGrp'), { s: 2.1, h: 30, ic: 'svc' }),
            ],
            f: [['u', 'ls', 2], ['ls', 'rl', 2], ['rl', 'tg', 2]],
          }),
        },
        /* 4 Target groups hold registered targets across AZs */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('lb', ...at(-13, 0), 'yellow', 'ALB', { s: 2.1, h: 30, ic: 'svc' }),
              sl('tg', -2, -3.5, 9.2, 5.4, 'green', tl('m6_targetGrp')),
              on('t1', 0.8, -0.8, 'blue', 'EC2 (AZ 1)', { ic: 'srv', b: [tl('m6_port80')] }),
              on('t2', 5.0, -0.8, 'blue', 'EC2 (AZ 2)', { ic: 'srv', b: [tl('m6_port80')] }),
            ],
            f: [['lb', 't1', 2], ['lb', 't2', 2]],
          }),
        },
        /* 5 Health checks skip unhealthy targets */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('lb', ...at(-12, 0), 'yellow', 'ALB', { s: 2.2, h: 32, ic: 'svc', b: ['/health'] }),
              blk('h1', ...at(6, -7), 'green', 'EC2 #1', { s: 2.1, h: 30, ic: 'srv', b: [tl('m6_healthy'), 'ok'] }),
              blk('h2', ...at(6, 7), 'grey', 'EC2 #2', { s: 2.1, h: 30, ic: 'srv', b: [tl('m6_unhealthy'), 'bad'] }),
            ],
            f: [['lb', 'h1', 2, 'hc'], ['lb', 'h2', 2, 'hc'], ['lb', 'h1', 3]],
          }),
        },
        /* 6 Multi-AZ failover routes around an unhealthy zone */
        {
          k: 'solution',
          s: () => ({
            e: [
              users(4, ...at(-15, 0), tl('m6_users')),
              blk('lb', ...at(-5, 0), 'yellow', 'ALB', { s: 2.1, h: 30, ic: 'svc' }),
              sl('a1', 3, -7, 5.2, 4.4, 'red', 'AZ 1', { st: 'down' }),
              on('e1', 5.6, -4.8, 'grey', 'EC2', { ic: 'srv', st: 'dead' }),
              sl('a2', 3, 1, 5.2, 4.4, 'green', 'AZ 2', { lr: 1 }),
              on('e2', 5.6, 3.2, 'green', 'EC2', { ic: 'srv', b: [tl('m6_healthy'), 'ok'] }),
            ],
            f: [['u', 'lb', 3], ['lb', 'e1', 1, 'bad'], ['lb', 'e2', 3]],
          }),
        },
        /* 7 Summary: ALB front door for Employee Directory */
        {
          k: 'summary',
          s: () => ({
            e: [
              users(4, ...at(-14, 0), tl('m6_users')),
              blk('al', ...at(-3, 0), 'yellow', 'ALB', { s: 2.2, h: 32, ic: 'svc', b: ['HTTPS:443', 'ok'] }),
              blk('e1', ...at(10, -7), 'green', 'Dir EC2 (AZ 1)', { s: 2.0, h: 28, ic: 'srv', b: [tl('m6_healthy'), 'ok'] }),
              blk('e2', ...at(10, 7), 'green', 'Dir EC2 (AZ 2)', { s: 2.0, h: 28, ic: 'srv', b: [tl('m6_healthy'), 'ok'] }),
            ],
            f: [['u', 'al', 3], ['al', 'e1', 2], ['al', 'e2', 2], ['al', 'e1', 1, 'hc'], ['al', 'e2', 1, 'hc']],
          }),
        },
      ],
    },

    /* ==================== 5. Amazon EC2 Auto Scaling (Demo) ==================== */
    autoscaling: {
      min: 14,
      lvl: 'beg',
      mod: 5,
      steps: [
        /* 1 Problem: static capacity vs changing demand */
        {
          k: 'context',
          s: () => ({
            e: [
              users(8, ...at(-14, 0), tl('m6_peakLoad')),
              blk('e1', ...at(1, -6), 'orange', 'EC2 #1', { s: 2.1, h: 30, ic: 'srv', m: 92 }),
              blk('e2', ...at(1, 6), 'orange', 'EC2 #2', { s: 2.1, h: 30, ic: 'srv', m: 90 }),
              blk('nw', ...at(13, 0), 'grey', tl('m6_nightIdle'), { s: 2.0, h: 28, ic: 'cal', b: [tl('m6_wasted')] }),
            ],
            f: [['u', 'e1', 3, 'heavy'], ['u', 'e2', 3, 'heavy']],
          }),
        },
        /* 2 Launch template blueprint */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('lt', ...at(-9, 0), 'violet', 'Launch Template', { s: 2.3, h: 34, ic: 'log', b: ['AMI + t3 + IAM'] }),
              blk('e1', ...at(7, -6), 'blue', 'EC2 #1', { s: 2.0, h: 28, ic: 'srv' }),
              blk('e2', ...at(7, 6), 'blue', 'EC2 #2', { s: 2.0, h: 28, ic: 'srv' }),
            ],
            f: [['lt', 'e1', 2], ['lt', 'e2', 2]],
          }),
        },
        /* 3 Auto Scaling group across Availability Zones */
        {
          k: 'concept',
          s: () => ({
            e: [
              sl('asg', -3, -4, 10.2, 6.4, 'blue', 'Auto Scaling Group'),
              on('e1', 0.2, -0.8, 'green', 'EC2 (AZ 1)', { ic: 'srv', b: ['ok', 'ok'] }),
              on('e2', 4.6, -0.8, 'green', 'EC2 (AZ 2)', { ic: 'srv', b: ['ok', 'ok'] }),
              blk('lt', ...at(-13, 0), 'violet', 'Launch Template', { s: 2.0, h: 28, ic: 'log' }),
            ],
            f: [['lt', 'e1', 1], ['lt', 'e2', 1]],
          }),
        },
        /* 4 Minimum, desired, and maximum capacity */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('mn', ...at(-11, 0), 'green', 'Min: 2', { s: 2.1, h: 30, ic: 'shield', b: [tl('m6_floor')] }),
              blk('ds', ...at(0, 0), 'blue', 'Desired: 3', { s: 2.2, h: 32, ic: 'check', b: [tl('m6_running'), 'ok'] }),
              blk('mx', ...at(11, 0), 'orange', 'Max: 6', { s: 2.1, h: 30, ic: 'lock', b: [tl('m6_ceiling')] }),
            ],
            l: [['mn', 'ds'], ['ds', 'mx']],
          }),
        },
        /* 5 Target tracking scaling policy */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('cw', ...at(-12, 0), 'yellow', 'CloudWatch', { s: 2.1, h: 30, ic: 'gauge', m: 82, b: [tl('m6_target50')] }),
              blk('pl', ...at(0, 0), 'orange', tl('m6_policy'), { s: 2.2, h: 32, ic: 'loop', b: ['Target Tracking'] }),
              blk('e1', ...at(12, -6), 'green', 'EC2 #1', { s: 1.9, h: 28, ic: 'srv' }),
              blk('e2', ...at(12, 6), 'green', 'EC2 #2', { s: 1.9, h: 28, ic: 'srv', st: 'hi', b: [tl('m6_added'), 'ok'] }),
            ],
            f: [['cw', 'pl', 2], ['pl', 'e2', 2]],
          }),
        },
        /* 6 Automatic replacement of unhealthy instances */
        {
          k: 'solution',
          s: () => ({
            e: [
              blk('lb', ...at(-12, 0), 'yellow', 'ELB + EC2', { s: 2.1, h: 30, ic: 'svc', b: [tl('m6_hcFail'), 'bad'] }),
              blk('bad', ...at(1, -6), 'grey', 'EC2 #1', { s: 2.0, h: 28, ic: 'srv', st: 'dead', b: [tl('m6_terminated'), 'bad'] }),
              blk('new', ...at(1, 6), 'green', 'EC2 #2', { s: 2.0, h: 28, ic: 'srv', st: 'hi', b: [tl('m6_replaced'), 'ok'] }),
              blk('as', ...at(13, 0), 'blue', 'Auto Scaling', { s: 2.1, h: 30, ic: 'loop', b: ['Desired: 2'] }),
            ],
            f: [['lb', 'bad', 1, 'hc'], ['as', 'new', 2]],
          }),
        },
        /* 7 Demo 1: create target group */
        {
          k: 'solution',
          cmd: 'aws elbv2 create-target-group --name dir-tg --protocol HTTP --port 80 --target-type instance --vpc-id vpc-0123456789abcdef0',
          s: () => ({
            e: [
              blk('cli', ...at(-12, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
              sl('vp', -2, -3, 7.8, 5.4, 'blue', 'VPC'),
              on('tg', 1.9, -0.3, 'green', 'dir-tg', { ic: 'svc', st: 'hi', b: ['HTTP:80', 'ok'] }),
            ],
            f: [['cli', 'tg', 2]],
          }),
        },
        /* 8 Demo 2: create ALB and HTTP listener */
        {
          k: 'solution',
          cmd: 'aws elbv2 create-load-balancer --name dir-alb --subnets subnet-1111aaaa subnet-2222bbbb --security-groups sg-0123abcd',
          s: () => ({
            e: [
              blk('cli', ...at(-13, 0), 'orange', 'AWS CLI', { s: 2.0, h: 28, ic: 'term' }),
              blk('lb', ...at(-1, 0), 'yellow', 'dir-alb', { s: 2.3, h: 34, ic: 'svc', st: 'hi', b: ['2 subnets', 'ok'] }),
              blk('tg', ...at(12, 0), 'green', 'dir-tg', { s: 2.1, h: 30, ic: 'check', b: [tl('m6_listener80')] }),
            ],
            f: [['cli', 'lb', 2], ['lb', 'tg', 2]],
          }),
        },
        /* 9 Demo 3: create Multi-AZ Auto Scaling group */
        {
          k: 'solution',
          cmd: "aws autoscaling create-auto-scaling-group --auto-scaling-group-name dir-asg --launch-template LaunchTemplateName=dir-lt,Version='$Latest' --min-size 2 --max-size 6 --desired-capacity 2 --vpc-zone-identifier \"subnet-3333cccc,subnet-4444dddd\" --target-group-arns arn:aws:elasticloadbalancing:us-east-1:123456789012:targetgroup/dir-tg/11223344",
          s: () => ({
            e: [
              blk('lb', ...at(-13, 0), 'yellow', 'dir-alb', { s: 2.1, h: 30, ic: 'svc' }),
              sl('asg', -2, -4, 9.2, 6.2, 'blue', 'dir-asg'),
              on('e1', 0.8, -0.9, 'green', 'EC2 (AZ 1)', { ic: 'srv', b: ['ok', 'ok'] }),
              on('e2', 5.0, -0.9, 'green', 'EC2 (AZ 2)', { ic: 'srv', b: ['ok', 'ok'] }),
              blk('lt', ...at(14, 0), 'violet', 'dir-lt', { s: 2.0, h: 28, ic: 'log', b: ['2..6'] }),
            ],
            f: [['lb', 'e1', 2], ['lb', 'e2', 2]],
            l: [['lt', 'asg']],
          }),
        },
        /* 10 Demo 4: attach target tracking scaling policy */
        {
          k: 'summary',
          cmd: 'aws autoscaling put-scaling-policy --auto-scaling-group-name dir-asg --policy-name dir-cpu-50 --policy-type TargetTrackingScaling --target-tracking-configuration \'{"PredefinedMetricSpecification":{"PredefinedMetricType":"ASGAverageCPUUtilization"},"TargetValue":50.0}\'',
          s: () => ({
            e: [
              users(4, ...at(-15, 0), tl('m6_users')),
              blk('lb', ...at(-5, 0), 'yellow', 'dir-alb', { s: 2.1, h: 30, ic: 'svc' }),
              blk('e1', ...at(6, -6), 'green', 'EC2 (AZ 1)', { s: 2.0, h: 28, ic: 'srv', m: 48 }),
              blk('e2', ...at(6, 6), 'green', 'EC2 (AZ 2)', { s: 2.0, h: 28, ic: 'srv', m: 48 }),
              blk('cw', ...at(16, 0), 'orange', 'CPU 50%', { s: 2.0, h: 28, ic: 'gauge', b: [tl('m6_targetTrack'), 'ok'] }),
            ],
            f: [['u', 'lb', 2], ['lb', 'e1', 2], ['lb', 'e2', 2], ['e1', 'cw', 1], ['e2', 'cw', 1]],
          }),
        },
      ],
    },

    /* ==================== 6. Employee Directory Application Redesign ==================== */
    redesign: {
      min: 10,
      lvl: 'beg',
      mod: 5,
      steps: [
        /* 1 Before: Chapter 1 single-EC2 baseline (SPOF) */
        {
          k: 'problem',
          s: () => ({
            e: [
              users(4, ...at(-14, 0), tl('m6_users')),
              sl('vp', -2, -4, 8.6, 5.4, 'paper', 'VPC (1 AZ)'),
              on('ec', 0.8, -1.3, 'orange', 'EC2 (1x)', { ic: 'srv', b: ['SPOF', 'bad'] }),
              on('rd', 4.6, -1.3, 'violet', 'RDS (1x)', { ic: 'db' }),
              blk('s3', ...at(14, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket' }),
            ],
            f: [['u', 'ec', 2], ['ec', 'rd', 1], ['ec', 's3', 1]],
          }),
        },
        /* 2 Multi-AZ VPC with public and private subnets */
        {
          k: 'concept',
          s: () => ({
            e: [
              sl('vp', -2, -5, 14.5, 6.2, 'blue', 'Amazon VPC (2 AZs)'),
              on('ig', 0.6, -1.9, 'orange', 'IGW', { ic: 'globe' }),
              on('pb', 5.6, -1.9, 'green', tl('m6_publicSub'), { ic: 'router', b: ['ALB + NAT'] }),
              on('pr', 10.4, -1.9, 'violet', tl('m6_privateSub'), { ic: 'lock', b: ['EC2 + DB'] }),
            ],
            l: [['ig', 'pb'], ['pb', 'pr']],
          }),
        },
        /* 3 ALB in public subnets routing to EC2 Auto Scaling in private subnets */
        {
          k: 'solution',
          s: () => ({
            e: [
              users(5, ...at(-15, 0), tl('m6_users')),
              blk('ig', ...at(-7, 0), 'orange', 'IGW', { s: 1.9, h: 26, ic: 'globe' }),
              blk('lb', ...at(1, 0), 'yellow', 'ALB', { s: 2.2, h: 32, ic: 'svc', b: [tl('m6_publicSub')] }),
              blk('e1', ...at(12, -6), 'green', 'EC2 (AZ 1)', { s: 2.0, h: 28, ic: 'srv', b: ['ASG', 'ok'] }),
              blk('e2', ...at(12, 6), 'green', 'EC2 (AZ 2)', { s: 2.0, h: 28, ic: 'srv', b: ['ASG', 'ok'] }),
            ],
            f: [['u', 'ig', 3], ['ig', 'lb', 3], ['lb', 'e1', 2], ['lb', 'e2', 2]],
          }),
        },
        /* 4 IAM role on EC2 + NAT Gateway for outbound traffic */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('im', ...at(-10, -8), 'yellow', 'IAM Role', { s: 2.1, h: 30, ic: 'shield', b: [tl('m6_tempCreds')] }),
              blk('ec', ...at(-10, 4), 'blue', tl('m6_privateEc2'), { s: 2.2, h: 32, ic: 'srv' }),
              blk('nt', ...at(3, -4), 'orange', 'NAT GW', { s: 2.1, h: 30, ic: 'router', b: [tl('m6_outbound')] }),
              blk('s3', ...at(3, 8), 'green', 'S3', { s: 2.1, h: 30, ic: 'bucket', b: [tl('m6_photos')] }),
              blk('ig', ...at(14, -4), 'grey', 'IGW', { s: 1.9, h: 26, ic: 'globe' }),
            ],
            f: [['ec', 'nt', 1], ['nt', 'ig', 1], ['ec', 's3', 2]],
            l: [['im', 'ec']],
          }),
        },
        /* 5 Decoupled S3 storage + Multi-AZ RDS / DynamoDB */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ec', ...at(-12, 0), 'blue', 'EC2 ASG', { s: 2.2, h: 32, ic: 'srv' }),
              blk('s3', ...at(2, -8), 'green', 'Amazon S3', { s: 2.2, h: 32, ic: 'bucket', b: [tl('m6_photos'), 'ok'] }),
              blk('rd', ...at(2, 8), 'violet', 'RDS Multi-AZ', { s: 2.2, h: 32, ic: 'db', b: [tl('m6_standby'), 'ok'] }),
              blk('dy', ...at(14, 8), 'orange', 'DynamoDB', { s: 2.0, h: 28, ic: 'db', b: [tl('m6_altDb')] }),
            ],
            f: [['ec', 's3', 2], ['ec', 'rd', 2]],
            l: [['rd', 'dy', 'd']],
          }),
        },
        /* 6 CloudWatch observability + SNS + scaling feedback */
        {
          k: 'solution',
          s: () => ({
            e: [
              blk('al', ...at(-12, -5), 'orange', 'ALB', { s: 2.0, h: 28, ic: 'svc' }),
              blk('ec', ...at(-12, 6), 'blue', 'EC2 ASG', { s: 2.0, h: 28, ic: 'srv' }),
              blk('cw', ...at(1, 0), 'yellow', 'CloudWatch', { s: 2.3, h: 34, ic: 'gauge', b: [tl('m6_metricsLogs')] }),
              blk('sn', ...at(13, -5), 'green', 'SNS', { s: 2.0, h: 28, ic: 'queue', b: [tl('m6_alerts'), 'ok'] }),
              blk('as', ...at(13, 6), 'blue', 'Auto Scaling', { s: 2.0, h: 28, ic: 'loop', b: [tl('m6_scaleOut')] }),
            ],
            f: [['al', 'cw', 2], ['ec', 'cw', 2], ['cw', 'sn', 1], ['cw', 'as', 2]],
          }),
        },
        /* 7 Summary: full redesigned Employee Directory architecture */
        {
          k: 'summary',
          s: () => ({
            e: [
              users(4, ...at(-15, 0), tl('m6_users')),
              blk('lb', ...at(-5, 0), 'yellow', 'ALB + IGW', { s: 2.1, h: 30, ic: 'svc', b: [tl('m6_publicSub')] }),
              blk('as', ...at(5, -6), 'green', 'EC2 ASG', { s: 2.1, h: 30, ic: 'srv', b: ['2 AZ + IAM', 'ok'] }),
              blk('db', ...at(5, 6), 'violet', 'RDS / DDB', { s: 2.1, h: 30, ic: 'db', b: ['Multi-AZ'] }),
              blk('s3', ...at(15, -6), 'green', 'Amazon S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('m6_photos')] }),
              blk('cw', ...at(15, 6), 'orange', 'CloudWatch', { s: 2.0, h: 28, ic: 'gauge', b: [tl('m6_obsHub')] }),
            ],
            f: [['u', 'lb', 2], ['lb', 'as', 2], ['as', 'db', 1], ['as', 's3', 1], ['as', 'cw', 1]],
          }),
        },
        /* 8 Summary: what changed since Chapter 1 */
        {
          k: 'summary',
          s: () => ({
            e: [
              sl('b4', -8, 1, 6.4, 4.8, 'paper', tl('m6_ch1')),
              on('o1', -4.8, 3.4, 'grey', '1x EC2', { ic: 'srv', b: ['SPOF', 'bad'] }),
              sl('af', 3, -9, 7.6, 5.2, 'green', tl('m6_ch6'), { lr: 1 }),
              on('n1', 5.2, -6.4, 'yellow', 'ALB + ASG', { ic: 'svc', b: ['Multi-AZ', 'ok'] }),
              on('n2', 8.4, -6.4, 'blue', 'CloudWatch', { ic: 'gauge', b: [tl('m6_monitored'), 'ok'] }),
            ],
            f: [['o1', 'n1', 2]],
          }),
        },
      ],
    },
  };
})({ ...H, sl, on, cell }),
/* mod7 */
...(function buildChunkScenes(H) {
  const { node, nodes, pod, blk, cp, users, at, tl } = H;
  const sl = H.sl || ((id, x, y, w, d, c, lb, o = {}) => ({ id, t: 'slab', x, y, w, d, th: o.th || 12, z: o.z || 0, c, lb, lr: o.lr ? 1 : 0, st: o.st || '' }));
  const on = H.on || ((id, x, y, c, lb, o = {}) => blk(id, x, y, c, lb, { z: 12, s: 1.6, h: 27, ...o }));
  const cell = H.cell || ((X, Y, i, j) => [X + 1.4 + j * 2.9, Y + 1.3 + i * 2.6]);

  return {
    bedrockq: {
      min: 8,
      lvl: 'beg',
      mod: 6,
      steps: [
        /* 1 Foundation models & generative AI basics */
        {
          k: 'context',
          s: () => ({
            e: [
              blk('us', ...at(-14, 0), 'orange', tl('m7_staff'), { s: 2.0, h: 28, ic: 'user' }),
              blk('pr', ...at(-4, 0), 'yellow', tl('m7_prompt'), { s: 2.0, h: 28, ic: 'log' }),
              blk('fm', ...at(6, 0), 'violet', 'FM', { s: 2.3, h: 34, ic: 'cloud' }),
              blk('an', ...at(15, 0), 'green', tl('m7_answer'), { s: 2.0, h: 28, ic: 'check' })
            ],
            f: [['us', 'pr', 1], ['pr', 'fm', 2], ['fm', 'an', 2]]
          })
        },
        /* 2 Amazon Bedrock: serverless unified API across multiple FMs */
        {
          k: 'solution',
          s: () => ({
            e: [
              blk('ap', ...at(-14, 0), 'blue', tl('m7_dirApp'), { s: 2.1, h: 30, ic: 'srv' }),
              blk('api', ...at(-3, 0), 'yellow', 'Bedrock API', { s: 2.2, h: 32, ic: 'api', b: [tl('m7_serverless'), 'ok'] }),
              sl('bd', 5, -10, 5.4, 11.4, 'violet', 'Amazon Bedrock', { lr: 1 }),
              on('f1', 7.7, -8.0, 'blue', 'FM A', { ic: 'cloud' }),
              on('f2', 7.7, -4.3, 'green', 'FM B', { ic: 'cloud' }),
              on('f3', 7.7, -0.6, 'orange', 'FM C', { ic: 'cloud' })
            ],
            f: [['ap', 'api', 2], ['api', 'f1', 1], ['api', 'f2', 1], ['api', 'f3', 1]]
          })
        },
        /* 3 Knowledge Bases for RAG over private docs in S3 */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('s3', ...at(-13, -7), 'green', 'Amazon S3', { s: 2.1, h: 30, ic: 'bucket', b: [tl('m7_docs')] }),
              blk('kb', ...at(-2, -7), 'orange', 'Knowledge Base', { s: 2.2, h: 32, ic: 'db', b: [tl('m7_rag'), 'ok'] }),
              blk('ap', ...at(-13, 6), 'blue', tl('m7_dirApp'), { s: 2.1, h: 30, ic: 'srv' }),
              blk('fm', ...at(10, 0), 'violet', 'Bedrock FM', { s: 2.3, h: 34, ic: 'cloud' })
            ],
            f: [['s3', 'kb', 1], ['ap', 'kb', 1], ['kb', 'fm', 2], ['ap', 'fm', 2]]
          })
        },
        /* 4 Guardrails around FM calls and AI agents (AgentCore / Agents Classic) */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('ap', ...at(-14, 0), 'blue', tl('m7_dirApp'), { s: 2.0, h: 28, ic: 'srv' }),
              blk('ag', ...at(-3, 0), 'violet', 'Agents / AgentCore', { s: 2.3, h: 34, ic: 'gear', b: [tl('m7_multiStep')] }),
              sl('gs', -2.2, -11.8, 4.6, 4.6, 'yellow', 'Guardrails'),
              on('fm', 0.1, -9.5, 'violet', 'FM', { ic: 'cloud', b: [tl('m7_filter'), 'ok'] }),
              blk('kb', ...at(11, -1), 'orange', 'Knowledge Base', { s: 2.0, h: 28, ic: 'db' }),
              blk('fn', ...at(4, 8.5), 'green', 'Lambda API', { s: 2.0, h: 28, ic: 'fn', b: ['IAM role'] })
            ],
            f: [['ap', 'ag', 2], ['ag', 'fm', 2], ['ag', 'kb', 1], ['ag', 'fn', 1]]
          })
        },
        /* 5 Data privacy: customer prompts & data not used to train base FMs */
        {
          k: 'concept',
          s: () => ({
            e: [
              sl('ac', -2, -3, 9.2, 5.4, 'blue', tl('m7_yourAcct')),
              on('dt', 0.4, -0.3, 'green', tl('m7_prompt'), { ic: 'lock', b: [tl('m7_encrypted'), 'ok'] }),
              on('pf', 4.8, -0.3, 'violet', 'Bedrock', { ic: 'shield', b: [tl('m7_privateCopy')] }),
              sl('pv', 8.0, -13.5, 5.0, 5.4, 'grey', tl('m7_baseFm')),
              on('bf', 10.5, -10.8, 'grey', 'Base FM', { ic: 'lock', b: [tl('m7_noTrain'), 'ok'] })
            ],
            f: [['dt', 'pf', 2]]
          })
        },
        /* 6 Turnkey workplace AI assistant (Amazon Quick / existing Q Business): connectors & ACLs */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('us', ...at(-14, 0), 'orange', tl('m7_staff'), { s: 2.0, h: 28, ic: 'user' }),
              blk('qb', ...at(-2, 0), 'blue', 'Quick / Q Business', { s: 2.3, h: 34, ic: 'web', b: [tl('m7_aclFilter'), 'ok'] }),
              blk('cn', ...at(8, 0), 'yellow', tl('m7_connectors'), { s: 2.0, h: 28, ic: 'link' }),
              blk('s3', ...at(16, -7), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket' }),
              blk('wk', ...at(16, 7), 'paper', tl('m7_wiki'), { s: 1.9, h: 26, ic: 'log' })
            ],
            f: [['us', 'qb', 2], ['s3', 'cn', 1], ['wk', 'cn', 1], ['cn', 'qb', 2]]
          })
        },
        /* 7 Summary: Choosing Bedrock vs turnkey workplace assistant (Amazon Quick / Q Business) */
        {
          k: 'summary',
          s: () => ({
            e: [
              sl('b1', 0, 0, 8.2, 4.8, 'violet', 'Amazon Bedrock'),
              on('ba', 1.8, 2.4, 'blue', tl('m7_dirApp'), { ic: 'srv' }),
              on('bb', 6.2, 2.4, 'violet', 'API + RAG', { ic: 'api', b: [tl('m7_buildCustom'), 'ok'] }),
              sl('q1', 10.5, -10.5, 8.2, 4.8, 'blue', 'Quick / Q Business'),
              on('qa', 12.3, -8.1, 'blue', 'AI Chat', { ic: 'web' }),
              on('qb', 16.7, -8.1, 'yellow', 'ACLs', { ic: 'lock', b: [tl('m7_turnkey'), 'ok'] })
            ],
            f: [['ba', 'bb', 2], ['qa', 'qb', 2]]
          })
        }
      ]
    },

    qdeveloper: {
      min: 6,
      lvl: 'beg',
      mod: 6,
      steps: [
        /* 1 Builder overload & what Amazon Q Developer is */
        {
          k: 'context',
          s: () => ({
            e: [
              blk('dv', ...at(-13, 0), 'orange', tl('m7_developer'), { s: 2.0, h: 28, ic: 'user' }),
              blk('dk', ...at(-2, 0), 'paper', tl('m7_slowHelp'), { s: 2.1, h: 30, ic: 'bug', b: ['IAM · CLI · code'] }),
              blk('ap', ...at(11, 0), 'blue', tl('m7_dirApp'), { s: 2.2, h: 32, ic: 'srv' })
            ],
            f: [['dv', 'dk', 2], ['dk', 'ap', 1, 'heavy']]
          })
        },
        /* 2 Where AWS builder assistance runs: IDE (Q -> Kiro), Console (AWS assistant), CLI (Kiro CLI) */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('qd', ...at(-12, 0), 'violet', tl('m7_builderAi'), { s: 2.2, h: 32, ic: 'cloud' }),
              blk('id', ...at(5, -13), 'blue', 'IDE', { s: 2.1, h: 30, ic: 'term', b: ['Q IDE → Kiro'] }),
              blk('co', ...at(5, 0), 'green', 'AWS Console', { s: 2.1, h: 30, ic: 'web', b: ['AWS assistant'] }),
              blk('cl', ...at(5, 13), 'orange', 'Terminal', { s: 2.1, h: 30, ic: 'api', b: ['Kiro CLI'] })
            ],
            f: [['qd', 'id', 1], ['qd', 'co', 1], ['qd', 'cl', 1]]
          })
        },
        /* 3 IDE capabilities: inline completions, chat, tests, refactoring */
        {
          k: 'solution',
          s: () => ({
            e: [
              blk('dv', ...at(-14, 0), 'orange', tl('m7_developer'), { s: 2.0, h: 28, ic: 'user' }),
              blk('id', ...at(-3, 0), 'blue', 'IDE', { s: 2.2, h: 32, ic: 'term', b: [tl('m7_inlineChat')] }),
              blk('qd', ...at(7, 0), 'violet', 'Q IDE / Kiro', { s: 2.2, h: 32, ic: 'cloud' }),
              blk('ts', ...at(16, 0), 'green', tl('m7_tests'), { s: 2.0, h: 28, ic: 'check', b: ['ok'] })
            ],
            f: [['dv', 'id', 2], ['id', 'qd', 2], ['qd', 'ts', 2]]
          })
        },
        /* 4 AWS service & troubleshooting help in Console (AWS assistant) and Kiro CLI */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('er', ...at(-13, 0), 'orange', tl('m7_awsError'), { s: 2.1, h: 30, ic: 'srv', b: ['IAM · VPC', 'bad'] }),
              blk('co', ...at(-2, 0), 'blue', 'Console / CLI', { s: 2.1, h: 30, ic: 'web' }),
              blk('qd', ...at(8, 0), 'violet', 'AWS assistant', { s: 2.2, h: 32, ic: 'cloud', b: ['+ Kiro CLI'] }),
              blk('fx', ...at(16, 0), 'green', tl('m7_fixGuide'), { s: 2.0, h: 28, ic: 'check' })
            ],
            f: [['er', 'co', 1, 'bad'], ['co', 'qd', 2], ['qd', 'fx', 2]]
          })
        },
        /* 5 Security vulnerability scanning and dev/upgrade agents */
        {
          k: 'concept',
          s: () => ({
            e: [
              blk('cd', ...at(-14, 0), 'paper', tl('m7_code'), { s: 2.0, h: 28, ic: 'log' }),
              blk('sc', ...at(-4, 0), 'yellow', tl('m7_secScan'), { s: 2.1, h: 30, ic: 'bug', b: ['SAST + IaC'] }),
              blk('ag', ...at(6, 0), 'violet', tl('m7_devAgents'), { s: 2.2, h: 32, ic: 'gear', b: [tl('m7_upgrades')] }),
              blk('pr', ...at(16, 0), 'green', tl('m7_prDiff'), { s: 2.0, h: 28, ic: 'check', b: ['ok'] })
            ],
            f: [['cd', 'sc', 2], ['sc', 'ag', 2], ['ag', 'pr', 2]]
          })
        },
        /* 6 Summary: Human engineers still review code & IAM policies */
        {
          k: 'summary',
          s: () => ({
            e: [
              blk('qd', ...at(-13, 0), 'violet', tl('m7_aiAssist'), { s: 2.1, h: 30, ic: 'cloud', b: [tl('m7_aiDraft')] }),
              blk('rv', ...at(0, 0), 'yellow', tl('m7_humanCheck'), { s: 2.3, h: 34, ic: 'shield', b: ['IAM · logic', 'ok'] }),
              blk('ap', ...at(13, 0), 'green', tl('m7_prodAws'), { s: 2.2, h: 32, ic: 'srv' })
            ],
            f: [['qd', 'rv', 2], ['rv', 'ap', 2]]
          })
        }
      ]
    }
  };
})({ ...H, sl, on, cell }),
/* solutions (Creating Cloud Solutions using AWS): Module 1 Foundations of Solution Design */
sdrequirements: {
  min: 12,
  lvl: 'int',
  mod: 0,
  steps: [
    /* 1 Company-wide Employee Directory expansion */
    {
      k: 'context',
      s: () => ({
        e: [
          users(6, ...at(-13, 0), tl('s1_offices')),
          blk('dr', ...at(-2, 0), 'blue', tl('s1_dirApp'), { s: 2.2, h: 32, ic: 'web', b: ['EC2 · RDS · S3'] }),
          blk('hr', ...at(10, -6), 'yellow', tl('s1_hrAudit'), { s: 2.0, h: 28, ic: 'shield', b: [tl('compliance')] }),
          blk('pk', ...at(10, 6), 'orange', tl('s1_monPeak'), { s: 2.0, h: 28, ic: 'gauge', b: [tl('s1_3xLoad')] })
        ],
        f: [['u', 'dr', 2], ['dr', 'hr', 1], ['dr', 'pk', 2]]
      })
    },
    /* 2 Functional vs Non-Functional requirements */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('fh', ...at(-8, -6), 'blue', tl('s1_funcReq'), { s: 2.2, h: 32, ic: 'web', b: [tl('s1_whatDoes')] }),
          blk('fd', ...at(-8, 6), 'paper', tl('s1_features'), { s: 2.0, h: 28, ic: 'log' }),
          blk('nh', ...at(7, -6), 'green', tl('s1_nonFuncReq'), { s: 2.2, h: 32, ic: 'shield', b: [tl('s1_howWell')] }),
          blk('nd', ...at(7, 6), 'yellow', tl('s1_nfrList'), { s: 2.0, h: 28, ic: 'gauge' })
        ],
        l: [['fh', 'fd'], ['nh', 'nd'], ['fh', 'nh', 'd']]
      })
    },
    /* 3 Constraints: budget, compliance/data residency, skills, timeline */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('ds', ...at(0, 0), 'blue', tl('s1_dirDesign'), { s: 2.3, h: 34, ic: 'cloud' }),
          blk('bg', ...at(-11, -6), 'orange', tl('s1_budget'), { s: 1.9, h: 26, ic: 'gauge', b: [tl('s1_fixedCap')] }),
          blk('cm', ...at(-11, 6), 'yellow', tl('compliance'), { s: 1.9, h: 26, ic: 'lock', b: [tl('s1_dataRes')] }),
          blk('sk', ...at(11, -6), 'violet', tl('s1_teamSkills'), { s: 1.9, h: 26, ic: 'user', b: [tl('s1_opsExp')] }),
          blk('tm', ...at(11, 6), 'green', tl('s1_timeline'), { s: 1.9, h: 26, ic: 'cal', b: [tl('s1_launchGoal')] })
        ],
        l: [['bg', 'ds'], ['cm', 'ds'], ['sk', 'ds'], ['tm', 'ds']]
      })
    },
    /* 4 Availability targets, RPO, and RTO */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('ev', ...at(-12, 0), 'red', tl('s1_disruption'), { s: 2.0, h: 28, ic: 'bug', b: [tl('s1_outage')] }),
          blk('rp', ...at(-1, -6), 'yellow', 'RPO', { s: 2.1, h: 30, ic: 'db', b: [tl('s1_maxLoss')] }),
          blk('rt', ...at(-1, 6), 'orange', 'RTO', { s: 2.1, h: 30, ic: 'loop', b: [tl('s1_maxDown')] }),
          blk('av', ...at(10, 0), 'green', tl('s1_availTarget'), { s: 2.2, h: 32, ic: 'check', b: ['99.9% target', 'ok'] })
        ],
        f: [['ev', 'rp', 1], ['ev', 'rt', 1], ['rp', 'av', 2], ['rt', 'av', 2]]
      })
    },
    /* 5 Traffic pattern and growth projections */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('tr', ...at(-12, 0), 'blue', tl('s1_trafficShape'), { s: 2.2, h: 32, ic: 'web' }),
          blk('sp', ...at(0, -6), 'orange', tl('s1_monSpike'), { s: 2.0, h: 28, ic: 'gauge', b: ['Auto Scaling'] }),
          blk('rd', ...at(0, 6), 'violet', tl('s1_readHeavy'), { s: 2.0, h: 28, ic: 'db', b: [tl('s1_cacheRead')] }),
          blk('gr', ...at(11, 0), 'green', tl('s1_3yrGrowth'), { s: 2.1, h: 30, ic: 'srv', b: [tl('s1_elastic')] })
        ],
        f: [['tr', 'sp', 2], ['tr', 'rd', 1], ['sp', 'gr', 2], ['rd', 'gr', 1]]
      })
    },
    /* 6 Trade-off: 99.9% Multi-AZ vs 99.99% Multi-Region */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('m1', ...at(-8, 0), 'green', 'Multi-AZ', { s: 2.3, h: 34, ic: 'check', b: [tl('s1_fitBudget'), 'ok'] }),
          blk('m2', ...at(8, 0), 'violet', 'Multi-Region', { s: 2.3, h: 34, ic: 'globe', b: ['99.99%', tl('s1_tradeoffTag')] })
        ],
        l: [['m1', 'm2', 'd']]
      })
    },
    /* 7 Summary: requirements & constraints -> targets -> AWS design */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('rq', ...at(-11, -6), 'blue', tl('s1_reqBrief'), { s: 2.0, h: 28, ic: 'log' }),
          blk('cn', ...at(-11, 6), 'yellow', tl('s1_constraints'), { s: 2.0, h: 28, ic: 'lock' }),
          blk('tg', ...at(0, 0), 'orange', tl('s1_archTargets'), { s: 2.2, h: 32, ic: 'gauge', b: ['RPO · RTO · SLA'] }),
          blk('ar', ...at(11, 0), 'green', tl('s1_awsDesign'), { s: 2.3, h: 34, ic: 'cloud', b: [tl('s1_readyBuild'), 'ok'] })
        ],
        f: [['rq', 'tg', 2], ['cn', 'tg', 2], ['tg', 'ar', 2]]
      })
    }
  ]
},
sdwaf: {
  min: 14,
  lvl: 'int',
  mod: 0,
  steps: [
    /* 1 Why the AWS Well-Architected Framework */
    {
      k: 'context',
      s: () => ({
        e: [
          blk('ap', ...at(-11, 0), 'blue', tl('s1_dirDesign'), { s: 2.1, h: 30, ic: 'srv' }),
          blk('wa', ...at(0, 0), 'violet', 'Well-Architected', { s: 2.4, h: 36, ic: 'shield', b: [tl('s1_6Pillars')] }),
          blk('pr', ...at(11, 0), 'green', tl('s1_prodReady'), { s: 2.1, h: 30, ic: 'check', b: ['ok'] })
        ],
        f: [['ap', 'wa', 2], ['wa', 'pr', 2]]
      })
    },
    /* 2 Pillars 1-3: Operational Excellence, Security, Reliability */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('oe', ...at(-11, 0), 'orange', 'Ops Excellence', { s: 2.2, h: 32, ic: 'gear', b: [tl('s1_runImprove')] }),
          blk('sc', ...at(0, 0), 'yellow', 'Security', { s: 2.2, h: 32, ic: 'lock', b: [tl('s1_protectData')] }),
          blk('rl', ...at(11, 0), 'green', 'Reliability', { s: 2.2, h: 32, ic: 'shield', b: [tl('s1_recoverScale')] })
        ],
        l: [['oe', 'sc'], ['sc', 'rl']]
      })
    },
    /* 3 Pillars 4-6: Performance Efficiency, Cost Optimization, Sustainability */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('pf', ...at(-11, 0), 'blue', 'Performance', { s: 2.2, h: 32, ic: 'gauge', b: [tl('s1_rightRes')] }),
          blk('co', ...at(0, 0), 'violet', 'Cost Opt.', { s: 2.2, h: 32, ic: 'cal', b: [tl('s1_lowestPrice')] }),
          blk('su', ...at(11, 0), 'green', 'Sustainability', { s: 2.2, h: 32, ic: 'globe', b: [tl('s1_lessEnergy')] })
        ],
        l: [['pf', 'co'], ['co', 'su']]
      })
    },
    /* 4 General design principles */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('p1', ...at(-11, -6), 'blue', tl('s1_stopGuess'), { s: 2.1, h: 30, ic: 'gauge' }),
          blk('p2', ...at(0, -6), 'orange', tl('s1_testScale'), { s: 2.1, h: 30, ic: 'loop' }),
          blk('p3', ...at(11, -6), 'green', tl('s1_automate'), { s: 2.1, h: 30, ic: 'gear' }),
          blk('p4', ...at(-11, 6), 'yellow', tl('s1_evolve'), { s: 2.1, h: 30, ic: 'cloud' }),
          blk('p5', ...at(0, 6), 'violet', tl('s1_driveData'), { s: 2.1, h: 30, ic: 'log' }),
          blk('p6', ...at(11, 6), 'red', tl('s1_gameDays'), { s: 2.1, h: 30, ic: 'bug' })
        ],
        l: []
      })
    },
    /* 5 Trade-offs and alignments between pillars */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('rl', ...at(-9, -6), 'blue', 'Reliability', { s: 2.1, h: 30, ic: 'shield', b: ['Multi-Region'] }),
          blk('c1', ...at(9, -6), 'orange', 'Cost Opt.', { s: 2.1, h: 30, ic: 'cal', b: [tl('s1_tradeoffTag')] }),
          blk('c2', ...at(-9, 6), 'green', 'Cost Opt.', { s: 2.1, h: 30, ic: 'cal', b: [tl('s1_rightSize')] }),
          blk('su', ...at(9, 6), 'green', 'Sustainability', { s: 2.1, h: 30, ic: 'globe', b: [tl('s1_aligned'), 'ok'] })
        ],
        l: [['rl', 'c1', 'd'], ['c2', 'su']]
      })
    },
    /* 6 AWS Well-Architected Tool: workloads, lenses, milestones, improvement plan */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('wl', ...at(-12, 0), 'blue', tl('s1_workload'), { s: 2.0, h: 28, ic: 'srv', b: [tl('s1_dirApp')] }),
          blk('wt', ...at(-1, 0), 'violet', 'AWS WA Tool', { s: 2.3, h: 34, ic: 'check', b: [tl('s1_lenses')] }),
          blk('ms', ...at(10, -6), 'yellow', tl('s1_milestones'), { s: 2.0, h: 28, ic: 'cal', b: [tl('s1_snapshots')] }),
          blk('ip', ...at(10, 6), 'green', tl('s1_improvePlan'), { s: 2.0, h: 28, ic: 'log', b: ['HRI · MRI', 'ok'] })
        ],
        f: [['wl', 'wt', 2], ['wt', 'ms', 1], ['wt', 'ip', 2]]
      })
    },
    /* 7 Summary: Shared Responsibility Model for Security & Sustainability */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'blue', tl('s1_secOfCloud'), { s: 2.0, h: 28, ic: 'lock', b: ['AWS · ' + tl('ofCloud')] }),
          blk('a2', ...at(-8, 6), 'green', tl('s1_sustOfCloud'), { s: 2.0, h: 28, ic: 'globe', b: ['AWS · ' + tl('ofCloud')] }),
          blk('y1', ...at(8, -6), 'orange', tl('s1_secInCloud'), { s: 2.0, h: 28, ic: 'key', b: ['IAM · ' + tl('inCloud')] }),
          blk('y2', ...at(8, 6), 'yellow', tl('s1_sustInCloud'), { s: 2.0, h: 28, ic: 'gear', b: [tl('s1_rightSize')] })
        ],
        l: [['a1', 'y1'], ['a2', 'y2']]
      })
    }
  ]
},
sdpatterns: {
  min: 15,
  lvl: 'int',
  mod: 0,
  steps: [
    /* 1 Four common cloud solution patterns */
    {
      k: 'context',
      s: () => ({
        e: [
          blk('dw', ...at(-12, 0), 'paper', tl('s1_dirApp'), { s: 2.1, h: 30, ic: 'web' }),
          blk('p1', ...at(-1, -6), 'blue', tl('s1_threeTier'), { s: 1.9, h: 26, ic: 'srv' }),
          blk('p2', ...at(-1, 6), 'yellow', 'Serverless API', { s: 1.9, h: 26, ic: 'fn' }),
          blk('p3', ...at(10, -6), 'orange', tl('s1_eventDriven'), { s: 1.9, h: 26, ic: 'queue' }),
          blk('p4', ...at(10, 6), 'violet', 'Microservices', { s: 1.9, h: 26, ic: 'pod' })
        ],
        f: [['dw', 'p1', 1], ['dw', 'p2', 1]]
      })
    },
    /* 2 Pattern 1: Three-tier web application */
    {
      k: 'concept',
      s: () => ({
        e: [
          users(4, ...at(-13, 0), tl('users')),
          blk('lb', ...at(-4, 0), 'yellow', 'ALB', { s: 2.0, h: 28, ic: 'svc', b: [tl('s1_tierWeb')] }),
          blk('ap', ...at(4, 0), 'blue', 'EC2 ASG', { s: 2.1, h: 30, ic: 'srv', b: [tl('s1_tierApp')] }),
          blk('db', ...at(11, 0), 'violet', 'RDS Multi-AZ', { s: 2.1, h: 30, ic: 'db', b: [tl('s1_tierData')] })
        ],
        f: [['u', 'lb', 2], ['lb', 'ap', 2], ['ap', 'db', 2]]
      })
    },
    /* 3 Pattern 2: Serverless web API */
    {
      k: 'concept',
      s: () => ({
        e: [
          users(4, ...at(-13, 0), tl('users')),
          blk('cf', ...at(-5, -6), 'green', 'CloudFront + S3', { s: 1.9, h: 26, ic: 'bucket', b: [tl('s1_staticUi')] }),
          blk('ag', ...at(-5, 6), 'yellow', 'API Gateway', { s: 2.0, h: 28, ic: 'api' }),
          blk('lm', ...at(4, 6), 'orange', 'Lambda', { s: 2.1, h: 30, ic: 'fn', b: [tl('s1_payPerReq')] }),
          blk('dy', ...at(11, 6), 'violet', 'DynamoDB', { s: 2.0, h: 28, ic: 'db', b: ['NoSQL'] })
        ],
        f: [['u', 'cf', 1], ['u', 'ag', 2], ['ag', 'lm', 2], ['lm', 'dy', 2]]
      })
    },
    /* 4 Pattern 3: Event-driven pipeline */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('pr', ...at(-12, 0), 'green', 'S3 / App', { s: 2.0, h: 28, ic: 'bucket', b: [tl('s1_producer')] }),
          blk('eb', ...at(-1, 0), 'orange', 'EventBridge / SQS', { s: 2.2, h: 32, ic: 'queue', b: [tl('s1_decouple')] }),
          blk('w1', ...at(10, -6), 'blue', 'Lambda', { s: 2.0, h: 28, ic: 'fn', b: [tl('s1_resizePhoto')] }),
          blk('w2', ...at(10, 6), 'violet', 'Lambda', { s: 2.0, h: 28, ic: 'fn', b: [tl('s1_hrAudit')] })
        ],
        f: [['pr', 'eb', 2], ['eb', 'w1', 2], ['eb', 'w2', 2]]
      })
    },
    /* 5 Pattern 4: Microservices on containers */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('lb', ...at(-12, 0), 'yellow', 'ALB / API GW', { s: 2.0, h: 28, ic: 'svc' }),
          blk('s1', ...at(-1, -6), 'blue', 'ECS / Fargate', { s: 2.0, h: 28, ic: 'pod', b: [tl('s1_svcProfile')] }),
          blk('s2', ...at(-1, 6), 'blue', 'ECS / Fargate', { s: 2.0, h: 28, ic: 'pod', b: [tl('s1_svcOrg')] }),
          blk('d1', ...at(10, -6), 'violet', 'RDS', { s: 1.9, h: 26, ic: 'db', b: [tl('s1_dbPerSvc')] }),
          blk('d2', ...at(10, 6), 'green', 'DynamoDB', { s: 1.9, h: 26, ic: 'db', b: [tl('s1_dbPerSvc')] })
        ],
        f: [['lb', 's1', 2], ['lb', 's2', 2], ['s1', 'd1', 1], ['s2', 'd2', 1]]
      })
    },
    /* 6 Trade-off comparison across patterns */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('t3', ...at(-11, -6), 'blue', tl('s1_threeTier'), { s: 2.0, h: 28, ic: 'srv', b: [tl('s1_osControl')] }),
          blk('mc', ...at(-11, 6), 'violet', 'Microservices', { s: 2.0, h: 28, ic: 'pod', b: [tl('s1_teamAuton')] }),
          blk('sv', ...at(10, -6), 'yellow', 'Serverless API', { s: 2.0, h: 28, ic: 'fn', b: [tl('s1_zeroHostOps')] }),
          blk('ed', ...at(10, 6), 'orange', tl('s1_eventDriven'), { s: 2.0, h: 28, ic: 'queue', b: [tl('s1_asyncScale')] })
        ],
        l: [['t3', 'sv', 'd'], ['mc', 'ed', 'd']]
      })
    },
    /* 7 Summary: combining patterns in the company-wide Employee Directory */
    {
      k: 'summary',
      s: () => ({
        e: [
          users(4, ...at(-13, 0), tl('users')),
          blk('cf', ...at(-4, 9), 'green', 'CloudFront + S3', { s: 1.9, h: 26, ic: 'bucket', b: [tl('s1_staticUi')] }),
          blk('fd', ...at(-4, 0), 'yellow', 'ALB / API GW', { s: 2.1, h: 30, ic: 'svc' }),
          blk('ap', ...at(4, -6), 'blue', 'Fargate / Lambda', { s: 2.0, h: 28, ic: 'pod', b: [tl('s1_syncApi')] }),
          blk('ev', ...at(4, 6), 'orange', 'SQS / EventBridge', { s: 2.0, h: 28, ic: 'queue', b: [tl('s1_asyncJobs')] }),
          blk('db', ...at(11, -6), 'violet', 'RDS / DDB', { s: 1.9, h: 26, ic: 'db', b: [tl('s1_tierData')] }),
          blk('wk', ...at(11, 6), 'green', 'Lambda', { s: 1.9, h: 26, ic: 'fn', b: [tl('s1_resizePhoto')] })
        ],
        f: [['u', 'fd', 2], ['u', 'cf', 1], ['fd', 'ap', 2], ['fd', 'ev', 1], ['ap', 'db', 2], ['ev', 'wk', 2]]
      })
    }
  ]
},
/* solutions: Module 2 Designing Secure Architectures */
secaccess: {
  min: 15,
  lvl: 'int',
  mod: 1,
  steps: [
    /* 1 Who needs access */
    {
      k: 'context',
      s: () => ({
        e: [
          blk('st', ...at(-12, -9), 'blue', tl('s2_staff'), { s: 1.9, h: 26, ic: 'user' }),
          blk('ap', ...at(-12, 0), 'yellow', tl('s2_appOnEc2'), { s: 1.9, h: 26, ic: 'srv' }),
          blk('ct', ...at(-12, 9), 'orange', tl('s2_contractor'), { s: 1.9, h: 26, ic: 'user' }),
          blk('ia', ...at(-1, 0), 'violet', 'IAM', { s: 2.3, h: 34, ic: 'key', b: [tl('s2_whoMay')] }),
          blk('s3', ...at(10, -6), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('s2_photos')] }),
          blk('dy', ...at(10, 6), 'green', 'DynamoDB', { s: 2.0, h: 28, ic: 'db', b: [tl('s2_records')] })
        ],
        f: [['st', 'ia', 2], ['ap', 'ia', 2], ['ct', 'ia', 2], ['ia', 's3', 2], ['ia', 'dy', 2]]
      })
    },
    /* 2 Identity-based vs resource-based policies */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('r1', ...at(-9, -7), 'blue', 'AppRole', { s: 2.0, h: 28, ic: 'key', b: [tl('s2_identPolicy')] }),
          blk('r2', ...at(-9, 7), 'orange', 'PartnerRole', { s: 2.0, h: 28, ic: 'key', b: [tl('s2_needsBoth')] }),
          blk('bk', ...at(6, 0), 'green', 'S3 bucket', { s: 2.2, h: 32, ic: 'bucket', b: [tl('s2_bucketPolicy')] })
        ],
        f: [['r1', 'bk', 2], ['r2', 'bk', 2]]
      })
    },
    /* 3 Least privilege */
    {
      k: 'problem',
      s: () => ({
        e: [
          blk('rl', ...at(-12, 0), 'blue', 'AppRole', { s: 2.0, h: 28, ic: 'key' }),
          blk('wd', ...at(-1, -6), 'red', tl('s2_tooBroad'), { s: 2.0, h: 28, ic: 'bug', b: ['s3:* on *', 'bad'] }),
          blk('nr', ...at(-1, 6), 'green', tl('s2_leastPriv'), { s: 2.1, h: 30, ic: 'lock', b: ['GetObject', 'ok'] }),
          blk('an', ...at(11, 6), 'violet', 'Access Analyzer', { s: 2.1, h: 30, ic: 'check', b: [tl('s2_fromActivity')] })
        ],
        f: [['an', 'nr', 2]],
        l: [['rl', 'wd', 'd'], ['rl', 'nr']]
      })
    },
    /* 4 Roles and temporary credentials */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('ec', ...at(-12, 0), 'blue', tl('s2_appOnEc2'), { s: 2.0, h: 28, ic: 'srv' }),
          blk('ro', ...at(-1, -6), 'yellow', 'IAM role', { s: 2.0, h: 28, ic: 'key', b: [tl('s2_noStoredKey')] }),
          blk('st', ...at(-1, 6), 'violet', 'AWS STS', { s: 2.0, h: 28, ic: 'lock', b: [tl('s2_tempCreds')] }),
          blk('s3', ...at(10, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket' })
        ],
        f: [['st', 'ec', 1], ['ec', 's3', 2]],
        l: [['ro', 'ec'], ['ro', 'st']]
      })
    },
    /* 5 Cross-account access with AssumeRole */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('dv', ...at(-13, 0), 'blue', tl('s2_developer'), { s: 1.9, h: 26, ic: 'user', b: [tl('s2_devAcct')] }),
          blk('st', ...at(-4, 0), 'violet', 'AWS STS', { s: 1.9, h: 26, ic: 'lock', b: ['AssumeRole'] }),
          blk('ro', ...at(4, 0), 'orange', tl('s2_prodRole'), { s: 1.9, h: 26, ic: 'key', b: [tl('s2_trustPolicy')] }),
          blk('bk', ...at(11, 0), 'green', 'S3 bucket', { s: 1.9, h: 26, ic: 'bucket', b: [tl('s2_prodAcct')] })
        ],
        f: [['dv', 'st', 2], ['st', 'ro', 2], ['ro', 'bk', 2]]
      })
    },
    /* 6 Workforce access with IAM Identity Center */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('sf', ...at(-12, 0), 'blue', tl('s2_staff'), { s: 2.0, h: 28, ic: 'user' }),
          blk('ic', ...at(-1, 0), 'violet', 'Identity Center', { s: 2.3, h: 34, ic: 'key', b: ['MFA'] }),
          blk('da', ...at(10, -6), 'green', tl('s2_devAcct'), { s: 2.0, h: 28, ic: 'cloud', b: ['permission set'] }),
          blk('pa', ...at(10, 6), 'green', tl('s2_prodAcct'), { s: 2.0, h: 28, ic: 'cloud', b: ['permission set'] })
        ],
        f: [['sf', 'ic', 2], ['ic', 'da', 2], ['ic', 'pa', 2]]
      })
    },
    /* 7 Guardrails: permissions boundaries and SCPs */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('ip', ...at(-12, -6), 'blue', tl('s2_identPolicyT'), { s: 2.0, h: 28, ic: 'key', b: [tl('s2_grants')] }),
          blk('pb', ...at(-1, -6), 'orange', 'Boundary', { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_ceiling')] }),
          blk('sc', ...at(10, -6), 'red', 'SCP', { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_ceiling')] }),
          blk('ef', ...at(-1, 8), 'green', tl('s2_effective'), { s: 2.3, h: 34, ic: 'check', b: [tl('s2_allMustAllow'), 'ok'] })
        ],
        f: [['ip', 'ef', 1], ['pb', 'ef', 1], ['sc', 'ef', 1]]
      })
    },
    /* 8 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -8), 'blue', tl('s2_people'), { s: 2.0, h: 28, ic: 'user', b: ['Identity Center'] }),
          blk('a2', ...at(-8, 8), 'yellow', tl('s2_apps'), { s: 2.0, h: 28, ic: 'srv', b: ['IAM role'] }),
          blk('y1', ...at(8, -8), 'orange', tl('s2_otherAccount'), { s: 2.0, h: 28, ic: 'cloud', b: ['AssumeRole'] }),
          blk('y2', ...at(8, 8), 'red', tl('s2_limits'), { s: 2.0, h: 28, ic: 'shield', b: ['Boundary · SCP'] })
        ],
        l: []
      })
    }
  ]
},
secnetapp: {
  min: 16,
  lvl: 'int',
  mod: 1,
  steps: [
    /* 1 Layers between the internet and the data */
    {
      k: 'context',
      s: () => ({
        e: [
          users(3, ...at(-13, 0), tl('users')),
          blk('cf', ...at(-4, 0), 'yellow', 'CloudFront', { s: 1.9, h: 26, ic: 'globe', b: ['WAF · Shield'] }),
          blk('lb', ...at(4, 0), 'blue', 'ALB', { s: 1.9, h: 26, ic: 'svc', b: [tl('s2_secGroup')] }),
          blk('ec', ...at(11, 0), 'green', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('s2_secGroup')] })
        ],
        f: [['u', 'cf', 2], ['cf', 'lb', 2], ['lb', 'ec', 2]]
      })
    },
    /* 2 Security groups vs network ACLs */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('rq', ...at(-13, 0), 'paper', tl('s2_request'), { s: 1.8, h: 24, ic: 'web' }),
          blk('na', ...at(-4, 0), 'orange', 'Network ACL', { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_subnetLevel')] }),
          blk('sg', ...at(5, 0), 'blue', tl('s2_secGroup'), { s: 2.0, h: 28, ic: 'lock', b: [tl('s2_instanceLevel')] }),
          blk('ec', ...at(12, 0), 'green', 'EC2', { s: 1.8, h: 24, ic: 'srv' })
        ],
        f: [['rq', 'na', 2], ['na', 'sg', 2], ['sg', 'ec', 2]]
      })
    },
    /* 3 Private instances and Session Manager vs a bastion host */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('ad', ...at(-13, 0), 'blue', tl('s2_admin'), { s: 1.9, h: 26, ic: 'user' }),
          blk('sm', ...at(-2, -6), 'violet', 'Session Manager', { s: 2.1, h: 30, ic: 'term', b: ['IAM'] }),
          blk('bh', ...at(-2, 6), 'red', 'Bastion host', { s: 2.0, h: 28, ic: 'srv', b: [tl('s2_port22'), 'bad'] }),
          blk('ec', ...at(11, 0), 'green', tl('s2_privateEc2'), { s: 2.1, h: 30, ic: 'srv', b: [tl('s2_noInbound'), 'ok'] })
        ],
        f: [['ad', 'sm', 2], ['sm', 'ec', 2]],
        l: [['ad', 'bh', 'd'], ['bh', 'ec', 'd']]
      })
    },
    /* 4 VPC endpoints and PrivateLink */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('ec', ...at(-13, 0), 'blue', tl('s2_privateEc2'), { s: 2.0, h: 28, ic: 'srv' }),
          blk('ge', ...at(-3, -8), 'green', tl('s2_gwEndpoint'), { s: 2.1, h: 30, ic: 'link', b: ['S3 · DynamoDB'] }),
          blk('ie', ...at(-3, 8), 'violet', tl('s2_ifEndpoint'), { s: 2.1, h: 30, ic: 'link', b: ['PrivateLink'] }),
          blk('s3', ...at(9, -8), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket' }),
          blk('sv', ...at(9, 8), 'orange', tl('s2_otherVpcSvc'), { s: 1.9, h: 26, ic: 'svc' })
        ],
        f: [['ec', 'ge', 2], ['ec', 'ie', 2], ['ge', 's3', 2], ['ie', 'sv', 2]]
      })
    },
    /* 5 AWS WAF */
    {
      k: 'concept',
      s: () => ({
        e: [
          users(3, ...at(-13, 0), tl('users')),
          blk('rs', ...at(-3, 0), 'yellow', 'ALB / CloudFront', { s: 2.1, h: 30, ic: 'svc' }),
          blk('wf', ...at(-3, -9), 'violet', 'AWS WAF', { s: 2.0, h: 28, ic: 'shield', b: ['web ACL'] }),
          blk('ap', ...at(9, -3), 'green', tl('s2_app'), { s: 1.9, h: 26, ic: 'srv', b: [tl('s2_allowed'), 'ok'] }),
          blk('bl', ...at(9, 7), 'red', tl('s2_blocked'), { s: 1.9, h: 26, ic: 'bug', b: ['403', 'bad'] })
        ],
        f: [['u', 'rs', 2], ['rs', 'ap', 2], ['rs', 'bl', 1]],
        l: [['wf', 'rs']]
      })
    },
    /* 6 Shield and CloudFront at the front door */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('fl', ...at(-13, 0), 'red', tl('s2_ddosFlood'), { s: 1.9, h: 26, ic: 'bug', b: ['DDoS', 'bad'] }),
          blk('cf', ...at(-3, 0), 'yellow', 'CloudFront', { s: 2.1, h: 30, ic: 'globe', b: [tl('s2_edgeLoc')] }),
          blk('ap', ...at(11, 0), 'green', tl('s2_app'), { s: 1.9, h: 26, ic: 'srv' }),
          blk('sh', ...at(4, -9), 'violet', 'Shield Standard', { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_automatic')] }),
          blk('sa', ...at(4, 9), 'orange', 'Shield Advanced', { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_optional')] })
        ],
        f: [['fl', 'cf', 1], ['cf', 'ap', 2]],
        l: [['sh', 'cf'], ['sa', 'cf', 'd']]
      })
    },
    /* 7 Trade-offs: extra layers */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('s1', ...at(-11, -6), 'blue', tl('s2_sgOnly'), { s: 2.0, h: 28, ic: 'lock', b: [tl('s2_simple')] }),
          blk('s2', ...at(-11, 6), 'orange', tl('s2_sgNacl'), { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_twoRuleSets')] }),
          blk('d1', ...at(10, -6), 'violet', 'Shield Standard', { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_noExtraCharge')] }),
          blk('d2', ...at(10, 6), 'yellow', 'Shield Advanced', { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_subscribe')] })
        ],
        l: [['s1', 's2', 'd'], ['d1', 'd2', 'd']]
      })
    },
    /* 8 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'yellow', tl('s2_edge'), { s: 2.0, h: 28, ic: 'globe', b: ['WAF · Shield'] }),
          blk('a2', ...at(-8, 6), 'blue', 'VPC', { s: 2.0, h: 28, ic: 'lock', b: ['SG · NACL'] }),
          blk('y1', ...at(8, -6), 'violet', tl('s2_adminAccess'), { s: 2.0, h: 28, ic: 'term', b: ['Session Manager'] }),
          blk('y2', ...at(8, 6), 'green', tl('s2_privatePaths'), { s: 2.0, h: 28, ic: 'link', b: [tl('s2_endpointsB')] })
        ],
        l: []
      })
    }
  ]
},
secdata: {
  min: 16,
  lvl: 'int',
  mod: 1,
  steps: [
    /* 1 What are we protecting? */
    {
      k: 'context',
      s: () => ({
        e: [
          blk('dt', ...at(-1, 8), 'paper', tl('s2_empData'), { s: 2.1, h: 30, ic: 'db' }),
          blk('rs', ...at(-12, -6), 'blue', tl('s2_atRest'), { s: 2.0, h: 28, ic: 'lock', b: ['S3 · RDS'] }),
          blk('tr', ...at(-1, -6), 'green', tl('s2_inTransit'), { s: 2.0, h: 28, ic: 'link', b: ['TLS'] }),
          blk('sc', ...at(10, -6), 'yellow', tl('s2_secrets'), { s: 2.0, h: 28, ic: 'key', b: [tl('s2_passwords')] })
        ],
        f: [['dt', 'rs', 2], ['dt', 'tr', 2], ['dt', 'sc', 2]]
      })
    },
    /* 2 Encryption at rest with AWS KMS */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('pd', ...at(-13, 0), 'paper', tl('s2_plainData'), { s: 1.9, h: 26, ic: 'log' }),
          blk('sv', ...at(-3, 0), 'blue', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('s2_encrypts')] }),
          blk('km', ...at(-3, -9), 'violet', 'AWS KMS', { s: 2.0, h: 28, ic: 'key', b: [tl('s2_keyStays')] }),
          blk('ct', ...at(9, 0), 'green', tl('s2_encrypted'), { s: 1.9, h: 26, ic: 'lock' })
        ],
        f: [['pd', 'sv', 2], ['sv', 'ct', 2]],
        l: [['sv', 'km']]
      })
    },
    /* 3 Three kinds of KMS keys */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('ow', ...at(-12, 0), 'paper', tl('s2_awsOwned'), { s: 2.0, h: 28, ic: 'key', b: [tl('s2_hiddenFree')] }),
          blk('mg', ...at(-1, 0), 'blue', tl('s2_awsManaged'), { s: 2.0, h: 28, ic: 'key', b: ['aws/s3'] }),
          blk('cm', ...at(10, 0), 'violet', tl('s2_custManaged'), { s: 2.1, h: 30, ic: 'key', b: [tl('s2_youControl')] })
        ],
        l: [['ow', 'mg', 'd'], ['mg', 'cm', 'd']]
      })
    },
    /* 4 Protecting an S3 bucket */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('bk', ...at(0, 0), 'green', 'S3 bucket', { s: 2.2, h: 32, ic: 'bucket' }),
          blk('en', ...at(-12, -9), 'violet', tl('s2_defEnc'), { s: 2.0, h: 28, ic: 'lock', b: ['SSE-S3'] }),
          blk('bp', ...at(-12, 9), 'yellow', 'Block Public Access', { s: 2.1, h: 30, ic: 'shield', b: [tl('s2_fourSettings')] }),
          blk('mc', ...at(12, 0), 'orange', 'Macie', { s: 2.0, h: 28, ic: 'check', b: [tl('s2_findsSensitive')] })
        ],
        f: [['en', 'bk', 2], ['bp', 'bk', 2], ['mc', 'bk', 1]]
      })
    },
    /* 5 Object Lock */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('vr', ...at(-13, 0), 'blue', 'Versioning', { s: 1.9, h: 26, ic: 'loop', b: [tl('s2_required')] }),
          blk('ol', ...at(-3, 0), 'violet', 'Object Lock', { s: 2.1, h: 30, ic: 'lock', b: ['WORM'] }),
          blk('gv', ...at(9, -6), 'yellow', tl('s2_governance'), { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_specialPerm')] }),
          blk('cp', ...at(9, 6), 'red', tl('s2_compliance'), { s: 2.0, h: 28, ic: 'lock', b: [tl('s2_noOneRoot')] })
        ],
        f: [['vr', 'ol', 2]],
        l: [['ol', 'gv'], ['ol', 'cp'], ['gv', 'cp', 'd']]
      })
    },
    /* 6 Encryption in transit and ACM */
    {
      k: 'solution',
      s: () => ({
        e: [
          users(3, ...at(-13, 0), tl('users')),
          blk('lb', ...at(-3, 0), 'yellow', 'ALB / CloudFront', { s: 2.1, h: 30, ic: 'svc', b: ['HTTPS'] }),
          blk('am', ...at(-3, -9), 'violet', 'ACM', { s: 2.0, h: 28, ic: 'check', b: [tl('s2_issueRenew')] }),
          blk('ap', ...at(9, 0), 'green', tl('s2_app'), { s: 1.9, h: 26, ic: 'srv' })
        ],
        f: [['u', 'lb', 2], ['lb', 'ap', 2]],
        l: [['am', 'lb']]
      })
    },
    /* 7 Secrets Manager vs hard-coded credentials */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('hc', ...at(-10, -9), 'red', tl('s2_hardCoded'), { s: 1.9, h: 26, ic: 'bug', b: [tl('s2_inCode'), 'bad'] }),
          blk('ap', ...at(-10, 3), 'blue', tl('s2_appRole'), { s: 2.0, h: 28, ic: 'srv', b: ['IAM'] }),
          blk('sm', ...at(-2, -6), 'violet', 'Secrets Manager', { s: 2.2, h: 32, ic: 'key', b: [tl('s2_rotation')] }),
          blk('km', ...at(10, -6), 'yellow', 'AWS KMS', { s: 1.9, h: 26, ic: 'key', b: [tl('s2_encrypts')] }),
          blk('db', ...at(10, 6), 'green', 'RDS', { s: 1.9, h: 26, ic: 'db' })
        ],
        f: [['ap', 'sm', 2], ['ap', 'db', 2]],
        l: [['ap', 'hc', 'd'], ['sm', 'km']]
      })
    },
    /* 8 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'blue', tl('s2_atRest'), { s: 2.0, h: 28, ic: 'lock', b: ['KMS'] }),
          blk('a2', ...at(-8, 6), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: ['Block Public Access'] }),
          blk('y1', ...at(8, -6), 'yellow', tl('s2_inTransit'), { s: 2.0, h: 28, ic: 'link', b: ['ACM · TLS'] }),
          blk('y2', ...at(8, 6), 'violet', tl('s2_secrets'), { s: 2.0, h: 28, ic: 'key', b: ['Secrets Manager'] })
        ],
        l: []
      })
    }
  ]
},
secgovern: {
  min: 16,
  lvl: 'int',
  mod: 1,
  steps: [
    /* 1 Three governance questions */
    {
      k: 'context',
      s: () => ({
        e: [
          blk('ac', ...at(-12, 0), 'paper', tl('s2_dirAccounts'), { s: 2.1, h: 30, ic: 'cloud' }),
          blk('q1', ...at(0, -9), 'blue', tl('s2_whoDidWhat'), { s: 2.0, h: 28, ic: 'log' }),
          blk('q2', ...at(0, 0), 'green', tl('s2_whatChanged'), { s: 2.0, h: 28, ic: 'gear' }),
          blk('q3', ...at(0, 9), 'red', tl('s2_anyThreats'), { s: 2.0, h: 28, ic: 'bug' })
        ],
        f: [['ac', 'q1', 2], ['ac', 'q2', 2], ['ac', 'q3', 2]]
      })
    },
    /* 2 AWS Organizations */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('og', ...at(-13, 0), 'violet', 'Organizations', { s: 2.2, h: 32, ic: 'cloud', b: [tl('s2_oneBill')] }),
          blk('o1', ...at(-2, -6), 'yellow', 'Dev OU', { s: 1.9, h: 26, ic: 'box' }),
          blk('o2', ...at(-2, 6), 'yellow', 'Prod OU', { s: 1.9, h: 26, ic: 'box' }),
          blk('a1', ...at(10, -6), 'green', tl('s2_devAcct'), { s: 1.9, h: 26, ic: 'cloud', b: [tl('s2_tags')] }),
          blk('a2', ...at(10, 6), 'green', tl('s2_prodAcct'), { s: 1.9, h: 26, ic: 'cloud', b: [tl('s2_tags')] })
        ],
        l: [['og', 'o1'], ['og', 'o2'], ['o1', 'a1'], ['o2', 'a2']]
      })
    },
    /* 3 Service control policies */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('sc', ...at(-13, 0), 'red', 'SCP', { s: 2.0, h: 28, ic: 'shield', b: [tl('s2_maxPerms')] }),
          blk('ou', ...at(-3, 0), 'yellow', 'Prod OU', { s: 1.9, h: 26, ic: 'box' }),
          blk('pa', ...at(8, -6), 'green', tl('s2_prodAcct'), { s: 2.0, h: 28, ic: 'cloud', b: [tl('s2_limited'), 'ok'] }),
          blk('mg', ...at(8, 6), 'paper', tl('s2_mgmtAccount'), { s: 2.0, h: 28, ic: 'cloud', b: [tl('s2_notLimited')] })
        ],
        f: [['sc', 'ou', 2], ['ou', 'pa', 2]],
        l: [['ou', 'mg', 'd']]
      })
    },
    /* 4 CloudTrail */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('ac', ...at(-13, 0), 'blue', 'Console · CLI · SDK', { s: 2.1, h: 30, ic: 'term' }),
          blk('ct', ...at(-2, 0), 'violet', 'CloudTrail', { s: 2.1, h: 30, ic: 'log', b: [tl('s2_apiCalls')] }),
          blk('eh', ...at(10, -6), 'yellow', tl('s2_eventHistory'), { s: 1.9, h: 26, ic: 'cal', b: [tl('s2_days90')] }),
          blk('tr', ...at(10, 6), 'green', tl('s2_trail'), { s: 1.9, h: 26, ic: 'bucket', b: ['S3'] })
        ],
        f: [['ac', 'ct', 2], ['ct', 'eh', 2], ['ct', 'tr', 2]]
      })
    },
    /* 5 AWS Config */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('rs', ...at(-13, 0), 'blue', tl('s2_resources'), { s: 1.9, h: 26, ic: 'srv', b: ['EC2 · SG'] }),
          blk('cf', ...at(-4, 0), 'violet', 'AWS Config', { s: 2.0, h: 28, ic: 'gear', b: [tl('s2_history')] }),
          blk('rl', ...at(4, 0), 'yellow', tl('s2_rule'), { s: 1.9, h: 26, ic: 'check', b: [tl('s2_compliant')] }),
          blk('nc', ...at(11, 0), 'red', tl('s2_noncompliant'), { s: 1.9, h: 26, ic: 'bug', b: [tl('s2_notify'), 'bad'] })
        ],
        f: [['rs', 'cf', 2], ['cf', 'rl', 2], ['rl', 'nc', 1]]
      })
    },
    /* 6 GuardDuty, Macie and Security Hub */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('lg', ...at(-13, -6), 'paper', tl('s2_logsAws'), { s: 2.0, h: 28, ic: 'log', b: [tl('s2_logSources')] }),
          blk('gd', ...at(-3, -6), 'red', 'GuardDuty', { s: 2.0, h: 28, ic: 'bug', b: [tl('s2_threats')] }),
          blk('mc', ...at(-3, 6), 'orange', 'Macie', { s: 2.0, h: 28, ic: 'check', b: [tl('s2_findsSensitive')] }),
          blk('sh', ...at(9, 0), 'yellow', 'Security Hub CSPM', { s: 2.2, h: 32, ic: 'shield', b: [tl('s2_oneView')] })
        ],
        f: [['lg', 'gd', 2], ['gd', 'sh', 2], ['mc', 'sh', 2]]
      })
    },
    /* 7 Control Tower, Artifact and Audit Manager */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('ct', ...at(-11, 0), 'blue', 'Control Tower', { s: 2.1, h: 30, ic: 'gear', b: [tl('s2_landingZone')] }),
          blk('ar', ...at(0, 0), 'green', 'AWS Artifact', { s: 2.1, h: 30, ic: 'log', b: [tl('s2_awsReports')] }),
          blk('am', ...at(11, 0), 'orange', 'Audit Manager', { s: 2.1, h: 30, ic: 'check', b: [tl('s2_existingOnly')] })
        ],
        l: [['ct', 'ar', 'd'], ['ar', 'am', 'd']]
      })
    },
    /* 8 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'blue', tl('s2_whoDidWhat'), { s: 2.0, h: 28, ic: 'log', b: ['CloudTrail'] }),
          blk('a2', ...at(-8, 6), 'green', tl('s2_whatChanged'), { s: 2.0, h: 28, ic: 'gear', b: ['AWS Config'] }),
          blk('y1', ...at(8, -6), 'red', tl('s2_anyThreats'), { s: 2.0, h: 28, ic: 'bug', b: ['GuardDuty'] }),
          blk('y2', ...at(8, 6), 'violet', tl('s2_limits'), { s: 2.0, h: 28, ic: 'shield', b: ['Organizations · SCP'] })
        ],
        l: []
      })
    }
  ]
},
/* solutions: Module 3 Designing Resilient Architectures */
resdecouple: {
  min: 16,
  lvl: 'int',
  mod: 2,
  steps: [
    /* 1 Tight coupling: a chain of direct, waiting calls */
    {
      k: 'context',
      s: () => ({
        e: [
          users(3, ...at(-14, 0), tl('users')),
          blk('wa', ...at(-5, 0), 'blue', tl('s3_webApp'), { s: 1.9, h: 26, ic: 'web', b: [tl('s3_waitsReply')] }),
          blk('rs', ...at(4, 0), 'orange', tl('s3_resizer'), { s: 1.9, h: 26, ic: 'srv' }),
          blk('em', ...at(12, 0), 'green', tl('s3_mailer'), { s: 1.9, h: 26, ic: 'srv' })
        ],
        f: [['u', 'wa', 2], ['wa', 'rs', 2], ['rs', 'em', 2]]
      })
    },
    /* 2 Problem: a spike and a failure travel along the chain */
    {
      k: 'problem',
      s: () => ({
        e: [
          users(8, ...at(-14, 0), tl('users')),
          blk('wa', ...at(-5, 0), 'blue', tl('s3_webApp'), { s: 1.9, h: 26, ic: 'web', b: [tl('s3_piling'), 'bad'] }),
          blk('rs', ...at(4, 0), 'red', tl('s3_resizer'), { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_cantKeepUp'), 'bad'] }),
          blk('em', ...at(12, 0), 'grey', tl('s3_mailer'), { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_neverReached')] })
        ],
        f: [['u', 'wa', 3, 'heavy'], ['wa', 'rs', 3, 'heavy']]
      })
    },
    /* 3 Solution: an SQS queue in the middle */
    {
      k: 'solution',
      s: () => ({
        e: [
          users(8, ...at(-14, 0), tl('users')),
          blk('wa', ...at(-5, 0), 'blue', tl('s3_webApp'), { s: 1.9, h: 26, ic: 'web', b: [tl('s3_repliesAtOnce')] }),
          blk('q', ...at(4, 0), 'orange', 'Amazon SQS', { s: 2.0, h: 28, ic: 'queue', b: [tl('s3_holdsWork')] }),
          blk('wk', ...at(12, 0), 'green', tl('s3_workers'), { s: 1.9, h: 26, ic: 'fn', b: [tl('s3_ownPace')] })
        ],
        f: [['u', 'wa', 3, 'heavy'], ['wa', 'q', 2], ['q', 'wk', 2]]
      })
    },
    /* 4 Concept: visibility timeout and dead-letter queue */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('q', ...at(-12, 0), 'orange', 'Amazon SQS', { s: 2.0, h: 28, ic: 'queue', b: [tl('s3_hiddenWhileBusy')] }),
          blk('wk', ...at(-1, -7), 'blue', tl('s3_worker'), { s: 2.0, h: 28, ic: 'fn', b: [tl('s3_deleteWhenDone')] }),
          blk('dq', ...at(-1, 7), 'red', tl('s3_dlq'), { s: 2.0, h: 28, ic: 'queue', b: ['maxReceiveCount'] }),
          blk('ck', ...at(10, 7), 'violet', tl('s3_inspectLater'), { s: 2.0, h: 28, ic: 'check' })
        ],
        f: [['q', 'wk', 2], ['q', 'dq', 1, 'bad'], ['dq', 'ck', 1]]
      })
    },
    /* 5 Concept: SNS fan-out to SQS queues and email */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('wa', ...at(-13, 0), 'blue', tl('s3_webApp'), { s: 1.9, h: 26, ic: 'web', b: [tl('s3_publishOnce')] }),
          blk('sn', ...at(-3, 0), 'violet', 'Amazon SNS', { s: 2.1, h: 30, ic: 'svc', b: [tl('s3_topic')] }),
          blk('q1', ...at(8, -9), 'orange', 'SQS', { s: 1.9, h: 26, ic: 'queue', b: [tl('s3_resizeJobs')] }),
          blk('q2', ...at(8, 0), 'orange', 'SQS', { s: 1.9, h: 26, ic: 'queue', b: [tl('s3_auditJobs')] }),
          blk('ml', ...at(8, 9), 'green', 'Email', { s: 1.9, h: 26, ic: 'svc', b: [tl('s3_notifyHr')] })
        ],
        f: [['wa', 'sn', 2], ['sn', 'q1', 2], ['sn', 'q2', 2], ['sn', 'ml', 2]]
      })
    },
    /* 6 Concept: EventBridge bus, rules, targets */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('sr', ...at(-12, 0), 'green', tl('s3_eventSource'), { s: 1.9, h: 26, ic: 'web', b: [tl('s3_emitsEvent')] }),
          blk('eb', ...at(-1, 0), 'orange', 'EventBridge', { s: 2.2, h: 32, ic: 'svc', b: [tl('s3_rulesMatch')] }),
          blk('ta', ...at(10, -7), 'blue', tl('s3_targetA'), { s: 1.9, h: 26, ic: 'fn', b: [tl('s3_ifPatternA')] }),
          blk('tb', ...at(10, 7), 'violet', tl('s3_targetB'), { s: 1.9, h: 26, ic: 'queue', b: [tl('s3_ifPatternB')] })
        ],
        f: [['sr', 'eb', 2], ['eb', 'ta', 2], ['eb', 'tb', 2]]
      })
    },
    /* 7 Trade-off: standard vs FIFO queue, idempotent consumers, stale work */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('sq', ...at(-11, -7), 'orange', tl('s3_stdQueue'), { s: 2.0, h: 28, ic: 'queue', b: [tl('s3_mayReorder')] }),
          blk('fq', ...at(-11, 7), 'violet', tl('s3_fifoQueue'), { s: 2.0, h: 28, ic: 'queue', b: [tl('s3_inOrder')] }),
          blk('id', ...at(10, -7), 'green', tl('s3_idempotent'), { s: 2.0, h: 28, ic: 'check', b: [tl('s3_safeRepeat')] }),
          blk('st', ...at(10, 7), 'yellow', tl('s3_staleWork'), { s: 2.0, h: 28, ic: 'cal', b: [tl('s3_dropOld')] })
        ],
        f: [['sq', 'id', 1]],
        l: [['sq', 'fq', 'd']]
      })
    },
    /* 8 Summary: pick the tool for the job */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'orange', tl('s3_bufferWork'), { s: 2.0, h: 28, ic: 'queue', b: ['SQS'] }),
          blk('a2', ...at(-8, 6), 'violet', tl('s3_broadcast'), { s: 2.0, h: 28, ic: 'svc', b: ['SNS'] }),
          blk('y1', ...at(8, -6), 'blue', tl('s3_routeEvents'), { s: 2.0, h: 28, ic: 'link', b: ['EventBridge'] }),
          blk('y2', ...at(8, 6), 'green', tl('s3_orchestrate'), { s: 2.0, h: 28, ic: 'loop', b: ['Step Functions'] })
        ],
        l: []
      })
    }
  ]
},
reshighavail: {
  min: 17,
  lvl: 'int',
  mod: 2,
  steps: [
    /* 1 Context: single points of failure */
    {
      k: 'context',
      s: () => ({
        e: [
          users(3, ...at(-13, 0), tl('users')),
          blk('ec', ...at(-3, 0), 'blue', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: [tl('s3_oneAz'), 'bad'] }),
          blk('db', ...at(7, 0), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db', b: [tl('s3_oneAz'), 'bad'] })
        ],
        f: [['u', 'ec', 2], ['ec', 'db', 2]]
      })
    },
    /* 2 Concept: availability arithmetic, chain vs redundancy */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('pa', ...at(-12, -8), 'blue', tl('s3_partA'), { s: 1.8, h: 24, ic: 'srv', b: ['99.99%'] }),
          blk('pb', ...at(-4, -8), 'blue', tl('s3_partB'), { s: 1.8, h: 24, ic: 'srv', b: ['99.99%'] }),
          blk('pc', ...at(4, -8), 'blue', tl('s3_partC'), { s: 1.8, h: 24, ic: 'srv', b: ['99.99%'] }),
          blk('r1', ...at(12, -8), 'orange', tl('s3_together'), { s: 1.9, h: 26, ic: 'gauge', b: ['≈ 99.97%'] }),
          blk('ra', ...at(-6, 3), 'green', tl('s3_copyA'), { s: 1.8, h: 24, ic: 'srv', b: ['99.9%'] }),
          blk('rb', ...at(-6, 13), 'green', tl('s3_copyB'), { s: 1.8, h: 24, ic: 'srv', b: ['99.9%'] }),
          blk('r2', ...at(6, 8), 'violet', tl('s3_together'), { s: 1.9, h: 26, ic: 'gauge', b: ['99.9999%'] })
        ],
        f: [['pa', 'pb', 1], ['pb', 'pc', 1], ['pc', 'r1', 1], ['ra', 'r2', 1], ['rb', 'r2', 1]]
      })
    },
    /* 3 Solution: multi-AZ web tier with ALB and Auto Scaling */
    {
      k: 'solution',
      s: () => ({
        e: [
          users(4, ...at(-14, 0), tl('users')),
          blk('lb', ...at(-5, 0), 'yellow', 'ALB', { s: 2.0, h: 28, ic: 'svc', b: [tl('s3_twoAzs')] }),
          blk('e1', ...at(4, -8), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: ['AZ a'] }),
          blk('e2', ...at(4, 8), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: ['AZ b'] }),
          blk('as', ...at(13, 0), 'violet', 'Auto Scaling', { s: 2.0, h: 28, ic: 'loop', b: [tl('s3_spreadsAzs')] })
        ],
        f: [['u', 'lb', 2], ['lb', 'e1', 2], ['lb', 'e2', 2]],
        l: [['as', 'e1'], ['as', 'e2']]
      })
    },
    /* 4 Concept: health checks and self-healing */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('lb', ...at(-13, 0), 'yellow', 'ALB', { s: 2.0, h: 28, ic: 'svc', b: [tl('s3_checksHealth')] }),
          blk('e1', ...at(-4, -8), 'green', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_healthy')] }),
          blk('e2', ...at(-4, 8), 'red', 'EC2', { s: 1.9, h: 26, ic: 'srv', st: 'dead', b: [tl('s3_unhealthy'), 'bad'] }),
          blk('as', ...at(4, 8), 'violet', 'Auto Scaling', { s: 2.0, h: 28, ic: 'loop', b: [tl('s3_replaces')] }),
          blk('nw', ...at(12, 8), 'green', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_newInstance')] })
        ],
        f: [['lb', 'e1', 2], ['lb', 'e2', 1, 'hc'], ['as', 'nw', 2]],
        l: [['as', 'e2', 'd']]
      })
    },
    /* 5 Solution: data tier with RDS Multi-AZ and durable S3 */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('ap', ...at(-13, 0), 'blue', tl('s3_appTier'), { s: 1.9, h: 26, ic: 'srv' }),
          blk('pr', ...at(-2, -8), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db', b: [tl('s3_primaryA')] }),
          blk('sb', ...at(10, -8), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db', b: [tl('s3_standbyB')] }),
          blk('s3', ...at(-2, 8), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('s3_manyAzs')] })
        ],
        f: [['ap', 'pr', 2], ['pr', 'sb', 2], ['ap', 's3', 1]]
      })
    },
    /* 6 Concept: Route 53 failover between Regions, replicated data */
    {
      k: 'concept',
      s: () => ({
        e: [
          users(3, ...at(-15, 0), tl('users')),
          blk('r5', ...at(-6, 0), 'yellow', 'Route 53', { s: 2.0, h: 28, ic: 'globe', b: [tl('s3_healthCheck')] }),
          blk('ra', ...at(4, -8), 'green', tl('s3_regionA'), { s: 1.9, h: 26, ic: 'cloud', b: [tl('s3_primary')] }),
          blk('rb', ...at(4, 8), 'blue', tl('s3_regionB'), { s: 1.9, h: 26, ic: 'cloud', b: [tl('s3_secondary')] }),
          blk('dy', ...at(14, 0), 'violet', tl('s3_globalTables'), { s: 2.0, h: 28, ic: 'db', b: ['DynamoDB'] })
        ],
        f: [['u', 'r5', 2], ['r5', 'ra', 2]],
        l: [['r5', 'rb', 'd'], ['ra', 'dy'], ['rb', 'dy']]
      })
    },
    /* 7 Trade-off: single AZ, Multi-AZ, Multi-Region */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('l1', ...at(-12, 0), 'red', tl('s3_singleAz'), { s: 2.0, h: 28, ic: 'srv', b: [tl('s3_lowestCost')] }),
          blk('l2', ...at(-1, 0), 'green', 'Multi-AZ', { s: 2.1, h: 30, ic: 'srv', b: [tl('s3_survivesAz')] }),
          blk('l3', ...at(11, 0), 'violet', 'Multi-Region', { s: 2.1, h: 30, ic: 'globe', b: [tl('s3_survivesRegion')] })
        ],
        f: [['l1', 'l2', 1], ['l2', 'l3', 1]]
      })
    },
    /* 8 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'blue', tl('s3_webTier'), { s: 2.0, h: 28, ic: 'srv', b: ['ALB · Auto Scaling'] }),
          blk('a2', ...at(-8, 6), 'violet', tl('s3_dataTier'), { s: 2.0, h: 28, ic: 'db', b: ['RDS Multi-AZ'] }),
          blk('y1', ...at(8, -6), 'yellow', tl('s3_dnsFailover'), { s: 2.0, h: 28, ic: 'globe', b: ['Route 53'] }),
          blk('y2', ...at(8, 6), 'green', tl('s3_objects'), { s: 2.0, h: 28, ic: 'bucket', b: ['S3'] })
        ],
        l: []
      })
    }
  ]
},
resdr: {
  min: 17,
  lvl: 'int',
  mod: 2,
  steps: [
    /* 1 Context: a Region-level disaster with everything in one Region */
    {
      k: 'context',
      s: () => ({
        e: [
          users(3, ...at(-14, 0), tl('users')),
          blk('ec', ...at(-5, 0), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_inRegionA')] }),
          blk('db', ...at(4, 0), 'violet', 'RDS', { s: 1.9, h: 26, ic: 'db', b: [tl('s3_inRegionA')] }),
          blk('ds', ...at(13, 0), 'red', tl('s3_disaster'), { s: 1.9, h: 26, ic: 'bug', b: [tl('s3_regionLost'), 'bad'] })
        ],
        f: [['u', 'ec', 2], ['ec', 'db', 2]],
        l: [['ds', 'db', 'd']]
      })
    },
    /* 2 Concept: RPO and RTO on a timeline */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('lb', ...at(-12, -6), 'blue', tl('s3_lastBackup'), { s: 1.9, h: 26, ic: 'cal' }),
          blk('di', ...at(0, -6), 'red', tl('s3_disaster'), { s: 1.9, h: 26, ic: 'bug' }),
          blk('bo', ...at(12, -6), 'green', tl('s3_backOnline'), { s: 1.9, h: 26, ic: 'check' }),
          blk('rp', ...at(-6, 7), 'orange', 'RPO', { s: 1.9, h: 26, ic: 'gauge', b: [tl('s3_dataLost')] }),
          blk('rt', ...at(6, 7), 'violet', 'RTO', { s: 1.9, h: 26, ic: 'gauge', b: [tl('s3_timeDown')] })
        ],
        f: [['lb', 'di', 1], ['di', 'bo', 1]],
        l: [['rp', 'lb'], ['rp', 'di'], ['rt', 'di'], ['rt', 'bo']]
      })
    },
    /* 3 Solution: backup and restore with AWS Backup and a cross-Region copy */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('db', ...at(-15, 0), 'violet', 'RDS', { s: 1.9, h: 26, ic: 'db', b: [tl('s3_liveData')] }),
          blk('bk', ...at(-5, 0), 'yellow', 'AWS Backup', { s: 2.0, h: 28, ic: 'shield', b: [tl('s3_backupPlan')] }),
          blk('v1', ...at(5, 0), 'green', tl('s3_backupVault'), { s: 1.9, h: 26, ic: 'bucket', b: [tl('s3_regionA')] }),
          blk('v2', ...at(15, 0), 'green', tl('s3_backupVault'), { s: 1.9, h: 26, ic: 'bucket', b: [tl('s3_copyInB')] })
        ],
        f: [['db', 'bk', 2], ['bk', 'v1', 2], ['v1', 'v2', 2]]
      })
    },
    /* 4 Concept: pilot light, data on and servers off in Region B */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('pa', ...at(-13, -7), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_regionA')] }),
          blk('pd', ...at(-13, 7), 'violet', 'RDS', { s: 1.9, h: 26, ic: 'db', b: [tl('s3_regionA')] }),
          blk('ba', ...at(0, -7), 'grey', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_bOff')] }),
          blk('bd', ...at(0, 7), 'violet', 'RDS', { s: 1.9, h: 26, ic: 'db', b: [tl('s3_bOn')] }),
          blk('go', ...at(13, -7), 'orange', tl('s3_switchOn'), { s: 1.9, h: 26, ic: 'gear', b: [tl('s3_thenTraffic')] })
        ],
        f: [['pa', 'pd', 2], ['pd', 'bd', 2]],
        l: [['go', 'ba', 'd']]
      })
    },
    /* 5 Solution: AWS Elastic Disaster Recovery */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('sv', ...at(-13, 0), 'grey', tl('s3_sourceServer'), { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_anyLocation')] }),
          blk('dr', ...at(-1, 0), 'yellow', 'AWS DRS', { s: 2.0, h: 28, ic: 'shield', b: [tl('s3_stagingArea')] }),
          blk('rc', ...at(12, 0), 'green', tl('s3_recoveryServer'), { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_launchOnDemand')] })
        ],
        f: [['sv', 'dr', 3], ['dr', 'rc', 1]]
      })
    },
    /* 6 Concept: warm standby, a scaled-down copy that can take traffic */
    {
      k: 'concept',
      s: () => ({
        e: [
          users(3, ...at(-15, 0), tl('users')),
          blk('r5', ...at(-6, 0), 'yellow', 'Route 53', { s: 2.0, h: 28, ic: 'globe', b: [tl('s3_movesTraffic')] }),
          blk('wa', ...at(3, -8), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_aFull')] }),
          blk('wb', ...at(3, 8), 'blue', 'EC2', { s: 1.7, h: 22, ic: 'srv', b: [tl('s3_bSmall')] }),
          blk('da', ...at(13, -8), 'violet', 'RDS', { s: 1.9, h: 26, ic: 'db', b: [tl('s3_regionA')] }),
          blk('db', ...at(13, 8), 'violet', 'RDS', { s: 1.9, h: 26, ic: 'db', b: [tl('s3_bReplica')] })
        ],
        f: [['u', 'r5', 2], ['r5', 'wa', 2], ['wa', 'da', 2], ['da', 'db', 2]],
        l: [['r5', 'wb', 'd'], ['wb', 'db']]
      })
    },
    /* 7 Concept: multi-site active/active */
    {
      k: 'concept',
      s: () => ({
        e: [
          users(4, ...at(-15, 0), tl('users')),
          blk('r5', ...at(-6, 0), 'yellow', 'Route 53', { s: 2.0, h: 28, ic: 'globe', b: [tl('s3_bothServe')] }),
          blk('ra', ...at(4, -8), 'green', tl('s3_regionA'), { s: 1.9, h: 26, ic: 'cloud', b: [tl('s3_servesTraffic')] }),
          blk('rb', ...at(4, 8), 'blue', tl('s3_regionB'), { s: 1.9, h: 26, ic: 'cloud', b: [tl('s3_servesTraffic')] }),
          blk('dy', ...at(14, 0), 'violet', tl('s3_globalTables'), { s: 2.0, h: 28, ic: 'db', b: ['DynamoDB'] })
        ],
        f: [['u', 'r5', 2], ['r5', 'ra', 2], ['r5', 'rb', 2]],
        l: [['ra', 'dy'], ['rb', 'dy']]
      })
    },
    /* 8 Trade-off: the four strategies as a ladder */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('l1', ...at(-15, 0), 'green', tl('s3_backupRestore'), { s: 1.9, h: 26, ic: 'bucket', b: [tl('s3_lowestCost')] }),
          blk('l2', ...at(-5, 0), 'yellow', tl('s3_pilotLight'), { s: 1.9, h: 26, ic: 'gear', b: [tl('s3_moreCost')] }),
          blk('l3', ...at(5, 0), 'orange', tl('s3_warmStandby'), { s: 1.9, h: 26, ic: 'srv', b: [tl('s3_higherCost')] }),
          blk('l4', ...at(15, 0), 'violet', tl('s3_activeActive'), { s: 1.9, h: 26, ic: 'globe', b: [tl('s3_highestCost')] })
        ],
        f: [['l1', 'l2', 1], ['l2', 'l3', 1], ['l3', 'l4', 1]]
      })
    },
    /* 9 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'blue', tl('s3_objectives'), { s: 2.0, h: 28, ic: 'gauge', b: ['RTO · RPO'] }),
          blk('a2', ...at(-8, 6), 'green', tl('s3_backups'), { s: 2.0, h: 28, ic: 'bucket', b: ['AWS Backup'] }),
          blk('y1', ...at(8, -6), 'orange', tl('s3_strategy'), { s: 2.0, h: 28, ic: 'loop', b: [tl('s3_costVsSpeed')] }),
          blk('y2', ...at(8, 6), 'yellow', tl('s3_servers'), { s: 2.0, h: 28, ic: 'shield', b: ['AWS DRS'] })
        ],
        l: []
      })
    }
  ]
},
resserverless: {
  min: 16,
  lvl: 'int',
  mod: 2,
  steps: [
    /* 1 Context: API Gateway, Lambda, DynamoDB */
    {
      k: 'context',
      s: () => ({
        e: [
          users(3, ...at(-15, 0), tl('users')),
          blk('ag', ...at(-5, 0), 'yellow', 'API Gateway', { s: 2.0, h: 28, ic: 'api', b: [tl('s3_frontDoor')] }),
          blk('fn', ...at(5, 0), 'blue', 'Lambda', { s: 2.0, h: 28, ic: 'fn', b: [tl('s3_runsCode')] }),
          blk('dy', ...at(15, 0), 'violet', 'DynamoDB', { s: 2.0, h: 28, ic: 'db', b: [tl('s3_storesRecords')] })
        ],
        f: [['u', 'ag', 2], ['ag', 'fn', 2], ['fn', 'dy', 2]]
      })
    },
    /* 2 Solution: Lambda scales out per request; DynamoDB spans three AZs */
    {
      k: 'solution',
      s: () => ({
        e: [
          users(8, ...at(-15, 0), tl('users')),
          blk('ag', ...at(-6, 0), 'yellow', 'API Gateway', { s: 2.0, h: 28, ic: 'api', b: [tl('s3_frontDoor')] }),
          blk('f1', ...at(4, -9), 'blue', 'Lambda', { s: 1.9, h: 26, ic: 'fn', b: [tl('s3_fnCopy1')] }),
          blk('f2', ...at(4, 0), 'blue', 'Lambda', { s: 1.9, h: 26, ic: 'fn', b: [tl('s3_fnCopy2')] }),
          blk('f3', ...at(4, 9), 'blue', 'Lambda', { s: 1.9, h: 26, ic: 'fn', b: [tl('s3_fnCopy3')] }),
          blk('dy', ...at(14, 0), 'violet', 'DynamoDB', { s: 2.0, h: 28, ic: 'db', b: [tl('s3_across3Azs')] })
        ],
        f: [['u', 'ag', 3, 'heavy'], ['ag', 'f1', 2], ['ag', 'f2', 2], ['ag', 'f3', 2], ['f1', 'dy', 1], ['f2', 'dy', 1], ['f3', 'dy', 1]]
      })
    },
    /* 3 Concept: an S3 upload starts a Lambda function */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('s1', ...at(-13, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('s3_uploadBucket')] }),
          blk('fn', ...at(-2, 0), 'blue', 'Lambda', { s: 2.0, h: 28, ic: 'fn', b: [tl('s3_makesThumb')] }),
          blk('s2', ...at(10, -8), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket', b: [tl('s3_otherBucket')] }),
          blk('dy', ...at(10, 8), 'violet', 'DynamoDB', { s: 1.9, h: 26, ic: 'db', b: [tl('s3_photoRecord')] })
        ],
        f: [['s1', 'fn', 2], ['fn', 's2', 2], ['fn', 'dy', 2]]
      })
    },
    /* 4 Solution: SQS queue buffers work for Lambda */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('wa', ...at(-14, 0), 'blue', tl('s3_webApp'), { s: 1.9, h: 26, ic: 'web' }),
          blk('q', ...at(-4, 0), 'orange', 'Amazon SQS', { s: 2.0, h: 28, ic: 'queue', b: [tl('s3_holdsWork')] }),
          blk('fn', ...at(7, -7), 'blue', 'Lambda', { s: 2.0, h: 28, ic: 'fn', b: [tl('s3_pollsQueue')] }),
          blk('dq', ...at(7, 7), 'red', tl('s3_dlq'), { s: 2.0, h: 28, ic: 'queue', b: [tl('s3_failedMsgs')] })
        ],
        f: [['wa', 'q', 2], ['q', 'fn', 2], ['q', 'dq', 1, 'bad']]
      })
    },
    /* 5 Concept: Step Functions state machine */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('sf', ...at(-1, -9), 'orange', 'Step Functions', { s: 2.1, h: 30, ic: 'loop', b: [tl('s3_stateMachine')] }),
          blk('a', ...at(-12, 5), 'blue', 'Lambda', { s: 1.9, h: 26, ic: 'fn', b: [tl('s3_validate')] }),
          blk('b', ...at(-1, 5), 'blue', 'Lambda', { s: 1.9, h: 26, ic: 'fn', b: [tl('s3_resizeStep')] }),
          blk('c', ...at(10, 5), 'violet', 'SNS', { s: 1.9, h: 26, ic: 'svc', b: [tl('s3_notifyHr')] })
        ],
        f: [['a', 'b', 2], ['b', 'c', 2]],
        l: [['sf', 'a', 'd'], ['sf', 'b', 'd'], ['sf', 'c', 'd']]
      })
    },
    /* 6 Concept: Lambda or Fargate, alternatives */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('fn', ...at(-8, 0), 'blue', 'Lambda', { s: 2.1, h: 30, ic: 'fn', b: [tl('s3_shortWork')] }),
          blk('fg', ...at(8, 0), 'green', 'Fargate', { s: 2.1, h: 30, ic: 'box', b: [tl('s3_longWork')] })
        ],
        l: [['fn', 'fg', 'd']]
      })
    },
    /* 7 Trade-off: what serverless still costs */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('t1', ...at(-11, -7), 'orange', tl('s3_coldStart'), { s: 2.0, h: 28, ic: 'gauge', b: [tl('s3_firstSlower')] }),
          blk('t2', ...at(-11, 7), 'yellow', tl('s3_timeLimit'), { s: 2.0, h: 28, ic: 'cal', b: [tl('s3_boundedRun')] }),
          blk('t3', ...at(10, -7), 'red', tl('s3_throttling'), { s: 2.0, h: 28, ic: 'gauge', b: [tl('s3_concCap')] }),
          blk('t4', ...at(10, 7), 'green', tl('s3_stateless'), { s: 2.0, h: 28, ic: 'check', b: [tl('s3_safeRepeat')] })
        ],
        l: []
      })
    },
    /* 8 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'yellow', tl('s3_triggers'), { s: 2.0, h: 28, ic: 'api', b: ['API · S3 · SQS'] }),
          blk('a2', ...at(-8, 6), 'blue', tl('s3_code'), { s: 2.0, h: 28, ic: 'fn', b: ['Lambda'] }),
          blk('y1', ...at(8, -6), 'violet', tl('s3_data'), { s: 2.0, h: 28, ic: 'db', b: ['DynamoDB'] }),
          blk('y2', ...at(8, 6), 'orange', tl('s3_workflow'), { s: 2.0, h: 28, ic: 'loop', b: ['Step Functions'] })
        ],
        l: []
      })
    }
  ]
},
perfcompute: {
  min: 17,
  lvl: 'int',
  mod: 3,
  steps: [
    /* 1 Problem: one fixed server, busy at peak */
    {
      k: 'problem',
      s: () => ({
        e: [
          users(8, ...at(-14, 0), tl('users')),
          blk('ec', ...at(-3, 0), 'red', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: [tl('p3_overloaded'), 'bad'] }),
          blk('cw', ...at(8, 0), 'yellow', 'CloudWatch', { s: 2.0, h: 28, ic: 'gauge', b: [tl('p3_cpuHigh'), 'bad'] })
        ],
        f: [['u', 'ec', 3, 'heavy'], ['ec', 'cw', 1]]
      })
    },
    /* 2 Concept: instance families, match the bottleneck */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('gp', ...at(-8, -8), 'blue', 'General purpose', { s: 2.0, h: 28, ic: 'srv', b: [tl('p3_balanced')] }),
          blk('co', ...at(-8, 8), 'orange', 'Compute optimized', { s: 2.0, h: 28, ic: 'gear', b: [tl('p3_needCpu')] }),
          blk('mo', ...at(8, -8), 'violet', 'Memory optimized', { s: 2.0, h: 28, ic: 'db', b: [tl('p3_needMemory')] }),
          blk('so', ...at(8, 8), 'green', 'Storage optimized', { s: 2.0, h: 28, ic: 'bucket', b: [tl('p3_needDisk')] })
        ],
        l: []
      })
    },
    /* 3 Concept: burstable vs fixed performance, Graviton */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('bt', ...at(-11, 0), 'yellow', 'Burstable (T)', { s: 2.1, h: 30, ic: 'gauge', b: [tl('p3_cpuCredits')] }),
          blk('fx', ...at(0, 0), 'blue', 'Fixed performance', { s: 2.1, h: 30, ic: 'srv', b: [tl('p3_sustained')] }),
          blk('gv', ...at(11, 0), 'green', 'Graviton', { s: 2.1, h: 30, ic: 'gear', b: [tl('p3_awsChips')] })
        ],
        l: []
      })
    },
    /* 4 Concept: Lambda vs Fargate vs EKS vs EC2 */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('lf', ...at(-8, -8), 'orange', 'Lambda', { s: 2.0, h: 28, ic: 'fn', b: [tl('p3_shortEvents')] }),
          blk('fg', ...at(-8, 8), 'blue', 'ECS · Fargate', { s: 2.0, h: 28, ic: 'box', b: [tl('p3_noServerToRun')] }),
          blk('ek', ...at(8, -8), 'violet', 'EKS', { s: 2.0, h: 28, ic: 'pod', b: [tl('p3_needK8s')] }),
          blk('ec', ...at(8, 8), 'green', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: [tl('p3_fullControl')] })
        ],
        l: []
      })
    },
    /* 5 Solution: target tracking scaling */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('cw', ...at(-13, 0), 'yellow', 'CloudWatch', { s: 1.9, h: 26, ic: 'gauge', b: [tl('p3_avgCpu')] }),
          blk('tp', ...at(-4, 0), 'violet', 'Target tracking', { s: 2.0, h: 28, ic: 'loop', b: [tl('p3_keepNear')] }),
          blk('as', ...at(5, 0), 'orange', 'Auto Scaling', { s: 2.0, h: 28, ic: 'loop', b: [tl('p3_addRemove')] }),
          blk('ec', ...at(14, 0), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('p3_instances')] })
        ],
        f: [['cw', 'tp', 2], ['tp', 'as', 2], ['as', 'ec', 2]]
      })
    },
    /* 6 Concept: dynamic, scheduled, predictive scaling */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('dy', ...at(-11, 0), 'blue', tl('p3_reactive'), { s: 2.1, h: 30, ic: 'gauge', b: [tl('p3_reactsNow')] }),
          blk('sc', ...at(0, 0), 'orange', tl('p3_scheduled'), { s: 2.1, h: 30, ic: 'cal', b: [tl('p3_knownTimes')] }),
          blk('pr', ...at(11, 0), 'violet', tl('p3_predictive'), { s: 2.1, h: 30, ic: 'loop', b: [tl('p3_forecast')] })
        ],
        l: []
      })
    },
    /* 7 Concept: Lambda concurrency, reserved vs provisioned */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('fm', ...at(-11, 0), 'blue', tl('p3_concurrency'), { s: 2.1, h: 30, ic: 'fn', b: [tl('p3_rpsTimes')] }),
          blk('rs', ...at(0, 0), 'green', 'Reserved concurrency', { s: 2.1, h: 30, ic: 'lock', b: [tl('p3_guaranteeCap')] }),
          blk('pv', ...at(11, 0), 'orange', 'Provisioned concurrency', { s: 2.1, h: 30, ic: 'fn', b: [tl('p3_preWarmed')] })
        ],
        l: []
      })
    },
    /* 8 Trade-off: right-sizing with Compute Optimizer */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('cw', ...at(-13, 0), 'yellow', 'CloudWatch', { s: 1.9, h: 26, ic: 'gauge', b: [tl('p3_recentUse')] }),
          blk('co', ...at(-3, 0), 'violet', 'Compute Optimizer', { s: 2.1, h: 30, ic: 'check', b: [tl('p3_advice')] }),
          blk('od', ...at(9, -8), 'grey', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('p3_tooBig')] }),
          blk('nw', ...at(9, 8), 'green', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('p3_rightSize')] })
        ],
        f: [['cw', 'co', 2], ['co', 'nw', 2]],
        l: []
      })
    },
    /* 9 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -8), 'blue', tl('p3_pickHardware'), { s: 2.0, h: 28, ic: 'srv', b: ['EC2 families'] }),
          blk('a2', ...at(-8, 8), 'orange', tl('p3_pickRuntime'), { s: 2.0, h: 28, ic: 'fn', b: ['Lambda · containers · EC2'] }),
          blk('y1', ...at(8, -8), 'violet', tl('p3_scaleOut'), { s: 2.0, h: 28, ic: 'loop', b: ['Auto Scaling'] }),
          blk('y2', ...at(8, 8), 'green', tl('p3_rightSizeIt'), { s: 2.0, h: 28, ic: 'check', b: ['Compute Optimizer'] })
        ],
        l: []
      })
    }
  ]
},
perfdata: {
  min: 18,
  lvl: 'int',
  mod: 3,
  steps: [
    /* 1 Problem: one database does everything */
    {
      k: 'problem',
      s: () => ({
        e: [
          users(8, ...at(-14, 0), tl('users')),
          blk('wa', ...at(-4, 0), 'blue', tl('s3_webApp'), { s: 1.9, h: 26, ic: 'web' }),
          blk('db', ...at(7, 0), 'red', 'RDS', { s: 2.0, h: 28, ic: 'db', b: [tl('p3_busyReads'), 'bad'] })
        ],
        f: [['u', 'wa', 3, 'heavy'], ['wa', 'db', 3, 'heavy']]
      })
    },
    /* 2 Concept: storage by access pattern */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('eb', ...at(-8, -8), 'orange', 'EBS', { s: 2.0, h: 28, ic: 'bucket', b: [tl('p3_blockOne')] }),
          blk('ef', ...at(-8, 8), 'blue', 'EFS', { s: 2.0, h: 28, ic: 'srv', b: [tl('p3_sharedFiles')] }),
          blk('s3', ...at(8, -8), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('p3_manyObjects')] }),
          blk('fx', ...at(8, 8), 'violet', 'FSx for Windows', { s: 2.0, h: 28, ic: 'srv', b: ['SMB'] })
        ],
        l: []
      })
    },
    /* 3 Concept: read replicas scale reads, a Multi-AZ standby does not */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('wa', ...at(-14, 0), 'blue', tl('s3_webApp'), { s: 1.9, h: 26, ic: 'web' }),
          blk('pr', ...at(-3, -8), 'violet', tl('p3_primary'), { s: 2.0, h: 28, ic: 'db', b: [tl('p3_writesHere')] }),
          blk('rp', ...at(-3, 8), 'green', tl('p3_replica'), { s: 2.0, h: 28, ic: 'db', b: [tl('p3_asyncReads')] }),
          blk('sb', ...at(9, -8), 'grey', tl('p3_standby'), { s: 2.0, h: 28, ic: 'db', b: [tl('p3_noReads')] })
        ],
        f: [['wa', 'pr', 2], ['wa', 'rp', 2], ['pr', 'rp', 1], ['pr', 'sb', 1]]
      })
    },
    /* 4 Concept: Aurora, DynamoDB capacity modes, partition keys */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('au', ...at(-8, -8), 'violet', 'Aurora', { s: 2.0, h: 28, ic: 'db', b: [tl('p3_sharedVolume')] }),
          blk('od', ...at(-8, 8), 'green', 'DynamoDB on-demand', { s: 2.0, h: 28, ic: 'db', b: [tl('p3_recommendedDefault')] }),
          blk('pv', ...at(8, -8), 'blue', 'DynamoDB provisioned', { s: 2.0, h: 28, ic: 'db', b: [tl('p3_steadyLoad')] }),
          blk('pk', ...at(8, 8), 'orange', tl('p3_partitionKey'), { s: 2.0, h: 28, ic: 'key', b: [tl('p3_spreadEvenly')] })
        ],
        l: []
      })
    },
    /* 5 Solution: caching in front of RDS and DynamoDB */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('wa', ...at(-14, 0), 'blue', tl('s3_webApp'), { s: 1.9, h: 26, ic: 'web' }),
          blk('ec', ...at(-3, -8), 'orange', 'ElastiCache', { s: 2.0, h: 28, ic: 'gauge', b: [tl('p3_hotReads')] }),
          blk('db', ...at(9, -8), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db', b: [tl('p3_onMiss')] }),
          blk('dx', ...at(-3, 8), 'orange', 'DAX', { s: 2.0, h: 28, ic: 'gauge', b: [tl('p3_ddbOnly')] }),
          blk('dy', ...at(9, 8), 'green', 'DynamoDB', { s: 2.0, h: 28, ic: 'db', b: [tl('p3_onMiss')] })
        ],
        f: [['wa', 'ec', 2], ['ec', 'db', 1], ['wa', 'dx', 2], ['dx', 'dy', 1]]
      })
    },
    /* 6 Concept: streaming ingestion, Data Streams vs Firehose */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('sr', ...at(-14, 0), 'blue', tl('p3_appEvents'), { s: 1.9, h: 26, ic: 'web' }),
          blk('ks', ...at(-4, -8), 'orange', 'Kinesis Data Streams', { s: 2.1, h: 30, ic: 'queue', b: [tl('p3_youBuild')] }),
          blk('fh', ...at(-4, 8), 'violet', 'Amazon Data Firehose', { s: 2.1, h: 30, ic: 'queue', b: [tl('p3_managedDelivery')] }),
          blk('cn', ...at(8, -8), 'green', tl('p3_yourConsumer'), { s: 1.9, h: 26, ic: 'fn' }),
          blk('s3', ...at(8, 8), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket', b: [tl('p3_buffered')] })
        ],
        f: [['sr', 'ks', 2], ['sr', 'fh', 2], ['ks', 'cn', 2], ['fh', 's3', 2]]
      })
    },
    /* 7 Concept: transform with Glue, query with Athena, govern with Lake Formation */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('rw', ...at(-14, 0), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket', b: [tl('p3_rawCsv')] }),
          blk('gl', ...at(-5, 0), 'violet', 'AWS Glue', { s: 2.0, h: 28, ic: 'gear', b: [tl('p3_etlCatalog')] }),
          blk('cu', ...at(4, 0), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket', b: ['Parquet'] }),
          blk('at', ...at(13, 0), 'blue', 'Athena', { s: 2.0, h: 28, ic: 'term', b: [tl('p3_sqlOnS3')] }),
          blk('lf', ...at(4, -17), 'yellow', 'Lake Formation', { s: 2.0, h: 28, ic: 'lock', b: [tl('p3_whoSees')] })
        ],
        f: [['rw', 'gl', 2], ['gl', 'cu', 2], ['at', 'cu', 1]],
        l: []
      })
    },
    /* 8 Concept: getting data in, DataSync vs Storage Gateway */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('fl', ...at(-14, -8), 'blue', tl('p3_siteFiles'), { s: 1.9, h: 26, ic: 'bucket' }),
          blk('ds', ...at(-3, -8), 'orange', 'DataSync', { s: 2.0, h: 28, ic: 'loop', b: [tl('p3_copyJobs')] }),
          blk('ap', ...at(-14, 8), 'blue', tl('p3_siteApp'), { s: 1.9, h: 26, ic: 'srv' }),
          blk('gw', ...at(-3, 8), 'violet', 'Storage Gateway', { s: 2.0, h: 28, ic: 'link', b: [tl('p3_localCache')] }),
          blk('s3', ...at(9, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket' })
        ],
        f: [['fl', 'ds', 2], ['ds', 's3', 2], ['ap', 'gw', 2], ['gw', 's3', 2]]
      })
    },
    /* 9 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -8), 'orange', tl('p3_matchStore'), { s: 2.0, h: 28, ic: 'bucket', b: ['EBS · EFS · S3'] }),
          blk('a2', ...at(-8, 8), 'violet', tl('p3_offloadReads'), { s: 2.0, h: 28, ic: 'db', b: ['Replicas · cache'] }),
          blk('y1', ...at(8, -8), 'blue', tl('p3_ingestStreams'), { s: 2.0, h: 28, ic: 'queue', b: ['Kinesis · Firehose'] }),
          blk('y2', ...at(8, 8), 'green', tl('p3_moveQuery'), { s: 2.0, h: 28, ic: 'term', b: ['DataSync · Glue · Athena'] })
        ],
        l: []
      })
    }
  ]
},
perfedge: {
  min: 17,
  lvl: 'int',
  mod: 3,
  steps: [
    /* 1 Context: users far from one Region */
    {
      k: 'context',
      s: () => ({
        e: [
          users(4, ...at(-14, 0), tl('users')),
          blk('ec', ...at(-3, 0), 'blue', 'EC2', { s: 2.0, h: 28, ic: 'srv', b: [tl('pe_oneRegion')] }),
          blk('s3', ...at(8, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('pe_farAway'), 'bad'] })
        ],
        f: [['u', 'ec', 3, 'heavy'], ['ec', 's3', 2]]
      })
    },
    /* 2 Solution: CloudFront edge cache with two origins */
    {
      k: 'solution',
      s: () => ({
        e: [
          users(4, ...at(-14, 0), tl('users')),
          blk('cf', ...at(-3, 0), 'orange', 'CloudFront', { s: 2.1, h: 30, ic: 'globe', b: [tl('pe_cacheNear')] }),
          blk('o1', ...at(9, -8), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket', b: ['origin'] }),
          blk('o2', ...at(9, 8), 'yellow', 'ALB', { s: 1.9, h: 26, ic: 'svc', b: ['origin'] })
        ],
        f: [['u', 'cf', 2], ['cf', 'o1', 2], ['cf', 'o2', 2]]
      })
    },
    /* 3 Concept: Global Accelerator, static IPs, two Regions */
    {
      k: 'concept',
      s: () => ({
        e: [
          users(4, ...at(-15, 0), tl('users')),
          blk('ga', ...at(-4, 0), 'violet', 'Global Accelerator', { s: 2.2, h: 32, ic: 'globe', b: [tl('pe_staticIps')] }),
          blk('ra', ...at(8, -8), 'blue', 'ALB', { s: 1.9, h: 26, ic: 'svc', b: [tl('s3_regionA')] }),
          blk('rb', ...at(8, 8), 'blue', 'NLB', { s: 1.9, h: 26, ic: 'svc', b: [tl('s3_regionB')] })
        ],
        f: [['u', 'ga', 2], ['ga', 'ra', 2], ['ga', 'rb', 2]]
      })
    },
    /* 4 Concept: four Route 53 routing policies as options */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('p1', ...at(-8, -6), 'blue', 'Latency', { s: 2.0, h: 28, ic: 'gauge', b: [tl('pe_lowestLatency')] }),
          blk('p2', ...at(-8, 6), 'green', 'Geolocation', { s: 2.0, h: 28, ic: 'globe', b: [tl('pe_byPlace')] }),
          blk('p3', ...at(8, -6), 'violet', 'Weighted', { s: 2.0, h: 28, ic: 'loop', b: [tl('pe_byShare')] }),
          blk('p4', ...at(8, 6), 'red', 'Failover', { s: 2.0, h: 28, ic: 'shield', b: [tl('pe_activePassive')] })
        ],
        l: []
      })
    },
    /* 5 Trade-off: VPN or Direct Connect */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('op', ...at(-14, 0), 'grey', tl('pe_office'), { s: 2.0, h: 28, ic: 'srv' }),
          blk('vp', ...at(-1, -8), 'blue', 'Site-to-Site VPN', { s: 2.0, h: 28, ic: 'lock', b: [tl('pe_ipsec')] }),
          blk('dx', ...at(-1, 8), 'violet', 'Direct Connect', { s: 2.0, h: 28, ic: 'link', b: [tl('pe_dedicated')] }),
          blk('vc', ...at(12, 0), 'green', 'VPC', { s: 2.0, h: 28, ic: 'cloud' })
        ],
        f: [['op', 'vp', 2], ['vp', 'vc', 2], ['op', 'dx', 2], ['dx', 'vc', 2]],
        l: [['vp', 'dx', 'd']]
      })
    },
    /* 6 Concept: Transit Gateway hub */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('v1', ...at(-12, -8), 'green', 'VPC A', { s: 1.9, h: 26, ic: 'cloud' }),
          blk('v2', ...at(-12, 8), 'green', 'VPC B', { s: 1.9, h: 26, ic: 'cloud' }),
          blk('tg', ...at(0, 0), 'violet', 'Transit Gateway', { s: 2.2, h: 32, ic: 'router', b: [tl('pe_hub')] }),
          blk('v3', ...at(10, -8), 'green', 'VPC C', { s: 1.9, h: 26, ic: 'cloud' }),
          blk('op', ...at(6, 8), 'grey', tl('onprem'), { s: 1.9, h: 26, ic: 'srv', b: [tl('pe_vpnDx')] })
        ],
        l: [['v1', 'tg'], ['v2', 'tg'], ['v3', 'tg'], ['op', 'tg']]
      })
    },
    /* 7 Concept: S3 Transfer Acceleration */
    {
      k: 'concept',
      s: () => ({
        e: [
          users(4, ...at(-15, 0), tl('users')),
          blk('ed', ...at(-3, 0), 'orange', 'Edge location', { s: 2.1, h: 30, ic: 'globe', b: [tl('pe_nearby')] }),
          blk('s3', ...at(10, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('pe_accelEndpoint')] })
        ],
        f: [['u', 'ed', 2], ['ed', 's3', 2, 'heavy']]
      })
    },
    /* 8 Solution: gateway endpoint instead of NAT */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('ec', ...at(-14, 0), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('pe_privateSubnet')] }),
          blk('nt', ...at(-2, -8), 'grey', 'NAT gateway', { s: 2.0, h: 28, ic: 'router', b: [tl('pe_hourlyPerGb')] }),
          blk('ge', ...at(-2, 8), 'green', 'Gateway endpoint', { s: 2.0, h: 28, ic: 'link', b: [tl('pe_routeEntry')] }),
          blk('s3', ...at(11, 0), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket' })
        ],
        f: [['ec', 'nt', 2], ['nt', 's3', 2], ['ec', 'ge', 2], ['ge', 's3', 2]],
        l: [['nt', 'ge', 'd']]
      })
    },
    /* 9 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'orange', tl('pe_edgeCache'), { s: 2.0, h: 28, ic: 'globe', b: ['CloudFront'] }),
          blk('a2', ...at(-8, 6), 'violet', tl('pe_fastPath'), { s: 2.0, h: 28, ic: 'link', b: ['Global Accelerator'] }),
          blk('y1', ...at(8, -6), 'yellow', tl('pe_pickPolicy'), { s: 2.0, h: 28, ic: 'globe', b: ['Route 53'] }),
          blk('y2', ...at(8, 6), 'blue', tl('pe_linkNets'), { s: 2.0, h: 28, ic: 'router', b: ['VPN · Direct Connect · TGW'] })
        ],
        l: []
      })
    }
  ]
},
costoptimize: {
  min: 18,
  lvl: 'int',
  mod: 3,
  steps: [
    /* 1 Context: four areas of the bill */
    {
      k: 'context',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'green', tl('co_storage'), { s: 2.0, h: 28, ic: 'bucket', b: ['S3 · EBS'] }),
          blk('a2', ...at(-8, 6), 'blue', tl('co_compute'), { s: 2.0, h: 28, ic: 'srv', b: ['EC2 · Lambda'] }),
          blk('y1', ...at(8, -6), 'violet', tl('co_database'), { s: 2.0, h: 28, ic: 'db', b: ['RDS · DynamoDB'] }),
          blk('y2', ...at(8, 6), 'yellow', tl('co_network'), { s: 2.0, h: 28, ic: 'router', b: [tl('co_transfer')] })
        ],
        l: []
      })
    },
    /* 2 Concept (4.1): storage classes and lifecycle */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('c1', ...at(-13, 0), 'blue', 'S3 Standard', { s: 1.9, h: 26, ic: 'bucket', b: [tl('co_frequent')] }),
          blk('c2', ...at(-4, 0), 'green', 'Standard-IA', { s: 1.9, h: 26, ic: 'bucket', b: [tl('co_infrequent')] }),
          blk('c3', ...at(5, 0), 'violet', 'Glacier Flexible', { s: 1.9, h: 26, ic: 'bucket', b: [tl('co_restoreFirst')] }),
          blk('c4', ...at(14, 0), 'red', tl('co_expire'), { s: 1.9, h: 26, ic: 'cal', b: [tl('co_deleted')] })
        ],
        f: [['c1', 'c2', 1], ['c2', 'c3', 1], ['c3', 'c4', 1]]
      })
    },
    /* 3 Trade-off (4.2): purchase options */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('o1', ...at(-13, 0), 'blue', 'On-Demand', { s: 1.9, h: 26, ic: 'srv', b: [tl('co_payPerUse')] }),
          blk('o2', ...at(-4, 0), 'green', 'Savings Plans', { s: 1.9, h: 26, ic: 'cal', b: [tl('co_commitHour')] }),
          blk('o3', ...at(5, 0), 'violet', 'Reserved Instances', { s: 1.9, h: 26, ic: 'lock', b: [tl('co_commitSetup')] }),
          blk('o4', ...at(14, 0), 'orange', 'Spot', { s: 1.9, h: 26, ic: 'gauge', b: [tl('co_canStop')] })
        ],
        l: []
      })
    },
    /* 4 Concept (4.2): right-size, scale, serverless */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('co', ...at(-13, 0), 'yellow', 'Compute Optimizer', { s: 2.1, h: 30, ic: 'gauge', b: [tl('co_sizeAdvice')] }),
          blk('ec', ...at(-1, -8), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('co_rightSized')] }),
          blk('as', ...at(-1, 8), 'violet', 'Auto Scaling', { s: 1.9, h: 26, ic: 'loop', b: [tl('co_onlyNeeded')] }),
          blk('lm', ...at(12, -8), 'green', 'Lambda', { s: 1.9, h: 26, ic: 'fn', b: [tl('co_payPerUse')] })
        ],
        f: [['co', 'ec', 2]],
        l: [['as', 'ec'], ['ec', 'lm', 'd']]
      })
    },
    /* 5 Concept (4.3): database capacity modes */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('d1', ...at(-13, 0), 'green', tl('co_odMode'), { s: 1.9, h: 26, ic: 'db', b: [tl('co_perRequest')] }),
          blk('d2', ...at(-4, 0), 'blue', tl('co_provMode'), { s: 1.9, h: 26, ic: 'db', b: [tl('co_steady')] }),
          blk('d3', ...at(5, 0), 'violet', 'Aurora Serverless v2', { s: 1.9, h: 26, ic: 'db', b: [tl('co_scalesAcu')] }),
          blk('d4', ...at(14, 0), 'orange', tl('co_reservedDb'), { s: 1.9, h: 26, ic: 'cal', b: [tl('co_term')] })
        ],
        l: []
      })
    },
    /* 6 Concept (4.4): NAT gateway vs endpoint, data transfer */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('ec', ...at(-14, 0), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: [tl('pe_privateSubnet')] }),
          blk('nt', ...at(-3, -8), 'grey', 'NAT gateway', { s: 2.0, h: 28, ic: 'router', b: [tl('pe_hourlyPerGb')] }),
          blk('ge', ...at(-3, 8), 'green', 'Gateway endpoint', { s: 2.0, h: 28, ic: 'link', b: [tl('co_noExtra')] }),
          blk('in', ...at(9, -8), 'yellow', tl('co_internet'), { s: 1.9, h: 26, ic: 'globe' }),
          blk('s3', ...at(9, 8), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket' })
        ],
        f: [['ec', 'nt', 2], ['nt', 'in', 2], ['ec', 'ge', 2], ['ge', 's3', 2]]
      })
    },
    /* 7 Concept: cost visibility */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('pc', ...at(-12, 0), 'blue', 'Pricing Calculator', { s: 2.0, h: 28, ic: 'gauge', b: [tl('co_before')] }),
          blk('ce', ...at(0, 0), 'green', 'Cost Explorer', { s: 2.0, h: 28, ic: 'log', b: [tl('co_pastForecast')] }),
          blk('ad', ...at(12, 0), 'orange', 'Anomaly Detection', { s: 2.0, h: 28, ic: 'bug', b: [tl('co_oddSpend')] })
        ],
        l: []
      })
    },
    /* 8 Concept: tags and Budgets */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('rs', ...at(-14, -8), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: ['project=directory'] }),
          blk('tg', ...at(-3, -8), 'violet', tl('co_costTag'), { s: 2.0, h: 28, ic: 'key', b: [tl('co_activateFirst')] }),
          blk('ce', ...at(9, -8), 'green', 'Cost Explorer', { s: 1.9, h: 26, ic: 'log', b: [tl('co_byProject')] }),
          blk('bu', ...at(-3, 8), 'yellow', 'AWS Budgets', { s: 2.0, h: 28, ic: 'gauge', b: [tl('co_alertSpend')] }),
          blk('nt', ...at(9, 8), 'orange', tl('co_notify'), { s: 1.9, h: 26, ic: 'svc', b: [tl('co_orEmail')] })
        ],
        f: [['rs', 'tg', 2], ['tg', 'ce', 2], ['bu', 'nt', 2]]
      })
    },
    /* 9 Summary */
    {
      k: 'summary',
      s: () => ({
        e: [
          blk('a1', ...at(-8, -6), 'green', tl('co_storage'), { s: 2.0, h: 28, ic: 'bucket', b: ['Lifecycle · tiers'] }),
          blk('a2', ...at(-8, 6), 'blue', tl('co_compute'), { s: 2.0, h: 28, ic: 'srv', b: ['Savings Plans · Spot'] }),
          blk('y1', ...at(8, -6), 'violet', tl('co_database'), { s: 2.0, h: 28, ic: 'db', b: ['Capacity mode'] }),
          blk('y2', ...at(8, 6), 'yellow', tl('co_network'), { s: 2.0, h: 28, ic: 'router', b: ['VPC endpoints'] })
        ],
        l: []
      })
    }
  ]
},
sdcapstone: {
  min: 24,
  lvl: 'int',
  mod: 3,
  steps: [
    /* 1 Context: the brief */
    {
      k: 'context',
      s: () => ({
        e: [
          users(4, ...at(-14, 0), tl('users')),
          blk('ap', ...at(-4, 0), 'blue', tl('cap_directory'), { s: 2.1, h: 30, ic: 'web' }),
          blk('r1', ...at(7, -8), 'orange', tl('cap_monPeak'), { s: 1.9, h: 26, ic: 'gauge' }),
          blk('r2', ...at(16, -8), 'green', '99.9%', { s: 1.9, h: 26, ic: 'check' }),
          blk('r3', ...at(7, 8), 'violet', tl('cap_oneRegion'), { s: 1.9, h: 26, ic: 'globe' }),
          blk('r4', ...at(16, 8), 'yellow', tl('cap_budget'), { s: 1.9, h: 26, ic: 'log' })
        ],
        f: [['u', 'ap', 2]]
      })
    },
    /* 2 Concept: the walk, requirements -> pillars -> architecture -> review */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('rq', ...at(-15, 0), 'orange', tl('cap_requirements'), { s: 2.0, h: 28, ic: 'check' }),
          blk('pi', ...at(-5, 0), 'yellow', tl('cap_pillars'), { s: 2.0, h: 28, ic: 'shield' }),
          blk('ar', ...at(5, 0), 'blue', tl('cap_architecture'), { s: 2.0, h: 28, ic: 'cloud' }),
          blk('rv', ...at(15, 0), 'green', tl('cap_review'), { s: 2.0, h: 28, ic: 'loop' })
        ],
        f: [['rq', 'pi', 2], ['pi', 'ar', 2], ['ar', 'rv', 2]]
      })
    },
    /* 3 Concept: one decision per pillar */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('sc', ...at(-12, -8), 'red', tl('cap_security'), { s: 1.9, h: 26, ic: 'lock', b: [tl('cap_privateSubnets')] }),
          blk('re', ...at(0, -8), 'green', tl('cap_reliability'), { s: 1.9, h: 26, ic: 'srv', b: ['Multi-AZ'] }),
          blk('pe', ...at(12, -8), 'blue', tl('cap_performance'), { s: 1.9, h: 26, ic: 'gauge', b: [tl('cap_cacheScale')] }),
          blk('co', ...at(-6, 8), 'yellow', tl('cap_cost'), { s: 1.9, h: 26, ic: 'log', b: [tl('cap_rightSize')] }),
          blk('op', ...at(6, 8), 'violet', tl('cap_operations'), { s: 1.9, h: 26, ic: 'term', b: ['CloudWatch'] })
        ],
        l: []
      })
    },
    /* 4 Demo: VPC */
    {
      k: 'solution',
      cmd: 'aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query Vpc.VpcId --output text',
      s: () => ({
        e: [
          blk('ig', ...at(-15, 0), 'yellow', 'IGW', { s: 2.0, h: 28, ic: 'router' }),
          blk('pu', ...at(-5, 0), 'blue', tl('cap_public'), { s: 2.0, h: 28, ic: 'cloud', b: [tl('cap_twoAzs')] }),
          blk('pa', ...at(5, 0), 'green', tl('cap_privApp'), { s: 2.0, h: 28, ic: 'srv', b: [tl('cap_twoAzs')] }),
          blk('pd', ...at(15, 0), 'violet', tl('cap_privData'), { s: 2.0, h: 28, ic: 'db', b: [tl('cap_twoAzs')] })
        ],
        f: [['ig', 'pu', 2], ['pu', 'pa', 2], ['pa', 'pd', 2]]
      })
    },
    /* 5 Demo: ALB + Auto Scaling */
    {
      k: 'solution',
      cmd: 'aws elbv2 create-load-balancer --name directory-alb --type application --subnets subnet-1234567890abcdef0 subnet-0abcdef1234567890 --security-groups sg-1111222233334444',
      s: () => ({
        e: [
          users(4, ...at(-14, 0), tl('users')),
          blk('lb', ...at(-5, 0), 'yellow', 'ALB', { s: 2.0, h: 28, ic: 'svc', b: [tl('cap_publicSubnets')] }),
          blk('e1', ...at(4, -8), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: ['AZ a'] }),
          blk('e2', ...at(4, 8), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: ['AZ b'] }),
          blk('as', ...at(13, 0), 'violet', 'Auto Scaling', { s: 2.0, h: 28, ic: 'loop', b: [tl('cap_targetTracking')] })
        ],
        f: [['u', 'lb', 2], ['lb', 'e1', 2], ['lb', 'e2', 2]],
        l: [['as', 'e1'], ['as', 'e2']]
      })
    },
    /* 6 Demo: RDS Multi-AZ */
    {
      k: 'solution',
      s: () => ({
        e: [
          blk('ap', ...at(-13, 0), 'blue', tl('cap_appTier'), { s: 1.9, h: 26, ic: 'srv' }),
          blk('pr', ...at(-2, -8), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db', b: [tl('cap_primaryA')] }),
          blk('sb', ...at(10, -8), 'violet', 'RDS', { s: 2.0, h: 28, ic: 'db', b: [tl('cap_standbyB')] }),
          blk('km', ...at(-2, 8), 'yellow', 'KMS', { s: 2.0, h: 28, ic: 'key', b: [tl('cap_encrypted')] })
        ],
        f: [['ap', 'pr', 2], ['pr', 'sb', 2]],
        l: [['km', 'pr']]
      })
    },
    /* 7 Demo: S3 + CloudFront */
    {
      k: 'solution',
      cmd: 'aws cloudfront create-origin-access-control --origin-access-control-config Name=directory-oac,SigningProtocol=sigv4,SigningBehavior=always,OriginAccessControlOriginType=s3',
      s: () => ({
        e: [
          users(4, ...at(-15, 0), tl('users')),
          blk('cf', ...at(-4, 0), 'yellow', 'CloudFront', { s: 2.1, h: 30, ic: 'globe', b: [tl('cap_edgeCache')] }),
          blk('s3', ...at(8, -8), 'green', 'S3', { s: 2.0, h: 28, ic: 'bucket', b: [tl('cap_privateOac')] }),
          blk('lb', ...at(8, 8), 'blue', 'ALB', { s: 2.0, h: 28, ic: 'svc', b: [tl('cap_dynamic')] })
        ],
        f: [['u', 'cf', 2], ['cf', 's3', 2], ['cf', 'lb', 2]]
      })
    },
    /* 8 Demo: CloudWatch alarm */
    {
      k: 'solution',
      cmd: 'aws cloudwatch put-metric-alarm --alarm-name directory-cpu-high --metric-name CPUUtilization --namespace AWS/EC2 --statistic Average --period 300 --threshold 70 --comparison-operator GreaterThanThreshold --dimensions Name=AutoScalingGroupName,Value=directory-asg --evaluation-periods 2 --alarm-actions arn:aws:sns:us-west-2:123456789012:directory-alerts',
      s: () => ({
        e: [
          blk('ec', ...at(-14, -8), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv' }),
          blk('db', ...at(-14, 8), 'violet', 'RDS', { s: 1.9, h: 26, ic: 'db' }),
          blk('cw', ...at(-3, 0), 'orange', 'CloudWatch', { s: 2.1, h: 30, ic: 'gauge', b: [tl('cap_metrics')] }),
          blk('al', ...at(8, 0), 'red', tl('cap_alarm'), { s: 2.0, h: 28, ic: 'bug', b: ['ALARM', 'bad'] }),
          blk('sn', ...at(17, 0), 'yellow', 'SNS', { s: 2.0, h: 28, ic: 'queue', b: [tl('cap_email')] })
        ],
        f: [['ec', 'cw', 2], ['db', 'cw', 2], ['cw', 'al', 2], ['al', 'sn', 2]]
      })
    },
    /* 9 Trade-off: gain (top row) -> cost (bottom row), three columns */
    {
      k: 'tradeoff',
      s: () => ({
        e: [
          blk('g1', ...at(-12, -8), 'green', 'Multi-AZ', { s: 1.9, h: 26, ic: 'srv', b: [tl('cap_gain')] }),
          blk('g2', ...at(0, -8), 'green', tl('cap_privateSubnets'), { s: 1.9, h: 26, ic: 'lock', b: [tl('cap_gain')] }),
          blk('g3', ...at(12, -8), 'green', 'Auto Scaling', { s: 1.9, h: 26, ic: 'loop', b: [tl('cap_gain')] }),
          blk('c1', ...at(-12, 8), 'orange', tl('cap_secondCopy'), { s: 1.9, h: 26, ic: 'db', b: [tl('cap_cost2')] }),
          blk('c2', ...at(0, 8), 'orange', 'NAT gateway', { s: 1.9, h: 26, ic: 'router', b: [tl('cap_perAz')] }),
          blk('c3', ...at(12, 8), 'orange', tl('cap_spareCapacity'), { s: 1.9, h: 26, ic: 'srv', b: [tl('cap_cost2')] })
        ],
        f: [['g1', 'c1', 1], ['g2', 'c2', 1], ['g3', 'c3', 1]]
      })
    },
    /* 10 Concept: Well-Architected review of the six pillars */
    {
      k: 'concept',
      s: () => ({
        e: [
          blk('p1', ...at(-12, -8), 'red', tl('cap_security'), { s: 1.9, h: 26, ic: 'lock', b: [tl('cap_met'), 'ok'] }),
          blk('p2', ...at(0, -8), 'green', tl('cap_reliability'), { s: 1.9, h: 26, ic: 'srv', b: [tl('cap_testRestore'), 'bad'] }),
          blk('p3', ...at(12, -8), 'blue', tl('cap_performance'), { s: 1.9, h: 26, ic: 'gauge', b: [tl('cap_met'), 'ok'] }),
          blk('p4', ...at(-12, 8), 'yellow', tl('cap_cost'), { s: 1.9, h: 26, ic: 'log', b: [tl('cap_addBudget'), 'bad'] }),
          blk('p5', ...at(0, 8), 'violet', tl('cap_operations'), { s: 1.9, h: 26, ic: 'term', b: [tl('cap_alarmsSet'), 'ok'] }),
          blk('p6', ...at(12, 8), 'grey', tl('cap_sustainability'), { s: 1.9, h: 26, ic: 'cloud', b: [tl('cap_notReviewed'), 'bad'] })
        ],
        l: []
      })
    },
    /* 11 Summary: the finished design */
    {
      k: 'summary',
      s: () => ({
        e: [
          users(4, ...at(-14, 0), tl('users')),
          blk('cf', ...at(-5, 0), 'yellow', 'CloudFront', { s: 2.0, h: 28, ic: 'globe' }),
          blk('s3', ...at(4, -9), 'green', 'S3', { s: 1.9, h: 26, ic: 'bucket' }),
          blk('lb', ...at(4, 0), 'blue', 'ALB', { s: 1.9, h: 26, ic: 'svc' }),
          blk('ec', ...at(13, 0), 'blue', 'EC2', { s: 1.9, h: 26, ic: 'srv', b: ['Auto Scaling'] }),
          blk('db', ...at(13, 9), 'violet', 'RDS Multi-AZ', { s: 1.9, h: 26, ic: 'db' }),
          blk('cw', ...at(4, 9), 'orange', 'CloudWatch', { s: 1.9, h: 26, ic: 'gauge' })
        ],
        f: [['u', 'cf', 2], ['cf', 's3', 1], ['cf', 'lb', 2], ['lb', 'ec', 2], ['ec', 'db', 2]],
        l: [['cw', 'ec']]
      })
    }
  ]
}
};
};
window.LESSON_ORDER=["whatisaws","globalinfra","interacting","sharedresp","rootuser","iam","hosting","computeservice","ec2start","ec2lifecycle","containers","serverlessintro","fargate","lambda","choosecompute","netintro","vpc","routing","vpcsecurity","storagetypes","filestorage","blockstorage","s3","choosestorage","dbintro","rds","purposebuilt","dynamodb","choosedb","monitoring","cloudwatch","optimization","elb","autoscaling","redesign","bedrockq","qdeveloper"];
/* Module knowledge checks and Final Assessment that exist (data/quiz/<id>.js, loaded on demand) */
window.QUIZ_ORDER=["m1","m2","m3","m4","m5","m6","m7","final"];
window.LESSON_ORDER_SOLUTIONS=["sdrequirements","sdwaf","sdpatterns","secaccess","secnetapp","secdata","secgovern","resdecouple","reshighavail","resdr","resserverless","perfcompute","perfdata","perfedge","costoptimize","sdcapstone"];
window.QUIZ_ORDER_SOLUTIONS=["s1","s2","s3","s4"];
