/* Trick questions. Knowledge first: by default only questions from finished lessons are asked, and after the answer every option is explained. */
function setupTrick({$,tr,V,S,save,mix,show,home,open,esc,byId,sr}){
let G=null,ruse=false;const I=()=>sr()?1:0,kn=k=>TRAP[k][I()],st=id=>S.tk[id];
const ready=q=>S.done[q.l]!=null,can=()=>TQ.filter(ready);
// new ones first, then those that were wrong, then the oldest
const pick=(a,n)=>mix(a).sort((x,y)=>{const f=q=>{const s=st(q.id);return!s?0:s.ok?2+s.t/1e14:1};return f(x)-f(y)}).slice(0,n);
const start=a=>{if(!a.length)return;G={a:a.map(q=>({q,o:mix(q.o.map((_,i)=>i)),p:[],done:false})),i:0};ruse=false;paint()};
const good=x=>x.p.length==x.q.n&&x.p.every(o=>o<x.q.n);
const wrong=()=>TQ.filter(q=>st(q.id)&&!st(q.id).ok);
function check(){const x=G.a[G.i];x.done=true;const s=S.tk[x.q.id]||{g:0,b:0};good(x)?s.g++:s.b++;s.ok=good(x)?1:0;s.t=Date.now();S.tk[x.q.id]=s;save();paint(1)}
function front(){
 const c=can(),w=wrong();$('tquit').textContent=tr('\u2190 All lessons','\u2190 Sve lekcije');
 $('tbody').innerHTML=`<h2 tabindex="-1">${tr('Trick questions','Trik pitanja')}</h2>
 <p>${tr('Knowledge comes first: here you learn nothing new, you practice reading. First finish a lesson, and then see how the exam can twist the same thing. After every answer you see where the trap was, and why each option is right or wrong.','Znanje je na prvom mestu: ovde ne učiš novo, nego vežbaš čitanje. Prvo završi lekciju, pa vidi kako ispit isto to ume da uvrne. Posle svakog odgovora piše gde je bila zamka i zašto je svaki ponuđeni odgovor tačan ili pogrešan.')}</p>
 <p class="note">${tr(`Open: ${c.length} of ${TQ.length}, from the lessons you have finished.`,`Otključano: ${c.length} od ${TQ.length}, iz lekcija koje si završio.`)}</p>
 ${c.length?`<button class="main" id="tgo">${tr(`Start: ${Math.min(10,c.length)} questions`,`Kreni, pitanja: ${Math.min(10,c.length)}`)}</button>`:`<p><b>${tr('First finish a lesson, then come back here.','Prvo završi neku lekciju, pa se vrati ovde.')}</b></p>`}
 ${w.length?`<button class="ghost" id="tbad">${tr(`Only my mistakes (${w.length})`,`Samo moje greške (${w.length})`)}</button>`:''}
 ${c.length<TQ.length?`<button class="ghost" id="tall">${tr('Any 10, also from lessons I have not done','Bilo kojih 10, i iz lekcija koje nisam radio')}</button>`:''}
 <h2>${tr('Eight traps, and how to defend yourself','Osam zamki, i kako da se odbraniš')}</h2>
 <div class="traps">${Object.keys(TRAP).map(k=>{const a=TQ.filter(q=>q.k==k),d=a.filter(q=>st(q.id)),g=d.filter(q=>st(q.id).ok).length;return`<details><summary><b>${kn(k)}</b><span>${d.length?`${g}/${d.length}`:''}</span></summary><p>${TRAP[k][2+I()]}</p><button class="ghost" data-k="${k}">${tr('Practice this trap','Vežbaj ovu zamku')}</button></details>`}).join('')}</div>
 <p class="note">${tr('The questions are original, not taken from the real exam.','Pitanja su originalna, nisu uzeta sa pravog ispita.')}</p>`;
 if($('tgo'))$('tgo').onclick=()=>start(pick(c,10));if($('tbad'))$('tbad').onclick=()=>start(pick(w,10));if($('tall'))$('tall').onclick=()=>start(pick(TQ,10));
}
function end(){
 const g=G.a.filter(good).length,bad=G.a.filter(x=>!good(x)),c={};bad.forEach(x=>c[x.q.k]=(c[x.q.k]||0)+1);const top=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];
 $('tbody').innerHTML=`<h2 tabindex="-1">${tr(`${g} of ${G.a.length} correct`,`Tačno: ${g} od ${G.a.length}`)}</h2>
 <p>${!bad.length?tr('Not one trap caught you. Bravo!','Nijedna zamka te nije uhvatila. Bravo!'):`${tr('The trap that caught you most often: ','Zamka koja te je najčešće uhvatila: ')}<b>${kn(top)}</b>.`}</p>${top?`<p>${TRAP[top][2+I()]}</p>`:''}
 ${bad.length?`<h2>${tr('Go back to these lessons','Vrati se na ove lekcije')}</h2><div class="tless">${[...new Set(bad.map(x=>x.q.l))].map(id=>`<button class="ghost" data-go="${id}">${V(L[byId(id)]).n}</button>`).join('')}</div>`:''}
 <button class="main" id="tmore">${tr('Trick questions, first page','Trik pitanja, početna')}</button>`;
 $('tmore').onclick=()=>{G=null;paint()}}
