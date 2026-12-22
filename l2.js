// Chapters 6-12: Routing
add({ch:6,id:'path',n:'How a router chooses',x:'3.2',v:'base',r:'126-137',c:[
['Rule 1: longest match wins','A packet goes to 10.1.1.5. The router knows 10.0.0.0/8 and 10.1.1.0/24. It uses /24, the more exact route. This comes before everything else.'],
['Rule 2: administrative distance','Two protocols offer the <b>same</b> prefix with the same length. The router trusts the lower AD.',tbl([['Source','AD'],['Connected','0'],['Static','1'],['eBGP','20'],['EIGRP','90'],['OSPF','110'],['RIP','120'],['External EIGRP','170'],['iBGP','200']])],
['Rule 3: metric','Several routes from the <b>same</b> protocol: the lowest metric wins. Equal metric: all are used. This is <b>ECMP</b>, equal-cost multipath.'],
['Read a route','AD is 110, metric is 20, next hop is 10.0.0.2.',cli('R1# show ip route\nO   10.1.1.0/24 [110/20] via 10.0.0.2, 00:05:12, Gi0/0')],
['Four families of protocols',tbl([['Type','Idea','Example'],['Distance vector','Knows direction and distance','RIP'],['Enhanced distance vector','Also keeps a safe spare','EIGRP'],['Link state','Everyone has the same map','OSPF'],['Path vector','A list of networks on the way','BGP']])]],
w:'"Why does traffic go that way?" Start with <code>show ip route 10.1.1.5</code>. It shows the exact route used, its source and its next hop.',
q:[['Routes: OSPF 10.1.1.0/24 and static 10.0.0.0/8. Which is used for 10.1.1.5?',['OSPF /24','Static /8, because AD is 1','Both, shared equally'],'The longest match comes first. AD compares only the same prefix.'],
['OSPF and EIGRP both offer 10.2.0.0/16. Which is installed?',['EIGRP, AD 90','OSPF, AD 110','The one with the lower metric'],'Metrics of different protocols cannot be compared.'],
['In [110/20], what is 20?',['The metric','The administrative distance','The prefix length'],'The first number is AD, the second is the metric.']],
k:['Look at routing decisions','R1','Show the whole routing table|show ip route','Which route is used for 10.1.1.5?|show ip route 10.1.1.5','Show only OSPF routes|show ip route ospf']});

add({ch:6,id:'static',n:'Static routes',x:'Basics',v:'base',r:'137-146',c:[
['You write the route yourself','To reach 10.2.0.0/24, send to 10.0.0.2.',cli('R1(config)# ip route 10.2.0.0 255.255.255.0 10.0.0.2')],
['Three ways to write it',tbl([['Type','You give'],['Directly attached','Exit interface. Fine on serial links, poor on Ethernet'],['Recursive','Next hop. The router looks up how to reach it'],['Fully specified','Interface and next hop. Best on Ethernet']])],
['Floating static: a spare','Give a static route a higher AD than your main protocol. It appears only when the main route disappears.',cli('R1(config)# ip route 0.0.0.0 0.0.0.0 192.0.2.1 200')],
['Null0: a trash can','A route to <b>Null0</b> drops packets. It prevents loops when you announce a summary but do not have all its smaller networks.',cli('R1(config)# ip route 10.10.0.0 255.255.0.0 null0')],
['IPv6',cli('R1(config)# ipv6 unicast-routing\nR1(config)# ipv6 route 2001:db8:2::/64 2001:db8:12::2')]],
w:'A static route does not notice a failure further away: the interface is still up. Combine it with IP SLA tracking, which you will learn in chapter 24.',
q:[['You want a static backup for OSPF. Which AD works?',['120','1','90'],'It must be higher than 110, so OSPF wins while it is alive.'],
['Why add a route to Null0 for a summary?',['To prevent a routing loop','To make the route faster','To log each packet'],'Unknown parts of the summary are dropped instead of following a default route back.'],
['Best static route type on Ethernet?',['Fully specified','Directly attached','Null0'],'With only an interface, the router would ARP for every destination.']],
k:['Add a static route and a floating default','R1','Reach 10.2.0.0/24 through 10.0.0.2|^ip route 10.2.0.0 255.255.255.0 10.0.0.2','Default route through 192.0.2.1 with AD 200|^ip route 0.0.0.0 0.0.0.0 192.0.2.1 200','Show static routes|show ip route static']});

