// Chapters 22-26: Architecture, assurance, security
add({ch:22,id:'tiers',n:'Campus design',x:'1.1.a',v:'know',r:'624-640',c:[
['Three layers, three jobs',tbl([['Layer','Job'],['Access','Connects users, phones, cameras. Port security, PoE, marking'],['Distribution','Joins access switches. Gateways, policy, summaries'],['Core','Moves traffic fast between blocks. Keep it simple']])],
['Two tiers or three','<b>Two-tier</b> (collapsed core): distribution and core are the same switches. Good for one building. <b>Three-tier</b>: a separate core, when you have several buildings.',fig(190,ln(200,35,100,95)+ln(200,35,300,95)+ln(100,95,60,155)+ln(100,95,150,155)+ln(300,95,250,155)+ln(300,95,340,155)+sw(200,30,'Core',H)+sw(100,95,'Distrib.')+sw(300,95,'Distrib.')+sw(60,160,'Access')+sw(160,160,'Access')+sw(260,160,'Access')+sw(350,160,'Access'),'Three-tier network')],
['Where does Layer 3 start?',tbl([['Design','Good','Bad'],['Layer 2 access','A VLAN can cross switches','STP blocks links, FHRP needed'],['Routed access','No STP problems, fast, ECMP','A VLAN stays on one switch'],['StackWise Virtual or stack','Two switches act as one. No blocked links, no FHRP','One control plane']])],
['Fabric','<b>SD-Access</b> builds an overlay on a routed underlay. A network can be anywhere without STP across the campus. A controller manages it.'],
['Cloud',tbl([['Model','Who runs it'],['On-premises','You. Full control, you buy hardware'],['Public cloud','A provider. Grows fast, you pay for use'],['Hybrid','Both, connected with a VPN or a private link']])]],
w:'Before you touch a network, draw it: which switch is the core, where the gateways are, where STP ends. If you cannot draw it, you cannot repair it.',
q:[['A company has one building with 300 users. Which design fits?',['Two-tier, collapsed core','Three-tier','Full mesh of access switches'],'A separate core pays off with several distribution blocks.'],
['Where are user gateways in a classic Layer 2 access design?',['Distribution','Core','Access'],'In routed access they move to the access layer.'],
['Main benefit of routed access?',['No STP between access and distribution','A VLAN can cross the whole campus','No IP plan needed'],'All uplinks are routed, so all are used.']]});

add({ch:22,id:'ha',n:'High availability',x:'1.1.b',v:'know',r:'629-631',c:[
['Two of everything, but simple','Redundant links, switches, power and supervisors. But three or four of everything makes failures harder to understand.'],
['SSO: the second brain','A chassis has two supervisors, active and standby. <b>SSO</b> keeps the standby in sync: configuration and Layer 2 state. Links do not go down on a switchover. But <b>routing neighbors are not kept</b>.'],
['NSF: keep forwarding','With <b>NSF</b> the hardware continues to forward with the last known table while routing recovers.'],
['GR or NSR',tbl([['','Graceful Restart','NSR'],['Idea','Neighbors wait and help','The standby already has the routing state'],['Neighbors must support it','Yes','No'],['Cost','Little','More CPU and memory']])],
['FHRP completes it','SSO protects one box. HSRP or VRRP protects against the loss of a whole box.']],
w:'Redundancy that was never tested is only a hope. In a maintenance window pull a cable or force a switchover, and watch what happens.',
q:[['What does SSO alone NOT keep?',['Routing neighbor state','Layer 2 state','Configuration'],'That is why you add NSF with GR or NSR.'],
['The neighbor is an old router without Graceful Restart. What do you use?',['NSR','GR','HSRP'],'NSR does not need help from the neighbor.'],
['What does NSF do?',['Forwards packets while routing recovers','Chooses the active router','Copies the IOS image'],'Non-stop forwarding.']]});

