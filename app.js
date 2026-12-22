{
const CH={1:'Packet forwarding',2:'Spanning Tree',3:'STP protection',4:'MST',5:'Trunks and EtherChannel',6:'IP routing',7:'EIGRP',8:'OSPF',9:'Advanced OSPF',10:'OSPFv3',11:'BGP',12:'Advanced BGP',13:'Multicast',14:'QoS',15:'IP services',16:'Overlay tunnels',22:'Network architecture',23:'SD-Access and SD-WAN',24:'Network assurance',25:'Security design',26:'Device security',27:'Virtualization',28:'Programmability',29:'Automation tools'};
const VERB={do:'be able to configure or fix it',know:'be able to explain it',base:'you need it for everything else'};
const $=i=>document.getElementById(i),KEY='encor-v1',RK='encor-round',GAP=[1,2,4,9,20];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const day=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},write=(k,v)=>{try{v?localStorage.setItem(k,JSON.stringify(v)):localStorage.removeItem(k)}catch(e){}};
let S={done:{},q:{}},R=null,saved=null,remote=null,busy=false,again=false;
{const o=read(KEY);if(o&&o.done&&o.q)S=o}S.rs??={};
const byId=id=>L.findIndex(l=>l.id==id);
const okRound=r=>r&&Array.isArray(r.s)&&r.p<r.s.length&&(r.id==null||byId(r.id)>=0)&&r.s.every(s=>s.t!='q'||QS[s.k]);
const QS={};for(const l of L)l.q.forEach((q,i)=>QS[l.id+i]={k:l.id+i,q,l});
{const r=read(RK);if(okRound(r))saved=r}
// done values: a day number in old saves, a timestamp in new ones. rs[lesson] = when it was reset, so a reset also wins on other devices
const at=v=>v<1e6?v*864e5:v;
const clean=()=>{for(const id in S.rs){if(at(S.done[id]??0)<=S.rs[id])delete S.done[id];for(const k of [0,1,2,3,'k'])if(S.q[id+k]?.t<=S.rs[id])delete S.q[id+k]}};
const merge=o=>{if(!o)return;for(const k in o.rs||{})S.rs[k]=Math.max(S.rs[k]||0,o.rs[k]);for(const k in o.done||{})if(S.done[k]==null||at(o.done[k])>at(S.done[k]))S.done[k]=o.done[k];for(const k in o.q||{})if(!S.q[k]||o.q[k].t>S.q[k].t)S.q[k]={...o.q[k]};clean()};
async function sync(){
  if(!remote)return;if(busy){again=true;return}busy=true;
  try{const s=await remote.get();if(!s.metadata?.fromCache){merge(s.exists?s.data():null);await remote.set(JSON.parse(JSON.stringify(S)));$('sync').textContent='Progress is saved to your account, so it follows you between phone and laptop.'}write(KEY,S);if(!R&&$('list').hidden)home()}
  catch(e){$('sync').textContent='Progress is saved only in this browser for now.'}
  busy=false;if(again){again=false;sync()}
}
const save=()=>{write(KEY,S);sync()};
const due=()=>Object.values(QS).filter(x=>S.q[x.k]&&S.q[x.k].due<=day()).sort((a,b)=>S.q[a.k].due-S.q[b.k].due);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const quiz=k=>({t:'q',k,o:mix([0,1,2]),a:null}),lab=id=>({t:'k',id,i:0,log:[],hint:0,miss:0,ok:false});
const grade=(k,good)=>{const p=S.q[k]?.box??-1,b=good?Math.min(p+1,4):0;S.q[k]={box:b,due:day()+GAP[b],t:Date.now()};save()};
const show=id=>['home','list','play'].forEach(x=>$(x).hidden=x!=id);

/* ---------- home ---------- */
const port=l=>{const d=S.done[l.id]!=null;
 return `<button data-id="${l.id}" aria-label="${l.n}${d?', done':''}"><svg viewBox="0 0 80 62" aria-hidden="true"><rect x="2" y="2" width="76" height="58" rx="5" fill="#8c9b99"/><path d="M12 54V22H26V13H54V22H68V54Z" fill="#132c2e"/>${d?'<path d="M22 62V30H58V62Z" fill="#ff7a1a"/><path d="M33 30V22H47V30Z" fill="#ffb27a"/>':[24,31,38,45,52].map(x=>`<path d="M${x} 46V54" stroke="#d9b24a" stroke-width="3"/>`).join('')}<circle cx="11" cy="10" r="4.5" fill="${d?'#3dff86':'#40504f'}"/></svg>${l.n}</button>`};