add({ch:6,id:'pbr',n:'Policy-based routing',x:'3.2.d',v:'know',r:'146-149',c:[
['Route by who sends, not only where to','Normal routing looks at the destination. <b>PBR</b> can look at source, protocol or port. Example: guests use the cheap internet line, everyone else the main one.'],
['Three parts','<b>ACL</b> says which traffic. <b>Route map</b> says what to do with it. <b>ip policy</b> puts it on the interface where traffic <b>enters</b>.',cli('R1(config)# ip access-list extended GUESTS\nR1(config-ext-nacl)# permit ip 10.9.0.0 0.0.255.255 any\nR1(config)# route-map PBR permit 10\nR1(config-route-map)# match ip address GUESTS\nR1(config-route-map)# set ip next-hop 192.0.2.9\nR1(config)# interface gi0/1\nR1(config-if)# ip policy route-map PBR')],
['What if nothing matches?','The packet is routed normally. The same happens if the next hop is not reachable. PBR does not drop traffic just because it does not match.'],
['next-hop or default next-hop','<code>set ip next-hop</code>: PBR first. <code>set ip default next-hop</code>: the routing table first, and PBR only if there is no specific route. Traffic made by the router itself needs <code>ip local policy</code>.']],
w:'PBR surprises people: the routing table looks right, but the packet goes elsewhere. If a path makes no sense, run <code>show ip policy</code>.',
q:[['Where do you apply ip policy route-map?',['On the interface where traffic enters','On the interface where traffic leaves','Under router ospf'],'The decision is made when the packet arrives.'],
['A packet matches no route-map entry in PBR. What happens?',['It is routed normally','It is dropped','It goes to Null0'],'This differs from route maps used to filter routes, where no match means deny.'],
['Which command affects packets created by the router itself?',['ip local policy route-map','ip policy route-map','set ip default next-hop'],'Such packets do not enter through any interface.']],
k:['Send guests from 10.9.0.0/16 to 192.0.2.9','R1','Create extended ACL GUESTS|ip access-list extended GUESTS','Match 10.9.0.0/16 to anywhere|permit ip 10.9.0.0 0.0.255.255 any','Create route map PBR, permit 10|route-map PBR permit 10','Match the ACL|match ip address GUESTS','Set the next hop|set ip next-hop 192.0.2.9','Open Gi0/1, where guests enter|interface gi0/1','Apply the policy|ip policy route-map PBR','See where policies are applied|show ip policy']});

add({ch:6,id:'vrf',n:'VRF',x:'2.2.a',v:'do',r:'149-152',c:[
['Several routers in one','A VLAN splits a switch. A <b>VRF</b> splits a router: each VRF has its own routing table and interfaces. Two customers can use the same 10.0.0.0/24 without a conflict.'],
['Global table and VRF tables','An interface with no VRF is in the <b>global</b> table. Traffic does not cross between VRFs unless you build it. Without MPLS this is called <b>VRF-Lite</b>.'],
['Configure it',cli('R1(config)# vrf definition GUEST\nR1(config-vrf)# address-family ipv4\nR1(config)# interface gi0/1\nR1(config-if)# vrf forwarding GUEST\nR1(config-if)# ip address 10.0.0.1 255.255.255.0')],
['The trap','<code>vrf forwarding</code> <b>removes the IP address</b> from the interface. Set the VRF first, then the address.'],
['Every command needs the VRF','Without the VRF name you look in the global table and think it is broken.',cli('R1# show ip route vrf GUEST\nR1# ping vrf GUEST 10.0.0.5')]],
w:'Management ports often sit in their own VRF, for example <code>Mgmt-vrf</code>. A ping to a management address "fails" until you add the VRF name.',
q:[['You add vrf forwarding to an interface that has an IP. What happens?',['The IP address is removed','The IP moves to the VRF','Nothing until a reload'],'The router prints a message. Enter the address again.'],
['Two customers use 10.0.0.0/24 on one router. What makes that possible?',['A VRF for each customer','A trunk for each customer','A higher AD'],'Each VRF has its own table.'],
['ping 10.0.0.5 fails, but the host is in VRF GUEST. What do you try?',['ping vrf GUEST 10.0.0.5','ping 10.0.0.5 repeat 100','clear arp-cache'],'A plain ping uses the global table.']],
k:['Put Gi0/1 in VRF GUEST','R1','Create the VRF|vrf definition GUEST','Enable IPv4 in it|address-family ipv4','Open Gi0/1|interface gi0/1','Put it in the VRF|vrf forwarding GUEST','Now set 10.0.0.1/24|ip address 10.0.0.1 255.255.255.0','Show its routing table|show ip route vrf GUEST']});

