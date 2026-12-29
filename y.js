// Line by line: what every line of an example screen means. regex ¦ EN ¦ SR   ($1, $2 = the values from the line)
const LN=String.raw`
@key-string ^key 1$ ¦ The first key in the chain. ¦ Prvi ključ u lancu.
^vlan (\d+)$ ¦ Makes VLAN $1 (or opens it, if it exists). ¦ Pravi VLAN $1 (ili ga otvori, ako već postoji).
^name USERS$ ¦ Gives the VLAN the name USERS, so that people know what it is for. ¦ Da VLAN-u ime USERS, da ljudi znaju čemu služi.
^interface range (.+)$ ¦ Opens several ports at once: $1. ¦ Otvori više portova odjednom: $1.
^interface port-channel (\d+)$ ¦ Opens the bundle of cables number $1. What you type here goes to all the members. ¦ Otvori bundle kablova broj $1. Šta ovde ukucaš, važi za sve članove.
^interface tunnel (\d+)$ ¦ Makes tunnel $1 and opens its menu. ¦ Pravi tunel $1 i otvori njegov meni.
^interface loopback0$ ¦ Opens the virtual port loopback0. ¦ Otvori virtuelni port loopback0.
^interface [Vv]lan ?(\d+)$ ¦ Opens the SVI: the virtual port, the gateway for VLAN $1. ¦ Otvori SVI: virtuelni port, gateway za VLAN $1.
^interface (gi0/0\.\d+)$ ¦ Opens the subinterface $1: a part of the port for one VLAN. ¦ Otvori podinterfejs $1: deo porta za jedan VLAN.
^interface (\S+)$ ¦ Opens the port $1. The next lines apply to it. ¦ Otvori port $1. Sledeći redovi važe za njega.
^encapsulation dot1q (\d+)$ ¦ This part of the port carries VLAN $1, with a tag. ¦ Ovaj deo porta nosi VLAN $1, sa oznakom.
^switchport mode access$ ¦ The port is for one device. ¦ Port je za jedan uređaj.
^switchport access vlan (\d+)$ ¦ The device on it is in VLAN $1. ¦ Uređaj na njemu je u VLAN-u $1.
^switchport mode trunk$ ¦ The port carries several VLANs, always, without negotiation of the mode. ¦ Port nosi više VLAN-ova, uvek, bez dogovaranja oko režima.
^switchport trunk native vlan (\d+)$ ¦ VLAN $1 goes over the trunk without a tag. It must be the same on both ends. ¦ VLAN $1 ide kroz trunk bez taga. Mora biti isti na oba kraja.
^switchport trunk allowed vlan add (\d+)$ ¦ Adds VLAN $1 to the list. The others stay. ¦ Doda VLAN $1 na spisak. Ostali ostaju.
^switchport trunk allowed vlan (.+)$ ¦ Only these VLANs may cross: $1. The old list is replaced. ¦ Samo ovi VLAN-ovi smeju da prođu: $1. Stari spisak se zameni.
^switchport nonegotiate$ ¦ Do not send DTP messages, do not negotiate. ¦ Ne šalji DTP poruke, ne pregovaraj.
^ip routing$ ¦ The switch may route between VLANs. ¦ Svič sme da rutira između VLAN-ova.
^ip address (\S+) (\S+)$ ¦ The address of this port: $1, with the mask $2. ¦ Adresa ovog porta: $1, sa maskom $2.
@erspan ^no shutdown$ ¦ Switch the session on. Without this nothing goes out. ¦ Uključi sesiju. Bez ovoga ništa ne ide.
^no shutdown$ ¦ Switch the port on. ¦ Uključi port.
^description (.+)$ ¦ A note on the port, only for people. ¦ Beleška na portu, samo za ljude.
^mac address-table aging-time (\d+) vlan (\d+)$ ¦ In VLAN $2 remember MAC addresses for $1 seconds. ¦ U VLAN-u $2 pamti MAC adrese $1 sekundi.
^show mac address-table aging-time$ ¦ Shows how long the switch remembers a MAC address. ¦ Pokaže koliko dugo svič pamti MAC adresu.
^Global Aging Time: +(\d+)$ ¦ It remembers for $1 seconds. ¦ Pamti $1 sekundi.
^show mac address-table address (\S+)$ ¦ Looks for one MAC address in the table. ¦ Traži jednu MAC adresu u tabeli.
^show mac address-table dynamic$ ¦ Shows the MAC addresses that the switch learned by itself. ¦ Pokaže MAC adrese koje je svič sam naučio.
^Vlan +Mac Address ¦ Columns: VLAN, MAC address, how it was learned, port. ¦ Kolone: VLAN, MAC adresa, kako je naučena, port.
^(\d+) +([0-9a-f]{4}\.[0-9a-f.]+) +DYNAMIC +(\S+)$ ¦ The device $2 is in VLAN $1, behind the port $3. The switch learned it by itself. ¦ Uređaj $2 je u VLAN-u $1, iza porta $3. Svič ga je sam naučio.
^Port +Mode +Encapsulation ¦ Columns: port, mode, type of tag, does it work as a trunk, native VLAN. ¦ Kolone: port, režim, vrsta oznake, da li radi kao trunk, native VLAN.
^Gi1/0/1 +on +802\.1q ¦ The trunk was set by hand (on), works (trunking), native VLAN is 99. ¦ Trunk je ručno podešen (on), radi (trunking), native VLAN je 99.
^Port +Vlans allowed on trunk ¦ First list: what you allowed. ¦ Prvi spisak: šta si ti dozvolio.
^Port +Vlans allowed and active ¦ Second list: allowed, and also exists on this switch. ¦ Drugi spisak: dozvoljeno, a i postoji na ovom sviču.
^Port +Vlans in spanning tree ¦ Third list: STP also lets it through. Only this really passes. ¦ Treći spisak: i STP ga pušta. Samo ovo stvarno prolazi.
^Gi1/0/1 +([\d,]+)$ ¦ On this port in this list: VLANs $1. ¦ Na ovom portu, u ovom spisku: VLAN-ovi $1.
^show interfaces (\S+) switchport$ ¦ Shows everything about VLANs on the port $1. ¦ Pokaže sve o VLAN-ovima na portu $1.
^Administrative Mode: (.+)$ ¦ What you configured: $1. ¦ Šta si podesio: $1.
^Operational Mode: (.+)$ ¦ How it works now: $1. ¦ Kako sada stvarno radi: $1.
^Negotiation of Trunking: Off$ ¦ DTP is switched off. ¦ DTP je isključen.
^Access Mode VLAN: (.+)$ ¦ The device on the port is in VLAN $1. ¦ Uređaj na portu je u VLAN-u $1.
^show interfaces status err-disabled$ ¦ Shows only the ports that the switch closed. ¦ Pokaže samo portove koje je svič sam zatvorio.
^Port +Name +Status +Reason ¦ Columns: port, name, state, reason. ¦ Kolone: port, ime, stanje, razlog.
^Gi1/0/7 +err-disabled +bpduguard$ ¦ Port 7 was closed by BPDU Guard: somebody plugged in a switch. ¦ Port 7 je zatvorio BPDU Guard: neko je priključio svič.
^show interfaces (\S+) \| include (.+)$ ¦ Shows the port $1, but only the lines with these words: $2. ¦ Pokaže port $1, ali samo redove sa ovim rečima: $2.
^Input queue: .*Total output drops: (\d+)$ ¦ $1 packets were dropped at the exit: the link was too full. ¦ $1 paketa je bačeno na izlazu: link je bio prepun.
^5 minute output rate (\d+) bits/sec$ ¦ The average of the last 5 minutes, in bits per second. Short peaks can not be seen in it. ¦ Prosek poslednjih 5 minuta, u bitima u sekundi. Kratki udari se u njemu ne vide.
^show ip interface brief \| exclude unassigned$ ¦ Shows ports in short, without those that have no address. ¦ Pokaže portove ukratko, bez onih koji nemaju adresu.
^Interface +IP-Address +OK\? ¦ Columns: port, address, is it good, how it was given (manual = by hand), cable (Status), protocol. ¦ Kolone: port, adresa, da li je ispravna, kako je dobijena (manual = ručno), kabl (Status), protokol.
^GigabitEthernet0/0 +10\.1\.10\.1 +YES ¦ up / up = the cable works and the protocol works. This is what you want. ¦ up / up = radi i kabl i protokol. To hoćeš da vidiš.
^spanning-tree mode rapid-pvst$ ¦ Switches on the fast STP, a separate tree for each VLAN. ¦ Uključi brzi STP, poseban tree za svaki VLAN.
^spanning-tree mode mst$ ¦ Switches on MST. ¦ Uključi MST.
^spanning-tree mst configuration$ ¦ Opens the menu where you describe the region. ¦ Otvori meni gde opisuješ region.
^name ENCOR$ ¦ The name of the region. The same to the letter on all switches. ¦ Ime regiona. Isto u slovo na svim svičevima.
^revision (\d+)$ ¦ The number of the version, $1. The same everywhere. ¦ Broj verzije, $1. Svuda isti.
^instance (\d+) vlan (.+)$ ¦ VLANs $2 go into instance $1, into the same tree. ¦ VLAN-ovi $2 idu u instancu $1, u isti tree.
^spanning-tree mst (\d+) priority (\d+)$ ¦ For instance $1 the priority of this switch is $2. The lowest becomes the root. ¦ Za instancu $1 priority ovog sviča je $2. Najmanji postaje root.
^spanning-tree mst (\d+) cost (\d+)$ ¦ For instance $1 this port costs $2. A lower price = I would rather go this way. ¦ Za instancu $1 ovaj port košta $2. Manji cost = radije idem ovuda.
^spanning-tree mst (\d+) port-priority (\d+)$ ¦ For instance $1 this port has priority $2. The neighbor below looks at it when everything else is the same. ¦ Za instancu $1 ovaj port ima prednost $2. Gleda je neighbor ispod, kad je sve ostalo isto.
^show spanning-tree mst (\d+)$ ¦ Shows the tree of instance $1. ¦ Pokaže tree instance $1.
^show spanning-tree mst configuration$ ¦ Shows the description of the region. Compare it on two neighbors. ¦ Pokaže opis regiona. Uporedi ga na dva neighbor-a.
^Name +\[(\w+)\]$ ¦ The name of the region is $1. ¦ Ime regiona je $1.
^Revision +(\d+) +Instances configured (\d+)$ ¦ Version $1, and there are $2 instances (with instance 0). ¦ Verzija $1, a instanci ima $2 (sa instancom 0).
^Instance +Vlans mapped$ ¦ Columns: instance and the VLANs in it. ¦ Kolone: instanca i VLAN-ovi u njoj.
^0 +1-9,11 ¦ Everything you did not assign stays in instance 0. ¦ Sve što nisi rasporedio ostaje u instanci 0.
^([12]) +(10|20)$ ¦ VLAN $2 is in instance $1. ¦ VLAN $2 je u instanci $1.
^show spanning-tree inconsistentports$ ¦ Shows ports that are blocked because of a protection. ¦ Pokaže portove koji su blokirani zbog zaštite.
^spanning-tree vlan (\S+) priority (\d+)$ ¦ In VLAN $1 the priority is $2. The lowest becomes the root. ¦ U VLAN-u $1 priority je $2. Najmanji postaje root.
^spanning-tree vlan (\d+) root primary$ ¦ Calculates a low priority once, so that this switch becomes the root for VLAN $1. ¦ Jednom izračuna mali priority, da ovaj svič postane root za VLAN $1.
^spanning-tree vlan (\d+) root secondary$ ¦ This switch is the spare root for VLAN $1. ¦ Ovaj svič je rezervni root za VLAN $1.
^spanning-tree vlan (\d+) cost (\d+)$ ¦ For VLAN $1 this port costs $2. A lower number = I would rather go this way to the root, a higher one = I avoid it. ¦ Za VLAN $1 ovaj port košta $2. Manji broj = radije idem ovuda do root-a, veći = izbegavam ga.
^spanning-tree port-priority (\d+)$ ¦ The priority of the port, $1. The neighbor below looks at it when he chooses between two equal cables. ¦ Prednost porta, $1. Gleda je neighbor ispod kad bira između dva ista kabla.
^show spanning-tree vlan (\d+)$ ¦ Shows the tree for VLAN $1: who is the root and what the ports do. ¦ Pokaže tree za VLAN $1: ko je root i šta rade portovi.
^show spanning-tree vlan (\d+) detail \| include ¦ From the long output takes only the lines about changes and from where they came. ¦ Iz dugog ispisa uzme samo redove o promenama i odakle su došle.
^Number of topology changes (\d+) last change occurred (\S+) ago$ ¦ $1 changes so far, the last one $2 ago. Many and recent = some port keeps going up and down. ¦ Do sada $1 promena, poslednja pre $2. Mnogo i skoro = neki port se stalno diže i pada.
^from (GigabitEthernet\S+)$ ¦ The change came from the port $1. Go there. ¦ Promena je stigla sa porta $1. Idi tamo.
^Root ID +Priority +4106$ ¦ The root has priority 4106 = 4096 + VLAN 10. ¦ Root ima priority 4106 = 4096 + VLAN 10.
^Root ID +Priority +(\d+)$ ¦ Data about the root. Its priority is $1. ¦ Podaci o root-u. Njegov priority je $1.
^This bridge is the root$ ¦ I am the root. ¦ Ja sam root.
^Address +0009 ¦ The MAC address of the root. ¦ MAC adresa root-a.
^Cost +(\d+)$ ¦ How much my road to the root costs: $1. ¦ Koliko košta moj put do root-a: $1.
^Port +1 \( ¦ The port by which I go to the root. ¦ Port kojim idem do root-a.
^Bridge ID +Priority +(\d+)$ ¦ Data about me. My priority is $1. ¦ Podaci o meni. Moj priority je $1.
^Address +0062 ¦ My MAC address. It is different from the one above, so I am not the root. ¦ Moja MAC adresa. Drugačija je od gornje, znači ja nisam root.
^Direct fault ¦ My own cable died: only listening and learning, 15 + 15. ¦ Pukao je moj kabl: samo listening i learning, 15 + 15.
^Indirect fault ¦ It broke somewhere else: first max age (20) has to pass. ¦ Puklo je negde drugde: prvo mora da prođe max age (20).
^spanning-tree portfast$ ¦ The port works at once, without waiting for STP. ¦ Port radi odmah, ne čeka STP.
^spanning-tree portfast default$ ¦ PortFast on all access ports. ¦ PortFast na svim access portovima.
^spanning-tree portfast bpduguard default$ ¦ BPDU Guard on all PortFast ports. ¦ BPDU Guard na svim PortFast portovima.
^spanning-tree bpduguard enable$ ¦ If somebody plugs in a switch, close the port. ¦ Ako neko priključi svič, zatvori port.
^spanning-tree guard root$ ¦ On this port nobody may present himself as a better root. ¦ Na ovom portu niko ne sme da se predstavi kao bolji root.
^errdisable recovery cause bpduguard$ ¦ Ports closed by BPDU Guard try again by themselves after 5 minutes. ¦ Portovi koje je zatvorio BPDU Guard sami probaju opet posle 5 minuta.
^show udld neighbors$ ¦ Shows who is on the other end of the fiber. ¦ Pokaže ko je na drugom kraju optike.
^Port +Device Name ¦ Columns: my port, the neighbor, his port, state. ¦ Kolone: moj port, neighbor, njegov port, stanje.
^Te1/1/1 .*Bidirectional$ ¦ Bidirectional = both directions work. Good. ¦ Bidirectional = rade oba smera. Dobro.
^%SW_MATM ¦ A message in the log: the same MAC address in VLAN 10 ... ¦ Poruka u logu: ista MAC adresa u VLAN-u 10 ...
^is flapping between ¦ ... jumps between two ports. Almost always a loop. ¦ ... skače između dva porta. Skoro uvek loop.
^channel-group (\d+) mode active$ ¦ The port goes into bundle $1, LACP, and offers the agreement itself. ¦ Port ide u bundle $1, LACP, i sam nudi dogovor.
^port-channel load-balance src-dst-ip$ ¦ The cable is chosen by the source and destination IP. ¦ Kabl se bira po izvornoj i odredišnoj IP adresi.
^port-channel min-links (\d+)$ ¦ If fewer than $1 cables work, the whole bundle goes down. ¦ Ako radi manje od $1 kabla, ceo bundle pada.
^lacp max-bundle (\d+)$ ¦ At most $1 active, the others wait as a spare. ¦ Najviše $1 aktivno, ostali čekaju kao rezerva.
^lacp system-priority (\d+)$ ¦ The switch with the lower number decides which cables work. Mine is $1. ¦ Svič sa manjim brojem odlučuje koji kablovi rade. Moj je $1.
^lacp port-priority (\d+)$ ¦ The port with the lower number gets into the bundle first. Here $1. ¦ Port sa manjim brojem prvi ulazi u bundle. Ovde $1.
^lacp rate fast$ ¦ Ask the other side every second, and not every 30. ¦ Pitaj drugu stranu svake sekunde, a ne na 30.
^show lacp neighbor detail$ ¦ Shows who is on the other side of the bundle, with details. ¦ Pokaže ko je na drugoj strani bundle-a, detaljno.
^show lacp counters$ ¦ Shows sent and received LACP messages. ¦ Pokaže poslate i primljene LACP poruke.
^show etherchannel load-balance$ ¦ Shows how traffic is divided among the cables. ¦ Pokaže po čemu se saobraćaj deli na kablove.
^show etherchannel summary$ ¦ Shows all bundles, one row each. ¦ Pokaže sve bundle-ove, po jedan red.
^Group +Port-channel ¦ Columns: number, bundle, protocol, member ports. ¦ Kolone: broj, bundle, protokol, portovi članovi.
^1 +Po1\(SU\) +LACP +Gi1/0/1\(P\) +Gi1/0/2\(P\)$ ¦ S = Layer 2, U = in use, P = the port works in the bundle. Both work. ¦ S = Layer 2, U = u upotrebi, P = port radi u bundle-u. Oba rade.
^1 +Po1\(SU\) +LACP +Gi1/0/1\(P\) +Gi1/0/2\(s\)$ ¦ The bundle works (SU), port 1 works (P), port 2 was left out (s): its settings are different. ¦ Bundle radi (SU), port 1 radi (P), a port 2 je izbačen (s): podešavanja mu se razlikuju.
^vtp domain (\w+)$ ¦ The name of the group of switches that share the list of VLANs. ¦ Ime grupe svičeva koji dele spisak VLAN-ova.
^vtp version 3$ ¦ Use version 3: only one switch may change the list. ¦ Koristi verziju 3: samo jedan svič sme da menja spisak.
^vtp primary$ ¦ This switch is the one that may change the list. ¦ Ovaj svič je taj koji sme da menja spisak.
^show vtp status$ ¦ Shows the domain, mode and revision number. ¦ Pokaže domen, režim i revision broj.
^show ip cef (\S+)$ ¦ Shows by which port and neighbor the hardware sends to $1. ¦ Pokaže kojim portom i kom neighbor-u hardver šalje za $1.
^show adjacency detail$ ¦ Shows neighbors and their ready MAC headers. ¦ Pokaže neighbor-e i njihove gotove MAC header-e.
^show processes cpu sorted$ ¦ Shows which process uses the CPU most. ¦ Pokaže koji proces najviše troši CPU.
^show sdm prefer$ ¦ Shows how the fast memory is divided. ¦ Pokaže kako je podeljena brza memorija.
^sdm prefer vlan$ ¦ Choose the template with more room for MAC addresses. ¦ Izaberi template sa više mesta za MAC adrese.
^reload$ ¦ Restart. Only after it does the new template apply. ¦ Restart. Tek posle njega važi novi template.
^%CDP-4-NATIVE ¦ CDP warns: the native VLAN is not the same ... ¦ CDP upozorava: native VLAN nije isti ...
^on GigabitEthernet1/0/1 \(1\) ¦ ... on my end it is 1, on the other 99. ¦ ... na mom kraju je 1, na drugom 99.
^show ip route$ ¦ Shows the routing table. ¦ Pokaže tabelu rutiranja.
^O +10\.1\.1\.0/24 ¦ O = learned from OSPF. In brackets [AD / metric]. via = the next router. Then how old it is and the exit port. ¦ O = naučeno od OSPF-a. U zagradi [AD / metrika]. via = sledeći ruter. Zatim koliko je stara i izlazni port.
^show ip route (\d\S+)$ ¦ Asks: which route applies to the address $1? ¦ Pita: koja ruta važi za adresu $1?
^Routing entry for (\S+)$ ¦ The network $1 applies. ¦ Važi mreža $1.
^Known via "ospf 1", distance (\d+), metric (\d+)$ ¦ It came from OSPF, process 1. AD is $1, the price is $2. ¦ Došla je od OSPF-a, proces 1. AD je $1, cost je $2.
^\* 192\.0\.2\.2, via ¦ The next router and the exit port. ¦ Sledeći ruter i izlazni port.
^show ip route vrf (\w+)$ ¦ Shows the routing table of the VRF $1. ¦ Pokaže tabelu rutiranja VRF-a $1.
^ping vrf (\w+) (\S+)$ ¦ Pings $2 from the VRF $1. ¦ Pinguje $2 iz VRF-a $1.
^show ip route ospf$ ¦ Shows only the routes from OSPF. ¦ Pokaže samo rute od OSPF-a.
^O\*E2 ¦ A default route from outside OSPF: * = default, E2 = external, the price stays 1. ¦ Default ruta spolja: * = default, E2 = external, cost ostaje 1.
^OI +2001 ¦ OI = OSPF route from another area. ¦ OI = OSPF ruta iz druge area.
^via FE80::2 ¦ The next router, by his link-local address, and the exit port. ¦ Sledeći ruter, po link-local adresi, i izlazni port.
^ip route 0\.0\.0\.0 0\.0\.0\.0 (\S+)$ ¦ Default route: everything unknown send to $1. ¦ Default ruta: sve nepoznato pošalji ka $1.
^ip route 0\.0\.0\.0 0\.0\.0\.0 (\S+) (\d+)$ ¦ A spare default route toward $1. AD is $2, so it waits until the main one disappears. ¦ Rezervna default ruta ka $1. AD je $2, pa čeka dok glavna ne nestane.
^ip route 0\.0\.0\.0 0\.0\.0\.0 (\S+) track (\d+)$ ¦ Default route toward $1, but only while watcher $2 says it is good. ¦ Default ruta ka $1, ali samo dok posmatrač $2 kaže da je dobro.
^ip route (\S+) (\S+) null0$ ¦ The network $1 goes into the trash can. ¦ Mreža $1 ide u korpu za smeće.
^ip route (\S+) 255\.255\.255\.255 (\S+)$ ¦ For the one address $1 go to $2. ¦ Za tu jednu adresu $1 idi ka $2.
^ip route (\S+) (\S+) (\S+)$ ¦ For the network $1 go to the router $3. ¦ Za mrežu $1 idi ka ruteru $3.
^ipv6 unicast-routing$ ¦ Allow routing of IPv6. Without it nothing works. ¦ Dozvoli rutiranje IPv6. Bez nje ništa ne radi.
^ipv6 route (\S+) (\S+)$ ¦ For the IPv6 network $1 go to $2. ¦ Za IPv6 mrežu $1 idi ka $2.
^ipv6 enable$ ¦ Switch on IPv6 on the port, it gets a link-local address. ¦ Uključi IPv6 na portu, dobije link-local adresu.
^ip access-list extended ([\w-]+)$ ¦ Makes an extended list called $1. ¦ Pravi extended ACL po imenu $1.
^ip access-list standard ([\w-]+)$ ¦ Makes a standard list called $1: it looks only at the source. ¦ Pravi standard ACL po imenu $1: gleda samo izvor.
^ip access-list resequence (\w+) 10 10$ ¦ Gives the rows of the list $1 new numbers: 10, 20, 30... ¦ Da redovima spiska $1 nove brojeve: 10, 20, 30...
^route-map ([\w-]+) permit (\d+)$ ¦ Rule $1, step $2. The next lines say: if this (match), then that (set). ¦ Pravilo $1, korak $2. Sledeći redovi kažu: ako ovo (match), onda ono (set).
^match ip address prefix-list (\S+)$ ¦ If the network is on the list $1. ¦ Ako je mreža na spisku $1.
^match ip address (\S+)$ ¦ If the packet is on the list $1. ¦ Ako je paket na spisku $1.
^match address (\S+)$ ¦ Encrypt what the list $1 catches. ¦ Šifruj ono što hvata spisak $1.
^set ip next-hop (\S+)$ ¦ Send it to the router $1. ¦ Pošalji ga ruteru $1.
^ip policy route-map (\w+)$ ¦ Hang the rule $1 on the port where traffic comes in. ¦ Okači pravilo $1 na port na kom saobraćaj ulazi.
^vrf definition (\w+)$ ¦ Makes a separate routing table called $1. ¦ Pravi odvojenu tabelu rutiranja po imenu $1.
^vrf forwarding (\w+)$ ¦ This port belongs to the VRF $1. Attention: it deletes the IP address, so type the address after it. ¦ Ovaj port pripada VRF-u $1. Pazi: briše IP adresu, pa adresu kucaj posle.
^address-family ipv4$ ¦ Allow IPv4 in it. ¦ Dozvoli IPv4 u njemu.
^address-family ipv6( unicast)?$ ¦ Opens the part for IPv6 routes. ¦ Otvori deo za IPv6 rute.
^router ospf (\d+)$ ¦ Starts OSPF, process $1. The number is valid only on this router. ¦ Pokrene OSPF, proces $1. Broj važi samo na ovom ruteru.
^router ospfv3 (\d+)$ ¦ Starts OSPFv3, process $1. ¦ Pokrene OSPFv3, proces $1.
^router eigrp (\d+)$ ¦ Starts EIGRP. $1 is the AS number, the neighbor must have the same. ¦ Pokrene EIGRP. $1 je AS broj, neighbor mora imati isti.
^router bgp (\d+)$ ¦ Starts BGP. My AS number is $1. ¦ Pokrene BGP. Moj AS broj je $1.
^(bgp )?router-id (\S+)$ ¦ The name of this router is $2. ¦ Ime ovog rutera je $2.
^network (\S+) (0\.\S+) area (\d+)$ ¦ Run OSPF on ports whose address is in $1 (wildcard $2), in area $3. ¦ Pokreni OSPF na portovima čija je adresa u $1 (wildcard $2), u area $3.
^network (\S+) mask (\S+)$ ¦ Announce the network $1 with the mask $2, if exactly that one is in the routing table. ¦ Oglasi mrežu $1 sa maskom $2, ako je baš takva u tabeli rutiranja.
^network 10\.0\.0\.0 0\.255\.255\.255$ ¦ Run EIGRP on all ports whose address starts with 10. ¦ Pokreni EIGRP na svim portovima čija adresa počinje sa 10.
^variance 2$ ¦ Also use the spare route, if it is not more than 2 times worse. ¦ Koristi i rezervni put, ako nije više od 2 puta lošiji.
^show ip eigrp neighbors$ ¦ Shows the EIGRP neighbors. ¦ Pokaže EIGRP neighbor-e.
^show ip eigrp topology all-links$ ¦ Shows all the known routes, also those that are not a safe spare. ¦ Pokaže sve poznate puteve, i one koji nisu bezbedna rezerva.
^P (\S+), 1 successors, FD is (\d+)$ ¦ P = calm, good. The network $1 has one best route, my best metric is $2. ¦ P = mirno, dobro. Mreža $1 ima jedan najbolji put, moja najbolja metrika je $2.
^via (\S+) \((\d+)/(\d+)\), (\S+)( +<-.*)?$ ¦ Through $1: for me it is $2, for the neighbor $3 (RD). Exit port $4. ¦ Preko $1: za mene je $2, za neighbor-a $3 (RD). Izlazni port $4.
^ip ospf (\d+) area (\d+)$ ¦ This port runs OSPF, process $1, area $2. ¦ Ovaj port radi OSPF, proces $1, area $2.
^passive-interface default$ ¦ All ports are silent: no hello, but the networks are announced. ¦ Svi portovi ćute: nema hello, ali se mreže oglašavaju.
^no passive-interface (\S+)$ ¦ Except $1: there is a router there, talk to him. ¦ Osim $1: tamo je ruter, pričaj sa njim.
^passive-interface (\S+)$ ¦ The port $1 is silent, but its network is announced. ¦ Port $1 ćuti, ali se njegova mreža oglašava.
^default-information originate metric (\d+)$ ¦ I tell the others: the exit is with me, the price is $1. The lower one is chosen. ¦ Kažem ostalima: izlaz je kod mene, cost je $1. Bira se manji.
^default-information originate$ ¦ I tell the others: for everything unknown come to me. ¦ Kažem ostalima: za sve nepoznato dođite kod mene.
^show ip ospf neighbor$ ¦ Shows the OSPF neighbors. ¦ Pokaže OSPF neighbor-e.
^Neighbor ID +Pri +State ¦ Columns: name of the neighbor, his priority for DR, state, in how much time I declare him dead, his address, my port. ¦ Kolone: ime neighbor-a, njegova prednost za DR, stanje, za koliko ga proglašavam mrtvim, njegova adresa, moj port.
^2\.2\.2\.2 +1 +FULL/DR ¦ FULL = we have the same map. He is the DR. ¦ FULL = imamo istu mapu. On je DR.
^show ip ospf interface brief$ ¦ Shows the OSPF ports, one row each. ¦ Pokaže OSPF portove, po jedan red.
^Interface +PID +Area ¦ Columns: port, process, area, address, price, my role, neighbors (Full / all). ¦ Kolone: port, proces, area, adresa, cost, moja uloga, neighbor-i (Full / svi).
^Gi0/0 +1 +0 +10\.0\.12\.1 ¦ I am the BDR here, I have 1 neighbor and he is Full. ¦ Ovde sam BDR, imam 1 neighbor-a i on je Full.
^auto-cost reference-bandwidth (\d+)$ ¦ The new price list: a link of $1 Mbps costs 1. Type it on all routers. ¦ Nov cenovnik: link od $1 Mbps košta 1. Ukucaj na svim ruterima.
^ip ospf cost (\d+)$ ¦ The price of this port is $1, set by hand. ¦ Cost ovog porta je $1, ručno.
^ip ospf priority (\d+)$ ¦ For the election of the DR I have $1. The highest wins. ¦ Za izbor DR-a imam $1. Najveći pobeđuje.
^ip ospf network point-to-point$ ¦ There are only two of us on the cable, do not elect a DR. ¦ Na kablu smo samo nas dvojica, ne biraj DR.
^area (\d+) range (\S+) (\S+) not-advertise$ ¦ Hide the network $2 from the other areas. ¦ Sakrij mrežu $2 od drugih area.
^area (\d+) range (\S+)( \S+)?$ ¦ All the small networks from area $1 announce as one: $2. ¦ Sve male mreže iz area $1 oglasi kao jednu: $2.
^area (\d+) filter-list prefix (\w+) in$ ¦ Into area $1 let in only what the list $2 allows. ¦ U area $1 pusti samo ono što dozvoljava spisak $2.
^area (\d+) stub no-summary$ ¦ On the ABR: to area $1 send only the default route (totally stubby). ¦ Na ABR-u: u area $1 šalji samo default rutu (totally stubby).
^area (\d+) stub$ ¦ Area $1 does not receive external routes, but a default. On all routers in it. ¦ Area $1 ne prima spoljne rute, nego default. Na svim ruterima u njoj.
^area (\d+) virtual-link (\S+)$ ¦ An imaginary cable of area 0 through area $1, to the router $2. ¦ Zamišljeni kabl area 0 kroz area $1, do rutera $2.
^show ip ospf virtual-links$ ¦ Shows whether that imaginary cable works. ¦ Pokaže da li taj zamišljeni kabl radi.
^ip prefix-list (\S+) deny (\S+)$ ¦ On the list $1: the network $2 no. ¦ Na spisku $1: mreža $2 ne.
^ip prefix-list (\S+) permit 0\.0\.0\.0/0 le 32$ ¦ On the list $1: everything else yes. ¦ Na spisku $1: sve ostalo da.
^ip prefix-list (\S+) permit (\S+)$ ¦ On the list $1: only the network $2 yes. ¦ Na spisku $1: samo mreža $2 da.
^ospfv3 (\d+) (ipv\d) area (\d+)$ ¦ This port carries $2 through OSPFv3, process $1, area $3. ¦ Ovaj port nosi $2 kroz OSPFv3, proces $1, area $3.
^ospfv3 network point-to-point$ ¦ Only two of us, without a DR. ¦ Samo nas dvojica, bez DR-a.
^show ospfv3 (ipv4 |ipv6 )?neighbor$ ¦ Shows the OSPFv3 neighbors. ¦ Pokaže OSPFv3 neighbor-e.
^show ospfv3 interface brief$ ¦ Shows the OSPFv3 ports, one row each. ¦ Pokaže OSPFv3 portove, po jedan red.
^show ipv6 route ospf$ ¦ Shows IPv6 routes from OSPF. ¦ Pokaže IPv6 rute od OSPF-a.
^show ip ospf interface (\S+)$ ¦ Shows everything OSPF knows about the port $1. ¦ Pokaže sve što OSPF zna o portu $1.
^Internet Address (\S+), Area (\d+)$ ¦ The address is $1, the area $2. The mask and area must be the same on both ends. ¦ Adresa je $1, area $2. Maska i area moraju biti iste na oba kraja.
^Network Type BROADCAST, Cost: (\d+)$ ¦ The network type is broadcast (there is a DR), the price is $1. ¦ Vrsta mreže je broadcast (ima DR), cost je $1.
^Timer intervals: Hello (\d+), Dead (\d+)$ ¦ I say hello every $1 seconds, after $2 I declare the neighbor dead. It must be the same on both ends. ¦ Javljam se na svakih $1 sekundi, posle $2 neighbor-a proglašavam mrtvim. Mora biti isto na oba kraja.
^OSPF-1 HELLO.*Mismatched hello parameters from (\S+)$ ¦ The settings in the hello message from $1 are not the same as mine. ¦ Podešavanja u hello poruci od $1 nisu ista kao moja.
^OSPF-1 HELLO.*Dead R (\d+) C (\d+), Hello R (\d+) C (\d+) ¦ R = received from the neighbor, C = configured at my place. Dead: he $1, I $2. Hello: he $3, I $4. ¦ R = primljeno od neighbor-a, C = podešeno kod mene. Dead: on $1, ja $2. Hello: on $3, ja $4.
^debug ip ospf hello$ ¦ Shows hello messages live. ¦ Uživo pokazuje hello poruke.
^show ip ospf database summary (\S+)$ ¦ Shows the LSA type 3 for the network $1. ¦ Pokaže LSA tip 3 za mrežu $1.
^Link State ID: (\S+) ¦ The network that is announced: $1. ¦ Mreža koja se oglašava: $1.
^Advertising Router: (\S+)$ ¦ Who wrote this page: the ABR $1. ¦ Ko je napisao ovaj list: ABR $1.
^Network Mask: (\S+)$ ¦ Its mask is $1. ¦ Njena maska je $1.
^MTID: 0 +Metric: (\d+)$ ¦ From the ABR to that network it costs $1. Add your road to the ABR. ¦ Od ABR-a do te mreže košta $1. Dodaj svoj put do ABR-a.
^neighbor (\S+) remote-as (\d+)$ ¦ My neighbor is $1, and he is in AS $2. ¦ Neighbor mi je $1, a on je u AS $2.
^neighbor (\S+) activate$ ¦ Exchange routes of this family with him. ¦ Razmenjuj sa njim rute ove familije.
^neighbor (\S+) route-map (\S+) in$ ¦ Everything that comes from $1 goes through the rule $2. ¦ Sve što stigne od $1 prolazi kroz pravilo $2.
^neighbor (\S+) route-map (\S+) out$ ¦ Everything that I send to $1 goes through the rule $2. ¦ Sve što šaljem ka $1 prolazi kroz pravilo $2.
^neighbor (\S+) prefix-list (\S+) out$ ¦ To the neighbor $1 I send only the networks from the list $2. ¦ Neighbor-u $1 šaljem samo mreže sa spiska $2.
^neighbor (\S+) filter-list (\d+) out$ ¦ To the neighbor $1 I send only the routes from AS list $2. ¦ Neighbor-u $1 šaljem samo rute sa AS spiska $2.
^neighbor (\S+) send-community$ ¦ Send him the labels too. By default they are taken off. ¦ Šalji mu i oznake. Podrazumevano se skidaju.
^neighbor (\S+) update-source loopback0$ ¦ When I speak to him, I introduce myself with the address of loopback0. ¦ Kad mu se javljam, predstavljam se adresom sa loopback0.
^neighbor (\S+) ebgp-multihop (\d+)$ ¦ He is not right next to me: the message may pass $2 hops. ¦ On nije odmah do mene: poruka sme da pređe $2 skoka.
^show ip bgp summary$|^show bgp ipv4 unicast summary$ ¦ Shows all BGP neighbors, one row each. ¦ Pokaže sve BGP neighbor-e, po jedan red.
^Neighbor +V +AS +Up/Down ¦ Columns: neighbor, BGP version, his AS, how long it works, state or number of received routes. ¦ Kolone: neighbor, verzija BGP-a, njegov AS, koliko dugo radi, stanje ili broj primljenih ruta.
^Neighbor +V +AS +MsgRcvd ¦ Columns: neighbor, version, his AS, received and sent messages, how long it works, state or number of routes. ¦ Kolone: neighbor, verzija, njegov AS, primljene i poslate poruke, koliko dugo radi, stanje ili broj ruta.
^(\S+) +4 +(\d+) .*(never) +Active$ ¦ With $1 it never worked. Active = I am calling, and nobody answers. ¦ Sa $1 nikad nije radilo. Active = zovem, a niko se ne javlja.
^(\S+) +4 +(\d+) .* (\d+)$ ¦ With $1 it works. A number = good: that many routes were received ($3). ¦ Sa $1 radi. Broj = dobro: toliko je ruta primljeno ($3).
^show ip bgp$ ¦ Shows the BGP table: all paths. ¦ Pokaže BGP tabelu: sve puteve.
^Network +Next Hop ¦ Columns: network, next router, MED, local preference, weight, AS path. ¦ Kolone: mreža, sledeći ruter, MED, local preference, weight, AS putanja.
^Next Hop +Metric ¦ Columns: next router, MED, local preference, weight, AS path. ¦ Kolone: sledeći ruter, MED, local preference, weight, AS putanja.
^\*> +10\.10\.0\.0/16 ¦ * = valid, > = the best. 0.0.0.0 = this network is mine. ¦ * = ispravna, > = najbolja. 0.0.0.0 = ova mreža je moja.
^\*> +10\.20\.0\.0/16 ¦ Learned from 10.1.12.2, it was born in AS 65200. i = came in with the network command. ¦ Naučeno od 10.1.12.2, nastala je u AS 65200. i = ušla je komandom network.
^s> +(\S+) ¦ s = suppressed: the small network $1 is not sent, because the big one is. ¦ s = suppressed: mala mreža $1 se ne šalje, jer se šalje velika.
^A 192\.0 ¦ Offer A: MED 50, path through two AS. ¦ Ponuda A: MED 50, put kroz dva AS-a.
^B 198\.51 ¦ Offer B: MED 10, path through two AS. ¦ Ponuda B: MED 10, put kroz dva AS-a.
^C 203\.0 ¦ Offer C: MED 0, but the path is longer, three AS. ¦ Ponuda C: MED 0, ali je put duži, tri AS-a.
^aggregate-address (\S+) (\S+) summary-only$ ¦ Announce only the one big network $1, do not send the small ones. ¦ Oglasi samo jednu veliku mrežu $1, male ne šalji.
^maximum-paths (\d+)$ ¦ Use up to $1 equal paths at the same time. ¦ Koristi do $1 jednaka puta istovremeno.
^show ip bgp neighbors (\S+) advertised-routes$ ¦ Shows what I send to the neighbor $1. ¦ Pokaže šta šaljem neighbor-u $1.
^show ip bgp neighbors (\S+) routes$ ¦ Shows what I received from $1 and accepted. ¦ Pokaže šta sam primio od $1 i prihvatio.
^show ip bgp regexp _200\$$ ¦ Shows the routes that were born in AS 200 (_ = space, $ = end). ¦ Pokaže rute koje su nastale u AS 200 (_ = razmak, $ = kraj).
^ip as-path access-list 1 permit \^\$$ ¦ List 1: only routes with an empty path, that is, mine. ¦ Spisak 1: samo rute sa praznom putanjom, to jest moje.
^set metric (\d+)$ ¦ Give the route MED $1. ¦ Daj ruti MED $1.
^set local-preference (\d+)$ ¦ Give the route local preference $1. The higher one is chosen in the whole AS. ¦ Daj ruti local preference $1. U celom AS-u se bira veći.
^set as-path prepend (.+)$ ¦ Write my AS several times, so that the path looks longer. ¦ Upiši moj AS više puta, da put izgleda duži.
^set community (\S+) additive$ ¦ Stick on the label $1, and keep the old ones. ¦ Zalepi oznaku $1, a stare zadrži.
^ip bgp-community new-format$ ¦ Write labels as AS:number, and not as one big number. ¦ Piši oznake kao AS:broj, a ne kao jedan veliki broj.
^ip community-list standard (\w+) permit (\S+)$ ¦ A list called $1: routes with the label $2. ¦ Spisak po imenu $1: rute sa oznakom $2.
^clear ip bgp (\S+) soft( out)?$ ¦ Apply the new rules to $1 without breaking the session. ¦ Primeni nova pravila na $1 bez prekidanja sesije.
^%BGP-3-NOTIFICATION ¦ BGP reports an error to the neighbor. 2/2 is the code ... ¦ BGP javlja grešku neighbor-u. 2/2 je šifra ...
^\(peer in wrong AS\) ¦ ... which means: the wrong AS number was typed. ¦ ... koja znači: upisan je pogrešan AS broj.
^\^ +start ¦ ^ = beginning of the path, $ = end. ¦ ^ = početak putanje, $ = kraj.
^_ +space ¦ _ = space between two numbers, a dot = any one character. ¦ _ = razmak između dva broja, tačka = bilo koji jedan znak.
^\* +0 or more ¦ * = nothing or many times, + = at least once. ¦ * = nijednom ili više puta, + = bar jednom.
^\[1-5\] ¦ [1-5] = one of these digits. ^$ = empty path, my route. ¦ [1-5] = jedna od tih cifara. ^$ = prazna putanja, moja ruta.
^ip pim rp-address (\S+)$ ¦ The meeting place (RP) is the router $1. The same on all routers. ¦ Mesto susreta (RP) je ruter $1. Isto na svim ruterima.
^ip msdp peer (\S+) connect-source loopback0$ ¦ Exchange news about sources with the RP $1, and introduce yourself with loopback0. ¦ Razmenjuj vesti o izvorima sa RP-om $1, a predstavi se sa loopback0.
^ip msdp originator-id loopback0$ ¦ In the messages sign with the address of loopback0, because the RP address is the same on both. ¦ U porukama se potpiši adresom sa loopback0, jer je RP adresa na oba ista.
^show ip mroute (\S+)$ ¦ Shows the tree for the group $1. ¦ Pokaže tree za grupu $1.
^\(\*, (\S+)\), RP (\S+), flags: SJC$ ¦ The shared tree of the group $1, over the RP $2. C = a viewer is directly connected. ¦ Zajednički tree grupe $1, preko RP-a $2. C = gledalac je direktno povezan.
^\((\d\S+), (\S+)\), flags: JT$ ¦ The tree straight from the source $1. T = the stream already goes this shorter way. ¦ Tree pravo od izvora $1. T = strim već ide ovim kraćim putem.
^Incoming interface: Null, RPF nbr 0\.0\.0\.0$ ¦ Null = the router does not know the way back to the source. This is the fault. ¦ Null = ruter ne zna put nazad do izvora. Ovo je kvar.
^Incoming interface: (\S+), RPF nbr (\S+)$ ¦ The stream may come in only on $1, from the neighbor $2. ¦ Strim sme da uđe samo na $1, od neighbor-a $2.
^Outgoing interface list:$ ¦ The list of ports on which it goes out: ¦ Spisak portova na kojima izlazi:
^(Gi\S+), Forward/Sparse$ ¦ It is sent out on $1. ¦ Šalje se na $1.
^show ip igmp groups$ ¦ Shows which groups viewers asked for. ¦ Pokaže koje su grupe gledaoci tražili.
^show ip pim neighbor$ ¦ Shows the PIM neighbors. ¦ Pokaže PIM neighbor-e.
^show ip rpf (\S+)$ ¦ Shows on which port I expect the source $1. ¦ Pokaže na kom portu očekujem izvor $1.
^class-map match-any (\S+)$ ¦ A drawer called $1. One condition is enough. ¦ Fioka po imenu $1. Dovoljan je jedan uslov.
^class-map match-all (\S+)$ ¦ A drawer called $1. All conditions must be met. ¦ Fioka po imenu $1. Moraju svi uslovi.
^match dscp (\S+)$ ¦ Into it go packets with the label $1. ¦ U nju idu paketi sa oznakom $1.
^match access-group name (\S+)$ ¦ Into it goes what the list $1 catches. ¦ U nju ide ono što hvata spisak $1.
^policy-map ([\w-]+)$ ¦ A plan called $1: what is done with which drawer. ¦ Plan po imenu $1: šta se radi sa kojom fiokom.
^class class-default$ ¦ For everything else: ¦ Za sve ostalo:
^class ([\w-]+)$ ¦ For the drawer $1: ¦ Za fioku $1:
^priority percent (\d+)$ ¦ The fast lane: always first, but at most $1 % when the link is full. ¦ Brza traka: uvek prva, ali najviše $1 % kad je link pun.
@vrrp ^priority (\d+)$ ¦ My priority is $1. The highest becomes Master. ¦ Moja prednost je $1. Najveći postaje Master.
^priority (\d+)$ ¦ The fast lane: always first, but at most $1 kbps when the link is full. ¦ Brza traka: uvek prva, ali najviše $1 kbps kad je link pun.
^bandwidth remaining percent (\d+)$ ¦ At least $1 % of what remains after the fast lane. ¦ Najmanje $1 % od onoga što ostane posle brze trake.
^bandwidth percent (\d+)$ ¦ At least $1 % when the link is full. ¦ Najmanje $1 % kad je link pun.
^bandwidth (\d+)$ ¦ At least $1 kbps when the link is full. ¦ Najmanje $1 kbps kad je link pun.
^random-detect dscp-based$ ¦ WRED: before the queue is full, drop a packet here and there, by the label. ¦ WRED: pre nego što se red napuni, baci poneki paket, po oznaci.
^fair-queue$ ¦ Divide fairly among all the conversations. ¦ Podeli pravedno među svim razgovorima.
^service-policy type inspect (\S+)$ ¦ Between these two zones the plan $1 applies. ¦ Između ove dve zone važi plan $1.
^service-policy output (\S+)$ ¦ Hang the plan $1 on the exit. ¦ Okači plan $1 na izlaz.
^service-policy input (\S+)$ ¦ Hang the plan $1 on the entrance. ¦ Okači plan $1 na ulaz.
^service-policy ([\w-]+)$ ¦ Inside it use the plan $1: a plan inside a plan. ¦ Unutar toga koristi plan $1: plan u planu.
^set dscp (\S+)$ ¦ Write the label $1 on the packet. ¦ Upiši na paket oznaku $1.
^police cir (\d+) pir (\d+)$ ¦ Two speeds: the paid one $1 bps and the highest $2 bps. ¦ Dve brzine: plaćena $1 bps i najveća $2 bps.
^police (cir )?(\d+) conform-action transmit exceed-action drop$ ¦ The limit is $2 bits per second. Within it send, above it drop. ¦ Granica je $2 bita u sekundi. U granici pošalji, preko nje baci.
^conform-action transmit$ ¦ Within the paid speed: send. ¦ U okviru plaćene brzine: pošalji.
^exceed-action set-dscp-transmit (\S+)$ ¦ Above it: send, but with the worse label $1. ¦ Preko nje: pošalji, ali sa gorom oznakom $1.
^violate-action drop$ ¦ Above the highest: drop. ¦ Preko najveće: baci.
^shape average 50m$ ¦ Slow down to 50 Mbps, the surplus waits. ¦ Uspori na 50 Mbps, višak čeka.
^shape average (\d+)$ ¦ Slow down to $1 bits per second, the surplus waits in the queue. ¦ Uspori na $1 bita u sekundi, višak čeka u redu.
^show policy-map interface (\S+)( output)?$ ¦ Shows how much each drawer caught on the port $1 and how much was dropped. ¦ Pokaže koliko je koja fioka uhvatila na portu $1 i koliko je bačeno.
^Class-map: ([\w-]+) \(match-any\)$ ¦ The numbers for the drawer $1: ¦ Brojke za fioku $1:
^0 packets, 0 bytes$ ¦ Nothing falls into it. The label was lost somewhere before. ¦ Ništa ne upada u nju. Oznaka se negde ranije izgubila.
^(\d+) packets(, \d+ bytes)?$ ¦ $1 packets went here. ¦ Ovde je otišlo $1 paketa.
^Match: dscp ef \(46\)$ ¦ It looks for the label EF. ¦ Traži oznaku EF.
^drop rate (\d+) bps$ ¦ Now $1 bits per second are being dropped. ¦ Sada se baca $1 bita u sekundi.
^Priority: 20% \((\d+) kbps\), b/w exceed drops: 0$ ¦ The fast lane has 20 %, nothing was dropped. Good. ¦ Brza traka ima 20 %, ništa nije bačeno. Dobro.
^Priority: 20% \((\d+) kbps\), b/w exceed drops: (\d+)$ ¦ The fast lane has 20 %, and $2 packets of voice were dropped. Too little. ¦ Brza traka ima 20 %, a bačeno je $2 paketa glasa. Premalo je.
^ntp server (\S+) prefer$ ¦ Take the time from $1, that one first. ¦ Uzmi vreme od $1, taj je prvi izbor.
^ntp server (\S+) key (\d+)$ ¦ Take the time from $1, and prove it with key $2. ¦ Uzmi vreme od $1, uz proveru ključem $2.
^ntp server (\S+)$ ¦ Take the time from $1. ¦ Uzmi vreme od $1.
^ntp authentication-key 1 md5 (\S+)$ ¦ Key number 1, its secret is $1. ¦ Ključ broj 1, tajna mu je $1.
^ntp authenticate$ ¦ Check keys at all. ¦ Uopšte proveravaj ključeve.
^ntp trusted-key 1$ ¦ I trust key 1. ¦ Ključu 1 verujem.
^ntp peer (\S+)$ ¦ $1 and I help each other with the time. ¦ $1 i ja pomažemo jedan drugom oko vremena.
^ntp master (\d+)$ ¦ If there is nobody better, I serve my own clock as stratum $1. ¦ Ako nema boljeg, služim svoj sat kao stratum $1.
^show ntp associations$ ¦ Shows all the servers for time. ¦ Pokaže sve servere za vreme.
^address +ref clock ¦ Columns: server, from whom he has the time, stratum, when I last asked, how often I ask, reach (377 = all 8 last answers arrived). ¦ Kolone: server, od koga on ima vreme, stratum, kad sam poslednji put pitao, koliko često pitam, reach (377 = stiglo svih poslednjih 8 odgovora).
^\*~10 ¦ * = I follow this one. .GPS. = his clock is from a satellite. ¦ * = ovog pratim. .GPS. = njegov sat je sa satelita.
^\+~10 ¦ + = good, he is in reserve. ¦ + = dobar, u rezervi je.
^show ntp status$ ¦ Shows whether my clock is synchronized. ¦ Pokaže da li je moj sat usklađen.
^Clock is synchronized, stratum (\d+) ¦ It is. I am stratum $1. ¦ Jeste. Ja sam stratum $1.
^ptp mode boundary$ ¦ The switch has its own exact clock: it takes it from above and gives it below. ¦ Svič ima svoj tačan sat: uzima ga odozgo, a daje nadole.
^show ptp clock$ ¦ Shows the state of the exact clock. ¦ Pokaže stanje tačnog sata.
^PTP Device Type ¦ The mode of work: boundary clock. ¦ Način rada: boundary clock.
^Priority1: 128$ ¦ The number for choosing the main clock. The lowest wins, 128 is the default. ¦ Broj za izbor glavnog sata. Najmanji pobeđuje, 128 je podrazumevan.
^Offset From Master\(ns\): (\d+)$ ¦ I differ from the main clock by $1 nanoseconds. ¦ Od glavnog sata odstupam $1 nanosekundi.
^Steps Removed: (\d+)$ ¦ I am $1 step away from the main clock. ¦ Od glavnog sata sam udaljen $1 korak.
^standby version 2$ ¦ Use HSRP version 2, on both sides. ¦ Koristi HSRP verziju 2, na obe strane.
^standby (\d+) ip (\S+)$ ¦ Group $1: the common address, the gateway for computers, is $2. ¦ Grupa $1: zajednička adresa, gateway za računare, je $2.
^standby (\d+) priority (\d+)$ ¦ In group $1 I have $2. The highest is active. ¦ U grupi $1 imam $2. Najveći je active.
^standby (\d+) preempt$ ¦ If I am better, I take over at once. ¦ Ako sam bolji, odmah preuzimam.
^standby (\d+) preempt delay minimum (\d+) reload (\d+)$ ¦ I take over, but I wait $2 seconds, and after a restart $3, so that OSPF learns the routes first. ¦ Preuzimam, ali čekam $2 sekundi, a posle restarta $3, da OSPF prvo nauči rute.
^standby (\d+) preempt delay minimum (\d+)$ ¦ I take over, but only after $2 seconds of calm. ¦ Preuzimam, ali tek posle $2 sekundi mira.
^standby (\d+) track (\d+) decrement (\d+)$ ¦ If watcher $2 goes down, I have $3 less, so the other takes over. ¦ Ako posmatrač $2 padne, imam $3 manje, pa drugi preuzme.
^track (\d+) interface (\S+) line-protocol$ ¦ Watcher $1: does the port $2 work? ¦ Posmatrač $1: da li port $2 radi?
^track (\d+) ip sla (\d+) reachability$ ¦ Watcher $1: does test $2 succeed? ¦ Posmatrač $1: da li test $2 uspeva?
^track (\d+) decrement (\d+)$ ¦ If watcher $1 goes down, I have $2 less. ¦ Ako posmatrač $1 padne, imam $2 manje.
^delay down (\d+) up (\d+)$ ¦ Report the fall only after $1 seconds, and the recovery after $2. ¦ Pad javi tek posle $1 sekundi, a oporavak posle $2.
^show track (\d+)$ ¦ Shows watcher $1. ¦ Pokaže posmatrača $1.
^Reachability is Up$ ¦ The test succeeds. ¦ Test uspeva.
^show standby brief$ ¦ Shows HSRP, one row per group. ¦ Pokaže HSRP, po jedan red za grupu.
^Interface +Grp +Pri P State ¦ Columns: port, group, priority, P = preempt is on, my role, who is active, who is standby, the common address. ¦ Kolone: port, grupa, prednost, P = preempt je uključen, moja uloga, ko je active, ko je standby, zajednička adresa.
^Vl10 +10 +110 P Active +local +10 ¦ I am active (local = me), the spare is 10.1.10.3. ¦ Ja sam active (local = ja), rezerva je 10.1.10.3.
^Vl10 +10 +110 P Active +local +unknown ¦ I am active, but I do not see the other one (unknown). They do not hear each other. ¦ Ja sam active, ali drugog ne vidim (unknown). Ne čuju se.
^R1: Vl10 ¦ R1 says: I am active, I do not see the other. ¦ R1 kaže: ja sam active, drugog ne vidim.
^R2: Vl10 ¦ R2 says the same. Both are active, and that is a fault. ¦ R2 kaže isto. Oba su active, a to je kvar.
^%HSRP-5-STATECHANGE: (\S+) Grp (\d+) state (\w+) -> (\w+)$ ¦ In group $2 the role changed: from $3 to $4. ¦ U grupi $2 promenila se uloga: iz $3 u $4.
^fhrp version vrrp v3$ ¦ Switch on VRRP version 3 for the whole device. ¦ Uključi VRRP verziju 3 za ceo uređaj.
^vrrp (\d+) address-family ipv4$ ¦ Opens the menu of VRRP group $1. ¦ Otvori meni VRRP grupe $1.
^address (\d\S+)$ ¦ The common address, the gateway for computers: $1. ¦ Zajednička adresa, gateway za računare: $1.
^priority (\d+)$ ¦ My priority is $1. ¦ Moja prednost je $1.
^show vrrp brief$ ¦ Shows VRRP, one row per group. ¦ Pokaže VRRP, po jedan red za grupu.
^Interface +Grp A-F ¦ Columns: port, group, IP version, priority, is the address really mine, preempt, role, addresses. ¦ Kolone: port, grupa, verzija IP-a, prednost, da li je adresa stvarno moja, preempt, uloga, adrese.
^Vl22 +22 ¦ I am the MASTER, preempt is on (Y). ¦ Ja sam MASTER, preempt je uključen (Y).
^glbp (\d+) ip (\S+)$ ¦ GLBP group $1, the common address is $2. ¦ GLBP grupa $1, zajednička adresa je $2.
^glbp (\d+) load-balancing weighted$ ¦ Divide the computers by strength of the router. ¦ Podeli računare po snazi rutera.
^glbp (\d+) weighting (\d+)$ ¦ My strength is $2. ¦ Moja snaga je $2.
^ip nat inside$ ¦ Here is the inner side, toward the computers. ¦ Ovde je unutrašnja strana, ka računarima.
^ip nat outside$ ¦ Here is the outer side, toward the internet. ¦ Ovde je spoljna strana, ka internetu.
^ip nat inside source list (\w+) interface (\S+) overload$ ¦ Whoever is on the list $1 goes out with the address of the port $2. overload = many share one address. ¦ Ko je na spisku $1, izlazi sa adresom porta $2. overload = mnogi dele jednu adresu.
^ip nat inside source list (\w+) pool (\w+) overload$ ¦ Those from the list $1 share the addresses from the pool $2, by ports. ¦ Oni sa spiska $1 dele adrese iz pool-a $2, po portovima.
^ip nat inside source list (\w+) pool (\w+)$ ¦ Each one from the list $1 gets one address from the pool $2. ¦ Svako sa spiska $1 dobije jednu adresu iz pool-a $2.
^ip nat inside source static tcp (\S+) (\d+) interface (\S+) (\d+)$ ¦ Who comes to the address of the port $3 on $4 goes to the server $1. ¦ Ko dođe na adresu porta $3 na $4, ide na server $1.
^ip nat inside source static tcp (\S+) (\d+) (\S+) (\d+)$ ¦ Who comes to $3 on port $4 goes to the server $1. ¦ Ko dođe na $3 na port $4, ide na server $1.
^ip nat inside source static (\S+) (\S+)$ ¦ The server $1 is always seen from outside as $2. ¦ Server $1 se spolja uvek vidi kao $2.
^ip nat outside source static (\S+) (\S+) add-route$ ¦ The foreign server $1 is seen by our people as $2. add-route = add the route to it at once. ¦ Tuđi server $1 naši ljudi vide kao $2. add-route = odmah dodaj i rutu do njega.
^ip nat pool (\w+) (\S+) (\S+) prefix-length (\d+)$ ¦ A pool of addresses called $1: from $2 to $3. ¦ Pool adresa po imenu $1: od $2 do $3.
^! or, shared by ports:$ ¦ Everything after ! is only a note. ¦ Sve posle ! je samo beleška.
^ip nat translation timeout (\d+)$ ¦ Forget a translation after $1 seconds of silence. ¦ Zaboravi prevod posle $1 sekundi tišine.
^clear ip nat translation \*$ ¦ Delete all translations. It breaks everybody's connections! ¦ Obriši sve prevode. Prekida svima veze!
^show ip nat statistics$ ¦ Shows how many translations there are and which ports are inside and outside. ¦ Pokaže koliko ima prevoda i koji su portovi inside i outside.
^debug ip nat$ ¦ Shows translation live. ¦ Uživo pokazuje prevođenje.
^show ip nat translations$ ¦ Shows who is hidden behind which address. ¦ Pokaže ko se krije iza koje adrese.
^Pro +Inside global ¦ Columns: protocol, our public address, our private address, the foreign server. ¦ Kolone: protokol, naša javna adresa, naša privatna adresa, tuđi server.
^--- +203\.0\.113\.20 ¦ The permanent row: the server 10.1.1.20 always has this public address. --- = nobody is talking with it yet. ¦ Stalni red: server 10.1.1.20 uvek ima ovu javnu adresu. --- = još niko ne priča sa njim.
^tcp +(\S+) +(\S+) .*(198\S+)$ ¦ The computer $2 is seen on the internet as $1, and talks with $3. ¦ Računar $2 se na internetu vidi kao $1, a priča sa $3.
^tunnel source (\S+)$ ¦ My end of the tunnel: the port $1. ¦ Moj kraj tunela: port $1.
^tunnel destination (\S+)$ ¦ The other end: the public address $1. ¦ Drugi kraj: javna adresa $1.
^tunnel mode ipsec ipv4$ ¦ The tunnel is only IPsec, without GRE (VTI). ¦ Tunel je samo IPsec, bez GRE-a (VTI).
^tunnel protection ipsec profile (\w+)$ ¦ Lock everything in the tunnel as the profile $1 says. ¦ Zaključaj sve u tunelu kako kaže profil $1.
^ip mtu (\d+)$ ¦ The biggest packet in the tunnel is $1 bytes, to leave room for headers. ¦ Najveći paket u tunelu je $1 bajtova, da ostane mesta za header-e.
^ip tcp adjust-mss (\d+)$ ¦ Tell TCP to put at most $1 bytes of data into a packet. ¦ Kaži TCP-u da u paket stavlja najviše $1 bajtova podataka.
^keepalive 5 3$ ¦ Ask every 5 seconds whether the other side is alive. After 3 without an answer the tunnel goes down. ¦ Na svakih 5 sekundi pitaj da li je druga strana živa. Posle 3 bez odgovora tunel pada.
^crypto isakmp policy (\d+)$ ¦ Phase 1, offer number $1: how we make the safe room. ¦ Faza 1, ponuda broj $1: kako pravimo sigurnu sobu.
^encryption aes 256$ ¦ Lock with AES, key 256 bits. ¦ Zaključaj sa AES, ključ 256 bita.
^hash sha256$ ¦ Check with SHA-256 whether something was changed. ¦ Proveri sa SHA-256 da li je nešto menjano.
^authentication pre-share$ ¦ We prove who we are with a common password. ¦ Ko smo dokazujemo zajedničkom lozinkom.
^group (\d+)$ ¦ The strength of Diffie-Hellman (mixing the colors): group $1. ¦ Jačina Diffie-Hellman-a (mešanje boja): grupa $1.
^crypto isakmp key (\S+) address (\S+)$ ¦ The common password with $2 is $1. ¦ Zajednička lozinka sa $2 je $1.
^crypto ipsec transform-set (\w+) esp-aes 256 esp-sha256-hmac$ ¦ Phase 2, the recipe $1: AES 256 locks, SHA-256 is the seal. ¦ Faza 2, recept $1: AES 256 zaključava, SHA-256 je pečat.
^crypto ipsec profile (\w+)$ ¦ The profile $1: which recipe I use. ¦ Profil $1: koji recept koristim.
^set transform-set (\w+)$ ¦ Use the recipe $1. ¦ Koristi recept $1.
^crypto map (\w+) (\d+) ipsec-isakmp$ ¦ The crypto map $1, item $2. ¦ Crypto mapa $1, stavka $2.
^crypto map (\w+)$ ¦ Hang the map $1 on the outer port. ¦ Okači mapu $1 na spoljni port.
^set peer (\S+)$ ¦ The other side is $1. ¦ Druga strana je $1.
^show crypto isakmp sa$ ¦ Shows phase 1. ¦ Pokaže fazu 1.
^dst +src +state ¦ Columns: the other side, me, state. ¦ Kolone: druga strana, ja, stanje.
^198\.51\.100\.2 +203\.0\.113\.5 +QM_IDLE ¦ QM_IDLE = phase 1 works. ¦ QM_IDLE = faza 1 radi.
^198\.51\.100\.2 +203\.0\.113\.5 +MM_KEY_EXCH ¦ MM_KEY_EXCH = they talked, but the password is probably wrong. ¦ MM_KEY_EXCH = pričali su, ali je lozinka verovatno pogrešna.
^show crypto ipsec sa( \| include .*)?$ ¦ Shows phase 2: the counters of packets. ¦ Pokaže fazu 2: brojače paketa.
^#pkts encaps: (\d+) +#pkts decaps: (\d+)$ ¦ I locked and sent $1, received and unlocked $2. Both grow = works. ¦ Zaključao i poslao $1, primio i otključao $2. Oba rastu = radi.
^#pkts encaps: (\d+), ¦ I locked and sent $1 packets. ¦ Zaključao sam i poslao $1 paketa.
^#pkts decaps: 0 ¦ I received none. The other side does not answer. ¦ Nisam primio nijedan. Druga strana ne odgovara.
^%TUN-5-RECURDOWN ¦ The tunnel was switched off because it looks for its own end through itself. ¦ Tunel je ugašen jer svoj kraj traži kroz samog sebe.
^ping (\S+) source (\S+)$ ¦ Pings $1, but as if it came from $2. ¦ Pinguje $1, ali kao da dolazi sa $2.
^ping (\S+) size (\d+) df-bit$ ¦ Pings $1 with a big packet of $2 bytes that must not be split. ¦ Pinguje $1 velikim paketom od $2 bajtova koji ne sme da se deli.
^ping (\S+) source (\S+) size (\d+) df-bit$ ¦ Pings $1 from the address $2, with a packet of $3 bytes that must not be split. ¦ Pinguje $1 sa adrese $2, paketom od $3 bajtova koji ne sme da se deli.
^debug condition interface (\S+)$ ¦ Show debug only for the port $1. ¦ Debug pokazuj samo za port $1.
^debug ip ospf adj$ ¦ Shows live how neighbors agree. ¦ Uživo pokazuje kako se neighbor-i dogovaraju.
^terminal monitor$ ¦ Over SSH: show me the messages too. ¦ Preko SSH-a: pokazuj poruke i meni.
^undebug all$ ¦ Switch off all debugs. ¦ Ugasi sve debug-ove.
^%LINK-3-UPDOWN: Interface (\S+), changed state to down$ ¦ LINK = who reports, 3 = how serious, UPDOWN = kind of message. The port $1 went down. ¦ LINK = ko javlja, 3 = koliko je ozbiljno, UPDOWN = vrsta poruke. Port $1 je pao.
^logging host (\S+)$ ¦ Send messages to the server $1. ¦ Šalji poruke na server $1.
^logging trap warnings$ ¦ To the server send only levels 0 to 4. ¦ Na server šalji samo nivoe 0 do 4.
^logging buffered (\d+)$ ¦ Also keep them in the memory of the router, $1 bytes. ¦ Čuvaj ih i u memoriji rutera, $1 bajtova.
^flow record (\w+)$ ¦ The record $1: what is written down. ¦ Record $1: šta se zapisuje.
^match ipv4 (source|destination) address$ ¦ Conversations are distinguished by this address. ¦ Po ovoj adresi se razlikuju razgovori.
^collect counter bytes long$ ¦ Also write down how many bytes. ¦ Zapiši i koliko bajtova.
^flow exporter (\w+)$ ¦ The exporter $1: where it is sent. ¦ Exporter $1: kuda se šalje.
^destination (\S+)$ ¦ To the server $1. ¦ Na server $1.
^transport udp (\d+)$ ¦ Over UDP, port $1. ¦ Preko UDP-a, port $1.
^flow monitor (\w+)$ ¦ The monitor $1 connects the two. ¦ Monitor $1 spaja to dvoje.
^record (\w+)$ ¦ Use the record $1. ¦ Koristi record $1.
^exporter (\w+)$ ¦ Use the exporter $1. ¦ Koristi exporter $1.
^ip flow monitor (\w+) input$ ¦ Watch what comes in on this port. ¦ Prati ono što ulazi na ovaj port.
^show flow monitor (\w+) cache$ ¦ Shows conversations live. ¦ Pokaže razgovore uživo.
^show flow exporter statistics$ ¦ Shows whether data is really sent. ¦ Pokaže da li se podaci stvarno šalju.
^monitor session (\d+) source interface (\S+)( both)?$ ¦ Copy the traffic of the port $2. ¦ Kopiraj saobraćaj porta $2.
^monitor session (\d+) destination interface (\S+)$ ¦ Send the copy to the port $2, where the laptop is. ¦ Kopiju šalji na port $2, gde je laptop.
^monitor session (\d+) destination remote vlan (\d+)$ ¦ Put the copy into VLAN $2, toward the other switch. ¦ Kopiju stavi u VLAN $2, ka drugom sviču.
^monitor session (\d+) source remote vlan (\d+)$ ¦ Take the copy out of VLAN $2. ¦ Kopiju uzmi iz VLAN-a $2.
^monitor session (\d+) type erspan-source$ ¦ ERSPAN, the sending side, session $1. ¦ ERSPAN, strana koja šalje, sesija $1.
^source interface (\S+) both$ ¦ Copy the port $1, both directions. ¦ Kopiraj port $1, oba smera.
^destination$ ¦ Now comes the part: to whom it is sent. ¦ Sada ide deo: kome se šalje.
^erspan-id (\d+)$ ¦ The number of the copy is $1. The same on the other side. ¦ Broj kopije je $1. Isti na drugoj strani.
^origin ip address (\S+)$ ¦ The sender is $1. ¦ Pošiljalac je $1.
^ip address (\S+)$ ¦ Send it to the address $1. ¦ Šalji na adresu $1.
^remote-span$ ¦ This VLAN is only for copies. ¦ Ovaj VLAN služi samo za kopije.
^ip sla (\d+)$ ¦ Test number $1. ¦ Test broj $1.
^ip sla responder$ ¦ On the other side: answer to tests exactly. ¦ Na drugoj strani: tačno odgovaraj na testove.
^icmp-echo (\S+)( source-interface \S+)?$ ¦ Ping $1. source-interface = from this port, so you really test that link. ¦ Pinguj $1. source-interface = sa ovog porta, da stvarno testiraš taj link.
^udp-jitter (\S+) (\d+) codec g711alaw$ ¦ Pretend to be a phone call to $1, and measure delay, jitter and loss. ¦ Glumi telefonski poziv ka $1 i meri kašnjenje, jitter i gubitak.
^frequency (\d+)$ ¦ Repeat every $1 seconds. ¦ Ponavljaj na svakih $1 sekundi.
^ip sla schedule (\d+) life forever start-time now$ ¦ Start test $1 now, and let it run forever. Without this it never starts. ¦ Pokreni test $1 odmah i neka radi zauvek. Bez ovoga nikad ne krene.
^show ip sla statistics( \d+)?$ ¦ Shows the results of the test. ¦ Pokaže rezultate testa.
^Latest RTT: (\d+) milliseconds$ ¦ There and back it took $1 thousandths of a second. ¦ Tamo i nazad je trajalo $1 hiljaditih delova sekunde.
^Latest operation return code: OK$ ¦ The last test succeeded. ¦ Poslednji test je uspeo.
^(\d+ )?permit tcp (\S+) (0\S+) host (\S+) eq (\d+)( \(.*\))?$ ¦ From the network $2 to the device $4, port $5: allowed. ¦ Iz mreže $2 do uređaja $4, port $5: dozvoljeno.
^(\d+ )?permit tcp any any eq 8530 time-range NIGHT$ ¦ Updates (port 8530) are allowed only at the time from NIGHT. ¦ Ažuriranja (port 8530) su dozvoljena samo u vreme iz NIGHT.
^(\d+ )?permit tcp any any eq 445$ ¦ Catches file sharing (port 445). In a VLAN map permit means: this is that traffic. ¦ Hvata deljenje fajlova (port 445). U VLAN mapi permit znači: to je taj saobraćaj.
^(\d+ )?permit tcp any (\S+) (0\S+) established$ ¦ To the network $2 let in only answers (ACK or RST). ¦ Ka mreži $2 pusti samo odgovore (ACK ili RST).
^permit tcp host (\S+) eq 443 (\S+) (0\S+) established$ ¦ The answer of the server $1 to the network $2. 443 stands with the source, because the server speaks from that port. ¦ Odgovor servera $1 ka mreži $2. 443 stoji uz izvor, jer server govori sa tog porta.
^(\d+ )?permit icmp (\S+) (0\S+) host (\S+) echo$ ¦ The network $2 may ping $4. ¦ Mreža $2 sme da pinguje $4.
^(\d+ )?permit icmp any any nd-n([as])$ ¦ Let IPv6 neighbor discovery through. Without it nothing works. ¦ Pusti traženje IPv6 neighbor-a. Bez toga ništa ne radi.
^permit icmp any any$ ¦ Catches all pings. ¦ Hvata sve pingove.
^(\d+ )?permit udp any eq bootpc any eq bootps( \(.*\))?$ ¦ Allow DHCP: from port 68 (computer) to port 67 (server). ¦ Dozvoli DHCP: sa porta 68 (računar) na port 67 (server).
^(\d+ )?permit udp (\S+) (0\S+) host (\S+) eq domain$ ¦ Allow DNS questions to the server $4 (domain = port 53). ¦ Dozvoli DNS pitanja serveru $4 (domain = port 53).
^permit tcp 2001 ¦ From the IPv6 network to one server, port 443: allowed. ¦ Iz IPv6 mreže do jednog servera, port 443: dozvoljeno.
^(\d+ )?permit ip (\S+) (0\S+) (10\S+) (0\S+)$ ¦ From the network $2 to the network $4: this traffic. ¦ Iz mreže $2 ka mreži $4: ovaj saobraćaj.
^access-list 100 permit ip 10 ¦ For BGP: networks 10.0.x.0 (first part), with exactly the mask /24 (second part). ¦ Za BGP: mreže 10.0.x.0 (prvi deo), sa tačno maskom /24 (drugi deo).
@route-map ^permit ip (\S+) (0\S+) any$ ¦ Catches all packets that come from the network $1. Here permit does not mean allow, but: these are the ones. ¦ Hvata sve pakete koji dolaze iz mreže $1. Ovde permit ne znači dozvoli, nego: to su ti.
^(\d+ )?permit ip (\S+) (0\S+) any( +\(.*\))?$ ¦ The network $2 may go anywhere, unless a row above has already stopped it. ¦ Mreža $2 sme svuda, ako je neki red iznad nije već zaustavio.
^(\d+ )?permit ip any any$ ¦ Everything else is allowed. ¦ Sve ostalo je dozvoljeno.
^(\d+ )?permit (\d\S+) (0\S+)$ ¦ On the list is the network $2. ¦ Na spisku je mreža $2.
^(\d+ )?deny ip any host (\S+)( \(.*\))?$ ¦ Nobody else may reach $2. ¦ Niko drugi ne sme do $2.
^(\d+ )?deny ip (\S+) (0\S+) host (\S+)$ ¦ The network $2 may not reach $4. ¦ Mreža $2 ne sme do $4.
^(\d+ )?deny ip any (\S+) (0\S+) log( \(.*\))?$ ¦ Nobody may go to the network $2, and write each attempt in the log. ¦ Niko ne sme u mrežu $2, a svaki pokušaj upiši u log.
^deny ipv?6? any any log$ ¦ Forbid everything else and write it in the log. ¦ Zabrani sve ostalo i upiši u log.
^ip access-group (\S+) in$ ¦ Hang the list $1 on the port, for what comes in. ¦ Okači spisak $1 na port, za ono što ulazi.
^show (ip )?access-lists (\S+)$ ¦ Shows the rows of $2 and how many packets each caught (matches). ¦ Pokaže redove spiska $2 i koliko je paketa svaki uhvatio (matches).
^%SEC-6-IPACCESSLOGP: list (\S+) denied tcp (\S+) -> (\S+), ¦ The list $1 stopped $2, who wanted to $3. The number in brackets is the port. ¦ Spisak $1 je zaustavio $2, koji je hteo na $3. Broj u zagradi je port.
^! VLAN 20 in ¦ A note: here the server is the source. ¦ Beleška: ovde je server izvor.
^time-range (\w+)$ ¦ A time called $1. ¦ Vreme po imenu $1.
^periodic daily 22:00 to 23:59$ ¦ Every day from 22:00 to 23:59. ¦ Svaki dan od 22:00 do 23:59.
^ipv6 access-list (\S+)$ ¦ Makes an IPv6 list called $1. ¦ Pravi IPv6 spisak po imenu $1.
^ipv6 traffic-filter (\S+) in$ ¦ Hang the IPv6 list $1 on the entrance of the port. ¦ Okači IPv6 spisak $1 na ulaz porta.
^vlan access-map (\S+) (\d+)$ ¦ The VLAN map $1, step $2. ¦ VLAN mapa $1, korak $2.
^action drop$ ¦ Drop it. ¦ Baci ga.
^action forward$ ¦ Let everything else through. ¦ Sve ostalo pusti.
^vlan filter (\S+) vlan-list (\d+)$ ¦ Switch on the map $1 on VLAN $2. ¦ Uključi mapu $1 na VLAN-u $2.
^reload in (\d+)$ ¦ Restart in $1 minutes, unless I cancel. My way out if I lock myself out. ¦ Restartuj se za $1 minuta, ako ne otkažem. Moj izlaz ako se zaključam.
^reload cancel$ ¦ Everything is fine, do not restart. ¦ Sve je u redu, ne restartuj se.
^configure terminal$ ¦ Enter configuration. ¦ Uđi u podešavanje.
^end$ ¦ Leave configuration. ¦ Izađi iz podešavanja.
^write memory$ ¦ Save, so that it is still there after a restart. ¦ Sačuvaj, da ostane i posle restarta.
^PACL in -> ¦ First the port, then VLAN 10, then the entrance of the gateway ... ¦ Prvo port, pa VLAN 10, pa ulaz na gateway ...
^-> ACL out ¦ ... then the exit toward VLAN 20, and at the end VLAN 20. ¦ ... pa izlaz ka VLAN-u 20, i na kraju VLAN 20.
^username (\w+) privilege (\d+) algorithm-type scrypt secret (\S+)$ ¦ The user $1, level $2. The password is stored in the safest way (type 9). ¦ Korisnik $1, nivo $2. Lozinka se čuva na najsigurniji način (tip 9).
^ip domain-name (\S+)$ ¦ The domain of the company, needed for the name of the SSH key. ¦ Domen firme, treba za ime SSH ključa.
^crypto key generate rsa modulus (\d+)$ ¦ Make a key for SSH, $1 bits long. ¦ Napravi ključ za SSH, dug $1 bita.
^ip ssh version 2$ ¦ Allow only SSH version 2. ¦ Dozvoli samo SSH verziju 2.
^line vty 0 4$ ¦ The doors for remote sign-in, five of them (0 to 4). ¦ Vrata za prijavu sa daljine, njih pet (0 do 4).
^line aux 0$ ¦ The old modem door. ¦ Stara modemska vrata.
^line con 0$ ¦ The door for the console cable. ¦ Vrata za konzolni kabl.
^login local$ ¦ Ask for a name and password from the local list. ¦ Traži ime i lozinku iz lokalne liste.
^transport input ssh$ ¦ Only SSH may enter, Telnet not. ¦ Sme samo SSH, Telnet ne.
^transport input none$ ¦ Nobody may enter from outside. ¦ Spolja ne sme niko.
^exec-timeout (\d+) 0$ ¦ After $1 minutes of silence throw him out. ¦ Posle $1 minuta tišine izbaci ga.
^access-class (\w+) in$ ¦ Only addresses from the list $1 may knock. ¦ Smeju da pokucaju samo adrese sa spiska $1.
^no exec$ ¦ Nobody gets a command line here. ¦ Ovde niko ne dobija komandnu liniju.
^login block-for (\d+) attempts (\d+) within (\d+)$ ¦ $2 wrong passwords in $3 seconds: nobody can sign in for $1 seconds. ¦ $2 pogrešne lozinke za $3 sekundi: $1 sekundi niko ne može da se prijavi.
^banner login ¦ A warning before signing in. The ^ marks where the text begins and ends. ¦ Upozorenje pre prijave. Znak ^ označava gde tekst počinje i gde se završava.
^privilege exec level (\d+) (.+)$ ¦ The command "$2" may be used from level $1 up. ¦ Komandu "$2" sme svako od nivoa $1 naviše.
^show privilege$ ¦ Shows my level. ¦ Pokaže moj nivo.
^aaa new-model$ ¦ Switches on AAA. It applies at once, so first make a local user! ¦ Uključi AAA. Važi odmah, zato prvo napravi lokalnog korisnika!
^tacacs server (\w+)$ ¦ Describe the server called $1. ¦ Opiši server po imenu $1.
^address ipv4 (\S+)$ ¦ Its address is $1. ¦ Adresa mu je $1.
^key ([^"\s]+)$ ¦ The common password between the router and the server. ¦ Zajednička lozinka između rutera i servera.
^ip tacacs source-interface loopback0$ ¦ Always contact the server from the address of loopback0. ¦ Serveru se uvek javljaj sa adrese loopback0.
^aaa authentication login default group tacacs\+$ ¦ Sign-in: only the server. If it is silent, nobody can get in! ¦ Prijava: samo server. Ako ćuti, niko ne može da uđe!
^aaa authentication login default group tacacs\+ local$ ¦ Sign-in, everywhere: first the server, and if it is silent, the local list. ¦ Prijava, svuda: prvo server, a ako ćuti, lokalna lista.
^aaa authentication login VTY group tacacs\+ local$ ¦ The list called VTY: first the server, then the local list. ¦ Lista po imenu VTY: prvo server, pa lokalna lista.
^aaa authentication login CONSOLE local$ ¦ The list called CONSOLE: only the local list. ¦ Lista po imenu CONSOLE: samo lokalna lista.
^login authentication (\w+)$ ¦ On this door use the list $1. ¦ Na ovim vratima koristi listu $1.
^aaa authorization exec default group tacacs\+ local$ ¦ May he get a command line, and at what level? Ask the server, then locally. ¦ Sme li da dobije komandnu liniju, i na kom nivou? Pitaj server, pa lokalno.
^aaa authorization commands (\d+) default group tacacs\+ local$ ¦ Before every command of level $1 ask the server. If it is silent, look at the local list. ¦ Pre svake komande nivoa $1 pitaj server. Ako ćuti, gledaj lokalnu listu.
^aaa authorization commands (\d+) default group tacacs\+ if-authenticated$ ¦ Before every command of level $1 ask the server. If it is silent, whoever has already signed in may work. ¦ Pre svake komande nivoa $1 pitaj server. Ako ćuti, sme da radi ko se već prijavio.
^aaa authorization config-commands$ ¦ Also for commands in configuration. ¦ I za komande u podešavanju.
^aaa authorization console$ ¦ On the console too. ¦ I na konzoli.
^aaa accounting exec default start-stop group tacacs\+$ ¦ Write down who came in and when he left. ¦ Zapiši ko je ušao i kada je izašao.
^aaa accounting commands (\d+) default start-stop group tacacs\+$ ¦ Write down every command of level $1. ¦ Zapiši svaku komandu nivoa $1.
^test aaa group tacacs\+ (\w+) (\S+) legacy$ ¦ Try to sign in as $1, without signing out. ¦ Probaj prijavu kao $1, a da se ne odjaviš.
^Attempting authentication test ¦ The router asks the server. ¦ Ruter pita server.
^User was successfully authenticated ¦ The server answered: yes. ¦ Server je odgovorio: da.
^show tacacs$ ¦ Shows the servers and how many errors there were. ¦ Pokaže servere i koliko je bilo grešaka.
^debug aaa authentication$ ¦ Shows sign-ins live. ¦ Uživo pokazuje prijave.
^control-plane$ ¦ The place in front of the CPU. ¦ Mesto ispred CPU-a.
^show policy-map control-plane input$ ¦ Shows how much reaches the CPU and how much is dropped. ¦ Pokaže koliko stiže na CPU i koliko se baca.
^no cdp enable$ ¦ Do not tell the neighbor through CDP who you are. ¦ Ne govori neighbor-u preko CDP-a ko si.
^no lldp transmit$ ¦ Not through LLDP either. ¦ Ni preko LLDP-a.
^snmp-server view (\w+) iso included$ ¦ The view $1: the whole tree may be seen. ¦ View $1: sme da se vidi ceo tree.
^snmp-server group (\w+) v3 priv read (\w+)$ ¦ The group $1: encrypted, may only read what the view $2 allows. ¦ Grupa $1: šifrovano, sme samo da čita ono što dozvoljava view $2.
^snmp-server user (\w+) (\w+) v3 auth sha (\S+) priv aes 128 (\S+)$ ¦ The user $1 in the group $2. The first password proves who he is, the second encrypts. ¦ Korisnik $1 u grupi $2. Prva lozinka dokazuje ko je, druga šifruje.
^snmp-server host (\S+) version 3 priv (\w+)$ ¦ Send alarms to $1 as the user $2. ¦ Alarme šalji na $1 kao korisnik $2.
^snmp-server enable traps$ ¦ Switch the alarms on. ¦ Uključi alarme.
^show snmp user$ ¦ Shows the SNMPv3 users. They are not in the running-config. ¦ Pokaže SNMPv3 korisnike. U running-config ih nema.
^show sdwan control connections$ ¦ Do I have a link to the controllers? ¦ Imam li vezu sa kontrolerima?
^show sdwan bfd sessions$ ¦ Are the tunnels to the other branches up? ¦ Jesu li tuneli ka drugim filijalama podignuti?
^show sdwan omp routes$ ¦ Do I receive routes? ¦ Dobijam li rute?
^zone security (\w+)$ ¦ Makes the zone $1. ¦ Pravi zonu $1.
^class-map type inspect match-any (\w+)$ ¦ The traffic called $1, one condition is enough. ¦ Saobraćaj po imenu $1, dovoljan je jedan uslov.
^match protocol (\w+)$ ¦ It includes $1. ¦ U njega spada $1.
^policy-map type inspect (\S+)$ ¦ The plan $1 for the firewall. ¦ Plan $1 za fajervol.
^class type inspect (\w+)$ ¦ For the traffic $1: ¦ Za saobraćaj $1:
^inspect$ ¦ Let it through and remember it, so that the answer may come back. ¦ Pusti ga i zapamti, pa odgovor sme nazad.
^zone-pair security (\w+) source (\w+) destination (\w+)$ ¦ The rule from the zone $2 to the zone $3. ¦ Pravilo iz zone $2 u zonu $3.
^zone-member security (\w+)$ ¦ This port belongs to the zone $1. ¦ Ovaj port pripada zoni $1.
^Zone "self" ¦ The zone self is not an ordinary zone. ¦ Zona self nije obična zona.
^Order when all exist ¦ The packet passes the guards in this order. ¦ Paket prolazi čuvare ovim redom.
^netconf-yang$ ¦ Switches on NETCONF (port 830). ¦ Uključi NETCONF (port 830).
^restconf$ ¦ Switches on RESTCONF. ¦ Uključi RESTCONF.
^ip http secure-server$ ¦ Switches on HTTPS, RESTCONF needs it. ¦ Uključi HTTPS, treba RESTCONF-u.
^ip http authentication local$ ¦ The name and password are from the local list. ¦ Ime i lozinka su iz lokalne liste.
^show platform software yang-management process$ ¦ Shows whether all the needed programs work. ¦ Pokaže da li rade svi potrebni programi.
^event manager applet (\S+)$ ¦ A rule called $1. ¦ Pravilo po imenu $1.
^event syslog pattern (.+)$ ¦ It starts when this text appears in the log: $1. ¦ Kreće kad se u logu pojavi ovaj tekst: $1.
^event timer cron cron-entry "0 2 \* \* \*"$ ¦ It starts every day at 02:00. ¦ Kreće svaki dan u 02:00.
^event snmp oid ¦ Every 30 seconds it looks at the CPU (this long number). It starts if it is greater (gt) than 80. ¦ Na svakih 30 sekundi pogleda CPU (taj dugački broj). Kreće ako je veći (gt) od 80.
^event none$ ¦ Never by itself, I start it by hand. ¦ Nikad sam, ja ga pokrećem ručno.
^event manager run (\w+)$ ¦ Starts the applet $1 by hand. ¦ Ručno pokrene applet $1.
^show event manager policy registered$ ¦ Shows which applets are switched on. ¦ Pokaže koji su applet-i uključeni.
^action \S+ cli command "enable"$ ¦ First take rights. Without it the applet can do nothing. ¦ Prvo uzmi prava. Bez toga applet ne može ništa.
^action \S+ cli command ""$ ¦ Just press Enter, that confirms the name. ¦ Samo pritisni Enter, to potvrdi ime.
^action \S+ cli command "(copy [^"]+)" pattern "Destination"$ ¦ Type: $1. And wait until it asks for the name of the file. ¦ Ukucaj: $1. I sačekaj da pita za ime fajla.
^action \S+ cli command "([^"|]+) \| append flash:(\S+)"$ ¦ Type: $1, and add the output to the file $2. ¦ Ukucaj: $1, a ispis dodaj u fajl $2.
^action \S+ cli command "([^"]+)"$ ¦ Type: $1. ¦ Ukucaj: $1.
^action \S+ syslog( priority \w+)? msg "([^"]+)"$ ¦ Write in the log: $2. ¦ Upiši u log: $2.
^tclsh$ ¦ Enter Tcl, the small language on the router. ¦ Uđi u Tcl, mali jezik na ruteru.
^foreach a \{$ ¦ For each address from the list (each one is called a): ¦ Za svaku adresu sa spiska (svaka se zove a):
^\} \{ ping \$a \}$ ¦ ... ping that address. ¦ ... pinguj tu adresu.
^10\.(1\.10|1\.20|2\.0)\.1$ ¦ An address from the list. ¦ Adresa sa spiska.
^tclquit$ ¦ Leave Tcl. ¦ Izađi iz Tcl-a.
^show ip arp vlan (\d+)$ ¦ Shows IP and MAC pairs in VLAN $1. ¦ Pokaže parove IP i MAC u VLAN-u $1.
^Internet .*Incomplete ¦ I asked for this address, nobody answered. ¦ Pitao sam za ovu adresu, niko nije odgovorio.
^Internet .*Vlan10$ ¦ This one answered. 4 = learned 4 minutes ago. ¦ Ovaj je odgovorio. 4 = naučeno pre 4 minuta.
^monitor capture CAP interface (\S+) both$ ¦ A recording called CAP, on the port $1, in both directions. ¦ Snimak po imenu CAP, na portu $1, u oba smera.
^monitor capture CAP match ipv4 host (\S+) any$ ¦ Record only what $1 sends. ¦ Snimaj samo ono što šalje $1.
^monitor capture CAP start$ ¦ Start recording. ¦ Počni snimanje.
^monitor capture CAP stop$ ¦ Stop. ¦ Stani.
^show monitor capture CAP buffer brief$ ¦ Shows in short what was recorded. ¦ Pokaže ukratko šta je snimljeno.
^monitor capture CAP export flash:cap\.pcap$ ¦ Save it as a file for Wireshark. ¦ Sačuvaj kao fajl za Wireshark.
^POST /dna/system/api/v1/auth/token$ ¦ Sign in: ask Catalyst Center for a pass (token). ¦ Prijava: traži od Catalyst Center-a propusnicu (token).
^-> \{ "Token" ¦ The answer is the token. ¦ Odgovor je token.
^GET /dna/intent/api/v1/network-device$ ¦ Give me the list of devices. ¦ Daj mi spisak uređaja.
^GET /dna/intent/api/v1/network-device\?offset=1& ¦ Give me the first 100 devices. ¦ Daj mi prvih 100 uređaja.
^GET /dna/intent/api/v1/network-device\?offset=101& ¦ Give me the next 100, from the 101st. ¦ Daj mi sledećih 100, od 101.
^GET /dna/intent/api/v1/network-device\?family ¦ Give me only the routers. ¦ Daj mi samo rutere.
^X-Auth-Token: ¦ In every next request you show the token. ¦ U svakom sledećem zahtevu pokažeš token.
^POST /j_security_check ¦ Sign in to SD-WAN Manager, you get a cookie. ¦ Prijava na SD-WAN Manager, dobiješ cookie.
^GET +/dataservice/client/token ¦ Ask for the additional token, needed for changes. ¦ Traži dodatni token, treba za izmene.
^GET +/dataservice/device ¦ Give me the list of devices. ¦ Daj mi spisak uređaja.
^GET https://10\.0\.0\.1/restconf/data/$ ¦ Read data from the device over RESTCONF. ¦ Pročitaj podatke sa uređaja preko RESTCONF-a.
^ietf-interfaces:interfaces/interface=GigabitEthernet1$ ¦ From the module ietf-interfaces, the port GigabitEthernet1. ¦ Iz modula ietf-interfaces, port GigabitEthernet1.
^Accept: ¦ I want the answer as JSON. ¦ Odgovor hoću kao JSON.
^PATCH https ¦ Change a part of the settings of the port GigabitEthernet1. ¦ Promeni deo podešavanja porta GigabitEthernet1.
^Content-Type: application/json$ ¦ I am sending ordinary JSON. This is the mistake. ¦ Šaljem običan JSON. Ovo je greška.
^\{ "ietf-interfaces:interface" ¦ The new description of the port: WAN. ¦ Novi opis porta: WAN.
^-> 415 ¦ The device says: I do not accept this type of data. ¦ Uređaj kaže: ovu vrstu podataka ne primam.
^<rpc message-id ¦ Request number 1. ¦ Zahtev broj 1.
^<edit-config>$ ¦ I want to change settings. ¦ Hoću da promenim podešavanja.
^<target><running/></target>$ ¦ Where: in what is running now. ¦ Gde: u onome što sada radi.
^<config> ¦ And this is the new setting. ¦ A ovo je novo podešavanje.
^<rpc-reply ¦ The answer to request 1: ok, done. ¦ Odgovor na zahtev 1: ok, urađeno.
^"hostname": "SW1",$ ¦ The name of the field and its value, text in quotes. ¦ Ime polja i njegova vrednost, tekst pod navodnicima.
^"ports": 48,$ ¦ A number, without quotes. ¦ Broj, bez navodnika.
^"stacked": false,$ ¦ Yes or no: true or false, in small letters. ¦ Da ili ne: true ili false, malim slovima.
^"vlans": \[ ¦ Square brackets = a list of several values. ¦ Uglaste zagrade = spisak više vrednosti.
^"uplink": \{ ¦ Braces inside = a smaller form in the form. No comma, because it is the last. ¦ Vitičaste zagrade unutra = manji formular u formularu. Bez zareza, jer je poslednje.
^"response": \[$ ¦ Under the name response there is a list. ¦ Pod imenom response je spisak.
^\{ "hostname": "SW1", "reach ¦ The first device: SW1, reachable. ¦ Prvi uređaj: SW1, dostupan.
^\{ "hostname": "SW2", "reach ¦ The second device: SW2, not reachable. ¦ Drugi uređaj: SW2, nedostupan.
^"version": "1\.0"$ ¦ The version of the answer. ¦ Verzija odgovora.
^name = "SW1" ¦ The box name holds the text SW1 (string). ¦ Kutija name čuva tekst SW1 (string).
^ports = 48 ¦ The box ports holds a whole number (integer). ¦ Kutija ports čuva ceo broj (integer).
^vlans = \[ ¦ The box vlans holds a list. ¦ Kutija vlans čuva spisak (list).
^dev = \{ ¦ The box dev holds pairs name: value (dictionary). ¦ Kutija dev čuva parove ime: vrednost (dictionary).
^vlans\[0\] ¦ The first in the list. Counting starts from 0. ¦ Prvi sa spiska. Brojanje kreće od 0.
^vlans\[-1\] ¦ -1 = the last. ¦ -1 = poslednji.
^dev\["ip"\] ¦ The value written under the name ip. ¦ Vrednost upisana pod imenom ip.
^len\(vlans\) ¦ How many there are in the list. ¦ Koliko ih ima na spisku.
^for v in vlans:$ ¦ For each VLAN from the list (now it is called v), do this: ¦ Za svaki VLAN sa spiska (sada se zove v), uradi ovo:
^if v == 20:$ ¦ If it is exactly 20: ¦ Ako je baš 20:
^print\("found"\)$ ¦ write found. ¦ ispiši found.
^else:$ ¦ Otherwise: ¦ Inače:
^print\(v\)$ ¦ write its number. ¦ ispiši njegov broj.
^def gateway\(net\):$ ¦ A recipe called gateway. It is given net. ¦ Recept po imenu gateway. Daješ mu net.
^return net \+ "\.1"$ ¦ It gives back net with .1 added at the end. ¦ Vraća net sa .1 dodatim na kraj.
^print\(gateway ¦ Use the recipe for 10.1.10 and write the result. ¦ Upotrebi recept za 10.1.10 i ispiši rezultat.
^import requests$ ¦ Take the tool for talking to an API. ¦ Uzmi alat za razgovor sa API-jem.
^import json$ ¦ Take the tool for JSON. ¦ Uzmi alat za JSON.
^url = ¦ The address of Catalyst Center. ¦ Adresa Catalyst Center-a.
^r = requests\.post\( ¦ Send POST to the sign-in address, the answer is in r. ¦ Pošalji POST na adresu za prijavu, odgovor je u r.
^auth=\( ¦ With a name and password (Basic). ¦ Uz ime i lozinku (Basic).
^token = r\.json\(\) ¦ Turn the answer into a dictionary and take the Token out. ¦ Pretvori odgovor u rečnik i izvadi Token.
^d = requests\.get\( ¦ Ask for the list of devices, the answer is in d. ¦ Traži spisak uređaja, odgovor je u d.
^headers=\{ ¦ In the header show the token. ¦ U header-u pokaži token.
^for x in d\.json\(\)\["response"\]:$ ¦ For each device from the answer: ¦ Za svaki uređaj iz odgovora:
^print\(x\["hostname"\]\)$ ¦ write its name. ¦ ispiši njegovo ime.
^try:$ ¦ Try this: ¦ Probaj ovo:
^r = requests\.get\(url\)$ ¦ ask for the page. ¦ zatraži stranicu.
^except requests ¦ If there is no connection, do not stop, but: ¦ Ako nema veze, nemoj da staneš, nego:
^print\("no connection"\)$ ¦ write: no connection. ¦ ispiši: no connection.
^for i in range\(3\):$ ¦ Three times: i is 0, then 1, then 2. ¦ Tri puta: i je 0, pa 1, pa 2.
^print\(i\) ¦ Each time write i. ¦ Svaki put ispiši i.
^count = 0$ ¦ Start from zero. ¦ Kreni od nule.
^while count < 3:$ ¦ While it is less than 3, repeat: ¦ Dok je manje od 3, ponavljaj:
^count \+= 1$ ¦ add one. ¦ dodaj jedan.
^print\(count\) ¦ It is at the edge, so it runs once, at the end. ¦ Stoji uz ivicu, pa se izvrši jednom, na kraju.
^"""This script ¦ Three quotes: text over several rows, usually a description. ¦ Tri navodnika: tekst u više redova, obično opis.
^text = '\{ ¦ This is only text that looks like JSON. ¦ Ovo je samo tekst koji liči na JSON.
^data = json\.loads ¦ Turn the text into a dictionary. ¦ Pretvori tekst u rečnik.
^print\(data\["vlans"\]\[1\]\) ¦ From vlans take the second one. ¦ Iz vlans uzmi drugi.
^print\(json\.dumps ¦ Turn it back into text, nicely arranged. ¦ Vrati ga u tekst, lepo složen.
^r = requests\.get\(url, headers ¦ Ask for the list, with the token. ¦ Traži spisak, uz token.
^r\.raise_for_status ¦ If the answer is an error (4xx, 5xx), stop here. ¦ Ako je odgovor greška (4xx, 5xx), stani ovde.
^down = \[\]$ ¦ An empty list, for those that do not work. ¦ Prazan spisak, za one koji ne rade.
^for dev in r\.json ¦ For each device from the answer: ¦ Za svaki uređaj iz odgovora:
^if dev\["reachabilityStatus"\] != ¦ if it is <b>not</b> Reachable (!= means different): ¦ ako <b>nije</b> Reachable (!= znači različito):
^down\.append\( ¦ add its name to the list. ¦ dodaj njegovo ime na spisak.
^print\(len\(down\) ¦ Write how many there are and which ones. ¦ Ispiši koliko ih ima i koji su.
^devices = \[$ ¦ A list of three devices. ¦ Spisak od tri uređaja.
^\{"name": "(SW\d)", "up": (\w+), +"ver": "([\d.]+)"\},$ ¦ $1: does it work = $2, version $3. ¦ $1: da li radi = $2, verzija $3.
^old = \[\]$ ¦ An empty list. ¦ Prazan spisak.
^for d in devices:$ ¦ For each device: ¦ Za svaki uređaj:
^if d\["up"\] and ¦ if it works <b>and</b> its version is not 17.9: ¦ ako radi <b>i</b> verzija nije 17.9:
^old\.append ¦ add it to the list. ¦ dodaj ga na spisak.
^print\(old\)$ ¦ At the end write the list. ¦ Na kraju ispiši spisak.
^from netmiko import ¦ Take the tool for SSH to network devices. ¦ Uzmi alat za SSH na mrežne uređaje.
^sw = \{"device_type" ¦ Who I am connecting to: the type and address. ¦ Na koga se povezujem: vrsta i adresa.
^"username": "admin" ¦ With which name and password. ¦ Sa kojim imenom i lozinkom.
^with ConnectHandler ¦ Connect, and hang up by yourself at the end. ¦ Poveži se, a na kraju sam prekini vezu.
^print\(c\.send_command ¦ Send a show command and write the answer. ¦ Pošalji show komandu i ispiši odgovor.
^c\.send_config_set ¦ Send several configuration commands. ¦ Pošalji više komandi za podešavanje.
^- hosts: switches$ ¦ Where: on all devices from the group switches. ¦ Gde: na svim uređajima iz grupe switches.
^gather_facts: no$ ¦ Do not collect data about the device first. ¦ Ne skupljaj prvo podatke o uređaju.
^tasks:$ ¦ What is to be done: ¦ Šta treba uraditi:
^- name: Create VLAN 10$ ¦ The name of the task, only for people. ¦ Ime zadatka, samo za ljude.
^cisco\.ios\.ios_vlans:$ ¦ The ready-made tool (module) for VLANs. ¦ Gotov alat (modul) za VLAN-ove.
^config:$ ¦ The wanted result: ¦ Željeni rezultat:
^- vlan_id: 10$ ¦ VLAN 10 should exist, ¦ VLAN 10 treba da postoji,
^name: USERS$ ¦ and its name should be USERS. ¦ i da se zove USERS.
^container interfaces \{$ ¦ A group called interfaces. ¦ Grupa po imenu interfaces.
^list interface \{$ ¦ In it several of the same kind: one for each port. ¦ U njoj više istih: po jedan za svaki port.
^key "name";$ ¦ They are distinguished by name. ¦ Razlikuju se po imenu.
^leaf name +\{ ¦ One value: the name, text. ¦ Jedna vrednost: ime, tekst.
^leaf speed \{ type enumeration \{$ ¦ The speed: only one of the listed values. ¦ Brzina: samo jedna od nabrojanih vrednosti.
^enum 10m; ¦ These are allowed, nothing else. ¦ Ovo je dozvoljeno, ništa drugo.
^leaf observed-speed \{$ ¦ The measured speed. ¦ Izmerena brzina.
^\(user name and password, Basic auth\)$ ¦ With it goes the name and password. ¦ Uz to ide ime i lozinka.
^! on both ABRs ¦ A note: type this on both ABRs, each with the router ID of the other. ¦ Beleška: ovo kucaš na oba ABR-a, svaki sa router ID-jem onog drugog.
^! +answer ¦ ! = answered. A dot = no answer in time. ¦ ! = javio se. Tačka = nema odgovora na vreme.
^U +unreachable ¦ U = it can not be reached. M = the packet should be split, but it may not (MTU). ¦ U = do njega se ne može. M = paket treba podeliti, a ne sme (MTU).
^\* +this router ¦ * = this router is silent. That alone is not a fault. ¦ * = ovaj ruter ćuti. Samo to nije kvar.
^!H ¦ !H = the last router has no route further. ¦ !H = poslednji ruter nema rutu dalje.
^!A ¦ !A = a list (ACL) forbids it. ¦ !A = neki spisak (ACL) zabranjuje.
^-> the way to 198 ¦ The way to the other end leads through the tunnel itself. ¦ Put do drugog kraja vodi kroz sam tunel.
^Cure: do not announce ¦ The cure: do not announce the public address through the tunnel. ¦ Lek: ne oglašavaj javnu adresu kroz tunel.
^Everything to and from it ¦ Everything to the router itself and from it is allowed ... ¦ Sve ka samom ruteru i od njega je dozvoljeno ...
^until you make a zone-pair ¦ ... until you make a zone-pair with the zone self. ¦ ... dok ne napraviš zone-pair sa zonom self.
^Careful: labels ¦ Careful: the numbers of steps are sorted as text, not as numbers. ¦ Pazi: brojevi koraka se ređaju kao tekst, a ne kao brojevi.
^10\.0 comes after ¦ 10.0 comes right after 1.0, and before 2.0! ¦ 10.0 dođe odmah posle 1.0, a pre 2.0!
^So use 01\.0 ¦ So write 01.0, 02.0 ... 10.0, then the order is right. ¦ Zato piši 01.0, 02.0 ... 10.0, pa je redosled tačan.
^enable$ ¦ From the door to the inside: now I may see everything. ¦ Od vrata ka unutra: sada smem sve da vidim.
^hostname (\S+)$ ¦ The device is now called $1, you see it at the beginning of every line. ¦ Uređaj se sada zove $1, vidiš to na početku svakog reda.
^enable secret 9 ¦ The number 9 = type 9, the safest. After it comes the fingerprint, and not the password. ¦ Broj 9 = tip 9, najsigurniji. Iza njega je otisak, a ne lozinka.
^enable secret (\S+)$ ¦ The password for enable is $1, and it is stored as a fingerprint. ¦ Lozinka za enable je $1, a čuva se kao otisak.
^service password-encryption$ ¦ Readable passwords turn into type 7. They are only hidden from a glance. ¦ Čitljive lozinke pretvori u tip 7. Samo su sakrivene od pogleda.
^show running-config \| include (.+)$ ¦ From the current settings take only the rows with the word $1. ¦ Iz trenutnih podešavanja uzmi samo redove sa rečju $1.
^show running-config$ ¦ Shows what works now. ¦ Pokaže ono što sada radi.
^show startup-config$ ¦ Shows what will be loaded after a restart. ¦ Pokaže ono što će se učitati posle restarta.
^copy running-config startup-config$ ¦ Save: copy from the first notebook into the second. ¦ Sačuvaj: prepiši iz prve sveske u drugu.
^ip default-gateway (\S+)$ ¦ The way out for the switch itself, so that you can reach it over SSH from another network. ¦ Izlaz za sam svič, da možeš do njega preko SSH-a iz druge mreže.
^clock timezone CET 1$ ¦ I am in the CET zone, one hour ahead of world time. ¦ Ja sam u zoni CET, jedan sat ispred svetskog vremena.
^clock summer-time ¦ Summer time starts on the last Sunday in March and ends on the last one in October. ¦ Letnje vreme počinje poslednje nedelje u martu, a završava se poslednje u oktobru.
^show clock$ ¦ Shows the time on the device. ¦ Pokaže vreme na uređaju.
^1 +Po1\(RU\) ¦ R = Layer 3 (routed), U = in use. Both cables work (P). ¦ R = Layer 3 (routed), U = u upotrebi. Oba kabla rade (P).
^up = True$ ¦ Yes or no (boolean). In Python with a capital letter: True, False. ¦ Da ili ne (boolean). U Pythonu velikim slovom: True, False.
^load = 0\.75$ ¦ A number with a decimal point (float). ¦ Broj sa decimalom (float).
^port = \( ¦ Round brackets = tuple: like a list, but it can not be changed. ¦ Oble zagrade = tuple: kao lista, ali ne može da se menja.
^vlans = \{10 ¦ Braces without names = set: each value only once, so 20 stays one. ¦ Vitičaste zagrade bez imena = set: svaka vrednost samo jednom, pa 20 ostane jedan.
^print\(f" ¦ f before the quotes = put the values into the text. It writes: Gi1/0/1 is in VLAN 10. ¦ f ispred navodnika = ubaci vrednosti u tekst. Ispiše: Gi1/0/1 is in VLAN 10.
^line = " ¦ A piece of text with spaces at the ends. ¦ Komad teksta sa razmacima na krajevima.
^parts = line ¦ strip removes the spaces at the ends, split cuts at the commas into a list. ¦ strip skine razmake sa krajeva, split iseče na zarezima u spisak.
^print\(parts\[1\]\)$ ¦ The second part: 10. ¦ Drugi deo: 10.
^with open\( ¦ Open the file, and close it by yourself at the end. ¦ Otvori fajl, a na kraju ga sam zatvori.
^names = f\.read ¦ Read everything, every row becomes one item in the list. ¦ Pročitaj sve, svaki red postane jedna stavka u spisku.
^type uint32; config false; \}$ ¦ A whole number, and you may only read it. ¦ Ceo broj, i sme samo da se čita.
^ip dhcp pool USERS$ ¦ Makes a pool of addresses called USERS and opens its menu. ¦ Pravi pool adresa USERS i otvori njegov meni.
@dhcp ^network 10\.1\.10\.0 255 ¦ Addresses are given out from this network. ¦ Adrese se dele iz ove mreže.
^default-router (\S+)$ ¦ Computers get this address as the gateway. ¦ Računari dobiju ovu adresu kao gateway.
^dns-server (\S+)$ ¦ Computers get this address as the DNS server. ¦ Računari dobiju ovu adresu kao DNS server.
^lease (\d+)$ ¦ The address is rented for $1 days. ¦ Adresa se iznajmljuje na $1 dana.
^ipv6 address fe80::1 link-local$ ¦ A short link-local address, typed by hand. ¦ Kratka link-local adresa, ukucana ručno.
^ipv6 address (\S+)$ ¦ The IPv6 address of the port, with the mask. ¦ IPv6 adresa porta, sa maskom.
^ipv6 nd other-config-flag$ ¦ Flag O: make the address yourself, ask the DHCPv6 server for the rest. ¦ Flag O: adresu napravi sam, a za ostalo pitaj DHCPv6 server.
^show interfaces (\S+)$ ¦ Shows the whole record of the port $1. ¦ Pokaže ceo karton porta $1.
^GigabitEthernet1/0/7 is up, line ¦ First word up = there is a signal. Second up = the two sides understand each other. ¦ Prvo up = ima signala. Drugo up = dve strane se razumeju.
^MTU 1500 bytes, BW ¦ The biggest packet is 1500 bytes, and the speed of the port is 1 Gbps. ¦ Najveći paket je 1500 bajtova, a brzina porta 1 Gbps.
^reliability 255/255 ¦ 255 of 255 = healthy. txload 12/255 = about 5 % busy on the way out, rxload is the way in. ¦ 255 od 255 = zdrav. txload 12/255 = oko 5 % zauzet na izlazu, rxload je ulaz.
^Full-duplex, 1000Mb/s$ ¦ Both speak at the same time, at 1 Gbps. This is what you want. ¦ Oboje pričaju u isto vreme, na 1 Gbps. To hoćeš.
^Last clearing of ¦ The counters have been counting for 5 weeks and 2 days. ¦ Brojači broje već 5 nedelja i 2 dana.
^Total output drops: (\d+)$ ¦ $1 packets were thrown away on the way out, because the queue was full. ¦ $1 paketa je bačeno na izlazu, jer je red bio pun.
^5 minute input rate ¦ Average on the way in over 5 minutes: about 11.8 Mbps. ¦ Prosek na ulazu za 5 minuta: oko 11,8 Mbps.
^0 runts, 0 giants ¦ No frames that are too short (runts) or too long (giants). ¦ Nema prekratkih (runts) ni predugačkih (giants) frejmova.
^3127 input errors ¦ 3127 frames arrived damaged, and all because of CRC: cable or optics. ¦ 3127 frejmova je stiglo oštećeno, i to sve zbog CRC: kabl ili optika.
^0 late collision, 2 ¦ No late collisions, so duplex is fine. The port has restarted itself twice. ¦ Nema kasnih kolizija, znači duplex je u redu. Port se sam restartovao dva puta.
^show interfaces te1/1/1 transceiver ¦ Shows the light of the SFP module. ¦ Pokaže svetlo SFP modula.
^Temperature +Voltage ¦ Tx = how much light I send, Rx = how much I receive. ¦ Tx = koliko svetla šaljem, Rx = koliko primam.
^Port +\(Celsius\) ¦ The units: light is measured in dBm. ¦ Jedinice: svetlo se meri u dBm.
^Te1/1/1 +32 ¦ Sends well (-2.3), but receives almost nothing (-19.7). ¦ Šalje dobro (-2.3), ali prima skoro ništa (-19.7).
^show cable-diagnostics tdr ¦ Shows the result of the measuring of the copper cable. ¦ Pokaže rezultat merenja bakarnog kabla.
^Interface Speed Local pair ¦ A copper cable has four pairs of wires. The last column says whether the pair is good. ¦ Bakarni kabl ima četiri parice. Poslednja kolona kaže da li je parica dobra.
^Gi1/0/7 +1000M Pair A ¦ Pair A is good, 23 meters long. ¦ Parica A je dobra, duga 23 metra.
^Pair B +11 ¦ Pair B is broken (Open) at about the 11th meter. ¦ Parica B je prekinuta (Open) na oko 11. metru.
^permit icmp any any packet-too-big$ ¦ Lets the message through: the packet is too big, send smaller ones. ¦ Pusti poruku: paket je prevelik, šalji manje.
^permit icmp any any echo-reply$ ¦ Lets the answers to our ping through. ¦ Pusti odgovore na naš ping.
^permit tcp any any established$ ¦ Lets the answers through in conversations that we have started. ¦ Pusti odgovore u razgovorima koje smo mi započeli.
^show ip cef exact-route ¦ Asks: which way does the traffic between exactly these two addresses go? ¦ Pita: kojim putem ide saobraćaj između baš ove dve adrese?
^10\.1\.10\.5 -> ¦ The answer: over the port Gi0/1, to the neighbor 10.0.13.3. ¦ Odgovor: preko porta Gi0/1, ka neighbor-u 10.0.13.3.
^router ospf 10 vrf RED$ ¦ OSPF process 10, only for the VRF RED. ¦ OSPF proces 10, samo za VRF RED.
^show ip route vrf RED ospf$ ¦ Shows the OSPF routes in the table of RED. ¦ Pokaže OSPF rute u tabeli od RED.
^O +10\.8\.0\.0/16 ¦ The network 10.8.0.0/16 is behind 10.0.1.2, learned over OSPF. ¦ Mreža 10.8.0.0/16 je iza 10.0.1.2, naučena preko OSPF-a.
^ip route vrf RED 0\.0\.0\.0 .* global$ ¦ From RED out: everything unknown goes to 203.0.113.1, and global = look for it in the global table. ¦ Iz RED napolje: sve nepoznato ide na 203.0.113.1, a global = traži ga u globalnoj tabeli.
^ip route 10\.8\.0\.0 255\.255\.0\.0 gi0/0\.10 ¦ The way back: the network of RED is behind the port Gi0/0.10. ¦ Put nazad: mreža od RED je iza porta Gi0/0.10.
^rd (\S+)$ ¦ RD: an addition in front of the address, so that the addresses of this VRF are unique. ¦ RD: dodatak ispred adrese, da adrese ovog VRF-a budu jedinstvene.
^route-target export (\S+)$ ¦ On its own routes it sticks the label $1. ¦ Na svoje rute lepi nalepnicu $1.
^route-target import (\S+)$ ¦ It takes in routes that carry the label $1. ¦ Prima rute koje nose nalepnicu $1.
^ping vrf Mgmt-vrf ¦ Ping from the world of the management port. ¦ Ping iz sveta porta za upravljanje.
^ntp server vrf Mgmt-vrf ¦ Takes the time over the management port. ¦ Tačno vreme uzima preko porta za upravljanje.
^logging host (\S+) vrf Mgmt-vrf$ ¦ Sends the log over the management port. ¦ Log šalje preko porta za upravljanje.
^ip ospf message-digest-key (\d+) md5 ¦ Key number $1 and the password. By itself it still does not check anything. ¦ Ključ broj $1 i lozinka. Sam po sebi još ništa ne proverava.
^ip ospf authentication message-digest$ ¦ Turns on the check of the password on this port. ¦ Uključi proveru lozinke na ovom portu.
^key chain (\S+)$ ¦ Makes a chain of keys called $1. ¦ Pravi key chain $1.
^key-string (\S+)$ ¦ The password of that key. ¦ Lozinka tog ključa.
^cryptographic-algorithm ¦ The way of making the fingerprint: SHA-256, stronger than MD5. ¦ Način pravljenja otiska: SHA-256, jači od MD5.
^ip ospf authentication key-chain ¦ OSPF on this port uses that chain of keys. ¦ OSPF na ovom portu koristi taj key chain.
^bfd interval 300 ¦ A heartbeat every 300 ms in both directions, three missed = dead. ¦ Otkucaj na 300 ms u oba smera, tri propuštena = mrtav.
^bfd all-interfaces$ ¦ OSPF listens to BFD on all ports. ¦ OSPF sluša BFD na svim portovima.
^show bfd neighbors$ ¦ Shows with whom I exchange heartbeats. ¦ Pokaže sa kim razmenjujem otkucaje.
^NeighAddr +LD/RD ¦ LD/RD are the numbers of the two sides. Look at the column State. ¦ LD/RD su brojevi dve strane. Gledaj kolonu State.
^10\.0\.12\.2 +4097 ¦ With 10.0.12.2 everything is Up. ¦ Sa 10.0.12.2 je sve Up.
^%OSPF-5-ADJCHG: Process 1, Nbr 2\.2\.2\.2 ¦ OSPF reports a change with the neighbor 2.2.2.2 on Gi0/0. ¦ OSPF javlja promenu sa neighbor-om 2.2.2.2 na Gi0/0.
^from FULL to DOWN, ¦ He was good and fell. The reason is at the end: I have not heard him for the whole dead time. ¦ Bio je dobar i pao je. Razlog je na kraju: nisam ga čuo celo dead vreme.
^max-metric router-lsa on-startup (\d+)$ ¦ After a restart it is the last choice for $1 seconds. ¦ Posle restarta je $1 sekundi poslednji izbor.
^archive$ ¦ Opens the menu for copies of the settings. ¦ Otvori meni za kopije podešavanja.
^path scp:// ¦ The copies go to this server. $h = name of the device, $t = time. ¦ Kopije idu na ovaj server. $h = ime uređaja, $t = vreme.
^write-memory$ ¦ A copy is made every time somebody saves the settings. ¦ Kopija se pravi svaki put kad neko sačuva podešavanja.
^time-period (\d+)$ ¦ And also every $1 minutes. ¦ I još na svakih $1 minuta.
^show archive config differences ¦ Compares the saved settings with the present ones. ¦ Uporedi sačuvana podešavanja sa sadašnjim.
^\+interface GigabitEthernet0/1$ ¦ Something was changed on the port Gi0/1. ¦ Na portu Gi0/1 je nešto menjano.
^\+ ip access-group TEST in$ ¦ Plus = added: somebody hung the ACL TEST here and has not saved it. ¦ Plus = dodato: neko je ovde okačio ACL TEST i nije sačuvao.
^configure terminal revert timer (\d+)$ ¦ Enters the settings with a parachute of $1 minutes. ¦ Ulazi u podešavanja sa padobranom od $1 minuta.
^configure confirm$ ¦ Everything is good, the changes stay. ¦ Sve je u redu, izmene ostaju.
^dir flash:$ ¦ Is there room for the new file? ¦ Ima li mesta za nov fajl?
^install add file ¦ Unpack, switch over (restart) and confirm, all in one line. ¦ Raspakuj, pređi (restart) i potvrdi, sve u jednom redu.
^show install summary$ ¦ Which version is installed, and is it confirmed. ¦ Koja verzija je instalirana i da li je potvrđena.
^show version \| include INSTALL$ ¦ From the long output only the line which says how it was started. ¦ Iz dugog ispisa samo red koji kaže kako je pokrenut.
^show version \| include register$ ¦ From the long output only the line about the register. ¦ Iz dugog ispisa samo red o registru.
^Configuration register is 0x2102$ ¦ 0x2102 = start normally, with the saved settings. ¦ 0x2102 = kreni normalno, sa sačuvanim podešavanjima.
^show tech-support \| redirect ¦ Collects everything about the device and sends it into a file. ¦ Skupi sve o uređaju i pošalji u fajl.
^copy flash:tech\.txt ¦ Copies that file to the server. ¦ Kopira taj fajl na server.
^No authoritative response ¦ Silence: no server answered. That is not a "no". ¦ Tišina: nijedan server nije odgovorio. To nije „ne".
^ports = \{"Gi1/0/1": "up" ¦ A dictionary: the name of the port is the key, its state is the value. ¦ Rečnik: ime porta je ključ, a njegovo stanje vrednost.
^down = 0$ ¦ The counter starts from zero. ¦ Brojač kreće od nule.
^for name, state in ports\.items\(\):$ ¦ For each port take the name and the state, and do this: ¦ Za svaki port uzmi ime i stanje, i uradi ovo:
^if state == "down":$ ¦ if the port is down: ¦ ako je port down:
^down \+= 1$ ¦ add one to the counter, ¦ dodaj jedan na brojač,
^print\(name\)$ ¦ and write its name. ¦ i ispiši njegovo ime.
^print\("Total:", down\)$ ¦ It is at the edge, so it runs once, at the end: Total: 2. ¦ Stoji uz ivicu, pa se izvrši jednom, na kraju: Total: 2.
^Latest operation return code: Timeout$ ¦ The last test got no answer. ¦ Poslednji test nije dobio odgovor.
^Number of successes: (\d+)$ ¦ The test succeeded $1 times. ¦ Test je uspeo $1 puta.
^Number of failures: (\d+)$ ¦ It failed $1 times. If this grows, the fault is happening now. ¦ Nije uspeo $1 puta. Ako ovo raste, kvar je upravo sada.
^Extended IP access list (\w+)$ ¦ The list is called $1 and it looks at source, destination and port. ¦ Spisak se zove $1 i gleda izvor, odredište i port.
^Standard IP access list (\w+)$ ¦ The list is called $1 and it looks only at the source. ¦ Spisak se zove $1 i gleda samo izvor.
^(\d+) permit (\S+), wildcard bits (\S+) \((\d+) matches\)$ ¦ Row $1 lets through addresses from the network $2 (wildcard $3). It caught $4 packets. ¦ Red $1 pušta adrese iz mreže $2 (wildcard $3). Uhvatio je $4 paketa.
^-> 400 Bad Request$ ¦ The answer: the request is not good. ¦ Odgovor: zahtev nije dobar.
^\{ "ietf-restconf:errors" ¦ In the body is a list of errors. ¦ U telu je spisak grešaka.
^"error-type" ¦ In which part the error happened: here in the application, that is, in the data. ¦ U kom delu je greška: ovde u aplikaciji, to jest u podacima.
^"error-tag" ¦ The kind of error: I do not know that field. ¦ Vrsta greške: to polje ne poznajem.
^"error-message" ¦ Exactly which one: descripton, with a typing mistake. ¦ Tačno koje: descripton, sa greškom u kucanju.
^5 minute offered rate (\d+) bps, drop rate (\d+) bps$ ¦ $1 bits per second come into this class, and $2 are thrown away. ¦ U ovu klasu dolazi $1 bita u sekundi, a baca se $2.
^\(queue depth/total drops ¦ Now waiting / thrown away in total / thrown away for lack of memory. Here all zero: good. ¦ Sada čeka / ukupno bačeno / bačeno zbog nedostatka memorije. Ovde sve nula: dobro.
^RPF information for \? \((\S+)\)$ ¦ The answer for the sender $1. ? = it has no name in DNS, that is not a fault. ¦ Odgovor za pošiljaoca $1. ? = nema ime u DNS-u, to nije kvar.
^RPF interface: (\S+)$ ¦ I expect him only on the port $1. From others I throw it away. ¦ Očekujem ga samo na portu $1. Sa ostalih bacam.
^RPF neighbor: \? \((\S+)\)$ ¦ The stream should come from the neighbor $1. ¦ Strim treba da dođe od neighbor-a $1.
^show spanning-tree mst configuration digest$ ¦ Shows the name, revision and the fingerprint of the VLAN map. ¦ Pokaže ime, revision i otisak mape VLAN-ova.
^Digest +0x ¦ The fingerprint of the map. It must be the same on all the switches in the region. ¦ Otisak mape. Mora biti isti na svim svičevima u regionu.
`.trim().split('\n').map(r=>{const p=r.split(' ¦ ');if(p.length!=3)throw Error('y: '+r);const g=p[0].match(/^@(\S+) (.*)$/);return[new RegExp(g?g[2]:p[0]),p[1],p[2],g?g[1]:'']});
const lineOf=raw=>raw.replace(/^\s*[A-Za-z][\w-]+(\([\w-]+\))?[#>]\s*/,'').replace(/\s+#\s.*$/,'').trim();
const explainLine=(raw,sr,all='')=>{const s=lineOf(raw);if(!s)return'';for(const[r,e,x,g]of LN){if(g&&!all.includes(g))continue;const m=s.match(r);if(m)return(sr?x:e).replace(/\$(\d)/g,(_,n)=>(m[n]??'').trim().replace(/</g,'&lt;'))}return null};
const lineBox=(pre,sr,known)=>{const t=pre.replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&#64;/g,'@'),seen={},o=[];t.split('\n').forEach(l=>{const s=lineOf(l);if(!s||seen[s]||(known||'').includes(`<code>${s.replace(/</g,'&lt;')}</code>`))return;seen[s]=1;const x=explainLine(l,sr,t);if(x)o.push([s,x,(l.match(/^\s*([A-Za-z][\w-]+(\([\w-]+\))?[#>])\s/)||[])[1]||''])});
return o.length?`<details class="ln"${lnOpen?' open':''}><summary>${sr?'Red po red':'Line by line'}</summary>${o.map(([a,b,p])=>`<div>${p?`<span class="pm">${p.replace('>','&gt;')}</span> `:''}<code>${a.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</code><p>${b}</p></div>`).join('')}</details>`:''};
let lnOpen=true;try{lnOpen=localStorage.getItem('encor-ln')!='0'}catch(e){}
if(typeof document!='undefined')document.addEventListener('toggle',e=>{if(e.target.classList?.contains('ln')){lnOpen=e.target.open;try{localStorage.setItem('encor-ln',lnOpen?'1':'0')}catch(x){}}},true);