add({ch:23,id:'sda',n:'SD-Access',x:'1.3',v:'know',r:'645-660',c:[
['Policy follows the user','In a classic network, rules depend on VLAN and IP. In <b>SD-Access</b> they depend on <b>who</b> you are. Move to another floor, and the rules move with you.'],
['Four planes. Learn this table',tbl([['Plane','Technology','Job'],['Control','LISP','Where is the user?'],['Data','VXLAN','Carries the traffic'],['Policy','TrustSec (SGT)','Who may talk to whom?'],['Management','Catalyst Center','Configures and watches']])],
['Underlay and overlay','<b>Underlay</b>: real cables and simple routing. Catalyst Center can build it by itself with IS-IS (LAN automation). <b>Overlay</b>: virtual networks on top.'],
['Roles',tbl([['Node','Job'],['Edge','Where users connect. Like an access switch'],['Control plane','The LISP database: who is where'],['Border','The door to the outside'],['Intermediate','Only forwards in the underlay']])],
['Two levels of separation','<b>Macro</b>: virtual networks (VN), which are VRFs. Employees and cameras never meet. <b>Micro</b>: SGT groups inside one VN.'],
['Together with a traditional campus','You migrate in steps. The <b>border node</b> connects the two: <b>Layer 3 handoff</b> with VRF-Lite and BGP, and <b>Layer 2 handoff</b> when a VLAN must exist on both sides. A <b>fusion router</b> or firewall joins the VNs with shared services such as DHCP and DNS.']],
w:'Users in the fabric get an <b>anycast gateway</b>: the same IP and MAC on every edge node. So there is no HSRP to check here.',
q:[['Which technology is the control plane of SD-Access?',['LISP','VXLAN','OSPF'],'VXLAN is the data plane.'],
['Which node connects the fabric to the outside?',['Border','Edge','Intermediate'],'Users connect to edge nodes.'],
['What separates two groups inside the same virtual network?',['SGT','VRF','VXLAN port number'],'VRF is macro, SGT is micro.'],
['A VLAN must exist in the old campus and in the fabric during migration. What do you use?',['Layer 2 handoff on the border','A GRE tunnel from each edge','HSRP between edges'],'It joins the VLAN with the fabric network.']]});

add({ch:23,id:'sdwan',n:'Catalyst SD-WAN',x:'1.2',v:'know',r:'661-669',c:[
['The problem','50 branches, each router configured by hand. <b>SD-WAN</b> manages all of them from one place, and uses internet, MPLS and 5G at the same time.'],
['Planes and new names','The book uses the old names, the exam uses the new ones.',tbl([['Plane','New name','Old name'],['Management','SD-WAN Manager','vManage'],['Control','SD-WAN Controller','vSmart'],['Orchestration','SD-WAN Validator','vBond'],['Data','WAN Edge','cEdge, vEdge']])],
['What each does','<b>Manager</b>: web interface, templates, API. <b>Controller</b>: sends routes and policies with <b>OMP</b>. <b>Validator</b>: the first contact, checks devices and helps through NAT. <b>WAN Edge</b>: carries the traffic with IPsec.'],
['Words you need',tbl([['Term','Meaning'],['OMP','Routing protocol between controller and edges'],['TLOC','One exit of one router: system IP, color, encapsulation'],['BFD','Measures loss, delay and jitter in each tunnel'],['VPN 0','Transport, toward the WAN'],['VPN 512','Management']])],
['Application-aware routing','You say: voice needs loss under 1% and delay under 150 ms. BFD measures the tunnels all the time. If MPLS gets bad, voice moves to another line.'],
['Benefits and limitations','<b>Good</b>: cheaper lines, one policy, quick new branches, visibility. <b>Limits</b>: licenses, dependence on the controllers, new skills for the team, and internet lines without guaranteed quality.']],
w:'If the controllers are lost, branches keep forwarding with the last known information for a time (OMP graceful restart, 12 hours by default). So a red icon in the Manager does not always mean that users are down.',
q:[['Which component sends routes and policies to the edges?',['Controller (vSmart)','Validator (vBond)','Manager (vManage)'],'It uses OMP.'],
['Which component does a new router contact first?',['Validator (vBond)','Controller (vSmart)','Another WAN Edge'],'It checks the device and tells it where the others are.'],
['What measures loss and delay in the tunnels?',['BFD','OMP','SNMP'],'Application-aware routing uses these results.'],
['What is VPN 0 for?',['Transport to the WAN','Guest users','Management only'],'Management is VPN 512.']]});

