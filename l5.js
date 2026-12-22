// Chapters 27-29: Virtualization and automation
add({ch:27,id:'virt',n:'VMs and virtual switches',x:'2.1',v:'know',r:'828-832',c:[
['Many servers in one box','A <b>hypervisor</b> shares one physical server between several <b>virtual machines</b>. Each VM has its own operating system and thinks it is alone.'],
['Type 1 or type 2',tbl([['','Type 1','Type 2'],['Runs on','The hardware directly','A normal operating system'],['Speed','Better','Lower'],['Use','Data centers','Your laptop, a lab'],['Example','ESXi, Hyper-V, KVM','VirtualBox, VMware Workstation']])],
['VM or container',tbl([['','VM','Container'],['Has its own OS','Yes','No, shares the kernel'],['Size','Gigabytes','Megabytes'],['Starts in','Minutes','Seconds'],['Isolation','Stronger','Weaker']])],
['Virtual switch','VMs also need a switch. A <b>vSwitch</b> is software inside the host. It connects VMs to each other and, over a physical card (<b>uplink</b>, pNIC), to the real network. It does not run STP. <b>Port groups</b> put VMs in VLANs.',row(['VM','vSwitch','pNIC','Switch'])],
['Several hosts','A separate vSwitch on each host must be set by hand. A <b>distributed</b> vSwitch is managed once for all hosts.']],
w:'The switch port toward a virtualization host is usually a trunk. "New VM has no network" often means its VLAN is not allowed on that trunk.',
q:[['Which hypervisor runs directly on hardware?',['Type 1','Type 2','A container engine'],'Type 2 needs an operating system below it.'],
['What do containers share?',['The kernel of the host','The IP address of the switch','Nothing'],'That is why they are small and start fast.'],
['Two VMs on the same host and VLAN talk. Does traffic leave the host?',['No, the vSwitch forwards it','Yes, always to the physical switch','Yes, to the router'],'So a SPAN on the physical switch does not see it.']]});

add({ch:28,id:'rest',n:'REST APIs',x:'6.4, 6.5, 5.3',v:'know',r:'855-869',c:[
['A door for programs','People use the CLI, programs use an <b>API</b>. <b>Northbound</b>: from your script to the controller. <b>Southbound</b>: from the controller to the devices, for example NETCONF or SSH.'],
['REST uses HTTP',tbl([['Method','Does'],['GET','Read'],['POST','Create'],['PUT','Replace everything'],['PATCH','Change a part'],['DELETE','Delete']])],
['Response codes. Learn them',tbl([['Code','Meaning'],['200','OK'],['201','Created'],['202','Accepted, still working'],['204','OK, nothing to return'],['400','Your request is wrong'],['401','Not logged in'],['403','Logged in, but not allowed'],['404','Not found'],['429','Too many requests'],['500','Server error'],['503','Service not available']])+'<p>4xx is your mistake, 5xx is on the server.</p>'],
['Catalyst Center','First get a <b>token</b>, then send it in every request.',cli('POST /dna/system/api/v1/auth/token\n  (user name and password, Basic auth)\n  -> { "Token": "eyJhbGciOi..." }\n\nGET /dna/intent/api/v1/network-device\n  X-Auth-Token: eyJhbGciOi...')],
['SD-WAN Manager','It works with a <b>session cookie</b>, and for changes also an <b>XSRF token</b>.',cli('POST /j_security_check          -> JSESSIONID cookie\nGET  /dataservice/client/token  -> X-XSRF-TOKEN\nGET  /dataservice/device        -> list of devices')],
['Keep the API safe','Only HTTPS. Tokens that expire. Rights as small as possible. A limit on the number of requests. Never write passwords into the script. Check all input.']],
w:'Start with GET only. You cannot break anything, and a script that lists all devices and versions already saves you hours.',
q:[['A request returns 401. What do you check?',['Token or login','The URL path','Whether the server is up'],'403 would mean: logged in, but no rights.'],
['Which header carries the Catalyst Center token?',['X-Auth-Token','X-XSRF-TOKEN','JSESSIONID'],'The other two belong to SD-WAN Manager.'],
['Which method changes only a part of an object?',['PATCH','PUT','GET'],'PUT replaces the whole object.'],
['You created an object. Which code do you expect?',['201','204','404'],'201 Created.']]});

