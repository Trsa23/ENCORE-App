// Drawings in one style: gray housings, dark petrol, gold pins, orange cables, green lamp.
// Every label may be "English|Serbian". PIC[lesson][card number from 0] = () => svg
var LANG='en';
const PIC={};
const pick=s=>{const a=String(s).split('|');return a.length>1&&LANG=='sr'?a[1]:a[0]};
const G='#8c9b99',GL='#c9d3d1',D='#132c2e',DP='#0d3b3f',O='#ff7a1a',AU='#d9b24a',GN='#2fbf6b',RD='#d8432f';
const COL={slow:RD,hot:O,gold:AU,green:GN,red:RD,dim:G};
const still=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return true}};
const tt=(x,y,s,o={})=>`<text x="${x}" y="${y}" style="font-size:${o.z||15}px;text-anchor:${o.a||'middle'};${o.f?`fill:${o.f};`:''}${o.h?'paint-order:stroke;stroke:var(--tint);stroke-width:5px;stroke-linejoin:round;':''}">${pick(s)}</text>`;
const svg=(h,s,alt)=>`<div class="fig pic"><svg viewBox="0 -8 400 ${h+8}" role="img" aria-label="${pick(alt||'Diagram|Crtež')}">${s}</svg></div>`;
const box=(x,y,w,h,r,f,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="2"`:''}/>`;
// device icons, drawn around 0,0
const lamp=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="3" fill="${c||'#3dff86'}"/>`;
const rj=(x,y)=>`<path d="M${x} ${y+9}V${y+3}H${x+2.5}V${y}H${x+7.5}V${y+3}H${x+10}V${y+9}Z" fill="${D}"/><path d="M${x+3} ${y+9}v-2.5M${x+5} ${y+9}v-2.5M${x+7} ${y+9}v-2.5" stroke="${AU}" stroke-width="1"/>`;
const face=(w,h,off)=>box(-w/2,-h/2+4,w,h,5,'#5d6c6a')+box(-w/2,-h/2,w,h,5,off?'#a9b2b1':G)+box(-w/2,-h/2,w,4,2,GL);
const DEV={
 sw:o=>face(72,28,o)+[-22,-9,4,17].map(x=>rj(x,-3)).join('')+lamp(-29,2,o&&RD),
 l3:o=>face(72,34,o)+[-22,-9,4,17].map(x=>rj(x,2)).join('')+lamp(-29,7,o&&RD)+`<path d="M-24 -7H-6M-10 -10l4 3l-4 3M24 -7H6M10 -10l-4 3l4 3" stroke="${D}" stroke-width="2.2" fill="none"/>`,
 rt:o=>`<path d="M-28 -8V10A28 10 0 0 0 28 10V-8Z" fill="#5d6c6a"/><ellipse cx="0" cy="-8" rx="28" ry="11" fill="${o?'#a9b2b1':G}"/><path d="M-18 -8H-5M-9 -11l4 3l-4 3M18 -8H5M9 -11l-4 3l4 3M0 -11V-17M0 -5V1" stroke="${D}" stroke-width="2.4" fill="none"/>`+lamp(-19,7,o&&RD)+rj(2,5)+rj(-10,6),
 pc:o=>box(-22,-19,44,29,4,G)+box(-18,-15,36,21,2,o?'#46585a':D)+`<path d="M-13 -9H4M-13 -4H-2" stroke="${o?G:'#3dff86'}" stroke-width="2"/><path d="M-5 10H5L8 17H-8Z" fill="#5d6c6a"/>`+box(-13,16,26,4,2,G),
 srv:o=>box(-17,-22,34,44,4,'#5d6c6a')+[-19,-6,7].map(y=>box(-14,y,28,11,2,o?'#a9b2b1':G)+`<path d="M-10 ${y+5.5}H4" stroke="${D}" stroke-width="2"/>`+lamp(9,y+5.5,o&&RD)).join(''),
 fw:()=>box(-25,-19,50,38,3,D)+[[-23,-17,21],[0,-17,23],[-23,-5,12],[-9,-5,20],[13,-5,10],[-23,7,21],[0,7,23]].map(([x,y,w])=>box(x,y,w,10,1.5,O)).join(''),
 cloud:()=>`<path d="M-30 16A15 15 0 0 1 -29 -12A21 21 0 0 1 10 -19A17 17 0 0 1 33 -4A11 11 0 0 1 31 16Z" fill="${GL}" stroke="${G}" stroke-width="3"/>`,
 cam:()=>box(-22,-12,34,20,5,G)+`<circle cx="-7" cy="-2" r="6.5" fill="${D}"/><circle cx="-7" cy="-2" r="2.5" fill="${O}"/><path d="M12 -6L22 -11V7L12 2Z" fill="#5d6c6a"/>`+box(-9,8,8,10,1,'#5d6c6a'),
 tel:()=>box(-17,-17,34,34,5,G)+box(-5,-12,17,11,2,D)+box(-13,-13,6,26,3,'#5d6c6a')+[0,5,10].map(x=>box(x-3,4,3.5,3,1,D)+box(x-3,9,3.5,3,1,D)).join(''),
 usr:()=>`<circle cx="0" cy="-10" r="9" fill="${G}"/><path d="M-17 17A17 17 0 0 1 17 17Z" fill="${G}"/>`,
 ctl:()=>box(-27,-19,54,38,6,DP)+box(-22,-14,44,28,3,D)+`<path d="M-17 7L-8 -2L0 4L15 -9" stroke="${O}" stroke-width="3" fill="none"/>`,
 non:()=>''};
const HH={sw:20,l3:23,rt:22,pc:22,srv:25,fw:22,cloud:19,cam:20,tel:20,usr:19,ctl:22,non:0};
const dev=([t,x,y,l,o={}])=>`<g transform="translate(${x} ${y})">${DEV[t](o.off)}</g>${o.in?tt(x,y+5,o.in,{z:14,f:t=='cloud'?D:'#fff'}):''}${l?String(pick(l)).split(' / ').map((s,i)=>tt(x,o.up?y-HH[t]-5:y+HH[t]+14+i*16,s,{h:1,f:o.c&&COL[o.c]})).join(''):''}`;
const env=(c)=>box(-11,-8,22,16,2.5,c||O,'#fff')+`<path d="M-10 -7L0 2L10 -7" stroke="#fff" stroke-width="2" fill="none"/>`;
// a packet that travels along points
const pk=(pts,c,o={})=>{const p='M'+pts.map(q=>q.join(' ')).join('L');if(still()){const a=pts[0],b=pts[1];return`<g transform="translate(${(a[0]+b[0])/2} ${(a[1]+b[1])/2})">${env(COL[c])}</g>`}
 return`<g>${env(COL[c])}<animateMotion dur="${o.d||3.5}s" begin="${-(o.b||0)}s" repeatCount="indefinite" path="${p}" calcMode="linear"/></g>`};
const cab=(x1,y1,x2,y2,s='',l,p={})=>{const mx=x1+(x2-x1)*(p.t??.5)+(p.dx||0),my=y1+(y2-y1)*(p.t??.5)+(p.dy??-9);const c=s=='blk'?G:COL[s]||'var(--ink)',XX=x1+(x2-x1)*(p.xt??.5),XY=y1+(y2-y1)*(p.xt??.5);
 return`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${s=='hot'||s=='gold'||s=='green'?5:3}" ${s=='blk'||s=='dash'||s=='dim'?'stroke-dasharray="7 6"':''} stroke-linecap="round" fill="none"/>${s=='blk'||s=='red'?`<path d="M${XX-9} ${XY-9}l18 18m0 -18l-18 18" stroke="${RD}" stroke-width="5" stroke-linecap="round"/>`:''}`+(l?['LBL',tt(mx,my,l,{h:1,z:14})].join(''):'')};
// network: nodes [type,x,y,label,opts], links [from,to,style,label,opts], packets [[node...],color,opts], extra svg
// port names: a small frame on the cable, right next to the device that owns the port. PRT[link number]=[name at the first end, name at the second end, changed link options]
let PRT=null;
const WW={sw:36,l3:36,rt:28,pc:22,srv:17,fw:25,cloud:34,cam:22,tel:17,usr:17,ctl:27,non:4};
const port=(A,B,ox,oy,qx,qy,n)=>{const x1=A[1]+ox,y1=A[2]+oy,x2=B[1]+qx,y2=B[2]+qy,l=Math.hypot(x2-x1,y2-y1)||1,u=(x2-x1)/l,v=(y2-y1)/l,w=n.length*6.7+8,up=A[4]?.up,H=(HH[A[0]]||0)+4+(A[3]&&Math.abs(v)>.25&&(v>0)==!up?18*Math.min(1,Math.abs(v)*1.6):0);
 const W=(WW[A[0]]||20)-Math.abs(ox),d=Math.min(Math.abs(u)>.01?(W+w/2+3)/Math.abs(u):1e9,Math.abs(v)>.01?(H+8-Math.abs(oy))/Math.abs(v):1e9),x=x1+u*d,y=y1+v*d;
 return`<g class="port"><rect x="${x-w/2}" y="${y-8}" width="${w}" height="16" rx="4" fill="var(--tint)" stroke="${G}" stroke-width="1.5"/>${tt(x,y+4.5,n,{z:12})}</g>`};
const net=(h,N,K=[],P=[],x='',alt)=>{const R=PRT;PRT=null;if(R)K=K.map((k,i)=>R[i]?.[2]?[k[0],k[1],k[2],R[i][2].l??k[3],{...k[4],...R[i][2]}]:k);K=K.map((k,i)=>{const q=R?.[i]||[k[4]?.pa,k[4]?.pb];return q[0]||q[1]?[k[0],k[1],k[2],k[3],{dy:-14,xt:q[0]&&q[1]?.5:q[0]?.68:.32,...k[4]}]:k});const L1=K.map(([a,b,s,l,o={}])=>cab(N[a][1]+(o.ax||0),N[a][2]+(o.ay||0),N[b][1]+(o.bx||0),N[b][2]+(o.by||0),s,l,o)),lines=L1.map(s=>s.split('LBL')[0]).join(''),lab=L1.map(s=>s.split('LBL')[1]||'').join('');
 const pl=K.map(([a,b,s,l,o={}],i)=>{const q=R?.[i]||[o.pa,o.pb],A=N[a],B=N[b],c=[o.ax||0,o.ay||0],e=[o.bx||0,o.by||0];return(q[0]?port(A,B,...c,...e,q[0]):'')+(q[1]?port(B,A,...e,...c,q[1]):'')}).join('');
 return svg(h,(x.under||'')+lines+P.map(([p,c,o])=>pk(p.map(i=>Array.isArray(i)?i:[N[i][1],N[i][2]]),c,o)).join('')+N.map(dev).join('')+lab+pl+(typeof x=='string'?x:x.over||''),alt)};
const zone=(x,y,w,h,l,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${COL[c]||G}" fill-opacity=".13" stroke="${COL[c]||G}" stroke-width="2.5"/>${l?tt(x+w/2,y+18,l,{z:15}):''}`;
const tag=(x,y,s,c,w)=>{const t=pick(s);w=w||t.length*8+16;return box(x-w/2,y-12,w,24,6,COL[c]||DP)+tt(x,y+5,s,{z:14,f:c&&c!='red'&&c!='dim'?'#1d0d00':'#fff'})};
// conversation: actors [type,label], messages [from,to,text,color]
const seq=(A,M,alt)=>{const n=A.length,X=i=>n==1?200:62+276*i/(n-1),h=84+M.length*36;return svg(h,A.map((a,i)=>`<path d="M${X(i)} 66V${h-6}" stroke="${G}" stroke-width="2" stroke-dasharray="3 5"/>`+dev([a[0],X(i),28,a[1]])).join('')+M.map(([a,b,s,c],i)=>{const y=100+i*36,x1=X(a),x2=X(b),k=x2>x1?1:-1,co=COL[c]||DP;return`<path d="M${x1+4*k} ${y}H${x2-12*k}" stroke="${c?co:'var(--ink)'}" stroke-width="3.5"/><path d="M${x2-3*k} ${y}l${-12*k} -7v14z" fill="${c?co:'var(--ink)'}"/>`+tt((x1+x2)/2,y-7,s,{h:1,z:14})}).join(''),alt)};
// packet anatomy: rows [title, [[label,width,color]...]]
const pkt=(R,alt)=>svg(R.length*66+4,R.map(([t,S],i)=>{const y=i*66+24,sum=S.reduce((a,s)=>a+s[1],0);let x=8;return tt(8,y-7,t,{a:'start',z:14})+S.map(([l,w,c])=>{const W=384*w/sum,r=box(x,y,W-3,34,4,COL[c]||(c=='d'?DP:G))+tt(x+W/2-1.5,y+22,l,{z:13,f:c=='d'?'#fff':'#10292b'});x+=W;return r}).join('')}).join(''),alt);
// bars [label,value 0-100,text,color]
const bars=(R,alt)=>{const k=Math.min(2.05,...R.map(([l,v,s])=>(268-pick(s).length*8.3)/Math.max(v,1)));return svg(R.length*40+6,R.map(([l,v,s,c],i)=>{const y=i*40+4;return tt(108,y+22,l,{a:'end'})+box(118,y+4,Math.max(v*k,6),26,4,COL[c]||G)+tt(126+Math.max(v*k,6),y+22,s,{a:'start',z:14})}).join(''),alt)};
// layered stacks [title,[[label,color]...]]
const stack=(C,alt)=>{const m=Math.max(...C.map(c=>c[1].length)),w=384/C.length;return svg(m*38+30,C.map(([t,S],i)=>{const x=8+i*w;return tt(x+w/2-4,m*38+22,t)+S.map(([l,c],j)=>box(x,(m-S.length+j)*38+2,w-10,34,5,COL[c]||(c=='d'?DP:G))+tt(x+w/2-5,(m-S.length+j)*38+24,l,{z:14,f:c=='d'?'#fff':'#10292b'})).join('')}).join(''),alt)};
// decision path: vertical steps [text,color,side note]
const flow=(S,alt)=>svg(S.length*50-8,S.map(([s,c,n],i)=>{const y=i*50+2;return(i?`<path d="M120 ${y-16}V${y-3}M113 ${y-9}l7 8l7 -8" stroke="var(--ink)" stroke-width="3" fill="none"/>`:'')+box(8,y,224,32,6,COL[c]||(c=='d'?DP:G))+tt(120,y+21,s,{z:14,f:c&&c!='red'&&c!='d'?'#1d0d00':c?'#fff':'#10292b'})+(n?tt(242,y+21,n,{a:'start',z:14}):'')}).join(''),alt);