add({ch:24,id:'trouble',n:'ping, traceroute, debug',x:'4.1',v:'do',r:'675-694',c:[
['A method, not luck','<b>1.</b> What exactly does not work, for whom, since when? <b>2.</b> What changed? <b>3.</b> Test from near to far. <b>4.</b> Change one thing at a time. <b>5.</b> Write down what fixed it.'],
['Read the ping',tbl([['Sign','Meaning'],['!','Reply'],['.','No reply in time'],['U','Destination unreachable'],['Q','Source quench, slow down'],['M','Must be fragmented, but not allowed']])+'<p>First a dot and then !!!! is normal: ARP needed time.</p>'],
['Extended ping','Test from another source, and test a large packet that must not be split. This finds MTU problems.',cli('R1# ping 10.2.0.1 source loopback0\nR1# ping 10.2.0.1 size 1500 df-bit')],
['Traceroute','It sends packets with TTL 1, 2, 3 and so on. Each router where the TTL ends answers. <code>* * *</code> does not always mean a fault, some routers just do not answer.'],
['Debug, with care','Debug shows live events and can overload the CPU. Limit it, and know how to stop it. In SSH you need <code>terminal monitor</code> to see it.',cli('R1# debug condition interface gi0/0\nR1# debug ip ospf adj\nR1# terminal monitor\nR1# undebug all')]],
w:'Before any debug in production: <code>show processes cpu sorted</code>. If the CPU is already high, do not start. Type <code>undebug all</code> in advance, so it is one arrow key away.',
q:[['Ping shows .!!!! to a host on the same LAN. Is something wrong?',['Probably not, ARP took the first one','Yes, 20% loss','Yes, a routing loop'],'Repeat it, and it should show five !'],
['Small pings work, large ones with df-bit do not. What do you suspect?',['MTU','DNS','STP'],'Typical with GRE and IPsec tunnels.'],
['How does traceroute find each router?',['It raises the TTL step by step','It reads the routing table of each router','It uses SNMP'],'Each router answers when the TTL ends.']],
k:['Test and debug safely on R1','R1','Ping 10.2.0.1 from Loopback0|ping 10.2.0.1 source loopback0','Ping 10.2.0.1 with 1500 bytes, no fragmenting|ping 10.2.0.1 size 1500 df-bit','Follow the path to 10.2.0.1|traceroute 10.2.0.1','Limit debugs to Gi0/0|debug condition interface gi0/0','Debug OSPF adjacencies|debug ip ospf adj','Stop all debugs|undebug all']});

add({ch:24,id:'snmp',n:'SNMP and syslog',x:'4.1',v:'do',r:'695-705',c:[
['SNMP: ask or be told','A server <b>asks</b> the device (UDP 161), or the device <b>reports</b> an event (UDP 162). The list of what can be asked is the <b>MIB</b>, and each item has an <b>OID</b>.'],
['Trap or inform','<b>Trap</b>: sent once, no confirmation. <b>Inform</b>: the server confirms, otherwise it is sent again.'],
['Versions',tbl([['Version','Security'],['v2c','Community in plain text'],['v3 noAuthNoPriv','User name only'],['v3 authNoPriv','Password checked, not encrypted'],['v3 authPriv','Password checked and encrypted']])+'<p>Use <b>authPriv</b>.</p>',],
['Syslog levels','Lower number is worse. If you set a level, you get it and <b>everything below it in number</b>.',tbl([['No.','Name'],['0','Emergency'],['1','Alert'],['2','Critical'],['3','Error'],['4','Warning'],['5','Notification'],['6','Informational'],['7','Debugging']])+'<p>Every Awesome Cisco Engineer Will Need Icecream Daily.</p>'],
['Read a message',cli('%LINK-3-UPDOWN: Interface Gi0/1, changed state to down')+'<p>LINK is the source, <b>3</b> is the level, UPDOWN is the type.</p>'+cli('R1(config)# logging host 10.0.0.50\nR1(config)# logging trap warnings\nR1(config)# logging buffered 64000')]],
w:'Local logs disappear at a reload. Send them to a server, so that after a crash you can still see the last message.',
q:[['logging trap 4 is set. Which levels are sent?',['0 to 4','Only 4','4 to 7'],'Lower number is more serious.'],
['Which SNMPv3 level encrypts?',['authPriv','authNoPriv','noAuthNoPriv'],'Priv means privacy.'],
['What makes an inform different from a trap?',['It is confirmed','It is encrypted','It uses TCP'],'Without an answer it is sent again.'],
['Which port receives traps?',['UDP 162','UDP 161','UDP 514'],'161 is for questions, 514 is syslog.']],
k:['Send logs to a server','R1','Log server 10.0.0.50|^logging host 10.0.0.50','Send warnings and worse|^logging trap warnings~^logging trap 4','Keep 64000 bytes of logs in memory|^logging buffered 64000','Show logs and settings|show logging']});

