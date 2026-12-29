{
const CH={0:'Before everything',1:'Packet forwarding',2:'Spanning Tree',3:'STP protection',4:'MST',5:'Trunks and EtherChannel',6:'IP routing',7:'EIGRP',8:'OSPF',9:'Advanced OSPF',10:'OSPFv3',11:'BGP',12:'Advanced BGP',13:'Multicast',14:'QoS',15:'IP services',16:'Overlay tunnels',22:'Network architecture',23:'SD-Access and SD-WAN',24:'Network assurance',25:'Security design',26:'Device security',27:'Virtualization',28:'Programmability',29:'Automation tools'};
const CHS={0:'Pre svega',1:'Kako ide paket',2:'Spanning Tree',3:'STP zaštita',4:'MST',5:'Trunk i EtherChannel',6:'IP rutiranje',7:'EIGRP',8:'OSPF',9:'Napredni OSPF',10:'OSPFv3',11:'BGP',12:'Napredni BGP',13:'Multicast',14:'QoS',15:'IP servisi',16:'Overlay tuneli',22:'Arhitektura mreže',23:'SD-Access i SD-WAN',24:'Nadzor mreže',25:'Bezbednosni dizajn',26:'Zaštita uređaja',27:'Virtualizacija',28:'Programiranje mreže',29:'Alati za automatizaciju'};
const VERB={do:['be able to configure or fix it','moraš umeti da podesiš ili popraviš'],know:['be able to explain it','moraš umeti da objasniš'],base:['you need it for everything else','treba ti za sve ostalo']};
// interface texts: key -> [English, Serbian]
const UI={title:['ENCOR in short rounds','ENCOR po malo'],lead:['Exam 350-401, version 1.2. Learn, answer, type the commands. You can stop at any card and continue later.','Ispit 350-401, verzija 1.2. Učiš, odgovaraš, kucaš komande. Možeš da staneš na bilo kojoj kartici i nastaviš kasnije.'],
labs:['Type commands','Kucaj komande'],test:['Test, 20 questions','Test, 20 pitanja'],h_out:['What is not on the exam','Čega nema na ispitu'],p_out:['Version 1.2 does not ask for these topics by name. VTP, GLBP, zone-based firewall and NFV are still in the lessons, in short, because you will meet them at work. 802.1X, MAB and WebAuth have one card. Only wireless (chapters 17 to 21 of the book) is left out completely.','Verzija 1.2 ove teme ne navodi. VTP, GLBP, zone-based firewall i NFV ipak imaš u lekcijama, ukratko, jer ćeš ih sresti na poslu. 802.1X, MAB i WebAuth imaju jednu karticu. Potpuno je izostavljen samo wireless (poglavlja 17 do 21 u knjizi).'],
h_add:['What to add before the exam','Šta dodaj pred ispit'],p_add:['Build the commands in a real lab too (Cisco Modeling Labs, EVE-NG or GNS3), and do full practice exams in the last weeks. The terminal here checks your typing, it is not a real router.','Komande isprobaj i u pravom labu (Cisco Modeling Labs, EVE-NG ili GNS3), a poslednjih nedelja radi cele probne testove. Terminal ovde proverava kucanje, nije pravi ruter.'],
h_over:['Start over','Kreni ispočetka'],p_over:['To repeat one lesson, open its port again. To clear a chapter, open it and use Reset chapter.','Da ponoviš jednu lekciju, otvori njen port ponovo. Da vratiš poglavlje na nulu, otvori ga i klikni Resetuj poglavlje.'],
all:['Reset everything','Resetuj sve'],lback:['Back','Nazad'],dutyb:['On duty: find the fault','Dežurstvo: nađi kvar'],examb:['Practice exam','Probni ispit'],trickb:['Trick questions','Trik pitanja'],h_labs:['Type commands','Kucaj komande'],p_labs:['Pick an exercise. Short forms and the Tab key work, as on a real device.','Izaberi vežbu. Rade i skraćenice i taster Tab, kao na pravom uređaju.'],quit:['\u2190 All lessons','\u2190 Sve lekcije'],back:['Back','Nazad'],dictb:['Command dictionary','Rečnik komandi'],dcback:['Back','Nazad'],h_dict:['Command dictionary','Rečnik komandi'],p_dict:['Every command from the lessons, with what it is for.','Sve komande iz lekcija, sa objašnjenjem čemu služe.'],l_dict:['Search by command or by meaning','Traži po komandi ili po značenju']};
const LK='encor-lang';let lang='en';try{lang=localStorage.getItem(LK)=='sr'?'sr':'en'}catch(e){}
let moreOpen=true;try{moreOpen=localStorage.getItem('encor-more')!='0'}catch(e){}
const tr=(e,x)=>lang=='sr'?x:e;
// a lesson in the chosen language; command blocks and drawings are shared
const V=l=>{const x=lang=='sr'&&SR[l.id];if(!x)return l;return{...l,...x,q:x.q.map((q,i)=>[q[0],q[1],q[2],l.q[i][3]]),k:l.k&&[x.k[0],...l.k.slice(1)],c:x.c.map((c,j)=>{const e=l.c[j],pre=((e[1]+(e[2]||'')).match(/<pre>[\s\S]*?<\/pre>/g)||[]).join(''),f=h=>h.replace(/@/g,()=>pre);return[c[0],f(c[1]),c[2]!=null?f(c[2]):c[1].includes('@')?'':e[2]]})}};
const $=i=>document.getElementById(i),KEY='encor-v1',RK='encor-round',GAP=[1,2,4,9,20];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const day=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},write=(k,v)=>{try{v?localStorage.setItem(k,JSON.stringify(v)):localStorage.removeItem(k)}catch(e){}};
let S={done:{},q:{}},R=null,saved=null,side=null,remote=null,busy=false,again=false;
{const o=read(KEY);if(o&&o.done&&o.q)S=o}S.rs??={};S.ex??=[];S.st??={};S.gm??={};S.tk??={};
const byId=id=>L.findIndex(l=>l.id==id);
const okRound=r=>r&&Array.isArray(r.s)&&r.p<r.s.length&&(r.id==null||byId(r.id)>=0)&&r.s.every(s=>s.t!='q'||QS[s.k]);
const QS={};for(const l of L)l.q.forEach((q,i)=>QS[l.id+i]={k:l.id+i,q,l});
{const r=read(RK);if(okRound(r)){ // rounds saved by an older version began with review questions from other lessons
 if(r.id){const old=s=>s.t=='q'&&QS[s.k].l.id!=r.id;r.p-=r.s.slice(0,r.p).filter(old).length;r.s=r.s.filter(s=>!old(s))}
 if(r.id)saved=r.p?r:null;else{if(r.p&&!read(RK+'2'))write(RK+'2',r);write(RK,null)}}const x=read(RK+'2');if(okRound(x)&&x.p&&!x.id)side=x}
