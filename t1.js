// Trick questions: written the way Cisco likes to twist them. Every option has its own explanation.
// Q(kind, lesson, EN question, SR question, screen or '', [[option, why EN, why SR], ...], number of correct options (they come first), trap EN, trap SR)
const TRAP={
not:['The little word NOT','Mala reč NOT','Three answers are true, and you look for the one that is not. The eye finds a true sentence, the hand clicks. <b>Defense:</b> when you see NOT, EXCEPT or "may differ", write T or F next to every answer. The one with F is yours.','Tri odgovora su tačna, a traži se onaj koji nije. Oko nađe tačnu rečenicu, ruka klikne. <b>Odbrana:</b> kad vidiš NOT, EXCEPT ili „may differ", uz svaki odgovor napiši T ili N. Onaj sa N je tvoj.'],
best:['BEST, FIRST, MOST','BEST, FIRST, MOST','Two or three answers would work. Only one does <b>exactly</b> what was asked, or comes first in the order. <b>Defense:</b> underline the condition in the question (immediately, whole device, nothing installed) and measure every answer by it.','Dva ili tri odgovora bi radila. Samo jedan radi <b>tačno</b> ono što se traži, ili je prvi po redu. <b>Odbrana:</b> podvuci uslov u pitanju (odmah, ceo uređaj, ništa se ne instalira) i njime meri svaki odgovor.'],
half:['Half of the truth','Pola istine','The sentence has two parts. The first is right, and you do not read the second one carefully. <b>Defense:</b> cut every answer in half at the word "and", and check both halves separately.','Rečenica ima dva dela. Prvi je tačan, pa drugi ne pročitaš pažljivo. <b>Odbrana:</b> preseci svaki odgovor kod reči „and", i proveri obe polovine posebno.'],
twin:['Twins','Blizanci','Two names that look alike or do almost the same: map server and map resolver, inside local and inside global, 401 and 403. <b>Defense:</b> before you look at the answers, say in your own words what each of the twins does.','Dva imena koja liče ili rade skoro isto: map server i map resolver, inside local i inside global, 401 i 403. <b>Odbrana:</b> pre nego što pogledaš odgovore, svojim rečima reci šta radi svaki blizanac.'],
place:['Good command, wrong place','Dobra komanda, pogrešno mesto','The command is right, but on the wrong device, port or direction. <b>Defense:</b> stand inside the device and follow the traffic: does it come in or go out here? Who decides, me or the neighbor?','Komanda je tačna, ali na pogrešnom uređaju, portu ili smeru. <b>Odbrana:</b> stani u uređaj i prati saobraćaj: da li ovde ulazi ili izlazi? Ko odlučuje, ja ili neighbor?'],
line:['One line decides','Odlučuje jedan red','A long output, and only one line or one letter is important. <b>Defense:</b> read the question first, and only then the output. Look for what is <b>missing</b> or what is different on the two sides.','Dug ispis, a važan je samo jedan red ili jedno slovo. <b>Odbrana:</b> prvo pročitaj pitanje, pa tek onda ispis. Traži šta <b>fali</b> ili šta je različito na dve strane.'],
real:['True, but not the answer','Tačno, ali nije odgovor','The sentence is completely true, it is just not an answer to <b>this</b> question. <b>Defense:</b> put the question word in front of every answer: WHY? because... If it does not fit, throw it out, although it is true.','Rečenica je potpuno tačna, samo nije odgovor na <b>ovo</b> pitanje. <b>Odbrana:</b> ispred svakog odgovora stavi upitnu reč: ZAŠTO? zato što... Ako ne ide, izbaci ga, iako je tačan.'],
two:['Choose two','Izaberi dva','One you see at once, and you take the second one quickly. Half a point does not exist: one wrong, everything is wrong. <b>Defense:</b> first throw out those that are surely wrong, and only then choose between the rest.','Jedan vidiš odmah, a drugi uzmeš na brzinu. Pola poena ne postoji: jedan pogrešan, sve je pogrešno. <b>Odbrana:</b> prvo izbaci sigurno pogrešne, pa tek onda biraj među ostalima.']};
const TQ=[],Q=(k,l,q,s,x,o,n,e,z)=>TQ.push({id:'t'+TQ.length,k,l,q,s,x,o,n,e,z});