add({ch:28,id:'json',n:'JSON',x:'6.2',v:'do',r:'860-861',c:[
['Data as text','<b>JSON</b> is how APIs send data. Two building blocks.',tbl([['Sign','Name','Holds'],['{ }','Object','Pairs "key": value'],['[ ]','Array','A list of values']])],
['Read this example',cli('{\n  "hostname": "SW1",\n  "ports": 48,\n  "stacked": false,\n  "vlans": [10, 20, 30],\n  "uplink": { "name": "Gi1/0/1", "speed": 1000 }\n}')+'<p>The second VLAN is <code>data["vlans"][1]</code>. Counting starts at 0.</p>'],
['Six kinds of values','String in double quotes, number, <code>true</code> or <code>false</code>, <code>null</code>, object, array.'],
['Rules that the exam checks','<b>Double</b> quotes only. A colon between key and value. A comma <b>between</b> items, none after the last. No comments. <code>true</code> in small letters.'],
['Compare formats',tbl([['Format','How it looks'],['JSON','{ "name": "SW1" }'],['XML','&lt;name&gt;SW1&lt;/name&gt;'],['YAML','name: SW1 (spaces matter)']])]],
w:'Do not search for a missing comma by eye. <code>python3 -m json.tool file.json</code> tells you the line.',
q:[['Which one is valid JSON?',['{"vlan": 10, "name": "USERS"}',"{'vlan': 10, 'name': 'USERS'}",'{"vlan": 10, "name": "USERS",}'],'Double quotes, and no comma after the last item.'],
['data = {"vlans": [10, 20, 30]}. What is data["vlans"][0]?',['10','20','[10, 20, 30]'],'The first item has index 0.'],
['Which value is a boolean in JSON?',['true','"true"','True'],'With quotes it is a string. True with a capital T is Python.']]});

add({ch:28,id:'yang',n:'YANG, NETCONF, RESTCONF',x:'4.6, 6.3, 6.5',v:'do',r:'870-877',c:[
['CLI text is hard for programs','The output looks different on each version. <b>YANG</b> is a data model: it describes which settings exist, their names, types and allowed values. It holds the shape, not the values.'],
['Words in YANG',tbl([['Word','Meaning'],['module','The whole model'],['container','A group'],['list','Repeated items with a key, such as interfaces'],['leaf','One value']])+'<p>Benefits: clear structure, checking before sending, same model for many vendors (OpenConfig).</p>'],
['Two ways to send it',tbl([['','NETCONF','RESTCONF'],['Transport','SSH, port 830','HTTPS'],['Format','XML','JSON or XML'],['Commands','get-config, edit-config','GET, POST, PUT, PATCH, DELETE'],['Candidate, lock, rollback','Yes','No']])],
['NETCONF datastores','<b>running</b>: works now. <b>startup</b>: after a restart. <b>candidate</b>: a draft. You prepare the draft, then <b>commit</b> all of it or nothing.'],
['Turn them on',cli('R1(config)# netconf-yang\nR1(config)# ip http secure-server\nR1(config)# ip http authentication local\nR1(config)# restconf\n\nR1# show platform software yang-management process')],
['Read a RESTCONF request',cli('GET https://10.0.0.1/restconf/data/\n    ietf-interfaces:interfaces/interface=GigabitEthernet1\nAccept: application/yang-data+json')+'<p>Module, then container, then list item with its key. The user needs privilege level 15.</p>']],
w:'RESTCONF for one simple question to one device, NETCONF for bigger changes, because it can check and undo.',
q:[['Which port does NETCONF use by default?',['830','443','22'],'Over SSH.'],
['What does YANG describe?',['The structure of the data','The transport of the data','The encryption of the data'],'NETCONF and RESTCONF carry it.'],
['Which one supports JSON?',['RESTCONF','NETCONF','Neither'],'NETCONF uses XML only.'],
['Which datastore holds a draft before commit?',['candidate','running','startup'],'Commit moves it to running.']],
k:['Enable NETCONF and RESTCONF','R1','Turn on NETCONF|^netconf-yang','Turn on the HTTPS server|^ip http secure-server','Use local users for HTTP|^ip http authentication local','Turn on RESTCONF|^restconf','Check the processes|show platform software yang-management process']});

add({ch:28,id:'python',n:'Reading Python',x:'6.1',v:'know',r:'882-889',c:[
['You must read it, not write it','The exam shows a short script and asks what it does. Start with variables and types.',cli('name = "SW1"          # string\nports = 48            # integer\nvlans = [10, 20, 30]  # list\ndev = {"ip": "10.0.0.1", "os": "ios-xe"}  # dictionary')],
['Pick values',cli('vlans[0]    # 10\nvlans[-1]   # 30, the last one\ndev["ip"]   # 10.0.0.1\nlen(vlans)  # 3')],
['Loops and conditions','The <b>indent</b> (spaces at the start) shows what belongs together. <code>=</code> stores, <code>==</code> compares.',cli('for v in vlans:\n    if v == 20:\n        print("found")\n    else:\n        print(v)')+'<p>It prints 10, found, 30.</p>'],
['Functions','<code>return</code> gives back a result.',cli('def gateway(net):\n    return net + ".1"\n\nprint(gateway("10.1.10"))   # 10.1.10.1')],
['A real script','Log in, take the token, list the devices.',cli('import requests\n\nurl = "https://dnac.lab.local"\nr = requests.post(url + "/dna/system/api/v1/auth/token",\n                  auth=("user", "pass"))\ntoken = r.json()["Token"]\n\nd = requests.get(url + "/dna/intent/api/v1/network-device",\n                 headers={"X-Auth-Token": token})\nfor x in d.json()["response"]:\n    print(x["hostname"])')],
['Catch errors',cli('try:\n    r = requests.get(url)\nexcept requests.exceptions.ConnectionError:\n    print("no connection")')]],
w:'Your first useful script: read a list of IPs, log in with the <b>Netmiko</b> library and save each configuration to a file. That is a backup system in about 15 lines.',
q:[['x = [5, 6, 7]. What does print(x[1]) show?',['6','5','7'],'Counting starts at 0.'],
['What does r.json() do?',['Turns the JSON answer into Python data','Sends JSON to the server','Saves the answer in a file'],'After that you can use r.json()["Token"].'],
['for i in range(3): print(i). What is printed?',['0, 1, 2','1, 2, 3','0, 1, 2, 3'],'range(3) starts at 0 and stops before 3.'],
['What shows that a line belongs to a loop?',['The indent','Curly brackets','A semicolon'],'Python uses spaces at the start of the line.']]});

