/* Practice exam. app.js calls setupExam with the shared helpers. */
function setupExam({$,tr,V,S,save,mix,show,home,begin,esc,read,write,byId,sr}){
const XK='encor-exam',SK='encor-seen';let E=null,tick=null;
// QE[key]() -> {q,o,n(correct count),x(exhibit),e,s,l(lesson),dm(domain)}; the first n options are correct
const QE={};EX.forEach(q=>QE[q.k]=()=>({q:q.q,o:q.o,n:q.n,x:q.x?cli(q.x):'',e:q.e,s:q.s,l:q.l,dm:q.dm}));
for(const dm in DL)for(const id of DL[dm].split(' '))for(const l of L)if(l.id==id||l.id==id+'_d'||l.id==id+'_u'||l.id==id+'_g')l.q.forEach((q,i)=>QE[l.id+i]=()=>({q:q[0],o:q[1],n:1,x:q[3]||'',e:q[2],s:SR[l.id].q[i][2],l:l.id,dm}));
for(const k in QP)if(QE[k]){const f=QE[k];QE[k]=()=>{LANG='en';const z=f();z.x=qpic(k,z.x);return z}}
{const e=read(XK);if(e&&Array.isArray(e.q)&&e.q.every(x=>QE[x.k]&&x.o.length==QE[x.k]().o.length)){E=e;E.run=false}}
const keep=()=>write(XK,E),good=x=>{const n=QE[x.k]().n;return x.a.length==n&&x.a.every(o=>o<n)};
const clock=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`,D=m=>DOM[m][sr()?1:0];
const stop=()=>{clearInterval(tick);tick=null},col=p=>p>=85?'var(--ok)':p>=65?'#d9b24a':'var(--bad)';
const bar=(a,b,p)=>`<div><span>${a}</span><span>${b}</span><i style="--p:${p}%;--c:${col(p)}"></i></div>`;
function start(N,min){
 const seen=read(SK)||{},order=a=>mix(a).sort((x,y)=>(seen[x]||0)-(seen[y]||0)),ds=Object.keys(DOM),c={},part=d=>N*DOM[d][2]/100;
 ds.forEach(d=>c[d]=Math.floor(part(d)));[...ds].sort((a,b)=>part(b)%1-part(a)%1).slice(0,N-ds.reduce((s,d)=>s+c[d],0)).forEach(d=>c[d]++);
 let q=[];for(const d of ds){const ks=Object.keys(QE).filter(k=>QE[k]().dm==d),A=order(ks.filter(k=>/^x\d/.test(k))),C=order(ks.filter(k=>/_d\d$/.test(k))),B=order(ks.filter(k=>!/^x\d|_d\d$/.test(k)));
  const a=A.splice(0,Math.ceil(c[d]*.8));q.push(...[...a,...C.splice(0,c[d]-a.length),...A,...B].slice(0,c[d]))}
 q=mix(q);q.forEach(k=>seen[k]=(seen[k]||0)+1);write(SK,seen);
 E={q:q.map(k=>({k,o:mix(QE[k]().o.map((_,i)=>i)),a:[]})),i:0,left:min*60,t:Date.now(),run:true,done:false};keep();paint()}
function finish(){const d={};for(const x of E.q){const m=QE[x.k]().dm;d[m]??=[0,0];d[m][1]++;if(good(x))d[m][0]++}
 Object.assign(E,{done:true,run:false,view:true,d,p:Math.round(100*E.q.filter(good).length/E.q.length)});S.ex.unshift({t:E.t,p:E.p,n:E.q.length});save();keep();paint()}
const opts=(x,z,end)=>x.o.map((o,i)=>{const on=x.a.includes(o);return`<button data-x="${o}" ${end?'disabled':''} aria-pressed="${on}" class="${end?(o<z.n?'good':on?'wrong':''):on?'pick':''}"><b>${'ABCDE'[i]}</b> ${esc(z.o[o])}</button>`}).join('');
function paint(){
 show('exam');stop();const b=$('ebody');$('eclock').textContent='';
 if(E?.run){const x=E.q[E.i],z=QE[x.k](),last=E.i==E.q.length-1;$('equit').textContent=tr('Pause','Pauza');$('eclock').textContent=clock(E.left);
  b.innerHTML=`<p class="lab">${tr('Question','Pitanje')} ${E.i+1} ${tr('of','od')} ${E.q.length}</p><h2 tabindex="-1" class="eq">${esc(z.q)}</h2>${z.x}<div class="opts" id="eopts">${opts(x,z)}</div><button class="main" id="enext" ${x.a.length==z.n?'':'disabled'}>${last?tr('Finish exam','Završi ispit'):tr('Next','Dalje')}</button>`;
  $('enext').onclick=()=>{if(last)return finish();E.i++;keep();paint()};
  tick=setInterval(()=>{if(document.hidden)return;E.left--;$('eclock').textContent=clock(Math.max(E.left,0));if(E.left%5==0)keep();if(E.left<=0)finish()},1000);
  scrollTo(0,0);b.querySelector('h2').focus({preventScroll:true});return}
 $('equit').textContent=tr('\u2190 All lessons','\u2190 Sve lekcije');
 if(E?.done&&E.view){const bad=E.q.filter(x=>!good(x)),r=m=>E.d[m][0]/E.d[m][1],weak=Object.keys(E.d).sort((m,n)=>r(m)-r(n))[0];
  b.innerHTML=`<h2 tabindex="-1">${tr('Your result','Tvoj rezultat')}: ${E.p}%</h2><p>${E.p>=85?tr('Good. If you repeat this on new questions several times, you are close.','Dobro. Ako ovo ponoviš više puta na novim pitanjima, blizu si.'):tr('Not there yet. Aim for 85% or more.','Još nije dovoljno. Cilj je 85% ili više.')}${bad.length?` ${tr('Weakest area','Najslabija oblast')}: <b>${D(weak)}</b>.`:''}</p>
  <div class="dom">${Object.keys(DOM).filter(m=>E.d[m]).map(m=>bar(D(m),E.d[m].join('/'),Math.round(100*r(m)))).join('')}</div>
  <p class="note">${tr('Cisco does not publish the passing score. 85% is the goal I suggest.','Cisco ne objavljuje prag za prolaz. 85% je cilj koji ti predlažem.')}</p>
  <button class="main" id="enew">${tr('New exam','Novi ispit')}</button><h2>${bad.length?`${tr('Mistakes','Greške')} (${bad.length})`:tr('No mistakes','Bez grešaka')}</h2>${bad.map(x=>{const z=QE[x.k]();return`<article><h3>${esc(z.q)}</h3>${z.x}<div class="opts">${opts(x,z,true)}</div><p>${esc(sr()?z.s:z.e)}</p><button class="ghost" data-go="${z.l}">${tr('Open lesson','Otvori lekciju')}: ${V(L[byId(z.l)]).n}</button></article>`}).join('')}`;
  $('enew').onclick=()=>{E.view=false;keep();paint()};scrollTo(0,0);return}
 const open=E&&!E.done;
 b.innerHTML=`<h2 tabindex="-1">${tr('Practice exam','Probni ispit')}</h2><p>${tr('Questions are in English, like the real exam. You cannot go back to a question, and the answers come at the end. Explanations follow your language.','Pitanja su na engleskom, kao na pravom ispitu. Ne možeš da se vratiš na prethodno pitanje, a odgovore vidiš na kraju. Objašnjenja su na jeziku koji si izabrao.')}</p>
 ${open?`<button class="main" id="eres">${tr('Continue exam','Nastavi ispit')}: ${E.i+1}/${E.q.length}, ${clock(E.left)}</button>`:''}
 <button class="${open?'ghost':'main'}" id="e100">${tr('Full exam: 100 questions, 120 minutes','Ceo ispit: 100 pitanja, 120 minuta')}</button><button class="ghost" id="e25">${tr('Short exam: 25 questions, 30 minutes','Kratak ispit: 25 pitanja, 30 minuta')}</button>
 ${E?.done?`<button class="ghost" id="elast">${tr('Last result and mistakes','Poslednji rezultat i greške')}</button>`:''}
 <p class="note">${tr('Each area has the same share as in the Cisco exam topics for v1.2. The questions are original, not taken from the real exam.','Udeo oblasti je isti kao u Ciscovim temama za v1.2. Pitanja su originalna, nisu sa pravog ispita.')}</p>
 ${S.ex.length?`<h2>${tr('History','Istorija')}</h2><div class="dom">${S.ex.slice(0,12).map(h=>bar(`${new Date(h.t).toLocaleDateString(sr()?'sr-Latn-RS':'en-GB')}, ${h.n} ${tr('questions','pitanja')}`,h.p+'%',h.p)).join('')}</div>`:''}`;
 if(open)$('eres').onclick=()=>{E.run=true;paint()};if($('elast'))$('elast').onclick=()=>{E.view=true;paint()};
 const go=(n,m)=>e=>{const c=e.currentTarget;if(open&&!c.dataset.s){c.dataset.s=1;c.textContent=tr('This ends the exam in progress. Tap again','Ovo prekida započet ispit. Klikni opet');return}start(n,m)};
 $('e100').onclick=go(100,120);$('e25').onclick=go(25,30);scrollTo(0,0)}
$('ebody').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){stop();return begin(g.dataset.go)}
 const b=e.target.closest('#eopts [data-x]');if(!b||!E?.run)return;const x=E.q[E.i],n=QE[x.k]().n,o=+b.dataset.x;
 x.a=x.a.includes(o)?x.a.filter(v=>v!=o):n==1?[o]:[...x.a,o].slice(-n);
 $('eopts').querySelectorAll('button').forEach(c=>{const on=x.a.includes(+c.dataset.x);c.className=on?'pick':'';c.setAttribute('aria-pressed',on)});$('enext').disabled=x.a.length!=n;keep()});
$('equit').onclick=()=>{if(E?.run){E.run=false;keep();paint()}else{stop();home()}};
$('examb').onclick=()=>{if(E)E.view=false;paint()};
return paint}