function ask(keep){
 const x=G.a[G.i],q=x.q,l=V(L[byId(q.l)]);
 $('tbody').innerHTML=`<p class="lab">${tr('Trick question','Trik pitanje')} ${G.i+1} ${tr('of','od')} ${G.a.length}</p><h2 tabindex="-1" class="eq">${esc(q.q)}</h2>
 ${sr()?(ruse||x.done?`<p class="tsr">${esc(q.s)}</p>`:`<button class="tlink" id="tsr">Prevedi pitanje na srpski</button>`):''}
 ${(LANG=sr()?'sr':'en',qpic(q.id,q.x?`<pre>${esc(q.x)}</pre>`:'',x.done))}
 <div class="opts" id="topts">${x.o.map((o,i)=>{const on=x.p.includes(o);return`<button data-x="${o}" ${x.done?'disabled':''} aria-pressed="${on}" class="${x.done?(o<q.n?'good':on?'wrong':''):on?'pick':''}"><b>${'ABCDE'[i]}</b> ${esc(q.o[o][0])}</button>`}).join('')}</div>
 ${!x.done&&q.n>1?`<button class="main" id="tchk" ${x.p.length==q.n?'':'disabled'}>${tr('Check','Proveri')}</button>`:''}
 ${x.done?`<div aria-live="polite" id="tres"><p class="tres"><b>${good(x)?tr('Correct.','Tačno.'):tr('It caught you.','Uhvatila te je.')}</b></p>
 <div class="trap"><b>${tr('The trap: ','Zamka: ')}${kn(q.k)}</b><p>${q[sr()?'z':'e']}</p></div>
 <h3>${tr('Every answer, one by one','Svaki odgovor, jedan po jedan')}</h3>
 <dl class="twhy">${x.o.map((o,i)=>`<dt class="${o<q.n?'y':'n'}"><b>${'ABCDE'[i]}</b> ${o<q.n?tr('this is the answer','ovo je odgovor'):tr('not this one','nije ovaj')}</dt><dd>${q.o[o][1+I()]}</dd>`).join('')}</dl></div>
 <button class="main" id="tnext">${G.i==G.a.length-1?tr('Finish','Završi'):tr('Next question','Sledeće pitanje')}</button>
 <button class="ghost" data-go="${q.l}">${tr('Open the lesson: ','Otvori lekciju: ')}${l.n}</button>`:''}`;
 if($('tsr'))$('tsr').onclick=()=>{ruse=true;const y=scrollY;ask(1);scrollTo(0,y)};
 if($('tchk'))$('tchk').onclick=check;if($('tnext'))$('tnext').onclick=()=>{G.i++;paint()}}
function paint(keep){show('trick');const y=scrollY;$('tquit').textContent=G?tr('\u2190 Trick questions','\u2190 Trik pitanja'):'';
 G?G.i<G.a.length?ask():end():front();
 if(keep){scrollTo(0,y);const r=$('tbody').querySelector('.tres');if(r)r.scrollIntoView({block:'center'});$('tnext')?.focus({preventScroll:true})}else{scrollTo(0,0);$('tbody').querySelector('h2').focus({preventScroll:true})}}
$('tbody').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)return open(g.dataset.go,()=>paint());
 const k=e.target.closest('[data-k]');if(k){const a=TQ.filter(q=>q.k==k.dataset.k);return start(pick(a.filter(ready).length>2?a.filter(ready):a,10))}
 const b=e.target.closest('#topts [data-x]');if(!b||!G)return;const x=G.a[G.i],o=+b.dataset.x;if(x.done)return;
 if(x.q.n==1){x.p=[o];return check()}
 x.p=x.p.includes(o)?x.p.filter(v=>v!=o):[...x.p,o].slice(-x.q.n);
 $('topts').querySelectorAll('button').forEach(c=>{const on=x.p.includes(+c.dataset.x);c.className=on?'pick':'';c.setAttribute('aria-pressed',on)});$('tchk').disabled=x.p.length!=x.q.n});
$('tquit').onclick=()=>{if(G){G=null;paint()}else home()};
$('trickb').onclick=()=>{G=null;paint()};
return paint}