add({ch:7,id:'eigrp',n:'EIGRP ideas',x:'3.2.a',v:'know',r:'156-166',c:[
['The exam wants the idea','For ENCOR you <b>compare</b> EIGRP with OSPF. You do not need deep EIGRP configuration. It uses the <b>DUAL</b> algorithm and keeps a loop-free spare ready.'],
['Successor and feasible successor',tbl([['Term','Meaning'],['Successor','Best next hop'],['Feasible distance (FD)','My lowest metric to the network'],['Reported distance (RD)','The metric my neighbor has'],['Feasible successor','Spare next hop, safe to use at once']])],
['The feasibility condition','A neighbor is a safe spare if its <b>RD is lower than my FD</b>. Then it is closer to the target than I am, so it cannot be sending through me.',tbl([['Neighbor','RD','Spare if my FD is 3000?'],['R2','2500','Yes'],['R3','3500','No']])],
['No spare? Ask','Without a feasible successor the route goes <b>active</b> and the router sends <b>queries</b>. Summaries limit how far queries travel. A missing reply leads to <b>stuck in active</b>.'],
['Metric and load','By default the metric uses the <b>slowest bandwidth</b> on the path and the <b>total delay</b> (K1 and K3). <code>variance</code> allows <b>unequal</b> load balancing, but only over feasible successors.'],
['Numbers','Protocol 88. Multicast 224.0.0.10. Hello 5 s and hold 15 s (60 and 180 on slow multipoint links). Neighbors need the same AS number and K values.']],
w:'EIGRP lives mostly in all-Cisco networks. In a mixed network you will usually meet OSPF inside and BGP at the edge.',
q:[['My FD is 3000. A neighbor reports RD 2500. What is it?',['A feasible successor','The successor for sure','Not usable, there could be a loop'],'RD is lower than FD, so the path is loop-free.'],
['Which values are in the EIGRP metric by default?',['Bandwidth and delay','Load and reliability','Hop count and MTU'],'K1 and K3 are 1, the rest are 0.'],
['What can EIGRP do that OSPF cannot?',['Unequal-cost load balancing','Equal-cost load balancing','Send hello packets'],'With the variance command.']]});

add({ch:7,id:'cmp',n:'EIGRP or OSPF?',x:'3.2.a',v:'know',r:'128-131, 156-166, 172-175',c:[
['Side by side',tbl([['','EIGRP','OSPF'],['Type','Enhanced distance vector','Link state'],['Algorithm','DUAL','Dijkstra SPF'],['Metric','Bandwidth and delay','Cost'],['AD','90 (170 external)','110'],['Load balancing','Equal and unequal','Equal only'],['Structure','Flat, summarize anywhere','Areas, summarize at ABR and ASBR']])],
['What a router knows','OSPF: every router in an area has the <b>same map</b> and calculates its own path. EIGRP: a router knows only what its neighbors tell it.'],
['After a failure','EIGRP with a feasible successor switches almost at once. OSPF floods the change and runs SPF again. That is also fast, but every router in the area does the work.'],
['Both do this','Hello packets, neighbors, updates only when something changes, multicast, authentication, VLSM and IPv6.']],
w:'When you choose for a new network, OSPF is the usual pick, because any vendor can join.',
q:[['Which protocol gives each router a full map of its area?',['OSPF','EIGRP','RIP'],'Link state means everyone shares the same database.'],
['Where can OSPF summarize?',['On ABRs and ASBRs','On any interface','Only on the DR'],'EIGRP can do it on any interface.'],
['Which AD belongs to external EIGRP?',['170','110','90'],'Internal is 90. External is trusted less than OSPF.']]});

