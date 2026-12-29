// Chapters 13-16: Services and overlays
add({ch:13,id:'mcast',n:'Multicast and IGMP',x:'3.3.d',v:'know',r:'337-348',c:[
['Send once, reach many','100 people watch one stream. Unicast sends it 100 times. Broadcast disturbs everyone. <b>Multicast</b> sends it once, and the network copies it only where someone asked.'],
['Group addresses','A group is an address from <b>224.0.0.0/4</b>. It is always a destination, never a source.',tbl([['Range','Use'],['224.0.0.0/24','Local segment only (OSPF, HSRP)'],['232.0.0.0/8','SSM'],['239.0.0.0/8','Private, inside your company']])],
['MAC address','Multicast MACs start with <b>01:00:5e</b>. Only 23 bits of the IP fit, so 32 different groups share one MAC.'],
['IGMP: I want this group','Hosts talk to their router with <b>IGMP</b>.',tbl([['Version','Adds'],['IGMPv2','Leave message, querier election'],['IGMPv3','The host can also choose the source. Needed for SSM']])],
['IGMP snooping','A switch would flood multicast to all ports. With <b>IGMP snooping</b> it listens to IGMP and sends the stream only to ports that asked. On by default on Catalyst switches.']],
w:'Cameras, IPTV, paging and disk imaging use multicast. If a whole VLAN becomes slow when a stream starts, check IGMP snooping and whether the VLAN has a querier.',
q:[['Which IGMP version does SSM need?',['IGMPv3','IGMPv2','IGMPv1'],'Only v3 lets the host name the source.'],
['What does IGMP snooping do?',['Sends a stream only to ports that asked','Encrypts multicast','Chooses the RP'],'It is a Layer 2 switch feature.'],
['Which range is meant for private use inside a company?',['239.0.0.0/8','224.0.0.0/24','232.0.0.0/8'],'It is called administratively scoped.']]});

add({ch:13,id:'pim',n:'PIM and RPF',x:'3.3.d',v:'know',r:'349-362',c:[
['PIM builds the tree','IGMP works between a host and its router. <b>PIM</b> works between routers and builds the path for the stream. It uses the normal routing table, whatever protocol filled it.'],
['Two kinds of tree',tbl([['Tree','Written as','Goes through'],['Source tree (SPT)','(S,G)','The shortest path from the source'],['Shared tree (RPT)','(*,G)','The RP']])],
['Dense or sparse','<b>Dense</b> mode floods everywhere, then cuts branches that do not want it. <b>Sparse</b> mode sends only where someone asked. Sparse is what you use.'],
['Sparse mode, step by step','<b>1.</b> The host sends IGMP. <b>2.</b> Its router sends a PIM join toward the RP: (*,G). <b>3.</b> The source router registers with the RP. <b>4.</b> The stream flows through the RP. <b>5.</b> The last router then switches to the shorter path, (S,G). This is <b>SPT switchover</b>.'],
['RPF check: no loops','A router accepts multicast only if it comes in on the interface it would use to <b>reach the source</b>. Otherwise it drops the packet.',fig(130,ln(200,65,70,65,H)+ln(200,65,330,65)+sw(70,65,'Source')+sw(200,65,'R1',H)+sw(330,65,'R2')+tx(135,45,'accept')+tx(265,45,'drop'),'R1 accepts the stream from the source side and drops it from R2')],
['Two variants','<b>Bidir PIM</b>: only the shared tree, traffic both ways. Good for many senders. <b>SSM</b>: only source trees, no RP. Good when the source is known.']],
w:'Multicast works in one building and not in another? Often the unicast route back to the source uses a different interface, and RPF drops the stream. <code>show ip rpf</code> shows the expected interface.',
q:[['What does the RPF check compare?',['The arriving interface with the path back to the source','The TTL with the hop count','The group with the RP'],'Wrong interface means drop.'],
['What does (*,G) mean?',['A shared tree through the RP','A source tree','A dense mode flood'],'The star means any source.'],
['Which variant uses no RP?',['SSM','Bidir PIM','PIM sparse mode with BSR'],'In SSM the receiver already knows the source.']],
k:['Turn on multicast on R1','R1','Turn on multicast routing|^ip multicast-routing','Open Gi0/0|interface gi0/0','Enable PIM sparse mode|ip pim sparse-mode','Show PIM neighbors|show ip pim neighbor','Show the multicast routing table|show ip mroute']});

