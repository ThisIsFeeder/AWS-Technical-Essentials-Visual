/* AWS Technical Essentials — data/quiz/m3.js
   Module 3 (index 2) knowledge check: five original questions covering AWS Networking.
   Fields: ok = index of the correct option (0-3), ref = official AWS documentation (https). */
window.COURSEQUIZ = window.COURSEQUIZ || {};
window.COURSEQUIZ.m3 = {
  id: 'm3', module: 2,
  q: [
    { id: 'm3-01', ok: 2, ref: 'https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html',
      en: {
        q: 'You create an IPv4 subnet with CIDR block 10.0.1.0/24 (256 total IP addresses) for the Employee Directory web tier. How many IP addresses can you actually assign to EC2 instances in that subnet?',
        o: [
          '256 — every IPv4 address in the CIDR block is usable',
          '254 — only the network and broadcast addresses are reserved',
          '251 — AWS reserves the first four and the last IP address in every subnet',
          '240 — AWS reserves 16 addresses per Availability Zone'
        ],
        e: 'AWS reserves five IPv4 addresses in every subnet CIDR block: the first four (.0 network, .1 VPC router, .2 DNS server, .3 future use) and the last (.255 broadcast), leaving 251 usable host addresses in a /24.'
      },
      km: {
        q: 'អ្នកបង្កើត IPv4 subnet ដែលមាន CIDR block 10.0.1.0/24 (សរុប 256 IP) សម្រាប់ស្រទាប់ web នៃ Employee Directory។ តើមានអាសយដ្ឋាន IP ប៉ុន្មានដែលអ្នកអាចផ្តល់ឱ្យ EC2 instance ពិតប្រាកដក្នុង subnet នោះ?',
        o: [
          '256 — អាសយដ្ឋាន IPv4 ទាំងអស់ក្នុង CIDR block អាចប្រើបាន',
          '254 — មានតែអាសយដ្ឋាន network និង broadcast ប៉ុណ្ណោះដែលត្រូវបម្រុងទុក',
          '251 — AWS បម្រុងទុក 4 IP ដំបូង និង 1 IP ចុងក្រោយក្នុងគ្រប់ subnet',
          '240 — AWS បម្រុងទុក 16 អាសយដ្ឋានក្នុងមួយ Availability Zone'
        ],
        e: 'AWS បម្រុងទុក 5 អាសយដ្ឋាន IPv4 ក្នុងគ្រប់ subnet CIDR block៖ 4 អាសយដ្ឋានដំបូង (.0 network, .1 VPC router, .2 DNS server, .3 សម្រាប់អនាគត) និង 1 ចុងក្រោយ (.255 broadcast) ដោយសល់ 251 IP ប្រើបានក្នុង /24។'
      } },
    { id: 'm3-02', ok: 0, ref: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html',
      en: {
        q: 'A backend server inside a private subnet needs to download OS security updates from the internet without allowing unsolicited inbound traffic from the internet. How should you configure a NAT Gateway?',
        o: [
          'Place the NAT Gateway inside a public subnet with an Elastic IP, and route 0.0.0.0/0 from the private subnet to nat-*',
          'Place the NAT Gateway inside the private subnet and point 0.0.0.0/0 from the public subnet to nat-*',
          'Attach the Internet Gateway directly to the private subnet route table without any NAT Gateway',
          'Delete the local route so private instances cannot be reached from inside the VPC'
        ],
        e: 'A NAT Gateway must be deployed inside a public subnet (with an Elastic IP and a route to the IGW), while the private subnet’s route table sends 0.0.0.0/0 outbound traffic to that NAT Gateway.'
      },
      km: {
        q: 'Server ផ្នែកខាងក្រោយក្នុង private subnet ត្រូវការទាញយក OS security update ពីអ៊ីនធឺណិត ដោយមិនអនុញ្ញាតឱ្យអ៊ីនធឺណិតភ្ជាប់ចូលមកវិញឡើយ។ តើអ្នកគួររៀបចំ NAT Gateway យ៉ាងដូចម្តេច?',
        o: [
          'ដាក់ NAT Gateway ក្នុង public subnet មាន Elastic IP ហើយកំណត់ 0.0.0.0/0 ពី private subnet ទៅ nat-*',
          'ដាក់ NAT Gateway ក្នុង private subnet ហើយកំណត់ 0.0.0.0/0 ពី public subnet ទៅ nat-*',
          'ភ្ជាប់ Internet Gateway ដោយផ្ទាល់ទៅ route table របស់ private subnet ដោយមិនប្រើ NAT Gateway',
          'លុប local route ចោលដើម្បីកុំឱ្យគេចូលដល់ instance ឯកជនពីក្នុង VPC'
        ],
        e: 'NAT Gateway ត្រូវតែដាក់នៅក្នុង public subnet (មាន Elastic IP និង route ទៅ IGW) ចំណែក route table របស់ private subnet បញ្ជូនចរាចរណ៍ចេញ 0.0.0.0/0 ទៅកាន់ NAT Gateway នោះ។'
      } },
    { id: 'm3-03', ok: 3, ref: 'https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html',
      en: {
        q: 'A route table for subnet 10.0.1.0/24 contains two entries: 10.0.0.0/16 → local and 0.0.0.0/0 → igw-0a1b2c3d. What happens when an EC2 instance sends a packet to RDS at 10.0.2.20?',
        o: [
          'The packet is sent out to the Internet Gateway because 0.0.0.0/0 matches everything',
          'The router drops the packet because the two CIDR blocks overlap',
          'The packet alternates between local and igw-* on each request',
          'The packet stays inside the VPC via local because /16 is a longer (more specific) prefix than /0'
        ],
        e: 'VPC route tables use longest-prefix match: both routes match 10.0.2.20, so the router picks the more specific /16 local route over the broader /0 Internet Gateway route.'
      },
      km: {
        q: 'Route table សម្រាប់ subnet 10.0.1.0/24 មានច្បាប់ពីរគឺ 10.0.0.0/16 → local និង 0.0.0.0/0 → igw-0a1b2c3d។ តើមានអ្វីកើតឡើងពេល EC2 instance ផ្ញើកញ្ចប់ទិន្នន័យទៅ RDS នៅ 10.0.2.20?',
        o: [
          'កញ្ចប់ទិន្នន័យត្រូវបានផ្ញើចេញទៅ Internet Gateway ព្រោះ 0.0.0.0/0 ត្រូវនឹងគ្រប់អាសយដ្ឋាន',
          'Router ទម្លាក់កញ្ចប់ទិន្នន័យចោល ព្រោះ CIDR block ទាំងពីរជាន់គ្នា',
          'កញ្ចប់ទិន្នន័យឆ្លាស់គ្នារវាង local និង igw-* នៅរាល់សំណើ',
          'កញ្ចប់ទិន្នន័យនៅក្នុង VPC តាម local ព្រោះ /16 គឺជា prefix វែងជាង (ជាក់លាក់ជាង) /0'
        ],
        e: 'VPC route table ប្រើ longest-prefix match៖ ទោះបីច្បាប់ទាំងពីរត្រូវនឹង 10.0.2.20 ក៏ដោយ router ជ្រើសច្បាប់ /16 local ដែលជាក់លាក់ជាង /0 Internet Gateway។'
      } },
    { id: 'm3-04', ok: 1, ref: 'https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Security.html',
      en: {
        q: 'How does a Security Group handle return response traffic for an allowed inbound HTTPS (port 443) request compared with a Network ACL?',
        o: [
          'Both Security Groups and Network ACLs require you to manually add an outbound rule for ephemeral ports 1024–65535',
          'A Security Group is stateful and allows the return response automatically, whereas a stateless Network ACL needs an explicit outbound rule',
          'A Security Group is stateless and evaluates numbered rules lowest-first, whereas a Network ACL is stateful',
          'Neither firewall inspects outbound return packets once a packet enters the VPC'
        ],
        e: 'Security Groups are stateful at the ENI/instance level, so return traffic for an allowed inbound connection is automatically permitted. Network ACLs are stateless at the subnet boundary and require explicit inbound and outbound rules.'
      },
      km: {
        q: 'តើ Security Group គ្រប់គ្រងចរាចរណ៍ចម្លើយតបត្រឡប់សម្រាប់សំណើ HTTPS ចូល (port 443) ដែលបានអនុញ្ញាតខុសពី Network ACL យ៉ាងដូចម្តេច?',
        o: [
          'ទាំង Security Group និង Network ACL សុទ្ធតែតម្រូវឱ្យបន្ថែមច្បាប់ចេញដោយដៃសម្រាប់ ephemeral port 1024–65535',
          'Security Group ជា stateful ហើយអនុញ្ញាតចម្លើយត្រឡប់ដោយស្វ័យប្រវត្តិ ចំណែក Network ACL ជា stateless ត្រូវការច្បាប់ចេញច្បាស់លាស់',
          'Security Group ជា stateless និងវាយតម្លៃច្បាប់តាមលេខតូចមុន ចំណែក Network ACL ជា stateful',
          'Firewall ទាំងពីរមិនពិនិត្យកញ្ចប់ចម្លើយត្រឡប់ចេញទេ ពេលទិន្នន័យចូលក្នុង VPC រួច'
        ],
        e: 'Security Group ជា stateful នៅកម្រិត ENI/instance ដូច្នេះចម្លើយតបត្រូវបានអនុញ្ញាតដោយស្វ័យប្រវត្តិ។ Network ACL ជា stateless នៅព្រំដែន subnet ហើយត្រូវការច្បាប់ចូល និងចេញដាច់ដោយឡែក។'
      } },
    { id: 'm3-05', ok: 2, ref: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html',
      en: {
        q: 'You relaunch the Employee Directory with EC2 (attached to WebSG) in a public subnet and RDS (attached to DBSG) in a private subnet. What inbound rule on DBSG follows least privilege?',
        o: [
          'Allow TCP port 5432 from 0.0.0.0/0 so the web server can always reach the database',
          'Allow all protocols (-1) from 10.0.0.0/16 so every resource in the VPC can connect',
          'Allow TCP port 5432 with the source set to the WebSG security group ID',
          'Attach an explicit Deny rule inside DBSG blocking SSH port 22'
        ],
        e: 'Referencing WebSG as the source on TCP port 5432 ensures only instances with WebSG can reach the database, even if EC2 IP addresses change. Security Groups also only support Allow rules—not explicit Deny rules.'
      },
      km: {
        q: 'អ្នកដាក់ដំណើរការ Employee Directory ឡើងវិញដោយមាន EC2 (ភ្ជាប់ WebSG) ក្នុង public subnet និង RDS (ភ្ជាប់ DBSG) ក្នុង private subnet។ តើច្បាប់ចូលមួយណាលើ DBSG អនុវត្តតាមសិទ្ធិតិចបំផុត (least privilege)?',
        o: [
          'អនុញ្ញាត TCP port 5432 ពី 0.0.0.0/0 ដើម្បីឱ្យ web server ភ្ជាប់ទៅ database បានជានិច្ច',
          'អនុញ្ញាតពិធីការទាំងអស់ (-1) ពី 10.0.0.0/16 ដើម្បីឱ្យគ្រប់ធនធានក្នុង VPC ភ្ជាប់បាន',
          'អនុញ្ញាត TCP port 5432 ដោយកំណត់ប្រភពជា security group ID របស់ WebSG',
          'ភ្ជាប់ច្បាប់ explicit Deny ក្នុង DBSG ដើម្បីបិទ SSH port 22'
        ],
        e: 'ការយោង WebSG ជាប្រភពលើ TCP port 5432 ធានាថាមានតែ instance ដែលភ្ជាប់ WebSG ប៉ុណ្ណោះទើបចូលដល់ database បាន ទោះ IP របស់ EC2 ផ្លាស់ប្តូរ។ Security Group ក៏គាំទ្រតែច្បាប់ Allow មិនមាន explicit Deny ទេ។'
      } }
  ]
};