add({ch:24,id:'nflow',n:'Flexible NetFlow',x:'4.2',v:'do',r:'706-715',c:[
['Who talks to whom?','SNMP says: the link is 90% full. <b>NetFlow</b> says who fills it. A <b>flow</b> is a group of packets with the same source, destination, ports, protocol and so on.'],
['Four parts',tbl([['Part','Question'],['Flow record','What do I look at?'],['Flow exporter','Where do I send it?'],['Flow monitor','Joins record and exporter'],['Interface','Where do I listen?']])],
['match or collect','<b>match</b> fields are the key: a different value means a new flow. <b>collect</b> fields are extra information, such as bytes.'],
['Configure it',cli('R1(config)# flow record REC\nR1(config-flow-record)# match ipv4 source address\nR1(config-flow-record)# match ipv4 destination address\nR1(config-flow-record)# collect counter bytes long\nR1(config)# flow exporter EXP\nR1(config-flow-exporter)# destination 10.0.0.60\nR1(config-flow-exporter)# transport udp 2055\nR1(config)# flow monitor MON\nR1(config-flow-monitor)# record REC\nR1(config-flow-monitor)# exporter EXP\nR1(config)# interface gi0/0\nR1(config-if)# ip flow monitor MON input')],
['Check it',cli('R1# show flow monitor MON cache\nR1# show flow exporter statistics')]],
w:'"The internet is slow." Look at the top talkers in NetFlow first. Often it is one backup or one update, not the line.',
q:[['Which keyword makes a field part of the flow key?',['match','collect','record'],'collect only adds information.'],
['What joins a record and an exporter?',['Flow monitor','Flow cache','Flow sampler'],'The monitor then goes on the interface.'],
['What does NetFlow show that basic interface counters do not?',['Who is using the bandwidth','How full the link is','Whether the link is up'],'It shows conversations, not only totals.']],
k:['See who uses Gi0/0','R1','Create flow record REC|flow record REC','Key: source address|match ipv4 source address','Key: destination address|match ipv4 destination address','Also count bytes, long counter|collect counter bytes long','Create flow monitor MON|flow monitor MON','Use record REC|record REC','Open Gi0/0|interface gi0/0','Monitor incoming IPv4 traffic|ip flow monitor MON input','Show the flows|show flow monitor MON cache']});

add({ch:24,id:'span',n:'SPAN, RSPAN, ERSPAN',x:'4.3',v:'do',r:'716-723',c:[
['A copy of the traffic','You want to see packets in Wireshark. <b>SPAN</b> copies traffic from one port to the port where your laptop is.'],
['Three kinds',tbl([['Kind','The laptop is','Carried by'],['SPAN','On the same switch','Nothing'],['RSPAN','On another switch, same Layer 2','A special VLAN'],['ERSPAN','Anywhere, over Layer 3','GRE']])],
['Local SPAN',cli('SW1(config)# monitor session 1 source interface gi1/0/1 both\nSW1(config)# monitor session 1 destination interface gi1/0/9')+'<p>The destination port stops working as a normal port. Your laptop loses its network there.</p>'],
['RSPAN','The VLAN must be an RSPAN VLAN on <b>all</b> switches on the way and allowed on the trunks.',cli('SW1(config)# vlan 99\nSW1(config-vlan)# remote-span\nSW1(config)# monitor session 1 source interface gi1/0/1\nSW1(config)# monitor session 1 destination remote vlan 99\n\nSW2(config)# monitor session 1 source remote vlan 99\nSW2(config)# monitor session 1 destination interface gi1/0/9')],
['ERSPAN','Works on some platforms only. It needs an ERSPAN ID, a destination IP and an origin IP. Watch the bandwidth: a copy of a busy port can fill the WAN.']],
w:'Remove the session when you finish: <code>no monitor session 1</code>. A forgotten SPAN port is a favorite reason for "this port does not work".',
q:[['The analyzer is in another building, reached over Layer 3. What do you use?',['ERSPAN','RSPAN','Local SPAN'],'ERSPAN uses GRE, so it can be routed.'],
['What does RSPAN need?',['A special VLAN on every switch on the way','A GRE tunnel','A routed port'],'With the remote-span command.'],
['What happens to a SPAN destination port?',['It stops working as a normal port','It becomes a trunk','It is err-disabled'],'It only sends out the copy by default.']],
k:['Copy traffic from Gi1/0/1 to your laptop on Gi1/0/9','SW1','Session 1, source Gi1/0/1, both directions|^monitor session 1 source interface gi1/0/1 both','Session 1, destination Gi1/0/9|^monitor session 1 destination interface gi1/0/9','Check session 1|show monitor session 1']});