// a lesson in progress and a review or test in progress are kept apart, so one never replaces the other
function hold(v){if(R.id){saved=v;write(RK,v)}else{side=v;write(RK+'2',v)}}
// done values: a day number in old saves, a timestamp in new ones. rs[lesson] = when it was reset, so a reset also wins on other devices
const at=v=>v<1e6?v*864e5:v;
const clean=()=>{for(const id in S.rs){if(at(S.done[id]??0)<=S.rs[id])delete S.done[id];if(S.st[id]<=S.rs[id])delete S.st[id];for(const k of [0,1,2,3,4,5,6,7,'k'])if(S.q[id+k]?.t<=S.rs[id])delete S.q[id+k]}};
const merge=o=>{if(!o)return;if(o.rv&&(!S.rv||o.rv.d>S.rv.d||o.rv.d==S.rv.d&&o.rv.n>S.rv.n))S.rv={...o.rv};for(const k in o.gm||{})S.gm[k]=Math.max(S.gm[k]||0,o.gm[k]);for(const k in o.tk||{})if(!S.tk[k]||o.tk[k].t>S.tk[k].t)S.tk[k]={...o.tk[k]};for(const k in o.rs||{})S.rs[k]=Math.max(S.rs[k]||0,o.rs[k]);for(const k in o.st||{})S.st[k]=Math.max(S.st[k]||0,o.st[k]);for(const k in o.done||{})if(S.done[k]==null||at(o.done[k])>at(S.done[k]))S.done[k]=o.done[k];for(const k in o.q||{})if(!S.q[k]||o.q[k].t>S.q[k].t)S.q[k]={...o.q[k]};clean();for(const x of o.ex||[])if(!S.ex.some(y=>y.t==x.t))S.ex.push({...x});S.ex.sort((a,b)=>b.t-a.t).splice(30)};
let syn=0;const synced=()=>$('sync').textContent=syn?tr('Progress is saved to your account, so it follows you between phone and laptop.','Napredak je sačuvan na tvom nalogu, pa te prati i na telefonu i na laptopu.'):tr('Progress is saved only in this browser for now.','Napredak je za sada sačuvan samo u ovom pregledaču.');
async function sync(){
  if(!remote)return;if(busy){again=true;return}busy=true;
  try{const s=await remote.get();if(!s.metadata?.fromCache){merge(s.exists?s.data():null);await remote.set(JSON.parse(JSON.stringify(S)));syn=1;synced()}write(KEY,S);if(!R&&!$('home').hidden)home()}
  catch(e){syn=0;synced()}
  busy=false;if(again){again=false;sync()}
}
const save=()=>{write(KEY,S);sync()};
const due=()=>Object.values(QS).filter(x=>S.q[x.k]&&S.q[x.k].due<=day()).sort((a,b)=>S.q[a.k].due-S.q[b.k].due);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const quiz=k=>({t:'q',k,o:mix([0,1,2]),a:null}),lab=id=>({t:'k',id,i:0,log:[],hint:0,miss:0,ok:false});
const grade=(k,good)=>{const p=S.q[k]?.box??-1,b=good?Math.min(p+1,4):0;S.q[k]={box:b,due:day()+GAP[b],t:Date.now()};save()};
function paint(){document.documentElement.lang=lang=='sr'?'sr-Latn':'en';for(const k in UI)$(k)&&($(k).textContent=UI[k][lang=='sr'?1:0]);document.querySelectorAll('.lang').forEach(b=>{b.innerHTML=`<span class="${lang=='en'?'on':''}">EN</span><span class="${lang=='sr'?'on':''}">SR</span>`;b.setAttribute('aria-label',tr('Language: English. Switch to Serbian','Jezik: srpski. Prebaci na engleski'))})}
function flip(){lang=lang=='sr'?'en':'sr';try{localStorage.setItem(LK,lang)}catch(e){}paint();if(R)draw();else if(!$('list').hidden)labs();else if(!$('dict').hidden)dict();else if(!$('exam').hidden)examPaint();else if(!$('duty').hidden)dutyPaint();else if(!$('trick').hidden)trickPaint();else home()}
const show=id=>['home','list','play','exam','duty','dict','trick'].forEach(x=>$(x).hidden=x!=id);

L.sort((a,b)=>a.ch-b.ch||(a.lvl||1)-(b.lvl||1));
/* ---------- home ---------- */
// lamp: grey = not opened, orange = started, green = finished
const KIND={.9:['First','Pre toga'],1:['Basic','Osnovno'],1.6:['For work','Za posao'],1.2:['More','Dopuna'],1.5:['Deeper','Dublje'],1.7:['Commands','Komande'],2:['Fault','Kvar']};
const port=(l,i)=>{const d=S.done[l.id]!=null,b=!d&&S.st[l.id];
 return `<button data-id="${l.id}" aria-label="${i+1}. ${V(l).n}${d?', '+tr('done','završeno'):b?', '+tr('started','započeto'):''}"><small>${tr(...KIND[l.lvl||1])}</small><svg viewBox="0 0 80 62" aria-hidden="true"><rect x="2" y="2" width="76" height="58" rx="5" fill="#8c9b99"/><path d="M12 54V22H26V13H54V22H68V54Z" fill="#132c2e"/>${d?'<path d="M22 62V30H58V62Z" fill="#ff7a1a"/><path d="M33 30V22H47V30Z" fill="#ffb27a"/>':[24,31,38,45,52].map(x=>`<path d="M${x} 46V54" stroke="#d9b24a" stroke-width="3"/>`).join('')}<circle cx="11" cy="10" r="${d||b?5.5:4.5}" fill="${d?'#3dff86':b?'#ff7a1a':'#40504f'}"/><text x="40" y="${d?52:41}" text-anchor="middle" style="font:700 ${d?19:20}px Barlow,sans-serif;fill:${d?'#1d0d00':'#e9f3f1'}">${i+1}</text></svg>${V(l).n}</button>`};