add({ch:8,id:'ospf',n:'OSPF: neighbors',x:'3.2.b',v:'do',r:'172-181',c:[
['A shared map','Each router describes its links in an <b>LSA</b>. All routers in the area store the same LSAs in the <b>LSDB</b>. Then each one calculates the shortest paths with SPF.'],
['Areas','Big networks are split into areas. All areas connect to <b>area 0</b>, the backbone. A router in two or more areas, one of them area 0, is an <b>ABR</b>.',row(['Area 1','ABR','Area 0','ABR','Area 2'])],
['From hello to Full',tbl([['State','What happens'],['Init','I hear you'],['2-Way','We hear each other. DR election'],['ExStart','Who leads the exchange?'],['Exchange','We compare the contents'],['Loading','I ask for what I am missing'],['Full','Same map. Done']])],
['What must match','Area, area type, hello and dead timers, subnet and mask, authentication, MTU. Router IDs must be <b>different</b>. The process ID does not need to match.'],
['Stuck? The state tells you why',tbl([['Stuck in','Think of'],['Nothing at all','Area, timers, ACL, passive interface'],['Init','One-way communication'],['2-Way','Normal between two DROTHERs'],['ExStart / Exchange','MTU mismatch']])],
['Router ID and numbers','RID: set by hand, otherwise the highest loopback IP, otherwise the highest active IP. Protocol 89. All routers: 224.0.0.5. DR and BDR: 224.0.0.6. Hello 10 s and dead 40 s on Ethernet.']],
w:'OSPF down after someone enabled jumbo frames on one side? It hangs in ExStart. Compare the MTU on both ends.',
q:[['Neighbors are stuck in ExStart. Most likely cause?',['MTU mismatch','Different process IDs','Same area number'],'The process ID is local only.'],
['Which value does NOT need to match?',['Process ID','Area','Hello timer'],'Router A can use process 1 and router B process 100.'],
['Two DROTHER routers stay in 2-Way. Is that a problem?',['No, it is normal','Yes, MTU is wrong','Yes, the area is wrong'],'DROTHERs become Full only with the DR and BDR.'],
['How is the router ID chosen if you do not set it?',['Highest loopback IP','Lowest interface IP','Highest MAC address'],'If there is no loopback, the highest active interface IP.']]});

add({ch:8,id:'ospfcfg',n:'OSPF: configuration',x:'3.2.b',v:'do',r:'178-188',c:[
['Way 1: network statement','The network statement does not announce a network by itself. It <b>picks interfaces</b>. The second number is a <b>wildcard</b> mask: 0 means must match.',cli('R1(config)# router ospf 1\nR1(config-router)# router-id 1.1.1.1\nR1(config-router)# network 10.0.12.0 0.0.0.255 area 0')],
['Way 2: on the interface','Clearer, and it wins over the network statement.',cli('R1(config)# interface gi0/0\nR1(config-if)# ip ospf 1 area 0')],
['Passive interface','On a port with users you want to announce the network but have no neighbors. <b>Passive</b> does exactly that: no hellos, network still announced.',cli('R1(config-router)# passive-interface default\nR1(config-router)# no passive-interface gi0/0')],
['Send a default route','Works only if R1 has a default route itself. With <code>always</code> it is sent anyway.',cli('R1(config-router)# default-information originate')],
['Check it',cli('R1# show ip ospf neighbor\nNeighbor ID  Pri  State    Dead Time  Address    Interface\n2.2.2.2      1    FULL/DR  00:00:34   10.0.12.2  Gi0/0\n\nR1# show ip ospf interface brief\nInterface  PID  Area  IP Address/Mask  Cost  State  Nbrs F/C\nGi0/0      1    0     10.0.12.1/24     1     BDR    1/1')+'<p>F/C is Full / Count.</p>']],
w:'After changing the router ID you must restart the process with <code>clear ip ospf process</code>. That drops all neighbors, so do it in a maintenance window.',
q:[['What does network 10.0.12.0 0.0.0.255 area 0 really do?',['Enables OSPF on matching interfaces','Creates the network 10.0.12.0/24','Blocks other networks'],'OSPF then announces the networks of those interfaces.'],
['A user-facing network must be announced, but with no neighbors there. Use:',['passive-interface','shutdown','an ACL that blocks TCP'],'Passive stops hellos and keeps the network in OSPF.'],
['default-information originate is set, but no default is sent. Why?',['R1 has no default route itself','The process ID is wrong','R1 is a DR'],'Add always, or a real default route.']],
k:['Start OSPF on R1: neighbors only on Gi0/0','R1','Start OSPF process 1|router ospf 1','Router ID 1.1.1.1|router-id 1.1.1.1','Pick interfaces in 10.0.12.0/24, area 0|network 10.0.12.0 0.0.0.255 area 0','No hellos anywhere by default|passive-interface default','But hellos on Gi0/0|no passive-interface gi0/0','Check the neighbors|show ip ospf neighbor','Check interfaces in short form|show ip ospf interface brief']});

