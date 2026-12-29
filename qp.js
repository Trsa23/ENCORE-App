// Pictures for questions, like the exhibits on the exam. QP[question key] = [picture for the question, picture after the answer or null, 1 = the picture replaces the text exhibit]
const QP={};(()=>{
const P=(k,a,b,r)=>k.split(' ').forEach(k=>QP[k]=[a,b,r]);
const two=(t,a,b,l,s='',l2)=>()=>net(l2?125:115,[[t,75,45,a],[t,325,45,b]],[[0,1,s,l||'']]);
const wires=(top,bot,l1,l2,s1='',s2='')=>()=>net(195,[['sw',200,38,top,{up:1}],['sw',200,150,bot]],[[0,1,s1,l1,{ax:-30,bx:-30,dx:-46,dy:4}],[0,1,s2,l2,{ax:30,bx:30,dx:46,dy:4}]]);
// square of four switches
const sq=(c,x='',n2='SW2',n3='SW3')=>()=>net(315,[['sw',200,42,'SW1 = root',{up:1}],['sw',60,155,n2],['sw',340,155,n3],['sw',200,275,'SW4']],[[0,1,c[0],'cost 4',{dx:-38,dy:-2}],[0,2,c[1],'cost 4',{dx:38,dy:-2}],[1,3,c[2],'cost 4',{dx:-38,dy:12}],[2,3,c[3],'cost 4',{dx:38,dy:12}]],[],x);
const low='SW2 / lower ID|SW2 / manji ID';
P('stp_u0',sq(['','','',''],'',low),sq(['hot','hot','hot','blk'],tag(136,280,'RP','green',36)+tag(268,280,'BLK','red',44),low),1);
P('stp_u1',sq(['','','hot','blk'],'',low),sq(['hot','hot','blk','hot'],tag(132,280,'BLK','red',44)+tag(264,280,'RP','green',36),low));
P('stp0',()=>net(195,[['sw',200,38,'SW1: 4096',{up:1}],['sw',75,140,'SW2: 32768 / lowest MAC|SW2: 32768 / najniža MAC'],['sw',325,140,'SW3: 61440']],[[0,1],[0,2],[1,2]]));
P('stp2',()=>net(150,[['sw',50,100,'SW3'],['sw',200,35,'SW2',{up:1}],['sw',350,100,'root']],[[0,2,'','1 Gbps',{dy:20}],[0,1,'','10 Gbps',{dx:-28}],[1,2,'','10 Gbps',{dx:28}]]));
P('guard_g0',wires('SW1','SW4','port 1','port 2','hot'));
P('stp_d0',wires('neighbor','this switch|ovaj svič','',''));
P('x36',wires('upstream switch','downstream switch','link 1','link 2'));
P('t27',wires('SW1 = root','SW2','link 1','link 2'));
P('guard_g2',()=>net(195,[['sw',85,38,'SW1',{up:1}],['sw',315,38,'SW2',{up:1}],['sw',200,150,'SW3']],[[0,1],[0,2,'hot','VLAN 20',{dx:-38,dy:4}],[1,2,'','',{dx:38,dy:4}]]));
P('dtp1',two('sw','SW1','SW2','desirable  -  auto'));P('dtp2',two('sw','SW1','SW2','trunk, nonegotiate  -  auto'));
P('dtp0 trunk_d0',two('sw','SW1','SW2','auto  -  auto'));P('x31',two('sw','SW1','SW2','auto  -  ?'));
P('ec1',()=>net(115,[['sw',75,45,'SW1: on'],['sw',325,45,'SW2: active']],[[0,1,'','',{ay:-8,by:-8}],[0,1,'','',{ay:8,by:8}]]));
P('ec_d0',()=>net(115,[['sw',75,45,'SW1: passive'],['sw',325,45,'SW2: passive']],[[0,1,'','',{ay:-8,by:-8}],[0,1,'','',{ay:8,by:8}]]));
P('ec_u1',()=>net(170,[['sw',60,80,'SW1'],['non',340,40,''],['non',340,120,'']],[[0,1,'','',{pa:'Gi1/0/1'}],[0,2,'','',{pa:'Gi1/0/2'}]],[],tag(330,40,'?')+tag(330,120,'?')),()=>net(190,[['sw',60,85,'SW1'],['sw',330,40,'0062.ec9d.c500'],['sw',330,130,'0081.c4ff.8b00']],[[0,1,'green','',{pa:'Gi1/0/1'}],[0,2,'red','',{pa:'Gi1/0/2'}]]));
P('trouble_j0',two('sw','SW2: 0 CRC','SW1: 9120 CRC','fiber|optika'),()=>net(115,[['sw',75,45,'SW2'],['sw',325,45,'SW1']],[[0,1,'red']],[[[0,1],'red',{d:3}]]));
P('gw0',()=>net(115,[['pc',40,45,'PC'],['sw',140,45,'SW'],['rt',250,45,'gateway'],['srv',355,45,'Server']],[[0,1],[1,2],[2,3]]));
P('vlan_u0 vlan_u1',()=>net(200,[['pc',45,45,'Ana / VLAN 10'],['pc',45,140,'PC / VLAN 10'],['sw',155,85,'SW2'],['l3',255,85,'CORE'],['srv',355,85,'Server / VLAN 20']],[[0,2],[1,2],[2,3,'','trunk'],[3,4]]));
P('vlan_j1',()=>net(125,[['pc',45,45,'PC'],['sw',150,45,'SW2'],['l3',250,45,'CORE'],['srv',355,45,'DHCP']],[[0,1,'','VLAN 10'],[1,2],[2,3,'','VLAN 99']]));
// OSPF
P('ospfnet0',two('rt','R1 / prio 1, RID 9.9.9.9','R2 / prio 10, RID 1.1.1.1','','',1));P('x45',two('rt','R1 (DR) / prio 1','R2 / prio 200','','',1));
const os=(a,b,c,d,e)=>()=>net(225,[['rt',45,105,'R1'],['rt',200,40,'R2',{up:1}],['rt',200,175,'R3'],['rt',355,105,'R4']],[[0,1,a,'5',{dx:-8}],[0,2,b,'1',{dx:-10,dy:22}],[2,1,c,'2',{dx:16,dy:5}],[1,3,d,'1',{dx:8}],[2,3,e,'10',{dx:12,dy:22}]]);
P('ospf_u0',os('','','','',''),os('','hot','hot','hot',''),1);
P('ospf_u1',()=>net(115,[['rt',50,45,'R1'],['sw',200,45,'provider'],['rt',350,45,'R2']],[[0,1],[1,2,'red']]));
P('ospf_d1 t33',two('rt','R1: Gi0/0','R2: Gi0/0','10.0.12.0/24'));
P('ospfsum_k2',()=>net(115,[['rt',50,45,'R2'],['rt',200,45,'R3: filter in'],['rt',350,45,'R4']],[[0,1],[1,2]]));
P('eigrp_k0',two('rt','R1: eigrp 100','R2: eigrp 200'));
P('lsa_u0',()=>net(115,[['cloud',70,45,'900 routes|900 ruta',{in:'area 0'}],['rt',210,45,'ABR'],['rt',345,45,'branch|filijala']],[[0,1],[1,2,'','uplink']]));
// BGP
const isp=(l1='',l2='',s1='',s2='')=>()=>net(195,[['cloud',85,35,'',{in:'ISP1'}],['cloud',315,35,'',{in:'ISP2'}],['rt',85,140,'R1'],['rt',315,140,'R2']],[[0,2,s1,l1,{dx:38,dy:4}],[1,3,s2,l2,{dx:-38,dy:4}],[2,3,'','my AS|moj AS']]);
P('best_u0',isp('fast|brz','slow|spor'),()=>net(195,[['cloud',85,35,'',{in:'ISP1'}],['cloud',315,35,'',{in:'ISP2'}],['rt',85,140,'R1'],['rt',315,140,'R2']],[[0,2,'green'],[1,3,'','prepend',{dx:-40,dy:4}],[2,3]],[[[0,2],'green',{d:3}]]));
P('best_u1 best_k1 x56 t28',isp());
P('bgp_u0 bgpcfg_k3',()=>net(120,[['cloud',60,45,'',{in:'ISP1'}],['rt',210,45,'border|ivični'],['rt',350,45,'inner|unutrašnji']],[[0,1,'','eBGP'],[1,2,'','iBGP']]));
P('bgp_d2',()=>net(120,[['cloud',40,45,'',{in:'eBGP'}],['rt',140,45,'R1'],['rt',245,45,'R2'],['rt',350,45,'R3']],[[0,1],[1,2,'','iBGP'],[2,3,'','iBGP']]),()=>net(120,[['cloud',40,45,'',{in:'eBGP'}],['rt',140,45,'R1'],['rt',245,45,'R2'],['rt',350,45,'R3']],[[0,1,'hot'],[1,2,'hot'],[2,3,'red']]));
P('bgp_d0',two('rt','R1, AS 65100 / Lo 1.1.1.1','R2, AS 65200 / Lo 2.2.2.2','eBGP','',1));
// HSRP and friends
const fh=(a,b,up='',v='')=>()=>net(265,[['cloud',200,30,'',{in:'internet'}],['rt',80,110,a],['rt',320,110,b],['sw',200,170,'SW'],['pc',200,225,v||'PC']],[[0,1,up],[0,2],[1,3],[2,3],[3,4]]);
P('fhrp3',fh('R1 active: 110 / decrement 5','R2: 100 / preempt','red'));
P('fhrp_d0 t35',fh('R1 active / 110 → 90','R2: 100','red'));
P('x60',fh('R1 active: 120 / decrement 15','R2: 100 / preempt','red'));
P('fhrp0',fh('R1: 110','R2: 100 / active'));P('fhrp_k0',fh('R1: 110','R2: 100 / active'));
P('fhrp_u1',fh('CORE1: 110','CORE2: 100'));
P('fhrp_u0',()=>net(195,[['l3',85,40,'CORE1',{up:1}],['l3',315,40,'CORE2',{up:1}],['sw',200,145,'SW2']],[[0,1,'','trunk'],[0,2],[1,2]]));
P('fhrp_g2',two('l3','SW2: VRRP v3','SW3: VRRP v2'));
P('pim_g1',()=>net(170,[['rt',85,40,'R1: 10.1.1.1'],['rt',315,40,'R2: 10.1.1.2'],['sw',200,120,'LAN']],[[0,2],[1,2]]));
// tunnels
const gre=()=>net(165,[['pc',30,60,'LAN 1'],['rt',110,60,'R1'],['cloud',200,60,'',{in:'internet'}],['rt',290,60,'R2'],['pc',370,60,'LAN 2']],[[0,1],[1,2],[2,3],[3,4]],[],`<path d="M110 100V132H290V100" stroke="${O}" stroke-width="4" stroke-dasharray="7 6" fill="none"/>`+tt(200,152,'Tunnel',{z:14}));
P('gre0 ipsec_d1 x21 gre1',gre);
P('ipsec_g1 path_g3',()=>net(130,[['pc',30,45,''],['rt',110,45,'A / 10.1.0.0/16'],['cloud',200,45,'',{in:'internet'}],['rt',290,45,'B / 10.2.0.0/16'],['pc',370,45,'']],[[0,1],[1,2],[2,3],[3,4]]));
P('path_u2',()=>net(200,[['pc',35,95,'Ana'],['rt',120,95,'R1'],['fw',210,40,'FW1',{up:0}],['fw',210,140,'FW2'],['srv',345,95,'Server']],[[0,1],[1,2],[1,3],[2,4],[3,4]]),()=>net(200,[['pc',35,95,'Ana'],['rt',120,95,'R1'],['fw',210,40,'FW1'],['fw',210,140,'FW2'],['srv',345,95,'Server']],[[0,1],[1,2,'hot'],[1,3,'red'],[2,4,'hot'],[3,4,'red']],[[[0,1,2,4],'hot',{d:3}],[[4,3],'red',{d:2}]]));
P('path_g4',()=>net(190,[['pc',35,40,'Ana'],['pc',35,125,'Marko'],['rt',140,85,'R1'],['rt',280,85,'R2'],['srv',365,85,'']],[[0,2],[1,2],[2,3,'','1',{ay:-10,by:-10}],[2,3,'','2',{ay:10,by:10,dy:24}],[3,4]]));
P('nat1',()=>net(120,[['pc',35,45,'10.1.1.10'],['rt',145,45,'R1: NAT'],['cloud',262,45,'',{in:'internet'}],['srv',365,45,'Server']],[[0,1],[1,2],[2,3]]));
P('nat_d1 nat_g1',()=>net(120,[['pc',35,45,'inside'],['rt',145,45,'R1: NAT'],['cloud',262,45,'',{in:'internet'}],['srv',365,45,'outside']],[[0,1],[1,2],[2,3]]));
P('vrf_g0',()=>net(120,[['usr',45,45,'RED / 10.8.0.0'],['rt',200,45,'R1'],['cloud',345,45,'global',{in:'internet'}]],[[0,1,'','',{pb:'Gi0/0.10'}],[1,2,'','',{pa:'Gi0/0'}]]));
P('vxlan_g0',()=>net(125,[['pc',35,45,'Ana / VLAN 10'],['l3',130,45,'SW 1'],['cloud',205,45,'',{in:'underlay'}],['l3',280,45,'SW 7'],['srv',365,45,'printer / VLAN 20']],[[0,1],[1,2],[2,3],[3,4]]));
P('x72',()=>net(115,[['pc',35,45,''],['sw',130,45,'SW1'],['sw',270,45,'SW2'],['srv',365,45,'analyzer']],[[0,1,'','',{pb:'Gi1/0/1'}],[1,2,'','VLAN 99'],[2,3,'','',{pa:'Gi1/0/9'}]]));
P('span0 span_g0',()=>net(115,[['pc',35,45,'source|izvor'],['sw',130,45,'SW1'],['cloud',235,45,'',{in:'Layer 3'}],['srv',350,45,'analyzer']],[[0,1],[1,2],[2,3]]));
})();
// question picture + text exhibit; done = after the answer
const qpic=(k,x,done)=>{const p=QP[k];return p?((done&&p[1])||p[0])()+(p[2]?'':x||''):x||''};
