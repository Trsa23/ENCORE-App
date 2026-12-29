// Words on the card. Under every card the app lists the terms it finds in the text, with the full name and one plain sentence.
// Term/other spelling|full name|EN|SR   * = a basic word, shown only in the first two chapters   ~ = any ending
const WORDS=[];
`
*MAC|Media Access Control address|The number burned into a network card. The switch works with it.|Broj upisan u mrežnu karticu. Sa njim radi svič.
*IP|Internet Protocol|The address by which a packet is delivered from network to network. The router works with it.|Adresa po kojoj paket putuje od mreže do mreže. Sa njom radi ruter.
*VLAN|Virtual LAN|One switch divided into several separate networks.|Jedan svič podeljen na više odvojenih mreža.
LAN|Local Area Network|The network in one office or building.|Mreža u jednoj kancelariji ili zgradi.
*CPU|Central Processing Unit|The brain of the device: can do anything, but one thing at a time.|Mozak uređaja: ume sve, ali jedno po jedno.
ARP|Address Resolution Protocol|I know your IP, tell me your MAC.|Znam tvoj IP, reci mi svoju MAC.
broadcast~|-|A message to everybody in the VLAN.|Poruka svima u VLAN-u.
unicast~|-|A message to exactly one.|Poruka tačno jednome.
multicast~|-|A message only to those who signed up for the group.|Poruka samo onima koji su se prijavili za grupu.
flooding|-|The switch does not know where the address is, so it sends to all ports.|Svič ne zna gde je adresa, pa šalje na sve portove.
uplink~|-|The cable toward the bigger switch or the provider.|Kabl ka većem sviču ili provajderu.
native VLAN|-|The one VLAN that passes a trunk without a tag.|Jedini VLAN koji kroz trunk ide bez taga.
SVI|Switched Virtual Interface|A virtual port of the switch in a VLAN, the gateway for that VLAN.|Virtuelni port sviča u VLAN-u, gateway za taj VLAN.
default gateway/gateway~|-|The router to which you give everything that is not for your own network.|Ruter kome daš sve što nije za tvoju mrežu.
TTL|Time To Live|How many routers a packet may still pass. At 0 it is thrown away, so it does not circle forever.|Kroz koliko rutera paket još sme. Na 0 se baca, da ne bi kružio zauvek.
CAM|Content Addressable Memory|Fast memory for exact values: the MAC table.|Brza memorija za tačne vrednosti: MAC tabela.
TCAM|Ternary CAM|Fast memory that also knows "does not matter": routes, ACL, QoS.|Brza memorija koja zna i za "svejedno": rute, ACL, QoS.
VMR|Value, Mask, Result|How one row in TCAM looks: what I compare, what matters, what I do.|Kako izgleda red u TCAM-u: šta poredim, šta je važno, šta radim.
CEF|Cisco Express Forwarding|Answers prepared in advance, so packets go out quickly.|Unapred pripremljeni odgovori, da paketi idu brzo.
dCEF|Distributed CEF|Each line card has its own copy and decides alone.|Svaka line card (kartica sa portovima) ima svoju kopiju i sama odlučuje.
FIB|Forwarding Information Base|A short copy of the routing table, ready for forwarding.|Kratka kopija tabele rutiranja, spremna za slanje.
RIB|Routing Information Base|The routing table, what you see with show ip route.|Tabela rutiranja, ono što vidiš sa show ip route.
adjacency|-|A neighbor and his ready MAC header. (In OSPF: neighbors with the same map.)|Neighbor i njegov gotov MAC header. (U OSPF-u: neighbor-i sa istom mapom.)
ASIC|Application-Specific Integrated Circuit|A chip that does one job, extremely fast.|Čip koji radi samo jedan posao, strašno brzo.
NPU|Network Processing Unit|A chip for networking that can learn new things through software. Slower than an ASIC.|Čip za mrežu koji kroz softver može da nauči novo. Sporiji od ASIC-a.
UADP|Unified Access Data Plane|The name of the Cisco ASIC in Catalyst 9000 switches.|Ime Cisco ASIC-a u Catalyst 9000 svičevima.
SDM|Switching Database Manager|The template that divides the fast memory: more for MAC or more for routes.|Template koji deli brzu memoriju: više za MAC ili više za rute.
punted|-|The hardware could not solve the packet and handed it to the CPU.|Hardver nije umeo da reši paket i predao ga je CPU-u.
control plane|-|The brain: calculates routes and talks to neighbors.|Mozak: računa rute i priča sa neighbor-ima.
data plane|-|The hands: only pass packets on.|Ruke: samo prosleđuju pakete.
CRC|Cyclic Redundancy Check|A check number at the end of the frame. If it is wrong, the frame was damaged: cable or duplex.|Kontrolni broj na kraju frejma. Ako ne valja, frejm je oštećen: kabl ili duplex.
full duplex|-|Both sides talk at the same time, like on the phone.|Obe strane pričaju istovremeno, kao telefonom.
half duplex|-|One talks, the other waits, like on a walkie-talkie.|Jedan priča, drugi čeka, kao na toki-vokiju.
OUI|Organizationally Unique Identifier|The first half of the MAC: who made the card.|Prva polovina MAC adrese: ko je napravio karticu.
TPID|Tag Protocol Identifier|The first 16 bits of the tag: attention, here comes a VLAN tag.|Prvih 16 bita taga: pazi, ovde ide VLAN tag.
PCP|Priority Code Point|3 bits of priority in the VLAN tag, the same as CoS.|3 bita priority-ja u VLAN tagu, isto što i CoS.
DEI|Drop Eligible Indicator|One bit: me you may drop first.|Jedan bit: mene smeš prvog da baciš.
SLAAC|Stateless Address Autoconfiguration|An IPv6 computer makes its own address, without DHCP.|IPv6 računar sam napravi svoju adresu, bez DHCP-a.
EUI-64|Extended Unique Identifier|The second half of an IPv6 address made from the MAC.|Druga polovina IPv6 adrese napravljena od MAC adrese.
ND|Neighbor Discovery|IPv6 instead of ARP.|IPv6 umesto ARP-a.
DHCP|Dynamic Host Configuration Protocol|The server that gives computers addresses.|Server koji računarima deli adrese.
DNS|Domain Name System|Turns a name into an IP address. A phone book.|Pretvara ime u IP adresu. Telefonski imenik.
STP|Spanning Tree Protocol|Closes one link so that there is no loop between switches.|Zatvori jedan link da ne bude loop-a među svičevima.
RSTP|Rapid STP|The same, but it agrees in a second.|Isto to, ali se dogovori za sekund.
PVST/PVST+|Per-VLAN Spanning Tree|Cisco: a separate tree for each VLAN.|Cisco: poseban tree za svaki VLAN.
BPDU|Bridge Protocol Data Unit|The message with which switches talk about STP.|Poruka kojom svičevi pričaju o STP-u.
TCN|Topology Change Notification|A message: something changed, forget the old MAC addresses.|Poruka: nešto se promenilo, zaboravite stare MAC adrese.
root bridge/root|-|The switch from which the whole tree is measured.|Svič od kog se meri ceo tree.
PortFast|-|The port to a computer works at once, without waiting for STP.|Port ka računaru radi odmah, ne čeka STP.
UDLD|Unidirectional Link Detection|Finds a fiber that works in only one direction.|Nalazi optiku koja radi samo u jednom smeru.
err-disabled|-|The switch closed the port itself to protect the network.|Svič je sam zatvorio port da zaštiti mrežu.
MACFLAP|-|The same MAC jumps between two ports. Usually a loop.|Ista MAC skače između dva porta. Obično loop.
PVID|Port VLAN ID|The native VLAN of the port.|Native VLAN na tom portu.
MST|Multiple Spanning Tree|One tree for a whole group of VLANs.|Jedan tree za celu grupu VLAN-ova.
MSTI|MST Instance|One group of VLANs with its own tree.|Jedna grupa VLAN-ova sa svojim tree-om.
IST|Internal Spanning Tree|Instance 0. It speaks for the region.|Instanca 0. Govori u ime regiona.
CST|Common Spanning Tree|One tree between regions and old switches.|Jedan tree između regiona i starih svičeva.
CIST|Common and Internal Spanning Tree|IST and CST together.|IST i CST zajedno.
DTP|Dynamic Trunking Protocol|Cisco switches agree by themselves whether the link is a trunk.|Cisco svičevi se sami dogovore da li je link trunk.
VTP|VLAN Trunking Protocol|Copies the list of VLANs to other switches.|Kopira spisak VLAN-ova na druge svičeve.
EtherChannel|-|Several cables tied into one link.|Više kablova vezanih u jedan link.
LACP|Link Aggregation Control Protocol|The standard way for two sides to agree on an EtherChannel.|Standardan način da se dve strane dogovore za EtherChannel.
PAgP|Port Aggregation Protocol|The same, but only Cisco.|Isto to, ali samo Cisco.
NIC|Network Interface Card|A network card.|Mrežna kartica.
hash~|-|A calculation that always gives the same short result for the same data.|Računica koja za iste podatke uvek da isti kratak rezultat.
CDP|Cisco Discovery Protocol|Who is on the other end of the cable. Cisco only.|Ko je na drugom kraju kabla. Samo Cisco.
LLDP|Link Layer Discovery Protocol|The same, for all manufacturers.|Isto to, za sve proizvođače.
PoE|Power over Ethernet|A phone or camera gets electricity through the network cable.|Telefon ili kamera dobija struju kroz mrežni kabl.
AD|Administrative Distance|Which protocol is trusted more. Smaller is better.|Kom protokolu se više veruje. Manji broj je bolji.
next hop|-|The first next router to which the packet is handed.|Prvi sledeći ruter kome se predaje paket.
prefix~/prefiks~|-|A network with its mask, for example 10.1.0.0/16.|Mreža sa maskom, na primer 10.1.0.0/16.
loopback~|-|A virtual port that is always up, so it is good as the name of the router.|Virtuelni port koji je uvek podignut, pa je dobar kao ime rutera.
wildcard|-|A reversed mask: 0 = must match, 255 = does not matter.|Obrnuta maska: 0 = mora da se poklopi, 255 = svejedno.
ECMP|Equal-Cost Multipath|Two equally good routes, both are used.|Dva jednako dobra puta, koriste se oba.
IGP|Interior Gateway Protocol|Routing inside one company: OSPF, EIGRP.|Rutiranje unutar jedne firme: OSPF, EIGRP.
EGP|Exterior Gateway Protocol|Routing between companies: BGP.|Rutiranje između firmi: BGP.
RIP|Routing Information Protocol|An old protocol that only counts routers on the way.|Star protokol koji samo broji rutere na putu.
IS-IS|Intermediate System to Intermediate System|A protocol similar to OSPF, used by providers and SD-Access.|Protokol sličan OSPF-u, koriste ga provajderi i SD-Access.
PBR|Policy-Based Routing|The route is chosen by who sends, not only by where it goes.|Put se bira po tome ko šalje, a ne samo kuda ide.
VRF|Virtual Routing and Forwarding|Several separate routing tables in one router.|Više odvojenih tabela rutiranja u jednom ruteru.
MPLS|Multiprotocol Label Switching|The private network of a provider that connects your branches.|Privatna mreža provajdera koja spaja tvoje filijale.
Null0|-|A trash can: what goes there is thrown away.|Korpa za smeće: što tu ode, baca se.
VLSM|Variable Length Subnet Mask|Networks of different sizes in the same company.|Mreže različitih veličina u istoj firmi.
EIGRP|Enhanced Interior Gateway Routing Protocol|The Cisco protocol that always keeps a plan B.|Cisco protokol koji uvek ima plan B.
DUAL|Diffusing Update Algorithm|The calculation in EIGRP that finds a route without a loop.|Računica u EIGRP-u koja nalazi put bez loop-a.
FD|Feasible Distance|My best metric to the network.|Moja najbolja metrika do mreže.
RD|Reported Distance|How far the network is from the neighbor. (With a VRF: route distinguisher, a prefix that makes an address unique.)|Koliko je mreža daleko od neighbor-a. (Kod VRF-a: route distinguisher, predbroj koji adresu čini jedinstvenom.)
OSPF|Open Shortest Path First|Every router has the whole map and calculates the route alone.|Svaki ruter ima celu mapu i sam računa put.
SPF|Shortest Path First|The calculation (Dijkstra) that finds the shortest route on the map.|Računica (Dijkstra) koja na mapi nađe najkraći put.
LSA|Link State Advertisement|One page of the OSPF map.|Jedan list OSPF mape.
LSDB|Link State Database|All the pages together: the whole map.|Svi listovi zajedno: cela mapa.
ABR|Area Border Router|A router on the border of two areas.|Ruter na granici dve area.
ASBR|Autonomous System Boundary Router|The router that brings foreign routes into OSPF.|Ruter koji u OSPF unosi tuđe rute.
DR|Designated Router|The class president: everybody exchanges the map with him.|Predsednik razreda: svi sa njim razmenjuju mapu.
BDR|Backup Designated Router|His deputy.|Njegov zamenik.
DROTHER|-|A router that is neither DR nor BDR.|Ruter koji nije ni DR ni BDR.
RID|Router ID|The name of the router, written like an IP address.|Ime rutera, napisano kao IP adresa.
MTU|Maximum Transmission Unit|The biggest packet that fits through the port, usually 1500 bytes.|Najveći paket koji staje kroz port, obično 1500 bajtova.
NBMA|Non-Broadcast Multi-Access|A network with many routers, but without broadcast (old Frame Relay).|Mreža sa mnogo rutera, ali bez broadcast-a (stari Frame Relay).
NSSA|Not-So-Stubby Area|A stub area that may still bring in its own external routes.|Stub area koja ipak sme da unese svoje spoljne rute.
stub|-|An area at the end of the road: instead of all routes it gets only a default.|Area na kraju puta: umesto svih ruta dobije samo default.
DBD|Database Description|A list of what is in my map.|Spisak onoga što je u mojoj mapi.
LSR|Link State Request|Send me this page.|Pošalji mi ovaj list.
LSU|Link State Update|Here is the page.|Izvoli list.
LSAck|Link State Acknowledgment|I got it, thank you.|Stiglo je, hvala.
link-local|-|An IPv6 address (FE80) that is valid only on that cable.|IPv6 adresa (FE80) koja važi samo na tom kablu.
BGP|Border Gateway Protocol|Routing between companies, on it the internet stands.|Rutiranje između firmi, na njemu stoji internet.
AS|Autonomous System|One company or provider with its own number.|Jedna firma ili provajder sa svojim brojem.
eBGP|External BGP|BGP between two companies.|BGP između dve firme.
iBGP|Internal BGP|BGP between routers of the same company.|BGP između rutera iste firme.
TCP|Transmission Control Protocol|Delivery with a receipt: what is lost is sent again.|Dostava sa potvrdom: što se izgubi, šalje se ponovo.
UDP|User Datagram Protocol|Sent without a receipt. Faster, good for voice.|Šalje se bez potvrde. Brže, dobro za glas.
MED|Multi-Exit Discriminator|A hint to the neighbor through which door to come to me. Lower is better.|Predlog neighbor-u na koja vrata da mi dođe. Manje je bolje.
AIGP|Accumulated IGP|A BGP attribute that carries the IGP metric along. Rare.|BGP atribut koji sa sobom nosi IGP metriku. Redak.
ISP/ISP1/ISP2|Internet Service Provider|The provider, the company that sells you internet.|Provajder, firma koja ti prodaje internet.
community|-|A label on a BGP route. Somebody further reads it and does what was agreed.|Nalepnica na BGP ruti. Neko dalje je pročita i uradi dogovoreno.
NLRI|Network Layer Reachability Information|The network that BGP announces, with the mask.|Mreža koju BGP oglašava, sa maskom.
AFI|Address Family Identifier|IPv4 or IPv6.|IPv4 ili IPv6.
SAFI|Subsequent AFI|Unicast or multicast.|Unicast ili multicast.
RPKI|Resource Public Key Infrastructure|A check of who may announce which network.|Provera ko sme da oglasi koju mrežu.
IGMP|Internet Group Management Protocol|The computer tells the router: I want this group.|Računar kaže ruteru: hoću ovu grupu.
PIM|Protocol Independent Multicast|Routers build the path for the stream among themselves.|Ruteri među sobom prave put za strim.
RP|Rendezvous Point|The square where the sender and the viewers meet.|Trg na kom se sretnu pošiljalac i gledaoci.
RPF|Reverse Path Forwarding|A check: did the stream come from the side where the source is?|Provera: da li je strim stigao sa strane gde je izvor?
SPT|Shortest Path Tree|The tree straight from the source, (S,G).|Tree pravo od izvora, (S,G).
RPT|Rendezvous Point Tree|The shared tree over the RP, (*,G).|Zajednički tree preko RP-a, (*,G).
SSM|Source-Specific Multicast|I know exactly whom I want to listen to, so I do not need an RP.|Tačno znam koga hoću da slušam, pa mi RP ne treba.
BSR|Bootstrap Router|The standard way for all routers to learn the RP.|Standardan način da svi ruteri saznaju RP.
MSDP|Multicast Source Discovery Protocol|A phone between two RPs.|Telefon između dva RP-a.
IIF|Incoming Interface|The port on which the stream comes in.|Port na kom strim ulazi.
OIL|Outgoing Interface List|The ports on which it goes out.|Portovi na kojima izlazi.
FHR|First-Hop Router|The router next to the source.|Ruter pored izvora.
LHR|Last-Hop Router|The router next to the viewers.|Ruter pored gledalaca.
MRIB|Multicast RIB|The multicast table, the plan.|Multicast tabela, plan.
MFIB|Multicast FIB|Its copy for the hardware.|Njena kopija za hardver.
QoS|Quality of Service|Who goes first when the link is full.|Ko ide prvi kad je link pun.
jitter|-|The delay keeps changing: one packet 20 ms, the next 80 ms.|Kašnjenje se stalno menja: jedan paket 20 ms, sledeći 80 ms.
latency|-|How long the packet travels.|Koliko dugo paket putuje.
bandwidth|-|How much fits through in a second. The width of the road.|Koliko staje u sekundi. Širina puta.
MQC|Modular QoS CLI|The three QoS steps: class-map, policy-map, service-policy.|Tri QoS koraka: class-map, policy-map, service-policy.
IntServ|Integrated Services|Each conversation reserves its place on the whole way.|Svaki razgovor rezerviše mesto na celom putu.
DiffServ|Differentiated Services|Packets carry a label, and each device looks at it.|Paketi nose oznaku, i svaki uređaj je gleda.
RSVP|Resource Reservation Protocol|The protocol for that reservation.|Protokol za tu rezervaciju.
CoS|Class of Service|A priority from 0 to 7 in the VLAN tag.|Priority od 0 do 7 u VLAN tagu.
DSCP|Differentiated Services Code Point|A label from 0 to 63 in the IP packet.|Oznaka od 0 do 63 u IP paketu.
ToS|Type of Service|The byte in the IP header where DSCP is written.|Bajt u IP header-u gde stoji DSCP.
ECN|Explicit Congestion Notification|The network says I am full, without dropping a packet.|Mreža kaže puna sam, a paket ne baci.
EF|Expedited Forwarding|The label for voice, 46.|Oznaka za glas, 46.
AF|Assured Forwarding|A family of labels: class and the chance of being dropped.|Porodica oznaka: klasa i šansa da bude odbačen.
DF|Default Forwarding|Label 0, ordinary traffic.|Oznaka 0, običan saobraćaj.
CS/CS1/CS3|Class Selector|Labels made to agree with the old IP Precedence.|Oznake napravljene da se slažu sa starim IP Precedence.
CIR|Committed Information Rate|The speed that you paid for.|Brzina koju si platio.
PIR|Peak Information Rate|The highest speed that is still tolerated.|Najveća brzina koja se još toleriše.
CBWFQ|Class-Based Weighted Fair Queuing|Each class has a guaranteed part of the link.|Svaka klasa ima zagarantovan deo linka.
LLQ|Low Latency Queuing|The fast lane for voice, with a limit.|Brza traka za glas, sa granicom.
WRED|Weighted Random Early Detection|Drops a packet here and there before the queue is full.|Baci po koji paket pre nego što se red napuni.
FIFO|First In, First Out|Who comes first goes first.|Ko prvi dođe, prvi ide.
PQ|Priority Queuing|The important one always first, without a limit.|Važni uvek prvi, bez granice.
CQ|Custom Queuing|Queues are served in a circle.|Redovi se poslužuju ukrug.
WRR|Weighted Round Robin|In a circle, but some get more.|Ukrug, ali neki dobiju više.
WFQ|Weighted Fair Queuing|Each conversation gets a fair share alone.|Svaki razgovor sam dobije pravedan deo.
srTCM|Single-Rate Three-Color Marker|A policer with one speed and three results.|Policer sa jednom brzinom i tri ishoda.
trTCM|Two-Rate Three-Color Marker|A policer with two speeds and three results.|Policer sa dve brzine i tri ishoda.
NBAR/NBAR2|Network Based Application Recognition|The router recognizes the application, not only the port.|Ruter prepoznaje aplikaciju, a ne samo port.
RTP|Real-time Transport Protocol|It carries voice and picture. (In EIGRP: Reliable Transport Protocol.)|Nosi glas i sliku. (U EIGRP-u: Reliable Transport Protocol.)
ITU|International Telecommunication Union|The organization that writes telephone standards.|Organizacija koja piše telefonske standarde.
NTP|Network Time Protocol|All devices have the same clock.|Svi uređaji imaju isti sat.
PTP|Precision Time Protocol|The same, but accurate to a microsecond and better.|Isto to, ali tačno u mikrosekundu i bolje.
IEEE|Institute of Electrical and Electronics Engineers|The organization that writes standards such as 802.1Q.|Organizacija koja piše standarde kao 802.1Q.
stratum|-|How far you are from the exact clock. 1 is the closest.|Koliko si daleko od tačnog sata. 1 je najbliže.
FHRP|First Hop Redundancy Protocol|The common name for HSRP, VRRP and GLBP: a gateway with a spare.|Zajedničko ime za HSRP, VRRP i GLBP: gateway sa rezervom.
HSRP|Hot Standby Router Protocol|Two routers share one address. Cisco.|Dva rutera dele jednu adresu. Cisco.
VRRP|Virtual Router Redundancy Protocol|The same, for all manufacturers.|Isto to, za sve proizvođače.
GLBP|Gateway Load Balancing Protocol|All routers work at the same time. Cisco.|Svi ruteri rade istovremeno. Cisco.
AVG|Active Virtual Gateway|The boss in GLBP, answers ARP.|Šef u GLBP-u, odgovara na ARP.
AVF|Active Virtual Forwarder|A worker in GLBP, forwards packets.|Radnik u GLBP-u, prosleđuje pakete.
preempt|-|The better one takes the role back when he returns.|Bolji uzme ulogu nazad kad se vrati.
NAT|Network Address Translation|The router replaces a private address with a public one.|Ruter zameni privatnu adresu javnom.
PAT|Port Address Translation|Many people behind one public address.|Mnogo ljudi iza jedne javne adrese.
NAT64|-|Translation between IPv6 and IPv4.|Prevod između IPv6 i IPv4.
RFC|Request for Comments|A document in which an internet rule is written.|Dokument u kom piše neko pravilo interneta.
SIP|Session Initiation Protocol|The protocol by which phones start a call.|Protokol kojim telefoni započnu poziv.
FTP|File Transfer Protocol|An old way to transfer files.|Star način za prenos fajlova.
TFTP|Trivial FTP|Simple file transfer without a password, for configurations and images.|Prost prenos fajlova bez lozinke, za konfiguracije i sistem.
GRE|Generic Routing Encapsulation|A packet in a packet. A tunnel without a lock.|Paket u paketu. Tunel bez brave.
mGRE|Multipoint GRE|One tunnel port to many branches.|Jedan tunel port ka mnogo filijala.
IPsec|IP Security|Locks packets that travel over the internet.|Zaključava pakete koji idu preko interneta.
VPN|Virtual Private Network|A private road over a public network.|Privatan put preko javne mreže.
underlay|-|The real network: cables and routers.|Prava mreža: kablovi i ruteri.
overlay|-|A virtual network that travels over it in tunnels.|Virtuelna mreža koja preko nje putuje u tunelima.
AH|Authentication Header|A seal without a lock. Almost never used.|Pečat bez brave. Skoro se ne koristi.
ESP|Encapsulating Security Payload|A lock and a seal. This is what you use.|I brava i pečat. Ovo koristiš.
IKE/IKEv1/IKEv2|Internet Key Exchange|The two sides agree on the keys.|Dve strane se dogovore oko ključeva.
SA|Security Association|An agreement in one direction: which key, which encryption. (In MSDP: Source-Active.)|Dogovor za jedan smer: koji ključ, koje šifrovanje. (U MSDP-u: Source-Active.)
SPI|Security Parameter Index|The number of that agreement, written in the packet.|Broj tog dogovora, upisan u paketu.
DH|Diffie-Hellman|Both get the same secret key, and never send it.|Oba dobiju isti tajni ključ, a nikad ga ne pošalju.
ECDH|Elliptic Curve Diffie-Hellman|The newer DH: the same strength, a smaller key.|Noviji DH: ista snaga, manji ključ.
PFS|Perfect Forward Secrecy|A new key each time, so a stolen one opens only a little.|Svaki put nov ključ, pa ukraden otvara samo malo.
VTI|Virtual Tunnel Interface|A tunnel port with IPsec, without GRE.|Tunel port sa IPsec-om, bez GRE-a.
HAGLE|-|Hash, Authentication, Group, Lifetime, Encryption: what is agreed in phase 1.|Hash, Authentication, Group, Lifetime, Encryption: šta se dogovara u fazi 1.
AES|Advanced Encryption Standard|Today's standard encryption.|Današnje standardno šifrovanje.
GCM|Galois/Counter Mode|A way of working for AES that locks and seals at once.|Način rada za AES koji odjednom i zaključa i zapečati.
GMAC|Galois Message Authentication Code|The same, only the seal.|Isto to, samo pečat.
SHA|Secure Hash Algorithm|Makes a fingerprint of data. If something changes, the print is different.|Pravi otisak podataka. Ako se nešto promeni, otisak je drugačiji.
MD5|Message Digest 5|An old fingerprint, today weak.|Stari otisak, danas slab.
HMAC|Hash-based Message Authentication Code|A fingerprint made with a secret key.|Otisak napravljen uz tajni ključ.
RSA|Rivest-Shamir-Adleman|A pair of keys, public and private. SSH uses it.|Par ključeva, javni i privatni. Koristi ga SSH.
MSS|Maximum Segment Size|How much data TCP puts into one packet.|Koliko podataka TCP stavi u jedan paket.
DMVPN|Dynamic Multipoint VPN|A center with many branches, and branches make a tunnel between themselves when needed.|Centrala sa mnogo filijala, a filijale same naprave tunel kad treba.
NHRP|Next Hop Resolution Protocol|The phone book of DMVPN: which public address the branch has.|Telefonski imenik DMVPN-a: koju javnu adresu ima filijala.
FlexVPN|-|The newer Cisco way for all kinds of VPN, with IKEv2.|Noviji Cisco način za sve vrste VPN-a, uz IKEv2.
MitM|Man in the Middle|Someone sits between you and listens or changes things.|Neko sedi između vas i sluša ili menja.
EAP|Extensible Authentication Protocol|A frame in which the way of signing in is carried (password, certificate).|Okvir u kom se nosi način prijave (lozinka, sertifikat).
DoS|Denial of Service|An attack that chokes the device with requests.|Napad koji uguši uređaj zahtevima.
LISP|Locator/ID Separation Protocol|Separates who you are from where you are.|Razdvaja ko si od toga gde si.
EID|Endpoint Identifier|Who: the address of the user.|Ko: adresa korisnika.
RLOC|Routing Locator|Where: the address of the router he is behind.|Gde: adresa rutera iza kog je.
ITR|Ingress Tunnel Router|The entrance: asks and packs.|Ulaz: pita i pakuje.
ETR|Egress Tunnel Router|The exit: unpacks and registers its own.|Izlaz: raspakuje i prijavljuje svoje.
xTR|-|A router that is both ITR and ETR.|Ruter koji je i ITR i ETR.
PITR|Proxy ITR|The entrance for networks without LISP.|Ulaz za mreže bez LISP-a.
PETR|Proxy ETR|The exit toward networks without LISP.|Izlaz ka mrežama bez LISP-a.
MS|Map Server|Keeps who is where.|Čuva ko je gde.
MR|Map Resolver|Receives the question: where is he?|Prima pitanje: gde je on?
VXLAN|Virtual Extensible LAN|Whole Ethernet frames packed into UDP.|Celi Ethernet frejmovi upakovani u UDP.
VNI|VXLAN Network Identifier|The number of the virtual network, like a VLAN number, only much bigger.|Broj virtuelne mreže, kao broj VLAN-a, samo mnogo veći.
VTEP|VXLAN Tunnel Endpoint|The station where frames go in and out of VXLAN.|Stanica gde frejmovi ulaze u VXLAN i izlaze.
EVPN|Ethernet VPN|BGP that tells where each MAC is. Used in data centers.|BGP koji kaže gde je koja MAC. Koristi se u data centrima.
WAN|Wide Area Network|The link between cities, over a provider.|Veza između gradova, preko provajdera.
DIA|Direct Internet Access|The branch goes out to the internet directly.|Filijala izlazi na internet direktno.
supervisor~/supervizor~|-|The brain of a big switch, a card that can be replaced.|Mozak velikog sviča, kartica koja može da se zameni.
VSS|Virtual Switching System|The old way for two switches to act as one.|Stari način da dva sviča glume jedan.
StackWise|-|Several switches connected into one.|Više svičeva spojenih u jedan.
SSO|Stateful Switchover|The second brain takes over and already knows everything.|Drugi mozak preuzme i već sve zna.
NSF|Non-Stop Forwarding|Packets keep flowing while the brains change.|Paketi idu dalje dok se mozgovi menjaju.
GR|Graceful Restart|Neighbors know and wait patiently.|Neighbor-i znaju i strpljivo čekaju.
NSR|Non-Stop Routing|Neighbors notice nothing.|Neighbor-i ništa ne primete.
SD-Access|Software-Defined Access|A campus run from one place, with rules by user.|Kampus kojim se upravlja sa jednog mesta, sa pravilima po korisniku.
SD-WAN|Software-Defined WAN|All branches run from one place.|Sve filijale vođene sa jednog mesta.
fabric|-|A network of devices that act together as one whole.|Mreža uređaja koji zajedno rade kao celina.
VN|Virtual Network|A separate network inside the fabric, in fact a VRF.|Odvojena mreža unutar fabric-a, u stvari VRF.
SGT|Security Group Tag|A label of the group: employee, guest, camera.|Oznaka grupe: zaposleni, gost, kamera.
SGACL|Security Group ACL|A rule by groups: guests may not reach servers.|Pravilo po grupama: gosti ne smeju do servera.
SXP|SGT Exchange Protocol|Sends the list IP = SGT to devices that can not read the label.|Šalje spisak IP = SGT uređajima koji ne umeju da čitaju oznaku.
TrustSec|-|The Cisco system of rules by groups.|Cisco sistem pravila po grupama.
ACI|Application Centric Infrastructure|The Cisco solution for data centers.|Cisco rešenje za data centre.
WLC|Wireless LAN Controller|The boss of all access points.|Šef svih access point-a.
fusion ruter/fusion router|-|The router that connects virtual networks with common services (DHCP, DNS).|Ruter koji spaja virtuelne mreže sa zajedničkim servisima (DHCP, DNS).
anycast~|-|The same address in several places, everybody goes to the closest.|Ista adresa na više mesta, svako ide na najbližu.
NCP|Network Control Platform|The part of Catalyst Center that sets up devices.|Deo Catalyst Center-a koji podešava uređaje.
NDP|Network Data Platform|The part that collects and analyzes data.|Deo koji skuplja i analizira podatke.
OMP|Overlay Management Protocol|The radio link between the controller and the branches in SD-WAN.|Radio-veza između kontrolera i filijala u SD-WAN-u.
TLOC|Transport Locator|One exit of one branch router.|Jedan izlaz jednog rutera u filijali.
BFD|Bidirectional Forwarding Detection|Quickly checks whether the other side is alive.|Brzo proverava da li je druga strana živa.
STUN|Session Traversal Utilities for NAT|A way to find out which public address I have behind NAT.|Način da saznam koju javnu adresu imam iza NAT-a.
DTLS|Datagram TLS|TLS encryption over UDP.|TLS šifrovanje preko UDP-a.
TLS|Transport Layer Security|The encryption behind https.|Šifrovanje koje stoji iza https.
SaaS|Software as a Service|A ready application on the internet, such as Office 365.|Gotova aplikacija na internetu, kao Office 365.
IaaS|Infrastructure as a Service|Rented servers, such as AWS or Azure.|Iznajmljeni serveri, kao AWS ili Azure.
AWS|Amazon Web Services|Amazon's cloud.|Amazonov cloud.
vQoE|Viptela Quality of Experience|A grade from 0 to 10 for how well an application works.|Ocena od 0 do 10 koliko dobro radi aplikacija.
UTM|Unified Threat Management|Firewall, antivirus and filters in one box.|Fajervol, antivirus i filteri u jednoj kutiji.
DCONFAIL|DTLS Connection Failure|The connection to the controller did not even open: usually a firewall or the route.|Veza sa kontrolerom se nije ni otvorila: obično fajervol ili ruta.
CRTVERFL|Certificate Verification Failure|The certificate is not good.|Sertifikat nije dobar.
SNMP|Simple Network Management Protocol|A server asks devices how they are.|Server pita uređaje kako su.
MIB|Management Information Base|The list of everything you can ask.|Spisak svega što možeš da pitaš.
OID|Object Identifier|The number of one question in that list.|Broj jednog pitanja sa tog spiska.
GetBulk|-|Many answers with one question.|Mnogo odgovora na jedno pitanje.
syslog|-|The diary of the device.|Dnevnik uređaja.
NetFlow|-|A telephone bill of the network: who, with whom, how much.|Telefonski račun mreže: ko, sa kim, koliko.
IPFIX|IP Flow Information Export|NetFlow as a standard for everybody.|NetFlow kao standard za sve.
SPAN|Switched Port Analyzer|A copy of traffic on another port.|Kopija saobraćaja na drugi port.
RSPAN|Remote SPAN|The copy goes to another switch.|Kopija ide na drugi svič.
ERSPAN|Encapsulated Remote SPAN|The copy goes anywhere, over IP.|Kopija ide bilo gde, preko IP-a.
EPC|Embedded Packet Capture|Recording packets on the router itself.|Snimanje paketa na samom ruteru.
IP SLA|IP Service Level Agreement|The router tests by itself whether something works.|Ruter sam testira da li nešto radi.
MOS|Mean Opinion Score|A grade for a call from 1 to 5.|Ocena razgovora od 1 do 5.
Assurance|-|The part of Catalyst Center that watches health and looks for the cause.|Deo Catalyst Center-a koji prati zdravlje i traži uzrok.
baseline|-|What is normal for your network.|Šta je normalno za tvoju mrežu.
AI|Artificial Intelligence|A program that learns from data.|Program koji uči iz podataka.
LLM|Large Language Model|AI that understands and writes text.|AI koji razume i piše tekst.
ISE|Identity Services Engine|The Cisco server that decides who may enter the network.|Cisco server koji odlučuje ko sme u mrežu.
pxGrid|-|Through it ISE tells other products who is behind an address.|Preko njega ISE drugim proizvodima kaže ko je iza adrese.
IPS|Intrusion Prevention System|Sees an attack and stops it.|Vidi napad i zaustavi ga.
IDS|Intrusion Detection System|Sees an attack and only reports it.|Vidi napad i samo javi.
NGFW|Next-Generation Firewall|A firewall that recognizes the application and the user.|Fajervol koji prepoznaje aplikaciju i korisnika.
stateful|-|Remembers the conversation, so it lets the answer back by itself.|Pamti razgovor, pa odgovor sam pusti nazad.
sandbox~|-|A closed room in which a suspicious file is opened safely.|Zatvorena soba u kojoj se sumnjiv fajl bezbedno otvori.
proxy|-|A middleman: it goes to the site instead of you.|Posrednik: ide na sajt umesto tebe.
AMP|Advanced Malware Protection|The old name of Secure Endpoint.|Staro ime za Secure Endpoint.
EPP|Endpoint Protection Platform|Antivirus: stops known threats.|Antivirus: zaustavlja poznate pretnje.
EDR|Endpoint Detection and Response|Finds what got through and isolates the computer.|Nalazi šta se provuklo i izoluje računar.
FTD|Firepower Threat Defense|The system on the Cisco firewall, today Secure Firewall.|Sistem na Cisco fajervolu, danas Secure Firewall.
FMC|Firepower Management Center|One place from which many firewalls are run.|Mesto sa kog se vodi mnogo fajervola.
FDM|Firepower Device Manager|A web page for running one firewall.|Veb strana za upravljanje jednim fajervolom.
ASA|Adaptive Security Appliance|The old Cisco firewall.|Stari Cisco fajervol.
WSA|Web Security Appliance|The old name of Secure Web Appliance.|Staro ime za Secure Web Appliance.
ESA|Email Security Appliance|The old name of Secure Email.|Staro ime za Secure Email.
SAFE|-|The Cisco plan for how to protect a company, place by place.|Cisco plan kako da zaštitiš firmu, mesto po mesto.
BEC|Business Email Compromise|A false mail from the director: urgently pay this.|Lažan mejl od direktora: hitno plati ovo.
AVC|Application Visibility and Control|Recognizes the application and decides what is allowed in it.|Prepozna aplikaciju i odluči šta u njoj sme.
DLP|Data Loss Prevention|Does not let secret data out of the company.|Ne pušta tajne podatke iz firme.
ETA|Encrypted Traffic Analytics|Recognizes malware in encrypted traffic without opening it.|Prepozna malver u šifrovanom saobraćaju, a ne otvara ga.
ZBFW|Zone-Based Firewall|A firewall on an ordinary router, rules between zones.|Fajervol na običnom ruteru, pravila između zona.
MACsec|-|Encrypts the cable between two devices, Layer 2.|Šifruje kabl između dva uređaja, Layer 2.
MKA|MACsec Key Agreement|The protocol that makes keys for MACsec.|Protokol koji pravi ključeve za MACsec.
MAB|MAC Authentication Bypass|A device that can not sign in is let in by its MAC.|Uređaj koji ne ume da se prijavi pušta se po MAC adresi.
PEAP|Protected EAP|A password carried through an encrypted tunnel.|Lozinka se nosi kroz šifrovan tunel.
ACL|Access Control List|A list for the guard: who may and who may not.|Spisak za čuvara: ko sme, a ko ne.
RACL|Router ACL|An ACL on a routed port or SVI.|ACL na rutiranom portu ili SVI-ju.
PACL|Port ACL|An ACL on one switch port.|ACL na jednom portu sviča.
VACL|VLAN ACL|An ACL for the whole VLAN.|ACL za ceo VLAN.
SYN|Synchronize|The first packet of a TCP connection: may I?|Prvi paket TCP veze: smem li?
ACK|Acknowledgment|A confirmation: received.|Potvrda: stiglo je.
RST|Reset|Hanging up the phone in the middle of a call.|Spuštanje slušalice usred razgovora.
ICMP/ICMPv6|Internet Control Message Protocol|Service messages: ping, destination unreachable.|Servisne poruke: ping, odredište nedostupno.
VTY/vty|Virtual Teletype|Doors for remote sign-in, SSH.|Vrata za prijavu sa daljine, SSH.
SSH|Secure Shell|Encrypted access to the command line.|Šifrovan pristup komandnoj liniji.
AAA|Authentication, Authorization, Accounting|Who are you, what may you do, what did you do.|Ko si, šta smeš, šta si radio.
TACACS/TACACS+|Terminal Access Controller Access-Control System|A sign-in server for administrators, asks for every command.|Server za prijavu administratora, pita za svaku komandu.
RADIUS|Remote Authentication Dial-In User Service|A sign-in server for users who enter the network.|Server za prijavu korisnika koji ulaze u mrežu.
CoPP|Control Plane Policing|Limits how much may reach the CPU.|Ograničava koliko sme da stigne do CPU-a.
DAI|Dynamic ARP Inspection|Stops false ARP answers.|Zaustavlja lažne ARP odgovore.
PBKDF2|Password-Based Key Derivation Function 2|A slow calculation for storing passwords, so guessing takes long.|Spora računica za čuvanje lozinki, da pogađanje dugo traje.
VM|Virtual Machine|A computer inside a computer.|Računar u računaru.
kernel~|-|The core of the operating system.|Jezgro operativnog sistema.
hypervisor~/hipervizor~|-|The program that divides one server into many VMs.|Program koji jedan server deli na mnogo VM-ova.
ESXi|-|VMware hypervisor, type 1.|VMware hypervisor, tip 1.
KVM|Kernel-based Virtual Machine|The hypervisor in Linux.|Hypervisor u Linux-u.
LXD|Linux Container Daemon|A program that runs containers in Linux.|Program koji pokreće container-e u Linux-u.
pNIC|Physical NIC|The real network card in the server.|Prava mrežna kartica u serveru.
VDS|vSphere Distributed Switch|One virtual switch across many servers.|Jedan virtuelni svič preko više servera.
NFV|Network Functions Virtualization|A router or firewall as a program, not as a box.|Ruter ili fajervol kao program, a ne kao kutija.
NF|Network Function|One job in the network: routing, firewall.|Jedan posao u mreži: rutiranje, fajervol.
VNF|Virtual Network Function|One such program.|Jedan takav program.
NFVI|NFV Infrastructure|The servers on which it all runs.|Serveri na kojima sve to radi.
NFVIS|NFV Infrastructure Software|The Cisco system for a server in a branch.|Cisco sistem za server u filijali.
MANO|Management and Orchestration|Who starts, connects and deletes these programs.|Ko te programe pokreće, spaja i briše.
VIM|Virtualized Infrastructure Manager|Takes care of servers, memory and disks for VNFs.|Brine o serverima, memoriji i diskovima za VNF.
EM|Element Manager|Takes care of one VNF.|Brine o jednom VNF-u.
FCAPS|Fault, Configuration, Accounting, Performance, Security|The five jobs of managing a network.|Pet poslova u upravljanju mrežom.
ENCS|Enterprise Network Compute System|A Cisco server for a branch.|Cisco server za filijalu.
uCPE|Universal Customer Premises Equipment|One box in a branch that runs several functions.|Jedna kutija u filijali na kojoj radi više funkcija.
ETSI|European Telecommunications Standards Institute|The organization that described NFV.|Organizacija koja je opisala NFV.
OVS/OVS-DPDK|Open vSwitch|A free virtual switch. With DPDK it goes around the kernel and is much faster.|Besplatan virtuelni svič. Sa DPDK zaobilazi kernel i mnogo je brži.
DPDK|Data Plane Development Kit|A tool with which a program takes packets directly from the card.|Alat kojim program uzima pakete direktno sa kartice.
PCI|Peripheral Component Interconnect|The slot in the computer where cards go. In security: the rules for payment cards.|Mesto u računaru gde idu kartice. U bezbednosti: pravila za platne kartice.
SR-IOV|Single Root I/O Virtualization|One network card pretends to be several.|Jedna mrežna kartica se pravi da ih je više.
PF|Physical Function|The real card.|Prava kartica.
VF|Virtual Function|A part of the card for one VM.|Deo kartice za jednu VM.
VEB|Virtual Ethernet Bridge|Two VMs talk directly inside the card.|Dve VM pričaju direktno u samoj kartici.
VEPA|Virtual Ethernet Port Aggregator|They talk over the outer switch.|Pričaju preko spoljnog sviča.
API|Application Programming Interface|A door through which programs talk.|Vrata kroz koja programi pričaju.
REST|Representational State Transfer|An API that works like a web page: GET, POST, DELETE.|API koji radi kao veb strana: GET, POST, DELETE.
CLI|Command Line Interface|The black screen where you type commands.|Crni ekran na kom kucaš komande.
HTTP|Hypertext Transfer Protocol|The language of web pages.|Jezik veb strana.
HTTPS|HTTP Secure|The same, encrypted.|Isto to, šifrovano.
URL|Uniform Resource Locator|An address of a page.|Adresa stranice.
CRUD|Create, Read, Update, Delete|The four things you do with data.|Četiri stvari koje radiš sa podacima.
token~/Token|-|A pass that expires. You send it instead of a password. (In QoS: a permit to send some bytes.)|Propusnica koja ističe. Šalješ je umesto lozinke. (U QoS-u: žeton, dozvola da pošalješ nešto bajtova.)
cookie|-|A small note by which the server remembers you.|Mala beleška po kojoj te server pamti.
XSRF|Cross-Site Request Forgery|An attack where another page sends a request in your name. The XSRF token stops it.|Napad gde druga stranica šalje zahtev u tvoje ime. XSRF token to sprečava.
JSESSIONID|-|The name of the cookie of SD-WAN Manager.|Ime cookie-ja za SD-WAN Manager.
OAuth|Open Authorization|Sign in through another service, without giving it your password.|Prijava preko drugog servisa, bez davanja lozinke.
base64|-|Text written with other letters. It is not encryption.|Tekst zapisan drugim slovima. Nije šifrovanje.
JSON|JavaScript Object Notation|Data as text, with braces.|Podaci kao tekst, sa vitičastim zagradama.
XML|Extensible Markup Language|Data as text, with tags such as &lt;name&gt;.|Podaci kao tekst, sa oznakama kao &lt;name&gt;.
YAML|YAML Ain't Markup Language|Data as text, spaces matter.|Podaci kao tekst, razmaci su važni.
YANG|Yet Another Next Generation|An empty form: which fields exist and what may be written.|Prazan formular: koja polja postoje i šta sme da se upiše.
NETCONF|Network Configuration Protocol|A courier for settings over SSH, XML.|Kurir za podešavanja preko SSH-a, XML.
RESTCONF|-|A courier for settings over HTTPS, JSON or XML.|Kurir za podešavanja preko HTTPS-a, JSON ili XML.
RPC|Remote Procedure Call|Do this over there and tell me the result.|Uradi to tamo i javi mi rezultat.
OpenConfig|-|The same YANG models for all manufacturers.|Isti YANG modeli za sve proizvođače.
Git|-|Keeps all versions of files and who changed what.|Čuva sve verzije fajlova i ko je šta menjao.
IOS|Internetwork Operating System|The operating system of Cisco devices.|Operativni sistem Cisco uređaja.
EEM|Embedded Event Manager|When this happens, do that, on the router itself.|Kad se desi ovo, uradi ono, na samom ruteru.
Tcl|Tool Command Language|A small language in IOS for scripts.|Mali jezik u IOS-u za skripte.
DSL|Domain-Specific Language|A language made for only one job.|Jezik napravljen samo za jedan posao.
ZeroMQ|-|Fast messages, SaltStack uses them.|Brze poruke, koristi ih SaltStack.
OHAI|-|The part of Chef that collects data about the device.|Deo Chef-a koji skuplja podatke o uređaju.
IoT|Internet of Things|Cameras, sensors, printers: devices that are not computers, but are on the network.|Kamere, senzori, štampači: uređaji koji nisu računari, a na mreži su.
CapEx|Capital Expenditure|You buy it once and it is yours.|Kupiš jednom i tvoje je.
OpEx|Operating Expenditure|You pay every month, for as long as you use it.|Plaćaš svaki mesec, dok koristiš.
RTT|Round-Trip Time|There and back: how long until the answer arrives.|Tamo i nazad: koliko prođe dok odgovor ne stigne.
PHB|Per-Hop Behavior|What each device does with a label.|Šta svaki uređaj radi sa oznakom.
DES/3DES|Data Encryption Standard|Old encryption, today too weak.|Staro šifrovanje, danas preslabo.
RIPE|-|The organization that gives out IP addresses and AS numbers in Europe.|Organizacija koja u Evropi deli IP adrese i AS brojeve.
IETF|Internet Engineering Task Force|The organization that writes internet standards.|Organizacija koja piše internet standarde.
OS|Operating System|Windows, Linux and so on.|Windows, Linux i slično.
vNIC|Virtual NIC|The network card of a virtual machine.|Mrežna kartica virtuelne mašine.
EtherType|-|A number in the frame that says what is inside: IP, ARP...|Broj u frejmu koji kaže šta je unutra: IP, ARP...
UTC|Coordinated Universal Time|World time. Belgrade is 1 hour ahead, in summer 2.|Svetsko vreme. Beograd je 1 sat ispred, leti 2.
ExStart|-|The OSPF state in which two neighbors agree who starts.|OSPF stanje u kom se dva neighbor-a dogovore ko počinje.
IPTV|IP Television|Television over the network.|Televizija preko mreže.
RO|Read-Only|May only look.|Sme samo da gleda.
RW|Read-Write|May also change.|Sme i da menja.
DNA Center|Digital Network Architecture Center|The old name of Catalyst Center.|Staro ime za Catalyst Center.
WebAuth|Web Authentication|Signing in on a web page, like guest Wi-Fi in a hotel.|Prijava na veb strani, kao Wi-Fi za goste u hotelu.
PIN|Place in the Network|In Cisco SAFE: a branch, campus, data center...|U Cisco SAFE: filijala, kampus, data centar...
NAT-T|NAT Traversal|IPsec packed into UDP 4500 so that it passes through NAT.|IPsec upakovan u UDP 4500 da bi prošao kroz NAT.
encaps|-|How many packets I packed and sent into the tunnel.|Koliko sam paketa upakovao i poslao u tunel.
decaps|-|How many I received and unpacked.|Koliko sam ih primio i raspakovao.
SVL|StackWise Virtual Link|The cable over which two switches act as one.|Kabl preko kog dva sviča glume jedan.
MEC|Multichassis EtherChannel|A bundle that ends on two different switches.|Bundle koji završava na dva različita sviča.
ISSU|In-Service Software Upgrade|New software without stopping the traffic.|Nov softver bez zaustavljanja saobraćaja.
SWIM|Software Image Management|The part of Catalyst Center that upgrades software on switches.|Deo Catalyst Center-a koji ažurira softver na svičevima.
RAG|Retrieval-Augmented Generation|AI that first looks into your documents and then answers.|AI koji prvo pogleda u tvoje dokumente, pa odgovori.
AIOps|AI for IT Operations|Using AI in the daily running of a network.|Korišćenje AI-ja u svakodnevnom vođenju mreže.
JWT|JSON Web Token|A signed pass in which it is written who you are and until when it is valid.|Potpisana propusnica u kojoj piše ko si i dokle važi.
RBAC|Role-Based Access Control|Rights go by role, not by person.|Prava idu po ulozi, a ne po osobi.
RT|Route Target|A label that says into which VRF the route may enter.|Oznaka koja kaže u koji VRF ruta sme da uđe.
ZTP|Zero-Touch Provisioning|A new router sets itself up as soon as you plug it in.|Nov ruter se sam podesi čim ga priključiš.
OVA/OVF|Open Virtualization Format|A VM packed into a file.|VM spakovan u fajl.
DDoS|Distributed Denial of Service|Thousands of computers choke one service at once.|Hiljade računara odjednom uguše jedan servis.
SFP|Small Form-factor Pluggable|A small module that you push into a switch, and the fiber goes into it.|Mali modul koji gurneš u svič, a u njega ide optika.
PuTTY|-|A free program for Windows, over it you go into a device.|Besplatan program za Windows, preko njega ulaziš u uređaj.
payload|-|The useful content of a packet, without the headers.|Koristan sadržaj paketa, bez header-a.
GPO|Group Policy Option|An extra field in VXLAN for the SGT.|Dodatno polje u VXLAN-u za SGT.
lease~|-|For how long an address is rented.|Na koliko vremena se adresa iznajmljuje.
giaddr|Gateway IP address|The field in which the relay writes from which network the question came.|Polje u koje relay upiše iz koje mreže je stiglo pitanje.
RA|Router Advertisement|The router says: this is the street, and I am the exit.|Ruter kaže: ovo je ulica, a ja sam izlaz.
RS|Router Solicitation|The computer asks: is there a router here?|Računar pita: ima li ovde rutera?
NS|Neighbor Solicitation|IPv6 question: who has this address?|IPv6 pitanje: ko ima ovu adresu?
NA|Neighbor Advertisement|IPv6 answer: I do, here is my MAC.|IPv6 odgovor: ja, evo moje MAC.
DAD|Duplicate Address Detection|Checking whether somebody already has that address.|Provera da li neko već ima tu adresu.
dBm|decibel-milliwatt|A unit for the strength of light or signal. Every 3 less = half.|Jedinica za jačinu svetla ili signala. Svaka 3 manje = upola.
cut-through|-|The switch starts to send a frame before it has received it all.|Svič počne da šalje frejm pre nego što ga celog primi.
BUM|Broadcast, Unknown unicast, Multicast|Traffic that must go to several places at once.|Saobraćaj koji mora na više mesta odjednom.
SMR|Solicit Map-Request|LISP message: he moved, ask again.|LISP poruka: preselio se, pitaj opet.
TAC|Technical Assistance Center|Cisco support.|Cisco podrška.
checksum|-|A fingerprint of a file. If it is the same, the file is whole.|Otisak fajla. Ako je isti, fajl je ceo.
rommon|ROM Monitor|A small system that starts before IOS.|Mali sistem koji se pokrene pre IOS-a.
pool~|-|A supply of addresses from which the router gives out one by one.|Zaliha adresa iz koje ruter deli jednu po jednu.
area|-|A part of an OSPF network. Inside it everyone has the same map.|Deo OSPF mreže. Unutar njega svi imaju istu mapu.
bundle~|-|Several cables that work as one (EtherChannel).|Više kablova koji rade kao jedan (EtherChannel).
neighbor~|-|A device at the other end of the link with which I exchange messages.|Uređaj na drugom kraju veze sa kojim razmenjujem poruke. Sused.
loop~|-|Traffic that goes around in a circle and never arrives.|Saobraćaj koji se vrti u krug i nikad ne stigne. Petlja.
header~|-|The front part of a message: from whom, to whom.|Prednji deo poruke: od koga i kome. Zaglavlje.
cost~|-|The price of a road. The lower one wins.|Cena puta. Manja pobeđuje.
priority~|-|A number that says who has the advantage.|Broj koji kaže ko ima prednost.
policy|-|A set of rules that is applied to traffic.|Skup pravila koji se primenjuje na saobraćaj.
queue~|-|The line in which packets wait until the link is free.|Red u kom paketi čekaju da link bude slobodan.
tree~|-|Roads that branch from one point, without a circle.|Putevi koji se granaju iz jedne tačke, bez kruga.
flag~|-|A small mark, on or off.|Mala oznaka: uključena ili isključena.
handshake|-|The agreement of two sides before they start talking.|Dogovor dve strane pre nego što počnu da pričaju.
`.trim().split('\n').forEach(r=>{let[k,f,e,s]=r.split('|');const b=k[0]=='*';if(b)k=k.slice(1);const a=k.split('/').filter(x=>x.length>1||/\D/.test(x));
const w=a.map(x=>x.replace(/~$/,'').replace(/[.+*]/g,'\\$&')+(x.endsWith('~')?'\\p{L}*':'')).join('|');
WORDS.push({n:a[0].replace('~',''),f:f=='-'?'':f,t:[e,s],b,re:new RegExp('(?<![\\p{L}\\d.])(?:'+w+')(?:s|v\\d)?(?![\\p{L}\\d])','u')})});
const wordsIn=(html,ch)=>{const t=html.replace(/<svg[\s\S]*?<\/svg>|<pre>[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g,' ').replace(/<[^>]+>/g,' ');return WORDS.filter(w=>(!w.b||ch<2)&&w.re.test(t)).map(w=>[t.search(w.re),w]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])};
const wordBox=(html,ch,sr)=>{const W=wordsIn(html,ch);return W.length?`<details id="words"><summary>${sr?'Šta znači':'What does it mean'}: ${W.slice(0,4).map(w=>w.n).join(', ')}${W.length>4?` +${W.length-4}`:''}</summary><dl>${W.map(w=>`<dt>${w.n}${w.f?` <span>${w.f}</span>`:''}</dt><dd>${w.t[sr?1:0]}</dd>`).join('')}</dl></details>`:''};