const nm=n=>({Test:'Test',Review:tr('Review','Ponavljanje'),Commands:tr('Commands','Komande')})[n]||n;
const touched=l=>S.done[l.id]!=null||S.st[l.id]||[0,1,2,3,4,5,6,7,'k'].some(k=>S.q[l.id+k]);
function reset(a){const t=Date.now();for(const l of a)S.rs[l.id]=t;clean();if(saved?.id&&a.some(l=>l.id==saved.id)){saved=null;write(RK,null)}save();home()}
// chapters are folded and one is open at a time (the test scripts store 'all')
const OK='encor-open';let openCh=null;try{const v=localStorage.getItem(OK);openCh=v=='all'?v:v?+v:null}catch(e){}
const setOpen=c=>{if(openCh=='all')return;openCh=c;try{localStorage.setItem(OK,c)}catch(e){}};
let armed=null,tm;
// first tap asks, second tap within 5 seconds resets
function ask(b,a){if(armed==b)return armed=null,clearTimeout(tm),reset(a);if(armed)armed.textContent=armed.dataset.t;armed=b;b.dataset.t=b.textContent;b.textContent=tr('Tap again to reset','Klikni opet za reset');clearTimeout(tm);tm=setTimeout(()=>{if(armed){armed.textContent=armed.dataset.t;armed=null}},5000)}
// the plan: every lesson once by 25 January (20 were done when it was made, on 29 December 2026), until 22 February the second pass, then practice exams, last week review only
const dn=(y,m,d)=>Math.floor(Date.UTC(y,m-1,d)/864e5),XD=dn(2027,3,8),P0=dn(2026,12,29),P1=dn(2027,1,25),P2=dn(2027,2,22),RD0=dn(2027,3,1),B0=20;
const doneDay=v=>{if(v<1e6)return v;const d=new Date(v);return dn(d.getFullYear(),d.getMonth()+1,d.getDate())};
// how many lessons should be finished at the end of day t
const should=t=>t<P0?B0:t>=P1?L.length:Math.round(B0+(L.length-B0)*(t-P0+1)/(P1-P0+1));
const les=n=>{const a=n%10,b=n%100;return tr(n==1?'lesson':'lessons',a==1&&b!=11?'lekcija':a>1&&a<5&&(b<11||b>14)?'lekcije':'lekcija')},lesA=n=>tr(n==1?'lesson':'lessons',n%10==1&&n%100!=11?'lekciju':les(n));
const today=o=>Object.values(o).some(x=>doneDay(x.t)==day());
let planOpen=false;
function plan(n){const t=day(),left=XD-t,el=$('plan');el.hidden=left<0;if(left<0)return;
 const td=L.filter(l=>S.done[l.id]!=null&&doneDay(S.done[l.id])==t).length,rest=L.length-n,rv=S.rv?.d==t?S.rv.n:0,rg=Math.min(24,rv+due().length),rows=[];
 let m='',c='',ph=t>=RD0?3:t>P2?2:!rest||t>P1?1:0;
 const row=(id,ok,text,sub)=>rows.push(`<button data-go="${id}" class="${ok?'ok':''}"><i aria-hidden="true">${ok?'✓':''}</i><span>${text}</span><b>${sub}</b></button>`),of=(x,y)=>tr(`${x} of ${y}`,`${x} od ${y}`);
 if(!left)m=tr('Today is the exam. Read slowly, one question at a time. Good luck!','Danas je ispit. Čitaj polako, pitanje po pitanje. Srećno!');
 else if(left==1)m=tr('Tomorrow is the exam. Rest today and go to bed early.','Sutra je ispit. Danas se odmori i lezi ranije.');
 else{
  row('rev',rv>=rg,tr('Review questions','Ponovi pitanja'),rg?of(rv,rg):tr('nothing due','nema za danas'));
  if(rest&&t<RD0){const base=n-td,e0=should(t-1),e1=should(t),late=t>P1;
   // behind: at most 2 more a day, so that it stays bearable
   const g=Math.max(1,Math.min(rest+td,late?Math.max(5,Math.ceil((rest+td)/Math.max(1,P2-t))):Math.max(5,Math.min(7,e1-base))));
   row('start',td>=g,tr('New lessons','Nove lekcije'),of(td,g));
   if(late){c='bad';m=tr(`The first pass should have ended on 25 January. ${rest} ${les(rest)} left.`,`Prvi prolaz je trebalo da se završi 25. januara. Ostalo: ${rest} ${les(rest)}.`)}
   else if(n>e1){c='good';m=tr(`You are ${n-e1} ${les(n-e1)} ahead of the plan. Well done!`,`Ispred plana si za ${n-e1} ${lesA(n-e1)}. Bravo!`)}
   else if(n>=e0){c='good';m=td>=g||n==e1?tr('Done for today. You are on the plan, well done!','Za danas je gotovo. U planu si, bravo!'):tr('You are on the plan.','U planu si.')}
   else{c='bad';const x=e0-n,k=Math.ceil(x/2);m=tr(`You are ${x} ${les(x)} behind the plan. With 7 a day you catch up in ${k} ${k==1?'day':'days'}.`,`Kasniš za planom ${x} ${lesA(x)}. Sa 7 dnevno stižeš za ${k} ${k%10==1&&k%100!=11?'dan':'dana'}.`)}
  }else if(t<RD0){const w=(t-P1+300)%3; // a different task every day
   if(ph==2?t%2:!w)row('examb',S.ex.some(x=>doneDay(x.t)==t),tr('Practice exam','Probni ispit'),'');
   else if(w==1)row('trickb',today(S.tk),tr('Trick questions','Trik pitanja'),'');
   else row('labs',Object.keys(S.q).some(k=>!QS[k]&&doneDay(S.q[k].t)==t),tr('Type commands','Kucaj komande'),'');
   m=tr('All lessons are done. After the task, open the lessons in which you missed something.','Sve lekcije su gotove. Posle zadatka otvori lekcije u kojima si nešto promašio.')}
  else{row('dutyb',false,tr('On duty: find the fault','Dežurstvo: nađi kvar'),'');m=tr('Last week: only this, nothing new.','Poslednja nedelja: samo ovo, ništa novo.')}
 }
 const PH=[[tr('until 25 January','do 25. januara'),tr('First pass: all lessons, 5 a day','Prvi prolaz: sve lekcije, 5 dnevno')],[tr('until 22 February','do 22. februara'),tr('Second pass: what you miss, commands, trick questions','Drugi prolaz: ono što promašuješ, komande, trik pitanja')],[tr('until 28 February','do 28. februara'),tr('A practice exam every other day','Probni ispit svaki drugi dan')],[tr('until 7 March','do 7. marta'),tr('Only review, nothing new','Samo ponavljanje, ništa novo')]];
 el.innerHTML=`<p><b>${tr(left==1?'1 day':left+' days',left%10==1&&left%100!=11?left+' dan':left+' dana')}</b> ${tr('to the exam on 8 March','do ispita 8. marta')}</p>${rows.length?`<div class="tdo" role="group" aria-label="${tr('Today','Danas')}">${rows.join('')}</div>`:''}<p class="pst ${c}">${m}</p>${left>1?`<details${planOpen?' open':''}><summary>${tr('Whole plan','Ceo plan')}</summary><ol>${PH.map((p,i)=>`<li${i==ph?' class="now" aria-current="step"':''}><b>${p[0]}</b><span>${p[1]}</span></li>`).join('')}</ol></details>`:''}`}
