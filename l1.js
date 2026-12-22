// Chapters 1-5: Layer 2
add({ch:1,id:'mac',n:'How a switch learns',x:'Basics',v:'base',r:'4-6, 15-16',c:[
['A switch remembers who is where','Every network card has a MAC address. When a frame enters a port, the switch reads the <b>source</b> MAC and writes down: this address is behind this port. That list is the <b>MAC address table</b>.',fig(150,ln(95,75,200,75,H)+ln(200,75,305,75)+sw(70,75,'PC A')+sw(200,75,'Switch',H)+sw(330,75,'PC B')+tx(138,60,'Gi1/0/1')+tx(264,60,'Gi1/0/2'),'PC A and PC B connected to a switch')],
['If it does not know, it floods','Then the switch looks up the <b>destination</b> MAC. Found: it sends the frame out of that one port. Not found: it sends it out of every port in the same VLAN, except the one it came from. This is <b>unknown unicast flooding</b>. Broadcasts are always flooded.'],
['Read the table','In VLAN 10, that address is behind Gi1/0/2. By default an unused entry is removed after 300 seconds.',cli('SW1# show mac address-table dynamic\nVlan  Mac Address     Type     Ports\n10    0050.56aa.0001  DYNAMIC  Gi1/0/2')]],
w:'A user moved to another desk and you need the port? Find the MAC, then follow it switch by switch: <code>show mac address-table address ...</code> until the port leads to a PC and not to another switch.',
q:[['What does a switch use to learn where a device is?',['The source MAC address','The destination MAC address','The source IP address'],'The source tells who sent the frame, so that device must be behind that port.'],
['The destination MAC is not in the table. What happens?',['The frame is flooded in that VLAN','The frame is dropped with an error','The frame goes only to the gateway'],'When the target replies, the switch learns its port too.'],
['How long does an idle dynamic entry stay by default?',['300 seconds','30 seconds','4 hours'],'4 hours is the default ARP timeout on Cisco routers, a common mix-up.']],
k:['Find a device on SW1','SW1','Show only dynamically learned MAC addresses|show mac address-table dynamic','Show the status of all ports|show interfaces status']});

add({ch:1,id:'vlan',n:'VLANs',x:'Basics',v:'base',r:'7-12',c:[
['One switch, several separate networks','PCs and cameras share a switch. Put them in different VLANs and they behave as if they were on separate switches. A broadcast in one VLAN never enters the other: a VLAN is one <b>broadcast domain</b>.',fig(170,`<rect x="20" y="20" width="170" height="130" rx="8" fill="none" stroke="${H}" stroke-width="4"/><rect x="210" y="20" width="170" height="130" rx="8" fill="none" stroke="${W}" stroke-width="3"/>`+tx(105,46,'VLAN 10 PCs')+tx(295,46,'VLAN 20 cameras')+sw(105,80,'PC 1')+sw(105,125,'PC 2')+sw(295,80,'Camera 1')+sw(295,125,'Camera 2'),'Two VLANs on one switch')],
['An access port carries one VLAN','A port to a PC or printer is an <b>access</b> port. The PC knows nothing about VLANs. The switch assigns the frame to the VLAN.',cli('SW1(config)# vlan 10\nSW1(config-vlan)# name USERS\nSW1(config)# interface gi1/0/5\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 10')],
['VLAN numbers','VLAN 1 exists by default and all ports start in it. The tag field is 12 bits, so IDs end at 4094.',tbl([['Range','Name'],['1 - 1005','Normal'],['1006 - 4094','Extended']])],
['Traffic between VLANs needs routing','Two VLANs are two IP networks. A PC in VLAN 10 reaches a camera in VLAN 20 only through a router or a Layer 3 switch.']],
w:'"No network at my desk" is often a port in the wrong VLAN. <code>show vlan brief</code> tells you in seconds.',
q:[['Two PCs on one switch are in VLAN 10 and VLAN 20. What do they need to talk?',['A router or Layer 3 switch','Only a trunk port','The same MAC address'],'Different VLANs are different networks, so routing is needed.'],
['Which command puts an access port in VLAN 10?',['switchport access vlan 10','switchport trunk native vlan 10','vlan 10 access'],'It goes on the interface, together with switchport mode access.'],
['How far does a broadcast in VLAN 10 go?',['Only to devices in VLAN 10','To every port on the switch','To every VLAN on the trunk'],'A VLAN is one broadcast domain.']],
k:['Create VLAN 10 named USERS and put port Gi1/0/5 in it','SW1','Create VLAN 10|vlan 10','Name it USERS|name USERS','Open port Gi1/0/5|interface gi1/0/5','Make it an access port|switchport mode access','Put it in VLAN 10|switchport access vlan 10','Check all VLANs in short form|show vlan brief']});