add({ch:8,id:'ospfnet',n:'OSPF: cost, DR, types',x:'3.2.b',v:'do',r:'188-196',c:[
['Cost','Cost = reference bandwidth / interface bandwidth. Reference is 100 Mbps by default, so 100 Mbps, 1 Gbps and 10 Gbps all cost 1. Raise the reference on <b>all</b> routers.',cli('R1(config-router)# auto-cost reference-bandwidth 100000\nR1(config-if)# ip ospf cost 50')],
['Why a DR?','With 10 routers on one segment, 45 pairs would exchange everything. Instead all become Full with the <b>DR</b> and its spare, the <b>BDR</b>.'],
['Who wins the election','Highest <b>interface priority</b> (default 1), then highest <b>router ID</b>. Priority 0 never becomes DR. There is <b>no preemption</b>: a better router that arrives later must wait.',cli('R1(config-if)# ip ospf priority 100')],
['Network types',tbl([['Type','DR','Hello / dead'],['Broadcast','Yes','10 / 40'],['Point-to-point','No','10 / 40'],['Non-broadcast (NBMA)','Yes','30 / 120'],['Point-to-multipoint','No','30 / 120']])+'<p>A loopback is announced as /32. Set it to point-to-point to announce the real mask.</p>'],
['Two routers on Ethernet? No DR needed','Set both ends to point-to-point. No election, simpler database.',cli('R1(config-if)# ip ospf network point-to-point')]],
w:'If only one side of a link has a changed reference bandwidth, traffic can go one way and return another. Such asymmetric paths often break firewalls.',
q:[['R1 has priority 1, RID 9.9.9.9. R2 has priority 10, RID 1.1.1.1. Both start together. DR?',['R2','R1','Neither'],'Priority is compared first.'],
['A router with priority 255 joins a segment that already has a DR. What happens?',['The old DR stays','It becomes DR at once','It becomes BDR at once'],'OSPF does not preempt.'],
['Which network type has no DR?',['Point-to-point','Broadcast','Non-broadcast'],'There are only two routers.']],
k:['Tune OSPF on Gi0/0','R1','Open Gi0/0|interface gi0/0','No DR election: change the network type|ip ospf network point-to-point','Set the cost to 50|ip ospf cost 50','See the OSPF details of Gi0/0|show ip ospf interface gi0/0']});

add({ch:9,id:'lsa',n:'OSPF: LSA types',x:'3.2.b',v:'do',r:'204-219',c:[
['Pieces of the map','Each LSA type carries one kind of information.',tbl([['Type','Name','Made by'],['1','Router','Every router'],['2','Network','DR'],['3','Summary','ABR'],['4','ASBR summary','ABR'],['5','External','ASBR'],['7','NSSA external','ASBR in an NSSA']])],
['Types 1 and 2 stay at home','They never leave their area. So a router sees the full map of its own area only. A change in area 1 does not force a full SPF in area 2.'],
['Type 3 carries a result','The ABR tells the other area: I can reach this network at this cost. No map, only the network and the cost.'],
['Types 4 and 5: from outside','An <b>ASBR</b> brings in routes from another protocol as type 5. Type 4 tells other areas how to reach that ASBR.'],
['Codes in the routing table',tbl([['Code','Meaning'],['O','Same area'],['O IA','Another area'],['O E2','External, cost stays the same (default)'],['O E1','External, inside cost is added']])+'<p>OSPF prefers them in this order: O, O IA, E1, E2. This comes before cost.</p>'],
['Area 0 must be one piece','A non-backbone area must touch area 0. An ABR does not pass type 3 routes learned in a normal area back into area 0. That prevents loops.']],
w:'A route is missing in one area only? Go to the ABR and compare <code>show ip ospf database summary</code> on both sides.',
q:[['Which LSA does an ABR create for networks in another area?',['Type 3','Type 1','Type 5'],'Types 1 and 2 never leave the area.'],
['The same network is known as O with cost 100 and O IA with cost 10. Which is used?',['O with cost 100','O IA with cost 10','Both'],'Intra-area is always preferred over inter-area.'],
['Who makes the type 2 LSA?',['The DR','The ABR','The ASBR'],'So there is no type 2 on point-to-point links.'],
['What is special about E2 routes?',['The metric does not grow along the way','They come from another area','They are preferred over E1'],'E1 adds the inside cost, and E1 is preferred.']],
k:['Look into the OSPF database','R1','Show an overview of the database|show ip ospf database','Show the type 1 LSAs in detail|show ip ospf database router','Show the type 3 LSAs in detail|show ip ospf database summary','Show ABRs and ASBRs|show ip ospf border-routers']});