add({ch:13,id:'rp',n:'Rendezvous point',x:'3.3.d',v:'know',r:'363-367',c:[
['The meeting place','In sparse mode, senders and receivers do not know each other. Both find the <b>RP</b>. So every router must know its address.'],
['Three ways to tell them',tbl([['Way','Notes'],['Static','You type it on every router. Simple'],['Auto-RP','Cisco. Uses 224.0.1.39 and 224.0.1.40'],['BSR','Standard. Part of PIMv2']])],
['Static RP','The same command on <b>all</b> routers, also on the RP itself.',cli('R1(config)# ip pim rp-address 10.0.0.1')],
['Who does what',tbl([['Job','Auto-RP','BSR'],['Offers to be RP','Candidate RP','Candidate RP'],['Tells everyone','Mapping agent','Bootstrap router']])]],
w:'Give the RP address to a loopback. It stays up when one physical link fails.',
q:[['Which RP discovery is an open standard?',['BSR','Auto-RP','HSRP'],'Auto-RP is from Cisco.'],
['Who sends out the RP mapping in Auto-RP?',['The mapping agent','The bootstrap router','The DR'],'The bootstrap router belongs to BSR.'],
['With a static RP, where do you type the RP address?',['On every multicast router','Only on the RP','Only on routers with receivers'],'All must agree on the same RP.']],
k:['Set a static RP','R1','RP is 10.0.0.1|^ip pim rp-address 10.0.0.1','Check which RP is used|show ip pim rp mapping']});

add({ch:13,id:'msdp',n:'MSDP',x:'3.3.d, new in v1.2',v:'know',r:'not in the book',c:[
['The limit of one RP','An RP knows only the sources in its own PIM domain. A receiver in company A cannot find a source in company B.'],
['RPs tell each other','<b>MSDP</b> connects RPs. When a source starts, its RP sends a <b>Source-Active</b> (SA) message to the other RPs: source, group and RP address. It uses <b>TCP 639</b>.',two('RP 1','RP 2','SA: source, group, RP','TCP 639')],
['What happens next','The other RP has a receiver for that group, so it joins straight toward the source. MSDP carries only the information. The stream itself does not go through MSDP.'],
['Anycast RP','Inside one company two routers can share the <b>same</b> RP address. Each source and receiver uses the closest one. MSDP keeps the two in sync. If one fails, routing leads to the other.',cli('R1(config)# ip msdp peer 10.0.0.2 connect-source loopback0\nR1(config)# ip msdp originator-id loopback0')],
['Not needed for SSM','In SSM the receiver already knows the source. No RP, so no MSDP.']],
w:'You will meet MSDP mostly as Anycast RP in a campus. Peer with the unique loopback of each router, not with the shared RP address.',
q:[['Who exchanges MSDP messages?',['RPs','Hosts','All Layer 2 switches'],'They tell each other about active sources.'],
['What is in an SA message?',['Source, group and RP address','List of receivers','MAC address table'],'Source-Active: this source is sending to this group.'],
['Why does SSM not need MSDP?',['The receiver already knows the source','SSM uses broadcast','SSM works on one switch only'],'There is nothing to discover.']],
k:['Peer with the other RP','R1','Peer 10.0.0.2, sourced from Loopback0|^ip msdp peer 10.0.0.2 connect-source loopback0','Check it in short form|show ip msdp summary']});