add({ch:1,id:'trunk',n:'802.1Q trunks',x:'3.1.a',v:'do',r:'12-15',c:[
['One cable, many VLANs','You do not run one cable per VLAN between switches. One <b>trunk</b> carries them all. A 4-byte <b>802.1Q tag</b> in each frame says which VLAN it belongs to.',two('SW1','SW2','VLAN 10, 20, 30','trunk')],
['The native VLAN has no tag','One VLAN crosses the trunk untagged: the <b>native VLAN</b>, VLAN 1 by default. It must match on both ends. Good practice: use a VLAN with no hosts.'],
['Choose what may cross','A trunk allows all VLANs by default. Limit it to what you need.',cli('SW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk native vlan 99\nSW1(config-if)# switchport trunk allowed vlan 10,20')],
['The "add" trap','You want to add VLAN 30 and type <code>allowed vlan 30</code>. You have just <b>replaced</b> the list: 10 and 20 are cut off. Use <code>add</code>.',cli('SW1(config-if)# switchport trunk allowed vlan add 30')],
['Troubleshoot in this order','<code>show interfaces trunk</code> has four parts. Check them top to bottom: is it trunking, is the native VLAN the same, is the VLAN allowed, does the VLAN exist and forward in STP.',cli('Port     Mode  Encapsulation  Status    Native vlan\nGi1/0/1  on    802.1q         trunking  99\n\nPort     Vlans allowed on trunk\nGi1/0/1  10,20,30')]],
w:'The missing <code>add</code> has taken down many offices. Before you touch a trunk, look at the current list and read your command twice.',
q:[['A trunk allows 10 and 20. You type: switchport trunk allowed vlan 30. What passes now?',['Only VLAN 30','VLANs 10, 20 and 30','Only VLANs 10 and 20'],'Without add, the new list replaces the old one.'],
['How does the native VLAN cross a trunk?',['Without an 802.1Q tag','With tag 1','With two tags'],'It is the only untagged VLAN on the trunk.'],
['VLAN 10 works between two switches, VLAN 20 does not. What do you check first?',['Whether VLAN 20 is allowed on the trunk','Whether the cable is connected','Whether the PCs have the same MAC'],'VLAN 10 works, so the cable is fine.']],
k:['Build a trunk on Gi1/0/1, then add one more VLAN safely','SW1','Open port Gi1/0/1|interface gi1/0/1','Make it a static trunk|switchport mode trunk','Set native VLAN 99|switchport trunk native vlan 99','Allow only VLANs 10 and 20|switchport trunk allowed vlan 10,20','Now add VLAN 30 without losing 10 and 20|switchport trunk allowed vlan add 30','Verify the trunk|show interfaces trunk']});