// NOT
Q('not','guard','Which statement about BPDU guard is NOT true?','Koja tvrdnja o BPDU guard-u NIJE tačna?','',[
['It places the port in the root-inconsistent state when a BPDU arrives.','That is <b>root guard</b>. BPDU guard switches the port off: err-disabled.','To radi <b>root guard</b>. BPDU guard ugasi port: err-disabled.'],
['It can be enabled globally for all PortFast ports.','True: spanning-tree portfast bpduguard default.','Tačno: spanning-tree portfast bpduguard default.'],
['It places the port in the err-disabled state when a BPDU arrives.','True, that is exactly its job.','Tačno, baš to mu je posao.'],
['It is typically used on ports toward end users.','True, no BPDU should ever come from a user.','Tačno, od korisnika nikad ne treba da stigne BPDU.']],1,'Two answers say almost the same thing, only the state is different. When two answers exclude each other, one of them is usually the one you are looking for.','Dva odgovora kažu skoro isto, samo je stanje drugačije. Kad se dva odgovora isključuju, jedan od njih je obično onaj koji tražiš.');
Q('not','ospf','Two routers share an Ethernet link. Which value does NOT have to match for the adjacency to become FULL?','Dva rutera dele Ethernet vezu. Koja vrednost NE mora da bude ista da bi neighbor-i postali FULL?','',[
['The OSPF process ID','It is only a name on that router, it does not even travel in the hello.','To je samo ime na tom ruteru, ne putuje čak ni u hello poruci.'],
['The area ID','It must be the same, otherwise there is no neighbor at all.','Mora da bude ista, inače neighbor-a uopšte nema.'],
['The hello interval','It must be the same. OSPF does not negotiate.','Mora da bude isti. OSPF ne pregovara.'],
['The interface MTU','If it is different, they get stuck in ExStart and never reach FULL.','Ako je različit, zaglave se u ExStart i nikad ne stignu do FULL.']],1,'MTU is the dangerous one: with a different MTU you do see a neighbor, so people think it does not matter. But the question says FULL.','Opasan je MTU: i kad je različit, neighbor-a vidiš, pa ljudi misle da nije važan. Ali u pitanju piše FULL.');
Q('not','ipsec','Two VPN peers negotiate IKEv1 phase 1. Which parameter may differ between them?','Dve strane VPN-a dogovaraju IKEv1 fazu 1. Koji parametar sme da bude različit?','',[
['The lifetime','The shorter one of the two is used.','Koristi se kraći od dva.'],
['The hash algorithm','It must match, it is a part of the offer.','Mora da bude isti, deo je ponude.'],
['The Diffie-Hellman group','It must match, otherwise they do not get the same key.','Mora da bude ista, inače ne dobiju isti ključ.'],
['The encryption algorithm','It must match, otherwise they do not understand each other.','Mora da bude ista, inače se ne razumeju.']],1,'Here NOT is hidden in the words "may differ". The question is really: what does not have to match?','Ovde se NOT sakrio u reči „may differ". Pitanje zapravo glasi: šta ne mora da bude isto?');
Q('not','json','All of these are valid JSON values EXCEPT which one?','Sve ovo su ispravne JSON vrednosti, OSIM koje?','',[
["'SW1'",'JSON knows only double quotes. Python would take this, JSON does not.','JSON zna samo dvostruke navodnike. Python bi ovo primio, JSON ne.'],
['"SW1"','Valid: a string in double quotes.','Ispravno: tekst u dvostrukim navodnicima.'],
['null','Valid: there is no value.','Ispravno: nema vrednosti.'],
['[10, 20, 30]','Valid: an array.','Ispravno: niz.']],1,'null looks strange, so many people click on it. The real fault is as small as one quotation mark.','null izgleda čudno, pa mnogi kliknu na njega. Prava greška je mala kao jedan navodnik.');
Q('not','acl','Which traffic is NOT filtered by an ACL that is applied outbound on an interface?','Koji saobraćaj NE filtrira ACL koji je na interfejsu okačen u smeru out?','',[
['Packets that the router itself generates','An ordinary outbound ACL does not look at the router\'s own packets, for example its ping.','Običan izlazni ACL ne gleda pakete samog rutera, na primer njegov ping.'],
['Packets routed from another interface','It filters these, that is its main job.','Ove filtrira, to mu je glavni posao.'],
['ICMP packets of users that pass through','They pass through the router, so they are filtered too.','Prolaze kroz ruter, pa i njih filtrira.'],
['Packets marked with DSCP EF','The mark changes nothing for the ACL, unless a line asks for it.','Oznaka za ACL ne menja ništa, osim ako je neki red traži.']],1,'That is why a ping from the router works, and the users behind it still have a problem. Always test with a source.','Zato ping sa rutera radi, a korisnici iza njega i dalje imaju problem. Uvek testiraj sa source.');
Q('not','sdwan','Which task is NOT performed by the SD-WAN Controller (vSmart)?','Koji posao NE radi SD-WAN Controller (vSmart)?','',[
['Forwarding user traffic between branches','User traffic goes directly between WAN Edge routers. The Controller only thinks.','Korisnički saobraćaj ide direktno između WAN Edge rutera. Controller samo misli.'],
['Distributing routes with OMP','True, this is its main job.','Tačno, to mu je glavni posao.'],
['Distributing the centralized policy','True, it sends it to the edges.','Tačno, šalje je ruterima.'],
['Passing encryption keys between the edges','True. That is why there is no IKE between branches.','Tačno. Zato između filijala nema IKE-a.']],1,'The word key confuses people, because they connect it with IPsec on the edges. But somebody must carry the keys around, and that is the Controller.','Zbunjuje reč ključ, jer je vežu za IPsec na ruterima. Ali neko mora da raznosi ključeve, a to je Controller.');

// BEST
Q('best','guard','An engineer must cut off a switch immediately when someone plugs it into a user port. Which feature is the BEST choice?','Inženjer mora odmah da odseče svič kad ga neko uključi u korisnički port. Šta je NAJBOLJI izbor?','',[
['BPDU guard','Any BPDU = the port goes down at once.','Bilo koji BPDU = port se odmah gasi.'],
['Root guard','It reacts only if the new switch wants to be a <b>better root</b>. An ordinary one would pass.','Reaguje samo ako nov svič hoće da bude <b>bolji root</b>. Običan bi prošao.'],
['BPDU filter','It ignores BPDUs, so the switch would stay and could make a loop.','Ignoriše BPDU, pa bi svič ostao i mogao da napravi loop.'],
['Loop guard','It reacts when BPDUs <b>stop</b> coming, the opposite situation.','Reaguje kad BPDU <b>prestanu</b> da stižu, suprotna situacija.']],1,'All four are STP protections. Two words in the question decide: "immediately" and "user port".','Sva četiri su STP zaštite. Odlučuju dve reči u pitanju: „immediately" i „user port".');
Q('best','trouble','Users in one VLAN cannot reach any other network, but they see each other. What should be checked FIRST?','Korisnici u jednom VLAN-u ne vide nijednu drugu mrežu, a međusobno se vide. Šta se proverava PRVO?','',[
['Whether a PC in that VLAN can ping its default gateway','The first step out of the VLAN. It splits the problem into two halves.','Prvi korak izvan VLAN-a. Deli problem na dve polovine.'],
['The ACL on the internet edge','Far away. They do not even reach the network next door.','Daleko je. Ne stižu ni do susedne mreže.'],
['The OSPF database on the core','Possible later, if the gateway answers.','Moguće kasnije, ako gateway odgovara.'],
['The load on the WAN link','A full link makes things slow, it does not cut off <b>all</b> networks.','Puna veza usporava, ne odseca <b>sve</b> mreže.']],1,'All of these are things that an engineer checks at some point. FIRST asks for the nearest one: from near to far.','Sve ovo inženjer nekad proverava. FIRST traži ono najbliže: od blizu ka daleko.');
Q('best','snmp','Which SNMP setup gives the MOST secure monitoring?','Koje SNMP podešavanje daje NAJBEZBEDNIJI nadzor?','',[
['SNMPv3 with authPriv','Checks who you are and encrypts everything.','Proverava ko si i sve šifruje.'],
['SNMPv3 with authNoPriv','Checks who you are, but anyone can read the content.','Proverava ko si, ali sadržaj svako može da pročita.'],
['SNMPv2c with a read-only community and an ACL','Better than nothing, but the community travels as plain text.','Bolje nego ništa, ali community putuje kao običan tekst.'],
['SNMPv2c with inform messages','Inform is a confirmation of delivery, not security.','Inform je potvrda prijema, a ne bezbednost.']],1,'The first two are both v3 and both have auth. The difference is in one word: Priv or NoPriv.','Prva dva su oba v3 i oba imaju auth. Razlika je u jednoj reči: Priv ili NoPriv.');
Q('best','ha','Hosts must keep a working default gateway when an ENTIRE distribution switch fails. What is the BEST solution?','Računari moraju da zadrže gateway i kad otkaže CEO distribution svič. Šta je NAJBOLJE rešenje?','',[
['HSRP between two distribution switches','The second box takes over the IP and the MAC of the gateway.','Druga kutija preuzima IP i MAC adresu gateway-a.'],
['SSO with NSF in the chassis','Saves you from the failure of one <b>supervisor</b>, not of the whole box.','Spasava te od otkaza jednog <b>supervisora</b>, a ne cele kutije.'],
['Graceful restart toward the core','Helps routing survive a restart. It gives nothing to the hosts.','Pomaže rutiranju da preživi restart. Računarima ne daje ništa.'],
['An EtherChannel to the distribution switch','Saves you from a broken cable, but both cables go to the same dead box.','Spasava te od prekinutog kabla, ali oba kabla idu u istu mrtvu kutiju.']],1,'All four are high availability. The word ENTIRE throws out three.','Sva četiri su visoka dostupnost. Reč ENTIRE izbacuje tri.');
Q('best','queue','A branch router has a 1 Gbps port and a contract for 100 Mbps. Voice breaks up when the line is busy. What is the MOST effective fix?','Ruter u filijali ima port od 1 Gbps i ugovor od 100 Mbps. Glas puca kad je gužva. Šta NAJVIŠE pomaže?','',[
['A parent shaper just under 100 Mbps with LLQ in a child policy','The jam is now on your router, and voice jumps over it.','Gužva je sad na tvom ruteru, a glas je preskače.'],
['LLQ applied directly to the 1 Gbps interface','The port is never full at 100 Mbps, so the queue never starts to work.','Port na 100 Mbps nikad nije pun, pa red nikad ne počne da radi.'],
['A policer at 100 Mbps for all traffic','It throws away everything over the limit, voice too.','Baca sve preko granice, i glas.'],
['Marking voice as EF on the WAN interface','A mark is only a label. Without a queue that reads it nothing changes.','Oznaka je samo nalepnica. Bez reda koji je čita ništa se ne menja.']],1,'LLQ is a correct answer in almost every voice question, so the hand goes there alone. The numbers 1 Gbps and 100 Mbps are not in the question by accident.','LLQ je tačan odgovor u skoro svakom pitanju o glasu, pa ruka sama ode tamo. Brojevi 1 Gbps i 100 Mbps nisu slučajno u pitanju.');
Q('best','tools','A team must push one change to 200 switches on which no software may be installed. Which tool fits BEST?','Tim mora da pošalje jednu izmenu na 200 svičeva na koje ne sme ništa da se instalira. Koji alat NAJBOLJE odgovara?','',[
['Ansible','Agentless: goes over SSH or an API.','Bez agenta: ide preko SSH-a ili API-ja.'],
['Puppet with its agent','The agent is a program on the device, and that is forbidden here.','Agent je program na uređaju, a to je ovde zabranjeno.'],
['Chef','It also needs a client on the device.','I njemu treba klijent na uređaju.'],
['SaltStack with minions','A minion is an agent, only with a nicer name.','Minion je agent, samo sa lepšim imenom.']],1,'All of them can push a change. "No software may be installed" is another way of writing the word agentless.','Svi umeju da pošalju izmenu. „No software may be installed" je drugi način da se napiše reč agentless.');
Q('best','ai','An AI assistant suggests a configuration change for the core switch. What is the BEST next step?','AI asistent predlaže izmenu podešavanja na core sviču. Šta je NAJBOLJI sledeći korak?','',[
['Check it against the documentation and test it before applying it','AI proposes, a person checks and decides.','AI predlaže, čovek proverava i odlučuje.'],
['Apply it, because the assistant knows the topology','Knowing the network does not mean that every suggestion is right.','To što poznaje mrežu ne znači da je svaki predlog tačan.'],
['Ask the assistant whether it is sure','It will answer confidently, also when it is wrong.','Odgovoriće samouvereno, i kad greši.'],
['Reject it, because AI must not be used on the core','Too strict. It may be used, with a check.','Prestrogo. Sme da se koristi, uz proveru.']],1,'Two answers are extremes: always and never. In questions about AI the right one is almost always the middle: use it, but check.','Dva odgovora su krajnosti: uvek i nikad. U pitanjima o AI-ju tačna je skoro uvek sredina: koristi, ali proveri.');