add({ch:9,id:'ospfsum',n:'OSPF: summary and filter',x:'3.2.b',v:'do',r:'220-228',c:[
['Many networks, one line','Area 1 has 10.1.0.0/24 to 10.1.255.0/24. The ABR can announce one route, 10.1.0.0/16. Smaller tables, and a flapping /24 does not disturb the other areas.'],
['Summarize on the ABR','Between areas: <code>area range</code> on the ABR. The area number is where the networks <b>come from</b>. The router adds a route to Null0 by itself.',cli('ABR(config)# router ospf 1\nABR(config-router)# area 1 range 10.1.0.0 255.255.0.0')+'<p>For external routes: <code>summary-address</code> on the ASBR.</p>'],
['Hide a network','Add <code>not-advertise</code>, and the ABR sends neither the summary nor the smaller networks.',cli('ABR(config-router)# area 1 range 10.1.5.0 255.255.255.0 not-advertise')],
['Area filter','A prefix list on the ABR filters type 3 LSAs <b>in</b>to or <b>out</b> of an area.',cli('ABR(config)# ip prefix-list NO5 deny 10.1.5.0/24\nABR(config)# ip prefix-list NO5 permit 0.0.0.0/0 le 32\nABR(config-router)# area 0 filter-list prefix NO5 in')],
['Why not inside an area?','All routers in an area must have the <b>same</b> database. <code>distribute-list in</code> only hides a route from <b>this</b> router\'s own routing table. The LSA still goes on to the others.']],
w:'Plan addresses so each site is one block. Then one line summarizes a whole site.',
q:[['Where do you summarize routes between areas?',['On the ABR','On any router in the area','On the DR'],'Inside an area the database must be identical.'],
['distribute-list in on R1 blocks a network. What do other routers in the area see?',['They still learn it','They lose it too','They see it with higher cost'],'It filters only between the LSDB and the routing table of R1.'],
['Which line permits everything in a prefix list?',['permit 0.0.0.0/0 le 32','permit 0.0.0.0/0','permit any any'],'Without le 32 it matches only the default route.']],
k:['Summarize area 1 on the ABR','ABR','Enter OSPF process 1|router ospf 1','Announce area 1 as 10.1.0.0/16|area 1 range 10.1.0.0 255.255.0.0','Hide 10.1.5.0/24 from area 1 completely|area 1 range 10.1.5.0 255.255.255.0 not-advertise','Check OSPF routes|show ip route ospf']});

add({ch:10,id:'ospfv3',n:'OSPFv3',x:'3.2.b',v:'do',r:'231-241',c:[
['OSPF for IPv6','Same ideas: areas, DR, cost, SPF, states. OSPFv3 can also carry IPv4 with address families.'],
['What is different',tbl([['','OSPFv2','OSPFv3'],['Neighbors talk over','IPv4 address','IPv6 link-local'],['Multicast','224.0.0.5, .6','FF02::5, ::6'],['Prefixes are in','LSA 1 and 2','New LSA 8 and 9'],['Enabled','network or interface','On the interface'],['Security','Own authentication','IPsec']])],
['Router ID is still 32 bits','It looks like an IPv4 address. If the router has no IPv4 address, <b>you must set it</b>, or OSPFv3 does not start.'],
['Configure it',cli('R1(config)# ipv6 unicast-routing\nR1(config)# router ospfv3 1\nR1(config-router)# router-id 1.1.1.1\nR1(config)# interface gi0/0\nR1(config-if)# ospfv3 1 ipv6 area 0')+'<p>For IPv4: <code>ospfv3 1 ipv4 area 0</code>. The interface still needs IPv6 enabled.</p>'],
['Check it',cli('R1# show ospfv3 neighbor\nR1# show ospfv3 interface brief\nR1# show ipv6 route ospf')]],
w:'IPv6 next hops are link-local addresses such as FE80::2. To ping one, you must also give the exit interface.',
q:[['Which addresses do OSPFv3 neighbors use to talk?',['Link-local','Global unicast','IPv4 loopbacks'],'So a neighborship works even without global addresses.'],
['A router has only IPv6 addresses. What must you add for OSPFv3?',['A router ID','A network statement','A DR'],'The RID is 32 bits and cannot be taken from IPv6.'],
['Which LSA types are new in OSPFv3?',['8 and 9','1 and 2','6 and 7'],'Type 8 is Link, type 9 is Intra-Area Prefix.']],
k:['Run OSPFv3 for IPv6 on Gi0/0','R1','Turn on IPv6 routing|^ipv6 unicast-routing','Start OSPFv3 process 1|router ospfv3 1','Router ID 1.1.1.1|router-id 1.1.1.1','Open Gi0/0|interface gi0/0','Enable OSPFv3 for IPv6 in area 0|ospfv3 1 ipv6 area 0','Check neighbors|show ospfv3 neighbor']});