add({ch:1,id:'gw',n:'Between networks',x:'Basics',v:'base',r:'19-24',c:[
['Same network or not?','A PC compares the target IP with its own network. Same network: send directly. Other network: send to the <b>default gateway</b>.'],
['ARP finds the MAC','To send a frame you need a MAC. <b>ARP</b> broadcasts: who has 10.1.10.1? The owner replies with its MAC. For another network, the PC asks for the gateway MAC, not the server MAC.'],
['MAC changes, IP stays','At each router the frame gets a new source and destination MAC. The source and destination IP stay the same from end to end (unless NAT is used).',row(['PC','R1','R2','Server'])],
['SVI: the gateway inside a switch','On a Layer 3 switch, <code>interface vlan 10</code> is a virtual interface (SVI), the gateway for VLAN 10. It is up only when VLAN 10 exists and has at least one active port. <code>ip routing</code> turns routing on.',cli('SW1(config)# ip routing\nSW1(config)# interface vlan 10\nSW1(config-if)# ip address 10.1.10.1 255.255.255.0\nSW1(config-if)# no shutdown')]],
w:'A PC reaches its own VLAN but nothing else? Test its gateway first. Then look at the mask and gateway on the PC, then the SVI.',
q:[['A PC sends to a server in another network. Which destination MAC is in the frame?',['The gateway MAC','The server MAC','The switch management MAC'],'MAC addresses only matter on the local segment.'],
['What stays the same from PC to server without NAT?',['Source and destination IP','Source and destination MAC','Both MAC and IP'],'Each router rewrites the Layer 2 header.'],
['interface vlan 10 is down/down. A likely reason?',['No active port in VLAN 10','ARP timeout is too short','The native VLAN is 1'],'The SVI needs an existing VLAN with an active port, or a trunk that carries it.']],
k:['Make SW1 the gateway for VLAN 10','SW1','Turn on routing|^ip routing','Open the SVI for VLAN 10|interface vlan 10','Address 10.1.10.1, mask /24|ip address 10.1.10.1 255.255.255.0','Enable it|no shutdown','List interfaces and IPs in short form|show ip interface brief']});

add({ch:2,id:'stp',n:'STP: stopping loops',x:'3.1.c',v:'do',r:'38-48',c:[
['A loop can kill a network','If switches form a circle, a broadcast circulates forever, because a Layer 2 frame has no TTL. <b>STP</b> blocks one link and opens it again if another one fails.',fig(190,ln(200,40,90,145)+ln(200,40,310,145)+ln(134,145,266,145,H)+sw(200,35,'SW1 root')+sw(90,145,'SW2')+sw(310,145,'SW3')+tx(200,132,'blocked'),'Three switches in a triangle, the link between SW2 and SW3 is blocked')],
['Step 1: elect the root bridge','The <b>lowest</b> bridge ID wins: first priority, then MAC. Default priority is 32768, plus the VLAN number. So VLAN 10 shows 32778.'],
['Step 2: each switch picks a root port','The port with the lowest total cost to the root is the <b>root port</b>. The root itself has none. If the cost is equal: lowest neighbor bridge ID, then lowest neighbor port ID.',tbl([['Speed','Short cost','Long cost'],['100 Mbps','19','200000'],['1 Gbps','4','20000'],['10 Gbps','2','2000']])],
['Step 3: designated or blocked','Each link gets one <b>designated port</b>, on the side with the better path to the root. All root bridge ports are normally designated. Whatever is left is blocked.'],
['You choose the root','Do nothing, and an old switch with a low MAC can become root. Priority moves in steps of 4096.',cli('SW1(config)# spanning-tree vlan 10 priority 4096\n\nSW1# show spanning-tree vlan 10\n  Root ID    Priority    4106\n             This bridge is the root')]],
w:'On every new network, find the root first: <code>show spanning-tree root</code>. If it is a small access switch, traffic takes strange paths. Make it the core or distribution switch.',
q:[['Who becomes root?',['SW1 with priority 4096','SW2 with priority 32768 and the lowest MAC','SW3 with priority 61440'],'Lowest priority wins. MAC matters only in a tie.'],
['Why does VLAN 20 show priority 32788?',['32768 plus the VLAN number','Someone changed it by hand','32768 plus the path cost'],'32768 + 20. This is the extended system ID.'],
['Short cost: one 1 Gbps link, or two 10 Gbps links in a row. Which path is cheaper?',['Neither, both cost 4','The single 1 Gbps link','The two 10 Gbps links'],'1 Gbps = 4. 10 Gbps = 2, twice = 4. Then the neighbor bridge ID decides.'],
['How many root ports does the root bridge have?',['None','One per VLAN','One per neighbor'],'A root port points toward the root, and it is the root.']],
k:['Make SW1 root for VLAN 10','SW1','Set priority 4096 for VLAN 10|spanning-tree vlan 10 priority 4096','Check VLAN 10|show spanning-tree vlan 10','Show the root for all VLANs|show spanning-tree root']});