$('plan').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!$(b.dataset.go).disabled)$(b.dataset.go).click()});
$('plan').addEventListener('toggle',e=>{planOpen=e.target.open},true);
function home(){armed=null;synced();
 show('home');const n=L.filter(l=>S.done[l.id]!=null).length,nx=L.find(l=>S.done[l.id]==null),d=due().length;
 if(openCh==null)openCh=(saved?.id?L[byId(saved.id)]:nx)?.ch??-1;
 $('rack').innerHTML=Object.keys(CH).map(Number).map((c,x)=>{const a=L.filter(l=>l.ch==c),k=a.filter(l=>S.done[l.id]!=null).length,on=openCh==c||openCh=='all',lamp=k==a.length?'#1fae5b':a.some(touched)?'#ff7a1a':'#7d8c8a';
  return `<h2 class="unit${on?' on':''}" id="ch${c}" style="order:${x*2}"><button data-ch="${c}" aria-expanded="${on}"><i style="background:${lamp}"></i><span>${c}. ${tr(CH,CHS)[c]}</span><span class="n">${k}/${a.length}</span><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 4.5l5 5l5-5" stroke="currentColor" stroke-width="2.4" fill="none"/></svg></button></h2>${on?`<section class="ub" id="cb${c}" aria-label="${tr(CH,CHS)[c]}" style="--a:${x*2+1};--b:${(x|1)*2+1}"><p>${c}. ${tr(CH,CHS)[c]}</p><div class="ports">${a.map(port).join('')}</div>${a.some(touched)?`<button class="rst" data-reset="${c}">${tr('Reset chapter','Resetuj poglavlje')}</button>`:''}</section>`:''}`}).join('');
 plan(n);$('fill').style.width=100*n/L.length+'%';$('count').textContent=tr(`${n} of ${L.length} lessons done`,`${n} od ${L.length} lekcija završeno`);
 $('start').textContent=saved?`${tr('Continue','Nastavi')}: ${V(L[byId(saved.id)]).n}`:nx?`${tr('Start','Kreni')}: ${V(nx).n}`:tr('All lessons done. Take a test','Sve lekcije su gotove. Uradi test');
 $('rev').textContent=`${tr('Review','Ponovi')} (${d})`;$('rev').disabled=!d;$('rev').style.opacity=d?1:.55;
}
// a lesson always opens on its own first card; questions due for review wait under the Review button
function begin(id){const l=L[byId(id)];R={id,p:0,s:[...(IDEA[id]?[{t:'i'}]:[]),...l.c.map((_,j)=>({t:'c',j})),...(l.w?[{t:'w'}]:[]),...l.q.map((_,j)=>quiz(l.id+j)),...(l.k?[lab(l.id)]:[]),{t:'end'}]};draw()}
const set=(name,s)=>{R={id:null,name,p:0,s:[...s,{t:'end'}]};draw()};
const test=()=>{const d=Object.values(QS).filter(x=>S.done[x.l.id]!=null);set('Test',mix(d.length>=20?d:Object.values(QS)).slice(0,20).map(x=>quiz(x.k)))};
function labs(){show('list');$('lablist').innerHTML=L.filter(l=>l.k).map(l=>`<li><button data-id="${l.id}">${esc(V(l).k[0])}<span>${S.q[l.id+'k']?.box>=0?(S.q[l.id+'k'].box?tr('done','urađeno'):tr('try again','probaj opet')):V(l).n}</span></button></li>`).join('');scrollTo(0,0)}