add({ch:24,id:'sla',n:'IP SLA',x:'4.4',v:'do',r:'724-727',c:[
['The router tests by itself','The link is up, but the internet behind it is dead. An interface cannot see that. <b>IP SLA</b> sends test traffic all the time and measures the answer.'],
['A simple ping test',cli('R1(config)# ip sla 1\nR1(config-ip-sla)# icmp-echo 198.51.100.1 source-interface gi0/0\nR1(config-ip-sla-echo)# frequency 10\nR1(config)# ip sla schedule 1 life forever start-time now')+'<p>Without <b>schedule</b> nothing runs. Everyone forgets it once.</p>'],
['Connect it to a route','<b>track</b> watches the test. The route exists only while the test is good. Then the floating route takes over.',cli('R1(config)# track 1 ip sla 1 reachability\nR1(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.1 track 1\nR1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1 200')],
['More than ping','It can also test HTTP, DNS, TCP connections and voice quality (UDP jitter). Jitter needs a <b>responder</b> on the other side: <code>ip sla responder</code>.'],
['Check it',cli('R1# show ip sla statistics\nLatest RTT: 12 milliseconds\nLatest operation return code: OK\n\nR1# show track 1\n  Reachability is Up')]],
w:'This is the classic way to do two internet lines in a small office. Test an address <b>beyond</b> the provider\'s router, and force the test out of the first line, or the test will follow the backup and lie to you.',
q:[['IP SLA is configured, but the statistics are empty. Why?',['There is no ip sla schedule','The frequency is too high','There is no responder for ping'],'Ping does not need a responder.'],
['What removes the static route when the test fails?',['Tracking','SNMP','PBR'],'track 1 on the route.'],
['Which test needs a responder on the other side?',['UDP jitter','ICMP echo','DNS'],'Any IP device answers a ping.']],
k:['Watch 198.51.100.1 and tie the default route to it','R1','Create IP SLA 1|ip sla 1','Ping 198.51.100.1 from Gi0/0|icmp-echo 198.51.100.1 source-interface gi0/0','Every 10 seconds|frequency 10','Start now, run forever|^ip sla schedule 1 life forever start-time now~^ip sla schedule 1 start-time now life forever','Track 1 watches whether SLA 1 is reachable|track 1 ip sla 1 reachability','Default route through 198.51.100.1, only while track 1 is up|^ip route 0.0.0.0 0.0.0.0 198.51.100.1 track 1','Show the results|show ip sla statistics']});

add({ch:24,id:'ai',n:'Catalyst Center and AI',x:'4.5, new in v1.2',v:'know',r:'657-660, 728-733 (AI part not in the book)',c:[
['One place for the whole network','<b>Catalyst Center</b> was called <b>DNA Center</b>, and the book uses the old name. You configure, watch and manage the campus there, not box by box.'],
['Four workflows',tbl([['Workflow','You do'],['Design','Sites, IP pools, settings, images'],['Policy','Who may talk to whom'],['Provision','Send it to the devices'],['Assurance','Is it healthy? Why not?']])+'<p>Also: finding devices, software updates, and new devices that configure themselves (<b>Plug and Play</b>).</p>'],
['Traditional workflow','<b>You</b> set the steps and the limits: tell me when CPU is over 80%. The same limit applies even where 80% is normal.'],
['AI-powered workflow','<b>AI Network Analytics</b> learns what is normal for <b>your</b> network. That is the <b>baseline</b>. It reports what is different from it, so there are fewer false alarms.',fig(150,`<path d="M20 100Q60 70 100 95T180 95T260 92L285 25L310 95T380 92" fill="none" stroke="${W}" stroke-width="3"/><path d="M20 62H380M20 122H380" stroke="${W}" stroke-dasharray="5 6" opacity=".5"/><circle cx="285" cy="28" r="9" fill="${H}"/>`+tx(205,24,'unusual')+tx(200,144,'normal range'),'A line inside its normal range with one unusual peak')],
['Tools with AI',tbl([['Tool','Helps with'],['AI Network Analytics','Baselines, unusual behavior, trends'],['Machine Reasoning Engine','Runs the checks an engineer would run'],['AI Assistant','Questions in normal language']])],
['You are still responsible','AI proposes, you check, then you apply. Sources: <a href="https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/ai-assistant-so.html">Cisco AI Assistant</a>, <a href="https://www.cisco.com/c/en/us/customer-success/video/webinar/ai-features-in-catalyst-center.html">AI Network Analytics</a>.']],
w:'In Assurance use the time slider. "It was slow yesterday at 10" is a question you can finally answer.',
q:[['What is a baseline?',['The learned normal behavior of your network','A limit typed by the administrator','A backup of the configuration'],'Problems are measured against what is normal for you.'],
['Main difference between traditional and AI monitoring?',['AI learns the limits, traditional uses fixed ones','AI needs no data from devices','Traditional cannot send alarms'],'Both need data from the devices.'],
['Which workflow sends the configuration to devices?',['Provision','Design','Assurance'],'Design prepares it, Provision sends it.'],
['What was Catalyst Center called before?',['DNA Center','vManage','ISE'],'vManage is now SD-WAN Manager.']]});