add({ch:14,id:'qos',n:'QoS: why and how',x:'1.4',v:'know',r:'374-384',c:[
['Four enemies',tbl([['Problem','Meaning'],['Bandwidth','Not enough room'],['Latency','It takes long to arrive'],['Jitter','The delay keeps changing'],['Loss','Packets are dropped']])],
['What voice needs','A common target for voice: one-way delay up to 150 ms, jitter up to 30 ms, loss up to 1%. A file copy does not care, voice does.'],
['Three models',tbl([['Model','Idea'],['Best effort','No QoS. All equal'],['IntServ','Each flow reserves bandwidth with RSVP. Does not scale'],['DiffServ','Mark packets in classes, each hop treats classes. This is what you use']])],
['MQC: three steps','<b>class-map</b>: which traffic. <b>policy-map</b>: what to do with it. <b>service-policy</b>: where.',cli('R1(config)# class-map match-any VOICE\nR1(config-cmap)# match dscp ef\nR1(config)# policy-map WAN\nR1(config-pmap)# class VOICE\nR1(config-pmap-c)# priority percent 10\nR1(config)# interface gi0/0\nR1(config-if)# service-policy output WAN')],
['Two details for the exam','<b>match-any</b> means one condition is enough. <b>match-all</b> means all of them, and it is the default. Traffic that fits no class goes to <b>class-default</b>.']],
w:'QoS does not create bandwidth. It only decides who suffers when the link is full. On a link that is never full, queuing changes almost nothing.',
q:[['Which model uses RSVP reservations?',['IntServ','DiffServ','Best effort'],'It keeps state for each flow, so it does not scale.'],
['What is the default of a class map?',['match-all','match-any','class-default'],'With match-all, every condition must be true.'],
['Which command puts a policy on an interface?',['service-policy','policy-map','class-map'],'Add the direction: input or output.']],
k:['Give voice priority on Gi0/0','R1','Class VOICE, one condition is enough|class-map match-any VOICE','Match DSCP EF|match dscp ef','Create policy WAN|policy-map WAN','Add class VOICE|class VOICE','Priority queue with 10 percent|priority percent 10','Open Gi0/0|interface gi0/0','Apply the policy to outgoing traffic|service-policy output WAN','See the counters on Gi0/0|show policy-map interface gi0/0']});

add({ch:14,id:'mark',n:'QoS: marking',x:'1.4',v:'know',r:'381-393',c:[
['Classify once, mark, then trust','Look deep into the packet once, near the source, and write a mark. All other devices only read the mark.'],
['Where the mark is',tbl([['Layer','Field','Size'],['2','CoS (PCP) in the 802.1Q tag','3 bits, 0-7'],['3','DSCP in the IP header','6 bits, 0-63']])+'<p>CoS exists only on tagged frames. DSCP survives from end to end.</p>'],
['Names you must know',tbl([['Name','DSCP','For'],['EF','46','Voice'],['AF41','34','Video calls'],['CS3','24','Call signaling'],['CS1','8','Scavenger, least important'],['DF','0','Everything else']])],
['Read an AF value','<b>AFxy</b>: x is the class, y is the drop chance. Higher y is dropped <b>earlier</b>. DSCP = 8x + 2y. So AF31 = 24 + 2 = <b>26</b>.'],
['Trust boundary','The place where you start to believe marks. Usually the access switch or the IP phone. A PC can mark its game as EF, so do not trust PCs.']],
w:'Internet providers usually ignore or erase your marks. QoS helps on your own links and on WAN services where the contract includes it.',
q:[['Which DSCP value is EF?',['46','34','26'],'EF is for voice.'],
['What is the DSCP of AF21?',['18','21','16'],'8 x 2 + 2 x 1 = 18.'],
['AF11 and AF13 are in the same full queue. Which is dropped first?',['AF13','AF11','Both at the same time'],'The second number is the drop probability.'],
['Why does CoS not reach the other end of the network?',['It lives in the 802.1Q tag, removed by routing','It is encrypted','It has only 6 bits'],'DSCP is in the IP header and survives.']]});

add({ch:14,id:'police',n:'QoS: police and shape',x:'1.4',v:'know',r:'394-405',c:[
['Too much traffic: cut or wait?',tbl([['','Policing','Shaping'],['Over the limit','Drops or re-marks','Keeps in a buffer, sends later'],['Adds delay','No','Yes'],['Direction','In and out','Out only'],['TCP','More retransmissions','Smoother']])],
['Where to use them','You buy 100 Mbps on a 1 Gbps port. The provider <b>polices</b>. So you <b>shape</b> to 100 Mbps on your side, and you decide what waits, not the provider.'],
['Token bucket','Imagine a bucket that fills with tokens at a steady rate. To send, a packet takes tokens. No tokens: it exceeds.',tbl([['Term','Meaning'],['CIR','Agreed average rate'],['Bc','Size of the bucket'],['Tc','How often it fills. Tc = Bc / CIR']])],
['Policer results','<b>conform</b>: within the limit. <b>exceed</b>: above it. <b>violate</b>: far above it, when there are two buckets or two rates (CIR and PIR).',cli('R1(config)# policy-map LIMIT\nR1(config-pmap)# class GUEST\nR1(config-pmap-c)# police cir 10000000 conform-action transmit exceed-action drop')],
['Shape',cli('R1(config)# policy-map SHAPE\nR1(config-pmap)# class class-default\nR1(config-pmap-c)# shape average 100000000')+'<p>Values are in bits per second.</p>']],
w:'"We pay for 100 but get 60." Typical cause: you send at 1 Gbps, the provider drops the excess, and TCP slows down. A shaper on your router fixes it.',
q:[['Which one buffers extra packets?',['Shaping','Policing','Marking'],'That is why it adds delay.'],
['In which direction can you shape?',['Outbound only','Inbound only','Both'],'You can only delay what you send.'],
['What is the CIR?',['Agreed average rate','Size of the bucket','Peak burst in bytes'],'Committed information rate.']],
k:['Shape outgoing traffic on Gi0/0 to 100 Mbps','R1','Create policy SHAPE|policy-map SHAPE','Use the default class|class class-default','Average rate 100000000 bits per second|shape average 100000000','Open Gi0/0|interface gi0/0','Apply it to outgoing traffic|service-policy output SHAPE','Check the counters|show policy-map interface gi0/0']});