add({ch:29,id:'eem',n:'EEM applets',x:'6.6',v:'do',r:'894-901',c:[
['The router reacts by itself','<b>EEM</b> runs on the device: when <b>this</b> happens, do <b>that</b>. No server needed.'],
['Event and actions',tbl([['Event','Starts when'],['syslog','A message appears in the log'],['cli','Someone types a command'],['timer','At a time or at intervals'],['none','You start it by hand']])],
['Example: open a port again','<code>enable</code> comes first, because the applet starts without rights. <code>$_cli_result</code> holds the output of the last command.',cli('R1(config)# event manager applet LO-UP\nR1(config-applet)# event syslog pattern "Loopback0, changed state to administratively down"\nR1(config-applet)# action 1.0 cli command "enable"\nR1(config-applet)# action 2.0 cli command "configure terminal"\nR1(config-applet)# action 3.0 cli command "interface loopback0"\nR1(config-applet)# action 4.0 cli command "no shutdown"\nR1(config-applet)# action 5.0 syslog msg "Loopback0 is back"')],
['The order of actions','Labels are sorted as <b>text</b>, not as numbers. So 10 comes before 2. Use 1.0, 2.0 or 010, 020.'],
['cli event: sync',tbl([['Setting','Meaning'],['sync yes','The applet runs first. The command runs only if _exit_status is 1'],['sync no skip no','The command runs, the applet runs beside it'],['sync no skip yes','The command does not run']])],
['Test by hand',cli('R1(config-applet)# event none\nR1# event manager run TEST\nR1# show event manager policy registered')]],
w:'Great for faults at 3 in the morning: when the CPU goes high or a neighbor drops, let EEM save the output of a few show commands to flash. In the morning you have the evidence.',
q:[['Why is the first action often "enable"?',['The applet starts without privileged rights','It turns on EEM','It saves the configuration'],'Without it, configure terminal fails.'],
['Actions are labeled 1, 2 and 10. In which order do they run?',['1, 10, 2','1, 2, 10','10, 2, 1'],'They are sorted as text.'],
['Which event lets you start the applet by hand?',['event none','event timer','event manual'],'Then use event manager run NAME.']],
k:['Applet that writes a log message, started by hand','R1','Create applet TEST|event manager applet TEST','Start it only by hand|event none','Action 1.0: log the message HELLO|action 1.0 syslog msg "HELLO"~action 1.0 syslog msg HELLO','Run TEST|event manager run TEST','Show registered applets|show event manager policy registered']});

add({ch:29,id:'tools',n:'Agent or agentless',x:'6.7',v:'know',r:'902-925 (only the ideas)',c:[
['100 switches, one change','Orchestration tools send the same settings to many devices. The exam question: does the tool need its own program on the device?'],
['Two ways',tbl([['','Agent','Agentless'],['On the device','A program is installed','Nothing, uses SSH or an API'],['Model','Usually pull: the device asks','Usually push: the server sends'],['Good','Corrects changes by itself','Easy start, fits network devices'],['Bad','Installation, updates, uses CPU','The server must reach all devices']])],
['Who is who',tbl([['Tool','Type','Language'],['Puppet','Agent','Puppet DSL, manifests'],['Chef','Agent','Ruby, recipes'],['SaltStack','Agent (minion), SSH also possible','YAML, Python'],['Ansible','Agentless','YAML, playbooks']])],
['Ansible is the one to know','A <b>playbook</b> in YAML says what you want. An <b>inventory</b> says where.',cli('- hosts: switches\n  gather_facts: no\n  tasks:\n    - name: Create VLAN 10\n      cisco.ios.ios_vlans:\n        config:\n          - vlan_id: 10\n            name: USERS')],
['Idempotent','Run it twice, and the second run changes nothing, because VLAN 10 is already there. You describe the <b>result</b>, not the steps.']],
w:'Start with Ansible for something harmless, such as collecting <code>show version</code> from all switches. Keep playbooks in Git, so you always know who changed what.',
q:[['Which tool is agentless?',['Ansible','Puppet','Chef'],'It uses SSH or an API.'],
['Why do network teams often prefer agentless tools?',['You often cannot install an agent on a switch','They are always faster','They need no network connection'],'SSH is already there.'],
['What does idempotent mean?',['Running it again changes nothing more','It runs only once','It runs on all devices at once'],'The tool compares the wanted state with the real one.'],
['What language are Ansible playbooks written in?',['YAML','Ruby','XML'],'Chef uses Ruby.']]});