// HALF
Q('half','aaa','Which statement about TACACS+ is correct?','Koja tvrdnja o TACACS+ je tačna?','',[
['It uses TCP 49 and encrypts the whole body of the packet.','Both halves are right.','Obe polovine su tačne.'],
['It uses TCP 49 and encrypts only the password.','The port is right, but only <b>RADIUS</b> hides just the password.','Port je tačan, ali samo lozinku krije <b>RADIUS</b>.'],
['It uses UDP 1812 and separates authentication from authorization.','The separating is right, but UDP 1812 is <b>RADIUS</b>.','Razdvajanje je tačno, ali UDP 1812 je <b>RADIUS</b>.'],
['It uses TCP 49 and joins authentication with authorization.','The port is right, but joining is done by <b>RADIUS</b>.','Port je tačan, ali spajanje radi <b>RADIUS</b>.']],1,'Three times TCP 49, so you relax. Each wrong answer has one half taken from RADIUS.','Tri puta TCP 49, pa se opustiš. Svaki pogrešan odgovor ima jednu polovinu uzetu od RADIUS-a.');
Q('half','fhrp','Which statement about HSRP version 2 is correct?','Koja tvrdnja o HSRP verziji 2 je tačna?','',[
['It uses 224.0.0.102 and supports group numbers up to 4095.','Both halves are right.','Obe polovine su tačne.'],
['It uses 224.0.0.2 and supports group numbers up to 4095.','The address 224.0.0.2 belongs to version <b>1</b>.','Adresa 224.0.0.2 pripada verziji <b>1</b>.'],
['It uses 224.0.0.102 and preempts by default.','The address is right, but preempt in HSRP is <b>off</b>. VRRP has it on.','Adresa je tačna, ali je preempt u HSRP-u <b>isključen</b>. Uključen je kod VRRP-a.'],
['It uses 224.0.0.18 and is Cisco proprietary.','It is Cisco, but 224.0.0.18 is <b>VRRP</b>.','Jeste Cisco, ali 224.0.0.18 je <b>VRRP</b>.']],1,'All the addresses are real, only they belong to somebody else.','Sve adrese su prave, samo pripadaju nekom drugom.');
Q('half','yang','Which statement about NETCONF is correct?','Koja tvrdnja o NETCONF-u je tačna?','',[
['It runs over SSH on port 830 and carries data in XML.','Both halves are right.','Obe polovine su tačne.'],
['It runs over SSH on port 830 and carries data in JSON.','The transport is right, but the format is XML. JSON is an option of <b>RESTCONF</b>.','Prenos je tačan, ali je format XML. JSON koristi <b>RESTCONF</b>.'],
['It runs over HTTPS and carries data in XML.','XML is right, but HTTPS is <b>RESTCONF</b>.','XML je tačan, ali HTTPS je <b>RESTCONF</b>.'],
['It runs over SSH and uses GET, PUT and PATCH.','SSH is right, but those methods belong to <b>RESTCONF</b>. NETCONF has get-config and edit-config.','SSH je tačan, ali te metode ima <b>RESTCONF</b>. NETCONF ima get-config i edit-config.']],1,'NETCONF and RESTCONF are asked together almost always. Learn them as a pair of columns: SSH + XML, and HTTPS + JSON or XML.','NETCONF i RESTCONF se skoro uvek pitaju zajedno. Uči ih kao par kolona: SSH + XML, i HTTPS + JSON ili XML.');
Q('half','sgt','Which statement about MACsec is correct?','Koja tvrdnja o MACsec-u je tačna?','',[
['It encrypts at Layer 2, hop by hop.','Both halves are right.','Obe polovine su tačne.'],
['It encrypts at Layer 2, end to end across routers.','Layer 2 is right, but at every device it is unlocked and locked again. End to end is <b>IPsec</b>.','Layer 2 je tačan, ali se na svakom uređaju otključa i opet zaključa. S kraja na kraj je <b>IPsec</b>.'],
['It encrypts at Layer 3, hop by hop.','Hop by hop is right, but it is Layer <b>2</b>: MAC is in its name.','Skok po skok je tačno, ali je Layer <b>2</b>: MAC mu je u imenu.'],
['It tags frames with an SGT, but does not encrypt.','That is inline tagging of <b>TrustSec</b>.','To je inline označavanje iz <b>TrustSec</b>-a.']],1,'"Hop by hop" sounds weaker than "end to end", so people choose what sounds better.','„Hop by hop" zvuči slabije od „end to end", pa ljudi izaberu ono što lepše zvuči.');
Q('half','best','Which statement about BGP local preference is correct?','Koja tvrdnja o BGP local preference je tačna?','',[
['The highest value wins and it is known in the whole AS.','Both halves are right.','Obe polovine su tačne.'],
['The highest value wins and it is known only on that router.','Highest is right, but only one router knows <b>weight</b>.','Najveća je tačno, ali samo jedan ruter zna <b>weight</b>.'],
['The lowest value wins and it is known in the whole AS.','The scope is right, but the lowest wins in <b>MED</b>.','Domet je tačan, ali najmanja pobeđuje kod <b>MED</b>-a.'],
['The highest value wins and it is sent to eBGP neighbors.','It never leaves the AS. A neighbor AS hears <b>MED</b>.','Nikad ne izlazi iz AS-a. Susedni AS čuje <b>MED</b>.']],1,'Two questions for each attribute: which one wins, and how far does it reach. The wrong answers change only one of the two.','Za svaki atribut dva pitanja: koji pobeđuje i dokle stiže. Pogrešni odgovori promene samo jedno od ta dva.');
Q('half','vxlan','Which statement about VXLAN is correct?','Koja tvrdnja o VXLAN-u je tačna?','',[
['It carries Ethernet frames in UDP and has a 24-bit identifier.','Both halves are right.','Obe polovine su tačne.'],
['It carries Ethernet frames in TCP and has a 24-bit identifier.','The number is right, but it is <b>UDP</b> 4789.','Broj je tačan, ali je <b>UDP</b> 4789.'],
['It carries only IP packets in UDP and has a 24-bit identifier.','Only IP packets are carried by <b>LISP</b>. VXLAN takes the whole frame.','Samo IP pakete nosi <b>LISP</b>. VXLAN uzima ceo frejm.'],
['It carries Ethernet frames in UDP and has a 12-bit identifier.','12 bits has an ordinary <b>VLAN</b>, that is why there are only 4096.','12 bita ima običan <b>VLAN</b>, zato ih je samo 4096.']],1,'Three facts in one sentence: what it carries, in what, and how many bits. Check all three.','Tri činjenice u jednoj rečenici: šta nosi, u čemu, i koliko bita. Proveri sve tri.');

