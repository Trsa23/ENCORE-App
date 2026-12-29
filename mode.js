// Where a command is typed: every command gets its prompt, the place in words, and the command that opens that menu.
// CMODE[number in DICT] = key of MD. Everything that is not listed is typed in global configuration or, for show and similar, after enable.
const MD={
E:['#','Right after <b>enable</b>, not in configuration.','Odmah posle <b>enable</b>, ne u podešavanju.'],
G:['(config)#','In global configuration, for the <b>whole device</b>.','U globalnom podešavanju, važi za <b>ceo uređaj</b>.','configure terminal'],
I:['(config-if)#','Only for <b>that one port</b>.','Važi <b>samo za taj port</b>.','interface gi1/0/5'],
IR:['(config-if)#','Only for <b>that one port</b>.','Važi <b>samo za taj port</b>.','interface gi0/0'],
S:['(config-subif)#','Only for <b>that part of the port</b>.','Važi <b>samo za taj deo porta</b>.','interface gi0/0.10'],
P:['(config-if)#','Only for <b>that bundle</b>.','Važi <b>samo za taj bundle</b>.','interface port-channel 1'],
T:['(config-if)#','Only for <b>that tunnel</b>.','Važi <b>samo za taj tunel</b>.','interface tunnel 100'],
V10:['(config-if)#','On the <b>gateway of the VLAN</b> (SVI).','Na <b>gateway-u VLAN-a</b> (SVI).','interface vlan 10'],
V20:['(config-if)#','On the <b>gateway of the VLAN</b> (SVI).','Na <b>gateway-u VLAN-a</b> (SVI).','interface vlan 20'],
V30:['(config-if)#','On the <b>gateway of the VLAN</b> (SVI).','Na <b>gateway-u VLAN-a</b> (SVI).','interface vlan 30'],
VR:['(config-if-vrrp)#','In the menu of the <b>VRRP group</b>.','U meniju <b>VRRP grupe</b>.','vrrp 20 address-family ipv4'],
VL:['(config-vlan)#','In the menu of <b>that VLAN</b>.','U meniju <b>tog VLAN-a</b>.','vlan 99'],
L:['(config-line)#','On the <b>doors for remote login</b> (vty).','Na <b>vratima za prijavu sa daljine</b> (vty).','line vty 0 4'],
LC:['(config-line)#','On the <b>console</b>.','Na <b>konzoli</b>.','line con 0'],
LA:['(config-line)#','On the <b>aux port</b>.','Na <b>aux portu</b>.','line aux 0'],
CP:['(config-cp)#','In front of the <b>CPU</b>.','Ispred <b>CPU-a</b>.','control-plane'],
RG:['(config-route-map)#','In a step of the <b>route map</b>.','U koraku <b>route mape</b>.','route-map GUEST permit 10'],
RI:['(config-route-map)#','In a step of the <b>route map</b>.','U koraku <b>route mape</b>.','route-map IN permit 10'],
VF:['(config-vrf)#','In the menu of the <b>VRF</b>.','U meniju <b>VRF-a</b>.','vrf definition RED'],
E1:['(config-router)#','In the menu of <b>EIGRP</b>.','U meniju <b>EIGRP-a</b>.','router eigrp 100'],
O:['(config-router)#','In the menu of <b>OSPF</b>.','U meniju <b>OSPF-a</b>.','router ospf 1'],
O3:['(config-router)#','In the menu of <b>OSPFv3</b>.','U meniju <b>OSPFv3</b>.','router ospfv3 1'],
O6:['(config-router-af)#','In the menu of OSPFv3, in the part for <b>IPv6</b>.','U meniju OSPFv3, u delu za <b>IPv6</b>.','address-family ipv6 unicast'],
B:['(config-router)#','In the menu of <b>BGP</b>.','U meniju <b>BGP-a</b>.','router bgp 65001'],
B4:['(config-router-af)#','In the menu of BGP, in the part for <b>IPv4</b>.','U meniju BGP-a, u delu za <b>IPv4</b>.','address-family ipv4'],
B6:['(config-router-af)#','In the menu of BGP, in the part for <b>IPv6</b>.','U meniju BGP-a, u delu za <b>IPv6</b>.','address-family ipv6'],
C:['(config-cmap)#','In the menu of the <b>class map</b>.','U meniju <b>class mape</b>.','class-map match-any VOICE'],
M:['(config-pmap)#','In the menu of the <b>policy map</b>.','U meniju <b>policy mape</b>.','policy-map WAN'],
MC:['(config-pmap-c)#','In the policy map, <b>inside a class</b>.','U policy mapi, <b>unutar klase</b>.','class VOICE'],
MD:['(config-pmap-c)#','In the policy map, <b>inside a class</b>.','U policy mapi, <b>unutar klase</b>.','class class-default'],
K1:['(config-isakmp)#','In the offer for <b>phase 1</b>.','U ponudi za <b>fazu 1</b>.','crypto isakmp policy 10'],
K2:['(cfg-crypto-trans)#','In the menu of the <b>transform set</b>.','U meniju <b>transform set-a</b>.','crypto ipsec transform-set TS esp-aes 256 esp-sha256-hmac'],
K3:['(ipsec-profile)#','In the menu of the <b>IPsec profile</b>.','U meniju <b>IPsec profila</b>.','crypto ipsec profile PROF'],
K4:['(config-crypto-map)#','In the menu of the <b>crypto map</b>.','U meniju <b>crypto mape</b>.','crypto map VPN 10 ipsec-isakmp'],
F1:['(config-flow-record)#','In the menu of the <b>flow record</b>.','U meniju <b>flow record-a</b>.','flow record REC'],
F2:['(config-flow-exporter)#','In the menu of the <b>exporter</b>.','U meniju <b>exporter-a</b>.','flow exporter EXP'],
F3:['(config-flow-monitor)#','In the menu of the <b>monitor</b>.','U meniju <b>monitora</b>.','flow monitor MON'],
A1:['(config-ip-sla)#','In the menu of the <b>test</b>.','U meniju <b>testa</b>.','ip sla 1'],
A2:['(config-ip-sla-echo)#','In the menu of the <b>test</b>, after its kind.','U meniju <b>testa</b>, posle vrste testa.','icmp-echo 8.8.8.8 source-interface gi0/0'],
N:['(config-ext-nacl)#','In the menu of the <b>ACL</b>.','U meniju <b>ACL-a</b>.','ip access-list extended WEB'],
AP:['(config-applet)#','In the menu of the <b>applet</b>.','U meniju <b>appleta</b>.','event manager applet LO0'],
D:['(dhcp-config)#','In the menu of the <b>DHCP pool</b>.','U meniju <b>DHCP pool-a</b>.','ip dhcp pool USERS'],
GO:['(config)#','In global configuration. It <b>opens a new menu</b>.','U globalnom podešavanju. <b>Otvara novi meni</b>.','configure terminal'],
AR:['(config-archive)#','In the menu for <b>copies</b>.','U meniju za <b>kopije</b>.','archive']};
const CMODE={};
Object.entries({I:'10-16 19-21 37 39 40 42 43 49 51 52 56 62 63 74-79 83 84 474 566-568 570 571 578 579 582 594 596 598 605 606 608 610 619-625 627',
IR:'113 119 128 129 136 137 141-146 149 177-179 242 244 254 255 276 294 336 337 374 414 439 444 480 482 519 525-530 633 635 636',
S:'18',P:'80 81 609',T:'348-355 368 369',V10:'307-315 600',V20:'322-324 326',V30:'329-334',VR:'327',VL:'454',L:'481 496-499',LC:'406',LA:'500',CP:'523',
RG:'110-112',RI:'221-231',VF:'118',E1:'125-127',O:'133-135 138 139 147 148 150-153 161-166 380 634 637 638',O3:'175 176',O6:'180',
B:'185-194 196 198-200 202 232-238',B4:'195',B6:'201',C:'269-275',M:'279',MC:'280-291',MD:'292 293',K1:'358-361',K2:'365',K3:'367',K4:'372 373',
F1:'429 430',F2:'432-434',F3:'436-438',A1:'460-462',A2:'463',N:'478 632',AP:'542-549',D:'612-615',AR:'640-642'}).forEach(([k,v])=>v.split(' ').forEach(r=>{const[a,b]=r.split('-');for(let i=+a;i<=+(b||a);i++)CMODE[i]=k}));
DICT.forEach((r,i)=>CMODE[i]??=/^(show|clear|debug|undebug|ping|traceroute|test|copy|reload|terminal monitor|configure|redundancy|switch 1|vtp primary|event manager run|guestshell|tclsh|more|dir|verify)\b/.test(r[1])?'E':/^(interface|router|route-map|vrf definition|class-map|policy-map|crypto isakmp policy|crypto ipsec|crypto map|flow |archive|ip flow-top|ip sla \d+$|ip access-list [es]|ipv6 access-list|mac access-list|vlan access-map|tacacs server|aaa group|zone security|zone-pair|control-plane|event manager applet|vlan \d+$|spanning-tree mst configuration|time-range|ip dhcp pool|mka policy|monitor session \d type)/.test(r[1])?'GO':'G');
const SWL=/^(vlan|mac|trunk|gw|stp|rstp|guard|mst|dtp|ec|trouble_j)/;
// the block that is shown: prompt + command, and below it where that is
const cmHtml=(i,sr)=>{const r=DICT[i],m=MD[CMODE[i]],e=x=>x.replace(/</g,'&lt;').replace(/@/g,'&#64;'),dev=(SWL.test(r[4])||/^(sdm|monitor session|vlan|lldp|ptp)/.test(r[1]))&&!/^(S|IR)$/.test(CMODE[i])?'SW1':'R1';
 return`<div class="ct"><span>${dev}${m[0]}</span> <code>${e(r[1])}</code></div><p class="pl">${m[sr?2:1]}${m[3]?` ${sr?'Pre nje':'Before it'}: <kbd>${e(m[3])}</kbd>`:''}</p>`};
DICT.forEach((r,i)=>{const l=L.find(l=>l.id==r[4]),c=`<code>${r[1].replace(/</g,'&lt;').replace(/@/g,'&#64;')}</code>`;
 [l.c,SR[l.id].c].forEach((C,z)=>C.forEach(k=>{k[1]=k[1].split('<div>'+c+'<p>').join('<div>'+cmHtml(i,z)+'<p>')}))});