add({ch:14,id:'queue',n:'QoS: queues',x:'1.4',v:'know',r:'406-415',c:[
['Queues work only when the link is full','Packets wait in software queues. The scheduler decides who goes next.'],
['Two queue types you need',tbl([['Queue','Command','Gives'],['CBWFQ','bandwidth','A minimum guarantee when the link is full'],['LLQ','priority','Goes first, low delay, for voice']])],
['Why priority has a limit','A queue that always goes first could starve the rest. So during congestion LLQ is <b>policed</b> to its value. Common advice: up to about 33% of the link.'],
['Do not wait for a full queue','A full queue drops everything (<b>tail drop</b>). Many TCP flows slow down together, then speed up together: <b>TCP global synchronization</b>. <b>WRED</b> drops a few packets early and at random. It helps TCP, so do not use it for voice.'],
['Read a configuration','In a full link voice gets up to 10%, first. DATA gets at least 40%. The rest shares fairly.',cli('policy-map WAN\n class VOICE\n  priority percent 10\n class DATA\n  bandwidth percent 40\n  random-detect dscp-based\n class class-default\n  fair-queue')]],
w:'In <code>show policy-map interface</code>, watch the drops in the voice class. Drops there mean more calls than you planned.',
q:[['Which command creates a low-latency queue?',['priority','bandwidth','fair-queue'],'bandwidth gives a guarantee, but not first place.'],
['What does WRED prevent?',['TCP global synchronization','Jitter in voice','Routing loops'],'It drops some packets before the queue is full.'],
['bandwidth percent 40, and the link is almost empty. How much can the class use?',['More than 40%','Exactly 40%','Less than 40%'],'It is a minimum guarantee, not a limit.']]});

add({ch:15,id:'ntp',n:'NTP and PTP',x:'3.3.a',v:'know',r:'420-428',c:[
['Why time matters','Logs from ten devices make sense only with the same clock. Certificates also fail when the clock is wrong.'],
['NTP and stratum','<b>Stratum</b> says how far you are from a precise clock. Stratum 1 is attached to one. Each step adds 1. Lower is better, 16 means not synchronized. <b>UDP 123</b>.',row(['Clock','S1','S2','You: 3'])],
['Configure and check',cli('R1(config)# ntp server 10.0.0.1 prefer\nR1(config)# ntp server 10.0.0.2\n\nR1# show ntp associations\n  address      ref clock   st  when  poll  reach\n*~10.0.0.1     .GPS.       1   12    64    377')+'<p><b>*</b> marks the server in use. Reach 377 means the last 8 replies all arrived.</p>'],
['Roles','<b>Client</b> asks. <b>Server</b> answers. <b>Peers</b> help each other. <code>ntp master 5</code> makes a router use its own clock as a source, for example when there is no internet.'],
['PTP: much more precise','NTP is precise to milliseconds. <b>PTP</b> (IEEE 1588) reaches below a microsecond, because the <b>hardware</b> writes the time stamps. Used in trading, TV production and industry.',tbl([['PTP role','Meaning'],['Grandmaster','Main source of time'],['Boundary clock','Client on one side, source on the other'],['Transparent clock','Passes PTP on and adds the delay it caused']])]],
w:'Put NTP and <code>service timestamps log datetime msec</code> on every device from day one. Without them, finding out what failed first is guessing.',
q:[['Which stratum is best?',['1','2','16'],'16 means not synchronized.'],
['Why is PTP more precise than NTP?',['It uses hardware time stamps','It uses TCP','It asks more servers'],'That removes the changing delay of software.'],
['Which PTP device takes time on one port and gives it on others?',['Boundary clock','Transparent clock','Grandmaster'],'A transparent clock only corrects the delay.']],
k:['Sync R1 with 10.0.0.1','R1','Use 10.0.0.1 as the preferred NTP server|^ntp server 10.0.0.1 prefer','See your NTP servers|show ntp associations','Is the clock synchronized?|show ntp status']});