add({ch:2,id:'rstp',n:'RSTP: fast recovery',x:'3.1.c',v:'do',r:'53-55',c:[
['Why old STP was slow','802.1D waits: up to 20 s max age, 15 s listening, 15 s learning. That is 30 to 50 seconds without network. <b>RSTP</b> (802.1w) makes a quick agreement with its neighbor instead of waiting for timers.'],
['Three states',tbl([['RSTP state','Learns MACs','Forwards'],['Discarding','No','No'],['Learning','Yes','No'],['Forwarding','Yes','Yes']])+'<p>Discarding replaces disabled, blocking and listening.</p>'],
['Two spare roles','<b>Alternate</b>: another path to the root through a different switch. It takes over at once when the root port fails. <b>Backup</b>: a second port on the same shared segment. Rare today.'],
['Port types matter','Quick agreement works on <b>point-to-point</b> links, which means full duplex. An <b>edge</b> port goes to an end device and forwards at once. On Cisco you make an edge port with PortFast.',cli('SW1(config)# spanning-tree mode rapid-pvst')]],
w:'Use rapid-pvst or MST on all switches. One switch still running old PVST+ makes its links fall back to the slow behavior.',
q:[['Which RSTP port replaces a failed root port at once?',['Alternate','Designated','Edge'],'It already knows another path to the root.'],
['Which RSTP state learns MAC addresses but does not forward data?',['Learning','Discarding','Listening'],'Listening does not exist in RSTP.'],
['When does RSTP treat a link as point-to-point?',['When it is full duplex','When it is a trunk','When it runs at 10 Gbps'],'Half duplex could mean a shared segment with a hub.']],
k:['Turn on rapid STP','SW1','Set the mode to rapid PVST+|spanning-tree mode rapid-pvst','Show a short overview|show spanning-tree summary']});

add({ch:3,id:'guard',n:'STP protection',x:'3.1.c',v:'do',r:'67-76',c:[
['PortFast','A PC cannot create a loop, so its port need not wait. <b>PortFast</b> forwards at once, and the port sends no topology change when the PC turns on or off.'],
['BPDU guard: for user ports','Someone plugs a switch into a user port. A BPDU arrives, and <b>BPDU guard</b> puts the port in <b>err-disabled</b>. Recover with <code>shutdown</code> and <code>no shutdown</code>, or automatic recovery.',cli('SW1(config-if)# spanning-tree portfast\nSW1(config-if)# spanning-tree bpduguard enable\n\nSW1(config)# errdisable recovery cause bpduguard')],
['Root guard: for switch ports','Put it on a designated port toward a switch that must never be root. A <b>better</b> BPDU puts the port in <b>root inconsistent</b>. It recovers by itself when those BPDUs stop.',cli('SW1(config-if)# spanning-tree guard root')],
['Loop guard, UDLD and BPDU filter',tbl([['Feature','What it does'],['Loop guard','A root or alternate port stops receiving BPDUs: block it instead of opening it'],['UDLD','Finds a fiber that works in one direction only'],['BPDU filter','Stops BPDUs on a port. On an interface it effectively turns STP off there, which is risky']])]],
w:'A user port shows err-disabled. Do not just re-enable it. Run <code>show interfaces status err-disabled</code>, read the reason, then find the small switch under the desk.',
q:[['A switch is plugged into a port with PortFast and BPDU guard. What happens?',['The port goes err-disabled','The port becomes a root port','The port becomes a trunk'],'BPDU guard reacts to any BPDU.'],
['Root guard compared with BPDU guard?',['Root guard reacts only to a better BPDU','Root guard reacts to every BPDU','They are the same feature'],'BPDU guard goes toward users, root guard toward switches.'],
['Which feature blocks a port that suddenly stops receiving BPDUs?',['Loop guard','PortFast','Root guard'],'Without it, silence could make the blocked port open and create a loop.']],
k:['Protect user port Gi1/0/5 and switch port Gi1/0/24','SW1','Open port Gi1/0/5|interface gi1/0/5','Skip the waiting on this port|spanning-tree portfast','Shut it if a BPDU arrives|spanning-tree bpduguard enable','Open port Gi1/0/24|interface gi1/0/24','The switch behind it must never be root|spanning-tree guard root','Show ports blocked by a guard|show spanning-tree inconsistentports']});