// command dictionary: search works without accents, so "neighbor" and "zastita" find what they should
const flat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'dj').replace(/<[^>]*>|&#?\w+;/g,'');
function dictList(){const w=flat($('dcq').value).split(/\s+/).filter(Boolean),i=lang=='sr'?3:2,a=DICT.filter(r=>{const h=flat(r[1]+' '+r[i]);return w.every(x=>h.includes(x))}),ch=[...new Set(a.map(r=>r[0]))].sort((x,y)=>x-y);
 $('dcn').textContent=a.length?tr(`Commands: ${a.length}`,`Komandi: ${a.length}`):tr('Nothing found. Try one shorter word.','Nema ničega. Probaj jednu kraću reč.');
 $('dcl').innerHTML=ch.map(c=>`<h3>${c}. ${tr(CH,CHS)[c]}</h3><div class="cl">${a.filter(r=>r[0]==c).map(r=>`<div>${cmHtml(DICT.indexOf(r),lang=='sr')}<p>${r[i]}</p>${lang=='sr'?wwHtml(r[1]):''}<button data-id="${r[4]}">${tr('Open the lesson','Otvori lekciju')}</button></div>`).join('')}</div>`).join('')}
function dict(){show('dict');dictList()}

/* ---------- terminal ---------- */
const MODES=[[/^configure terminal/,'config'],[/^interface range/,'config-if-range'],[/^interface \S+\.\d/,'config-subif'],[/^interface/,'config-if'],[/^router/,'config-router'],[/^vlan \d/,'config-vlan'],[/^line/,'config-line'],[/^ip access-list ext/,'config-ext-nacl'],[/^ip access-list sta/,'config-std-nacl'],[/^route-map/,'config-route-map'],[/^class-map/,'config-cmap'],[/^policy-map/,'config-pmap'],[/^class /,'config-pmap-c'],[/^ip sla \d/,'config-ip-sla'],[/^icmp-echo/,'config-ip-sla-echo'],[/^flow record/,'config-flow-record'],[/^flow monitor/,'config-flow-monitor'],[/^flow exporter/,'config-flow-exporter'],[/^crypto isakmp policy/,'config-isakmp'],[/^vrf definition/,'config-vrf'],[/^spanning-tree mst conf/,'config-mst'],[/^crypto ipsec transform/,'cfg-crypto-trans'],[/^crypto ipsec profile/,'ipsec-profile'],[/^tacacs server/,'config-server-tacacs'],[/^event manager applet/,'config-applet'],[/^control-plane/,'config-cp'],[/^ip dhcp pool/,'dhcp-config'],[/^archive$/,'config-archive'],[/^track \d/,'config-track'],[/^monitor session \d+ type erspan-source/,'config-mon-erspan-src'],[/^destination$/,'config-mon-erspan-src-dst']];
function steps(l){const o=[],h=l.k[1],x=lang=='sr'&&SR[l.id]?.k;let m='';const push=(t,c)=>o.push({t,c,p:h+(m?`(${m})`:'')+'#'});
 for(const [j,s] of l.k.slice(2).entries()){const i=s.indexOf('|'),t=x?x[j+1]:s.slice(0,i),g=s[i+1]=='^',c=s.slice(i+1).split('~').map(x=>x.replace(/^\^/,''));
  const ex=/^(show|ping|traceroute|debug|undebug|clear|copy|write(?!-)|reload|test|install|event manager run)\b/.test(c[0]);
  if(!ex&&!m){push(tr('Enter configuration mode','Uđi u režim za podešavanje'),['configure terminal']);m='config'}
  if(ex&&m){push(tr('Leave configuration mode','Izađi iz režima za podešavanje'),['end']);m=''}
  push(t,c);if(!ex){const e=/^address-family/.test(c[0])?(m=='config-vrf'?'config-vrf-af':'config-router-af'):MODES.find(x=>x[0].test(c[0]))?.[1];m=e||(g?'config':m)}}
 return o}
const norm=s=>s.trim().replace(/["“”]/g,'').replace(/\b(gigabitethernet|gigabit|gig|gi|g)\s*(?=\d)/gi,'gi').replace(/\b(loopback|loop|lo)\s*(?=\d)/gi,'lo').replace(/\b(tunnel|tun|tu)\s*(?=\d)/gi,'tu').replace(/\b(port-channel|po)\s*(?=\d)/gi,'po').replace(/\bvlan(?=\d)/gi,'vlan ').replace(/\s*-\s*(?=\d)/g,'-').replace(/\s*,\s*/g,',').split(/\s+/);
const word=(t,e)=>{const a=t.toLowerCase(),b=e.toLowerCase();if(/\d/.test(e)||/[A-Z]/.test(e))return a==b;return b.startsWith(a)&&(a.length>1||b.length<3||b=='terminal')};
// returns {ok} or {n: matching words, short: true if only incomplete}
function check(txt,alts){let best={n:-1};for(const c of alts){const e=norm(c),t=norm(txt);let n=0;while(n<t.length&&n<e.length&&word(t[n],e[n]))n++;if(n==e.length&&t.length==n)return{ok:true};if(n>best.n)best={n,short:n==t.length}}return best}
// Tab, as on a real device: completes the last word if only one command word fits in this mode, otherwise lists what fits.
// The word list comes from all the labs plus common commands. Values (numbers, names) are never completed.
const MORECMD={'':'show running-config|show version|show ip route|show ip interface brief|show interfaces status|show interfaces trunk|show interfaces gigabitethernet|show interfaces tunnel|show interfaces port-channel|show vlan brief|show startup-config|show logging|copy running-config startup-config|write memory|reload|clear mac address-table dynamic|clear ip ospf process|clear ip bgp|traceroute|ping|terminal monitor|enable|disable|exit|configure terminal',
config:'hostname|interface gigabitethernet|interface loopback|interface tunnel|interface port-channel|interface vlan|interface range|ip route|ip access-list extended|ip access-list standard|ip domain-name|ip routing|ntp server|logging host|line vty|line console|banner login|banner motd|username|router ospf|router bgp|router eigrp|spanning-tree mode rapid-pvst|spanning-tree vlan|vlan|snmp-server|end|exit',
'config-if':'description|ip address|ip ospf|ip access-group|ip nat inside|ip nat outside|shutdown|speed|duplex|switchport mode access|switchport mode trunk|switchport access vlan|switchport trunk allowed vlan|switchport trunk native vlan|switchport voice vlan|switchport nonegotiate|spanning-tree portfast|spanning-tree bpduguard enable|spanning-tree guard root|spanning-tree cost|standby|channel-group|end|exit'};
let vocab=null;const modeOf=p=>p.match(/\((.*)\)#/)?.[1]||'';
function words(mode,now){if(!vocab){vocab={};const put=(m,c)=>(vocab[m]??=[]).push(norm(c));for(const m in MORECMD)MORECMD[m].split('|').forEach(c=>put(m,c));for(const l of L)if(l.k)for(const x of steps(l))x.c.forEach(c=>put(modeOf(x.p),c))}
 return[...(vocab[mode]||[]),...(mode=='config-if-range'||mode=='config-subif'?vocab['config-if']:[]),...now.map(norm)]}
const value=w=>/[\dA-Z^$."/]/.test(w)&&!/^(ipv[46]|ospfv3)$/.test(w);
function complete(txt,mode,now){const cut=txt.search(/\S*$/),last=txt.slice(cut).toLowerCase();if(!last)return[];let pre=txt.slice(0,cut).trim();pre=pre?norm(pre):[];
 const find=(V,p)=>[...new Set(V.filter(c=>c.length>p.length&&p.every((w,i)=>value(c[i])||c[i].toLowerCase().startsWith(w.toLowerCase()))&&!value(c[p.length])&&c[p.length].startsWith(last)).map(c=>c[p.length]))].sort();
 let V=words(mode,now),o=find(V,pre);if(!o.length&&pre[0]=='no')o=find(V,pre.slice(1));if(!o.length&&!pre.length&&'no'.startsWith(last)&&mode)o=['no'];if(o.length>1&&o.every(w=>(o[0]+'s').startsWith(w)))o=[o[o.length-1]];if(!o.length&&mode&&mode!='config')o=find(words('config',now),pre);
 return o.length>1&&o.includes(last)?[last]:o}
// returns false when there is nothing to complete, so that Tab can move the focus as usual
function tab(){const s=R.s[R.p],i=$('cmd'),txt=i.value;if(!txt.trim()||s.ok)return false;const c=steps(L[byId(s.id)])[s.i],o=complete(txt,modeOf(c.p),c.c);
 if(o.length==1)i.value=txt.replace(/\S*$/,o[0]+' ');
 else if(o.length){s.log.push(c.p+' '+txt,'  '+o.join('  '));$('log').textContent=s.log.join('\n');$('log').scrollTop=1e6}
 i.focus({preventScroll:true});i.setSelectionRange(i.value.length,i.value.length);return o.length>0||!/\s$/.test(txt)}
function enter(txt){const s=R.s[R.p],st=steps(L[byId(s.id)]),c=st[s.i];txt=txt.trim();if(!txt||s.ok)return;
 if(txt.endsWith('?')){s.log.push(c.p+' '+txt);help(false);return}
 s.log.push(c.p+' '+txt);const r=check(txt,c.c);
 if(r.ok){s.i++;s.hint=0;if(s.i==st.length){s.ok=true;grade(s.id+'k',s.miss==0)}}
 else if(r.short)s.log.push('% Incomplete command.');
 else{const w=[...txt.matchAll(/\S+/g)];s.log.push(' '.repeat(c.p.length+1+(w[Math.min(r.n,w.length-1)]?.index||0))+'^',"% Not the expected command at '^'.")}
 term()}
function help(full){const s=R.s[R.p],c=steps(L[byId(s.id)])[s.i];if(!c)return;const w=c.c[0].split(' ');
 if(full){s.hint=w.length;s.miss++}else s.hint=Math.min(s.hint+1,w.length);
 if(!full&&s.hint==w.length&&w.length>1)s.miss++;
 s.log.push('! '+w.slice(0,s.hint).join(' ')+(s.hint<w.length?' ...':''));term()}
function term(){const s=R.s[R.p],st=steps(L[byId(s.id)]),c=st[s.i];if(R.p)hold(R);
 $('log').textContent=s.log.join('\n');$('log').scrollTop=1e6;$('tform').hidden=$('tools').hidden=s.ok;
 $('task').textContent=s.ok?(s.miss?tr('Done. Try it again tomorrow without showing the command.','Gotovo. Probaj sutra opet, bez prikazane komande.'):tr('Done, all by yourself.','Gotovo, sve si sam.')):`${s.i+1} ${tr('of','od')} ${st.length}: ${c.t}`;
 if(!s.ok){$('prompt').textContent=c.p;$('cmd').value='';$('cmd').focus({preventScroll:true})}
 $('next').textContent=s.ok?tr('Next','Dalje'):tr('Skip','Preskoči');if(s.ok)$('next').focus({preventScroll:true})}

/* ---------- round ---------- */
// text around tables, commands and drawings goes into paragraphs, so bold words stay inside their sentence
const body=(h,k)=>(h||'').split(/(<div class="scroll">[\s\S]*?<\/div>|<pre>[\s\S]*?<\/pre>|<div class="fig[\s\S]*?<\/svg><\/div>)/).map((x,i)=>{if(i%2)return k!=null&&x.startsWith('<pre>')?x+lineBox(x,lang=='sr',k):x;x=x.replace(/^(\s|<br>)+|(\s|<br>)+$/g,'');return!x||/<(p|ul|ol|div)\b/.test(x)?x:`<p>${x}</p>`}).join('');
function draw(){
 const s=R.s[R.p],l=R.id?V(L[byId(R.id)]):null;show('play');if(R.p&&R.id&&!S.st[R.id]){S.st[R.id]=Date.now();save()}if(R.p)hold(s.t=='end'?null:R); // opening a lesson by accident does not replace the one in progress

 $('steps').innerHTML=R.s.map((_,i)=>`<i class="${i<=R.p?'on':''}"></i>`).join('');
 $('back').hidden=!R.p||s.t=='end';$('back').textContent=tr('Back','Nazad');$('next').hidden=false;$('next').textContent=tr('Next','Dalje');let h='';
 if(s.t=='c'){let c=l.c[s.j];LANG=lang;const pic=PIC[l.id]?.[s.j];if(pic)c=c.map(x=>x&&x.replace(/<div class="fig"><svg[\s\S]*?<\/svg><\/div>/g,''));h=`<p class="lab">${s.j?`${l.n}, ${tr('card','kartica')} ${s.j+1} ${tr('of','od')} ${l.c.length}`:`${l.n}. ${l.job?tr('For work, not on the exam list','Za posao, nije na spisku za ispit'):(/^\d/.test(l.x)?tr('Exam topic ','Tema na ispitu ')+tr(l.x,l.x.replace('new in v1.2','novo u v1.2')):tr('Basics','Osnove'))+': '+tr(...VERB[l.v])}`}</p><h2 tabindex="-1">${c[0]}</h2>${pic?pic():''}${body(c[1],'')}${body(c[2],c[1])}${MORE[l.id]?.[s.j]?`<details id="more" ${moreOpen?'open':''}><summary>${tr('Explained in detail','Objašnjeno detaljno')}</summary><p>${MORE[l.id][s.j][lang=='sr'?1:0]}</p></details>`:''}`+wordBox(c.join(' ')+(MORE[l.id]?.[s.j]?.[lang=='sr'?1:0]||''),l.ch,lang=='sr')}
 if(s.t=='i'){LANG=lang;const m=l.c.length;$('next').textContent=tr('Start the lesson','Kreni na lekciju');h=`<p class="lab">${tr('Lesson','Lekcija')}. ${/^\d/.test(l.x)?tr('Exam topic ','Tema na ispitu ')+tr(l.x,l.x.replace('new in v1.2','novo u v1.2')):tr('Basics','Osnove')}: ${tr(...VERB[l.v])}</p><h2 tabindex="-1">${l.n}</h2><p><b>${tr('Picture this.','Zamisli ovako.')}</b> ${IDEA[l.id].t[lang=='sr'?1:0]}</p>${ideaPic(l.id)}<p>${tr(`This is only the introduction. Next: ${m} cards, then questions${l.k?' and typing commands':''}.`,`Ovo je samo uvod. Kartica u lekciji: ${m}. Posle njih idu pitanja${l.k?' i kucanje komandi':''}.`)}</p>`}
 if(s.t=='w')h=`<p class="lab">${tr('On the job','Na poslu')}</p><h2 tabindex="-1">${tr('Where you will meet it','Gde ćeš to sresti')}</h2><p>${l.w}</p>`;
 if(s.t=='q'){const z=QS[s.k],xl=V(z.l),x={q:xl.q[z.l.q.indexOf(z.q)]},old=z.l.id!=R.id;
  h=`<p class="lab">${!l?(nm(R.name)+': '+xl.n):old?tr('Review','Ponavljanje')+': '+xl.n:(s.r?tr('Once more','Još jednom'):tr('Check yourself','Proveri se'))+': '+xl.n}</p><h2 tabindex="-1">${esc(x.q[0])}</h2>${(LANG=lang,qpic(z.l.id+z.l.q.indexOf(z.q),x.q[3],s.a!=null))}<div class="opts">${s.o.map(o=>`<button data-o="${o}" ${s.a!=null?'disabled':''} class="${s.a!=null?(o==0?'good':o==s.a?'wrong':''):''}">${esc(x.q[1][o])}</button>`).join('')}</div><div aria-live="polite" class="why">${s.a!=null?`<p><b>${s.a==0?tr('Correct.','Tačno.'):tr('Not this one.','Nije to.')}</b>${esc(x.q[2])}</p>`:''}</div>`;
  $('next').hidden=s.a==null}
 if(s.t=='k'){const k=V(L[byId(s.id)]).k;h=`<p class="lab">${tr('Type the commands','Kucaj komande')}</p><h2 tabindex="-1">${esc(k[0])}</h2><p id="task" aria-live="polite"></p><div class="term"><pre id="log"></pre><form id="tform"><label for="cmd" id="prompt"></label><input id="cmd" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="${tr('Tab completes the word','Tab dovršava reč')}"></form></div><div class="tools" id="tools"><button class="ghost" id="tabb">Tab</button><button class="ghost" data-h="1">${tr('Next word','Sledeća reč')}</button><button class="ghost" data-h="2">${tr('Show command','Pokaži komandu')}</button></div>`}
 if(s.t=='end'){const f=R.s.filter(x=>x.t=='q'&&!x.r),g=f.filter(x=>x.a==0).length;
  if(l&&S.done[l.id]==null){S.done[l.id]=Date.now();save()}
  h=`<h2 tabindex="-1">${tr('Round finished','Runda je gotova')}</h2>${f.length?`<p>${tr(`${g} of ${f.length} correct on the first try.`,`Iz prve tačno: ${g} od ${f.length}.`)}${g<f.length?tr(' The ones you missed come back tomorrow.',' Ono što si promašio vraća se sutra.'):''}</p>`:''}${l?`<p>${/^not/.test(l.r)?tr('This topic is not in the book.','Ove teme nema u knjizi.'):tr('In the book, if you ever want it: pages ','U knjizi, ako ti nekad zatreba: strane ')+l.r.replace(' (AI part not in the book)',tr(' (AI part not in the book)',' (AI deo nije u knjizi)')).replace(' (only the ideas)',tr(' (only the ideas)',' (samo ideje)'))+'.'}</p>`:''}${due().length?`<p>${tr(`Questions waiting for review: ${due().length}. Use Review on the first page.`,`Pitanja koja čekaju ponavljanje: ${due().length}. Dugme Ponovi je na početnoj strani.`)}</p>`:''}<p>${tr('Take a break before the next one. That is when it settles.','Napravi pauzu pre sledeće. Tada se gradivo slegne.')}</p>`;const n=after();$('next').textContent=n?tr('Next: ','Sledeća: ')+V(n).n:tr('Finish','Završi');if(n){$('back').hidden=false;$('back').textContent=tr('All lessons','Sve lekcije')}}
 $('card').innerHTML=h;scrollTo(0,0);
 if(s.t=='k')term();else $('card').querySelector('h2').focus({preventScroll:true});
}
function answer(o){const s=R.s[R.p];if(s.a!=null)return;s.a=o;
 if(!s.r){if(R.name=='Review'){const d=day();S.rv={d,n:(S.rv?.d==d?S.rv.n:0)+1}}grade(s.k,o==0);if(o&&R.name!='Test')R.s.splice(R.s.length-1,0,{...quiz(s.k),r:1})}
 draw();$('next').focus({preventScroll:true})}
// the lesson to offer at the end: the next unfinished one after this, else the first unfinished one
function after(){if(!R?.id)return null;const i=byId(R.id),u=l=>S.done[l.id]==null;return L.slice(i+1).find(u)||L.find(u)||null}
// leaving a lesson goes back to where it was opened: the same place in the dictionary or exercise list, or the port of the lesson on the first page
let ret=null;
function leave(){const id=R?.id,b=ret;R=null;ret=null;if(id)setOpen(L[byId(id)].ch);home();if(b){b.f();return scrollTo(0,b.y)}const e=id&&$('rack').querySelector(`[data-id="${id}"]`);if(!e)return scrollTo(0,0);e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}
function next(){const s=R.s[R.p];if(s.t=='q'&&s.a==null)return;if(s.t=='end'){const n=after();return n?begin(n.id):leave()}R.p++;draw()}
const back=()=>{if(R.p&&R.s[R.p].t!='end'){R.p--;draw()}};
$('rack').onclick=e=>{const u=e.target.closest('[data-ch]');if(u){const c=+u.dataset.ch;setOpen(openCh==c?-1:c);home();const n=$('ch'+c);n.querySelector('button').focus({preventScroll:true});const y=n.getBoundingClientRect().top;if(y<0||($('cb'+c)||n).getBoundingClientRect().bottom>innerHeight)scrollBy(0,y-12);return}const z=e.target.closest('[data-reset]');if(z)return ask(z,L.filter(l=>l.ch==z.dataset.reset));const b=e.target.closest('[data-id]');if(b)begin(b.dataset.id)};
$('start').onclick=()=>{if(saved){R=saved;return draw()}const n=L.find(l=>S.done[l.id]==null);n?begin(n.id):test()};
$('all').onclick=e=>ask(e.currentTarget,L);
const go=(n,f)=>()=>{if(side?.name==n){R=side;draw()}else f()};$('rev').onclick=go('Review',()=>set('Review',mix(due().slice(0,24)).slice(0,12).map(x=>quiz(x.k))));$('test').onclick=go('Test',test);$('labs').onclick=labs;$('lback').onclick=home;$('dictb').onclick=()=>{$('dcq').value='';dict();scrollTo(0,0)};$('dcback').onclick=()=>{home();scrollTo(0,0)};$('dcq').oninput=dictList;$('dcl').onclick=e=>{const b=e.target.closest('[data-id]');if(b){ret={f:dict,y:scrollY};begin(b.dataset.id)}};
$('lablist').onclick=e=>{const b=e.target.closest('[data-id]');if(b){ret={f:labs,y:scrollY};set('Commands',[lab(b.dataset.id)])}};
$('card').addEventListener('toggle',e=>{if(e.target.id=='more'){moreOpen=e.target.open;try{localStorage.setItem('encor-more',moreOpen?'1':'0')}catch(x){}}},true);
$('next').onclick=next;$('back').onclick=()=>R.s[R.p].t=='end'?leave():back();$('quit').onclick=leave;
$('card').onclick=e=>{if(e.target.id=='tabb')return tab();const b=e.target.closest('[data-o]'),h=e.target.closest('[data-h]');if(b)answer(+b.dataset.o);if(h)help(h.dataset.h=='2')};
$('card').addEventListener('keydown',e=>{if(e.key=='Tab'&&!e.shiftKey&&e.target.id=='cmd'&&tab())e.preventDefault()});
$('card').addEventListener('submit',e=>{e.preventDefault();enter($('cmd').value)});
let x0=null,y0=0;
$('card').addEventListener('touchstart',e=>{x0=e.target.closest('pre,.term,.scroll')?null:e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
$('card').addEventListener('touchend',e=>{if(x0==null||!R)return;const t=e.changedTouches[0],d=t.clientX-x0,s=R.s[R.p].t;if(Math.abs(d)>60&&Math.abs(d)>2*Math.abs(t.clientY-y0)){if(d>0)back();else if(s!='end'&&s!='k')next()}x0=null},{passive:true});
addEventListener('keydown',e=>{if(R&&e.key=='Escape')return leave();if(!R||e.target.tagName=='INPUT')return;if(e.key=='ArrowRight'&&R.s[R.p].t!='end')next();if(e.key=='ArrowLeft')back()});
document.querySelectorAll('.lang').forEach(b=>b.onclick=flip);paint();
const examPaint=setupExam({$,tr,V,S,save,mix,show,home,begin,esc,read,write,byId,sr:()=>lang=='sr'});
const trickPaint=setupTrick({$,tr,V,S,save,mix,show,home,open:(id,f)=>{ret={f,y:0};begin(id)},esc,byId,sr:()=>lang=='sr'});
const dutyPaint=setupDuty({$,tr,V,S,save,mix,show,home,begin,byId,sr:()=>lang=='sr'});
// the page always opens on the first page. The round in progress waits under Continue, nothing may open a lesson by itself
home();
(async()=>{try{const [db,user]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;remote=db.doc('data/users/'+id+'/progress');sync()}catch(e){}})();
}