// TWINS
Q('twin','nat','The PC 10.1.1.10 is seen on the internet as 203.0.113.5. What is the address 203.0.113.5 called?','Računar 10.1.1.10 se na internetu vidi kao 203.0.113.5. Kako se zove adresa 203.0.113.5?','',[
['Inside global','Our device (inside), as the world sees it (global).','Naš uređaj (inside), kako ga vidi svet (global).'],
['Inside local','That is 10.1.1.10: our device, as we see it.','To je 10.1.1.10: naš uređaj, kako ga vidimo mi.'],
['Outside global','That is the public address of the <b>foreign</b> server.','To je javna adresa <b>stranog</b> servera.'],
['Outside local','That is the foreign server as our network sees it.','To je strani server kako ga vidi naša mreža.']],1,'The word "internet" pulls you to outside. First ask: <b>whose</b> device is it? Ours. So inside.','Reč „internet" te vuče na outside. Prvo pitaj: <b>čiji</b> je uređaj? Naš. Znači inside.');
Q('twin','ec','Which pair of modes forms an EtherChannel with the open standard protocol?','Koji par režima pravi EtherChannel preko otvorenog standarda?','',[
['active and passive','LACP is the standard, and one side asks.','LACP je standard, i jedna strana pita.'],
['desirable and auto','It forms, but with PAgP, which is <b>Cisco</b>.','Napravi se, ali preko PAgP-a, a to je <b>Cisco</b>.'],
['passive and passive','The right protocol, but both wait and nobody asks.','Pravi protokol, ali oba čekaju i niko ne pita.'],
['on and active','On does not speak any protocol, so they do not understand each other.','On ne govori nijedan protokol, pa se ne razumeju.']],1,'LACP and PAgP do the same, only the words are different. "Open standard" in the question means LACP.','LACP i PAgP rade isto, samo su reči druge. „Open standard" u pitanju znači LACP.');
Q('twin','lisp','Which LISP component receives the map-request from an ITR?','Koja LISP komponenta prima map-request od ITR-a?','',[
['The map resolver','The lady at the counter who takes your question.','Gospođa na šalteru koja prima tvoje pitanje.'],
['The map server','Keeps the register, it receives <b>map-register</b> from the ETR.','Čuva registar, a prima <b>map-register</b> od ETR-a.'],
['The PETR','The exit to networks without LISP.','Izlaz ka mrežama bez LISP-a.'],
['The RLOC','That is an address, not a device.','To je adresa, a ne uređaj.']],1,'MS and MR usually live in the same box, so people think that it is all the same. Hook: <b>R</b>esolver = <b>r</b>equest, <b>S</b>erver = <b>s</b>tores.','MS i MR obično žive u istoj kutiji, pa ljudi misle da je svejedno. Kuka: <b>R</b>esolver = <b>r</b>equest, <b>S</b>erver = <b>s</b>kladišti.');
Q('twin','guard','A port is in the loop-inconsistent state. Which feature put it there?','Port je u stanju loop-inconsistent. Koja ga je zaštita tu stavila?','',[
['Loop guard','BPDUs stopped coming, so the port stays closed.','BPDU su prestali da stižu, pa port ostaje zatvoren.'],
['Root guard','It writes <b>root</b>-inconsistent, when a better BPDU arrives.','On piše <b>root</b>-inconsistent, kad stigne bolji BPDU.'],
['BPDU guard','It writes err-disabled.','On piše err-disabled.'],
['UDLD','In aggressive mode it writes err-disabled too.','U strožem režimu i on piše err-disabled.']],1,'The state carries the name of its guard. Loop: silence. Root: someone wants to be better.','Stanje nosi ime svog čuvara. Loop: tišina. Root: neko hoće da bude bolji.');
Q('twin','rest','A script sends a valid token, but its user has no right to change devices. Which code comes back?','Skripta šalje ispravan token, ali njen korisnik nema pravo da menja uređaje. Koji kod se vraća?','',[
['403','I know who you are, but you may not.','Znam ko si, ali ne smeš.'],
['401','I do not know who you are: no token or a wrong one. Here the token is valid.','Ne znam ko si: nema tokena ili je pogrešan. Ovde je ispravan.'],
['404','That address does not exist.','Ta adresa ne postoji.'],
['429','Too many requests in a short time.','Previše zahteva za kratko vreme.']],1,'401 is called Unauthorized, so it sounds like "no right". But the token is valid, so they know who you are.','401 se zove Unauthorized, pa zvuči kao „nemaš pravo". Ali token je ispravan, znači znaju ko si.');
Q('twin','rp','In BSR, which router collects the candidates and floods the RP information?','Kod BSR-a, koji ruter skuplja kandidate i svima šalje informaciju o RP-u?','',[
['The bootstrap router','BSR = bootstrap router, it is in the name.','BSR = bootstrap router, piše u imenu.'],
['The mapping agent','The same job, but in <b>Auto-RP</b>.','Isti posao, ali u <b>Auto-RP</b>-u.'],
['The candidate RP','It only offers itself.','On se samo nudi.'],
['The first-hop router','It reports the source to the RP, it has nothing to do with the election.','On RP-u prijavi izvor, sa izborom nema veze.']],1,'Auto-RP and BSR do the same with different names. Look first which one is in the question.','Auto-RP i BSR rade isto pod različitim imenima. Prvo vidi koji je u pitanju.');
Q('twin','ai','Which kind of AI writes a summary of an incident in plain language from the logs?','Koja vrsta AI-ja iz logova napiše sažetak kvara običnim jezikom?','',[
['Generative AI','It makes new text, that is what a language model does.','Pravi nov tekst, to radi jezički model.'],
['Machine learning that builds a baseline','It learns what is normal and reports what sticks out. It does not write a story.','Uči šta je normalno i javlja šta odudara. Ne piše priču.'],
['A threshold alarm','A person wrote the limit, there is no AI in it.','Granicu je upisao čovek, tu nema AI-ja.'],
['Predictive analytics','It guesses what will happen, it does not retell what happened.','Procenjuje šta će biti, ne prepričava šta je bilo.']],1,'All of them read the logs. The verb decides: <b>writes</b> = generative, <b>notices</b> = machine learning, <b>predicts</b> = predictive.','Svi čitaju logove. Odlučuje glagol: <b>piše</b> = generative, <b>primeti</b> = machine learning, <b>predvidi</b> = predictive.');