add({ch:4,id:'mst',n:'MST',x:'3.1.c',v:'do',r:'81-91',c:[
['One tree per VLAN is wasteful','With 500 VLANs, PVST+ runs 500 trees, yet you usually have only two real paths. <b>MST</b> (802.1s) puts many VLANs in one <b>instance</b>. Two instances can use both uplinks.',tbl([['Instance','VLANs','Root'],['1','10, 20','SW1'],['2','30, 40','SW2']])],
['A region must match exactly','Switches are in the same <b>region</b> only if three things match: <b>name</b>, <b>revision number</b> and the <b>VLAN-to-instance map</b>.'],
['Instance 0 is special','Instance 0 is the <b>IST</b>. All VLANs start there. It carries the BPDUs for the region and talks to switches outside. To the outside, a region looks like one big switch.'],
['Configure it',cli('SW1(config)# spanning-tree mode mst\nSW1(config)# spanning-tree mst configuration\nSW1(config-mst)# name ENCOR\nSW1(config-mst)# revision 1\nSW1(config-mst)# instance 1 vlan 10,20\nSW1(config)# spanning-tree mst 1 priority 4096')],
['Two classic mistakes','<b>VLANs left in the IST</b>, so the instances do not balance the load as planned. <b>Pruning on trunks</b>: MST blocks by instance, not by VLAN. If you allow only some VLANs of an instance on a link, a VLAN can lose its path.']],
w:'Changing the VLAN map on one switch puts it in another region until the others match. Plan the whole map early, including VLANs you will add later.',
q:[['What must match for switches to be in one MST region?',['Name, revision and VLAN-to-instance map','Name, root priority and native VLAN','Revision, VTP domain and hello timer'],'All three, exactly.'],
['Which instance is the IST?',['0','1','4094'],'Every VLAN is in it until you move it.'],
['Main benefit of MST over PVST+?',['Fewer trees for many VLANs','No blocked ports at all','It routes between VLANs'],'Less CPU load, while different instances can still use different links.']],
k:['Create MST region ENCOR and make SW1 root for instance 1','SW1','Switch the mode to MST|spanning-tree mode mst','Enter the MST region settings|spanning-tree mst configuration','Region name ENCOR|name ENCOR','Revision 1|revision 1','Put VLANs 10 and 20 in instance 1|instance 1 vlan 10,20','SW1 is root for instance 1: priority 4096|^spanning-tree mst 1 priority 4096','Check the region settings|show spanning-tree mst configuration']});

add({ch:5,id:'dtp',n:'DTP: dynamic trunks',x:'3.1.a',v:'do',r:'101-103',c:[
['Switches can agree on a trunk','Cisco switches use <b>DTP</b> to ask the neighbor: shall we trunk? If a VTP domain is set, it must match on both ends.'],
['Who asks, who waits','<b>desirable</b> asks. <b>auto</b> only answers. <b>trunk</b> is always a trunk and also asks. Two that only wait never make a trunk. You type them like this: <code>switchport mode dynamic desirable</code> or <code>switchport mode dynamic auto</code>.',tbl([['','auto','desirable'],['<b>auto</b>','access','trunk'],['<b>desirable</b>','trunk','trunk'],['<b>trunk</b>','trunk','trunk']])],
['Trunk on one side, access on the other','This is a broken setup. DTP cannot fix a fixed mode. The link is up, but only limited traffic passes. The exam likes this one.'],
['Turn it off','Safest: fix both ends and stop negotiation. Then nobody can plug in a device and talk the port into a trunk.',cli('SW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport nonegotiate\n\nSW1# show interfaces gi1/0/1 switchport\nAdministrative Mode: trunk\nOperational Mode: trunk\nNegotiation of Trunking: Off')]],
w:'Compare <b>Administrative Mode</b> (what you set) with <b>Operational Mode</b> (what it really is) in <code>show interfaces ... switchport</code>. The difference is often the answer.',
q:[['Both ends are dynamic auto. Result?',['An access link','A trunk','An err-disabled port'],'Both wait and nobody asks.'],
['SW1 is dynamic desirable, SW2 is dynamic auto. Result?',['A trunk','An access link','A native VLAN mismatch'],'Desirable asks, auto agrees.'],
['SW1: mode trunk with nonegotiate. SW2: dynamic auto. What does SW2 do?',['It stays access, it hears no DTP','It becomes a trunk','It shuts the port'],'Nonegotiate stops DTP, so auto never gets the question.']],
k:['Fix Gi1/0/1 as a trunk without DTP','SW1','Open port Gi1/0/1|interface gi1/0/1','Static trunk|switchport mode trunk','Stop DTP|switchport nonegotiate','Check the switchport details of Gi1/0/1|show interfaces gi1/0/1 switchport']});