add({ch:15,id:'fhrp',n:'HSRP and VRRP',x:'3.3.c',v:'do',r:'429-440',c:[
['One gateway is a risk','A PC has one default gateway. If that router fails, the PC is cut off. With <b>HSRP</b> or <b>VRRP</b>, two routers share one <b>virtual IP</b> and virtual MAC. The PC uses the virtual IP.',fig(180,ln(200,140,90,60,H)+ln(200,140,310,60)+sw(90,45,'R1 active',H)+sw(310,45,'R2 standby')+sw(200,150,'PC')+tx(200,25,'VIP 10.1.10.1'),'Two routers share a virtual IP')],
['Compare them',tbl([['','HSRP','VRRP'],['From','Cisco','Standard'],['Roles','Active, standby','Master, backup'],['Default priority','100','100'],['Preempt','Off','On'],['Multicast','v1 224.0.0.2, v2 224.0.0.102','224.0.0.18'],['Timers','3 s hello, 10 s hold','1 s advertisement']])],
['Who wins','Highest <b>priority</b>, then highest interface IP. Without <b>preempt</b>, a better router that returns stays standby.',cli('R1(config)# interface vlan 10\nR1(config-if)# ip address 10.1.10.2 255.255.255.0\nR1(config-if)# standby version 2\nR1(config-if)# standby 10 ip 10.1.10.1\nR1(config-if)# standby 10 priority 110\nR1(config-if)# standby 10 preempt')],
['Track the uplink','R1 is active, but its internet link is dead. <b>Tracking</b> lowers its priority, and R2 takes over, if R2 has preempt.',cli('R1(config)# track 1 interface gi0/0 line-protocol\nR1(config-if)# standby 10 track 1 decrement 20')+'<p>110 - 20 = 90, below the 100 of R2.</p>'],
['Check it',cli('R1# show standby brief\nInterface  Grp  Pri P State   Active  Standby    Virtual IP\nVl10       10   110 P Active  local   10.1.10.3  10.1.10.1')+'<p>For VRRP: <code>vrrp 10 ip 10.1.10.1</code> and <code>show vrrp brief</code>.</p>']],
w:'Make the HSRP active router and the STP root for a VLAN the <b>same</b> switch. Otherwise traffic crosses the link between them for no reason. Both routers show Active? They do not hear each other: check the trunk and VLAN between them.',
q:[['R1 (priority 110) returns after a failure but stays standby. What is missing on R1?',['standby preempt','a higher priority','VRRP'],'Preempt is off by default in HSRP.'],
['Which IP does the PC use as its gateway?',['The virtual IP','The IP of R1','The IP of the standby router'],'So nothing changes on the PC when a router fails.'],
['Which statement about VRRP is true?',['Preempt is on by default','It is Cisco only','Its roles are active and standby'],'It is a standard, with master and backup.'],
['Priority 110, tracking decrement 5, the neighbor has 100. The uplink fails. What happens?',['R1 stays active with 105','R2 takes over','Both become standby'],'The decrement must bring R1 below 100.']],
k:['Make R1 the active HSRP router for VLAN 10','R1','Open the VLAN 10 interface|interface vlan 10','Use HSRP version 2|standby version 2','Group 10, virtual IP 10.1.10.1|standby 10 ip 10.1.10.1','Priority 110|standby 10 priority 110','Take the role back after a return|standby 10 preempt','Check in short form|show standby brief']});