const touched=l=>S.done[l.id]!=null||[0,1,2,3,'k'].some(k=>S.q[l.id+k]);
function reset(a){const t=Date.now();for(const l of a)S.rs[l.id]=t;clean();if(saved?.id&&a.some(l=>l.id==saved.id)){saved=null;write(RK,null)}save();home()}
let armed=null,tm;
// first tap asks, second tap within 5 seconds resets
function ask(b,a){if(armed==b)return armed=null,clearTimeout(tm),reset(a);if(armed)armed.textContent=armed.dataset.t;armed=b;b.dataset.t=b.textContent;b.textContent='Tap again to reset';clearTimeout(tm);tm=setTimeout(()=>{if(armed){armed.textContent=armed.dataset.t;armed=null}},5000)}
function home(){armed=null;
 show('home');const n=L.filter(l=>S.done[l.id]!=null).length,nx=L.find(l=>S.done[l.id]==null),d=due().length;
 $('rack').innerHTML=Object.keys(CH).map(Number).map(c=>{const a=L.filter(l=>l.ch==c);return `<section class="unit"><h2><span>${c}. ${CH[c]}</span><span>${a.filter(l=>S.done[l.id]!=null).length}/${a.length}</span></h2>${a.some(touched)?`<button class="rst" data-reset="${c}">Reset chapter</button>`:''}<div class="ports">${a.map(port).join('')}</div></section>`}).join('');
 $('fill').style.width=100*n/L.length+'%';$('count').textContent=`${n} of ${L.length} lessons done`;
 $('start').textContent=saved?`Continue: ${saved.id?L[byId(saved.id)].n:saved.name}`:nx?`Start: ${nx.n}`:'All lessons done. Take a test';
 $('rev').textContent=`Review (${d})`;$('rev').disabled=!d;$('rev').style.opacity=d?1:.55;
}
function begin(id){const l=L[byId(id)];R={id,p:0,s:[...due().filter(x=>x.l!==l).slice(0,3).map(x=>quiz(x.k)),...l.c.map((_,j)=>({t:'c',j})),{t:'w'},...l.q.map((_,j)=>quiz(l.id+j)),...(l.k?[lab(l.id)]:[]),{t:'end'}]};draw()}
const set=(name,s)=>{R={id:null,name,p:0,s:[...s,{t:'end'}]};draw()};
const test=()=>{const d=Object.values(QS).filter(x=>S.done[x.l.id]!=null);set('Test',mix(d.length>=20?d:Object.values(QS)).slice(0,20).map(x=>quiz(x.k)))};
function labs(){show('list');$('lablist').innerHTML=L.filter(l=>l.k).map(l=>`<li><button data-id="${l.id}">${esc(l.k[0])}<span>${S.q[l.id+'k']?.box>=0?(S.q[l.id+'k'].box?'done':'try again'):l.n}</span></button></li>`).join('');scrollTo(0,0)}

/* ---------- terminal ---------- */
const MODES=[[/^configure terminal/,'config'],[/^interface range/,'config-if-range'],[/^interface/,'config-if'],[/^router/,'config-router'],[/^vlan \d/,'config-vlan'],[/^line/,'config-line'],[/^ip access-list ext/,'config-ext-nacl'],[/^ip access-list sta/,'config-std-nacl'],[/^route-map/,'config-route-map'],[/^class-map/,'config-cmap'],[/^policy-map/,'config-pmap'],[/^class /,'config-pmap-c'],[/^ip sla \d/,'config-ip-sla'],[/^icmp-echo/,'config-ip-sla-echo'],[/^flow record/,'config-flow-record'],[/^flow monitor/,'config-flow-monitor'],[/^vrf definition/,'config-vrf'],[/^spanning-tree mst conf/,'config-mst'],[/^crypto ipsec transform/,'cfg-crypto-trans'],[/^crypto ipsec profile/,'ipsec-profile'],[/^tacacs server/,'config-server-tacacs'],[/^event manager applet/,'config-applet'],[/^control-plane/,'config-cp'],[/^track \d/,'config-track']];
function steps(l){const o=[],h=l.k[1];let m='';const push=(t,c)=>o.push({t,c,p:h+(m?`(${m})`:'')+'#'});
 for(const s of l.k.slice(2)){const i=s.indexOf('|'),t=s.slice(0,i),g=s[i+1]=='^',c=s.slice(i+1).split('~').map(x=>x.replace(/^\^/,''));
  const ex=/^(show|ping|traceroute|debug|undebug|event manager run)\b/.test(c[0]);
  if(!ex&&!m){push('Enter configuration mode',['configure terminal']);m='config'}
  if(ex&&m){push('Leave configuration mode',['end']);m=''}
  push(t,c);if(!ex){const e=/^address-family/.test(c[0])?(m=='config-vrf'?'config-vrf-af':'config-router-af'):MODES.find(x=>x[0].test(c[0]))?.[1];m=e||(g?'config':m)}}
 return o}