add({ch:5,id:'ec',n:'EtherChannel',x:'3.1.b',v:'do',r:'104-119',c:[
['Several cables, one link','Two cables between two switches: STP blocks one. <b>EtherChannel</b> joins them into one logical link, so both work. If one fails, the other carries on.',fig(130,ln(100,55,300,55,H)+ln(100,75,300,75,H)+`<ellipse cx="200" cy="65" rx="13" ry="26" fill="none" stroke="${W}" stroke-width="3"/>`+sw(70,65,'SW1')+sw(330,65,'SW2')+tx(200,115,'Port-channel 1'),'Two links joined in a port-channel')],
['LACP, PAgP or on','At least one end must ask. You cannot mix protocols. <b>on</b> sends nothing, so it works only with <b>on</b>.',tbl([['Protocol','Asks','Waits'],['LACP (standard)','active','passive'],['PAgP (Cisco)','desirable','auto']])],
['Configure it',cli('SW1(config)# interface range gi1/0/1-2\nSW1(config-if-range)# channel-group 1 mode active\nSW1(config)# interface port-channel 1\nSW1(config-if)# switchport mode trunk')+'<p>After that, make changes on the port-channel, not on the members.</p>'],
['Read the summary','You want <b>SU</b> (Layer 2, in use) and <b>P</b> on each member.',cli('1   Po1(SU)   LACP   Gi1/0/1(P) Gi1/0/2(P)')+tbl([['Flag','Meaning'],['P','Bundled, good'],['I','Stand-alone, no LACP partner'],['s','Suspended, settings do not match'],['D','Down'],['R / S','Layer 3 / Layer 2']])],
['When it will not come up','Members must have the same speed, duplex, access or trunk mode, native VLAN and allowed VLANs. Then check the modes on both ends.'],
['Load balancing works by flow','A hash of addresses picks the link. One conversation always uses one link, so two 1 Gbps links never give a single transfer 2 Gbps.',cli('SW1(config)# port-channel load-balance src-dst-ip')]],
w:'Avoid mode <code>on</code> in production. If the other side is cabled wrongly, LACP notices and <code>on</code> does not, and you can get a loop.',
q:[['Which pair brings up an EtherChannel?',['active and passive','passive and passive','active and desirable'],'Active asks, passive answers. Desirable belongs to PAgP.'],
['SW1 is mode on, SW2 is active. Does it work?',['No, on sends no LACP','Yes, on accepts any protocol','Yes, but with one link'],'Active waits for an LACP reply that never comes.'],
['A member shows (s). What does it mean?',['Suspended, usually a mismatch','Selected as the best link','Standby and ready'],'Compare speed, mode and VLANs with the other members.'],
['Two 1 Gbps links are bundled. How fast can one single flow be?',['1 Gbps','2 Gbps','500 Mbps'],'The hash keeps one flow on one link.']],
k:['Bundle Gi1/0/1 and Gi1/0/2 with LACP, then trunk it','SW1','Open both ports at once|interface range gi1/0/1-2','Put them in group 1, LACP, this side asks|channel-group 1 mode active','Open the logical interface|interface port-channel 1','Make it a trunk|switchport mode trunk','Check the bundle|show etherchannel summary']});