// PLACE
Q('place','lines','SSH to the router may come only from 10.0.0.0/24. How is the ACL called MGMT applied?','SSH ka ruteru sme samo iz 10.0.0.0/24. Kako se primenjuje ACL koji se zove MGMT?','',[
['access-class MGMT in, under line vty 0 4','The doors of the router are the vty lines, and there the command is access-class.','Vrata rutera su vty linije, a tamo je komanda access-class.'],
['ip access-group MGMT in, under line vty 0 4','The right place, the wrong command. access-group is for interfaces.','Pravo mesto, pogrešna komanda. access-group je za interfejse.'],
['access-class MGMT in, on every interface','The right command, the wrong place.','Prava komanda, pogrešno mesto.'],
['ip access-group MGMT out, on the interface toward 10.0.0.0/24','Out does not even look at packets of the router itself.','Out ne gleda ni pakete samog rutera.']],1,'Two things must fit: the command and the place. Two wrong answers have one of them right.','Moraju da se poklope dve stvari: komanda i mesto. Dva pogrešna odgovora imaju po jednu tačnu.');
Q('place','guard_g','SW1 is root and has two equal links to SW2. SW2 must use link 2. Where is the port priority changed?','SW1 je root i ima dve iste veze ka SW2. SW2 mora da koristi vezu 2. Gde se menja port priority?','',[
['On SW1, a lower value on its port of link 2','SW2 looks at the number that the <b>upper</b> switch writes in the BPDU.','SW2 gleda broj koji <b>gornji</b> svič upiše u BPDU.'],
['On SW2, a lower value on its port of link 2','SW2 does not look at its own port priority. On SW2 you would change the <b>cost</b>.','SW2 ne gleda svoj port priority. Na SW2 bi menjao <b>cost</b>.'],
['On SW1, a lower value on its port of link 1','The right switch, but this makes link 1 better.','Pravi svič, ali ovo popravlja vezu 1.'],
['On SW2, a higher value on its port of link 1','Again the wrong switch, its own number does not count.','Opet pogrešan svič, sopstveni broj se ne računa.']],1,'It is natural to change the switch that should behave differently. That is right for the cost. For port priority it is the opposite: the neighbor decides.','Prirodno je da menjaš svič koji treba da se ponaša drugačije. To važi za cost. Za port priority je obrnuto: odlučuje neighbor.');
Q('place','best_u','All traffic that leaves the AS should go through ISP1. Where is the route map with set local-preference 200 applied?','Sav saobraćaj koji izlazi iz AS-a treba da ide preko ISP1. Gde se kači route map sa set local-preference 200?','',[
['Inbound on the neighbor ISP1','You mark what ISP1 <b>offers</b> you. Better offers = you go out there.','Označiš ono što ti ISP1 <b>nudi</b>. Bolja ponuda = tuda izlaziš.'],
['Outbound on the neighbor ISP1','Local preference is not sent to another AS at all, so it changes nothing.','Local preference se drugom AS-u uopšte ne šalje, pa ne menja ništa.'],
['Inbound on the neighbor ISP2','Then ISP2 would become the better exit.','Onda bi ISP2 postao bolji izlaz.'],
['Outbound on the neighbor ISP2','Outbound influences how others come <b>to you</b>, and here it does not work anyway.','Izlazni smer utiče na to kako drugi dolaze <b>kod tebe</b>, a ovde ionako ne radi.']],1,'The question says "leaves", so the hand goes to outbound. For BGP the opposite is true: what comes <b>in</b> as a route controls what goes <b>out</b> as traffic.','U pitanju piše „leaves", pa ruka ode na outbound. Za BGP važi obrnuto: ruta koja <b>uđe</b> upravlja saobraćajem koji <b>izlazi</b>.');
Q('place','ospfsum','The networks of area 1 should be announced into area 0 as one route. Where is area 1 range typed?','Mreže area 1 treba oglasiti u area 0 kao jednu rutu. Gde se kuca area 1 range?','',[
['On the ABR between area 1 and area 0','Only the ABR writes type 3 LSAs, so only it can shorten them.','Samo ABR piše LSA tip 3, pa samo on može da ih skrati.'],
['On every router in area 1','Inside the area all must have the same map, nothing is shortened there.','Unutar area svi moraju da imaju istu mapu, tu se ništa ne skraćuje.'],
['On the ASBR','It shortens <b>external</b> routes, with summary-address.','On skraćuje <b>spoljne</b> rute, komandom summary-address.'],
['On the DR of area 1','The DR only spreads news on one segment.','DR samo širi vesti na jednom segmentu.']],1,'ABR and ASBR differ in one letter. B = border of an <b>area</b>, ASB = border toward <b>another world</b>.','ABR i ASBR se razlikuju u jednom slovu. B = granica <b>area</b>, ASB = granica ka <b>drugom svetu</b>.');
Q('place','qos','A policy map contains priority and shape. Where may it be applied?','Policy map sadrži priority i shape. Gde sme da se okači?','',[
['Output on the WAN interface','Queuing and shaping work only where packets wait: on the way out.','Redovi i shaping rade samo tamo gde paketi čekaju: na izlazu.'],
['Input on the WAN interface','The packets have already arrived, there is nothing to wait for. The router refuses the command.','Paketi su već stigli, nema šta da se čeka. Ruter odbije komandu.'],
['Input on the LAN interface','Input too. There you may only mark and police.','I ovo je ulaz. Tu smeš samo da označavaš i sečeš.'],
['Under line vty 0 4','A policy map does not hang there.','Policy map se tu ne kači.']],1,'Marking and policing go in both directions, so people think that everything does.','Označavanje i policing idu u oba smera, pa ljudi misle da važi za sve.');
Q('place','copp','A policy map called COPP should protect the CPU of the router. How is it applied?','Policy map po imenu COPP treba da štiti CPU rutera. Kako se primenjuje?','',[
['service-policy input COPP, under control-plane','It limits what comes <b>to</b> the CPU.','Ograničava ono što stiže <b>do</b> CPU-a.'],
['service-policy output COPP, under control-plane','The right place, but this limits what the router itself sends.','Pravo mesto, ali ovo ograničava šta ruter sam šalje.'],
['service-policy input COPP, on every interface','It would also cut the traffic of users that only passes through.','Seklo bi i saobraćaj korisnika koji samo prolazi.'],
['ip access-group COPP in, under control-plane','That is a command for an ACL, and this is a policy map.','To je komanda za ACL, a ovo je policy map.']],1,'Imagine the CPU as a person in an office. Input = what comes to his door.','Zamisli CPU kao čoveka u kancelariji. Input = šta mu dolazi na vrata.');