const norm=s=>s.trim().replace(/["“”]/g,'').replace(/\b(gigabitethernet|gigabit|gig|gi|g)\s*(?=\d)/gi,'gi').replace(/\b(loopback|loop|lo)\s*(?=\d)/gi,'lo').replace(/\b(tunnel|tun|tu)\s*(?=\d)/gi,'tu').replace(/\b(port-channel|po)\s*(?=\d)/gi,'po').replace(/\bvlan(?=\d)/gi,'vlan ').replace(/\s*-\s*(?=\d)/g,'-').replace(/\s*,\s*/g,',').split(/\s+/);
const word=(t,e)=>{const a=t.toLowerCase(),b=e.toLowerCase();if(/\d/.test(e)||/[A-Z]/.test(e))return a==b;return b.startsWith(a)&&(a.length>1||b.length<3||b=='terminal')};
// returns {ok} or {n: matching words, short: true if only incomplete}
function check(txt,alts){let best={n:-1};for(const c of alts){const e=norm(c),t=norm(txt);let n=0;while(n<t.length&&n<e.length&&word(t[n],e[n]))n++;if(n==e.length&&t.length==n)return{ok:true};if(n>best.n)best={n,short:n==t.length}}return best}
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
function term(){const s=R.s[R.p],st=steps(L[byId(s.id)]),c=st[s.i];if(R.p)write(RK,R);
 $('log').textContent=s.log.join('\n');$('log').scrollTop=1e6;$('tform').hidden=$('tools').hidden=s.ok;
 $('task').textContent=s.ok?(s.miss?'Done. Try it again tomorrow without showing the command.':'Done, all by yourself.'):`${s.i+1} of ${st.length}: ${c.t}`;
 if(!s.ok){$('prompt').textContent=c.p;$('cmd').value='';$('cmd').focus({preventScroll:true})}
 $('next').textContent=s.ok?'Next':'Skip';if(s.ok)$('next').focus({preventScroll:true})}

/* ---------- round ---------- */
function draw(){
 const s=R.s[R.p],l=R.id?L[byId(R.id)]:null;show('play');if(R.p){saved=s.t=='end'?null:R;write(RK,saved)} // opening a lesson by accident does not replace the one in progress

 $('steps').innerHTML=R.s.map((_,i)=>`<i class="${i<=R.p?'on':''}"></i>`).join('');
 $('back').hidden=!R.p||s.t=='end';$('next').hidden=false;$('next').textContent='Next';let h='';
 if(s.t=='c'){const c=l.c[s.j];h=`<p class="lab">${s.j?`${l.n}, card ${s.j+1} of ${l.c.length}`:`${l.n}. ${/^\d/.test(l.x)?'Exam topic '+l.x:'Basics'}: ${VERB[l.v]}`}</p><h2 tabindex="-1">${c[0]}</h2>${c[1].startsWith('<pre')||c[1].startsWith('<div')?c[1]:`<div><p>${c[1].replace(/<div class="scroll">|<pre>/,m=>'</p></div>'+m)}${/<div class="scroll">|<pre>/.test(c[1])?'':'</p></div>'}`}${c[2]||''}`}
 if(s.t=='w')h=`<p class="lab">On the job</p><h2 tabindex="-1">Where you will meet it</h2><p>${l.w}</p>`;
 if(s.t=='q'){const x=QS[s.k],old=x.l!==l;
  h=`<p class="lab">${!l?(R.name+': '+x.l.n):old?'Review: '+x.l.n:s.r?'Once more':'Check yourself'}</p><h2 tabindex="-1">${esc(x.q[0])}</h2><div class="opts">${s.o.map(o=>`<button data-o="${o}" ${s.a!=null?'disabled':''} class="${s.a!=null?(o==0?'good':o==s.a?'wrong':''):''}">${esc(x.q[1][o])}</button>`).join('')}</div><div aria-live="polite" class="why">${s.a!=null?`<p><b>${s.a==0?'Correct.':'Not this one.'}</b>${esc(x.q[2])}</p>`:''}</div>`;
  $('next').hidden=s.a==null}
 if(s.t=='k'){const k=L[byId(s.id)].k;h=`<p class="lab">Type the commands</p><h2 tabindex="-1">${esc(k[0])}</h2><p id="task" aria-live="polite"></p><div class="term"><pre id="log"></pre><form id="tform"><label for="cmd" id="prompt"></label><input id="cmd" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send"></form></div><div class="tools" id="tools"><button class="ghost" data-h="1">Next word</button><button class="ghost" data-h="2">Show command</button></div>`}
 if(s.t=='end'){const f=R.s.filter(x=>x.t=='q'&&!x.r),g=f.filter(x=>x.a==0).length;
  if(l&&S.done[l.id]==null){S.done[l.id]=Date.now();save()}
  h=`<h2 tabindex="-1">Round finished</h2>${f.length?`<p>${g} of ${f.length} correct on the first try.${g<f.length?' The ones you missed come back tomorrow.':''}</p>`:''}${l?`<p>${/^not/.test(l.r)?'This topic is not in the book.':'Want more detail? Book pages '+l.r+'.'}</p>`:''}<p>Take a break before the next one. That is when it settles.</p>`;$('next').textContent='Finish'}
 $('card').innerHTML=h;scrollTo(0,0);
 if(s.t=='k')term();else $('card').querySelector('h2').focus({preventScroll:true});
}
function answer(o){const s=R.s[R.p];if(s.a!=null)return;s.a=o;
 if(!s.r){grade(s.k,o==0);if(o&&R.name!='Test')R.s.splice(R.s.length-1,0,{...quiz(s.k),r:1})}
 draw();$('next').focus({preventScroll:true})}
function leave(){R=null;home();scrollTo(0,0)}
function next(){const s=R.s[R.p];if(s.t=='q'&&s.a==null)return;if(s.t=='end')return leave();R.p++;draw()}
const back=()=>{if(R.p&&R.s[R.p].t!='end'){R.p--;draw()}};
$('rack').onclick=e=>{const z=e.target.closest('[data-reset]');if(z)return ask(z,L.filter(l=>l.ch==z.dataset.reset));const b=e.target.closest('[data-id]');if(b)begin(b.dataset.id)};
$('start').onclick=()=>{if(saved){R=saved;return draw()}const n=L.find(l=>S.done[l.id]==null);n?begin(n.id):test()};
$('all').onclick=e=>ask(e.currentTarget,L);
$('rev').onclick=()=>set('Review',due().slice(0,12).map(x=>quiz(x.k)));$('test').onclick=test;$('labs').onclick=labs;$('lback').onclick=home;
$('lablist').onclick=e=>{const b=e.target.closest('[data-id]');if(b)set('Commands',[lab(b.dataset.id)])};
$('next').onclick=next;$('back').onclick=back;$('quit').onclick=leave;
$('card').onclick=e=>{const b=e.target.closest('[data-o]'),h=e.target.closest('[data-h]');if(b)answer(+b.dataset.o);if(h)help(h.dataset.h=='2')};
$('card').addEventListener('submit',e=>{e.preventDefault();enter($('cmd').value)});
let x0=null,y0=0;
$('card').addEventListener('touchstart',e=>{x0=e.target.closest('pre,.term,.scroll')?null:e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
$('card').addEventListener('touchend',e=>{if(x0==null||!R)return;const t=e.changedTouches[0],d=t.clientX-x0,s=R.s[R.p].t;if(Math.abs(d)>60&&Math.abs(d)>2*Math.abs(t.clientY-y0)){if(d>0)back();else if(s!='end'&&s!='k')next()}x0=null},{passive:true});
addEventListener('keydown',e=>{if(R&&e.key=='Escape')return leave();if(!R||e.target.tagName=='INPUT')return;if(e.key=='ArrowRight'&&R.s[R.p].t!='end')next();if(e.key=='ArrowLeft')back()});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({R}));
home();hot?.ready?.(d=>{if(!R&&okRound(d?.R)){R=d.R;draw()}});
(async()=>{try{const [db,user]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;remote=db.doc('data/users/'+id+'/progress');sync()}catch(e){}})();
}