add({ch:11,id:'bgp',n:'BGP: the idea',x:'3.2.c',v:'do',r:'246-255',c:[
['Routing between organizations','OSPF works inside your network. <b>BGP</b> connects networks of different organizations and runs the internet. Each one is an <b>AS</b> with a number.'],
['Private AS numbers',tbl([['Size','Private range'],['16-bit','64512 - 65534'],['32-bit','4200000000 - 4294967294']])],
['eBGP and iBGP',tbl([['','eBGP','iBGP'],['Between','Different AS','Same AS'],['AD','20','200'],['TTL','1','255'],['Next hop','Changed to itself','Not changed']])],
['Loop prevention','Each AS adds its number to the <b>AS_PATH</b>. If a router sees its own AS there, it drops the route. Inside an AS the path does not grow, so iBGP uses another rule: a route learned from one iBGP neighbor is <b>not passed</b> to another iBGP neighbor.'],
['It uses TCP','TCP port <b>179</b>. You set neighbors by hand, there is no discovery. Four messages: <b>Open</b>, <b>Keepalive</b>, <b>Update</b>, <b>Notification</b> (error, session closes). Keepalive 60 s, hold 180 s on Cisco.'],
['Session states',tbl([['State','Meaning'],['Idle','Not started, or no route to the neighbor'],['Connect','Opening TCP'],['Active','TCP failed, trying again'],['OpenSent, OpenConfirm','Comparing AS and settings'],['Established','Works']])+'<p>The name fools people: <b>Active is bad</b>.</p>']],
w:'A session stuck in Active: can you ping the neighbor, is TCP 179 allowed through the firewall, and is your IP and AS correct on the other side?',
q:[['Which state means that BGP works?',['Established','Active','OpenConfirm'],'Active means that it is still trying to open TCP.'],
['Which port does BGP use?',['TCP 179','UDP 179','IP protocol 89'],'TCP gives reliable delivery. 89 is OSPF.'],
['A router receives a route with its own AS in the AS_PATH. What does it do?',['Drops it','Prefers it','Removes its AS'],'This is the eBGP loop protection.'],
['Default AD of eBGP and iBGP?',['20 and 200','200 and 20','110 and 170'],'Outside routes are trusted more than OSPF, iBGP routes less.']]});