// ONE LINE
Q('line','trunk','Users in VLAN 30 behind this trunk have no network. What is the cause?','Korisnici u VLAN-u 30 iza ovog trunka nemaju mrežu. Šta je uzrok?','Port        Vlans allowed on trunk\nGi1/0/1     10,20,30\n\nPort        Vlans allowed and active in management domain\nGi1/0/1     10,20\n\nPort        Vlans in spanning tree forwarding state and not pruned\nGi1/0/1     10,20',[
['VLAN 30 does not exist on this switch','Allowed, but not active: nobody has made it here. Type vlan 30.','Dozvoljen, ali nije aktivan: niko ga ovde nije napravio. Ukucaj vlan 30.'],
['VLAN 30 is not allowed on the trunk','It is, it stands in the first list.','Jeste dozvoljen, stoji u prvom spisku.'],
['STP blocks VLAN 30','Then it would be in the second list, and missing only in the third.','Tada bi bio u drugom spisku, a falio samo u trećem.'],
['The native VLAN is different on the two ends','Nothing in the output says that.','To se iz ispisa nikako ne vidi.']],1,'The important thing is <b>in which list</b> it disappears for the first time. It is missing in two, but the first one tells you the cause.','Važno je <b>u kom spisku</b> prvi put nestane. Fali u dva, ali uzrok ti kaže prvi.');
Q('line','ospf_d','The neighbors are FULL, but the routes are missing. What is wrong?','Neighbor-i su FULL, ali rute fale. Šta ne valja?','R1# show ip ospf interface gi0/0\n  Internet Address 10.0.12.1/24, Area 0\n  Network Type BROADCAST, Cost: 1\n  Hello 10, Dead 40\n\nR2# show ip ospf interface gi0/0\n  Internet Address 10.0.12.2/24, Area 0\n  Network Type POINT_TO_POINT, Cost: 1\n  Hello 10, Dead 40',[
['The network types are different','One expects a DR, the other does not. The maps do not fit together.','Jedan očekuje DR, drugi ne. Mape se ne sklapaju.'],
['The areas are different','Both are in area 0. And there would be no neighbor.','Oba su u area 0. A ni neighbor-a ne bi bilo.'],
['The timers are different','10 and 40 on both sides.','10 i 40 na obe strane.'],
['The MTU is different','Then they would hang in ExStart, not in FULL.','Tada bi visili u ExStart, a ne u FULL.']],1,'Broadcast and point-to-point have the same timers, so everything looks healthy. Compare the two outputs line by line, with a finger.','Broadcast i point-to-point imaju iste tajmere, pa sve izgleda zdravo. Dva ispisa poredi red po red, prstom.');
Q('line','bgpcfg','Why is the route 10.20.0.0/16 not used?','Zašto se ruta 10.20.0.0/16 ne koristi?','R3# show ip bgp\n   Network          Next Hop     Metric LocPrf Weight Path\n* i10.20.0.0/16     192.0.2.1         0    100      0 65200 i\n\nR3# show ip route 192.0.2.1\n% Network not in table',[
['The next hop is not reachable','R3 does not know the way to 192.0.2.1. On the edge router type next-hop-self.','R3 ne zna put do 192.0.2.1. Na ivičnom ruteru ukucaj next-hop-self.'],
['The local preference is too low','There is only one path, so there is nobody to lose to.','Postoji samo jedan put, nema od koga da izgubi.'],
['The BGP session is down','Then the route would not be in the table at all.','Tada rute ne bi ni bilo u tabeli.'],
['Its own AS is in the path','Such a route would be thrown away at once, you would not see it.','Takva ruta bi odmah bila bačena, ne bi je video.']],1,'Two clues: there is no sign > in front, and the letter i says that it came over iBGP. Those two together almost always mean the next hop.','Dva traga: ispred nema znaka >, a slovo i kaže da je stigla preko iBGP-a. To dvoje zajedno skoro uvek znači next hop.');
Q('line','fhrp','The uplink of R1 fails and tracking lowers its priority from 110 to 90. Who is active after that?','R1 izgubi uplink i tracking mu spusti priority sa 110 na 90. Ko je posle toga active?','R1# show standby brief\nInterface  Grp Pri P State    Active   Standby      Virtual IP\nVl10       10  110 P Active   local    10.1.10.3    10.1.10.1\n\nR2# show standby brief\nInterface  Grp Pri P State    Active     Standby    Virtual IP\nVl10       10  100   Standby  10.1.10.2  local      10.1.10.1',[
['R1, because R2 has no preempt','In the line of R2 the letter P is missing. Without it R2 waits until R1 goes silent.','U redu od R2 fali slovo P. Bez njega R2 čeka dok R1 ne zaćuti.'],
['R2, because 100 is more than 90','The calculation is right, but without preempt nobody takes over from a living router.','Računica je tačna, ali bez preempt niko ne preuzima od živog rutera.'],
['Both, because they no longer hear each other','They hear each other over the LAN, only the uplink failed.','Čuju se preko LAN-a, pao je samo uplink.'],
['Nobody, because the group goes to Init','R1 is still alive in VLAN 10.','R1 je i dalje živ u VLAN-u 10.']],1,'One letter in the whole output. When a question gives you numbers to compare, first check whether the comparison counts at all.','Jedno slovo u celom ispisu. Kad ti pitanje da brojeve da ih porediš, prvo proveri da li se poređenje uopšte računa.');
Q('line','acl','What happens to an HTTPS packet from 10.1.1.5 to a web server?','Šta se dešava sa HTTPS paketom od 10.1.1.5 ka web serveru?','ip access-list extended USERS\n 10 permit tcp 10.1.1.0 0.0.0.255 any eq 443\n 20 deny ip host 10.1.1.5 any\n 30 permit ip any any',[
['It is permitted by line 10','10.1.1.5 is inside 10.1.1.0/24, the port is 443. The first match decides, and reading stops.','10.1.1.5 je unutar 10.1.1.0/24, port je 443. Prvi pogodak odlučuje, i čitanje staje.'],
['It is denied by line 20','That line would catch it, but it is never reached.','Taj red bi ga uhvatio, ali do njega nikad ne stigne.'],
['It is permitted by line 30','It is permitted, but earlier, by line 10.','Jeste dozvoljen, ali ranije, redom 10.'],
['It is denied by the implicit deny','That line is at the very end, and here line 30 lets everything through anyway.','Taj red je na samom kraju, a ovde red 30 ionako pusti sve.']],1,'Line 20 names exactly that computer, so it looks more important. An ACL does not know what is more important, it only knows what is <b>above</b>.','Red 20 imenuje baš taj računar, pa izgleda važnije. ACL ne zna šta je važnije, zna samo šta je <b>iznad</b>.');
Q('line','python','What does this script print?','Šta ispiše ova skripta?','vlans = [10, 20, 30]\ncount = 0\nfor v in vlans:\n    if v > 10:\n        count += 1\nprint(count)',[
['2','20 and 30 are greater than 10. print is outside the loop, so once.','20 i 30 su veći od 10. print je izvan loop-a, pa jednom.'],
['3','10 is not greater than 10. For that you would need >=.','10 nije veće od 10. Za to bi trebalo >=.'],
['50','That would be the sum. Here it only counts how many there are.','To bi bio zbir. Ovde se samo broji koliko ih ima.'],
['0, 1 and 2, each in its own line','That would happen if print were moved to the right, inside the loop.','To bi bilo da je print pomeren udesno, u loop.']],1,'Two small things: > or >=, and where print stands. The space at the beginning of the line is a part of the program.','Dve sitnice: > ili >=, i gde stoji print. Razmak na početku reda je deo programa.');

