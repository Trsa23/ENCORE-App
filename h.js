// Shared helpers. Each lesson: ch, id, n(ame), x(exam topic), v('do'|'know'|'base'), r(book pages), c(ards), w(ork tip), q(uestions, first option is correct), k(command lab)
const W='var(--ink)',H='#ff7a1a',L=[];
const add=o=>L.push(o);
const sw=(x,y,t,c)=>`<rect x="${x-46}" y="${y-17}" width="92" height="34" rx="5" fill="${c||'var(--bg)'}" stroke="${W}" stroke-width="2"/><text x="${x}" y="${y+5}" ${c?'style="fill:#1d0d00"':''}>${t}</text>`;
const ln=(a,b,c,d,s)=>`<path d="M${a} ${b}L${c} ${d}" stroke="${s||W}" stroke-width="${s?5:2.5}" fill="none"/>`;
const tx=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
const fig=(h,s,l)=>`<div class="fig"><svg viewBox="0 0 400 ${h}" role="img" aria-label="${l}">${s}</svg></div>`;
const two=(a,b,t,u)=>fig(130,ln(100,65,300,65,H)+sw(70,65,a)+sw(330,65,b)+tx(200,45,t)+tx(200,95,u||''),`${a} connected to ${b}: ${t}`);
const row=a=>fig(100,a.map((_,i)=>i?ln(50+300*(i-1)/(a.length-1),50,50+300*i/(a.length-1),50,H):'').join('')+a.map((t,i)=>sw(50+300*i/(a.length-1),50,t)).join(''),a.join(' to '));
const cli=s=>`<pre>${s.replace(/</g,'&lt;')}</pre>`;
const tbl=r=>`<div class="scroll"><table><thead><tr>${r[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// Serbian texts. sr(id,{n,c:[[title,html,extra?]],w,q:[[question,[options],why]],k:[title,...instructions]}). "@" is replaced by the command blocks of the English card.
const SR={},sr=(id,o)=>{SR[id]=o};
const t=s=>tbl(s.split('\n').map(r=>r.split('|')));
// Level 2: d(base id, [EN name, SR name], cards, cases). Card: [EN title, EN html, SR title, SR html, shared extra]. Case: [shared output, EN [question, options, why], SR [same]]
const d=(b,n,c,q,suf='_d',lvl=2)=>{const x=L.find(l=>l.id==b),id=b+suf;
 L.push({ch:x.ch,id,lvl,n:n[0],x:x.x,v:x.v,r:x.r,c:c.map(k=>[k[0],k[1],k[4]]),q:q.map(k=>[...k[1],k[0]?cli(k[0]):''])});
 SR[id]={n:n[1],c:c.map(k=>[k[2],k[3]]),q:q.map(k=>k[2])}};
// "How it really works": same shape as d, shown between the basic lessons and Level 2
const u=(b,n,c,q)=>d(b,n,c,q,'_u',1.5);

// "More from the chapter": same shape, plus an optional lab [[EN title, SR title], host, [EN step, SR step, command], ...]
const g=(b,n,c,q,k)=>{d(b,n,c,q,'_g',1.2);if(k){const l=L[L.length-1];l.k=[k[0][0],k[1],...k.slice(2).map(s=>s[0]+'|'+s[2])];SR[l.id].k=[k[0][1],...k.slice(2).map(s=>s[1])]}};