add({ch:25,id:'threat',n:'Security products',x:'5.4.a-c',v:'know',r:'738-756',c:[
['Before, during, after',tbl([['Phase','Goal'],['Before','Know what you have, close the gaps'],['During','Detect and block'],['After','Find how far it went, clean up']])],
['Who does what',tbl([['Product','One-line job'],['Talos','The team that researches threats and feeds the rest'],['Secure Firewall','Next-generation firewall'],['Secure Endpoint (AMP)','Protects PCs, also looks back in time'],['Malware Analytics (Threat Grid)','Opens suspicious files in a sandbox'],['Umbrella','Blocks bad sites at the DNS level'],['Secure Web Appliance','Web proxy'],['Secure Email','Email filter'],['Secure Network Analytics (Stealthwatch)','Finds strange behavior from NetFlow'],['ISE','Who and what may enter the network']])],
['Old or new firewall?',tbl([['Classic','Next generation'],['Looks at IP and port','Also at application and user'],['Remembers sessions (stateful)','Also has IPS, URL filter, malware check'],['','Can look inside encrypted traffic, if you set it']])],
['IDS or IPS','<b>IDS</b> watches a copy and warns. <b>IPS</b> stands in the way and blocks.'],
['Endpoint security','<b>EPP</b> prevents known threats, like antivirus. <b>EDR</b> watches behavior, finds what got through, and helps you isolate the PC.']],
w:'No single product is enough. If mail lets a bad link through, DNS may stop it. If DNS does not, the endpoint may. This is defense in depth.',
q:[['Which product uses NetFlow to find strange behavior?',['Secure Network Analytics','Umbrella','Secure Email'],'It used to be called Stealthwatch.'],
['Which product blocks a bad site before the connection starts, at DNS?',['Umbrella','Talos','ISE'],'If the name is not resolved, there is no connection.'],
['What does a next-generation firewall add?',['Application and user awareness','Stateful inspection','Filtering by port'],'Classic firewalls already do the other two.'],
['Difference between IPS and IDS?',['IPS blocks, IDS warns','IDS blocks, IPS warns','IPS works on endpoints only'],'P is for prevention, D is for detection.']]});

add({ch:25,id:'sgt',n:'TrustSec and MACsec',x:'5.4.d',v:'know',r:'766-775',c:[
['TrustSec: rules by group','ACLs with IP addresses become long and nobody understands them. <b>TrustSec</b> gives each user or device a group tag, <b>SGT</b> (16 bits). The rule says: Guests may not reach Servers. No IP addresses.'],
['Three steps',tbl([['Step','What happens'],['Classification','You get an SGT when you connect, from ISE or by static setting'],['Propagation','The tag travels: inline in the frame, or with SXP'],['Enforcement','At the exit, an SGACL permits or denies']])],
['Inline or SXP','<b>Inline</b>: the tag is in the frame, all devices on the way must support it. <b>SXP</b>: a TCP connection sends a list IP = SGT to devices that cannot read tags inline.'],
['MACsec: encrypt the cable','<b>MACsec</b> (802.1AE) encrypts at Layer 2, <b>hop by hop</b>. Each switch decrypts and encrypts again. It uses AES-GCM, and the keys come from MKA. Hardware does it at full speed.'],
['Compare',tbl([['','MACsec','IPsec'],['Layer','2','3'],['Path','Each link separately','End to end across networks'],['Typical use','Between switches, PC to switch','Between offices']])+'<p>PC to switch is <b>downlink</b> MACsec, switch to switch is <b>uplink</b> MACsec.</p>']],
w:'MACsec is worth it when your cable leaves your control, for example leased fiber between two buildings.',
q:[['Where is a TrustSec rule usually enforced?',['At the exit, close to the destination','At the entry, close to the user','Only in ISE'],'There both the source and destination group are known.'],
['What does SXP do?',['Sends IP to SGT lists to devices without inline support','Encrypts SGTs','Replaces ISE'],'It runs over TCP.'],
['Which statement about MACsec is true?',['It encrypts each link at Layer 2','It encrypts from PC to server end to end','It works only over the internet'],'Every switch on the way sees the clear frame.']]});