// TRUE BUT NOT THE ANSWER
Q('real','sdwan','What is the primary role of the SD-WAN Validator (vBond)?','Koja je glavna uloga SD-WAN Validatora (vBond)?','',[
['It authenticates new devices and tells them where the controllers are.','The doorman: checks the ID card and shows the way.','Portir: proveri ličnu kartu i pokaže put.'],
['It distributes routes and policies with OMP.','True, but for the <b>Controller</b>.','Tačno, ali za <b>Controller</b>.'],
['It provides the web interface and the templates.','True, but for the <b>Manager</b>.','Tačno, ali za <b>Manager</b>.'],
['It carries user traffic in IPsec tunnels.','True, but for the <b>WAN Edge</b>.','Tačno, ali za <b>WAN Edge</b>.']],1,'All four sentences describe SD-WAN correctly. Only one describes the component from the question.','Sve četiri rečenice tačno opisuju SD-WAN. Samo jedna opisuje komponentu iz pitanja.');
Q('real','ospfnet','Why does OSPF elect a DR on a broadcast network?','Zašto OSPF bira DR na broadcast mreži?','',[
['To reduce the number of adjacencies and the flooding of LSAs','Because of that. With 10 routers: 45 pairs without a DR.','Zbog toga. Sa 10 rutera: 45 parova bez DR-a.'],
['Because the DR listens to 224.0.0.6','True, but that is <b>how</b> it works, not why it exists.','Tačno, ali to je <b>kako</b> radi, a ne zašto postoji.'],
['Because the router with the highest priority wins','True, but that is <b>who</b> is chosen.','Tačno, ali to je <b>ko</b> bude izabran.'],
['So that all user traffic passes through one router','Not true. The DR is only for news about routes.','Netačno. DR je samo za vesti o rutama.']],1,'WHY, HOW and WHO are three different questions. Put "because" in front of the answer and listen whether it makes sense.','ZAŠTO, KAKO i KO su tri različita pitanja. Stavi „zato što" ispred odgovora i poslušaj ima li smisla.');
Q('real','gre','What is the main reason for combining GRE with IPsec?','Koji je glavni razlog da se GRE spoji sa IPsec-om?','',[
['GRE carries multicast and routing protocols, and IPsec protects them','Each does what the other one can not.','Svaki radi ono što onaj drugi ne ume.'],
['GRE adds only 24 bytes','True, but that is a price, not a reason.','Tačno, ali to je cena, a ne razlog.'],
['IPsec uses UDP 500 and 4500','True, but what does that have to do with GRE?','Tačno, ali kakve veze to ima sa GRE-om?'],
['GRE encrypts the data, and IPsec checks it','Not true. GRE does not encrypt anything.','Netačno. GRE ništa ne šifruje.']],1,'Numbers look convincing. But a number is never an answer to the question "for what reason".','Brojevi deluju ubedljivo. Ali broj nikad nije odgovor na pitanje „iz kog razloga".');
Q('real','nflow','A link is 90 % full. Why would you use NetFlow and not only SNMP?','Veza je puna 90 %. Zašto bi koristio NetFlow, a ne samo SNMP?','',[
['It shows which hosts and applications use the link','SNMP knows how much, NetFlow knows who.','SNMP zna koliko, NetFlow zna ko.'],
['It shows how full the link is','SNMP already told you that: 90 %.','To ti je već rekao SNMP: 90 %.'],
['It sends data to a server over UDP','True, but SNMP does that as well.','Tačno, ali to radi i SNMP.'],
['Version 9 uses templates','True, but it does not help you with the full link.','Tačno, ali ti to ne pomaže oko pune veze.']],1,'Look for the <b>difference</b> between the two, not for a true fact about one of them.','Traži <b>razliku</b> između ta dva, a ne tačnu činjenicu o jednom.');
Q('real','virt','What is the main reason why a container starts faster than a virtual machine?','Koji je glavni razlog što se container pokreće brže od virtuelne mašine?','',[
['It uses the kernel of the host, which is already running','A VM must wake up a whole operating system first.','VM prvo mora da probudi ceo operativni sistem.'],
['It is often managed by Kubernetes','True, but Kubernetes only gives orders, it does not start faster because of it.','Tačno, ali Kubernetes samo izdaje naređenja, ne kreće brže zbog toga.'],
['It is isolated more strongly than a VM','Not true, it is the other way round.','Netačno, obrnuto je.'],
['It runs on Docker','Often true, but the name of the program is not a reason.','Često tačno, ali ime programa nije razlog.']],1,'The known words Kubernetes and Docker attract you. The question asks about the cause.','Privlače te poznate reči Kubernetes i Docker. Pitanje traži uzrok.');
Q('real','eem','A router must repair itself even when it is cut off from the network. Why is EEM suitable for that?','Ruter mora sam da se popravi i kad je odsečen od mreže. Zašto je EEM dobar za to?','',[
['It runs on the router itself','It needs no server, so it works also when there is no network.','Ne treba mu server, pa radi i kad mreže nema.'],
['It can send an e-mail','True, but precisely without a network the mail does not arrive.','Tačno, ali baš bez mreže mejl ne stiže.'],
['It can start at a certain time','True, but nobody asked about time.','Tačno, ali niko nije pitao za vreme.'],
['It can start a Tcl script','True, but that is a possibility, not a reason for this case.','Tačno, ali to je mogućnost, a ne razlog za ovaj slučaj.']],1,'All three wrong ones are true abilities of EEM. The condition in the question is "cut off from the network".','Sva tri pogrešna su stvarne mogućnosti EEM-a. Uslov u pitanju je „cut off from the network".');