add({ch:15,id:'nat',n:'NAT and PAT',x:'3.3.b',v:'do',r:'446-463',c:[
['Private inside, public outside','10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 do not work on the internet. The router replaces them with a public address: <b>NAT</b>.'],
['Four names','<b>Inside or outside</b>: whose host is it. <b>Local or global</b>: seen from inside or from outside.',tbl([['Name','Example'],['Inside local','My PC, 10.1.1.10'],['Inside global','My PC on the internet, 203.0.113.5'],['Outside global','The web server, 198.51.100.7'],['Outside local','The web server as my network sees it, usually the same']])],
['Three kinds',tbl([['Kind','For'],['Static','One to one. A server reachable from outside'],['Pool (dynamic)','One to one, taken from a pool while in use'],['PAT (overload)','Many share one IP, separated by port numbers']])],
['PAT for the office',cli('R1(config)# ip access-list standard LAN\nR1(config-std-nacl)# permit 10.1.1.0 0.0.0.255\nR1(config)# interface gi0/0\nR1(config-if)# ip nat outside\nR1(config)# interface gi0/1\nR1(config-if)# ip nat inside\nR1(config)# ip nat inside source list LAN interface gi0/0 overload')],
['Static NAT for a server',cli('R1(config)# ip nat inside source static 10.1.1.20 203.0.113.20\n\nR1# show ip nat translations\nPro  Inside global      Inside local    Outside local       Outside global\n---  203.0.113.20       10.1.1.20       ---                 ---\ntcp  203.0.113.20:443   10.1.1.20:443   198.51.100.7:51000  198.51.100.7:51000')],
['When it does not work','Check three things: are <code>ip nat inside</code> and <code>outside</code> on the correct interfaces, does the ACL match the PC, does the router have a route out.']],
w:'NAT often breaks a site-to-site VPN: traffic for the other office gets translated and no longer fits the tunnel. Deny it in the NAT ACL first.',
q:[['200 users share one public IP. What is used?',['PAT (overload)','Static NAT','A pool of 10 addresses without overload'],'Port numbers separate the sessions.'],
['My PC is 10.1.1.10 and appears on the internet as 203.0.113.5. What is 203.0.113.5?',['Inside global','Inside local','Outside global'],'Inside host, seen from outside.'],
['A new VLAN has no internet, the old one works. What do you check first?',['Whether the NAT ACL includes the new network','Whether the public IP is correct','Whether overload is set'],'The old VLAN works, so the rest is fine.']],
k:['PAT for 10.1.1.0/24 out of Gi0/0','R1','Create standard ACL LAN|ip access-list standard LAN','Match 10.1.1.0/24|permit 10.1.1.0 0.0.0.255','Open Gi0/0|interface gi0/0','This side is the internet|ip nat outside','Open Gi0/1|interface gi0/1','This side is the LAN|ip nat inside','Translate ACL LAN to the IP of Gi0/0, many to one|^ip nat inside source list LAN interface gi0/0 overload','Show active translations|show ip nat translations']});

add({ch:16,id:'gre',n:'GRE tunnels',x:'2.2.b',v:'do',r:'469-475',c:[
['A virtual cable','Two offices are connected through the internet. <b>GRE</b> puts your packet inside a new packet. For OSPF it looks like a direct cable.',two('R1','R2','Tunnel 172.16.0.0/30','over the internet')],
['Underlay and overlay','<b>Underlay</b>: the real network with public IPs. <b>Overlay</b>: the tunnel network on top. GRE is IP protocol <b>47</b> and adds 24 bytes: 20 for the new IP header and 4 for GRE.'],
['Configure it','Source and destination are <b>underlay</b> addresses. The tunnel IP is the <b>overlay</b>.',cli('R1(config)# interface tunnel 1\nR1(config-if)# ip address 172.16.0.1 255.255.255.252\nR1(config-if)# tunnel source gi0/0\nR1(config-if)# tunnel destination 198.51.100.2\nR1(config-if)# ip mtu 1400\nR1(config-if)# ip tcp adjust-mss 1360')],
['GRE does not encrypt','It carries multicast and routing protocols, but anyone on the way can read it. For privacy add IPsec.'],
['Recursive routing','The router learns the way to the tunnel <b>destination</b> through the tunnel itself. The tunnel goes up and down again and again. Never announce the underlay addresses inside the tunnel.']],
w:'Ping works through the tunnel, but web pages hang? That is MTU. Set <code>ip mtu 1400</code> and <code>ip tcp adjust-mss 1360</code>.',
q:[['Tunnel destination on R1 must be:',['The public IP of R2','The tunnel IP of R2','The LAN gateway behind R2'],'It must be reachable in the underlay.'],
['The tunnel goes up and down with a recursive routing message. Why?',['The destination is learned through the tunnel','The MTU is too big','GRE is not encrypted'],'Use a static route to the destination, or filter it.'],
['How many bytes does basic GRE over IPv4 add?',['24','8','50'],'20 for IP and 4 for GRE.']],
k:['Build a GRE tunnel to 198.51.100.2','R1','Create Tunnel 1|interface tunnel 1','Overlay IP 172.16.0.1/30|ip address 172.16.0.1 255.255.255.252','Underlay source Gi0/0|tunnel source gi0/0','Underlay destination|tunnel destination 198.51.100.2','Make room for the extra header: IP MTU 1400|ip mtu 1400','Check Tunnel 1|show interfaces tunnel 1']});