add({ch:26,id:'acl',n:'ACLs',x:'5.2.a',v:'do',r:'781-787',c:[
['Read top to bottom, stop at first match','The first line that matches decides. At the end there is an invisible <b>deny any</b>. So an ACL with only deny lines blocks everything.'],
['Standard or extended',tbl([['','Standard','Extended'],['Looks at','Source only','Source, destination, protocol, port'],['Numbers','1-99, 1300-1999','100-199, 2000-2699'],['Place it','Near the destination','Near the source']])],
['Wildcard mask','0 means must match, 255 means do not care. For /24 use 0.0.0.255. Quick math: 255.255.255.255 minus the mask. A /26 mask is .192, so the wildcard is 0.0.0.63.'],
['Named extended ACL','Line numbers let you insert a line later.',cli('R1(config)# ip access-list extended WEB\nR1(config-ext-nacl)# 10 permit tcp 10.1.1.0 0.0.0.255 host 10.2.0.10 eq 443\nR1(config-ext-nacl)# 20 deny ip any host 10.2.0.10\nR1(config-ext-nacl)# 30 permit ip any any\nR1(config)# interface gi0/1\nR1(config-if)# ip access-group WEB in')],
['Three places',tbl([['Type','Where'],['RACL','Routed interface or SVI'],['PACL','Layer 2 port, only in'],['VACL','Whole VLAN, both routed and inside the VLAN']])],
['Check it','The counters show which line works.',cli('R1# show access-lists WEB\n  10 permit tcp 10.1.1.0 0.0.0.255 host 10.2.0.10 eq 443 (152 matches)\n  20 deny ip any host 10.2.0.10 (3 matches)')]],
w:'You are about to put an ACL on a router far away? First type <code>reload in 10</code>. If you lock yourself out, it restarts with the old configuration. If all is well, <code>reload cancel</code>.',
q:[['An ACL has one line: deny ip host 10.1.1.5 any. What about everyone else?',['Blocked too, by the hidden deny','Allowed','Allowed only for TCP'],'Add permit ip any any.'],
['Wildcard for 255.255.255.240?',['0.0.0.15','0.0.0.240','0.0.0.16'],'255 - 240 = 15.'],
['Which ACL filters traffic between two PCs in the same VLAN?',['VACL','RACL on the SVI','A standard ACL on the router'],'That traffic never reaches the SVI. A PACL can also do it.'],
['Where do you place an extended ACL?',['Near the source','Near the destination','Always on the core'],'Unwanted traffic stops before it crosses the network.']],
k:['Only 10.1.1.0/24 may open HTTPS on 10.2.0.10','R1','Create extended ACL WEB|ip access-list extended WEB','Permit TCP from 10.1.1.0/24 to host 10.2.0.10, port 443|permit tcp 10.1.1.0 0.0.0.255 host 10.2.0.10 eq 443','Block everything else to host 10.2.0.10|deny ip any host 10.2.0.10','Permit the rest|permit ip any any','Open Gi0/1|interface gi0/1','Filter traffic that enters|ip access-group WEB in','Check the matches|show access-lists WEB']});

add({ch:26,id:'lines',n:'Device access and SSH',x:'5.1.a',v:'do',r:'788-802',c:[
['Doors to a device',tbl([['Line','Use'],['con 0','Cable, you are next to it'],['vty','SSH or Telnet over the network'],['aux 0','Old modem port, turn it off']])],
['Passwords','Use <b>secret</b>, never plain <b>password</b>. Type 7 can be read in a second, it only hides the text. Prefer type 8 or 9.',tbl([['Type','What it is'],['0','Plain text'],['7','Weak, reversible'],['5','MD5, old'],['8','SHA-256, good'],['9','scrypt, good']])],
['Users and levels','Level <b>1</b> can look, level <b>15</b> can do everything. Levels 2 to 14 you define.',cli('R1(config)# username admin privilege 15 algorithm-type scrypt secret S3cret!')],
['SSH, not Telnet','Telnet sends passwords as plain text. For SSH you need a host name, a domain name and RSA keys.',cli('R1(config)# ip domain-name lab.local\nR1(config)# crypto key generate rsa modulus 2048\nR1(config)# ip ssh version 2\nR1(config)# line vty 0 4\nR1(config-line)# login local\nR1(config-line)# transport input ssh\nR1(config-line)# exec-timeout 10 0\nR1(config-line)# access-class MGMT in')],
['login or login local','<code>login</code>: one password from the line. <code>login local</code>: user name and password from the local list. <code>no login</code>: no question at all, dangerous.']],
w:'Always keep your current session open while you change login settings, and test with a <b>second</b> one. Look at <code>line vty 5 15</code> too: people protect 0 4 and forget the rest.',
q:[['Which command on the vty lines asks for a local user name?',['login local','login','password cisco'],'login alone uses only the line password.'],
['What does access-class do?',['Limits which IPs may open a vty session','Filters all traffic through the router','Sets the privilege level'],'On an interface you use access-group.'],
['Which password type is the weakest here?',['7','8','9'],'Type 7 can be reversed at once.']],
k:['Allow only SSH with a local user','R1','Domain name lab.local|^ip domain-name lab.local~^ip domain name lab.local','User admin, level 15, secret S3cret|^username admin privilege 15 secret S3cret','RSA keys, 2048 bits|^crypto key generate rsa modulus 2048','Force SSH version 2|^ip ssh version 2','Open vty lines 0 to 4|line vty 0 4','Ask for a local user|login local','Allow only SSH|transport input ssh','Check SSH|show ip ssh']});