add({ch:11,id:'bgpcfg',n:'BGP: configuration',x:'3.2.c',v:'do',r:'255-268',c:[
['The whole setup','R1 is in AS 65100. Its directly connected neighbor 10.1.12.2 is in AS 65200.',two('R1','R2','10.1.12.0/30','AS 65100 and AS 65200')+cli('R1(config)# router bgp 65100\nR1(config-router)# bgp router-id 1.1.1.1\nR1(config-router)# neighbor 10.1.12.2 remote-as 65200\nR1(config-router)# network 10.10.0.0 mask 255.255.0.0')],
['network means something else here','In OSPF it picks interfaces. In BGP it says: announce this prefix, <b>if it is in the routing table exactly like this</b>, same network and same mask.'],
['Read the summary','Look at the last column. A <b>number</b> means the session is up, and shows how many prefixes you received. A <b>word</b> such as Active or Idle means it is down.',cli('R1# show ip bgp summary\nNeighbor    V  AS     Up/Down   State/PfxRcd\n10.1.12.2   4  65200  01:12:40  3\n10.1.13.3   4  65300  never     Active')],
['Read the BGP table',cli('R1# show ip bgp\n     Network       Next Hop    Metric LocPrf Weight Path\n*>   10.10.0.0/16  0.0.0.0     0             32768  i\n*>   10.20.0.0/16  10.1.12.2   0             0      65200 i')+'<p><b>*</b> is valid, <b>></b> is best. Next hop 0.0.0.0 means it is ours. Only the best route is announced and offered to the routing table.</p>'],
['A route without > ','The usual reason is an unreachable <b>next hop</b>. In iBGP, fix it with <code>next-hop-self</code> on the edge router.'],
['IPv6','IPv6 neighbors must be activated in their address family.',cli('R1(config-router)# neighbor 2001:db8:12::2 remote-as 65200\nR1(config-router)# address-family ipv6\nR1(config-router-af)# neighbor 2001:db8:12::2 activate')]],
w:'Do not use a hard <code>clear ip bgp *</code> in production: every session drops. Use <code>clear ip bgp 10.1.12.2 soft</code>, which applies a new policy without a break.',
q:[['network 10.10.0.0 mask 255.255.0.0 is set, but nothing is announced. Why?',['That exact /16 is not in the routing table','The neighbor uses another AS','BGP needs a wildcard mask'],'Add a static route to Null0 for the /16, for example.'],
['State/PfxRcd shows 0. What does it mean?',['The session is up, no prefixes received','The session is down','The neighbor is unreachable'],'Any number means Established.'],
['What does > mean in show ip bgp?',['Best route','Valid route','Learned by iBGP'],'* is valid.']],
k:['Bring up eBGP with 10.1.12.2 in AS 65200','R1','Start BGP in AS 65100|router bgp 65100','Router ID 1.1.1.1|bgp router-id 1.1.1.1','Add the neighbor|neighbor 10.1.12.2 remote-as 65200','Announce 10.10.0.0/16|network 10.10.0.0 mask 255.255.0.0','Check the session|show ip bgp summary','Check the BGP table|show ip bgp']});

add({ch:12,id:'best',n:'BGP: best path',x:'3.2.c',v:'do',r:'318-329',c:[
['Many paths, one best','BGP compares paths to the <b>same prefix</b> step by step. The first difference decides. First of all, the next hop must be reachable.'],
['The order',tbl([['Step','Best is'],['1 Weight','Highest'],['2 Local preference','Highest'],['3 Locally originated','Ours'],['4 AIGP','Lowest'],['5 AS_PATH','Shortest'],['6 Origin','i, then e, then ?'],['7 MED','Lowest'],['8 eBGP or iBGP','eBGP'],['9 IGP metric to next hop','Lowest'],['10 Oldest eBGP','Oldest'],['11 Router ID','Lowest']])],
['Remember the order','<b>We Love Oranges AS Oranges Mean Pure Refreshment</b>: Weight, Local preference, Originate, AS path, Origin, MED, Paths (eBGP first), Router ID. AIGP is rare, so the sentence leaves it out.'],
['How far does each reach?',tbl([['Attribute','Known by','Used for'],['Weight','This router only (Cisco)','Outgoing traffic'],['Local preference','The whole AS, default 100','Outgoing traffic'],['AS_PATH prepend','Everyone','Incoming traffic'],['MED','The neighboring AS','Incoming traffic']])],
['Prefer one provider','Make R1 the exit for the whole AS: raise local preference for everything from ISP1.',cli('R1(config)# route-map ISP1-IN permit 10\nR1(config-route-map)# set local-preference 200\nR1(config)# router bgp 65100\nR1(config-router)# neighbor 192.0.2.1 route-map ISP1-IN in')]],
w:'You control outgoing traffic fully. For incoming traffic you can only ask, with prepend or MED, and other networks may ignore it.',
q:[['Path A: local preference 200, AS path of 5. Path B: local preference 100, AS path of 1. Which wins?',['A','B','Both are used'],'Local preference is compared before the AS path.'],
['What influences which way traffic comes INTO your AS?',['AS_PATH prepend','Weight','Local preference'],'Weight and local preference are never sent to other AS neighbors.'],
['Which MED is better?',['The lowest','The highest','The oldest'],'MED is a metric, so lower is better. Weight and local preference: higher is better.'],
['Where is weight known?',['Only on that router','In the whole AS','In the neighboring AS'],'It is Cisco specific and never advertised.']],
k:['Prefer routes from ISP1 (192.0.2.1)','R1','Create route map ISP1-IN, permit 10|route-map ISP1-IN permit 10','Local preference 200|set local-preference 200','Enter BGP AS 65100|router bgp 65100','Apply it to routes coming from 192.0.2.1|neighbor 192.0.2.1 route-map ISP1-IN in','Look at all paths for 10.20.0.0|show ip bgp 10.20.0.0']});