add({ch:16,id:'ipsec',n:'IPsec',x:'2.2.b',v:'do',r:'475-494',c:[
['What IPsec gives','Confidentiality (nobody reads it), integrity (nobody changes it), authentication (it is really you), and protection against replay.'],
['AH or ESP',tbl([['','AH','ESP'],['Protocol','51','50'],['Encrypts','No','Yes'],['Works with NAT','No','Yes, over UDP 4500'],['In use','Almost never','Almost always']])],
['Transport or tunnel mode','<b>Tunnel</b> mode protects the whole packet and adds a new IP header. <b>Transport</b> mode keeps the original header. GRE already adds a header, so GRE over IPsec often uses transport mode.'],
['IKE makes the keys',tbl([['','IKEv1','IKEv2'],['Phase 1 / IKE SA','Main mode 6 messages, aggressive 3','IKE_SA_INIT'],['Phase 2 / child SA','Quick mode, 3 messages','IKE_AUTH'],['Minimum in total','6 to 9','4']])+'<p>IKE uses UDP 500. With NAT on the way, UDP 4500.</p>'],
['Two designs','<b>GRE over IPsec</b>: carries everything, bigger header. <b>VTI</b>: a tunnel interface with only IPsec, less overhead, also carries routing protocols.',cli('R1(config)# crypto isakmp policy 10\nR1(config-isakmp)# encryption aes 256\nR1(config-isakmp)# hash sha256\nR1(config-isakmp)# authentication pre-share\nR1(config-isakmp)# group 14\nR1(config)# crypto isakmp key S3cret address 198.51.100.2\nR1(config)# crypto ipsec transform-set TS esp-aes 256 esp-sha256-hmac\nR1(config)# crypto ipsec profile PROT\nR1(ipsec-profile)# set transform-set TS\nR1(config)# interface tunnel 1\nR1(config-if)# ip address 172.16.0.1 255.255.255.252\nR1(config-if)# tunnel source gi0/0\nR1(config-if)# tunnel destination 198.51.100.2\nR1(config-if)# tunnel mode ipsec ipv4\nR1(config-if)# tunnel protection ipsec profile PROT')],
['Check it in two steps','First phase 1, then phase 2.',cli('R1# show crypto isakmp sa\ndst            src           state    status\n198.51.100.2   203.0.113.5   QM_IDLE  ACTIVE\n\nR1# show crypto ipsec sa\n  #pkts encaps: 1520   #pkts decaps: 1498')+'<p><b>QM_IDLE</b> is good. Encaps grows but decaps is 0: you send, nothing returns.</p>']],
w:'VPN down? Phase 1 fails: compare the policy, key and peer IP, and check UDP 500 and 4500. Phase 2 fails: compare the transform set and the networks.',
q:[['Which protocol encrypts data?',['ESP','AH','IKE policy'],'AH only authenticates.'],
['show crypto isakmp sa shows QM_IDLE. What does it mean?',['Phase 1 is up','Phase 1 failed','The key is wrong'],'QM_IDLE is the normal state.'],
['Encaps grows, decaps stays 0. Where is the problem?',['Traffic does not return from the other side','Your side does not encrypt','Phase 1 is down'],'Look at routing, NAT and ACL on the other end.'],
['Which ports must a firewall allow for IKE and NAT-T?',['UDP 500 and 4500','TCP 500 and 443','TCP 179 and UDP 4500'],'Without NAT, also IP protocol 50 (ESP).']],
k:['Protect Tunnel 1 with IPsec (the IKE policy is already there)','R1','Transform set TS: esp-aes 256 esp-sha256-hmac|crypto ipsec transform-set TS esp-aes 256 esp-sha256-hmac','Create IPsec profile PROT|crypto ipsec profile PROT','Use transform set TS|set transform-set TS','Open Tunnel 1|interface tunnel 1','Change it from GRE to IPsec for IPv4|tunnel mode ipsec ipv4','Protect it with profile PROT|tunnel protection ipsec profile PROT','Check phase 1|show crypto isakmp sa','Check phase 2|show crypto ipsec sa']});