add({ch:26,id:'aaa',n:'AAA',x:'5.1.b',v:'do',r:'803-809',c:[
['Three questions',tbl([['A','Question'],['Authentication','Who are you?'],['Authorization','What may you do?'],['Accounting','What did you do?']])],
['TACACS+ or RADIUS',tbl([['','TACACS+','RADIUS'],['Port','TCP 49','UDP 1812, 1813'],['Encrypts','Whole message body','Only the password'],['AAA parts','Separate','Authentication and authorization together'],['Best for','Managing devices','Users who enter the network']])+'<p>TACACS+ can check <b>every command</b>.</p>'],
['Read a method list','Try TACACS+ first. If the server <b>does not answer</b>, use the local list. If the server says <b>no</b>, it is no: the local list is not tried.',cli('R1(config)# aaa authentication login default group tacacs+ local')],
['Configure it',cli('R1(config)# aaa new-model\nR1(config)# tacacs server ISE\nR1(config-server-tacacs)# address ipv4 10.0.0.70\nR1(config-server-tacacs)# key S3cret\nR1(config)# aaa authentication login default group tacacs+ local\nR1(config)# aaa authorization exec default group tacacs+ local')],
['default or a name','The <b>default</b> list applies to all lines by itself. A named list works only where you put it: <code>login authentication CONSOLE</code>.']],
w:'Create a local user with level 15 <b>before</b> you type <code>aaa new-model</code>. Otherwise you can lock yourself out at once.',
q:[['The method list is group tacacs+ local. The server answers: wrong password. What next?',['Access is denied','The local user list is tried','Access is allowed'],'Local is used only when the server does not answer.'],
['Which protocol can authorize each command?',['TACACS+','RADIUS','SNMPv3'],'That is why it is used to manage devices.'],
['What does RADIUS encrypt?',['Only the password','The whole message','Nothing'],'TACACS+ encrypts the whole body.']],
k:['Log in with TACACS+, local as backup','R1','Turn on AAA|^aaa new-model','Create TACACS+ server ISE|tacacs server ISE','Its address is 10.0.0.70|address ipv4 10.0.0.70','The key is S3cret|key S3cret','Default login: TACACS+ first, then local|^aaa authentication login default group tacacs+ local','Default exec authorization the same way|^aaa authorization exec default group tacacs+ local']});

add({ch:26,id:'copp',n:'CoPP',x:'5.2.b',v:'do',r:'817-822',c:[
['Protect the brain','User traffic goes through hardware. Traffic <b>to</b> the router (SSH, OSPF, BGP, ping) goes to the CPU. Flood the CPU, and neighbors drop. <b>CoPP</b> limits what reaches it.'],
['It is just QoS','Same three steps: class map, policy map, service policy. But applied to the <b>control plane</b>, not to an interface.',cli('R1(config)# ip access-list extended COPP-ICMP\nR1(config-ext-nacl)# permit icmp any any\nR1(config)# class-map match-all ICMP\nR1(config-cmap)# match access-group name COPP-ICMP\nR1(config)# policy-map COPP\nR1(config-pmap)# class ICMP\nR1(config-pmap-c)# police 32000 conform-action transmit exceed-action drop\nR1(config)# control-plane\nR1(config-cp)# service-policy input COPP')],
['permit does not mean allow','In this ACL <b>permit</b> means: this belongs to the class. <b>deny</b> means: not in this class. The policy decides what is dropped.'],
['Start softly','First set <code>exceed-action transmit</code> and only watch the counters. When you know the normal values, change it to drop. If you guess, you can cut off OSPF yourself.'],
['Check it',cli('R1# show policy-map control-plane input')+'<p>Look at conformed and exceeded in each class.</p>']],
w:'Other quick wins for hardening: <code>no ip http server</code>, turn off CDP toward providers, and <code>no service pad</code>.',
q:[['Where is the CoPP policy applied?',['Under control-plane','On each interface','On the vty lines'],'service-policy input under control-plane.'],
['A CoPP ACL has deny tcp any any eq 22. What does it do?',['Leaves SSH out of this class','Blocks SSH','Limits SSH to zero'],'The ACL only sorts traffic.'],
['Safest first step in production?',['Exceed action transmit, and watch','Drop everything unknown','Police OSPF to 8 kbps'],'Measure first, limit later.']],
k:['Limit ping to the router CPU','R1','Extended ACL COPP-ICMP|ip access-list extended COPP-ICMP','Select all ICMP|permit icmp any any','Class map ICMP, all conditions|class-map match-all ICMP','Match the named ACL|match access-group name COPP-ICMP','Policy map COPP|policy-map COPP','Add class ICMP|class ICMP','Police 32000, conform transmit, exceed drop|police 32000 conform-action transmit exceed-action drop','Open the control plane|control-plane','Apply the policy to incoming traffic|service-policy input COPP','Check the counters|show policy-map control-plane']});