// CHOOSE TWO
Q('two','rstp','Which two are port states in Rapid Spanning Tree? (Choose two.)','Koja dva su stanja porta u Rapid Spanning Tree? (Izaberi dva.)','',[
['Discarding','Closed for user traffic, but it hears BPDUs.','Zatvoren za saobraćaj, ali čuje BPDU.'],
['Learning','Learns MAC addresses, does not forward yet.','Uči MAC adrese, još ne prosleđuje.'],
['Listening','That is the old 802.1D.','To je stari 802.1D.'],
['Blocking','Also the old 802.1D. In RSTP it is a part of discarding.','I to je stari 802.1D. U RSTP-u je deo discarding-a.'],
['Alternate','That is a <b>role</b>, not a state.','To je <b>uloga</b>, a ne stanje.']],2,'State = what the port does now. Role = what job it has. Alternate is a role, and its state is discarding.','Stanje = šta port sada radi. Uloga = koji posao ima. Alternate je uloga, a stanje mu je discarding.');
Q('two','best','Which two BGP attributes control the traffic that LEAVES your AS? (Choose two.)','Koja dva BGP atributa upravljaju saobraćajem koji IZLAZI iz tvog AS-a? (Izaberi dva.)','',[
['Weight','For one router: which way I go out.','Za jedan ruter: kuda ja izlazim.'],
['Local preference','For the whole AS: which way we go out.','Za ceo AS: kuda mi izlazimo.'],
['MED sent to a neighbor','It asks the neighbor where to come <b>in</b>.','Moli neighbor-a kuda da <b>uđe</b>.'],
['AS path prepending','Makes one entrance look worse, so it is about traffic that comes <b>in</b>.','Jedan ulaz izgleda gore, znači tiče se saobraćaja koji <b>ulazi</b>.'],
['The community no-export','Limits how far the news travels.','Ograničava dokle vest putuje.']],2,'The word LEAVES is the whole question. Out = I decide (weight, local preference). In = I can only ask others.','Reč LEAVES je celo pitanje. Napolje = ja odlučujem (weight, local preference). Unutra = mogu samo da zamolim druge.');
Q('two','sda','Which two technologies form the control plane and the data plane of an SD-Access fabric? (Choose two.)','Koje dve tehnologije čine control plane i data plane u SD-Access fabric-u? (Izaberi dva.)','',[
['LISP','Control plane: who is where.','Control plane: ko je gde.'],
['VXLAN','Data plane: carries the frames.','Data plane: nosi frejmove.'],
['OMP','That is the control plane of SD-<b>WAN</b>.','To je control plane u SD-<b>WAN</b>-u.'],
['BGP EVPN','That is the control plane in the data center.','To je control plane u data centru.'],
['IPsec','That is the data plane of SD-<b>WAN</b>.','To je data plane u SD-<b>WAN</b>-u.']],2,'SD-Access and SD-WAN differ in one word. Tie them: Access = LISP + VXLAN, WAN = OMP + IPsec.','SD-Access i SD-WAN se razlikuju u jednoj reči. Veži ih: Access = LISP + VXLAN, WAN = OMP + IPsec.');
Q('two','yang','A script gets no answer from RESTCONF on a new IOS XE router. Which two commands are required? (Choose two.)','Skripta ne dobija odgovor od RESTCONF-a na novom IOS XE ruteru. Koje dve komande su obavezne? (Izaberi dva.)','',[
['restconf','Turns the service on.','Uključi servis.'],
['ip http secure-server','RESTCONF goes over HTTPS, so somebody must open that door.','RESTCONF ide preko HTTPS-a, pa neko mora da otvori ta vrata.'],
['netconf-yang','For NETCONF, port 830. RESTCONF does not ask for it.','Za NETCONF, port 830. RESTCONF ga ne traži.'],
['ip http server','That is HTTP without encryption.','To je HTTP bez šifrovanja.'],
['snmp-server community API ro','SNMP has nothing to do with this.','SNMP sa ovim nema veze.']],2,'netconf-yang sounds like a foundation for everything. And the letter s is hidden in the word secure.','netconf-yang zvuči kao temelj za sve. A slovo s se krije u reči secure.');
Q('two','police','Which two are true for shaping, but not for policing? (Choose two.)','Koje dve tvrdnje važe za shaping, a ne za policing? (Izaberi dva.)','',[
['It keeps the excess packets in a buffer','It waits instead of throwing away.','Čeka umesto da baca.'],
['It can be applied only outbound','You can make a queue only before sending.','Red možeš da napraviš samo pre slanja.'],
['It can re-mark packets that are over the limit','That is a policer: exceed-action set-dscp-transmit.','To ume policer: exceed-action set-dscp-transmit.'],
['It adds no delay','That is a policer. Waiting <b>is</b> delay.','To je policer. Čekanje <b>jeste</b> kašnjenje.'],
['It limits the traffic to a rate','True for <b>both</b>, so it is not a difference.','Tačno za <b>oba</b>, pa nije razlika.']],2,'The last answer is true, but the question asks for a difference. Such an answer appears in almost every comparison.','Poslednji odgovor je tačan, ali se traži razlika. Takav odgovor se pojavi u skoro svakom poređenju.');
Q('two','cmp','Which two are true for EIGRP, but not for OSPF? (Choose two.)','Koje dve tvrdnje važe za EIGRP, a ne za OSPF? (Izaberi dva.)','',[
['It can share traffic over unequal paths','With variance. OSPF only over equal ones.','Pomoću variance. OSPF samo preko jednakih.'],
['It uses the DUAL algorithm','OSPF uses SPF (Dijkstra).','OSPF koristi SPF (Dijkstra).'],
['It finds neighbors with hello packets','True for both.','Tačno za oba.'],
['It divides the network into areas','That is OSPF.','To je OSPF.'],
['Every router has the same map of the area','That is OSPF, a link-state protocol.','To je OSPF, link-state protokol.']],2,'First throw out what is true for both (hello), then what belongs to the other one. Two remain.','Prvo izbaci ono što važi za oba (hello), pa ono što pripada drugom. Ostanu dva.');