add({ch:16,id:'lisp',n:'LISP',x:'2.3.a',v:'know',r:'495-503',c:[
['One address, two jobs','An IP says <b>who</b> you are and <b>where</b> you are. Move, and the IP must change. <b>LISP</b> splits this in two.',tbl([['Name','Says'],['EID','Who: the address of the host'],['RLOC','Where: the address of the router the host is behind']])],
['Like DNS for locations','A router does not hold all routes. It asks: where is this EID? The answer is an RLOC. It keeps the answer in a <b>map cache</b>. This is a <b>pull</b> model: ask only when needed.'],
['Who does what',tbl([['Role','Job'],['ITR','Entry: asks, then encapsulates'],['ETR','Exit: removes the header, registers its EIDs'],['Map server (MS)','Stores who is where'],['Map resolver (MR)','Receives the questions'],['PITR, PETR','Talk to networks without LISP']])+'<p>A router that is both ITR and ETR is an <b>xTR</b>.</p>'],
['One packet, step by step','<b>1.</b> The ETR registers its EIDs with the MS. <b>2.</b> A host sends a packet. The ITR does not know the EID. <b>3.</b> It asks the MR. <b>4.</b> The answer is an RLOC. <b>5.</b> The ITR wraps the packet and sends it to the RLOC.'],
['Ports','UDP <b>4341</b> for data, UDP <b>4342</b> for control. LISP data is IP in IP: it carries Layer 3 only.']],
w:'You will rarely configure LISP by hand. It is the control plane of SD-Access, so you will meet it when Catalyst Center builds the fabric.',
q:[['What does an RLOC describe?',['Where the host is','Who the host is','Which VLAN the host uses'],'EID is who, RLOC is where.'],
['Which device registers EIDs with the map server?',['ETR','ITR','Map resolver'],'The ITR asks, the ETR registers.'],
['Why does LISP keep routing tables small?',['Routers ask only when they need it','It drops unknown networks','It uses static routes'],'It pulls information on demand.']]});

add({ch:16,id:'vxlan',n:'VXLAN',x:'2.3.b',v:'know',r:'504-506',c:[
['VLANs have limits','Only about 4000 VLANs, STP blocks links, and Layer 2 across Layer 3 is difficult. <b>VXLAN</b> carries whole Ethernet frames inside UDP over a routed network.'],
['Numbers',tbl([['','VLAN','VXLAN'],['ID size','12 bits','24 bits (VNI)'],['Networks','About 4000','About 16 million'],['Port','-','UDP 4789'],['Extra bytes','4','50']])],
['VTEP','A <b>VTEP</b> is the device that puts frames into VXLAN and takes them out. It has two sides: the local LAN, and an IP address in the underlay.',row(['Host','VTEP','IP net','VTEP','Host'])],
['Data plane only','VXLAN says how to pack a frame. It does not say how to find where a MAC is. That is the job of the control plane.',tbl([['Used in','Control plane'],['Data center','BGP EVPN'],['SD-Access','LISP'],['Simple setup','Multicast flood and learn']])],
['LISP or VXLAN header?','LISP carries Layer 3 only. VXLAN carries Layer 2 and so also Layer 3. That is why SD-Access uses LISP for control and VXLAN for data.']],
w:'The 50 extra bytes need a larger MTU in the underlay, usually 9000 or more. If it stays at 1500, large packets fail and small pings work.',
q:[['How large is a VNI?',['24 bits','12 bits','32 bits'],'About 16 million networks.'],
['Which port does VXLAN use?',['UDP 4789','TCP 4789','UDP 4341'],'4341 is LISP data.'],
['What is a VTEP?',['The device that adds and removes VXLAN','The controller of the fabric','A type of VLAN'],'VXLAN tunnel endpoint.'],
['Why does SD-Access use VXLAN and not LISP for data?',['VXLAN can carry Layer 2 frames','VXLAN is encrypted','LISP needs TCP'],'The LISP data header carries only Layer 3.']]});
