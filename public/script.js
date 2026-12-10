
{
/* صور كل لعبة تُحمَّل عند اختيارها فقط (data/*.js)، وتُربط بالأسئلة عبر att */
const KD=window.KHAMMIN_DATA=window.KHAMMIN_DATA||{},ATT={};const att=(m,f)=>(ATT[m]=ATT[m]||[]).push(f);
const noImg=q=>!!(q.ph&&!q.img&&!q.hi);// سؤال ينتظر صورة (hi = له صورة لم تُحمَّل بعد)
/* ============ أدوات الرسم ============ */
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const pick=a=>a[Math.floor(rnd()*a.length)];
const R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const E=(x,y,rx,ry,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const L=(a,b,c,d,s,w=2,o='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${o}/>`;
const G=(t,i)=>`<g transform="${t}">${i}</g>`;
const S=(d,s,w=2)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sh=(x,y,rx)=>E(x,y,rx,rx*.16,'#000','opacity=".45" filter="url(#bl)"');
const op=o=>`opacity="${o}"`;
const DEFS=`<defs>
<radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="wsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
<linearGradient id="cyl" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".38" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="steel" x1="0" x2="1"><stop offset="0" stop-color="#6d7680"/><stop offset=".45" stop-color="#e6eaee"/><stop offset="1" stop-color="#7a838c"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="fire" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#fff3b0"/><stop offset=".35" stop-color="#ffb02e"/><stop offset=".75" stop-color="#e2420f"/><stop offset="1" stop-color="#3a0a00"/></radialGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ff8a00" stop-opacity="0"/></radialGradient>
<linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#a87416"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#b07a18"/></linearGradient>
<radialGradient id="lite" cx=".5" cy=".25" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#888"/><stop offset="1" stop-color="#000"/></radialGradient>
<linearGradient id="ao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".55" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79563"/><stop offset="1" stop-color="#8e5f36"/></linearGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c6fa8"/><stop offset=".6" stop-color="#2f9bc9"/><stop offset="1" stop-color="#7fd0dc"/></linearGradient>
<filter id="bl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="bl2"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
<pattern id="brick" width="32" height="16" patternUnits="userSpaceOnUse"><rect width="32" height="16" fill="#9a5f42"/><path d="M0 .5H32M0 8.5H32M16 0V8M.5 8V16M31.5 8V16" stroke="#5e3726" stroke-width="1.4"/></pattern>
<pattern id="tile" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#eef0ee"/><path d="M0 .5H18M.5 0V18" stroke="#c4cbc8"/></pattern>
<pattern id="plank" width="40" height="250" patternUnits="userSpaceOnUse"><rect width="40" height="250" fill="#9b6b40"/><path d="M.5 0V250M20.5 0V250" stroke="#6a4424"/></pattern>
<pattern id="peg" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#c9a575"/><circle cx="6" cy="6" r="1.3" fill="#6b5030"/></pattern>
<pattern id="stars" width="90" height="70" patternUnits="userSpaceOnUse"><circle cx="10" cy="12" r=".9" fill="#fff"/><circle cx="45" cy="30" r="1.3" fill="#fff"/><circle cx="72" cy="8" r=".7" fill="#cde"/><circle cx="25" cy="55" r=".8" fill="#fff"/><circle cx="66" cy="58" r=".6" fill="#fff"/><circle cx="84" cy="38" r="1" fill="#fff"/></pattern>
</defs>`;
let uid=0;const svg=b=>{const u=++uid;return `<svg direction="ltr" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${DEFS}${b}<rect width="400" height="250" fill="url(#lite)" style="mix-blend-mode:soft-light" opacity=".55"/><rect width="400" height="250" filter="url(#gr)" opacity=".07" style="mix-blend-mode:overlay"/><rect width="400" height="250" fill="url(#vg)"/></svg>`.replace(/id="([^"]+)"/g,`id="$1_${u}"`).replace(/url\(#([^)]+)\)/g,`url(#$1_${u})`)};
const room=(wall,fa,fb,h=165)=>`<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${fa}"/><stop offset="1" stop-color="${fb}"/></linearGradient>`+R(0,0,400,h,wall)+R(0,0,400,h,'url(#wsh)')+R(0,h,400,250-h,'url(#fl)')+floorLines(h)+R(0,h-16,400,30,'url(#ao)')+L(0,h,400,h,'#000',1.5,op(.35))+P(`M150 0H250L310 ${h}H90Z`,'url(#beam)',op(.6));
function floorLines(h){let s='';for(let x=-600;x<=1000;x+=55)s+=L(200+(x-200)*.28,h,x,250,'#000',.8,op(.09));for(let k=1;k<6;k++){const y=h+(250-h)*(k*k)/36;s+=L(0,y,400,y,'#000',.8,op(.07))}return s+E(200,h+(250-h)*.55,150,14,'#fff','opacity=".07" filter="url(#bl2)"')}
const sky=(a,b,h=250)=>`<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`+R(0,0,400,h,'url(#sk)');
const win=(x,y,w,h,s,fr='#e8e2d6')=>R(x,y,w,h,s)+R(x,y,w,h,'url(#glass)')+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${fr}" stroke-width="4"/>`+L(x+w/2,y,x+w/2,y+h,fr,3)+L(x,y+h/2,x+w,y+h/2,fr,3);
const goods=(x,y,w,pal,kind='box')=>{let s='',xx=x+2;while(xx<x+w-7){const c=pick(pal);
 if(kind=='can'){s+=R(xx,y-12,8,12,c,'rx="1"')+R(xx,y-9,8,4,'#fff',op(.45))+R(xx,y-12,8,12,'url(#cyl)');xx+=9;continue}
 if(kind=='book'){const h=14+rnd()*9,bw=3+rnd()*3.5;s+=R(xx,y-h,bw,h,c)+R(xx,y-h+3,bw,1.2,'#fff',op(.35));xx+=bw+.5;continue}
 if(kind=='jar'){s+=R(xx,y-13,10,13,c,'rx="2"')+R(xx,y-15,10,3,'#8a6a3a')+R(xx,y-13,10,13,'url(#cyl)','rx="2"');xx+=12;continue}
 const bw=Math.min(6+rnd()*9,x+w-xx-2),bh=8+rnd()*12;
 if(kind=='bottle')s+=R(xx,y-bh,bw,bh,c,'rx="1.5"')+R(xx+bw*.3,y-bh-4,bw*.4,4,c)+R(xx,y-bh,bw,bh,'url(#cyl)','rx="1.5"');
 else s+=R(xx,y-bh,bw,bh,c)+R(xx,y-bh,bw,2.5,'#fff',op(.35))+R(xx+bw*.2,y-bh*.6,bw*.6,2,'#000',op(.15));
 xx+=bw+1.5}return s};
const shelves=(x,y,w,h,n,wood,fill)=>{let s=R(x-3,y,w+6,h,wood)+R(x,y+3,w,h-3,'#000',op(.3));for(let i=1;i<=n;i++){const sy=y+h*i/n;s+=fill(sy-3,i)+R(x-3,sy-3,w+6,4,wood)+R(x-3,sy-3,w+6,1.2,'#fff',op(.25))+R(x,sy+1,w,5,'#000',op(.22))}return s+R(x-3,y,4,h,'#000',op(.15))};
const cloud=(x,y,k=1)=>G(`translate(${x} ${y}) scale(${k})`,E(0,0,22,8,'#fff',op(.9))+E(-12,-4,12,8,'#fff',op(.9))+E(8,-7,13,10,'#fff',op(.9)));
const fish=(x,y,c,k=1)=>G(`translate(${x} ${y}) scale(${k})`,E(0,0,12,5,c)+P('M10 0l7-5v10z',c)+C(-7,-1,1.2,'#111'));
const clock=(x,y,r,f='#f6efe0',rim='#6b4a2c',t=0)=>C(x,y,r+3,rim)+C(x,y,r,f)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return C(x+Math.sin(a)*r*.8,y-Math.cos(a)*r*.8,r*.06,'#333')}).join('')+L(x,y,x+Math.sin(t)*r*.5,y-Math.cos(t)*r*.5,'#222',r*.09)+L(x,y,x+Math.sin(t*3+1)*r*.75,y-Math.cos(t*3+1)*r*.75,'#222',r*.05);

/* ============ المشاهد ============ */
let vid=0;
const lamp=(x,l,c='#2a2a2a')=>L(x,0,x,l,'#333',1)+E(x,l+46,46,34,'url(#glow)',op(.28))+P(`M${x-13} ${l+11}L${x-5} ${l}H${x+5}L${x+13} ${l+11}Z`,c)+E(x,l+11,13,2.6,'#fff3c0');
const table=(x1,x2,y,d=12,top='url(#wood)',edge='#7a5230')=>sh((x1+x2)/2,246,(x2-x1)/2+12)+R(x1-4,y+d+6,9,246-y-d-6,edge)+R(x2-5,y+d+6,9,246-y-d-6,edge)+R(x1-4,y+d+6,9,246-y-d-6,'url(#cyl)',op(.6))+R(x2-5,y+d+6,9,246-y-d-6,'url(#cyl)',op(.6))+P(`M${x1+6} ${y}H${x2-6}L${x2+8} ${y+d}H${x1-8}Z`,top)+P(`M${x1+6} ${y}H${x2-6}L${x2-4} ${y+2}H${x1+4}Z`,'#fff',op(.18))+R(x1-8,y+d,x2-x1+16,6,edge);
const plant=(x,y,k=1)=>sh(x,y+1,12*k)+G(`translate(${x} ${y}) scale(${k})`,P('M-9 0h18l3-18h-24z','#b8673a')+R(-12,-20,24,4,'#c97a48')+[[-14,-38,-30],[0,-46,0],[13,-36,30],[-8,-30,-50],[9,-28,45],[2,-34,15]].map(([a,b,r])=>E(a,b,5,13,pick(['#2f7a3a','#3f8f45','#2a6a33']),`transform="rotate(${r} ${a} ${b})"`)).join(''));
const pic=(x,y,w,h,inner,fr='#5a3a20')=>R(x-3,y-3,w+6,h+6,fr)+R(x,y,w,h,'#efe8d6')+inner+R(x,y,w,h,'url(#glass)',op(.6));
const view=(x,y,w,h,kind)=>{const id='cv'+(++vid);let v=`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">`;
 v+=`<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${kind=='night'?'#0a1430':'#8cc8ee'}"/><stop offset="1" stop-color="${kind=='night'?'#24345e':'#e8f5fb'}"/></linearGradient>`+R(x,y,w,h,`url(#${id}s)`);
 if(kind=='street'){for(let k=0;k<6;k++){const bh=h*.4+((k*37)%20);v+=R(x+k*w/6,y+h-bh,w/6-2,bh,pick(['#d9c8a8','#c8b190','#e0d4bc','#bfae92']))+[0,1].map(r=>R(x+k*w/6+4,y+h-bh+6+r*12,5,6,'#7a8fa3')).join('')}v+=R(x,y+h-6,w,6,'#8e8e86')}
 if(kind=='trees'){v+=R(x,y+h*.7,w,h*.3,'#7fae5a');for(let k=0;k<4;k++){const tx=x+10+k*w/4;v+=R(tx-2,y+h*.45,4,h*.3,'#6b4a2c')+C(tx,y+h*.42,w/9,pick(['#4f8f3f','#5fa04a','#3f7f36']))+C(tx-6,y+h*.48,w/12,'#5fa04a')}}
 if(kind=='night'){v+=R(x,y,w,h,'url(#stars)')}
 return v+`</g>`+R(x,y,w,h,'url(#glass)')};
const window2=(x,y,w,h,kind,fr='#f4f4f2')=>view(x,y,w,h,kind)+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${fr}" stroke-width="4"/>`+L(x+w/2,y,x+w/2,y+h,fr,3)+L(x,y+h/2,x+w,y+h/2,fr,2.5)+R(x-6,y+h,w+12,5,fr)+P(`M${x} ${y+h+5}h${w}l${w*.3} 40h-${w*1.6}z`,'#fff',op(.08));
const bolt=(x,y,w,h,c)=>R(x,y,w,h,c,'rx="2"')+R(x,y,w,3,'#fff',op(.3))+R(x,y+h-3,w,3,'#000',op(.2))+L(x+w*.7,y+2,x+w*.7,y+h-2,'#000',.6,op(.25));
const tank=(x,y,hh,c='#d9dde0')=>R(x,y,13,hh,c,'rx="6"')+R(x,y,13,hh,'url(#cyl)','rx="6"')+R(x+4,y-6,5,7,'#2a2a2a')+R(x,y+hh*.35,13,4,'#e0b000',op(.85));
const steam=(x,y)=>`<g filter="url(#bl2)" opacity=".55">${E(x,y,10,14,'#fff')+E(x+6,y-18,12,14,'#fff')+E(x-4,y-34,14,12,'#fff')}</g>`;
const bowl=(x,y,w,c)=>E(x,y,w,w*.3,'#e8eaec')+E(x,y-1,w*.82,w*.2,c)+E(x,y+w*.15,w*.9,w*.18,'#000',op(.12));
const crate=(x,y,w,h,fill)=>sh(x+w/2,y+h+2,w*.6)+fill+R(x,y,w,h,'#a8794a')+L(x,y+h/2,x+w,y+h/2,'#7a5232',2)+R(x,y,w,3,'#c89a64')+L(x+3,y,x+3,y+h,'#7a5232',1.5)+L(x+w-3,y,x+w-3,y+h,'#7a5232',1.5);
const sack=(x,y,w,h,c,grain)=>sh(x+w/2,y+h,w*.7)+P(`M${x} ${y+h}q-4-${h*.6} 4-${h}h${w-8}q8 ${h*.4} 4 ${h}z`,c)+E(x+w/2,y,w/2,4,grain)+P(`M${x+4} ${y}q${w/2-4} 6 ${w-8} 0`,'#000','opacity=".15"')+L(x+4,y+h*.5,x+w-4,y+h*.5,'#000',.6,op(.15));

const SC={
upholster(){let s=room('url(#brick)','#7a6250','#3b2d22',158)+window2(150,16,90,66,'street','#e6dcc6')+lamp(300,24,'#4a3a2a');
 s+=pic(256,26,40,30,R(262,32,28,18,'#a9c4d4')+R(262,44,28,6,'#6b4628'));
 s+=R(338,20,58,140,'#5a3a22')+[0,1,2,3].map(r=>R(338,52+r*34,58,4,'#7a5232')+[0,1,2,3,4].map(c=>bolt(341+c*11,26+r*34,10,26,pick(['#8e2b2b','#d8cdb4','#2f3f5e','#b89a6a','#6e2f45','#4f6b5a']))).join('')).join('');
 ['#8e2b2b','#d8cdb4','#5d6b78','#2f3f5e','#b89a6a','#6e2f45','#9aa39a'].forEach((c,i)=>{const x=8+i*17,h=150-((i*37)%30);s+=G(`rotate(${-7+i*1.6} ${x+8} 238)`,R(x,238-h,16,h,c,'rx="8"')+(i%2?[1,2,3,4,5,6].map(k=>L(x+2,238-h+k*h/7,x+14,238-h+k*h/7,'#fff',1,op(.25))).join(''):'')+R(x,238-h,16,h,'url(#cyl)','rx="8"')+E(x+8,238-h+5,6,3,'#000',op(.3)))});
 s+=sh(204,214,34)+R(176,198,62,16,'#f2ecdc')+R(180,184,54,14,'#e6dcc6')+R(186,172,44,12,'#f6f1e4')+R(176,198,62,16,'url(#cyl)',op(.15));
 s+=sh(300,236,64)+R(258,206,6,28,'#4a2f1a')+R(336,206,6,28,'#4a2f1a')+P('M262 116Q300 98 338 116L340 190H260Z','#a9c4d4')+[[280,132],[300,128],[320,132],[290,152],[310,152]].map(([a,b])=>C(a,b,2,'#7f9cae')+S(`M${a} ${b}l-8 -6M${a} ${b}l8 -6`,'#93b1c3',1)).join('')+P('M262 116Q300 98 338 116V126Q300 110 262 126Z','#fff',op(.3))+R(250,176,100,32,'#9bb8c9','rx="8"')+R(250,176,100,32,'url(#cyl)','rx="8" opacity=".35"')+R(244,146,18,62,'#6b4628','rx="6"')+R(338,146,18,62,'#6b4628','rx="6"')+R(262,178,76,8,'#fff','opacity=".2" rx="4"');
 s+=`<g stroke="#b48a5a" stroke-width="4" fill="none" stroke-linecap="round"><path d="M366 168V236M394 168V236M366 200H394M366 182H394"/></g>`;
 s+=table(120,240,212,8,'url(#wood)')+C(146,210,4,'none','stroke="#ccc" stroke-width="2"')+C(156,210,4,'none','stroke="#ccc" stroke-width="2"')+L(149,207,176,198,'#ddd',2)+L(153,207,174,201,'#ddd',2)+R(188,202,20,10,'#c9b48a','rx="4"')+R(214,200,18,10,'#c83030','rx="2"')+R(216,196,10,5,'#333')+L(226,210,238,204,'#7a5232',3);
 for(let k=0;k<8;k++)s+=P(`M${60+rnd()*300} ${238+rnd()*8}l6-2l3 4z`,pick(['#8e2b2b','#d8cdb4','#2f3f5e']),op(.8));return s},
pharmacy(){let s=room('#eef2f4','#e4e8ea','#aab2b7',172)+R(0,0,400,8,'#fff');[60,200,340].forEach(x=>s+=R(x-30,8,60,4,'#fff')+E(x,16,46,8,'#fff',op(.6)));
 const pal=['#ffffff','#e3f1fb','#2f7fd1','#4caf7a','#f0f0f0','#e74c3c','#f6c445','#9ad0f5','#ffffff'];
 s+=shelves(10,26,96,186,6,'#e7d2b4',sy=>goods(10,sy,96,pal))+shelves(294,26,96,186,6,'#e7d2b4',sy=>goods(294,sy,96,pal,rnd()>.5?'bottle':'box'));
 s+=R(122,24,156,24,'#2f8a5a','rx="3"')+P('M194 30h12v6h6v12h-6v6h-12v-6h-6v-12h6z','#fff',op(.0))+R(132,32,136,8,'#fff',op(.18));
 s+=shelves(124,56,152,84,3,'#e7d2b4',sy=>goods(124,sy,152,pal,'bottle'));
 s+=R(118,164,164,58,'#fbfcfd')+R(118,164,164,58,'url(#cyl)',op(.08))+R(114,158,172,8,'#dfe6ea')+R(124,174,152,20,'#cfe6f2',op(.6))+R(124,174,152,20,'url(#glass)')+[0,1,2,3,4,5,6].map(k=>R(130+k*21,180,14,10,pick(pal))).join('')+[0,1,2].map(k=>R(124+k*52,198,48,20,'#eef2f4','stroke="#d6dde1"')+R(142+k*52,206,12,3,'#bfc8cc')).join('');
 s+=R(130,140,30,16,'#333','rx="2"')+R(134,143,22,7,'#3a7')+R(128,154,34,4,'#555')+R(170,146,26,10,'#cfd6db','rx="2"')+R(168,142,30,4,'#fff')+P('M205 147h20l-3 11h-14z','#fff','stroke="#c8d0d4"')+L(219,148,227,134,'#bbb',3)+P('M240 128h8v10l10 18h-28l10-18z','#d7f1fb','stroke="#9bb" stroke-width="1"')+P('M233 152h22l2 4h-26z','#4aa3df')+R(262,146,14,12,'#fff')+R(262,146,14,4,'#e74c3c');
 s+=E(200,236,120,8,'#fff',op(.35));return s},
grocer(){let s=R(0,0,400,250,'#cbb79a');for(let y=0;y<232;y+=18)for(let x=(y/18%2)*20-20;x<400;x+=40)s+=R(x+1,y+1,38,16,pick(['#bfa985','#c9b48f','#b39c78','#d1bf9c']),op(.85));
 s+=R(0,0,400,250,'url(#wsh)')+R(96,30,208,202,'#24190f')+lamp(200,30,'#2a2a2a').replace('L(200,0','L(200,30')+shelves(106,40,188,130,4,'#6b4a2c',sy=>goods(106,sy,188,['#c8a165','#8a6b45','#d9c39a','#a2412f','#e0d6c2','#5b6b3a','#d06a2c'],rnd()>.4?'can':'jar'));
 for(let i=0;i<6;i++)s+=L(122+i*31,30,122+i*31,46,'#7a5a3a',1)+C(122+i*31,51,5,'#efe7d4')+C(117+i*31,57,4,'#e6dcc4')+C(127+i*31,57,4,'#f3ecdc')+C(122+i*31,62,3.5,'#e9dfc8');
 s+=R(120,170,160,48,'#7b5532')+R(116,164,168,8,'#94683f')+R(130,180,140,30,'#000',op(.18))+R(140,150,26,14,'#b8b0a0','rx="2"')+L(153,150,153,140,'#888',2)+E(153,140,14,3,'#ccc')+R(236,150,30,14,'#e8d9b5')+R(200,154,24,10,'#c33','rx="1"');
 s+=P('M60 8H340L352 30H48Z','#c23b2b')+[0,1,2,3,4,5,6].map(k=>P(`M${60+k*40} 8h20l4 22h-20z`,'#f2e6d0')).join('')+P('M48 30H352V34H48Z','#8a2a1e');
 s+=P('M96 34L58 42V238L96 232Z','#5f8fb0')+P('M66 56h22v70h-22zM66 138h22v86h-22z','#4b7896')+P('M304 34L342 42V238L304 232Z','#5f8fb0')+P('M312 56h22v70h-22zM312 138h22v86h-22z','#4b7896')+R(58,42,38,196,'url(#cyl)',op(.25))+R(304,42,38,196,'url(#cyl)',op(.25));
 s+=R(0,232,400,18,'#8e7c62');for(let k=0;k<20;k++)s+=E(k*21+10,240,9,4,'#7e6c52');
 s+=sack(16,190,34,44,'#d8c49a','#f4f0e6')+sack(54,196,30,38,'#cdb68a','#d9772f')+sack(352,192,34,42,'#d8c49a','#a8522a');
 s+=crate(246,206,58,28,[...Array(10)].map((_,i)=>E(252+(i%5)*12,204-Math.floor(i/5)*6,6,5,i%3?'#b88a55':'#9a6a3a')).join(''))+crate(150,212,50,24,[...Array(8)].map((_,i)=>C(156+(i%4)*12,210-Math.floor(i/4)*6,5.5,'#d6332a')).join(''))+crate(98,214,44,22,[...Array(8)].map((_,i)=>C(104+(i%4)*11,212-Math.floor(i/4)*6,5,'#e8c06a')).join(''));return s},
baker(){let s=room('url(#brick)','#8b6a4c','#4a3624',165)+R(0,0,400,165,'#000',op(.22));
 s+=P('M112 165V88A88 76 0 0 1 288 88V165Z','#7b4a30')+P('M112 165V88A88 76 0 0 1 288 88','none','stroke="#5a3020" stroke-width="5"')+P('M140 165V100A60 52 0 0 1 260 100V165Z','#2a1208')+P('M150 160V108A50 44 0 0 1 250 108V160Z','url(#fire)')+E(200,150,90,40,'url(#glow)',op(.9))+R(104,160,192,8,'#5e3726')+R(176,0,48,30,'#7b4a30');
 for(let i=0;i<3;i++)s+=E(178+i*22,152,9,5,'#c27a2e');
 s+=[18,334].map(x=>R(x,36,52,156,'none','stroke="#999" stroke-width="3"')+[56,84,112,140,168].map(y=>R(x,y,52,3,'#aaa')+E(x+14,y-4,9,4,'#d9a35a')+E(x+36,y-4,9,4,'#c98a3e')).join('')+C(x+6,196,4,'#333')+C(x+46,196,4,'#333')).join('');
 s+=G('rotate(12 96 180)',R(92,60,8,110,'#c99a5e')+E(96,170,16,22,'#c99a5e'));
 s+=table(80,320,180,10,'#d4b083','#a07e54')+E(150,182,40,5,'#fff',op(.55));
 [[110,176,-8],[140,174,-4],[250,175,6]].forEach(([x,y,a])=>s+=G(`rotate(${a} ${x} ${y})`,E(x,y,34,6,'#c98a3e')+E(x,y-2,30,3,'#e3a95a')+L(x-18,y-2,x-12,y-4,'#8a5520',1.5)+L(x-4,y-2,x+2,y-4,'#8a5520',1.5)+L(x+10,y-2,x+16,y-4,'#8a5520',1.5)));
 s+=E(196,176,16,10,'#b8742e')+E(196,173,12,6,'#d99a4a')+E(292,176,13,9,'#c27a2e')+E(292,173,9,5,'#e0a85a')+L(166,186,232,180,'#e2c49a',5)+C(164,186,3,'#a0784a')+C(234,180,3,'#a0784a')+bowl(220,182,14,'#f0e2c4');
 s+=sack(14,200,34,40,'#ece4d2','#fff')+sack(352,204,30,36,'#e6dcc6','#fff')+sh(120,246,26)+P('M96 246l6-26h36l6 26z','#b8874a')+E(120,220,20,4,'#9a6a32')+E(112,218,10,5,'#c98a3e')+E(126,217,9,5,'#d99a4a');return s},
chef(){let s=room('url(#tile)','#8d9499','#4c5257',170)+P('M110 0H290L270 50H130Z','url(#steel)')+R(130,50,140,6,'#555')+E(200,60,70,10,'#fff3c0',op(.3));
 s+=L(20,38,118,38,'#777',3)+[30,52,74,96].map((x,i)=>L(x,38,x,50,'#555',1.5)+C(x,60+i%2*4,9+i%2*3,'#2b2b2b')+C(x,60+i%2*4,6+i%2*2,'#3a3a3a')).join('')+[104,112].map(x=>L(x,38,x,70,'#999',2)+E(x,72,4,3,'#aaa')).join('');
 s+=R(298,38,84,8,'#333')+[0,1,2,3,4,5].map(i=>R(302+i*13,46,4,10,'#444')+P(`M${301+i*13} 56h6l-2 ${22+i%2*6}h-2z`,'url(#steel)')).join('');
 s+=R(20,88,90,6,'#bbb')+[0,1,2,3].map(k=>R(24+k*21,70,16,18,pick(['#e8e8e8','#d8b070','#a8c860','#e06040']),'rx="2"')+R(24+k*21,70,16,18,'url(#cyl)','rx="2" opacity=".4"')).join('');
 s+=R(120,114,160,62,'#3a3f44')+R(116,108,168,8,'url(#steel)')+[0,1,2].map(k=>R(130+k*48,128,40,40,'#2c3135','rx="2"')+C(150+k*48,148,6,'#555')).join('')+[150,250].map(x=>E(x,108,16,3,'#3a7dff',op(.8))+E(x,107,10,2,'#9fd0ff')).join('');
 s+=R(130,80,40,28,'url(#steel)','rx="3"')+E(150,80,20,4,'#aab')+steam(150,66)+R(228,90,44,18,'#2b2b2b','rx="3"')+L(272,96,298,94,'#2b2b2b',4)+P('M234 90q16-8 32 0','#c8702a')+steam(250,76)+R(180,88,24,20,'url(#steel)','rx="2"');
 s+=R(330,70,64,150,'url(#steel)','rx="3"')+L(334,120,390,120,'#888',1.5)+R(384,80,4,30,'#666')+R(384,130,4,30,'#666');
 s+=sh(190,246,160)+R(30,190,290,10,'url(#steel)')+R(38,200,6,46,'#888')+R(306,200,6,46,'#888')+R(38,228,274,4,'#999')+R(46,232,120,10,'#aaa','rx="2"');
 s+=R(70,180,60,10,'#c98a4a','rx="2"')+C(84,180,5,'#e23')+C(96,181,5,'#e23')+L(104,180,128,176,'#ddd',2)+R(124,174,6,6,'#333')+bowl(160,188,16,'#5aa83a')+bowl(200,188,14,'#f2a630')+bowl(240,188,16,'#e23d4a')+C(280,184,6,'#6b3')+C(290,186,5,'#8b2a8a')+E(270,188,8,4,'#f4f0e0');return s},
diver(){let s=room('#e8e4dc','#c9c2b4','#8d8577',162);
 s+=R(118,14,170,140,'#f4f4f2');
 s+=`<linearGradient id="dsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc8ee"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient>`+R(122,18,162,132,'url(#dsk)')+cloud(170,40,.6)+cloud(250,30,.45);
 s+=R(122,86,162,30,'url(#sea)')+R(122,86,162,2,'#bfe6f5')+R(122,116,162,34,'#e8d8b4')+P('M122 116q80 6 162-2v4q-80 6-162 0z','#fff',op(.6));
 s+=[[136,70],[150,78],[268,74]].map(([x,y])=>L(x,116,x+3,y,'#4a3a2a',2)+[0,1,2,3,4].map(k=>S(`M${x+3} ${y}q${-12+k*6} -6 ${-16+k*8} ${4+k%2*3}`,'#2f5a2a',2.5)).join('')).join('')+R(240,96,30,10,'#e8e2d6',op(.8))+R(200,100,16,6,'#e0dace',op(.7));
 s+=R(122,18,162,132,'url(#glass)')+`<rect x="122" y="18" width="162" height="132" fill="none" stroke="#fafafa" stroke-width="5"/>`+L(203,18,203,150,'#fafafa',3)+P('M122 150h162l30 12H92z','#fff',op(.25));
 s+=L(8,30,98,30,'#888',3);for(let k=0;k<5;k++){const x=14+k*17;s+=S(`M${x+6} 30q0-5 4-5`,'#777',1)+P(`M${x} 34h14l2 34-2 70h-5l-1-46-2 46h-5l-2-70z`,k%2?'#1b2026':'#23282f')+R(x+1,46,13,2,k==2?'#1f78b4':'#3a4048')+R(x,34,15,104,'url(#cyl)',op(.5))}
 const tank=(x,y,hh,c='#d9dde0')=>R(x,y,13,hh,c,'rx="6"')+R(x,y,13,hh,'url(#cyl)','rx="6"')+R(x+4,y-6,5,7,'#2a2a2a')+R(x,y+hh*.35,13,4,'#e0b000',op(.85));
 for(let k=0;k<5;k++)s+=tank(300+k*0,0,0).slice(0,0);
 s+=R(292,40,104,4,'#bbb')+R(292,90,104,4,'#bbb');for(let k=0;k<6;k++)s+=tank(296+k*17,8+(k%2)*2,30,'#e6e9eb')+tank(296+k*17,58,30,'#cfd4d8');
 s+=R(330,96,62,60,'#ece8e0')+[0,1,2].map(k=>P(`M${336+k*19} 102h12l2 38h-16z`,k==1?'#e8c400':'#2a2a2a')+P(`M${336+k*19} 140h16l2 12h-20z`,'#111')).join('');
 for(let k=0;k<4;k++)s+=tank(26+k*16,150-k%2*4,74);
 for(let k=0;k<3;k++)s+=tank(350+k*15,172,64,'#c9ced2');
 s+=sh(214,244,130)+P('M86 176H340L356 196H70Z','url(#wood)')+P('M70 196H356V202H70Z','#7a5230')+R(80,202,10,44,'#7a5230')+R(336,202,10,44,'#7a5230')+R(80,202,10,44,'url(#cyl)')+R(336,202,10,44,'url(#cyl)');
 s+=[[96,214,'#2c3440'],[134,218,'#4a5a6a'],[176,214,'#1c2228'],[290,218,'#3a4652']].map(([x,y,c])=>sh(x+18,246,24)+R(x,y,36,28,c,'rx="7"')+R(x+4,y+4,28,8,'#000',op(.25))+L(x+8,y,x+8,y-6,'#111',2)+L(x+28,y,x+28,y-6,'#111',2)+R(x,y,36,28,'url(#cyl)','rx="7" opacity=".5"')).join('');
 s+=[[108,182],[138,186],[230,182]].map(([x,y])=>C(x,y,9,'none','stroke="#1a1a1a" stroke-width="2.5"')+C(x+3,y-2,6,'none','stroke="#333" stroke-width="2"')+C(x,y,2.5,'#555')).join('');
 s+=[[160,180],[180,184],[200,180]].map(([x,y])=>E(x,y,7,4,'#111')+E(x-3,y,2.5,2,'#8fd8e8',op(.8))+E(x+3,y,2.5,2,'#8fd8e8',op(.8))).join('');
 s+=[0,1,2,3,4].map(k=>G(`rotate(${-20+k*6} ${246+k*11} 186)`,P(`M${240+k*11} 186l4-18h9l3 18z`,k%2?'#2a2f36':'#11151a')+P(`M${240+k*11} 186l4-18h9l3 18z`,'#fff',op(.06)))).join('');
 s+=R(300,172,22,14,'#1a1a1a','rx="3"')+C(311,179,5,'#0b2a4a','stroke="#666" stroke-width="1.5"')+L(300,176,290,166,'#888',2)+L(322,176,332,166,'#888',2)+C(290,166,3,'#ddd')+C(332,166,3,'#ddd');
 s+=S('M100 190q30 8 60-2t60 4','#222',2);return s},
carpenter(){let s=room('url(#plank)','#b0916c','#6b5236',160)+window2(296,20,84,64,'trees','#e8d8b8')+lamp(200,14,'#2a2a2a');
 s+=R(100,22,180,90,'url(#peg)')+R(100,22,180,90,'none','stroke="#8a6a40" stroke-width="3"')+P('M118 40h46l-6 22h-40z','#c0c4c8')+R(160,36,14,30,'#8b2b1b','rx="3"')+L(192,35,192,80,'#6b4a2c',5)+R(185,30,14,8,'#555')+[0,1,2,3].map(i=>L(218+i*11,40,218+i*11,68,'#6b4a2c',4)+L(218+i*11,68,218+i*11,80,'#aaa',2)).join('')+C(130,92,10,'none','stroke="#e8c44a" stroke-width="5"')+L(256,90,274,90,'#333',3)+R(150,84,40,12,'#2a6ad0','rx="3"')+R(186,86,10,8,'#333');
 [0,1,2,3,4].forEach(i=>s+=G(`rotate(${-12+i*3} ${18+i*13} 240)`,R(12+i*13,66,12,174,pick(['#d9b07a','#c99a5e','#e0bd88']))+L(18+i*13,76,18+i*13,230,'#a07a46',1)+R(12+i*13,66,12,174,'url(#cyl)',op(.3))));
 s+=table(96,346,164,10,'url(#wood)')+R(104,154,140,10,'#e2c08a')+L(104,159,244,159,'#c9a06a',1)+R(270,140,26,24,'#555')+R(266,136,34,6,'#777')+L(283,136,283,126,'#777',3)+G('rotate(-8 210 150)',R(196,144,30,10,'#a8452a','rx="2"')+R(204,138,8,8,'#333'))+[0,1].map(k=>S(`M${130+k*60} 154v-12h10v12`,'#c33',3)).join('');
 s+=R(104,200,236,40,'#6b4423')+[0,1,2].map(k=>R(110+k*78,206,70,28,'#7a5232')+R(138+k*78,218,14,3,'#c9a06a')).join('');
 s+=G('',L(356,180,346,240,'#a07a46',5)+L(356,180,366,240,'#a07a46',5)+L(390,180,380,240,'#a07a46',5)+L(390,180,398,240,'#a07a46',5)+R(340,174,60,8,'#d2a56a'));
 for(let i=0;i<14;i++){const x=40+rnd()*330,y=228+rnd()*18;s+=S(`M${x} ${y}q4-6 8 0q-4 4-6 0`,'#e9c993',2)}s+=E(220,244,80,5,'#e9c993',op(.4));return s},
smith(){let s=room('#2d2622','#3a2f28','#1a1512',160);for(let y=8;y<150;y+=22)for(let x=(y%44?0:20);x<400;x+=40)s+=R(x+2,y,36,20,pick(['#3a312b','#342b25','#40362f']),'rx="3"');
 s+=R(86,0,28,22,'#3a2a22')+P('M40 20H160L150 80H50Z','#4a3a30')+R(30,80,140,70,'url(#brick)')+R(40,116,120,28,'#120806')+E(100,132,56,12,'url(#fire)')+E(100,124,110,60,'url(#glow)',op(.7))+E(100,200,120,30,'url(#glow)',op(.25));
 s+=P('M170 120l40-14v28z','#6b4a2c')+R(206,110,10,20,'#4a2e18');
 s+=R(230,24,120,6,'#5a4a40')+[240,256,272].map(x=>S(`M${x} 30l-4 50M${x} 30l4 50`,'#666',3)).join('')+G('rotate(-10 300 50)',R(296,30,6,46,'#7a5232')+R(288,26,22,10,'#333'))+[318,334].map(x=>S(`M${x} 30q-8 8 0 16q8-8 0-16`,'#777',3)).join('')+S('M350 40a8 8 0 1 1 0 16','#888',3);
 s+=sh(220,238,86)+P('M160 172H290Q280 186 250 188V214H270V230H170V214H190V188Q160 186 140 172Z','#22262a')+P('M160 172H290L285 178H150Z','#6c7680')+R(200,164,70,6,'url(#fire)','rx="3"')+E(235,166,40,10,'url(#glow)',op(.8));
 s+=G('rotate(-30 320 180)',R(316,140,8,60,'#7a5232')+R(304,134,32,16,'#333','rx="2"'));
 s+=sh(360,242,24)+R(340,196,40,46,'#4a3a2e','rx="3"')+E(360,196,20,5,'#1a2a3a')+L(340,208,380,208,'#2a1e16',2)+L(340,228,380,228,'#2a1e16',2);
 s+=E(60,234,44,10,'#111')+[...Array(12)].map(()=>C(30+rnd()*60,228+rnd()*8,3,'#222')).join('');
 for(let i=0;i<22;i++){const x=230+rnd()*70,y=120+rnd()*48;s+=L(x,y,x+2+rnd()*6,y-2-rnd()*6,pick(['#ffd27a','#ff9a2e','#fff1a8']),1.4)}return s},
tailor(){let s=room('#d8c0c6','#c2ae98','#7e6a56',165)+lamp(160,10,'#f2e6d0');
 s+=R(14,18,96,130,'#7a5232')+[0,1,2,3].map(r=>R(14,48+r*32,96,4,'#5a3a20')+[0,1,2,3,4,5,6].map(c=>bolt(17+c*13,30+r*32,12,18,pick(['#e23d4a','#2f6fd0','#f2c230','#2aa775','#8d4bd1','#222','#fff','#f07a2c','#c8a882']))).join('')).join('');
 s+=R(120,22,60,80,'#efe6dc')+[0,1,2,3].map(r=>[0,1,2,3].map(c=>R(126+c*13,28+r*18,8,13,pick(['#e23d4a','#2f6fd0','#f2c230','#2aa775','#8d4bd1','#222','#fff']),'rx="2"')+R(125+c*13,26+r*18,10,3,'#c9a46a')).join('')).join('');
 s+=L(200,40,300,40,'#888',3)+[0,1,2,3,4].map(k=>S(`M${210+k*20} 40q0-5 4-5`,'#777',1)+P(`M${204+k*20} 44h16l3 50h-22z`,pick(['#3b4a6b','#7a2a3a','#e8dcc8','#2a5a4a','#5a5a5a']))).join('');
 s+=sh(350,238,30)+L(350,196,350,236,'#5a3a24',4)+L(332,236,368,236,'#5a3a24',4)+P('M326 74q24-16 48 0l6 50q-4 40-10 72h-40q-6-32-10-72z','#e8dccb')+P('M326 74q24-16 48 0l2 20h-52z','#3b4a6b')+P('M324 94h20l4 102h-22q-6-40-2-102z','#3b4a6b')+R(346,56,8,14,'#5a3a24')+C(350,54,6,'#5a3a24')+L(348,76,356,154,'#f6c84a',2,'stroke-dasharray="3 3"')+C(336,110,2,'#ddd')+C(336,124,2,'#ddd');
 s+=table(40,300,172,10,'url(#wood)');
 s+=P('M120 172V136h70v10h-50v26z','#f4f4f0')+R(116,166,90,8,'#e9e9e2')+R(176,146,14,26,'#f4f4f0')+L(183,172,183,178,'#999',2)+C(130,146,8,'#e3e3dc')+R(140,134,40,6,'#2a2a2a')+R(150,174,80,6,'#c84a5a',op(.9))+C(118,146,4,'#d8352a');
 s+=R(220,156,64,8,'#7aa0c8')+R(224,148,56,8,'#c84a5a')+R(228,140,48,8,'#e8d8a8')+S('M50 176q20-8 30 0t30 0','#f2c230',4)+C(250,178,5,'none','stroke="#bbb" stroke-width="2"')+C(260,178,5,'none','stroke="#bbb" stroke-width="2"')+L(254,175,272,166,'#ccc',2)+L(258,175,272,169,'#ccc',2)+P('M286 170l8-12h14l4 12z','#5a6a7a')+R(66,160,30,8,'#e8e0cc');return s},
barber(){let s=room('#24464c','#d8d0c2','#7a7368',165)+R(0,118,400,47,'#1b363b')+[0,1,2,3,4,5,6,7,8,9].map(k=>R(k*40,118,2,47,'#14292d')).join('');
 s+=R(70,18,260,100,'#6b4a2c','rx="6"')+R(78,26,244,84,'#a9c6cc')+R(78,26,244,84,'url(#glass)')+R(130,58,140,52,'#7fa3aa',op(.5))+[...Array(9)].map((_,k)=>C(84+k*29,22,4,'#fff6c8')+C(84+k*29,22,8,'#fff6c8',op(.25))).join('');
 s+=R(64,118,272,10,'#e9e3d8')+R(70,128,260,32,'#5a3b22')+[0,1,2].map(k=>R(80+k*86,134,76,22,'#6b4a2c')+R(112+k*86,144,12,3,'#c9a06a')).join('')+R(96,104,8,14,'#2a7a6a')+R(110,100,10,18,'#e8e8e8')+R(112,96,6,5,'#333')+R(126,106,12,12,'#d8352a','rx="2"')+R(256,108,22,10,'#222','rx="2"')+L(146,116,170,108,'#333',2)+L(178,118,210,112,'#222',3)+R(290,102,10,16,'#3a7ac8')+R(304,104,8,14,'#e8c400');
 s+=sh(200,240,62)+R(196,208,8,30,'#999')+E(200,238,34,6,'#888')+R(160,170,80,30,'#9a1f2a','rx="8"')+R(166,118,68,58,'#b0242f','rx="12"')+R(166,118,68,58,'url(#cyl)','rx="12" opacity=".35"')+R(150,164,16,30,'#222','rx="5"')+R(234,164,16,30,'#222','rx="5"')+R(180,110,40,10,'#111','rx="4"')+R(168,124,64,6,'#fff',op(.15))+R(176,200,48,8,'#555')+R(186,226,28,4,'#aaa');
 s+=R(346,40,22,120,'#fff','rx="10"')+[0,1,2,3,4,5].map(i=>P(`M346 ${50+i*20}l22 -12v8l-22 12z`,i%2?'#2a5bd7':'#d7262e')).join('')+R(346,40,22,120,'url(#cyl)','rx="10" opacity=".5"')+R(342,34,30,8,'url(#steel)','rx="3"')+R(342,158,30,8,'url(#steel)','rx="3"');
 s+=plant(30,236,1.2)+sh(80,240,30)+R(54,206,56,10,'#3a2a20','rx="3"')+R(58,216,4,24,'#222')+R(102,216,4,24,'#222');
 for(let k=0;k<16;k++){const x=150+rnd()*110,y=236+rnd()*10;s+=S(`M${x} ${y}q3-3 6 0`,'#3a2a20',1.2)}return s},
dentist(){let s=room('#e3f3f2','#e6ecee','#a9b4b8',170)+window2(300,22,80,70,'trees','#ffffff')+pic(30,28,60,74,P('M48 46q14-8 28 0q4 22-4 40q-4 6-6-8q-2-8-4 0q-2 14-6 8q-8-18-8-40z','#fff','stroke="#7fc6c0" stroke-width="2"'),'#bcd');
 s+=R(110,30,60,40,'#222','rx="3"')+R(114,34,52,32,'#2a3a4a')+[0,1,2,3,4,5].map(k=>R(118+k*8,40+(k%2)*2,6,10,'#e8eef0','rx="2"')+R(118+k*8,52-(k%2)*2,6,10,'#e8eef0','rx="2"')).join('')+L(140,70,140,80,'#888',3);
 s+=L(250,0,250,40,'#bbb',3)+S('M250 40l-40 40','#ccc',5)+E(206,86,22,11,'#e6eef0')+E(206,90,15,5,'#fff9c8')+P('M186 92L160 170H254L226 92Z','#fffbe0',op(.25));
 s+=sh(220,240,104)+R(196,206,12,32,'#999')+E(202,238,40,6,'#aaa')+P('M130 160h120l40-60 14 6-38 64q-6 12-20 12h-110q-10 0-10-10z','#3fb0a6')+P('M130 160h120l40-60 14 6-38 64h-136z','#fff',op(.15))+R(126,176,140,10,'#2b8a82','rx="5"')+R(112,150,22,14,'#3fb0a6','rx="6"');
 s+=L(320,124,320,236,'#999',4)+R(296,116,60,6,'url(#steel)')+L(304,114,316,104,'#bbb',2)+L(318,114,326,102,'#bbb',2)+L(332,114,338,104,'#bbb',2)+C(346,112,4,'#e8f');
 s+=R(20,140,80,90,'#f4f6f7')+R(20,136,80,6,'#dfe6ea')+E(60,140,18,4,'#cde')+L(60,124,60,138,'url(#steel)',3)+[0,1].map(k=>R(26+k*38,150,32,74,'#eef2f3','stroke="#d4dbde"')+R(36+k*38,182,12,3,'#bbb')).join('')+plant(372,232,1);return s},
teacher(){let s=room('#e8dcc0','#b48a5a','#6e4e2e',165)+window2(14,30,46,90,'trees','#f4f0e6')+[...Array(8)].map((_,k)=>P(`M${80+k*30} 6l14 0-7 12z`,pick(['#e23d4a','#2f8cff','#2aa775','#f2a630'])) ).join('')+L(76,6,320,6,'#888',1);
 s+=R(76,24,248,98,'#7a5232')+R(82,30,236,86,'#1f4a3a')+R(82,30,236,86,'url(#glass)',op(.4));
 s+=`<text x="296" y="64" fill="#f2f2e6" font-family="Cairo" font-size="22" font-weight="700">٢ + ٣ = ٥</text><text x="190" y="100" fill="#f2f2e6" font-family="Cairo" font-size="18">أ ب ت ث</text>`+S('M104 56l20 20M124 56l-20 20','#f2f2e6',2)+S('M110 96h50','#f2f2e6',1.5)+R(86,116,228,5,'#5a3b22')+R(110,113,14,4,'#fff')+R(140,113,10,4,'#ffd');
 s+=clock(352,30,12,'#fff','#333',.8)+C(352,96,20,'#3a8ad6')+P('M340 86q8 -6 14 2t10 8q-6 8-12 2t-12 0z','#5ab54a')+P('M346 104q6-2 10 4q-4 4-10 0z','#5ab54a')+S('M330 96a22 22 0 0 0 44 0','#c9a04a',3)+L(352,118,352,150,'#7a5232',4)+R(338,150,28,6,'#7a5232')+R(332,60,6,1,'#000',op(0));
 s+=R(340,156,50,80,'#7a5232')+[0,1,2].map(r=>R(340,180+r*20,50,3,'#5a3a20')+goods(342,178+r*20,46,['#8e2b2b','#2f4f7e','#2e6b45','#c9a04a'],'book')).join('');
 s+=table(40,190,158,8,'#8a5a30','#6b4423')+R(70,146,40,12,'#c84a3a')+R(74,138,36,8,'#2f6fd0')+C(160,150,7,'#d83a2a')+L(160,143,162,138,'#5a3a24',2)+R(120,150,24,6,'#f2ecd8');
 for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=196+c*48-r*22,y=196+r*26;s+=sh(x+20,y+30,22)+R(x,y,40,6,'#c99a5e')+R(x+4,y+6,3,22,'#888')+R(x+33,y+6,3,22,'#888')+R(x+10,y-16,20,12,pick(['#e23d4a','#2f8cff','#2aa775','#f2a630']),'rx="3"')}return s},
pilot(){let s=sky('#1f6fc8','#cfe9ff')+cloud(60,120,1.8)+cloud(300,100,1.4)+cloud(200,150,2.6)+cloud(140,90,.8)+R(0,140,400,110,'#eef6fc',op(.55))+C(330,40,14,'#fffbe0')+C(330,40,40,'#fffbe0',op(.25));
 s+=P('M0 0H400V250H0Z M34 26L188 34V136L22 144Z M212 34L366 26L378 144L212 136Z','#1a1e24','fill-rule="evenodd"')+R(188,26,24,120,'#1a1e24')+P('M0 0H400V18H0Z','#2a3038')+[...Array(14)].map((_,k)=>R(60+k*20,4,10,8,'#3a424c','rx="1"')+C(65+k*20,8,1.5,pick(['#3f9','#fc3','#f53','#ddd']))).join('');
 s+=P('M0 146Q200 118 400 146V250H0Z','#22272e')+P('M0 146Q200 118 400 146V154Q200 126 0 154Z','#3a414a');
 const pfd=x=>R(x,160,54,44,'#0b0e12','rx="3"')+R(x+3,163,48,19,'#3a8ad6')+R(x+3,182,48,19,'#8a5a2a')+L(x+3,182,x+51,182,'#fff',1)+L(x+20,182,x+34,182,'#ff0',2.5);
 s+=pfd(60)+pfd(286)+R(150,160,100,44,'#0b0e12','rx="3"')+R(154,164,92,36,'#0a2a1e')+S('M158 194l18-10 18 6 18-14 18 8 14-6','#3fff9a',1.5)+[0,1,2,3].map(k=>C(170+k*20,215,7,'#0b0e12','stroke="#555" stroke-width="2"')+L(170+k*20,215,174+k*20,211,'#7fffb0',1.2)).join('');
 s+=R(182,226,36,24,'#333','rx="3"')+[190,200,210].map(x=>L(x,230,x,214,'#ddd',3)+R(x-3,210,6,6,'#111','rx="1"')).join('');
 s+=[100,300].map(x=>L(x,250,x,226,'#333',8)+P(`M${x-26} 220h52v8h-10v10h-32v-10h-10z`,'#2a2a2a')).join('')+S('M366 150q14 20 0 40','#222',4)+E(366,194,8,10,'#333');return s},
farmer(){let s=sky('#6cb8ee','#e8f6ff',150)+C(330,38,16,'#fff2a0')+C(330,38,34,'#fff3b0',op(.3))+cloud(90,36)+cloud(220,26,.7)+P('M0 118Q80 90 170 112T400 104V150H0Z','#6f9fc0',op(.5))+P('M0 124Q100 100 200 120T400 116V150H0Z','#6aa84f')+P('M0 140Q150 120 400 138V250H0Z','#9cc455');
 for(let i=0;i<10;i++)s+=P(`M200 140L${-250+i*90} 250H${-222+i*90}Z`,'#7a9a34',op(.5));
 s+=[[24,108],[364,104],[300,112]].map(([x,y])=>R(x-2,y,4,16,'#5a3a20')+C(x,y-4,12,'#3f7f36')+C(x+5,y,8,'#4f8f3f')).join('');
 s+=R(36,78,76,52,'#b0302a')+P('M30 80L74 50L118 80Z','#7a1e1a')+R(62,102,26,28,'#5a1814')+S('M62 102l26 28M88 102l-26 28','#e8d8c8',2)+R(70,82,10,10,'#e8d8c8')+R(118,64,22,66,'#c9c2b0','rx="4"')+P('M116 64Q129 50 142 64Z','#8a8478')+R(118,64,22,66,'url(#cyl)','rx="4" opacity=".4"');
 s+=[0,1,2,3,4,5,6,7].map(k=>L(150+k*28,140,150+k*28,128,'#8a6a40',2)).join('')+L(146,130,350,130,'#8a6a40',1.5)+L(146,136,350,136,'#8a6a40',1.5);
 s+=sh(282,226,48)+R(240,180,62,26,'#d8352a','rx="3"')+R(270,154,32,28,'#d8352a')+R(272,158,22,16,'#bfe4ff')+L(250,180,250,158,'#333',3)+R(246,154,8,6,'#333')+C(296,210,19,'#222')+C(296,210,8,'#e8c84a')+C(248,216,12,'#222')+C(248,216,5,'#e8c84a')+R(240,180,62,26,'url(#cyl)','rx="3" opacity=".3"');
 s+=[[130,196],[176,202],[154,184]].map(([x,y])=>sh(x+16,y+22,16)+R(x,y,32,22,'#e0c25a','rx="6"')+L(x+3,y+7,x+29,y+7,'#b8962e',1)+L(x+3,y+14,x+29,y+14,'#b8962e',1)).join('');
 for(let k=0;k<30;k++){const x=rnd()*400;s+=L(x,250,x+2,232+rnd()*8,'#c8a040',1.4)+E(x+2,230+rnd()*8,1.5,4,'#e0b850')}return s},
fisher(){let s=sky('#f0a07a','#fde6c8',130)+C(300,118,22,'#fff1c0')+C(300,118,50,'#fff1c0',op(.25))+P('M340 128v-34l4-4 4 4v34z','#e8e0d0')+R(340,100,8,6,'#c33')+R(0,124,400,126,'url(#sea)')+R(0,124,400,126,'#f0a07a',op(.2))+E(300,130,70,4,'#ffe8b0',op(.6))+[150,170,195,225].map((y,i)=>L(180+i*20,y,260+i*30,y,'#fff',1.2,op(.35))).join('');
 s+=[[80,40],[110,30],[230,50]].map(([x,y])=>S(`M${x} ${y}q5-5 10 0q5-5 10 0`,'#333',1.5)).join('');
 s+=P('M0 150H180L200 250H0Z','#8a6038')+[0,1,2,3,4,5,6].map(k=>L(0,150+k*15,180+k*3,150+k*15,'#5a3a20',1.5)).join('')+[20,80,140].map(x=>R(x,140,10,20,'#5a3a20')).join('')+R(180,150,8,100,'#4a2e18');
 s+=sh(290,196,92)+P('M200 168h170l-24 32h-122z','#c45a2e')+P('M200 168h170l-4 6h-162z','#f2e6d0')+R(250,132,40,36,'#f4eee2')+R(256,138,12,10,'#7fbfdf')+R(274,138,12,10,'#7fbfdf')+P('M246 132h48l-4-8h-40z','#2a5a8a')+L(320,168,330,110,'#5a3a20',2)+S('M330 110l40 30','#333',1)+E(290,204,90,4,'#fff',op(.25));
 s+=`<g stroke="#e8dcc0" stroke-width="1" opacity=".85">${[0,1,2,3,4,5,6].map(i=>`<path d="M${24+i*8} 132 q4 30 0 60" fill="none"/>`).join('')}${[0,1,2,3,4,5].map(i=>`<path d="M24 ${140+i*9}h52"/>`).join('')}</g>`+L(20,132,20,190,'#5a3a20',3)+L(84,132,84,190,'#5a3a20',3);
 s+=crate(96,200,44,22,[0,1,2,3].map(k=>fish(106+k*9,198-k%2*4,pick(['#c0d0d8','#d8a070','#a8b8c8']),.6)).join(''))+C(158,214,8,'#e8432f')+C(170,216,7,'#f2f2f2')+C(110,236,14,'none','stroke="#d8c49a" stroke-width="4"')+C(110,236,7,'none','stroke="#d8c49a" stroke-width="3"')+G('rotate(-14 60 220)',L(60,250,56,90,'#3a2a18',2))+G('rotate(-6 70 220)',L(70,250,68,100,'#3a2a18',2));return s},
painter(){let s=room('#efe6d4','#c4ae8a','#6e5a3e',165)+window2(290,16,96,120,'trees','#ffffff')+P('M290 136h96l-40 100H200z','#fff',op(.12));
 s+=pic(30,24,50,36,P('M30 50q14-14 30-4t20-4v18h-50z','#4a8ad6')+C(68,32,5,'#ffcf4a'))+pic(96,30,34,46,E(113,52,10,14,'#d88a6a')+R(103,64,20,12,'#3a5a8a'));
 s+=R(14,120,14,90,'#fff')+R(26,126,10,84,'#e8e0cc')+R(38,132,40,80,'#f4f0e6','stroke="#c8b898"')+P('M42 190q16-20 32 0','#8ac',op(.6));
 s+=L(150,40,124,240,'#7a5232',5)+L(250,40,276,240,'#7a5232',5)+L(200,30,200,240,'#7a5232',5)+R(130,176,140,6,'#7a5232');
 s+=R(128,38,144,132,'#fff')+sky('#9fd3f2','#fff8e6').replace('<rect x="0" y="0" width="400" height="250"','<rect x="134" y="44" width="132" height="120"')+P('M134 120q40-30 70-8t62-14v66h-132z','#5aa04a')+P('M134 140q60-20 132 4v20h-132z','#3a7a3a')+C(236,70,10,'#ffcf4a')+P('M160 130l6-20 6 20z','#2a5a2a')+R(128,38,144,132,'none','stroke="#e8dcc0" stroke-width="3"');
 s+=table(296,390,190,8,'#c9a06a','#8a6a40')+[0,1,2,3,4].map(k=>G(`rotate(${k*14-20} ${310+k*12} 188)`,R(306+k*12,182,6,14,pick(['#e23','#26d','#fc2','#2a6','#a3c']),'rx="1"')+R(306+k*12,180,6,3,'#ccc'))).join('')+R(360,170,18,24,'#bfe0ee',op(.7))+[0,1,2].map(i=>L(364+i*5,176,358+i*8,140,'#8a5a30',2)+C(358+i*8,140,3,pick(['#e23','#26d','#fc2']))).join('');
 s+=sh(90,238,50)+P('M40 210q20-26 70-20q30 6 20 26q-10 18-40 16q-50-2-50-22z','#d9b07a')+C(110,216,6,'#c4ae8a')+[['#e23',60,204],['#2a6',76,198],['#26d',92,196],['#fc2',62,218],['#fff',80,220],['#a3c',96,214]].map(([c,x,y])=>C(x,y,5,c)).join('');
 for(let i=0;i<14;i++)s+=E(40+rnd()*320,232+rnd()*14,3+rnd()*3,1.5,pick(['#e23','#26d','#fc2','#2a6']),op(.7));return s},
mechanic(){let s=room('#9aa3a8','#7a8186','#3a3f42',170)+R(0,150,400,20,'#e8c400')+[0,1,2,3,4,5,6,7,8,9].map(i=>P(`M${i*44} 150l20 0-20 20h-20z`,'#222')).join('')+lamp(200,4,'#3a3a3a');
 s+=R(14,24,100,80,'url(#peg)')+[0,1,2,3,4].map(i=>L(28+i*18,36,28+i*18,84,'#c0c4c8',3)+C(28+i*18,36,5,'none','stroke="#c0c4c8" stroke-width="3"')).join('')+R(20,90,40,8,'#c42a2a','rx="2"')+R(66,88,40,10,'#2a5bd7','rx="2"');
 s+=R(300,20,90,60,'#5a6066')+[0,1,2,3].map(k=>R(300,20+k*15,90,1.5,'#3a3f44')).join('')+R(318,82,54,4,'#444');
 s+=R(130,150,8,82,'#d8d8d8')+R(262,150,8,82,'#d8d8d8')+R(120,146,160,6,'#b5b5b5')+R(130,150,8,82,'url(#cyl)')+R(262,150,8,82,'url(#cyl)');
 s+=sh(200,148,90)+P('M120 140q10-30 50-34l20-26h60l26 26q34 4 34 34z','#c8282a')+P('M196 84h52l20 22h-90z','#9fd3ee')+R(196,84,72,22,'url(#glass)')+R(222,84,4,22,'#c8282a')+P('M120 140q10-30 50-34l20-26h60l26 26q34 4 34 34z','url(#cyl)',op(.15))+C(160,140,15,'#1b1b1b')+C(160,140,7,'#aaa')+C(282,140,15,'#1b1b1b')+C(282,140,7,'#aaa')+R(300,118,10,6,'#ffd')+R(116,122,8,6,'#f44')+L(150,112,290,112,'#fff',1,op(.3));
 s+=[0,1,2,3].map(i=>E(44,236-i*12,28,7,'#1d1d1d')+E(44,236-i*12,12,3,'#333')).join('')+sh(44,242,30);
 s+=sh(345,244,36)+R(314,172,64,70,'#c42a2a','rx="3"')+[0,1,2,3].map(i=>R(318,178+i*16,56,12,'#a82222')+R(338,183+i*16,16,3,'#ddd')).join('')+R(314,172,64,70,'url(#cyl)','rx="3" opacity=".3"');
 s+=sh(100,242,16)+R(86,206,28,36,'#2a5bd7','rx="3"')+E(100,206,14,3,'#4a7bf7')+E(220,240,50,5,'#111',op(.45))+R(160,232,60,6,'#333','rx="2"')+C(166,240,3,'#111')+C(214,240,3,'#111');return s},
firefighter(){let s=room('#c9c2b6','#9a9ea2','#4a4e52',170)+R(0,0,400,26,'#7a1e1a')+R(0,26,400,4,'#5a1414');
 s+=[0,1,2].map(k=>{const x=300+k*32;return R(x,40,28,120,'#8a8e92')+R(x+2,42,24,116,'#5a5e62')+P(`M${x+4} 60h20l2 50h-24z`,'#c8a830')+R(x+4,76,20,3,'#ddd',op(.8))+E(x+14,52,10,6,'#e8c400')}).join('')+sh(345,244,40)+[0,1,2].map(k=>R(306+k*32,226,16,16,'#222','rx="2"')).join('');
 s+=sh(150,246,140)+R(20,86,250,124,'#c6151a','rx="6"')+R(32,96,70,52,'#bde3f5')+R(32,96,70,52,'url(#glass)')+R(110,96,150,64,'#b01015')+[0,1,2].map(i=>R(118+i*46,104,40,48,'#9a0c10','rx="3"')+R(132+i*46,124,12,3,'#ddd')).join('')+R(20,168,250,10,'#fff')+R(20,178,250,6,'#e8c400')+R(30,76,224,10,'url(#steel)')+[0,1,2,3,4,5,6,7].map(i=>L(40+i*28,76,40+i*28,86,'#888',2)).join('')+R(20,86,250,124,'url(#cyl)','rx="6" opacity=".15"');
 s+=C(70,212,21,'#1b1b1b')+C(70,212,9,'#bbb')+C(220,212,21,'#1b1b1b')+C(220,212,9,'#bbb')+R(26,90,12,8,'#fff6a0')+R(24,100,6,4,'#ff3a2a')+E(24,96,16,10,'#fff6a0',op(.3));
 s+=G('rotate(20 290 70)',R(286,30,6,70,'#8a5a30')+P('M280 34h22l-4 16h-16z','#c42a2a'))+C(70,40,0,'#000')+[0,1,2].map(k=>R(30+k*70,36,50,30,'#f4f0e6')+R(36+k*70,42,38,4,'#c33')).join('').slice(0,0);
 s+=sh(282,240,26)+C(282,222,20,'none','stroke="#e6e0cc" stroke-width="7"')+C(282,222,11,'none','stroke="#d6cfb8" stroke-width="6"')+R(260,170,34,24,'#c00','rx="4"')+R(264,166,26,6,'#333','rx="2"');return s},
astronomer(){let s=R(0,0,400,250,'#050a1f')+R(0,0,400,250,'url(#stars)')+E(200,60,240,30,'#7a7ac8','opacity=".18" filter="url(#bl2)" transform="rotate(-18 200 60)"')+C(320,50,16,'#f2efe0')+C(326,46,14,'#050a1f',op(.85))+C(320,50,30,'#f2efe0',op(.1));
 s+=P('M0 0H140Q140 160 0 172Z','#20283a')+P('M400 0H260Q260 160 400 172Z','#20283a')+[0,1,2,3].map(k=>S(`M${10+k*30} 0Q${130-k*10} ${80+k*20} 0 ${172-k*10}`,'#2a3448',2)+S(`M${390-k*30} 0Q${270+k*10} ${80+k*20} 400 ${172-k*10}`,'#2a3448',2)).join('')+R(0,166,400,84,'#151b29')+E(200,200,160,20,'#c33',op(.08));
 s+=sh(200,238,64)+L(200,232,166,180,'#666',4)+L(200,232,234,180,'#666',4)+L(200,232,200,180,'#666',4)+R(186,170,28,16,'#444','rx="3"')+G('rotate(-35 200 176)',R(146,162,150,26,'#ececec','rx="4"')+R(146,162,150,26,'url(#cyl)','rx="4"')+R(290,158,16,34,'#333','rx="3"')+R(136,166,14,16,'#333')+R(200,154,30,8,'#888','rx="2"'));
 s+=R(30,192,120,8,'#5a3a20')+R(36,200,6,40,'#4a2a18')+R(138,200,6,40,'#4a2a18')+P('M46 192l8-14h80l8 14z','#e8e0c8')+[[70,186],[86,184],[104,188],[120,183]].map(([x,y])=>C(x,y,1.5,'#246')).join('')+S('M70 186l16-2l18 4l16-5','#246',1)+C(52,186,6,'#c33',op(.8))+E(52,186,20,10,'#c33',op(.2));
 s+=R(300,190,70,50,'#2a3040')+R(306,196,58,30,'#0b0f1e')+R(306,196,58,30,'url(#stars)')+C(334,210,6,'#e8c48a');return s},
photographer(){let s=room('#3a3d44','#2c2e33','#18191c',165)+P('M110 6h180v150q0 44 44 64h-268q44-20 44-64z','#eceef1')+R(108,4,184,8,'#555')+E(200,140,80,60,'#fff',op(.35));
 s+=[50,350].map(x=>L(x,90,x-22,240,'#222',3)+L(x,90,x+22,240,'#222',3)+L(x,90,x,240,'#222',3)+P(`M${x-34} 36h68l-10 54h-48z`,'#f8f8f8')+P(`M${x-34} 36h68l-10 54h-48z`,'none','stroke="#333" stroke-width="3"')+E(x,64,46,46,'#fff','opacity=".14" filter="url(#bl2)"')).join('');
 s+=L(110,250,96,110,'#222',2)+P('M60 80q36-40 72 0z','#e8e8e8')+P('M60 80q36-40 72 0','none','stroke="#333" stroke-width="2"')+L(96,46,96,80,'#555',2);
 s+=sh(230,242,34)+L(230,170,204,240,'#111',3)+L(230,170,256,240,'#111',3)+L(230,170,230,240,'#111',3)+R(206,140,50,32,'#1b1b1b','rx="4"')+R(216,132,20,10,'#1b1b1b')+C(242,156,13,'#333')+C(242,156,9,'#0b2a4a')+C(239,153,3,'#8cf',op(.7))+R(210,144,8,5,'#c33');
 s+=sh(160,240,16)+R(146,200,28,6,'#c9a06a','rx="3"')+L(150,206,146,240,'#555',2)+L(170,206,174,240,'#555',2)+C(320,226,16,'#d8b84a',op(.9))+C(320,226,16,'none','stroke="#555" stroke-width="2"')+R(270,224,26,18,'#222','rx="3"')+S('M60 240q60-10 150 0','#111',2);return s},
watchmaker(){let s=room('#5a3e2e','#6b4a32','#3a281a',160)+lamp(110,10,'#2a3a2a');
 [[60,50,24,0.5],[150,36,16,2],[206,60,28,1],[276,38,18,3],[344,56,26,4],[30,112,12,5],[178,110,13,2.3],[244,108,17,1.4],[316,112,15,4.4]].forEach(([x,y,r,t])=>s+=clock(x,y,r,'#f4ecd8',pick(['#8a5a30','#c9a04a','#3a2a1a']),t));
 s+=P('M90 90l18-14 18 14v34h-36z','#6b3a1a')+P('M88 92l20-18 20 18','none','stroke="#4a2a10" stroke-width="3"')+C(108,100,8,'#f4ecd8')+L(108,100,112,96,'#222',1.2)+L(100,124,100,140,'#c9a04a',1)+L(116,124,116,146,'#c9a04a',1)+E(100,142,2,4,'#c9a04a')+E(116,148,2,4,'#c9a04a');
 s+=sh(200,246,170)+R(30,160,340,14,'#7a4a24')+R(30,160,340,3,'#a8703a')+R(30,174,340,72,'#5a3518')+[0,1,2,3].map(k=>R(42+k*82,184,70,24,'#6b4423')+R(70+k*82,194,14,3,'#c9a04a')).join('');
 s+=C(170,152,14,'url(#gold)')+C(170,152,10,'#f4ecd8')+L(170,152,174,146,'#222',1)+[0,1,2,3].map(i=>C(196+i*14,154,4+i,'none','stroke="#c9a04a" stroke-width="2" stroke-dasharray="2 1.5"')).join('')+C(252,150,10,'none','stroke="#bbb" stroke-width="3" stroke-dasharray="3 2"')+R(270,152,40,8,'#fff',op(.8))+[0,1,2,3].map(k=>C(276+k*9,156,2,pick(['#c9a04a','#bbb']))).join('');
 s+=G('rotate(-20 320 140)',R(308,128,24,24,'#222','rx="12"')+C(320,140,9,'#8cf',op(.5))+R(316,152,8,20,'#222'))+[0,1,2].map(i=>L(70+i*8,158,66+i*8,140,'#c0c4c8',2)+R(64+i*8,132,4,10,pick(['#c33','#36c','#3a3']))).join('')+E(200,160,110,14,'#ffe6a0',op(.25))+L(110,160,130,156,'#c0c4c8',1.5);return s},
electrician(){let s=room('#cfd4d6','#a8aeb2','#5c6266',168)+lamp(320,0,'#444').replace(/fill="#fff3c0"/,'fill="#fff"');
 s+=S('M0 40H110M0 50H100V150','#9aa0a4',4)+R(96,146,12,12,'#9aa0a4');
 s+=R(118,16,164,136,'#7a838a','rx="4"')+R(126,24,148,120,'#e6e8ea')+[0,1,2,3].map(r=>[0,1,2,3,4,5,6,7].map(c=>R(132+c*17,32+r*26,13,20,'#2b2f33','rx="2"')+R(136+c*17,36+r*26+(c+r)%2*6,5,6,(c*3+r)%7?'#fff':'#e23')).join('')).join('')+R(282,24,16,120,'#8a939a')+R(118,16,164,136,'url(#glass)',op(.3));
 s+=S('M150 150q0 30-40 40','#e23',3)+S('M170 150q0 40 30 50','#26d',3)+S('M190 150q10 30-10 60','#2a6',3)+S('M210 150q0 30 60 30','#fc2',3)+S('M240 150q-4 40 30 60','#222',3);
 s+=G('rotate(8 56 160)',L(36,30,26,240,'#c0c4c8',5)+L(76,30,86,240,'#c0c4c8',5)+[0,1,2,3,4,5].map(i=>L(34-i*1.5+3,60+i*30,78+i*1.5-3,60+i*30,'#c0c4c8',4)).join(''));
 s+=sh(320,240,50)+C(320,212,22,'none','stroke="#222" stroke-width="7"')+C(320,212,12,'none','stroke="#e23" stroke-width="5"')+C(320,212,4,'#555')+R(352,196,26,40,'#e8c400','rx="4"')+R(356,202,18,10,'#9fd')+C(365,222,5,'#333')+L(360,236,340,246,'#e23',2)+L(370,236,380,246,'#222',2);
 s+=sh(200,244,40)+P('M170 240h60l-6-26h-48z','#8a5a30')+[0,1,2,3].map(k=>R(178+k*11,200+k%2*4,6,16,pick(['#c33','#e8c400','#26d','#333']))).join('')+G('rotate(-10 260 220)',R(240,212,34,14,'#2a6ad0','rx="3"')+R(254,224,10,16,'#2a6ad0'));
 s+=[350,370,390].map((x,i)=>L(x,0,x,30+i*10,'#333',1.5)+C(x,42+i*10,9,'#fff7c0')+C(x,42+i*10,18,'#fff7c0',op(.3))+R(x-4,28+i*10,8,6,'#888')).join('');return s},
plumber(){let s=room('url(#tile)','#b9c0c4','#5e6569',150)+R(0,0,400,150,'#cfe0ea',op(.35));
 s+=R(310,20,70,120,'#f2f4f5','rx="30"')+R(310,20,70,120,'url(#cyl)','rx="30" opacity=".3"')+C(345,90,8,'#e8eaec','stroke="#999"')+L(345,82,348,86,'#c33',1.5)+S('M330 140v20M360 140v20','#d8a050',5);
 s+=R(100,70,200,16,'#f4f6f7')+E(200,72,70,8,'#d7dfe3')+L(200,40,200,62,'url(#steel)',6)+S('M200 40h22','#bbb',5)+R(110,28,180,4,'#ccc')+R(130,8,140,20,'#cfe6f2')+R(130,8,140,20,'url(#glass)');
 s+=R(100,86,200,150,'#e8e2d6')+R(108,92,184,140,'#2a2a2a')+P('M108 92h40l-30 140h-10z','#1a1a1a')+R(296,90,30,146,'#e8e2d6')+G('rotate(-24 300 90)',R(296,90,6,140,'#ddd6ca'));
 s+=S('M170 92v40q0 20 20 20h20q16 0 16-16v-10','#c0c4c8',9)+S('M226 126v-34','#c0c4c8',9)+S('M200 152v80','#c0c4c8',9)+S('M140 92v60h-30','#d8a050',6)+S('M260 92v50h30','#d8a050',6)+R(194,150,12,6,'#999')+[0,1,2].map(i=>E(186+i*6,168+i*14,2,3,'#7fc8ff')).join('')+E(200,240,40,5,'#7fc8ff',op(.6));
 s+=G('rotate(30 330 210)',R(320,150,10,70,'#c0c4c8')+P('M312 140h26v14h-8v-6h-10v6h-8z','#9aa'))+sh(60,242,40)+R(30,196,64,44,'#c42a2a','rx="6"')+S('M40 196q22-20 44 0','#333',4)+R(26,190,72,8,'#a82222','rx="3"')+R(36,206,52,4,'#000',op(.2))+L(370,140,370,236,'#8a5a30',5)+E(370,238,18,8,'#c42a2a')+[0,1,2].map(k=>R(20,166-k*8,70,6,'#c0c4c8','rx="3"')).join('');return s},
jeweler(){let s=room('#2a1424','#3a2530','#120a0f',165)+R(0,0,400,165,'#000',op(.2))+[100,300].map(x=>L(x,0,x,16,'#c9a04a',1)+P(`M${x-16} 16h32l-6 12h-20z`,'url(#gold)')+[...Array(5)].map((_,k)=>C(x-12+k*6,32,2,'#fff',op(.9))).join('')+E(x,40,50,30,'url(#glow)',op(.3))).join('');
 s+=[0,1,2].map(i=>{const x=40+i*120;return R(x,48,80,92,'#4a1830','rx="4"')+R(x,48,80,92,'url(#glass)')+P(`M${x+30} 140v-46q10-14 20 0v46z`,'#2a0e1c')+E(x+40,72,11,13,'#e8d8c8')+S(`M${x+22} 76q18 46 36 0`,'url(#gold)',3)+C(x+40,102,5,i==1?'#3fc2ff':'#e23a4a','stroke="#ffe08a" stroke-width="1.5"')+S(`M${x+16} 120q24 14 48 0`,'#f2f2f2',2)+E(x+40,94,44,34,'#ffd27a',op(.08))}).join('');
 s+=R(20,152,360,88,'#1a0f15')+R(30,158,340,40,'#3a1a2a')+R(30,158,340,40,'url(#glass)')+R(26,152,348,6,'url(#gold)');
 for(let i=0;i<7;i++){const x=60+i*46;s+=E(x,188,14,5,'#2a1020')+C(x,182,6,'none','stroke="url(#gold)" stroke-width="3"')+C(x,176,2.5,pick(['#fff','#3fc2ff','#e23a4a','#2ad08a']))+C(x-1,175,1,'#fff')}
 s+=[0,1,2,3].map(k=>R(40+k*86,206,70,26,'#2a1420')+R(68+k*86,216,14,3,'#c9a04a')).join('')+R(300,128,50,22,'#ffe08a',op(.15))+R(160,140,30,12,'#333','rx="2"')+R(164,143,22,5,'#3a7');return s},
librarian(){let s=room('#5a3a28','#7a5232','#3a2414',172);const pal=['#8e2b2b','#2f4f7e','#2e6b45','#c9a04a','#5a2e6e','#d9cdb4','#3a3a3a','#b85a2a'];
 s+=shelves(8,8,120,176,6,'#4a2e18',sy=>goods(8,sy,120,pal,'book'))+P('M156 140V60A44 44 0 0 1 244 60V140Z','#e8dcc0')+view(160,24,80,112,'trees').replace('<rect x="160"','<rect x="160"')+P('M156 140V60A44 44 0 0 1 244 60V140Z','none','stroke="#4a2e18" stroke-width="6"')+L(200,18,200,140,'#4a2e18',3)+shelves(272,8,120,176,6,'#4a2e18',sy=>goods(272,sy,120,pal,'book'));
 s+=G('rotate(14 120 120)',L(112,20,102,230,'#a87a4a',4)+L(138,20,128,230,'#a87a4a',4)+[0,1,2,3,4,5,6].map(i=>L(110-i*1.4,40+i*28,136-i*1.4,40+i*28,'#a87a4a',3)).join(''));
 s+=E(210,232,110,14,'#8a2a2a',op(.8))+E(210,232,96,10,'none','stroke="#c9a04a" stroke-width="1.5" opacity=".6"');
 s+=table(142,286,188,10,'#8a5a30','#5a3a20')+P('M200 186l30-2v-4l-30 2z','#f2ecd8')+P('M200 186l-30-2v-4l30 2z','#e8e0c8')+L(266,186,266,160,'#c9a04a',2)+P('M252 160h28l-6-14h-16z','#2e6b45')+E(266,180,34,22,'#ffe6a0',op(.25))+R(150,178,20,8,'#2f4f7e')+R(152,172,18,6,'#8e2b2b');
 s+=sh(330,246,30)+R(304,206,54,30,'#6b4423')+goods(306,206,50,pal,'book')+C(312,240,4,'#222')+C(350,240,4,'#222');return s},
doctor(){let s=room('#e6eef3','#dde4e8','#9aa5ac',168)+R(30,26,90,70,'#1a2633','rx="3"')+R(36,32,78,58,'#bcd7e8')+S('M60 38v46M90 38v46M62 48q13 6 26 0M62 60q13 6 26 0M62 72q13 6 26 0','#fff',2)+E(75,60,40,30,'#bcd7e8','opacity=".3" filter="url(#bl2)"');
 s+=R(140,30,40,50,'#fff','stroke="#cdd"')+R(146,38,28,4,'#3a8ad6')+[0,1,2,3].map(k=>R(146,48+k*7,24-k*3,2,'#bbb')).join('')+C(220,50,14,'#fff','stroke="#888" stroke-width="2"')+L(220,50,226,44,'#c33',1.5)+S('M220 64q0 16-10 20','#333',2);
 s+=R(300,0,6,170,'#ccc')+P('M300 10h92v172h-92q10-80 0-172z','#9fd6cf')+[312,330,348,366,384].map(x=>L(x,12,x,180,'#7ab8b0',1)).join('')+R(300,6,96,4,'#bbb');
 s+=sh(170,240,110)+R(70,160,200,22,'#fff','rx="5"')+R(70,152,60,14,'#fff','rx="6"')+R(132,164,138,18,'#bfe6e0')+R(80,182,6,52,'#aaa')+R(254,182,6,52,'#aaa')+R(78,206,186,4,'#bbb')+P('M110 182v40l8-6 8 6v-40z','#bfe6e0',op(0));
 s+=table(196,290,108,8,'#c9a06a','#8a6a40').replace(/sh\([^)]*\)/,'')+R(228,82,40,26,'#222','rx="2"')+R(231,85,34,18,'#3a8ad6')+L(248,108,248,112,'#333',3)+S('M206 106q-10-30 10-30q20 0 14 22','#333',3)+C(230,98,6,'#c0c4c8')+plant(374,236,1.1);return s},
musician(){let s=room('#3a1f2a','#5a3a28','#2a1810',168)+E(200,60,160,80,'#c9a04a',op(.1))+[0,1,2,3,4,5].map(k=>R(20+k*62,20,50,50,'#4a2a36','rx="3"')+R(24+k*62,24,42,42,'#55303e','rx="3"')).join('')+lamp(200,0,'#c9a04a');
 s+=E(200,232,170,18,'#7a2a2a')+E(200,232,150,12,'none','stroke="#c9a04a" stroke-width="2" opacity=".6"');
 s+=sh(120,234,34)+G('rotate(-25 120 160)',E(120,180,40,48,'#8a4a1a')+E(120,180,40,48,'url(#cyl)')+[0,1,2,3,4].map(k=>L(84+k*14,150,84+k*14,214,'#6a3010',.8,op(.6))).join('')+C(120,170,8,'#2a140a')+C(120,170,11,'none','stroke="#c9a04a" stroke-width="1"')+R(116,80,8,80,'#5a2e10')+R(112,70,16,14,'#3a1a08')+[0,1,2,3].map(i=>L(117+i*2,82,117+i*2,210,'#eee',.6)).join(''))+L(120,236,100,206,'#222',3)+L(120,236,140,206,'#222',3);
 s+=sh(250,244,24)+P('M232 168h36l-6 56q8 14-12 14q-20 0-12-14z','#c2702a')+E(250,168,18,5,'#e8dcc0')+[0,1,2].map(i=>L(238,186+i*14,262,186+i*14,'#8a3a10',2)).join('')+P('M232 168h36l-6 56q8 14-12 14q-20 0-12-14z','url(#cyl)',op(.4));
 s+=sh(330,244,50)+R(290,150,90,50,'#111','rx="3"')+R(294,154,82,14,'#f4f4f4')+[...Array(9)].map((_,k)=>L(294+k*9.1,154,294+k*9.1,168,'#999',.6)+(k%3!=2?R(299+k*9.1,154,5,9,'#111'):'')).join('')+R(296,200,6,44,'#111')+R(368,200,6,44,'#111');
 s+=L(186,96,186,230,'#222',3)+L(172,230,200,230,'#222',3)+R(176,70,20,30,'#f2ecd8')+[0,1,2,3].map(i=>L(179,76+i*6,193,76+i*6,'#333',.8)).join('')+L(40,110,40,236,'#222',3)+L(28,236,52,236,'#222',3)+R(34,90,12,24,'#333','rx="6"')+R(34,90,12,24,'url(#cyl)','rx="6"');return s},
potter(){let s=room('#c9b49a','#a68a6a','#6a5038',160)+window2(160,20,60,56,'trees','#e8dcc0')+shelves(240,20,150,124,3,'#7a5232',sy=>{let o='';for(let x=250;x<380;x+=26){const h=16+rnd()*14,c=pick(['#b8673a','#c98a5a','#8a4a2a','#d9a07a','#6a8a9a','#e8dcc0']);o+=P(`M${x} ${sy}q-6-${h*.6} 2-${h}h${12}q8 ${h*.4} 2 ${h}z`,c)+R(x+2,sy-h-3,12,3,c)+P(`M${x} ${sy}q-6-${h*.6} 2-${h}h${12}q8 ${h*.4} 2 ${h}z`,'url(#cyl)',op(.35))}return o});
 s+=R(16,36,100,120,'#8a8a86','rx="6"')+R(16,36,100,120,'url(#cyl)','rx="6" opacity=".3"')+R(28,50,76,66,'#2a2a28','rx="4"')+R(30,52,72,62,'url(#fire)',op(.55))+C(66,134,6,'#c33')+R(40,140,52,6,'#666')+R(30,156,8,10,'#555')+R(94,156,8,10,'#555');
 s+=sh(180,242,84)+R(110,190,140,40,'#6a6a68','rx="8"')+R(110,190,140,40,'url(#cyl)','rx="8" opacity=".3"')+E(180,190,70,14,'#9a9a96')+E(180,186,46,8,'#5a5a58')+P('M154 186q-8-32 10-48q-6-8 6-10h20q12 2 6 10q18 16 10 48z','#b8673a')+P('M154 186q-8-32 10-48q-6-8 6-10h20q12 2 6 10q18 16 10 48z','url(#cyl)',op(.4))+[0,1,2].map(k=>S(`M${158+k*2} ${150+k*12}q22 4 44 0`,'#8a4a2a',1)).join('')+E(180,130,11,3,'#7a3a1a');
 s+=table(264,384,186,8,'url(#wood)')+R(276,170,30,18,'#b8673a','rx="4"')+R(316,176,40,12,'#9a9a96','rx="4"')+L(364,184,376,170,'#7a5232',3)+C(377,168,3,'#aaa');
 s+=[[40,236,22,'#b8673a'],[72,238,16,'#d9a07a']].map(([x,y,h,c])=>sh(x,y,12)+P(`M${x-10} ${y}q-6-${h*.6} 4-${h}h12q10 ${h*.4} 4 ${h}z`,c)).join('')+sh(270,244,18)+R(256,218,28,26,'#6a8a9a','rx="3"')+E(270,218,14,3,'#8a6a4a');return s},
chemist(){let s=room('#e8eef0','#d8dee0','#8c9699',168)+R(14,16,150,120,'#cfdbe0','rx="4"')+R(20,22,138,104,'#f4f8f9')+R(20,22,138,104,'url(#glass)')+R(14,16,150,10,'#9aa6ac');
 s+=[0,1,2].map(i=>R(32+i*42,96,22,28,pick(['#3fc2ff','#2ad08a','#ff6b8a']),'rx="3"')+R(38+i*42,80,10,18,'#dfe8ea')).join('')+P('M110 124h30l-8-40h-14z','#fff',op(.0));
 s+=R(190,24,200,6,'#bbb')+R(190,70,200,6,'#bbb')+[0,1].map(r=>goods(194,24+r*46+46-6,192,['#8a4a1a','#2a5a8a','#e8e8e8','#3a8a4a','#c9a04a'],'bottle')).join('').replace(/^/,'');
 s+=sh(200,246,170)+R(30,170,340,12,'#2a3a44')+R(36,182,328,64,'#4a5a64')+[0,1,2,3].map(k=>R(44+k*80,190,70,48,'#5a6a74')+R(72+k*80,212,14,3,'#ccc')).join('');
 s+=P('M190 116h12v20l18 34h-48l18-34z','#e6f3f7','stroke="#9bb" stroke-width="1"')+P('M178 154h36l10 16h-56z','#2ad08a')+P('M180 156h32','#fff',op(.0))+E(196,110,8,10,'#fff','opacity=".5" filter="url(#bl)"')+P('M240 126h10v44h-10z','#e6f3f7','stroke="#9bb"')+R(240,148,10,22,'#ff6b8a');
 s+=R(90,152,60,6,'#8a6a4a')+[0,1,2,3,4].map(i=>R(94+i*11,128,7,30,'#e6f3f7','rx="3" stroke="#9bb" stroke-width=".8"')+R(94+i*11,142,7,16,pick(['#3fc2ff','#ffb02e','#a35bff','#2ad08a']),'rx="3"')).join('');
 s+=R(286,154,40,16,'#333','rx="3"')+P('M296 154l10-40h10l-4 20h10l-6 20z','#444')+R(302,108,12,12,'#222')+C(316,140,6,'#bbb')+R(50,158,12,12,'#555')+P('M53 158l3-10 3 10z','#3a7dff')+E(56,150,3,6,'#7fbfff',op(.7))+E(130,172,12,4,'#000',op(.0))+E(354,166,10,5,'#e8eef0','stroke="#9bb"')+E(354,166,14,8,'none','stroke="#2a2a2a" stroke-width="2"');return s},
astronaut(){let s=R(0,0,400,250,'#d6dade')+R(0,0,400,250,'url(#wsh)')+[0,1,2,3,4,5].map(k=>L(0,20+k*42,400,20+k*42,'#b8bec4',1)).join('')+C(200,110,92,'#0b0f1e','stroke="#9aa3aa" stroke-width="14"');
 s+=`<clipPath id="cw"><circle cx="200" cy="110" r="85"/></clipPath><g clip-path="url(#cw)">`+R(100,10,200,200,'#03050d')+R(100,10,200,200,'url(#stars)')+C(230,200,110,'#1f5fbf')+P('M150 130q30-20 50 0t40 10q20 20 60 0v80h-160z','#3c9a4a',op(.85))+E(220,150,40,8,'#fff',op(.5))+E(260,170,30,6,'#fff',op(.4))+C(230,200,112,'none','stroke="#8fd0ff" stroke-width="8" opacity=".5"')+R(100,10,200,200,'url(#glass)')+`</g>`;
 for(let i=0;i<8;i++){const a=i*Math.PI/4;s+=C(200+Math.cos(a)*92,110+Math.sin(a)*92,3,'#666')}
 s+=[16,330].map(x=>R(x,26,54,176,'#b9c0c6','rx="4"')+R(x,26,54,176,'url(#cyl)','rx="4" opacity=".2"')+[0,1,2,3,4].map(i=>R(x+8,38+i*32,38,20,'#2a3038','rx="2"')+C(x+15,48+i*32,3,pick(['#2ad08a','#ff6b4a','#ffd21f']))+R(x+22,44+i*32,18,8,'#3a8ad6',op(.7))).join('')).join('');
 s+=S('M80 30v180M320 30v180','#e8c400',4)+S('M100 220q40 20 80 0t80 10','#444',3);
 s+=G('rotate(-18 340 214)',C(340,214,24,'#f4f4f4')+R(326,200,28,20,'#f2b84a','rx="8"')+R(326,200,28,20,'url(#glass)','rx="8"')+R(318,232,44,10,'#ddd','rx="4"'))+G('rotate(20 90 220)',R(70,210,40,26,'#333','rx="2"')+R(73,213,34,18,'#3a8ad6'))+G('rotate(-30 280 40)',R(270,34,20,8,'#c33','rx="2"'));return s}
};

const car=(x,y,w,c,k=1)=>G(`translate(${x} ${y}) scale(${k})`,sh(w/2,30,w*.55)+P(`M0 22q2-12 14-14l12-12h${w*.45}l14 12q${w*.12} 2 ${w*.18} 14v8h-${w}z`,c)+P(`M28 -2h${w*.4}l10 10h-${w*.48}z`,'#9fd3ee')+R(0,22,w,8,c)+P(`M0 22q2-12 14-14l12-12h${w*.45}l14 12q${w*.12} 2 ${w*.18} 14v8h-${w}z`,'url(#cyl)',op(.15))+C(w*.22,30,9,'#1b1b1b')+C(w*.22,30,4,'#aaa')+C(w*.78,30,9,'#1b1b1b')+C(w*.78,30,4,'#aaa')+R(w-6,16,6,4,'#ffd')+R(0,16,5,4,'#f44'));
const monitor=(x,y,w,h,inner)=>R(x,y,w,h,'#111','rx="3"')+R(x+3,y+3,w-6,h-6,'#0b1426')+inner+R(x+3,y+3,w-6,h-6,'url(#glass)',op(.5))+R(x+w/2-3,y+h,6,8,'#222')+R(x+w/2-12,y+h+8,24,3,'#222');
const code=(x,y,w,n)=>[...Array(n)].map((_,k)=>R(x+(k%3)*6,y+k*6,w*(0.3+rnd()*.6),2.5,pick(['#5ad0ff','#f6c84a','#ff6b8a','#8ff0a4','#c792ea']))).join('');
const books=(x,y,w,h,n,pal)=>shelves(x,y,w,h,n,'#4a2e18',sy=>goods(x,sy,w,pal,'book'));
const helmet=(x,y,c='#f2c230')=>sh(x,y+2,16)+P(`M${x-14} ${y}q0-16 14-16q14 0 14 16z`,c)+R(x-17,y-2,34,4,c)+P(`M${x-14} ${y}q0-16 14-16q14 0 14 16z`,'url(#cyl)',op(.3));
const cone=(x,y,k=1)=>sh(x,y+1,9*k)+P(`M${x-4*k} ${y-22*k}h${8*k}l${5*k} ${20*k}h-${18*k}z`,'#ff6a1a')+R(x-6*k,y-12*k,12*k,3*k,'#fff')+R(x-10*k,y-2*k,20*k,3*k,'#e05010');
const box=(x,y,w,h,c='#c99a5e')=>sh(x+w/2,y+h,w*.6)+R(x,y,w,h,c)+R(x,y,w,3,'#fff',op(.2))+L(x+w/2,y,x+w/2,y+h*.35,'#e8d8a8',3)+R(x,y,w,h,'url(#cyl)',op(.15));
const stand=(x,y,h)=>L(x,y,x,y-h,'#222',3)+L(x-12,y,x+12,y,'#222',3);
const spot=(x,y,a,c='#fff6c8')=>P(`M${x} ${y}L${x+a-60} 250H${x+a+60}Z`,c,'opacity=".12"');

Object.assign(SC,{
nurse(){let s=room('#e4f0f2','#dfe7ea','#9aa7ad',168)+R(0,0,400,8,'#fff')+[80,240].map(x=>R(x-30,8,60,4,'#fff')+E(x,14,44,7,'#fff',op(.6))).join('');
 s+=R(20,96,150,72,'#7fc6c0')+R(16,90,158,8,'#f4f6f7')+R(30,100,130,60,'#6ab6ae')+R(40,72,34,18,'#222','rx="2"')+R(42,74,30,14,'#0a2a1e')+S('M44 82l6 0 3-5 4 9 3-4h9','#3fff9a',1)+R(120,78,30,12,'#fff')+P('M126 70h18l4 8h-26z','#fff')+R(132,72,6,6,'#e23')+R(134,70,2,10,'#e23');
 s+=L(220,40,220,236,'#c0c4c8',3)+L(206,236,234,236,'#999',3)+L(214,46,226,46,'#999',2)+P('M212 50h16v26q0 6-8 6t-8-6z','#d7f1fb','stroke="#9bb" stroke-width="1"')+R(214,62,12,12,'#f0c040',op(.6))+S('M220 82q0 40 40 70','#9bb',1.5);
 s+=sh(300,240,40)+C(288,222,18,'none','stroke="#333" stroke-width="3"')+C(288,222,3,'#555')+C(318,234,6,'#222')+P('M270 196h42l6 26h-48z','#2a5a8a')+R(272,160,8,40,'#2a5a8a')+R(270,158,12,4,'#333')+R(306,190,26,4,'#888');
 s+=sh(110,242,46)+R(70,190,80,46,'#f4f6f7','rx="3"')+R(70,186,80,6,'#c0c4c8')+[0,1].map(k=>R(76,198+k*18,68,14,'#e6ecee')+R(104,204+k*18,12,3,'#9aa')).join('')+R(78,176,14,10,'#fff')+R(96,178,20,4,'#3a8ad6')+L(118,180,134,174,'#9bb',2)+C(140,180,4,'#e8a')+L(72,236,72,242,'#555',2)+L(148,236,148,242,'#555',2);
 s+=R(350,30,40,140,'#cfe6e8')+R(354,34,32,132,'#e6f3f4')+C(380,100,2,'#999');return s},
police(){let s=sky('#3a4a70','#c8b0a8',150)+[0,1,2,3,4,5].map(k=>R(k*70,60+(k*23)%40,66,100,pick(['#5a5e6a','#4a4e5a','#6a6e7a']))+[0,1,2].map(r=>[0,1,2].map(c=>R(k*70+8+c*20,70+(k*23)%40+r*24,10,12,rnd()>.4?'#ffd88a':'#2a2e3a')).join('')).join('')).join('')+R(0,160,400,90,'#3a3e44')+R(0,160,400,6,'#8a8e94')+[0,1,2,3,4].map(k=>R(20+k*90,206,50,5,'#e8e8e8')).join('');
 s+=R(250,70,140,92,'#e8e4dc')+R(262,60,116,16,'#1f4aa8')+R(300,100,40,62,'#2a3a5a')+R(270,96,24,22,'#9fc4e0')+R(346,96,24,22,'#9fc4e0')+C(320,84,8,'#f2c230')+P('M320 78l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4z','#1f4aa8');
 s+=car(40,170,170,'#f4f4f4',1)+R(40,192,170,6,'#1f4aa8').replace('<rect','<rect transform="translate(0 0)"')+R(110,160,30,7,'#222','rx="2"')+R(112,161,12,5,'#e8232a')+R(126,161,12,5,'#2a5bff')+E(118,160,30,12,'#e8232a',op(.35))+E(134,160,30,12,'#2a5bff',op(.35));
 s+=cone(240,236)+cone(262,240)+cone(220,244,.8)+S('M226 224L380 218','#f2c230',3)+[0,1,2,3,4,5].map(k=>L(240+k*24,223-k,248+k*24,222-k,'#111',3)).join('');return s},
engineer(){let s=sky('#8cc8ee','#e8f5fb',170)+cloud(80,40)+R(0,170,400,80,'#b89a6a')+R(0,170,400,80,'url(#wsh)',op(.4));
 s+=L(320,170,320,20,'#e8b400',6)+[0,1,2,3,4,5,6].map(k=>L(314,30+k*20,326,40+k*20,'#c89400',2)).join('')+L(180,24,380,24,'#e8b400',5)+L(320,24,350,4,'#c89400',3)+L(200,24,200,70,'#333',1.5)+R(190,70,20,10,'#666')+R(340,26,30,16,'#555');
 s+=[0,1,2,3].map(r=>L(60,170-r*34,240,170-r*34,'#7a8a9a',4)).join('')+[0,1,2,3,4].map(c=>L(60+c*45,170,60+c*45,68,'#7a8a9a',4)).join('')+R(60,68,180,102,'#9aa',op(.12));
 s+=sh(320,236,60)+R(272,196,80,30,'#e8b400','rx="4"')+R(290,176,40,24,'#e8b400')+R(296,180,20,14,'#bfe4ff')+S('M350 200l30-30l10 30','#c89400',6)+P('M376 196h20l-4 14h-20z','#555')+R(268,224,90,12,'#333','rx="6"')+[0,1,2,3,4].map(k=>C(278+k*18,230,4,'#555')).join('');
 s+=table(40,170,198,8,'#c9a06a','#8a6a40')+R(56,190,90,10,'#e8f0fa')+R(56,190,90,10,'#3a7ad0',op(.25))+L(60,195,140,195,'#fff',.8)+C(150,196,5,'#3a7ad0')+helmet(160,198)+cone(220,246)+cone(30,246);return s},
architect(){let s=room('#e9e6e0','#c8c2b8','#7d7569',168)+window2(280,20,100,90,'street','#fff')+lamp(140,10,'#222');
 s+=pic(20,30,70,50,R(26,36,58,38,'#e8f0fa')+[0,1,2,3].map(k=>L(30,42+k*8,80,42+k*8,'#3a7ad0',.8)).join('')+S('M34 70V48h20v22M58 70V52h18v18','#3a7ad0',1.2))+pic(100,36,46,34,R(104,40,38,26,'#f4f4f0')+P('M110 62l12-16 12 16z','none','stroke="#333" stroke-width="1"'));
 s+=sh(150,244,90)+L(120,240,150,170,'#555',4)+L(180,240,150,170,'#555',4)+G('rotate(-12 150 150)',R(60,140,180,10,'#f4f4f0')+R(64,124,172,18,'#e8f0fa')+R(64,124,172,18,'#3a7ad0',op(.18))+[0,1,2,3].map(k=>L(70,128+k*4,230,128+k*4,'#3a7ad0',.6)).join('')+L(66,122,236,122,'#333',2)+R(150,116,40,4,'#c9a04a')+P('M100 128l24-10v10z','#c33',op(.7)));
 s+=table(250,390,184,8,'#f4f4f0','#c8c2b8')+[[270,150,26,34],[300,140,22,44],[326,160,30,24],[358,156,20,28]].map(([x,y,w,h])=>R(x,y,w,h,'#fafafa','stroke="#ccc" stroke-width="1"')+[...Array(Math.floor(h/8))].map((_,k)=>R(x+3,y+4+k*8,w-6,3,'#bcd',op(.7))).join('')).join('')+E(310,184,50,4,'#9c9',op(.5))+C(262,178,4,'#4a8a3a')+C(378,178,4,'#4a8a3a');
 s+=[0,1,2,3].map(k=>G(`rotate(${-8+k*5} ${30+k*10} 240)`,R(26+k*10,170,8,70,'#e8f0fa','rx="4"')+R(26+k*10,170,8,70,'url(#cyl)','rx="4" opacity=".4"'))).join('');return s},
programmer(){let s=room('#141826','#1c2030','#0a0c14',170)+E(200,110,180,80,'#2a6ad0',op(.15))+R(0,160,400,4,'#7a3aff',op(.6))+E(200,162,200,6,'#7a3aff','opacity=".4" filter="url(#bl)"');
 s+=pic(30,30,60,40,R(34,34,52,32,'#1a1a2a')+C(60,50,10,'#5ad0ff',op(.6)),'#222')+plant(370,170,1);
 s+=monitor(70,70,110,72,code(78,80,90,9))+monitor(186,60,130,84,code(194,70,110,11))+monitor(322,80,60,50,R(326,84,52,42,'#0a2a1e')+S('M330 120l10-12 10 6 10-16 10 4','#3fff9a',1.5));
 s+=sh(200,246,180)+P('M20 168H380L392 184H8Z','#2a2e3a')+R(8,184,384,6,'#1a1e28')+R(20,190,8,56,'#1a1e28')+R(372,190,8,56,'#1a1e28');
 s+=P('M140 176h120l6 8h-132z','#2a2a2a')+[...Array(3)].map((_,r)=>[...Array(14)].map((_,c)=>R(142+c*8.4+r*2,177+r*2.3,6,1.8,'#7a3aff',op(.7))).join('')).join('')+E(286,180,8,5,'#333')+E(80,176,10,4,'#5a3a2a')+R(70,160,20,16,'#e8e0d0','rx="3"')+S('M90 164q8 2 0 8','#e8e0d0',2)+steam(80,150)+S('M320 176q0-16 16-16t16 16','#222',4)+R(316,170,8,10,'#222','rx="3"')+R(348,170,8,10,'#222','rx="3"');return s},
director(){let s=room('#1a1a1e','#2a2a2e','#101012',160)+spot(80,0,40)+spot(320,0,-40)+R(0,0,400,14,'#111')+[60,200,340].map(x=>P(`M${x-10} 14h20l-4 10h-12z`,'#333')+C(x,24,4,'#fff6c8')).join('');
 s+=R(40,40,320,110,'#2a4a2a',op(.0))+P('M0 40H140V160H0Z','#3a5a7a',op(.25));
 s+=sh(120,236,50)+L(120,236,100,150,'#222',3)+L(120,236,140,150,'#222',3)+L(120,236,120,150,'#222',3)+R(86,120,70,40,'#111','rx="4"')+C(98,118,14,'#222','stroke="#444" stroke-width="2"')+C(130,114,16,'#222','stroke="#444" stroke-width="2"')+R(156,130,30,20,'#222')+C(186,140,12,'#333')+C(186,140,8,'#0b2a4a')+R(80,236,90,6,'#444');
 s+=sh(270,244,40)+R(246,170,50,6,'#8a5a30')+R(244,150,4,90,'#8a5a30')+R(294,150,4,90,'#8a5a30')+L(248,180,294,240,'#8a5a30',3)+L(294,180,248,240,'#8a5a30',3)+R(248,152,46,18,'#222')+R(248,176,46,10,'#222');
 s+=G('rotate(-12 330 200)',R(310,190,50,30,'#111')+R(310,176,50,12,'#f4f4f4')+[0,1,2,3,4].map(k=>P(`M${312+k*10} 176l6 0-6 12h-6z`,'#111')).join('')+[0,1,2].map(k=>L(316,198+k*7,352,198+k*7,'#fff',1)).join(''))+P('M190 230l30-10v20z','#c33')+R(184,226,8,8,'#222');return s},
singer(){let s=R(0,0,400,250,'#120818')+P('M0 0H70Q60 120 80 250H0Z','#8a1a2a')+P('M400 0H330Q340 120 320 250H400Z','#8a1a2a')+[0,1,2,3].map(k=>S(`M${10+k*16} 0q-6 120 6 250`,'#6a1020',2)+S(`M${390-k*16} 0q6 120-6 250`,'#6a1020',2)).join('')+P('M0 0H400V20H0Z','#5a0a1a');
 s+=spot(130,0,40,'#ff6bd8')+spot(270,0,-40,'#6bc8ff')+spot(200,0,0,'#fff6c8');
 s+=P('M40 190H360L400 250H0Z','#2a1a2a')+R(40,186,320,6,'#3a2a3a')+E(200,210,80,14,'#fff6c8',op(.25));
 s+=sh(200,212,14)+stand(200,210,90)+L(200,120,214,100,'#222',3)+R(212,90,10,16,'#333','rx="5"')+R(212,90,10,16,'url(#cyl)','rx="5"');
 s+=[[70,150],[300,150]].map(([x,y])=>sh(x+15,y+42,20)+R(x,y,30,42,'#1a1a1a','rx="2"')+C(x+15,y+12,7,'#333')+C(x+15,y+28,10,'#333')+C(x+15,y+28,4,'#111')).join('')+[...Array(12)].map((_,k)=>C(30+k*31,6,3,pick(['#ff6bd8','#6bc8ff','#fff6c8']))).join('');return s},
stylist(){let s=room('#f2dde4','#e8dcd6','#a89a94',165)+lamp(200,4,'#f2c8d4');
 s+=[60,300].map(x=>R(x-36,24,72,92,'#c9a04a','rx="36"')+R(x-32,28,64,84,'#d8e8ee','rx="32"')+R(x-32,28,64,84,'url(#glass)','rx="32"')).join('');
 s+=R(130,40,140,80,'#fff')+[0,1,2,3].map(k=>R(140+k*32,52,24,20,pick(['#f2a6c0','#c8a0e8','#a0d8e8','#f6d6a0']),'rx="3"')+R(140+k*32,84,24,24,pick(['#e8708a','#8a60c8']),'rx="10"')).join('')+R(130,72,140,3,'#ddd')+R(130,108,140,3,'#ddd');
 s+=[100,300].map(x=>sh(x,240,40)+R(x-4,204,8,34,'#999')+E(x,238,28,5,'#888')+R(x-34,170,68,30,'#f4f4f4','rx="8"')+R(x-26,128,52,48,'#f4f4f4','rx="10"')+P(`M${x-30} 96q30-20 60 0v30h-60z`,'#e8e8e8')+P(`M${x-30} 96q30-20 60 0v30h-60z`,'url(#cyl)',op(.3))+L(x+28,110,x+34,170,'#ccc',3)).join('');
 s+=sh(200,236,36)+R(176,176,48,58,'#e6e0dc','rx="4"')+E(200,176,26,8,'#f4f4f4')+E(200,176,16,4,'#cfe0e8')+L(200,160,200,170,'url(#steel)',4);
 s+=G('rotate(-20 236 140)',R(226,130,24,14,'#e8708a','rx="7"')+R(244,134,10,6,'#333')+R(232,142,8,18,'#e8708a','rx="3"'))+[0,1,2].map(k=>R(150+k*10,136,4,24,pick(['#333','#c9a04a','#e8708a']),'rx="2"')).join('');return s},
lawyer(){let s=room('#3a2a22','#5a3a28','#2a1a10',170)+books(10,10,130,160,5,['#5a1a1a','#1a2a4a','#2a3a2a','#6a4a1a','#3a1a2a'])+window2(270,24,110,90,'street','#e8dcc0');
 s+=pic(170,30,70,50,R(176,36,58,38,'#e8e0cc')+P('M205 44v24M190 50h30','none','stroke="#8a6a30" stroke-width="2"')+P('M186 50l-6 10h12zM224 50l-6 10h12z','#8a6a30'),'#c9a04a');
 s+=table(110,330,168,12,'#6b3a1a','#4a2410');
 s+=L(150,166,150,130,'url(#gold)',3)+L(130,134,170,134,'url(#gold)',3)+S('M130 134l-8 14h16z','url(#gold)',1.5)+S('M170 134l-8 14h16z','url(#gold)',1.5)+P('M122 148q8 4 16 0z','url(#gold)')+P('M162 148q8 4 16 0z','url(#gold)')+R(140,164,20,4,'url(#gold)');
 s+=R(196,156,50,10,'#f4f0e6')+R(200,150,48,8,'#e8e0cc')+L(250,160,270,150,'#222',2)+R(276,156,40,10,'#222','rx="2"')+R(280,158,26,6,'#c9a04a');
 s+=sh(70,244,30)+R(48,206,48,34,'#3a2010','rx="4"')+R(62,198,20,10,'none','stroke="#3a2010" stroke-width="3"')+R(68,218,8,4,'#c9a04a')+E(220,236,110,10,'#6a1a1a',op(.5));return s},
judge(){let s=room('#5a3a22','#6b4a2e','#3a2414',170)+[0,1,2,3,4,5,6,7,8,9].map(k=>R(k*40+4,10,32,150,'#6b4a2e','rx="2"')).join('');
 s+=C(200,50,30,'url(#gold)')+C(200,50,24,'#5a3a22')+L(200,30,200,70,'url(#gold)',3)+L(184,38,216,38,'url(#gold)',3)+P('M184 38l-6 12h12zM216 38l-6 12h12z','url(#gold)')+[100,300].map(x=>L(x,20,x,110,'#c9a04a',2)+P(`M${x} 22h26v34h-26z`,x==100?'#1f6a3a':'#3a2a6a')).join('');
 s+=R(90,100,220,80,'#4a2a14')+R(84,94,232,10,'#7a4a24')+[0,1,2,3].map(k=>R(100+k*52,112,44,58,'#5a3418','rx="2"')).join('')+R(150,74,100,26,'#2a1a0e','rx="6"');
 s+=sh(220,96,20)+G('rotate(-30 214 84)',R(200,80,30,10,'#7a4a24','rx="3"')+R(212,90,6,20,'#7a4a24'))+E(240,96,12,3,'#7a4a24')+R(160,90,26,6,'#f4f0e6');
 s+=[[30,200],[340,200]].map(([x,y])=>R(x,y,40,40,'#6b4a2e')+R(x-4,y-4,48,6,'#7a4a24')).join('')+[0,1,2,3].map(k=>R(120+k*44,210,36,26,'#5a3418','rx="2"')+R(120+k*44,206,36,6,'#7a4a24')).join('');return s},
scientist(){let s=room('#e6eef2','#d6dde0','#8c9699',170)+R(20,20,120,76,'#fff','stroke="#ccd" stroke-width="2"')+S('M30 80q20-50 40-20t40-30','#3a7ad0',2)+[0,1,2].map(k=>C(40+k*30,40+k*8,3,'#e23')).join('')+`<text x="80" y="40" fill="#333" font-family="serif" font-size="13" font-style="italic">E = mc²</text>`;
 s+=[0,1,2,3,4,5,6,7].map(k=>{const y=24+k*14,a=Math.sin(k*.8)*16;return L(300+a,y,300-a,y,'#999',1.5)+C(300+a,y,4,'#e23d4a')+C(300-a,y,4,'#2f8cff')}).join('')+L(300,20,300,140,'#aaa',2)+R(286,140,28,6,'#666');
 s+=sh(200,246,170)+R(20,170,360,12,'#2a3a44')+R(26,182,348,64,'#4a5a64');
 s+=R(150,150,40,20,'#222','rx="3"')+P('M160 150l12-50h12l-6 26h12l-8 24z','#333')+R(168,92,16,14,'#222')+C(186,132,8,'#bbb')+R(156,140,30,4,'#555')+E(170,148,14,3,'#cfe');
 s+=[0,1,2,3].map(k=>E(220+k*18,168,8,2.5,'#e8f6f6','stroke="#9bb" stroke-width=".8"')+E(220+k*18,167,5,1.5,pick(['#f2c230','#e8708a','#8ad08a']))).join('')+monitor(60,124,70,46,S('M66 160l10-14 10 6 10-18 10 10 10-8','#3fff9a',1.5));
 s+=[0,1,2].map(k=>P(`M${310+k*16} 138h8v10l6 22h-20l6-22z`,'#e6f3f7','stroke="#9bb"')+R(304+k*16,160,20,10,pick(['#3fc2ff','#ff6b8a','#a35bff']),op(.8))).join('');return s},
captain(){let s=R(0,0,400,250,'#2a3038')+P('M20 20H380L360 120H40Z','#8cc8ee')+R(40,80,320,40,'url(#sea)')+cloud(120,44,.8)+cloud(280,36,.6)+P('M240 80l14-8h40l10 8z','#5a6a7a')+R(260,64,6,10,'#5a6a7a')+[120,200,280].map(x=>L(x,20,x*.9+20,120,'#2a3038',6)).join('')+P('M20 20H380L360 120H40Z','url(#glass)');
 s+=P('M0 130H400V250H0Z','#3a2a1e')+R(0,126,400,8,'#5a3a22');
 s+=monitor(40,140,80,56,C(80,168,22,'#0a3a1e')+C(80,168,22,'none','stroke="#3fff9a" stroke-width=".8"')+C(80,168,12,'none','stroke="#3fff9a" stroke-width=".6"')+P('M80 168l18-14','#3fff9a','stroke="#3fff9a" stroke-width="1.5"')+C(92,160,2,'#3fff9a')+C(70,176,2,'#3fff9a'))+C(320,170,22,'#d8c8a0','stroke="#8a6a30" stroke-width="4"')+P('M320 152l4 18-4 18-4-18z','#c33')+C(320,170,3,'#333');
 s+=[...Array(10)].map((_,k)=>{const a=k*Math.PI/5;return L(200,200,200+Math.cos(a)*50,200+Math.sin(a)*50,'#7a4a24',6)+C(200+Math.cos(a)*54,200+Math.sin(a)*54,5,'#8a5a30')}).join('')+C(200,200,40,'none','stroke="#8a5a30" stroke-width="8"')+C(200,200,12,'url(#gold)')+C(200,200,40,'none','stroke="#a8703a" stroke-width="2"');
 s+=sh(140,128,18)+P('M124 128q2-14 16-14q14 0 16 14z','#fff')+R(122,124,36,6,'#111','rx="3"')+R(134,116,12,4,'url(#gold)');return s},
train(){let s=sky('#7ab8e6','#e0f0fa',140)+P('M0 110Q100 90 200 104T400 98V140H0Z','#6a9a5a')+R(0,130,400,120,'#8a9a6a');
 s+=P('M200 120L60 250H120Z','#7a6a5a')+P('M200 120L280 250H340Z','#7a6a5a')+L(200,120,90,250,'#c0c4c8',3)+L(200,120,310,250,'#c0c4c8',3)+[...Array(8)].map((_,k)=>{const t=(k+1)/8,y=120+t*t*130,w=t*t*120;return L(200-w*1.1,y,200+w*1.1,y,'#5a3a22',2+t*4)}).join('')+[60,140,260,340].map(x=>L(x,130,x,90,'#555',2)+L(x-6,92,x+6,92,'#555',2)).join('')+S('M0 92Q100 96 200 92T400 92','#333',1);
 s+=P('M0 0H400V250H0Z M50 20L350 20L370 150L30 150Z','#20262e','fill-rule="evenodd"')+P('M50 20L350 20L370 150L30 150Z','url(#glass)')+R(196,20,8,130,'#20262e');
 s+=P('M0 160H400V250H0Z','#2a3038')+R(0,156,400,8,'#3a424c');
 s+=[0,1,2,3].map(k=>C(70+k*40,190,13,'#0b0e12','stroke="#666" stroke-width="2"')+L(70+k*40,190,76+k*40,184,'#ff6',1.5)).join('')+R(250,176,70,40,'#0a2a1e','rx="3"')+S('M256 206l12-10 12 4 12-16 12 6','#3fff9a',1.5)+[340,370].map(x=>R(x-4,220,8,30,'#555')+R(x-10,212,20,12,'#c33','rx="3"')).join('')+R(140,224,40,20,'#444','rx="3"')+[148,160,172].map(x=>R(x-2,212,4,14,'#ddd')).join('');return s},
taxi(){let s=sky('#5a8ad0','#f0d8b8',150)+[0,1,2,3,4,5,6].map(k=>{const h=60+(k*41)%70,x=k*60-10;return R(x,150-h,56,h,pick(['#6a7080','#8a8070','#5a6070','#7a7a8a']))+[...Array(Math.floor(h/18))].map((_,r)=>[0,1,2].map(c=>R(x+6+c*16,150-h+8+r*18,9,10,rnd()>.5?'#ffe0a0':'#3a4050')).join('')).join('')}).join('');
 s+=R(0,150,400,100,'#3a3e44')+R(0,150,400,12,'#9a9a94')+[0,1,2,3,4].map(k=>R(10+k*90,212,50,5,'#f2f2f2')).join('')+L(20,150,20,96,'#333',3)+R(10,90,20,16,'#2a6a3a');
 s+=car(80,166,240,'#f6c21a',1)+R(186,154,40,12,'#222','rx="2"')+R(190,156,32,8,'#fff6c8')+[...Array(12)].map((_,k)=>R(80+k*20,190,10,5,k%2?'#111':'#f6c21a')).join('');return s},
bus(){let s=sky('#8cc8ee','#e8f5fb',150)+R(0,120,400,30,'#7aa86a')+R(0,140,400,110,'#5a5e64')+P('M180 140L120 250H280L220 140Z','#4a4e54')+[0,1,2,3].map(k=>R(198,150+k*24,4,12+k*3,'#f2f2f2')).join('');
 s+=P('M0 0H400V250H0Z M30 18H370L384 160H16Z','#2a3a5a','fill-rule="evenodd"')+P('M30 18H370L384 160H16Z','url(#glass)')+R(190,18,20,140,'#2a3a5a')+R(40,8,320,10,'#1a2a4a')+R(150,8,100,10,'#111')+R(156,10,88,6,'#f6a21a',op(.9));
 s+=R(0,160,400,90,'#2a2e34')+R(0,156,400,8,'#3a3e44');
 s+=G('rotate(-8 160 220)',E(160,220,70,30,'none','stroke="#111" stroke-width="10"')+L(160,220,100,214,'#111',8)+L(160,220,220,214,'#111',8)+C(160,220,12,'#222'))+R(290,180,60,60,'#3a3e44','rx="4"')+R(296,186,48,18,'#0a2a1e')+[0,1,2].map(r=>[0,1,2].map(c=>R(298+c*16,208+r*10,12,7,'#666','rx="1"')).join('')).join('')+R(40,180,60,30,'#111','rx="3"')+[0,1,2].map(k=>C(54+k*16,195,6,'#0b0e12','stroke="#666" stroke-width="1.5"')).join('');return s},
fitness(){let s=room('#2a2e34','#3a3e44','#1a1c20',165)+R(0,100,400,6,'#e8c400')+R(110,20,180,76,'#8aa0b0')+R(110,20,180,76,'url(#glass)');
 s+=R(20,120,140,6,'#555')+R(20,150,140,6,'#555')+[0,1,2,3,4].map(k=>[0,1].map(r=>R(28+k*26,110+r*30,8,10,'#222','rx="2"')+R(36+k*26,113+r*30,8,4,'#888')+R(44+k*26,110+r*30,8,10,'#222','rx="2"')).join('')).join('')+L(24,126,24,246,'#555',3)+L(156,126,156,246,'#555',3);
 s+=sh(220,236,60)+R(180,206,80,10,'#c42a2a','rx="4"')+R(190,216,6,22,'#555')+R(244,216,6,22,'#555')+L(170,170,170,236,'#777',4)+L(270,170,270,236,'#777',4)+L(150,176,290,176,'url(#steel)',4)+R(146,158,12,36,'#111','rx="3"')+R(282,158,12,36,'#111','rx="3"')+R(136,162,10,28,'#222','rx="3"')+R(294,162,10,28,'#222','rx="3"');
 s+=sh(350,240,40)+P('M310 236h80l-6-14h-70z','#333')+L(380,222,370,150,'#555',4)+R(356,140,30,16,'#222','rx="3"')+R(360,143,22,8,'#3a8ad6');
 s+=[0,1,2].map(k=>sh(60+k*30,244,10)+P(`M${50+k*30} 244q0-20 10-20t10 20z`,pick(['#c42a2a','#2a5bd7','#222']))+S(`M${54+k*30} 228q6-10 12 0`,'#333',3)).join('');return s},
football(){let s=sky('#1a3a6a','#7ab8e6',90)+P('M0 40Q200 10 400 40V100H0Z','#3a3e48')+[...Array(60)].map((_,k)=>C(8+((k*37)%392),46+((k*13)%44),2,pick(['#e23d4a','#fff','#2a5bd7','#f2c230']),op(.7))).join('')+[60,340].map(x=>L(x,0,x,40,'#666',3)+R(x-20,-2,40,14,'#ddd')+E(x,10,50,20,'#fff6c8',op(.25))).join('');
 s+=R(0,96,400,154,'#3a9a3a')+[0,1,2,3,4,5].map(k=>P(`M${k*80} 96h40l${20+k*6} 154h-${40+k*4}z`,'#4aaa4a')).join('')+P('M0 200Q200 180 400 200','none','stroke="#fff" stroke-width="2" opacity=".8"')+L(0,140,400,140,'#fff',1.5,op(.7));
 s+=sh(200,150,70)+L(130,150,130,90,'#fff',5)+L(270,150,270,90,'#fff',5)+L(130,90,270,90,'#fff',5)+`<g stroke="#ddd" stroke-width=".8" opacity=".7">${[...Array(14)].map((_,k)=>`<path d="M${136+k*10} 92v56"/>`).join('')}${[...Array(6)].map((_,k)=>`<path d="M132 ${96+k*10}h136"/>`).join('')}</g>`;
 s+=sh(220,236,16)+C(220,222,14,'#fff')+P('M220 214l6 4-2 7h-8l-2-7z','#111')+P('M208 220l4-2 2 6-4 4z','#111')+P('M232 220l-4-2-2 6 4 4z','#111')+C(220,222,14,'url(#cyl)',op(.3));
 s+=sh(120,244,26)+P('M96 236q2-14 20-14l16 10h12v8h-48z','#111')+P('M100 230h30','#e23d4a','stroke="#e23d4a" stroke-width="2"')+P('M292 236q2-14 20-14l16 10h12v8h-48z','#111');return s},
vet(){let s=room('#e6f2ea','#dfe6e0','#98a59c',168)+pic(30,26,60,46,P('M48 54q-4-10 4-12q6 2 4 10M60 40q-4-10 4-12q6 2 4 10M72 54q-4-10 4-12q6 2 4 10M54 66q6-12 16 0q4 8-8 8q-12 0-8-8z','#5a3a2a'))+pic(110,30,40,40,E(130,52,12,10,'#c98a5a')+C(124,48,2,'#111')+C(136,48,2,'#111'));
 s+=sh(200,236,90)+R(126,160,150,12,'url(#steel)')+R(196,172,10,60,'#999')+E(200,234,40,6,'#aaa')+E(200,160,70,4,'#fff',op(.4));
 s+=L(250,150,240,100,'#333',2)+S('M240 100q-20-10-30 10q-6 14 10 20','#333',2.5)+C(222,128,6,'#c0c4c8')+R(160,148,30,12,'#fff')+R(164,150,22,3,'#3a8ad6');
 s+=sh(330,240,40)+R(298,196,68,44,'#7ab8e0','rx="8"')+R(306,206,26,26,'#cfe0ea','rx="4"')+[0,1,2,3].map(k=>L(310+k*6,206,310+k*6,232,'#5a8ab0',1.5)).join('')+R(326,188,20,10,'none','stroke="#5a8ab0" stroke-width="3"');
 s+=sh(70,240,26)+E(70,234,24,7,'#c42a2a')+E(70,231,18,4,'#8a5a30')+[0,1,2,3].map(k=>C(62+k*5,230,2,'#a8703a')).join('')+G('rotate(-20 110 226)',R(100,222,24,6,'#f4f0e6','rx="3"')+C(100,222,4,'#f4f0e6')+C(100,228,4,'#f4f0e6')+C(124,222,4,'#f4f0e6')+C(124,228,4,'#f4f0e6'))+S('M30 120q20 60 0 100','#c42a2a',3)+R(24,112,12,10,'#333');return s},
accountant(){let s=room('#e6e4dc','#c8c2b4','#7a7468',170)+window2(300,20,84,76,'street','#fff')+lamp(110,8,'#2a4a2a');
 s+=R(20,30,100,120,'#7a8a9a')+[0,1,2].map(r=>R(20,68+r*38,100,4,'#5a6a7a')+[0,1,2,3,4,5].map(c=>R(26+c*15,40+r*38,12,28,pick(['#2a5bd7','#c42a2a','#2a8a5a','#e8c400','#555']),'rx="1"')+R(29+c*15,52+r*38,6,8,'#fff',op(.8))).join('')).join('');
 s+=table(130,390,168,10,'url(#wood)')+monitor(200,96,100,64,[...Array(6)].map((_,r)=>[...Array(5)].map((_,c)=>R(206+c*18,102+r*9,16,7,r==0?'#3a8a5a':'#e8f0e8')).join('')).join(''));
 s+=R(150,152,40,18,'#333','rx="3"')+R(154,154,32,5,'#9fd')+[0,1,2].map(r=>[0,1,2,3].map(c=>R(154+c*8,161+r*3,6,2,'#888')).join('')).join('')+R(160,140,20,14,'#fff')+R(316,152,40,14,'#f4f0e6')+R(320,146,38,8,'#e8e0cc')+[0,1,2,3].map(k=>E(370,166-k*3,8,2.5,'url(#gold)')).join('')+L(300,166,318,160,'#222',2);return s},
banker(){let s=room('#d8d4c8','#c4beb0','#7a7466',170)+C(320,90,56,'#9aa0a6','stroke="#6a7076" stroke-width="8"')+C(320,90,40,'#8a9096')+[...Array(6)].map((_,k)=>{const a=k*Math.PI/3;return L(320,90,320+Math.cos(a)*30,90+Math.sin(a)*30,'#5a6066',5)}).join('')+C(320,90,10,'#5a6066')+R(258,30,8,120,'#6a7076');
 s+=R(30,30,180,60,'#1a3a6a')+R(36,36,168,48,'#2a5a9a')+[0,1,2].map(k=>R(46+k*54,46,44,28,'#3a6aaa')).join('');
 s+=R(0,150,400,100,'#8a6a4a')+R(0,144,400,10,'#a8845a')+R(0,90,400,56,'#cfe6f2',op(.35))+R(0,90,400,56,'url(#glass)')+[0,100,200,300,399].map(x=>L(x,90,x,146,'#999',2)).join('')+R(160,136,80,10,'#5a4a3a');
 s+=R(60,124,50,22,'#333','rx="3"')+R(66,118,38,8,'#4a7a3a')+[0,1,2,3].map(k=>R(130+k*0,140-k*3,40,4,'#6aa86a','stroke="#3a7a3a" stroke-width=".6"')).join('')+[0,1,2].map(k=>R(180+k*0,140-k*3,40,4,'#c8b06a','stroke="#8a7a3a" stroke-width=".6"')).join('')+R(260,128,30,18,'#222','rx="2"');
 s+=[0,1,2].map(k=>L(80+k*120,250,80+k*120,200,'url(#steel)',4)+C(80+k*120,198,5,'url(#gold)')).join('')+S('M80 206q60 14 120 0t120 0','#c42a2a',4);return s},
delivery(){let s=sky('#8cc8ee','#e8f5fb',150)+R(0,60,400,100,'#d8c8b0')+R(260,80,60,80,'#7a5232')+C(310,124,3,'#c9a04a')+window2(40,80,70,50,'trees','#fff')+R(0,150,400,100,'#9a9a94')+R(0,150,400,6,'#7a7a74');
 s+=sh(170,234,100)+P('M80 120h150v100h-150z','#f4f4f4')+P('M230 150h40l20 30v40h-60z','#e8e8e8')+P('M236 156h30l14 24h-44z','#9fd3ee')+R(80,180,210,10,'#2a5bd7')+C(120,222,14,'#1b1b1b')+C(120,222,6,'#aaa')+C(260,222,14,'#1b1b1b')+C(260,222,6,'#aaa')+R(84,124,142,52,'#3a3a3a',op(.12));
 s+=box(300,206,30,26)+box(306,184,22,22,'#d4a870')+box(338,214,40,20,'#b8884a');
 s+=L(36,240,48,170,'#555',3)+L(48,170,56,170,'#555',3)+L(36,240,70,240,'#555',3)+C(40,242,5,'#222')+box(40,212,28,26)+box(42,190,24,22,'#d4a870');return s},
journalist(){let s=room('#e8e4dc','#c4bcb0','#7a7266',170)+window2(20,24,84,80,'street','#fff')+[0,1,2].map(k=>pic(130+k*70,30,54,40,R(134+k*70,34,46,6,'#222')+[0,1,2,3].map(r=>R(134+k*70,44+r*6,r%2?20:46,2,'#888')).join('')+R(160+k*70,44,20,16,'#9ab'))).join('');
 s+=table(40,370,168,10,'url(#wood)')+monitor(150,104,90,60,R(156,110,78,8,'#c42a2a')+[0,1,2,3,4].map(k=>R(156,124+k*7,60+(k%2)*18,3,'#bbb')).join(''));
 s+=[0,1,2,3,4].map(k=>R(60,160-k*4,60,4,pick(['#f4f0e6','#ece6d8']),'stroke="#ccc" stroke-width=".5"')).join('')+R(64,140,52,4,'#222')+R(260,152,44,16,'#f4f0e6')+[0,1,2].map(k=>L(264,156+k*4,300,156+k*4,'#88a',.8)).join('')+L(306,166,322,150,'#2a5bd7',2)+R(330,150,20,16,'#222','rx="3"')+C(340,156,3,'#c33')+R(330,144,20,6,'#555');
 s+=S('M90 120q6 10 0 20','#2a5bd7',1.5)+R(78,132,24,30,'#fff','stroke="#2a5bd7" stroke-width="1.5" rx="2"').replace('<rect','<rect transform="rotate(10 90 146)"')+R(82,138,16,4,'#2a5bd7');return s},
anchor(){let s=room('#0a1a3a','#1a2a4a','#0a0f1e',160)+R(40,16,320,116,'#0b2a6a')+R(46,22,308,104,'#103a8a')+[...Array(9)].map((_,k)=>L(46+k*38,22,46+k*38,126,'#2a5aaa',.6)).join('')+[...Array(4)].map((_,k)=>L(46,40+k*24,354,40+k*24,'#2a5aaa',.6)).join('')+P('M90 60q20-14 40 0t30 10q-10 20-30 10t-40-20zM200 50q30-10 60 4q10 20-10 26q-30 4-50-30zM280 90q20-6 40 6q-10 14-30 10z','#3a8ad6',op(.8))+R(40,16,320,116,'url(#glass)');
 s+=R(300,4,60,16,'#c42a2a','rx="3"')+R(304,7,52,10,'#ff4a4a')+E(330,12,40,14,'#ff4a4a',op(.2));
 s+=sh(200,246,160)+P('M60 170H340L360 210H40Z','#e8ecf4')+R(40,210,320,36,'#c8d0e0')+R(40,210,320,6,'#2a5bd7')+P('M60 170H340L344 176H56Z','#fff',op(.6))+R(160,190,80,8,'#0b2a6a',op(.0));
 s+=R(196,140,8,30,'#222')+R(192,132,16,12,'#333','rx="6"')+R(110,160,40,8,'#f4f4f4')+R(250,160,30,10,'#222','rx="2"')+R(253,162,24,6,'#3a8ad6');
 s+=[30,370].map(x=>sh(x,248,20)+L(x,248,x-14,210,'#222',3)+L(x,248,x+14,210,'#222',3)+R(x-18,190,36,24,'#222','rx="3"')+C(x,202,8,'#333')+C(x,202,5,'#0b2a4a')).join('');return s},
manager(){let s=room('#e4e0d8','#5a4a3a','#2a2018',172)+R(220,10,170,130,'#cfe6f6')+view(224,14,162,122,'street')+[0,1,2].map(k=>L(224+k*54,14,224+k*54,136,'#555',3)).join('')+`<rect x="220" y="10" width="170" height="130" fill="none" stroke="#555" stroke-width="5"/>`;
 s+=pic(30,30,90,60,R(36,36,78,48,'#fff')+[0,1,2,3,4].map(k=>R(44+k*14,76-k*8-6,10,k*8+6,['#3a8ad6','#3a8ad6','#2aa775','#2aa775','#f2a630'][k])).join('')+S('M44 70l14-8 14 4 14-14 14-8','#c42a2a',1.5))+plant(150,170,1.3);
 s+=sh(250,170,40)+R(220,100,60,70,'#1a1a1a','rx="10"')+R(224,104,52,40,'#2a2a2a','rx="8"')+R(216,140,68,16,'#1a1a1a','rx="6"');
 s+=table(80,340,170,14,'#4a2a14','#2a1a0a')+R(90,190,240,50,'#3a2010')+R(170,144,60,26,'#222','rx="2"')+P('M164 170h72l4 4h-80z','#333')+R(174,148,52,18,'#2a5bd7',op(.6))+R(260,158,40,12,'#c9a04a','rx="2"')+R(264,160,32,8,'#2a1a0a')+E(120,168,10,4,'#e8e0d0')+R(112,154,16,14,'#fff','rx="2"');return s},
guard(){let s=room('#2a2e38','#2a2e34','#14161a',170)+R(30,20,340,110,'#14161c','rx="4"');
 s+=[0,1].map(r=>[0,1,2,3].map(c=>{const x=40+c*82,y=28+r*50;return R(x,y,74,44,'#0b0f14')+R(x+2,y+2,70,40,pick(['#3a4a5a','#4a5a4a','#3a3a4a']))+R(x+2,y+28,70,14,'#2a3a2a',op(.6))+R(x+10+((c*17+r*9)%40),y+12,8,16,'#8a9aaa',op(.6))+C(x+66,y+6,2,'#e23')+R(x+2,y+2,70,40,'url(#glass)',op(.4))}).join('')).join('');
 s+=table(40,360,170,10,'#4a4e58','#2a2e38')+R(70,150,40,20,'#222','rx="2"')+R(74,154,32,12,'#3a8ad6',op(.6));
 s+=G('rotate(-60 180 162)',R(160,156,40,10,'#222','rx="4"')+R(196,154,10,14,'#555','rx="2"')+C(204,161,4,'#fff6c8'))+R(240,140,16,30,'#222','rx="3"')+R(246,128,3,14,'#222')+R(243,146,10,8,'#3a5')+R(286,150,40,14,'#e8e4dc');
 s+=sh(330,170,20)+P('M312 168q2-16 18-16q16 0 18 16z','#1a2a4a')+R(306,164,48,6,'#111','rx="3"')+C(330,158,4,'url(#gold)');
 s+=E(200,140,180,20,'#3a8ad6','opacity=".12" filter="url(#bl2)"');return s},
cleaner(){let s=room('#e8ecee','#d4dce0','#8a9499',150)+[0,1,2,3].map(k=>R(10+k*100,40,70,110,'#c8d0d6')+R(14+k*100,44,62,106,'#dde4e8')+C(66+k*100,96,3,'#999')).join('')+E(200,200,180,20,'#fff',op(.35));
 s+=sh(140,242,60)+R(90,170,100,10,'#2a5bd7')+R(96,180,8,58,'#555')+R(176,180,8,58,'#555')+R(90,210,100,8,'#2a5bd7')+C(98,240,5,'#222')+C(182,240,5,'#222')+R(100,140,40,30,'#1a1a1a','rx="3"')+R(146,148,36,22,'#e8c400','rx="3"')+R(150,190,26,20,'#c42a2a','rx="3"')+R(110,186,30,24,'#2aa775','rx="3"')+L(160,150,170,60,'#c9a04a',3)+P('M162 60l16 0-4 10h-8z','#4a6aaa');
 s+=sh(260,240,26)+P('M236 240l6-40h36l6 40z','#e8c400')+E(260,200,18,5,'#c8a400')+L(250,200,240,60,'#888',3)+P('M232 60h16l2 6h-20z','#ddd');
 s+=sh(340,244,22)+P('M322 242l18-60l18 60z','#f2d21a')+P('M340 196l-6 24h12z','#111')+C(340,226,2,'#111')+E(300,240,40,4,'#9fd8f0',op(.6))+sh(50,244,18)+R(32,200,36,44,'#5a6a5a','rx="4"')+R(28,196,44,6,'#4a5a4a','rx="2"');return s},
factory(){let s=room('#5a6066','#4a4e54','#2a2c30',150)+[0,1,2,3,4].map(k=>R(k*90,0,6,150,'#3a3e44')).join('')+S('M0 30H400M0 44H400','#8a6a3a',6)+S('M60 30v40M320 44v30','#8a6a3a',6)+[100,300].map(x=>lamp(x,50,'#3a3a3a')).join('');
 s+=R(20,80,90,80,'#2a6ad0','rx="3"')+R(28,90,40,26,'#0a2a1e')+[0,1,2].map(k=>C(86,94+k*18,5,pick(['#e23','#3f9','#fc3']))).join('')+R(20,80,90,80,'url(#cyl)','rx="3" opacity=".2"');
 s+=sh(240,206,150)+R(90,170,300,16,'#333','rx="8"')+[...Array(15)].map((_,k)=>C(98+k*20,178,6,'#555','stroke="#222" stroke-width="1"')).join('')+R(100,186,10,50,'#444')+R(370,186,10,50,'#444')+[0,1,2,3].map(k=>box(120+k*66,146,40,24)).join('');
 s+=L(330,60,330,110,'#e8a400',10)+L(330,110,290,130,'#e8a400',8)+L(290,130,292,146,'#555',4)+R(316,52,28,14,'#555')+C(330,110,7,'#555')+C(290,130,5,'#555');
 s+=helmet(60,236)+cone(30,246)+R(0,236,400,4,'#e8c400',op(.7));return s},
technician(){let s=room('#e6e8ea','#c8ccd0','#7a8086',168)+R(90,30,220,60,'#f4f6f7','rx="8"')+R(90,30,220,60,'url(#cyl)','rx="8" opacity=".1"')+R(110,70,180,6,'#d4d8dc')+[...Array(10)].map((_,k)=>L(116+k*18,76,116+k*18,84,'#bbb',1.5)).join('')+R(260,40,30,6,'#3fd',op(.5))+P('M120 30h160v-4h-160z','#ccc')+R(120,40,40,24,'#e6e8ea','rx="2"').replace('fill="#e6e8ea"','fill="#d8dce0"');
 s+=P('M100 90l-20 20','none','stroke="#999" stroke-width="2"')+R(112,36,60,30,'#3a3e44',op(.0));
 s+=G('rotate(6 50 160)',L(30,30,22,240,'#c0c4c8',5)+L(70,30,78,240,'#c0c4c8',5)+[0,1,2,3,4,5].map(i=>L(28-i*1.4+2,60+i*30,72+i*1.4-2,60+i*30,'#c0c4c8',4)).join(''));
 s+=sh(320,212,64)+R(270,150,100,60,'#f2f4f5','rx="4"')+C(340,180,24,'#d8dce0','stroke="#bbb" stroke-width="2"')+[0,1,2,3].map(k=>L(340,180,340+Math.cos(k*1.57)*20,180+Math.sin(k*1.57)*20,'#aaa',4)).join('')+[0,1,2,3,4].map(k=>L(280,160+k*10,306,160+k*10,'#bbb',2)).join('');
 s+=sh(170,244,44)+R(130,206,80,36,'#c42a2a','rx="4"')+R(126,200,88,8,'#a82222','rx="3"')+S('M150 200q20-18 40 0','#333',4)+L(210,206,240,190,'#c0c4c8',3)+R(236,184,10,12,'#c0c4c8');
 s+=[0,1].map(k=>C(240+k*28,232,11,'#f4f4f4','stroke="#333" stroke-width="2"')+L(240+k*28,232,244+k*28,226,'#c33',1.5)).join('')+S('M240 243q14 6 28 0','#2a5bd7',2)+S('M268 243q20 6 40-6','#c42a2a',2);return s},
psych(){let s=room('#e8ddd0','#a8886a','#5a4434',168)+books(300,20,90,140,4,['#7a5a4a','#4a6a6a','#8a7a5a','#5a4a6a','#c9b48a'])+window2(30,24,80,80,'trees','#f4f0e6')+lamp(200,10,'#c9a04a');
 s+=pic(140,30,60,44,P('M154 54q0-14 16-14q16 0 16 14q4 10-6 14h-20q-10-4-6-14z','#e8a8b8')+S('M170 40v26M160 48q10 4 20 0','#c87888',1));
 s+=sh(110,236,80)+R(40,180,150,36,'#6a8a7a','rx="10"')+R(36,150,40,66,'#5a7a6a','rx="12"')+R(76,170,108,20,'#7a9a8a','rx="8"')+R(40,214,6,22,'#4a2e18')+R(180,214,6,22,'#4a2e18')+R(150,158,26,16,'#e8d8b8','rx="6"');
 s+=sh(300,236,40)+R(270,170,64,50,'#8a5a3a','rx="10"')+R(266,150,72,30,'#7a4a2a','rx="10"')+R(262,170,12,40,'#6a3a1a','rx="5"')+R(330,170,12,40,'#6a3a1a','rx="5"')+R(280,186,46,20,'#9a6a4a','rx="6"');
 s+=sh(220,236,22)+R(200,208,40,6,'#c9a06a')+R(214,214,6,22,'#8a6a40')+R(206,198,20,10,'#fff')+P('M210 198q6-6 12 0','#fff')+R(226,196,10,12,'#4a8a6a','rx="2"')+R(270,140,30,20,'#f4f0e6').replace('<rect','<rect transform="rotate(-10 285 150)"')+E(200,236,150,10,'#a87a5a',op(.4));return s},
inspector(){let s=room('#a8aeb4','#8a8e92','#4a4e52',165)+R(0,150,400,15,'#e8c400')+[...Array(10)].map((_,k)=>P(`M${k*44} 150l20 0-20 15h-20z`,'#222')).join('')+lamp(200,8,'#3a3a3a');
 s+=shelves(20,20,150,120,3,'#e8641a',sy=>[0,1,2].map(k=>box(30+k*46,sy-30,38,30)).join(''))+R(20,20,150,120,'#e8641a',op(.0));
 s+=P('M250 30l24 40h-48z','#f2d21a','stroke="#111" stroke-width="3"')+P('M250 44l-2 14h4z','#111')+C(250,62,2,'#111')+R(290,30,40,40,'#2a8a4a','rx="3"')+P('M300 50h20M310 40v20','none','stroke="#fff" stroke-width="4"')+R(340,34,40,32,'#c42a2a','rx="3"')+R(348,40,24,20,'#fff',op(.3));
 s+=sh(360,240,14)+R(350,186,20,52,'#c42a2a','rx="8"')+R(354,178,12,10,'#222')+S('M366 182q14 0 10 20','#222',3)+R(352,200,16,10,'#fff',op(.8));
 s+=cone(80,240)+cone(110,244)+cone(140,240)+S('M80 220L140 220','#e8c400',3);
 s+=sh(230,242,40)+helmet(210,236,'#f2f2f2')+G('rotate(-8 260 220)',R(244,196,36,46,'#8a6a3a','rx="3"')+R(248,204,28,36,'#fff')+R(254,192,16,8,'#c0c4c8','rx="2"')+[0,1,2,3].map(k=>R(252,210+k*7,4,4,'none','stroke="#3a8" stroke-width="1"')+P(`M252 ${213+k*7}l2 2 3-4`,'none','stroke="#3a8" stroke-width="1"')+R(260,211+k*7,14,2,'#999')).join(''))+P('M170 236l8-30h24l8 30z','#ff6a1a')+R(172,218,36,4,'#d8ff3a');return s},
guide(){let s=sky('#5ab0e8','#f6e6c8',140)+C(80,40,16,'#fff6c0')+P('M0 120Q100 100 200 116T400 110V250H0Z','#e8cc90')+P('M0 140Q200 126 400 144V250H0Z','#dcb878');
 s+=P('M250 120L300 50L350 120Z','#d8b070')+P('M300 50L350 120H320Z','#b89050')+P('M330 122L360 82L390 122Z','#d0a868')+P('M360 82L390 122H372Z','#b08848');
 s+=[0,1,2,3,4].map(k=>{const x=60+k*34,h=k==2?50:90-(k%2)*30;return R(x,170-h,16,h,'#e8dcc4')+R(x-3,170-h-6,22,6,'#d8ccb4')+[0,1,2].map(j=>L(x+4+j*4,170-h,x+4+j*4,170,'#c8bca4',1)).join('')+R(x,170-h,16,h,'url(#cyl)',op(.3))}).join('')+R(56,60,174,10,'#e8dcc4').slice(0,0)+R(50,166,180,8,'#c8bca4')+R(56,74,110,10,'#e8dcc4');
 s+=sh(270,236,22)+L(270,236,270,180,'#5a3a20',4)+R(240,170,60,36,'#f4ecd8','stroke="#5a3a20" stroke-width="3"')+S('M248 196l10-12 10 6 12-14 12 8','#c42a2a',1.5)+C(282,186,3,'#2a5bd7');
 s+=L(150,240,150,160,'#555',2)+P('M150 160h26l-6 8 6 8h-26z','#e23d4a')+sh(150,242,10);
 s+=sh(60,244,26)+R(40,216,40,28,'#8a5a30','rx="6"')+R(50,210,20,8,'none','stroke="#5a3a20" stroke-width="2"')+R(90,226,24,16,'#222','rx="3"')+C(102,234,5,'#333')+C(102,234,3,'#0b2a4a');return s}
});

/* ============ العملات ============ */
const star=(cx,cy,r,f,rot=0)=>{let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5+rot,rr=k%2?r*.4:r;d+=(k?'L':'M')+(cx+Math.cos(a)*rr).toFixed(2)+' '+(cy+Math.sin(a)*rr).toFixed(2)}return P(d+'Z',f)};
const cres=(cx,cy,r,f,bg,dx=.3,dy=0)=>C(cx,cy,r,f)+C(cx+r*dx,cy+r*dy,r*.8,bg);
const hs=(cols)=>{const h=40/cols.length;return cols.map((c,k)=>R(0,k*h,60,h+.2,c)).join('')};
const vs=(cols)=>{const w=60/cols.length;return cols.map((c,k)=>R(k*w,0,w+.2,40,c)).join('')};
const serr=(w,n,c,bgw=60)=>{let d=`M0 0H${w}`;const h=40/n;for(let k=0;k<n;k++)d+=`L${w+6} ${k*h+h/2}L${w} ${(k+1)*h}`;return P(d+'H0Z',c)};
const UJ=(w,h)=>{const sx=w/60,sy=h/40;return G(`scale(${sx} ${sy})`,R(0,0,60,40,'#012169')+L(0,0,60,40,'#fff',8)+L(60,0,0,40,'#fff',8)+L(0,0,60,40,'#c8102e',2.6)+L(60,0,0,40,'#c8102e',2.6)+R(24,0,12,40,'#fff')+R(0,14,60,12,'#fff')+R(26.5,0,7,40,'#c8102e')+R(0,16.5,60,7,'#c8102e'))};
const FL={
sa:()=>R(0,0,60,40,'#006c35')+S('M14 14q4-4 8 0t8 0t8 0t8 0','#fff',1.6)+S('M16 19q6-3 12 0t12 0','#fff',1.2)+L(14,28,46,28,'#fff',1.6)+L(44,26,44,30,'#fff',1.4),
ae:()=>hs(['#00732f','#fff','#000'])+R(0,0,15,40,'#ff0000'),
kw:()=>hs(['#007a3d','#fff','#ce1126'])+P('M0 0L15 13.3V26.7L0 40Z','#000'),
qa:()=>R(0,0,60,40,'#8a1538')+serr(16,9,'#fff'),
bh:()=>R(0,0,60,40,'#ce1126')+serr(18,5,'#fff'),
om:()=>R(0,0,60,40,'#db161b')+R(16,0,44,13.3,'#fff')+R(16,26.7,44,13.3,'#008000')+S('M5 5l6 6M11 5l-6 6','#fff',1.3)+C(8,8,2,'#fff'),
ye:()=>hs(['#ce1126','#fff','#000']),
jo:()=>hs(['#000','#fff','#007a3d'])+P('M0 0L30 20L0 40Z','#ce1126')+star(10,20,3.2,'#fff'),
eg:()=>hs(['#ce1126','#fff','#000'])+P('M30 15l-4 3 1 6 3 2 3-2 1-6z','#c09300'),
lb:()=>R(0,0,60,10,'#ed1c24')+R(0,10,60,20,'#fff')+R(0,30,60,10,'#ed1c24')+P('M30 11l-9 17h18z','#00a651')+R(29,27,2,3,'#7a4a20'),
sy:()=>hs(['#007a3d','#fff','#000'])+star(20,20,3,'#ce1126')+star(30,20,3,'#ce1126')+star(40,20,3,'#ce1126'),
iq:()=>hs(['#ce1126','#fff','#000'])+S('M20 21q3-3 5 0t5 0M33 19v4M36 18q3 4 6 2','#007a3d',1.4),
ly:()=>R(0,0,60,10,'#e70013')+R(0,10,60,20,'#000')+R(0,30,60,10,'#239e46')+cres(28,20,6,'#fff','#000',.32)+star(35,20,2.6,'#fff'),
tn:()=>R(0,0,60,40,'#e70013')+C(30,20,10,'#fff')+cres(29,20,7,'#e70013','#fff',.3)+star(32,20,3.4,'#e70013'),
dz:()=>vs(['#006233','#fff'])+cres(31,20,9,'#d21034','#fff',.3)+star(34,20,4,'#d21034'),
ma:()=>R(0,0,60,40,'#c1272d')+`<path d="${[0,1,2,3,4].map(k=>{const a=-Math.PI/2+k*4*Math.PI/5;return (k?'L':'M')+(30+Math.cos(a)*9).toFixed(1)+' '+(20+Math.sin(a)*9).toFixed(1)}).join('')}Z" fill="none" stroke="#006233" stroke-width="1.6"/>`,
sd:()=>hs(['#d21034','#fff','#000'])+P('M0 0L22 20L0 40Z','#007229'),
mr:()=>R(0,0,60,40,'#00a95c')+R(0,0,60,6,'#d01c1f')+R(0,34,60,6,'#d01c1f')+C(30,18,9,'#ffd700')+C(30,13.5,8.5,'#00a95c')+star(30,15,3,'#ffd700'),
us:()=>[...Array(13)].map((_,k)=>R(0,k*40/13,60,40/13+.1,k%2?'#fff':'#b22234')).join('')+R(0,0,26,21.5,'#3c3b6e')+[...Array(20)].map((_,k)=>C(3+(k%5)*5,3+Math.floor(k/5)*5,.8,'#fff')).join(''),
eu:()=>R(0,0,60,40,'#003399')+[...Array(12)].map((_,k)=>star(30+Math.cos(k*Math.PI/6)*12,20+Math.sin(k*Math.PI/6)*12,1.8,'#ffcc00')).join(''),
gb:()=>UJ(60,40),
jp:()=>R(0,0,60,40,'#fff')+C(30,20,12,'#bc002d'),
cn:()=>R(0,0,60,40,'#de2910')+star(10,10,6,'#ffde00')+star(20,4,2,'#ffde00')+star(24,8,2,'#ffde00')+star(24,13,2,'#ffde00')+star(20,17,2,'#ffde00'),
in:()=>hs(['#ff9933','#fff','#138808'])+C(30,20,5,'none','stroke="#000080" stroke-width="1"')+C(30,20,1,'#000080'),
pk:()=>R(0,0,60,40,'#01411c')+R(0,0,15,40,'#fff')+cres(38,20,9,'#fff','#01411c',.28,-.2)+star(44,15,3,'#fff'),
tr:()=>R(0,0,60,40,'#e30a17')+cres(24,20,10,'#fff','#e30a17',.25)+star(34,20,4,'#fff',-.3),
ru:()=>hs(['#fff','#0039a6','#d52b1e']),
ca:()=>R(0,0,15,40,'#d52b1e')+R(15,0,30,40,'#fff')+R(45,0,15,40,'#d52b1e')+star(30,19,9,'#d52b1e')+R(29.3,24,1.4,8,'#d52b1e'),
au:()=>R(0,0,60,40,'#012169')+UJ(30,20)+star(15,31,4,'#fff')+star(46,8,1.8,'#fff')+star(40,18,1.8,'#fff')+star(52,16,1.8,'#fff')+star(46,32,1.8,'#fff'),
ch:()=>R(0,0,60,40,'#d52b1e')+R(26,8,8,24,'#fff')+R(18,16,24,8,'#fff'),
kr:()=>R(0,0,60,40,'#fff')+C(30,20,9,'#003478')+P('M21 20a9 9 0 0 1 18 0a4.5 4.5 0 0 1-9 0a4.5 4.5 0 0 0-9 0z','#cd2e3a')+[[12,9],[48,9],[12,31],[48,31]].map(([x,y])=>G(`rotate(${x<30==y<20?-34:34} ${x} ${y})`,[0,1,2].map(k=>R(x-5,y-3.5+k*2.6,10,1.6,'#000')).join(''))).join(''),
br:()=>R(0,0,60,40,'#009c3b')+P('M30 5L55 20L30 35L5 20Z','#ffdf00')+C(30,20,8.5,'#002776')+S('M22 19q8-3 16 2','#fff',1.4),
mx:()=>vs(['#006847','#fff','#ce1126'])+C(30,20,5,'#8a6a2a')+E(30,24,6,2,'#4a8a3a'),
za:()=>R(0,0,60,20,'#e03c31')+R(0,20,60,20,'#001489')+S('M0 2L26 20L0 38M26 20H60','#fff',12)+S('M0 2L26 20L0 38M26 20H60','#007749',7)+P('M0 8L17 20L0 32Z','#ffb81c')+P('M0 11L13 20L0 29Z','#000'),
ng:()=>vs(['#008751','#fff','#008751']),
my:()=>[...Array(14)].map((_,k)=>R(0,k*40/14,60,40/14+.1,k%2?'#fff':'#cc0001')).join('')+R(0,0,30,22.8,'#010066')+cres(11,11.4,7,'#fc0','#010066',.32)+star(20,11.4,4,'#fc0'),
id:()=>hs(['#ce1126','#fff']),
th:()=>R(0,0,60,40,'#a51931')+R(0,6.7,60,26.6,'#fff')+R(0,13.3,60,13.4,'#2d2a4a'),
vn:()=>R(0,0,60,40,'#da251d')+star(30,20,9,'#ff0'),
ph:()=>hs(['#0038a8','#ce1126'])+P('M0 0L34 20L0 40Z','#fff')+C(11,20,3.5,'#fcd116')+star(4,5,1.6,'#fcd116')+star(4,35,1.6,'#fcd116')+star(28,20,1.6,'#fcd116'),
bd:()=>R(0,0,60,40,'#006a4e')+C(27,20,11,'#f42a41'),
se:()=>R(0,0,60,40,'#006aa7')+R(18,0,7,40,'#fecc00')+R(0,16.5,60,7,'#fecc00'),
no:()=>R(0,0,60,40,'#ba0c2f')+R(16,0,10,40,'#fff')+R(0,15,60,10,'#fff')+R(18.5,0,5,40,'#00205b')+R(0,17.5,60,5,'#00205b'),
dk:()=>R(0,0,60,40,'#c8102e')+R(18,0,6,40,'#fff')+R(0,17,60,6,'#fff'),
pl:()=>hs(['#fff','#dc143c']),
ar:()=>hs(['#74acdf','#fff','#74acdf'])+C(30,20,3.5,'#f6b40e')+[...Array(8)].map((_,k)=>L(30,20,30+Math.cos(k*.785)*6,20+Math.sin(k*.785)*6,'#f6b40e',1)).join(''),
nz:()=>R(0,0,60,40,'#012169')+UJ(30,20)+[[46,10],[40,20],[52,18],[46,32]].map(([x,y])=>star(x,y,2.6,'#fff')+star(x,y,1.8,'#c8102e')).join(''),
sg:()=>hs(['#ef3340','#fff'])+cres(11,10,6,'#fff','#ef3340',.35)+[0,1,2,3,4].map(k=>star(17+Math.cos(-Math.PI/2+k*1.257)*3.6,10+Math.sin(-Math.PI/2+k*1.257)*3.6,1.1,'#fff')).join(''),
ke:()=>R(0,0,60,40,'#000')+R(0,12,60,16,'#fff')+R(0,14,60,12,'#bb0000')+R(0,28,60,12,'#006600')+E(30,20,5,11,'#bb0000','stroke="#000" stroke-width="1.2"')+L(30,9,30,31,'#fff',1),
et:()=>hs(['#078930','#fcdd09','#da121a'])+C(30,20,8,'#0f47af')+star(30,20,5.5,'none').replace('fill="none"','fill="none" stroke="#fcdd09" stroke-width="1"'),
ua:()=>hs(['#0057b7','#ffd700'])
};
const QC=[
['ريال سعودي','ريال',"g",'السعودية','sa','#2f6b4a','#e6efd8','500'],
['درهم إماراتي','درهم',"g",'الإمارات','ae','#6a4a8a','#efe6f2','200'],
['دينار كويتي','دينار',"g",'الكويت','kw','#2a6a8a','#e2eef2','20'],
['ريال قطري','ريال',"g",'قطر','qa','#8a1538','#f4e4ea','100'],
['دينار بحريني','دينار',"g",'البحرين','bh','#b04a2a','#f6e8e0','20'],
['ريال عماني','ريال',"g",'عُمان','om','#3a5aa8','#e6eaf6','50'],
['ريال يمني','ريال',"a",'اليمن','ye','#7a4a2a','#f2e6d8','1000'],
['دينار أردني','دينار',"a",'الأردن','jo','#3a6a3a','#e8f0e0','50'],
['جنيه مصري','جنيه',"a",'مصر','eg','#8a6a2a','#f4ecd8','200'],
['ليرة لبنانية','ليرة',"a",'لبنان','lb','#2a6a5a','#e2f0ea','100000'],
['ليرة سورية','ليرة',"a",'سوريا','sy','#4a6a3a','#ecf0e0','5000'],
['دينار عراقي','دينار',"a",'العراق','iq','#2a5a7a','#e4ecf2','25000'],
['دينار ليبي','دينار',"a",'ليبيا','ly','#5a3a6a','#ece4f0','50'],
['دينار تونسي','دينار',"a",'تونس','tn','#8a2a3a','#f4e4e6','20'],
['دينار جزائري','دينار',"a",'الجزائر','dz','#2a6a4a','#e4f0e8','2000'],
['درهم مغربي','درهم',"a",'المغرب','ma','#a83a2a','#f6e6e0','200'],
['جنيه سوداني','جنيه',"a",'السودان','sd','#6a3a2a','#f0e6e0','1000'],
['أوقية موريتانية','أوقية',"a",'موريتانيا','mr','#2a7a4a','#e6f2e8','500'],
['دولار أمريكي','دولار',"m",'الولايات المتحدة','us','#3a5a3a','#e4ead8','100'],
['يورو','',"e",'الاتحاد الأوروبي','eu','#2a4a9a','#e6ecf8','50'],
['جنيه إسترليني','جنيه، باوند',"e",'بريطانيا','gb','#5a2a6a','#eee4f2','20'],
['ين ياباني','ين',"s",'اليابان','jp','#6a4a3a','#f2ebe2','10000'],
['يوان صيني','يوان، رنمينبي',"s",'الصين','cn','#a82a2a','#f6e2e2','100'],
['روبية هندية','روبية',"s",'الهند','in','#6a5a8a','#eeeaf4','500'],
['روبية باكستانية','روبية',"s",'باكستان','pk','#2a5a3a','#e4f0e6','1000'],
['ليرة تركية','ليرة',"e",'تركيا','tr','#3a4a8a','#e6e8f4','200'],
['روبل روسي','روبل',"e",'روسيا','ru','#8a4a2a','#f4e8e0','5000'],
['دولار كندي','دولار',"m",'كندا','ca','#7a2a3a','#f4e2e6','50'],
['دولار أسترالي','دولار',"f",'أستراليا','au','#2a6a8a','#e2f0f4','100'],
['فرنك سويسري','فرنك',"e",'سويسرا','ch','#a8402a','#f6e6e0','100'],
['وون كوري','وون',"s",'كوريا الجنوبية','kr','#8a6a2a','#f4eedc','50000'],
['ريال برازيلي','ريال',"m",'البرازيل','br','#2a7a5a','#e2f2ea','100'],
['بيزو مكسيكي','بيزو',"m",'المكسيك','mx','#7a3a6a','#f2e4ee','500'],
['راند جنوب أفريقي','راند',"f",'جنوب أفريقيا','za','#6a5a2a','#f0ecdc','200'],
['نايرا نيجيرية','نايرا',"f",'نيجيريا','ng','#2a6a3a','#e2f0e4','1000'],
['رينغيت ماليزي','رينغيت',"s",'ماليزيا','my','#2a4a7a','#e4eaf4','100'],
['روبية إندونيسية','روبية',"s",'إندونيسيا','id','#8a2a2a','#f4e2e2','100000'],
['بات تايلندي','بات',"s",'تايلاند','th','#5a3a7a','#ece4f4','1000'],
['دونغ فيتنامي','دونغ',"s",'فيتنام','vn','#2a6a6a','#e2f2f0','500000'],
['بيزو فلبيني','بيزو',"s",'الفلبين','ph','#3a5a9a','#e6eaf6','1000'],
['تاكا بنغلاديشي','تاكا',"s",'بنغلاديش','bd','#4a6a2a','#eaf0e0','1000'],
['كرونة سويدية','كرونة',"e",'السويد','se','#2a5a8a','#e2ecf6','500'],
['كرونة نرويجية','كرونة',"e",'النرويج','no','#8a3a3a','#f4e4e4','1000'],
['كرونة دنماركية','كرونة',"e",'الدنمارك','dk','#6a3a5a','#f0e4ec','200'],
['زلوتي بولندي','زلوتي',"e",'بولندا','pl','#8a4a5a','#f4e6ea','100'],
['بيزو أرجنتيني','بيزو',"m",'الأرجنتين','ar','#3a6a9a','#e4eef6','1000'],
['دولار نيوزيلندي','دولار',"f",'نيوزيلندا','nz','#7a3a2a','#f2e6e2','50'],
['دولار سنغافوري','دولار',"s",'سنغافورة','sg','#3a4a6a','#e6e8f0','50'],
['شلن كيني','شلن',"f",'كينيا','ke','#5a4a2a','#f0ecdc','1000'],
['بير إثيوبي','بير',"f",'إثيوبيا','et','#2a6a4a','#e2f0e8','200']
].map(([a,alt,c,cty,f,c1,c2,v])=>({a,alt,c,cty,h:'',f,col:[c1,c2],v}));
att('cur',()=>{const CIMG=KHAMMIN_DATA.CIMG;QC.forEach((q,i)=>{if(CIMG[i])q.img=CIMG[i]})});
/* تحديد الشخصية المطلوبة في الصور التي فيها أكثر من شخصية: [x,y,عرض,ارتفاع] كنسبة من الصورة، ثم أبعاد الصورة */
const FOCUS={cartoons:{'توم':[.42,.02,.58,.96,615,464],'جيري':[0,.46,.32,.54,615,464],'بشار':[.30,.22,.33,.40,265,376],'توم سوير':[.42,.24,.17,.52,800,566],'الأميرة ياقوت':[.02,.30,.70,.68,243,340],'تان تان':[.30,.10,.60,.80,630,630],'جريندايزر':[.40,.06,.25,.62,800,533],'جودي':[.30,.04,.44,.96,280,190],'دورايمون':[.08,.40,.32,.58,800,533],'زورو':[.20,.28,.70,.72,345,400],'ساندي بل':[.08,0,.62,.72,533,800],'شرشبيل':[.36,.06,.40,.94,336,297],'طمطم':[.42,0,.50,1,250,167],'بوجي':[.08,.20,.78,.80,115,166],'مازنجر':[0,.28,.80,.62,230,321],'ماشا':[.58,.38,.32,.30,350,350],'نيلز':[.55,.38,.42,.40,270,369]}};
const TITLEBOX={posters:{"ابن حميدو":[229,330,[0.03,0.02,0.94,0.22]],"أبي فوق الشجرة":[738,738,[0.28,0.42,0.42,0.24]],"استهلال":[662,800,[0.05,0.8,0.9,0.2]],"إسماعيلية رايح جاي":[561,800,[0.05,0.78,0.93,0.14]],"إشاعة حب":[349,500,[0.02,0.71,0.96,0.17]],"أفاتار":[534,800,[0.02,0.46,0.68,0.14]],"الأرض":[561,800,[0.06,0.6,0.76,0.18]],"الإرهاب والكباب":[564,800,[0.02,0.6,0.86,0.18]],"البريء":[228,330,[0.38,0.06,0.6,0.18]],"البوسطجي":[236,336,[0.08,0.23,0.64,0.2]],"الجزيرة":[600,800,[0.08,0.42,0.46,0.2]],"الجوكر":[534,800,[0.38,0.74,0.54,0.24]],"الحرام":[231,330,[0.3,0,0.4,0.17]],"الخلاص من شاوشانك":[639,800,[0.15,0.5,0.7,0.22]],"الخلية":[277,400,[0.25,0.64,0.58,0.2]],"الرجل العنكبوت":[260,383,[0.06,0.8,0.72,0.1]],"الرسالة":[571,800,[0.1,0.07,0.4,0.17],[0.33,0.3,0.5,0.22]],"الزوجة الثانية":[738,532,[0.08,0.62,0.68,0.22]],"الساحر أوز":[535,800,[0.1,0.37,0.86,0.38]],"السرعة والغضب":[235,350,[0.47,0.4,0.45,0.52]],"السفارة في العمارة":[241,330,[0.03,0.07,0.94,0.17]],"الطفيلي":[588,800,[0.04,0.74,0.82,0.14],[0.15,0.46,0.6,0.08]],"الطيب والشرس والقبيح":[266,372,[0.02,0.66,0.96,0.24]],"العار":[320,474,[0.33,0.72,0.64,0.2]],"العائد":[255,378,[0.03,0.79,0.94,0.12]],"العراب":[542,800,[0.15,0.05,0.58,0.24]],"العودة إلى المستقبل":[526,800,[0.02,0.03,0.48,0.15]],"الفك المفترس":[532,800,[0.15,0.1,0.6,0.15],[0.38,0.74,0.16,0.06]],"الفهد الأسود":[220,326,[0.2,0.78,0.6,0.14]],"الفيل الأزرق":[738,416,[0.58,0.12,0.42,0.6]],"الكرنك":[555,800,[0.02,0.26,0.5,0.18]],"الكيت كات":[738,738,[0.3,0.45,0.27,0.1]],"اللمبي":[738,694,[0.07,0.17,0.28,0.1]],"المدمر":[260,385,[0.02,0.75,0.96,0.15]],"المريخي":[250,375,[0.1,0.78,0.8,0.12]],"المصارع":[650,800,[0,0.03,1,0.13]],"المصير":[738,786,[0.15,0.06,0.65,0.3]],"الممر":[738,414,[0.2,0.05,0.7,0.65]],"المنتقمون":[539,800,[0.08,0.88,0.76,0.11]],"الناصر صلاح الدين":[303,400,[0.02,0.72,0.92,0.16]],"الناظر":[281,400,[0.06,0.7,0.6,0.15]],"إنديانا جونز":[257,388,[0.05,0,0.9,0.25]],"أوبنهايمر":[582,800,[0.1,0.8,0.8,0.1]],"إي تي":[533,800,[0.33,0.7,0.34,0.16]],"باب الحديد":[660,800,[0.06,0.15,0.72,0.17]],"بركة يقابل بركة":[182,268,[0.02,0.35,0.96,0.15]],"بن هور":[510,800,[0.2,0.14,0.6,0.46]],"بين القصرين":[274,400,[0.06,0.37,0.86,0.16]],"بين النجوم":[526,800,[0.03,0.9,0.94,0.07]],"تايتانيك":[657,800,[0.04,0.82,0.92,0.18]],"توب غان مافريك":[261,381,[0.18,0.78,0.62,0.12]],"تيتو":[231,330,[0.02,0.55,0.4,0.3]],"تينيت":[260,385,[0.03,0.17,0.18,0.1],[0.17,0.27,0.15,0.12],[0.36,0.38,0.16,0.13],[0.54,0.48,0.17,0.12],[0.7,0.57,0.22,0.14]],"جون ويك":[258,387,[0.25,0.34,0.6,0.2]],"حديقة الديناصورات":[535,800,[0.15,0.06,0.62,0.24]],"حرب كرموز":[315,420,[0.3,0.7,0.5,0.18]],"خلي بالك من زوزو":[315,420,[0.03,0.72,0.75,0.16]],"خيال رخيص":[261,385,[0.02,0.1,0.96,0.14]],"دعاء الكروان":[280,280,[0.35,0.08,0.5,0.2],[0.6,0.76,0.26,0.08]],"ذئب وول ستريت":[265,393,[0.12,0.08,0.76,0.24]],"ذيب":[559,800,[0.55,0.6,0.45,0.16]],"رد قلبي":[532,800,[0.04,0.5,0.92,0.22]],"روكي":[260,383,[0.02,0.07,0.96,0.16]],"زهايمر":[211,330,[0.15,0.06,0.6,0.18]],"ستموت في العشرين":[182,268,[0.02,0.12,0.96,0.22]],"سطار":[533,800,[0.28,0.48,0.6,0.35]],"سكر بنات":[738,552,[0.4,0.45,0.6,0.4]],"سيد الخواتم":[586,800,[0,0,1,0.16]],"شيء من الخوف":[568,800,[0.27,0.43,0.55,0.18],[0.55,0,0.45,0.05]],"شيرلوك هولمز":[365,273,[0.02,0.1,0.96,0.13]],"صعيدي في الجامعة الأمريكية":[569,800,[0.04,0.17,0.92,0.3]],"صمت الحملان":[220,326,[0.15,0.78,0.7,0.16]],"صوت الموسيقى":[533,800,[0.08,0.16,0.76,0.2]],"عسل أسود":[315,420,[0.04,0.02,0.5,0.24]],"عمارة يعقوبيان":[642,800,[0,0.6,0.75,0.4]],"عمر المختار":[663,800,[0.05,0.78,0.92,0.2]],"غزل البنات":[330,468,[0.03,0.03,0.94,0.18]],"فارس الظلام":[583,800,[0.08,0.89,0.84,0.08]],"فورست غامب":[533,800,[0.04,0.06,0.78,0.36]],"قائمة شندلر":[220,330,[0.03,0.1,0.94,0.16]],"قراصنة الكاريبي":[548,800,[0,0.78,1,0.14]],"قضية رقم 23":[264,377,[0.15,0.68,0.75,0.18]],"كازابلانكا":[540,800,[0.03,0.7,0.82,0.22]],"كثيب":[565,800,[0.08,0.72,0.84,0.1]],"كفرناحوم":[561,800,[0.43,0.1,0.55,0.18]],"كيرة والجن":[527,800,[0.1,0.7,0.45,0.17]],"لا لا لاند":[260,385,[0.03,0.27,0.72,0.1]],"لورنس العرب":[525,800,[0.05,0.06,0.9,0.12]],"ماتريكس":[553,800,[0.15,0.72,0.7,0.16]],"ماد ماكس طريق الغضب":[264,378,[0.08,0.1,0.86,0.68]],"هاري بوتر":[534,800,[0.02,0.03,0.96,0.22]],"هلأ لوين":[555,800,[0.02,0.5,0.5,0.28]],"همام في أمستردام":[327,468,[0.42,0.04,0.55,0.32]],"هيبتا":[280,400,[0.2,0.66,0.75,0.22]],"وجدة":[579,800,[0,0.4,1,0.17]],"وحيد في المنزل":[572,800,[0.04,0.03,0.92,0.16]],"ولاد رزق":[568,800,[0.08,0.43,0.8,0.33]],"نادي القتال":[500,750,[0.02,0.1,0.48,0.3]],"الرفاق الطيبون":[500,750,[0.1,0.46,0.8,0.18]],"12 رجلا غاضبا":[500,750,[0.02,0.46,0.96,0.12]],"طار فوق عش الوقواق":[500,750,[0,0.5,0.5,0.27]],"سبعة":[500,750,[0.02,0.77,0.96,0.21]],"الساموراي السبعة":[500,750,[0.15,0.14,0.55,0.66]],"إنقاذ الجندي رايان":[500,750,[0.05,0.7,0.9,0.13]],"مدينة الرب":[500,750,[0,0.4,1,0.18]],"الحياة جميلة":[500,750,[0,0.55,0.5,0.27]],"الميل الأخضر":[500,750,[0.05,0.05,0.9,0.18]],"المخطوفة":[500,750,[0.02,0.06,0.96,0.15]],"عازف البيانو":[500,750,[0.05,0.25,0.9,0.2]],"سايكو":[500,750,[0,0.11,0.62,0.24]],"الأسد الملك":[500,750,[0.2,0.37,0.72,0.31]],"المغادرون":[500,750,[0,0.33,0.56,0.22]],"ويبلاش":[500,750,[0,0.17,1,0.13]],"الهيبة":[500,750,[0.05,0.74,0.9,0.11]],"ليون المحترف":[500,750,[0,0.73,0.98,0.24]],"المشتبه بهم المعتادون":[500,750,[0.12,0.71,0.76,0.23]],"سينما باراديسو":[500,750,[0.05,0.59,0.9,0.3]],"المنبوذون":[500,750,[0.4,0.73,0.6,0.23]],"الفضائي":[500,750,[0.03,0.06,0.94,0.1]],"العصور الحديثة":[500,750,[0.02,0.32,0.86,0.34]],"النافذة الخلفية":[500,750,[0.02,0.3,0.96,0.12]],"جانغو الحر":[500,750,[0.1,0.38,0.78,0.2]],"البريق":[500,750,[0.08,0.18,0.78,0.48]],"وول إي":[500,750,[0.2,0.8,0.6,0.1]],"التاريخ الأمريكي إكس":[500,750,[0.7,0.03,0.3,0.94]],"إنها حياة رائعة":[500,750,[0,0.7,0.55,0.18],[0.45,0.55,0.55,0.2]]},devices:{"جيم بوي":[960,1164,[0.2,0.38,0.44,0.14]],"كيندل":[960,681,[0.62,0.18,0.2,0.13],[0.6,0.81,0.2,0.09]],"كاسيو":[960,960,[0.26,0.21,0.6,0.11]],"ديسكمان":[960,640,[0.36,0.2,0.36,0.34]],"إن جيج":[960,548,[0.43,0.07,0.2,0.11],[0.32,0.57,0.22,0.13]]}};
function tbMask(q,x,y,W,H,u){const [IW,IH,...bx]=q.tb,sc=Math.min(W/IW,H/IH),ox=x+(W-IW*sc)/2,oy=y+(H-IH*sc)/2,src=q.img[0];
 const rs=bx.map(b=>{const w=b[2]*IW*sc,h=b[3]*IH*sc,p=Math.max(5,Math.min(w,h)*.22);return `<rect x="${(ox+b[0]*IW*sc-p).toFixed(1)}" y="${(oy+b[1]*IH*sc-p).toFixed(1)}" width="${(w+2*p).toFixed(1)}" height="${(h+2*p).toFixed(1)}" rx="${(Math.min(w,h)/2+p).toFixed(1)}"/>`}).join('');
 return `<filter id="f${u}" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="250"><feGaussianBlur stdDeviation="3.2"/></filter><filter id="g${u}" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="7" edgeMode="duplicate"/><feComponentTransfer><feFuncR type="linear" slope=".9" intercept=".06"/><feFuncG type="linear" slope=".9" intercept=".06"/><feFuncB type="linear" slope=".9" intercept=".06"/></feComponentTransfer></filter><mask id="k${u}" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="250"><g fill="#fff" filter="url(#f${u})">${rs}</g></mask><g mask="url(#k${u})" class="tbm"><image href="${src}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" preserveAspectRatio="xMidYMid meet" filter="url(#g${u})"/><rect width="400" height="250" fill="#fff" opacity=".07"/></g>`}
function photoFocus(q,whole){const [src]=q.img,[fx,fy,fw,fh,IW,IH]=q.fc;
 let inner;
 if(whole){const sc=Math.min(340/IW,200/IH),W=IW*sc,H=IH*sc,x=200-W/2,y=125-H/2;
  inner=`<image href="${src}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" filter="url(#FCF)"/><rect x="${(x+fx*W).toFixed(1)}" y="${(y+fy*H).toFixed(1)}" width="${(fw*W).toFixed(1)}" height="${(fh*H).toFixed(1)}" rx="6" fill="none" stroke="#f6c84a" stroke-width="3" class="fcbox"/>`}
 else{const rw=fw*IW,rh=fh*IH,sc=Math.min(340/rw,200/rh),W=rw*sc,H=rh*sc,x=200-W/2,y=125-H/2;
  inner=`<g filter="url(#FCF)"><svg x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" viewBox="${(fx*IW).toFixed(1)} ${(fy*IH).toFixed(1)} ${rw.toFixed(1)} ${rh.toFixed(1)}" class="fczoom"><image href="${src}" width="${IW}" height="${IH}"/></svg></g>`}
 const base=photo(Object.assign({},q,{fcAll:1})),fid=(base.match(/id="(s\d+)"/)||[])[1];return base.replace(/<image [^>]*\/>/,()=>inner.split('#FCF').join('#'+fid))}
function photo(q){if(q.fc&&!q.fcAll)return photoFocus(q,false);const [src,w,h]=q.img;const sc=Math.min(340/w,200/h),W=w*sc,H=h*sc,x=200-W/2,y=125-H/2;const u=++uid;
 return `<svg direction="ltr" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="t${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset="1" stop-color="#22150c"/></linearGradient><radialGradient id="v${u}" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient><filter id="s${u}" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-opacity=".55"/></filter><filter id="b${u}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="14"/></filter></defs><rect width="400" height="250" fill="url(#t${u})"/>${[...Array(9)].map((_,k)=>`<line x1="0" y1="${k*30+8}" x2="400" y2="${k*30+2}" stroke="#000" stroke-opacity=".12"/>`).join('')}<ellipse cx="200" cy="110" rx="220" ry="120" fill="#ffe6b0" opacity=".12"/><image href="${src}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" filter="url(#s${u})"/>${q.tb?tbMask(q,x,y,W,H,u):''}<rect width="400" height="250" fill="url(#v${u})"/></svg>`}
const CC=[['all','الكل'],['noimg','بانتظار صورة'],['g','الخليج'],['a','الدول العربية'],['s','آسيا'],['e','أوروبا'],['m','الأمريكتان'],['f','أفريقيا وأوقيانوسيا'],['sep','حسب الاسم:'],['n:ريال','ريال'],['n:دينار','دينار'],['n:درهم','درهم'],['n:دولار','دولار'],['n:جنيه','جنيه'],['n:ليرة','ليرة'],['n:روبية','روبية'],['n:بيزو','بيزو'],['n:كرونة','كرونة'],['n:other','أسماء أخرى']];
QC.forEach(q=>q.h='المنطقة: '+CC.find(c=>c[0]==q.c)[1]);
function note(q){const [c1,c2]=q.col;let s=`<linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset="1" stop-color="#2a1a10"/></linearGradient><linearGradient id="nt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="ros"><stop offset="0" stop-color="${c1}" stop-opacity=".5"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/></radialGradient>`;
 s+=R(0,0,400,250,'url(#tb)')+[...Array(9)].map((_,k)=>L(0,k*30+8,400,k*30+2,'#000',1,op(.12))).join('')+E(200,110,220,120,'#ffe6b0',op(.12));
 s+=G('rotate(7 220 130)',sh(220,214,170)+R(56,52,320,160,c2,'rx="8"')+R(56,52,320,160,c1,'rx="8" opacity=".35"')+R(66,62,300,140,'none',`stroke="${c1}" stroke-width="1" rx="5" opacity=".6"`));
 let g=R(40,40,320,170,'url(#nt)','rx="8"')+R(40,40,320,170,c1,'rx="8" opacity=".2"')+R(300,40,60,170,c1,op(.35))+R(40,180,320,30,c1,op(.18));
 for(let k=0;k<16;k++){let d='M40 '+(52+k*10);for(let x=40;x<=360;x+=8)d+=`L${x} ${(52+k*10+Math.sin(x/14+k*.7)*4).toFixed(1)}`;g+=`<path d="${d}" fill="none" stroke="${c1}" stroke-width=".5" opacity=".28"/>`}
 g+=R(48,48,304,154,'none',`stroke="${c1}" stroke-width="2.5" rx="5"`)+R(54,54,292,142,'none',`stroke="${c1}" stroke-width=".8" rx="4" stroke-dasharray="2 2"`);
 g+=C(285,125,46,'url(#ros)')+[...Array(18)].map((_,k)=>E(285,125,40,14,'none',`stroke="${c1}" stroke-width=".6" opacity=".55" transform="rotate(${k*10} 285 125)"`)).join('')+C(285,125,12,c1,op(.25));
 g+=E(180,125,34,44,'#fff',op(.55))+E(180,125,34,44,'none',`stroke="${c1}" stroke-width="1.2" opacity=".5"`)+[...Array(8)].map((_,k)=>C(180,125,8+k*4,'none',`stroke="${c1}" stroke-width=".4" opacity=".3"`)).join('');
 g+=R(232,40,8,170,'url(#steel)',op(.7))+[...Array(14)].map((_,k)=>R(233,46+k*12,6,4,c1,op(.4))).join('');
 g+=G('translate(66 92) scale(1.15)',`<clipPath id="fc"><rect width="60" height="40" rx="2"/></clipPath><g clip-path="url(#fc)">${FL[q.f]()}</g>`+R(0,0,60,40,'none','stroke="#fff" stroke-width="2" rx="2"')+R(0,0,60,40,'url(#glass)','rx="2"'));
 const v=q.v,fs=v.length>4?26:36;
 g+=`<text x="${350-4}" y="${80}" text-anchor="end" font-family="Cairo" font-weight="900" font-size="${fs}" fill="${c1}">${v}</text><text x="58" y="194" font-family="Cairo" font-weight="900" font-size="${fs*.8}" fill="${c1}" opacity=".85">${v}</text>`;
 g+=`<text x="60" y="72" font-family="monospace" font-size="10" fill="#b0202a" letter-spacing="1">${String.fromCharCode(65+Math.floor(rnd()*26),65+Math.floor(rnd()*26))} ${Math.floor(1e6+rnd()*9e6)}</text>`+[...Array(4)].map((_,k)=>R(250,160+k*7,90-k*12,2,c1,op(.4))).join('');
 g+=R(40,40,320,170,'url(#glass)','rx="8"');
 s+=G('rotate(-4 200 125)',sh(200,212,175)+g);
 s+=[[330,214,16,'url(#gold)'],[358,226,13,'url(#steel)'],[312,234,12,'url(#steel)'],[60,224,15,'url(#gold)']].map(([x,y,r,f])=>sh(x,y+r*.6,r)+C(x,y,r,f)+C(x,y,r*.78,'none','stroke="#000" stroke-width=".8" opacity=".3"')+C(x,y,r*.4,'none','stroke="#000" stroke-width=".6" opacity=".25"')).join('');
 return s}

/* ============ الخبز ============ */
const rg=(id,a,b,cx=.42,cy=.35)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const GR=rg('cr','#f6cf86','#b5651f')+rg('cp','#fbf1da','#dcb57a')+rg('cd','#8a5a34','#3a1f0e')+rg('cg','#ffd98a','#c47a22')+rg('cw','#ffffff','#e6e0d4');
const seeds=(x,y,rx,ry,n,c='#f4e6c0')=>{let s='';for(let k=0;k<n;k++){const a=rnd()*6.28,r=Math.sqrt(rnd());s+=E(x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r,1.6,.9,c,`transform="rotate(${rnd()*180} ${x+Math.cos(a)*rx*r} ${y+Math.sin(a)*ry*r})"`)}return s};
const spots=(x,y,rx,ry,n,c='#6a3510',o=.6)=>{let s='';for(let k=0;k<n;k++){const a=rnd()*6.28,r=Math.sqrt(rnd());s+=E(x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r,2+rnd()*4,1.5+rnd()*2.5,c,op(o*(.5+rnd()*.5)))}return s};
const flour=(n=40)=>{let s='';for(let k=0;k<n;k++)s+=C(30+rnd()*340,180+rnd()*65,.6+rnd()*1.4,'#fff',op(.35+rnd()*.4));return s};
const wheat=(x,y,a=-20)=>G(`rotate(${a} ${x} ${y})`,L(x,y,x,y-70,'#c9a04a',1.6)+[...Array(7)].map((_,k)=>E(x-4,y-30-k*6,3,6,'#e0b860','transform="rotate(-25 '+(x-4)+' '+(y-30-k*6)+')"')+E(x+4,y-30-k*6,3,6,'#d8ac50','transform="rotate(25 '+(x+4)+' '+(y-30-k*6)+')"')).join(''));
const bake=(wall='url(#brick)')=>GR+R(0,0,400,130,wall)+R(0,0,400,130,'#000',op(.3))+R(0,0,400,130,'url(#wsh)')+R(0,122,400,128,'url(#wood)')+[...Array(6)].map((_,k)=>L(0,140+k*20,400,140+k*20,'#5a3a20',1,op(.35))).join('')+R(0,122,400,6,'#000',op(.25))+E(200,180,200,60,'#fff3d0',op(.1));
const board=(x,y,rx,ry)=>E(x,y+6,rx,ry,'#000','opacity=".35" filter="url(#bl)"')+E(x,y+3,rx,ry,'#7a4a24')+E(x,y,rx,ry,'#c08a52')+E(x,y,rx-6,ry-4,'none','stroke="#a8743e" stroke-width="1" opacity=".6"');
const cloth=(x,y,w,h,c='#c8322a')=>sh(x+w/2,y+h,w*.55)+P(`M${x} ${y}h${w}l8 ${h}h-${w+16}z`,'#f4ecdc')+[...Array(Math.floor(w/14))].map((_,k)=>R(x+4+k*14,y,6,h,c,op(.5))).join('')+[0,1,2].map(k=>R(x-k*2,y+k*h/3+4,w+k*4,4,c,op(.45))).join('');
const BR={
pita(){let s=bake()+board(200,190,150,44);
 [[150,176],[250,178],[200,166]].forEach(([x,y],i)=>s+=E(x,y+4,62,22,'#000',op(.2))+E(x,y,62,22,'url(#cp)')+E(x-10,y-4,40,12,'#fff6e2',op(.5))+spots(x,y,50,16,8,'#c08a40',.5)+E(x,y,62,22,'none','stroke="#c9a060" stroke-width="1.2"'));
 s+=P('M300 214a40 16 0 0 1 80 0z','url(#cp)')+P('M304 214a36 10 0 0 1 72 0z','#e8d2a8')+P('M306 214q34-10 68 0','none','stroke="#fffaf0" stroke-width="2"')+wheat(60,230,-30)+flour(30);return s},
samoli(){let s=bake('url(#tile)')+sh(200,236,150)+P('M60 230l20-60h240l20 60z','#a8794a')+P('M70 226l16-48h228l16 48z','#c89a64');
 for(let k=0;k<5;k++){const x=110+k*45,y=196-(k%2)*4;s+=G(`rotate(${-8+k*4} ${x} ${y})`,E(x,y+3,20,52,'#000',op(.2))+E(x,y,20,52,'url(#cg)')+E(x-5,y-12,8,30,'#fff5d8',op(.35))+L(x,y-38,x,y+38,'#b06a20',1.4,op(.6)))}
 s+=flour(20);return s},
tamees(){let s=bake()+board(200,186,175,54)+E(200,178,150,42,'#000',op(.2))+E(200,174,150,42,'url(#cr)')+E(200,174,138,34,'#e8a858',op(.5));
 for(let r=0;r<4;r++)for(let c=0;c<10;c++){const x=94+c*24+(r%2)*10,y=156+r*11;if(((x-200)/140)**2+((y-174)/34)**2<1)s+=E(x,y,6,3,'#a85a18',op(.55))}
 s+=seeds(200,172,130,30,110,'#2a1a10')+seeds(200,172,130,30,40)+spots(200,172,130,30,14,'#5a2a08',.5)+E(170,162,60,10,'#fff4d0',op(.25))+wheat(350,240,20);return s},
tannour(){let s=GR+R(0,0,400,250,'#3a2418')+R(0,0,400,140,'url(#brick)')+R(0,0,400,140,'#000',op(.45))+R(0,140,400,110,'#5a3a24');
 s+=E(100,140,74,22,'#7a4a2c')+P('M26 140V250H174V140Z','#8a5a34')+E(100,140,60,16,'#1a0804')+E(100,142,54,12,'url(#fire)')+E(100,120,90,50,'url(#glow)',op(.6))+R(26,140,148,110,'url(#cyl)',op(.4));
 s+=board(270,200,120,40)+E(270,190,96,32,'url(#cr)')+E(270,190,84,26,'#f0c078',op(.5))+spots(270,190,84,26,26,'#4a2006',.7)+spots(270,190,80,24,12,'#2a1004',.6)+E(250,182,40,8,'#fff4d0',op(.25));return s},
saj(){let s=bake('url(#brick)')+R(110,170,180,70,'#3a2a20')+E(200,232,90,12,'#1a0a04')+E(200,228,80,10,'url(#fire)')+E(200,200,110,50,'url(#glow)',op(.45));
 s+=P('M90 176Q200 96 310 176Z','#2a2a2e')+P('M96 174Q200 104 304 174','none','stroke="#555" stroke-width="2"');
 s+=P('M100 172Q200 102 300 172Q290 186 200 180Q110 186 100 172Z','url(#cp)',op(.95))+spots(200,150,80,14,30,'#a8743a',.6)+P('M100 172Q120 196 130 210','none','stroke="#e8d0a0" stroke-width="4"');
 s+=[0,1,2,3,4].map(k=>P(`M${300+k*2} ${230-k*5}q40-12 80 0l-6 4q-34-8-70 0z`,'#f2e0b8','stroke="#d8b880" stroke-width=".6"')).join('')+R(300,232,86,6,'#a07040');return s},
baguette(){let s=bake('url(#tile)')+board(200,196,170,40);
 [[-14,180],[-6,196]].forEach(([a,y])=>s+=G(`rotate(${a} 200 ${y})`,E(200,y+5,150,14,'#000',op(.2))+R(50,y-14,300,28,'url(#cr)','rx="14"')+[...Array(6)].map((_,k)=>P(`M${80+k*44} ${y-6}q14-6 28 4`,'#f8d898','stroke="#8a4a10" stroke-width="1.2"')).join('')+R(60,y-12,280,6,'#fff3cf',op(.3),'rx="3"')));
 s+=P('M310 120l50-6 10 80-46 6z','#d8c4a0')+P('M310 120l50-6 2 12-50 6z','#c8b090')+G('rotate(-8 340 100)',R(326,40,26,90,'url(#cr)','rx="13"'))+flour(30);return s},
croissant(){let s=bake()+board(200,196,140,40);
 const cr=(cx,cy,k)=>{let o='';const seg=[[-58,-4,14,18,-50],[-36,-14,16,22,-25],[-12,-20,18,25,0],[12,-20,18,25,0],[36,-14,16,22,25],[58,-4,14,18,50]];o+=E(cx,cy+8,70*k,16*k,'#000',op(.25));seg.forEach(([x,y,rx,ry,r])=>o+=E(cx+x*k,cy+y*k,rx*k,ry*k,'url(#cr)',`transform="rotate(${r} ${cx+x*k} ${cy+y*k})"`)+E(cx+x*k-3*k,cy+y*k-6*k,rx*.5*k,ry*.35*k,'#fff3cf',`opacity=".35" transform="rotate(${r} ${cx+x*k} ${cy+y*k})"`)+L(cx+x*k-rx*.6*k,cy+y*k,cx+x*k+rx*.6*k,cy+y*k,'#8a4a10',1.2*k,`opacity=".5" transform="rotate(${r+90} ${cx+x*k} ${cy+y*k})"`));return o};
 s+=cr(150,196,1)+cr(270,184,.8)+bowl(340,226,20,'#d82a3a')+flour(16);return s},
toast(){let s=bake('url(#tile)')+board(200,196,170,38);
 s+=E(120,206,80,10,'#000',op(.25))+R(50,140,120,64,'url(#cg)','rx="10"')+P('M50 156q60-26 120 0v-6q-60-28-120 0z','#c97a2a')+R(56,150,110,8,'#fff4d0',op(.3),'rx="4"');
 for(let k=0;k<5;k++){const x=190+k*30;s+=G(`rotate(${8+k*4} ${x} 210)`,P(`M${x-26} 210v-52q0-16 26-16t26 16v52z`,'#c07a30')+P(`M${x-22} 206v-46q0-12 22-12t22 12v46z`,'url(#cw)')+seeds(x,180,16,20,10,'#e8dcc0'))}return s},
simit(){let s=bake()+board(200,196,160,44);
 [[140,186,1],[262,192,.9]].forEach(([x,y,k])=>{s+=E(x,y+8,70*k,24*k,'#000',op(.25))+E(x,y,66*k,26*k,'none',`stroke="#a85a1a" stroke-width="${22*k}"`)+E(x,y,66*k,26*k,'none',`stroke="#d08a3a" stroke-width="${16*k}"`)+E(x,y-2,66*k,26*k,'none',`stroke="#f0b860" stroke-width="${5*k}" opacity=".5"`);for(let t=0;t<80;t++){const a=rnd()*6.28,r=66*k+(rnd()-.5)*16*k;s+=E(x+Math.cos(a)*r,y+Math.sin(a)*r*.4,1.6,.9,'#f8ecd0')}});
 s+=bowl(340,230,22,'#8a4a1a')+flour(10);return s},
pretzel(){let s=bake('url(#tile)')+board(200,196,150,44);
 const pr=(x,y,k)=>{const d=`M${x-50*k} ${y+20*k}C${x-80*k} ${y-30*k} ${x-30*k} ${y-50*k} ${x} ${y-10*k}C${x+30*k} ${y-50*k} ${x+80*k} ${y-30*k} ${x+50*k} ${y+20*k}C${x+30*k} ${y+40*k} ${x+10*k} ${y+20*k} ${x-20*k} ${y+30*k}M${x+20*k} ${y+30*k}C${x-10*k} ${y+20*k} ${x-30*k} ${y+40*k} ${x-50*k} ${y+20*k}`;
  let o=`<path d="${d}" fill="none" stroke="#000" stroke-width="${18*k}" opacity=".2" transform="translate(0 6)"/><path d="${d}" fill="none" stroke="#6a3008" stroke-width="${18*k}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#9a4a14" stroke-width="${13*k}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d88a40" stroke-width="${3*k}" opacity=".6"/>`;
  for(let t=0;t<26;t++)o+=R(x-60*k+rnd()*120*k,y-40*k+rnd()*70*k,2.4,2.4,'#fff','opacity=".85" transform="rotate(30)"').replace('transform="rotate(30)"','');return o};
 s+=pr(150,190,1)+pr(275,196,.75)+flour(10);return s},
naan(){let s=bake()+board(200,196,165,48);
 const nn=(x,y,a)=>G(`rotate(${a} ${x} ${y})`,P(`M${x-90} ${y}Q${x-60} ${y-36} ${x+20} ${y-30}Q${x+90} ${y-20} ${x+90} ${y}Q${x+90} ${y+24} ${x+20} ${y+30}Q${x-60} ${y+36} ${x-90} ${y}Z`,'url(#cp)')+spots(x,y,70,20,22,'#3a1a06',.7)+spots(x,y,70,22,12,'#c08a40',.5)+E(x-10,y-8,50,10,'#fff6d8',op(.35)));
 s+=E(200,206,120,22,'#000',op(.2))+nn(180,196,-6)+nn(230,178,4)+[...Array(10)].map(()=>E(150+rnd()*120,170+rnd()*30,3,1.5,'#3a8a2a')).join('')+bowl(340,226,22,'#e8a030');return s},
tortilla(){let s=bake('url(#tile)')+cloth(90,200,220,30,'#2a8a4a');
 for(let k=0;k<7;k++)s+=E(200,198-k*4,100,24,'#eadcb4','stroke="#d8c498" stroke-width="1"');
 s+=E(200,170,100,24,'url(#cp)')+spots(200,170,80,18,18,'#a8743a',.6)+P('M260 236q40-50 100-30q-10 30-100 30z','#eadcb4','stroke="#d8c498"')+bowl(80,236,24,'#c83a2a')+bowl(330,180,18,'#3a8a3a');return s},
focaccia(){let s=bake()+sh(200,236,150)+R(60,140,280,90,'#555','rx="6"')+R(66,144,268,80,'url(#cr)','rx="4"')+R(66,144,268,20,'#fff4d0',op(.2));
 for(let r=0;r<4;r++)for(let c=0;c<11;c++)s+=E(80+c*24+(r%2)*10,156+r*18,4,3,'#a8601a',op(.6));
 for(let k=0;k<9;k++){const x=80+rnd()*240,y=152+rnd()*60;s+=E(x,y,6,5,'#2a2a1a')+E(x-1,y-1,2,1.5,'#888',op(.6))}
 for(let k=0;k<7;k++){const x=80+rnd()*240,y=152+rnd()*60;s+=C(x,y,5,'#d8322a')+C(x-1.5,y-1.5,1.5,'#fff',op(.5))}
 for(let k=0;k<8;k++){const x=80+rnd()*240,y=152+rnd()*60,a=rnd()*180;s+=G(`rotate(${a} ${x} ${y})`,L(x-8,y,x+8,y,'#3a6a2a',1.2)+[...Array(5)].map((_,j)=>E(x-6+j*3,y-2,1,3,'#4a8a3a')).join(''))}
 s+=flour(10);return s},
ciabatta(){let s=bake()+board(200,198,170,40)+flour(40);
 s+=G('rotate(-4 140 186)',P('M70 196q-6-30 30-36l90 2q30 6 26 34q-4 16-74 16t-72-16z','url(#cp)')+spots(140,180,64,14,10,'#c08a40',.5)+[...Array(20)].map(()=>C(80+rnd()*120,175+rnd()*20,1+rnd()*2,'#fff',op(.7))).join(''));
 s+=P('M240 200v-36q0-10 40-12t48 12v36z','#d8a058')+P('M246 196v-30q0-6 36-8t40 8v30z','#f4e6c8');for(let k=0;k<18;k++)s+=E(252+rnd()*64,168+rnd()*24,1.5+rnd()*3,1+rnd()*2.5,'#c8b080');return s},
bagel(){let s=bake('url(#tile)')+board(200,198,170,42);
 const bg=(x,y,k)=>E(x,y+8,48*k,18*k,'#000',op(.25))+E(x,y,46*k,28*k,'url(#cr)')+E(x,y-4,30*k,12*k,'#fff4d0',op(.3))+E(x,y,12*k,7*k,'#6a3a1a')+E(x,y,12*k,7*k,'none','stroke="#8a4a14" stroke-width="2"')+seeds(x,y,40*k,22*k,24*k,'#f8ecd0');
 s+=bg(120,188,1)+bg(210,200,.9)+P('M270 196a42 18 0 0 1 84 0z','url(#cr)')+E(312,196,42,10,'#f8f6f0')+E(312,196,12,4,'#c8b8a0')+L(300,230,350,200,'#c0c4c8',3);return s},
rye(){let s=bake()+board(200,198,170,44)+E(170,196,100,20,'#000',op(.25))+P('M80 196q0-60 90-62t90 62z','url(#cd)');
 for(let k=0;k<5;k++)s+=L(110+k*24,190,140+k*24,140,'#c8a878',2,op(.6));for(let k=0;k<4;k++)s+=L(110+k*28,150,150+k*28,194,'#c8a878',2,op(.6));
 s+=seeds(170,165,70,26,40,'#2a1508')+P('M262 210l20-62 40 6-18 62z','#3a2010')+P('M268 206l16-52 32 4-14 52z','#6a4a30')+[...Array(16)].map(()=>C(280+rnd()*26,170+rnd()*30,1,'#2a1508')).join('')+wheat(370,230,15);return s},
brioche(){let s=bake('url(#tile)')+board(200,200,160,38);
 const b=(x,y,k)=>E(x,y+10*k,34*k,10*k,'#000',op(.25))+P(`M${x-34*k} ${y}l6 ${12*k}h${56*k}l6 -${12*k}z`,'#7a4a24')+E(x,y,36*k,22*k,'url(#cg)')+E(x,y-22*k,14*k,11*k,'url(#cg)')+E(x-8*k,y-8*k,16*k,6*k,'#fff6d8',op(.5))+E(x-4*k,y-26*k,6*k,3*k,'#fff6d8',op(.5));
 s+=b(130,190,1.2)+b(220,196,1)+b(300,184,1.1)+b(175,160,.9);return s},
cornbread(){let s=bake()+E(200,198,150,48,'#000',op(.3))+E(200,190,150,48,'#1e1e1e')+R(330,180,60,10,'#1e1e1e','rx="4"')+E(200,186,138,40,'url(#cg)');
 for(let k=-3;k<=3;k++)s+=L(200+k*40,150,200+k*40+k*4,222,'#a8601a',2,op(.6));s+=L(70,186,330,186,'#a8601a',2,op(.6));
 s+=[...Array(30)].map(()=>C(80+rnd()*240,160+rnd()*50,1,'#f8e080')).join('')+R(180,170,22,14,'#fff6b0','rx="2"')+R(180,170,22,4,'#fff',op(.7))+bowl(360,236,18,'#e8a020');return s},
bao(){let s=bake('url(#tile)')+E(200,214,150,34,'#000',op(.3))+E(200,200,150,36,'#c8a060')+E(200,196,140,30,'#e8c890')+[...Array(18)].map((_,k)=>L(70+k*15,196,70+k*15,226,'#a8803c',1)).join('')+E(200,196,130,24,'#d8b878');
 [[130,176],[200,170],[270,176],[165,194],[235,194]].forEach(([x,y])=>s+=E(x,y+4,30,10,'#000',op(.15))+E(x,y,30,22,'url(#cw)')+[...Array(7)].map((_,k)=>L(x,y-10,x+Math.cos(k*.9)*12,y-10+Math.sin(k*.9)*7,'#d8d0c0',1)).join('')+C(x,y-10,2,'#e8e0d0'));
 s+=steam(170,140)+steam(240,132);return s},
baladi(){let s=bake()+sh(200,238,160)+P('M50 230l16-50h268l16 50z','#a8804a')+[...Array(14)].map((_,k)=>L(56+k*21,230,70+k*19,180,'#7a5a2a',2)).join('');
 [[130,186],[260,190],[195,170]].forEach(([x,y])=>s+=E(x,y+4,70,20,'#000',op(.2))+E(x,y,70,22,'url(#cr)')+E(x,y,66,20,'#a8682a',op(.4))+seeds(x,y,60,18,60,'#6a3a14')+seeds(x,y,60,18,30,'#d8a868')+E(x-12,y-6,30,6,'#f8d8a0',op(.3)));return s},
injera(){let s=bake()+E(200,196,180,52,'#000',op(.3))+E(200,190,178,50,'#c0c4c8')+E(200,188,168,46,'#d8ccb4');
 for(let k=0;k<260;k++){const a=rnd()*6.28,r=Math.sqrt(rnd());s+=C(200+Math.cos(a)*160*r,188+Math.sin(a)*42*r,.8+rnd()*1.2,'#b0a488',op(.7))}
 [[150,176,'#b8401a'],[200,168,'#e8b020'],[250,178,'#6a8a2a'],[180,200,'#8a2a1a'],[235,200,'#d8d0c0']].forEach(([x,y,c])=>s+=E(x,y,22,10,c)+E(x-4,y-3,10,3,'#fff',op(.25)));
 s+=G('rotate(-10 350 230)',R(310,220,80,14,'#d8ccb4','rx="7"')+R(310,220,80,14,'url(#cyl)','rx="7" opacity=".3"'));return s},
puri(){let s=bake('url(#tile)')+E(200,206,150,40,'#000',op(.3))+E(200,198,150,40,'#c0c4c8')+E(200,196,138,34,'#e6e8ea');
 [[140,186,34],[210,178,38],[270,190,30],[180,206,30],[245,206,28]].forEach(([x,y,r])=>s+=E(x,y+4,r,r*.5,'#000',op(.15))+E(x,y,r,r*.62,'url(#cg)')+E(x-r*.3,y-r*.25,r*.4,r*.18,'#fff6d8',op(.55))+spots(x,y,r*.7,r*.4,4,'#a8601a',.4));
 s+=E(330,226,36,12,'#c0c4c8')+E(330,224,30,9,'#e0a020')+[...Array(6)].map(()=>C(318+rnd()*24,222+rnd()*4,2,'#5a8a2a')).join('');return s},
malla(){let s=sky('#1a1030','#e08a4a',150)+C(320,110,18,'#ffd8a0',op(.8))+P('M0 140q100-20 200 0t200-6v116H0z','#c89a5a')+P('M0 170q120-14 260 4t140 0v76H0z','#b88a4a');
 s+=E(200,212,90,22,'#3a2418')+E(200,208,80,18,'#1a0a04');for(let k=0;k<40;k++){const a=rnd()*6.28,r=Math.sqrt(rnd());s+=C(200+Math.cos(a)*76*r,208+Math.sin(a)*16*r,2+rnd()*3,pick(['#ff7a1a','#ffb02e','#c8320a','#2a1a10']))}
 s+=E(200,190,110,40,'url(#glow)',op(.6))+E(200,198,64,16,'url(#cr)')+spots(200,196,56,12,30,'#1a0a04',.8)+seeds(200,196,56,12,20,'#d8c8a8');
 s+=[150,250].map((x,i)=>L(x,214,x+(i?30:-30),170,'#5a3a20',4)).join('')+steam(200,170);return s},
bananab(){let s=bake('url(#tile)')+board(200,200,170,40)+E(150,200,90,12,'#000',op(.25))+P('M70 198v-44q0-14 80-16t80 16v44z','url(#cd)')+P('M78 150q72-24 144 0','none','stroke="#2a1508" stroke-width="5"')+P('M90 148q60 10 120 0','#f4d070','opacity=".0"');
 s+=P('M240 210l6-50 30 4-6 50z','#6a3a1a')+P('M245 206l5-42 22 3-5 42z','#c8904a')+[...Array(10)].map(()=>C(250+rnd()*18,172+rnd()*30,1.2,'#3a1a08')).join('');
 s+=G('rotate(-10 330 200)',P('M290 200q40 30 80-10q-30 20-80 10z','#f2d02a')+P('M290 200q40 22 80-10','none','stroke="#a8901a" stroke-width="1.5"')+P('M296 210q40 30 80-10q-30 20-80 10z','#e8c420')+R(288,194,6,8,'#5a4a10'));return s},
garlic(){let s=bake()+board(200,198,170,42);
 for(let k=0;k<6;k++){const x=90+k*44;s+=G(`rotate(${-10+k*2} ${x} 190)`,E(x,198,26,8,'#000',op(.2))+P(`M${x-24} 196q-2-34 24-36q26 2 24 36z`,'#c07a30')+P(`M${x-20} 194q-2-28 20-30q22 2 20 30z`,'#f4dc9a')+seeds(x,180,14,10,10,'#3a8a2a')+E(x,176,12,6,'#fff0b0',op(.5)))}
 s+=C(340,150,14,'#f4f0e6')+P('M326 150q14-26 28 0','#e8e0d0')+L(340,124,340,136,'#8a9a5a',2)+[0,1,2].map(k=>E(60+k*12,150,6,8,'#f4f0e6','stroke="#d8d0c0"')).join('');return s},
burger(){let s=bake('url(#tile)')+board(200,200,160,40);
 const bun=(x,y,k)=>E(x,y+10*k,50*k,12*k,'#000',op(.25))+P(`M${x-48*k} ${y+4*k}q0-44 ${48*k}-46q48 2 48 46z`,'url(#cg)')+R(x-48*k,y+2*k,96*k,8*k,'#e8c890','rx="3"')+E(x-14*k,y-22*k,18*k,8*k,'#fff6d8',op(.45))+seeds(x,y-18*k,36*k,16*k,22,'#fff8e0');
 s+=bun(130,196,1.1)+bun(260,198,.95)+P('M200 230l16-14 18 14z','#3a8a2a',op(0));return s},
paratha(){let s=bake()+board(200,198,165,44)+E(200,200,110,30,'#000',op(.25))+E(200,192,110,32,'url(#cp)');
 for(let k=0;k<5;k++)s+=E(200,192,100-k*18,28-k*5,'none','stroke="#c8904a" stroke-width="2" opacity=".7"');
 s+=spots(200,192,96,26,24,'#7a3a0a',.6)+E(180,180,50,8,'#fff6d8',op(.3))+P('M290 210q40-34 70 0z','url(#cp)')+[0,1,2].map(k=>P(`M${296+k*4} ${208-k*4}q30-24 60 0`,'none','stroke="#c8904a" stroke-width="1.5"')).join('')+bowl(70,226,22,'#f4f0e6');return s},
sourdough(){let s=bake()+board(200,198,165,46)+E(200,204,96,18,'#000',op(.3))+P('M110 200q0-76 90-78t90 78z','url(#cr)');
 s+=P('M150 140q50-30 100 4','none','stroke="#f4d898" stroke-width="8"')+P('M150 140q50-30 100 4','none','stroke="#7a3a0a" stroke-width="2"')+P('M140 150q60-46 120 0q-60-26-120 0z','#fff',op(.0));
 for(let k=0;k<7;k++)s+=E(150+k*16,175-Math.abs(k-3)*4,3,9,'#f8f4ec',`opacity=".8" transform="rotate(${(k-3)*15} ${150+k*16} ${175-Math.abs(k-3)*4})"`);
 s+=L(200,190,200,160,'#f8f4ec',1.5,op(.8))+flour(40)+wheat(340,236,18)+wheat(355,236,30);return s},
panini(){let s=bake('url(#tile)')+board(200,200,165,42);
 [[140,186,-8],[250,196,6]].forEach(([x,y,a])=>s+=G(`rotate(${a} ${x} ${y})`,E(x,y+14,70,10,'#000',op(.25))+R(x-68,y-20,136,34,'url(#cr)','rx="8"')+[...Array(6)].map((_,k)=>L(x-58+k*22,y-18,x-48+k*22,y+12,'#4a2006',4,op(.7))).join('')+R(x-66,y+8,132,6,'#3a8a2a')+R(x-66,y+12,132,4,'#f2c030')+R(x-66,y+16,132,8,'url(#cp)','rx="3"')));return s},
barley(){let s=bake()+board(200,198,165,44);
 [[150,186],[255,194]].forEach(([x,y])=>s+=E(x,y+6,66,18,'#000',op(.25))+E(x,y,66,20,'url(#cd)')+E(x,y,60,16,'#8a6a40',op(.5))+seeds(x,y,56,14,50,'#c8a870')+E(x-12,y-6,28,5,'#d8b888',op(.3)));
 for(let k=0;k<3;k++)s+=G(`rotate(${-30+k*12} ${330+k*10} 240)`,L(330+k*10,240,330+k*10,160,'#c8a050',1.4)+[...Array(8)].map((_,j)=>E(330+k*10,170+j*7,3,5,'#d8b060')+L(330+k*10,170+j*7,320+k*10,150+j*7,'#d8c080',.6)).join(''));return s}
};
const QB=[
['خبز عربي','خبز البيتا، بيتا، شامي','arab','رغيف دائري بجيب من الداخل','pita'],
['صامولي','خبز صامولي','arab','أصابع طرية بيضاء من مخابز الخليج','samoli'],
['تميس','خبز تميس','arab','رغيف بيضاوي كبير بالسمسم من التنور','tamees'],
['خبز التنور','تنور','arab','رغيف يُلصق بجدار فرن طيني','tannour'],
['خبز الصاج','مرقوق، صاج','arab','رقائق رقيقة على قبة حديدية','saj'],
['باغيت','خبز فرنسي','eu','عصا طويلة مقرمشة من فرنسا','baguette'],
['كرواسون','كرواسان','eu','هلال من العجين المورّق بالزبدة','croissant'],
['خبز التوست','توست، خبز القوالب','eu','شرائح مربعة من قالب','toast'],
['سميت','كعك تركي، سميط','eu','حلقة بالسمسم من تركيا','simit'],
['بريتزل','','eu','عقدة مملّحة من ألمانيا','pretzel'],
['نان','خبز النان','asia','رغيف هندي من التندور','naan'],
['تورتيا','تورتيلا','am','أقراص رقيقة مكسيكية','tortilla'],
['فوكاتشا','','eu','خبز إيطالي مسطّح بزيت الزيتون','focaccia'],
['تشاباتا','سياباتا','eu','خبز إيطالي مسطح بفتحات هواء','ciabatta'],
['بيغل','بيجل','am','حلقة كثيفة لامعة','bagel'],
['خبز الجاودار','جاودار، خبز الشيلم','eu','خبز داكن من حبوب أوروبا الشمالية','rye'],
['بريوش','بريوشة','eu','خبز فرنسي غني بالزبدة والبيض','brioche'],
['خبز الذرة','كورن بريد','am','مربعات صفراء في مقلاة حديد','cornbread'],
['باو','خبز البخار، باوزي','asia','كرات بيضاء في سلة بخار','bao'],
['عيش بلدي','عيش، خبز بلدي','arab','الخبز المصري بالردة','baladi'],
['إنجيرا','انجيرا','af','خبز إسفنجي حامض من إثيوبيا','injera'],
['بوري','خبز بوري','asia','كرات منفوخة مقلية','puri'],
['خبز الملة','ملة، خبز الجمر','arab','يُدفن في الرمل والجمر','malla'],
['خبز الموز','كيكة الموز','am','قالب داكن مع موز','bananab'],
['خبز الثوم','','eu','شرائح بالثوم والأعشاب','garlic'],
['خبز البرغر','خبز الهمبرغر','am','نصف كرة بالسمسم','burger'],
['براتا','باراثا، براثا','asia','رغيف طبقات ملفوف','paratha'],
['خبز العجين المخمر','ساوردو، خبز المخمر','eu','رغيف دائري بخميرة طبيعية','sourdough'],
['بانيني','','eu','ساندويتش إيطالي مشوي بخطوط','panini'],
['خبز الشعير','شعير','arab','خبز داكن من حبوب الشعير','barley']
].map(([a,alt,c,h,d])=>({a,alt,c,h,d}));
const CB=[['all','الكل'],['noimg','بانتظار صورة'],['arab','خبز عربي'],['eu','أوروبي'],['asia','آسيوي'],['am','أمريكي'],['af','أفريقي']];

/* ============ الأساطير ============ */
const K='#0c0a14';
const msky=(a,b,c='#0c0a14',moon=1)=>sky(a,b)+(moon?C(320,56,22,'#fff6d8',op(.9))+C(320,56,48,'#fff6d8',op(.12)):'')+E(200,250,320,60,c);
const mground=(c=K)=>P('M0 210q60-14 120-4t140 2t140-6V250H0z',c);
const glow=(x,y,r,c)=>E(x,y,r,r*.8,c,'opacity=".35" filter="url(#bl2)"');
const horse=(x,y,k=1,f=K)=>G(`translate(${x} ${y}) scale(${k})`,E(0,0,42,17,f)+P('M26 -6Q38 -30 44 -48L58 -44Q52 -22 42 4Z',f)+P('M44 -50L66 -40L64 -32L48 -38Z',f)+P('M46 -50l2-8 4 7z',f)+P('M-40 -6Q-66 4 -60 36Q-50 12 -36 4Z',f)+[[-30,10,-34,50],[-20,12,-14,50],[24,12,30,50],[34,8,40,48]].map(([a,b,c,d])=>L(a,b,c,d,f,6)).join('')+P('M40 -44q-10 10-16 30l6 2q4-18 14-28z',f));
const wing=(x,y,k=1,f=K,flip=1)=>G(`translate(${x} ${y}) scale(${k*flip} ${k})`,P('M0 0Q-20 -40 -10 -90Q10 -60 40 -70Q30 -40 60 -50Q40 -20 70 -20Q40 0 0 0Z',f)+[0,1,2,3].map(i=>P(`M${10+i*14} ${-20-i*8}q${10} -${20+i*4} ${16} -${28+i*6}`,'none',`stroke="${f}" stroke-width="3"`)).join(''));
const person=(x,y,k=1,f=K,arms='down')=>G(`translate(${x} ${y}) scale(${k})`,C(0,-70,9,f)+P('M-12 -60h24l4 34h-8l-2 30h-12l-2-30h-8z',f)+L(-5,-6,-7,0,f,7)+L(5,-6,7,0,f,7)+(arms=='up'?L(-11,-56,-22,-86,f,6)+L(11,-56,22,-86,f,6):arms=='side'?L(-11,-56,-34,-50,f,6)+L(11,-56,34,-50,f,6):L(-11,-56,-16,-28,f,6)+L(11,-56,16,-28,f,6)));
const snake=(d,w,f=K)=>{if(typeof w=="string")[w,f]=[f,w];return `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`};
const columns=(c='#2a2438')=>[30,90,310,370].map(x=>R(x-10,70,20,140,c)+R(x-14,64,28,8,c)+R(x-14,206,28,8,c)).join('')+P('M10 64L200 20L390 64Z',c,op(.0));
const MY={
scarab2(){return `<defs><radialGradient id="sbg" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#1d3f7a"/><stop offset="1" stop-color="#050d22"/></radialGradient><radialGradient id="sun" cx=".4" cy=".35"><stop offset="0" stop-color="#ffcf6a"/><stop offset=".6" stop-color="#e0501f"/><stop offset="1" stop-color="#9a2a10"/></radialGradient><linearGradient id="lap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c7ad8"/><stop offset="1" stop-color="#102a6a"/></linearGradient><linearGradient id="gld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#b8801a"/></linearGradient></defs><rect width="400" height="250" fill="url(#sbg)"/><g><rect x="0" y="0" width="16" height="10" fill="#e8b53a"/><rect x="16" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="32" y="0" width="16" height="10" fill="#c8402a"/><rect x="48" y="0" width="16" height="10" fill="#e8b53a"/><rect x="64" y="0" width="16" height="10" fill="#e8b53a"/><rect x="80" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="96" y="0" width="16" height="10" fill="#c8402a"/><rect x="112" y="0" width="16" height="10" fill="#e8b53a"/><rect x="128" y="0" width="16" height="10" fill="#e8b53a"/><rect x="144" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="160" y="0" width="16" height="10" fill="#c8402a"/><rect x="176" y="0" width="16" height="10" fill="#e8b53a"/><rect x="192" y="0" width="16" height="10" fill="#e8b53a"/><rect x="208" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="224" y="0" width="16" height="10" fill="#c8402a"/><rect x="240" y="0" width="16" height="10" fill="#e8b53a"/><rect x="256" y="0" width="16" height="10" fill="#e8b53a"/><rect x="272" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="288" y="0" width="16" height="10" fill="#c8402a"/><rect x="304" y="0" width="16" height="10" fill="#e8b53a"/><rect x="320" y="0" width="16" height="10" fill="#e8b53a"/><rect x="336" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="352" y="0" width="16" height="10" fill="#c8402a"/><rect x="368" y="0" width="16" height="10" fill="#e8b53a"/><rect x="384" y="0" width="16" height="10" fill="#e8b53a"/><rect x="400" y="0" width="16" height="10" fill="#2fb3a8"/></g><rect y="10" width="400" height="2" fill="#f6d77a"/><g transform="translate(0 238)"><rect x="0" y="0" width="16" height="10" fill="#e8b53a"/><rect x="16" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="32" y="0" width="16" height="10" fill="#c8402a"/><rect x="48" y="0" width="16" height="10" fill="#e8b53a"/><rect x="64" y="0" width="16" height="10" fill="#e8b53a"/><rect x="80" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="96" y="0" width="16" height="10" fill="#c8402a"/><rect x="112" y="0" width="16" height="10" fill="#e8b53a"/><rect x="128" y="0" width="16" height="10" fill="#e8b53a"/><rect x="144" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="160" y="0" width="16" height="10" fill="#c8402a"/><rect x="176" y="0" width="16" height="10" fill="#e8b53a"/><rect x="192" y="0" width="16" height="10" fill="#e8b53a"/><rect x="208" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="224" y="0" width="16" height="10" fill="#c8402a"/><rect x="240" y="0" width="16" height="10" fill="#e8b53a"/><rect x="256" y="0" width="16" height="10" fill="#e8b53a"/><rect x="272" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="288" y="0" width="16" height="10" fill="#c8402a"/><rect x="304" y="0" width="16" height="10" fill="#e8b53a"/><rect x="320" y="0" width="16" height="10" fill="#e8b53a"/><rect x="336" y="0" width="16" height="10" fill="#2fb3a8"/><rect x="352" y="0" width="16" height="10" fill="#c8402a"/><rect x="368" y="0" width="16" height="10" fill="#e8b53a"/><rect x="384" y="0" width="16" height="10" fill="#e8b53a"/><rect x="400" y="0" width="16" height="10" fill="#2fb3a8"/></g><rect y="236" width="400" height="2" fill="#f6d77a"/><circle cx="200" cy="130" r="110" fill="#f6d77a" opacity=".08"/><g><path d="M188 116 Q120 90 40 100 L46 114 Q122 108 188 132Z" fill="#e8b53a" stroke="#f6d77a" stroke-width="1.2"/><path d="M188 130 Q120 104 54 114 L60 128 Q122 122 188 146Z" fill="#2fb3a8" stroke="#f6d77a" stroke-width="1.2"/><path d="M188 144 Q120 118 68 128 L74 142 Q122 136 188 160Z" fill="#c8402a" stroke="#f6d77a" stroke-width="1.2"/><path d="M188 158 Q120 132 82 142 L88 156 Q122 150 188 174Z" fill="#2a5fb0" stroke="#f6d77a" stroke-width="1.2"/></g><g transform="translate(400 0) scale(-1 1)"><path d="M188 116 Q120 90 40 100 L46 114 Q122 108 188 132Z" fill="#e8b53a" stroke="#f6d77a" stroke-width="1.2"/><path d="M188 130 Q120 104 54 114 L60 128 Q122 122 188 146Z" fill="#2fb3a8" stroke="#f6d77a" stroke-width="1.2"/><path d="M188 144 Q120 118 68 128 L74 142 Q122 136 188 160Z" fill="#c8402a" stroke="#f6d77a" stroke-width="1.2"/><path d="M188 158 Q120 132 82 142 L88 156 Q122 150 188 174Z" fill="#2a5fb0" stroke="#f6d77a" stroke-width="1.2"/></g><circle cx="200" cy="58" r="32" fill="url(#sun)" stroke="url(#gld)" stroke-width="4"/><circle cx="200" cy="58" r="42" fill="none" stroke="#ffcf6a" stroke-opacity=".25" stroke-width="6"/><path d="M188 96 L178 78 M212 96 L222 78" stroke="url(#gld)" stroke-width="4" stroke-linecap="round"/><path d="M184 108 Q200 86 216 108Z" fill="url(#lap)" stroke="url(#gld)" stroke-width="2.5"/><path d="M190 100 l-8 -6 M196 98 l-3 -8 M204 98 l3 -8 M210 100 l8 -6" stroke="url(#gld)" stroke-width="2"/><ellipse cx="200" cy="118" rx="24" ry="11" fill="url(#lap)" stroke="url(#gld)" stroke-width="2.5"/><path d="M178 128 l-22 14 l-6 16 M222 128 l22 14 l6 16 M176 150 l-20 10 l-4 18 M224 150 l20 10 l4 18 M182 172 l-10 20 M218 172 l10 20" fill="none" stroke="url(#gld)" stroke-width="4" stroke-linecap="round"/><ellipse cx="200" cy="155" rx="28" ry="36" fill="url(#lap)" stroke="url(#gld)" stroke-width="3"/><line x1="200" y1="121" x2="200" y2="190" stroke="url(#gld)" stroke-width="2.5"/><path d="M180 140 Q190 135 198 140 M202 140 Q210 135 220 140 M178 158 Q190 152 198 158 M202 158 Q210 152 222 158 M182 176 Q190 171 198 176 M202 176 Q210 171 218 176" fill="none" stroke="#f6d77a" stroke-opacity=".7" stroke-width="1.5"/><ellipse cx="190" cy="140" rx="6" ry="10" fill="#fff" opacity=".18"/><circle cx="200" cy="208" r="14" fill="none" stroke="url(#gld)" stroke-width="5"/><rect x="184" y="220" width="32" height="6" rx="2" fill="url(#gld)"/><path d="M186 192 Q192 200 192 206 M214 192 Q208 200 208 206" fill="none" stroke="url(#gld)" stroke-width="4" stroke-linecap="round"/>`},
zir(){let s=msky('#2a1020','#e0783a','#3a1a10')+P('M0 200q80-30 170-6t230-14V250H0z','#6a3018')+P('M0 214q100-20 200 0t200-4V250H0z','#3a1a10');
 const tent=(x,k)=>G(`translate(${x} 200) scale(${k})`,P('M-40 0L-30 -26L0 -34L30 -26L40 0Z','#1a0a08')+P('M-6 0L0 -20L6 0Z','#e0783a',op(.6)));
 s+=tent(50,.9)+tent(110,.6)+tent(355,.8);
 s+=glow(210,140,90,'#ffb060');
 s+=horse(210,180,1.05,'#140808');
 s+=G('translate(200 142)',P('M-12 0h22l4 26h-30z','#140808')+L(-6,20,-20,40,'#140808',7)+C(0,-10,9,'#140808')+P('M-10 -14q10-10 20 0l4 18h-6l-4-10z','#140808')+L(6,6,26,-14,'#140808',5)+P('M24 -12L58 -60L62 -56L28 -8Z','#d8d0c0')+L(20,-10,30,-18,'#7a5a20',4)+P('M-10 -10q-14 10-22 26l6 2q8-14 18-22z','#140808'));
 s+=L(234,128,234,60,'#140808',2)+P('M234 60l24 8l-24 8z','#7a1010');return s},
medusa(){let s=msky('#1a2a1a','#6a8a5a')+columns()+mground();
 s+=glow(200,120,90,'#6aff8a')+C(200,120,34,'#1a2a1a')+C(200,124,30,'#2a3a2a');
 for(let k=0;k<12;k++){const a=-Math.PI+k*Math.PI/11,x0=200+Math.cos(a)*28,y0=110+Math.sin(a)*26;s+=snake(`M${x0} ${y0}q${Math.cos(a)*30} ${Math.sin(a)*30-10} ${Math.cos(a)*44+((k%2)?10:-10)} ${Math.sin(a)*44}`,6,'#2f5a2a')+C(x0+Math.cos(a)*44+((k%2)?10:-10),y0+Math.sin(a)*44,5,'#2f5a2a')+C(x0+Math.cos(a)*44+((k%2)?10:-10)+1,y0+Math.sin(a)*44-1,1.2,'#ff3')}
 s+=E(188,118,5,3,'#9fff7a')+E(212,118,5,3,'#9fff7a')+E(188,118,9,6,'#9fff7a',op(.3))+E(212,118,9,6,'#9fff7a',op(.3))+P('M192 138q8 4 16 0','none','stroke="#0a140a" stroke-width="2"');
 s+=person(80,212,.9,'#6a6a6a')+person(320,212,.9,'#7a7a7a','side');return s},
pegasus(){let s=msky('#1a2a6a','#f0a87a')+cloud(80,170,1.6)+cloud(320,180,1.4)+cloud(200,200,2);
 s+=glow(200,120,100,'#fff')+wing(190,110,1.2,'#f4f4f8')+horse(200,130,1.1,'#f8f8fc')+wing(220,104,1.05,'#e8e8f0',1);return s},
minotaur(){let s=msky('#2a1a12','#8a5a3a',0)+[...Array(7)].map((_,k)=>R(k*60,40+(k%2)*30,30,170,'#3a2a20')).join('')+P('M0 190H400V250H0Z','#2a1a12');
 s+=glow(200,120,80,'#ff8a3a')+G('translate(200 210) scale(1.3)',P('M-16 -66h32l6 40h-10l-4 26h-8l-4-26h-8l-4 26h-8l-4-26h-10z',K)+L(-16,-60,-34,-30,K,8)+L(16,-60,34,-30,K,8)+E(0,-78,13,12,K)+E(0,-68,8,6,K)+P('M-12 -84q-22-6-24-22q8 12 22 12z',K)+P('M12 -84q22-6 24-22q-8 12-22 12z',K)+C(-5,-80,1.6,'#f33')+C(5,-80,1.6,'#f33')+L(34,-30,40,-70,'#555',3)+P('M34 -74l12 4-6 10z','#666'));return s},
cyclops(){let s=msky('#2a3a5a','#c8a07a',0)+P('M0 160q100-60 200-30t200-20V250H0z','#3a3448')+mground();
 s+=G('translate(200 220) scale(1.9)',P('M-22 -70h44l8 44h-12l-4 26h-12l-2-26h-4l-2 26h-12l-4-26h-12z',K)+L(-22,-62,-44,-26,K,10)+L(22,-62,44,-26,K,10)+E(0,-86,18,18,K)+E(0,-88,8,6,'#fff')+C(0,-88,3.6,'#c8321a')+C(0,-88,1.6,'#000')+L(44,-26,60,-6,'#4a3020',6));
 s+=person(70,222,.5,'#3a3448')+P('M300 220l20-30 30 30z','#3a3448');return s},
phoenix(){let s=msky('#1a0a10','#c8401a',0)+E(200,250,300,60,'#2a0a08');
 s+=glow(200,120,110,'#ffb02e')+glow(200,150,70,'#ff4a1a');
 const fw=(fl)=>G(`translate(200 120) scale(${fl} 1)`,[0,1,2,3,4,5].map(i=>P(`M0 0Q${40+i*14} ${-60+i*4} ${110+i*6} ${-70+i*22}Q${70+i*10} ${-30+i*10} 0 ${10}Z`,['#ffe08a','#ffb02e','#ff7a1a','#e8401a','#c8200a','#ff9a2a'][i],op(.85))).join(''));
 s+=fw(1)+fw(-1)+E(200,128,14,30,'#ffcf5a')+C(200,92,11,'#ffcf5a')+P('M200 86l14 6-14 4z','#e8401a')+C(197,90,1.8,'#2a0a00')+P('M190 150q10 60 0 90q10-20 10-60q0 40 10 60q-10-30 0-90z','#ff7a1a')+P('M196 80q-6-16 6-22q-2 10 4 16z','#ffe08a');return s},
hydra(){let s=msky('#0a1a2a','#3a6a6a',0)+R(0,180,400,70,'#1a3a3a')+[0,1,2].map(k=>L(0,196+k*16,400,196+k*16,'#4a8a8a',1,op(.4))).join('');
 s+=E(200,200,70,26,K);[[-80,-110],[-50,-140],[-15,-160],[20,-160],[55,-140],[85,-110],[0,-120]].forEach(([dx,dy],i)=>{const x=200+dx,y=200+dy;s+=snake(`M${200+dx*.2} 190Q${200+dx*.6} ${180+dy*.3} ${x} ${y+14}`,12)+E(x,y,14,9,K,`transform="rotate(${dx/3} ${x} ${y})"`)+C(x+(dx>0?4:-4),y-2,1.8,'#ff3a2a')+P(`M${x+(dx>0?10:-10)} ${y+4}l${dx>0?8:-8} 2`,'none','stroke="#c33" stroke-width="1"')});return s},
cerberus(){let s=msky('#1a0a0a','#6a1a0a',0)+glow(200,200,160,'#ff3a1a')+P('M0 200q100-20 200 0t200 0V250H0z','#1a0606')+[60,340].map(x=>R(x-12,60,24,150,'#2a1010')).join('');
 s+=G('translate(200 196) scale(1.5)',E(0,0,46,18,K)+[[-34,10,-38,36],[-22,12,-20,36],[24,12,26,36],[34,8,40,34]].map(([a,b,c,d])=>L(a,b,c,d,K,7)).join('')+P('M-44 -6q-24-10-30 8q14-6 28 4z',K)+[[-12,-40],[14,-46],[38,-36]].map(([hx,hy])=>L(26,-4,hx,hy+10,K,12)+E(hx,hy,12,9,K)+P(`M${hx+6} ${hy}l16 4-14 6z`,K)+P(`M${hx-6} ${hy-8}l2-10 6 8z`,K)+C(hx+4,hy-2,1.8,'#ff3a1a')).join(''));return s},
kraken(){let s=sky('#1a2a3a','#4a6a7a',120)+R(0,120,400,130,'#0a2a3a')+P('M150 112h80l-10-50h-6v50h-30v-40h-4v40z','#2a2a2a')+P('M140 112h100l-12 14h-76z','#3a2a1a');
 s+=E(200,200,70,30,K)+C(178,196,6,'#ffd21a')+C(222,196,6,'#ffd21a')+C(178,196,2.4,'#000')+C(222,196,2.4,'#000');
 [[-150,-90],[-110,-120],[-40,-80],[60,-90],[120,-130],[160,-70]].forEach(([dx,dy],i)=>{s+=snake(`M${200+dx*.25} 200Q${200+dx*.7} ${210} ${200+dx} ${200+dy}q${dx>0?14:-14} -14 ${dx>0?4:-4} -24`,10-(i%2)*2)});
 s+=[...Array(10)].map(()=>E(rnd()*400,130+rnd()*20,10,2,'#fff',op(.4))).join('');return s},
dragon(){let s=msky('#1a1030','#b85a3a')+P('M0 200l60-60 40 30 50-70 60 80 50-50 60 40 80-30V250H0z','#1a1424')+mground();
 s+=glow(250,90,60,'#ff8a1a');
 s+=G('translate(170 140)',P('M-60 30Q-20 -10 30 0Q70 8 90 -30Q100 -50 120 -46L124 -38Q106 -40 100 -20Q80 30 30 34Q0 40 -60 30Z',K)+P('M-60 30Q-110 20 -130 50Q-100 34 -60 40Z',K)+P('M118 -48l12-10 2 10 10 4-12 6z',K)+P('M0 0Q-30 -80 20 -110Q20 -70 50 -80Q40 -50 70 -50Q50 -20 20 0Z',K)+[[-20,30],[10,34],[50,26]].map(([a,b])=>L(a,b,a-4,b+30,K,6)).join('')+P('M130 -42q30-6 50 10q-20-2-40 0z','#ff8a1a')+P('M130 -42q50 0 80 24q-40-10-70-10z','#ffcf4a',op(.7)));return s},
griffin(){let s=msky('#3a5a8a','#e8c08a',0)+P('M0 220l80-90 60 50 70-100 80 110 110-40V250H0z','#3a3040')+P('M0 220l80-90 60 50 70-100 80 110 110-40','none','stroke="#5a4a5a" stroke-width="2"');
 s+=G('translate(210 150)',P('M-50 10Q-40 -10 0 -12Q30 -10 40 0L44 30L-40 34Z',K)+[[-36,30,-40,60],[-24,30,-22,60],[30,30,36,58]].map(([a,b,c,d])=>L(a,b,c,d,K,6)).join('')+P('M-50 14q-30 10-28 40q6-20 22-26z',K)+P('M30 -6q14-20 26-24q8-2 14 6l-8 8q-6-4-12 2q-4 10-12 18z',K)+P('M70 -20l14 4-12 6z',K)+C(62,-22,1.6,'#ffcf4a')+P('M0 -8Q-30 -70 10 -100Q14 -60 44 -66Q34 -36 60 -34Q40 -10 10 0Z',K));return s},
centaur(){let s=msky('#2a3a2a','#c8b07a',0)+P('M0 190q120-30 240-10t160 0V250H0z','#2a3a22')+[[40,150],[360,140]].map(([x,y])=>R(x-3,y,6,50,'#1a2a14')+C(x,y,22,'#1a2a14')).join('');
 s+=G('translate(190 190) scale(1.1)',horse(0,0,1,K).replace(/<path d="M26 -6Q38 -30 44 -48L58 -44Q52 -22 42 4Z"[^>]*\/>|<path d="M44 -50L66 -40L64 -32L48 -38Z"[^>]*\/>|<path d="M46 -50l2-8 4 7z"[^>]*\/>|<path d="M40 -44q-10 10-16 30l6 2q4-18 14-28z"[^>]*\/>/g,'')+P('M28 -8h18l4 -46h-26z',K)+C(38,-66,9,K)+L(30,-48,6,-62,K,6)+L(46,-50,64,-56,K,6)+S('M6 -40q-10-30 0-50','#5a3a20',3)+L(6,-40,6,-90,'#3a2a1a',0)+L(64,-56,90,-90,'#5a3a20',3)+P('M86 -96l8 0-2 10z','#888'));return s},
sphinx(){let s=sky('#e8a060','#fde6b0',170)+C(80,60,20,'#fff6c0')+P('M250 170L320 90L390 170Z','#d8a868')+P('M320 90L390 170H350Z','#b88848')+R(0,170,400,80,'#e0b878');
 s+=sh(170,224,120)+P('M60 222V196q0-14 20-16h120l10-50q2-16 20-16h20q16 2 18 18l4 64H300v26z','#c8985a')+P('M210 130q-4-40 30-44q30 4 28 44l-6 30h-46z','#d8a868')+P('M206 116l12 60h-8zM272 116l-12 60h8z','#b88848')+R(228,120,24,8,'#3a5a8a',op(.6))+E(234,128,3,2,'#3a2a1a')+E(250,128,3,2,'#3a2a1a')+R(80,206,140,8,'#b88848')+[0,1,2,3].map(k=>L(70+k*12,222,74+k*12,214,'#a87838',2)).join('');return s},
anubis(){let s=sky('#1a1030','#c8884a')+R(0,0,400,250,'#000',op(.2))+[60,340].map(x=>R(x-16,30,32,200,'#5a3a20')+[...Array(6)].map((_,k)=>R(x-12,40+k*30,24,4,'#c8a04a',op(.6))).join('')).join('')+R(0,200,400,50,'#3a2410');
 s+=glow(200,120,80,'#ffcf4a')+G('translate(200 220) scale(1.5)',P('M-14 -64h28l4 40h-8l-2 24h-16l-2-24h-8z',K)+R(-16,-40,32,8,'#c8a04a')+L(-14,-58,-26,-36,K,7)+L(14,-58,30,-30,K,7)+P('M-10 -70q-2-14 8-18l14 2q8 4 12 10l-10 4q-4 0-6 4z',K)+P('M-6 -86l-4-20 8 14zM4 -88l2-20 6 16z',K)+C(4,-80,1.4,'#ffcf4a')+P('M-16 -66l32 0-4 6h-24z','#3a5a9a')+L(30,-30,32,-100,'#c8a04a',2.4)+P('M28 -104l8 0 2 6h-12z','#c8a04a'));return s},
thor(){let s=msky('#0a0a1a','#4a4a6a',0)+cloud(80,40,2)+cloud(300,50,2.4)+R(0,0,400,80,'#1a1a2a',op(.5));
 s+=[[120,20],[300,10]].map(([x,y])=>P(`M${x} ${y}l-20 50 14 0-18 50 40-60-16 0 18-40z`,'#e8f0ff')+glow(x,y+40,40,'#9ab8ff')).join('')+P('M0 210q100-20 200-6t200-4V250H0z','#1a1a24');
 s+=glow(200,150,60,'#9ab8ff')+R(160,110,80,46,'#5a6070','rx="4"')+R(160,110,80,46,'url(#steel)','rx="4" opacity=".6"')+[0,1,2].map(k=>L(170,120+k*12,230,120+k*12,'#3a404a',1.5)).join('')+R(192,156,16,60,'#5a3a20','rx="3"')+[0,1,2,3].map(k=>R(192,162+k*12,16,3,'#3a2414')).join('')+C(200,220,6,'#5a6070')+L(206,220,226,236,'#5a3a20',2);return s},
poseidon(){let s=sky('#0a2a4a','#4a8ab8',140)+R(0,140,400,110,'url(#sea)')+[...Array(8)].map((_,k)=>P(`M${k*55} ${160+(k%3)*20}q14-14 28 0t28 0`,'none','stroke="#cfe8f8" stroke-width="2" opacity=".6"')).join('');
 s+=glow(200,90,60,'#8ad8ff')+L(200,250,200,60,'url(#gold)',8)+P('M170 70q0-30 6-40l4 30h40l4-30q6 10 6 40z','url(#gold)')+P('M196 70l4-50 4 50z','url(#gold)')+P('M166 36l10-16 4 18zM234 36l-10-16-4 18z','url(#gold)')+P('M196 22l4-14 4 14z','url(#gold)')+R(186,80,28,8,'url(#gold)')+E(200,250,100,12,'#cfe8f8',op(.5));return s},
zeus(){let s=msky('#0a0a1a','#3a3a5a',0)+cloud(120,180,2.6)+cloud(280,190,2.8)+R(0,190,400,60,'#e8e8f0',op(.7))+columns('#3a3a4a');
 s+=glow(200,110,90,'#fff6a0')+P('M210 30l-40 80h30l-30 90 70-110h-34l30-60z','#fff6a0')+P('M210 30l-40 80h30l-30 90 70-110h-34l30-60z','none','stroke="#ffe060" stroke-width="3"');return s},
trojan(){let s=sky('#5a7aa8','#f0d0a0',170)+R(0,60,400,120,'#c8b088')+[...Array(8)].map((_,k)=>R(k*52,50,30,14,'#c8b088')).join('')+R(160,90,80,90,'#3a2a20')+R(0,170,400,80,'#b8a070');
 s+=sh(200,236,100)+R(110,206,180,14,'#6a4a2a')+[130,180,230,270].map(x=>C(x,226,12,'#4a3018')+C(x,226,4,'#2a1a0a')).join('')+G('translate(200 160) scale(1.3)',horse(0,0,1,'#8a5a2a').replace(/stroke-width="6"/g,'stroke-width="9"'))+[...Array(6)].map((_,k)=>L(150+k*20,148,150+k*20,174,'#6a4220',1.5)).join('');return s},
pandora(){let s=R(0,0,400,250,'#140a1a')+glow(200,120,120,'#ffcf6a')+R(0,190,400,60,'#2a1a20');
 s+=sh(200,214,80)+R(130,150,140,64,'#6a3a1a','rx="4"')+R(130,150,140,64,'url(#cyl)','rx="4" opacity=".3"')+R(130,176,140,6,'url(#gold)')+C(200,186,6,'url(#gold)')+G('rotate(-24 130 150)',R(126,132,148,20,'#7a4a24','rx="4"')+R(126,148,148,4,'url(#gold)'));
 for(let k=0;k<16;k++){const x=150+rnd()*110,y=20+rnd()*120;s+=C(x,y,2+rnd()*3,pick(['#ffcf6a','#ff8a4a','#c89aff','#9affda']),op(.8))}
 s+=P('M170 150q20-60 60-120q-10 60 10 120z','#ffe6a0',op(.25));return s},
icarus(){let s=sky('#3a7ad8','#f8e8c0')+C(300,60,34,'#fff4c0')+C(300,60,70,'#fff4c0',op(.25))+R(0,200,400,50,'url(#sea)');
 s+=G('translate(180 150) rotate(-18)',wing(0,0,.9,'#f4f0e6',-1)+wing(0,0,.9,'#e8e0cc')+person(0,40,.6,K,'side'))+[...Array(8)].map(()=>E(150+rnd()*80,170+rnd()*40,3,1.5,'#fff',`transform="rotate(${rnd()*180})"`).replace(/transform="rotate\([^)]*\)"/,'')).join('');return s},
atlas(){let s=R(0,0,400,250,'#0a0a1e')+R(0,0,400,250,'url(#stars)')+P('M0 220q100-20 200 0t200 0V250H0z','#1a1a2a');
 s+=C(200,84,64,'#2a6ad8')+P('M160 60q20-20 50-6t20 30q-20 20-40 4t-30-28zM220 110q20-10 30 10q-6 14-24 10z','#3c9a4a')+C(200,84,64,'url(#cyl)',op(.4))+C(200,84,66,'none','stroke="#8fd0ff" stroke-width="3" opacity=".5"')+person(200,226,1.3,K,'up');return s},
mermaid(){let s=sky('#f0a07a','#fde0b8',130)+C(320,110,22,'#fff1c0')+R(0,130,400,120,'url(#sea)')+P('M80 200q30-30 80-20q40 10 70 20H80z','#5a5a5a')+P('M80 200q30-30 80-20','none','stroke="#7a7a7a" stroke-width="3"');
 s+=G('translate(150 190)',C(0,-60,9,K)+P('M-9 -50h18l2 24h-22z',K)+P('M-11 -26q20 8 40 0q20 6 30 -10l6 6q-10 20-36 18q-20 0-40-4z','#2aa89a')+P('M56 -38l14-14 4 18zM58 -32l20 2-14 12z','#2aa89a')+P('M-6 -66q-20 10-14 40q4-24 12-30z','#c8501a')+L(9,-46,22,-56,K,5));return s},
unicorn(){let s=msky('#2a1a4a','#e8a8d8')+cloud(80,180,1.4)+P('M0 210q100-20 200-6t200-4V250H0z','#3a2a5a')+[...Array(20)].map(()=>C(rnd()*400,rnd()*120,1,'#fff')).join('');
 s+=glow(200,130,90,'#ffd8f8')+horse(190,150,1.2,'#f8f4ff')+P('M248 94l14-36 2 40z','url(#gold)')+P('M234 96q-10 20-20 30q14-6 24-24z','#f8a8e8');return s},
roc(){let s=sky('#5a8ad0','#e8f4fb',160)+R(0,160,400,90,'url(#sea)')+P('M60 170l30-20h50l20 20z','#5a3a20')+L(110,150,110,120,'#5a3a20',2)+P('M110 122l20 14h-20z','#f4f0e6');
 s+=G('translate(220 70)',P('M0 0Q-60 -40 -150 -10Q-80 -10 -60 10Q-100 20 -130 50Q-60 30 -20 20Z',K)+P('M20 0Q80 -40 170 -10Q100 -10 80 10Q120 20 150 50Q80 30 40 20Z',K)+E(10,10,28,16,K)+C(40,0,10,K)+P('M48 0l14 6-14 4z','#c8a04a')+P('M-20 20l-30 14 6-14z',K)+L(0,24,-10,60,K,3)+L(20,24,30,60,K,3)+E(10,70,22,12,'#e8e0d0'));return s},
horus(){let s=R(0,0,400,250,'#e8d0a0')+R(0,0,400,250,'#c8a060',op(.3))+[...Array(12)].map((_,k)=>R(20+k*32,20,20,26,'#a87838',op(.25))).join('')+[...Array(12)].map((_,k)=>R(20+k*32,206,20,26,'#a87838',op(.25))).join('');
 s+=G('translate(200 120) scale(1.4)',P('M-70 0q30-34 70-34t70 30q-40 20-70 20q-40 0-70-16z','#f4ecd8','stroke="#1a2a5a" stroke-width="6"')+C(0,-4,16,'#1a2a5a')+C(0,-4,6,'#000')+P('M-80 -36q40-30 90-24q40 4 70 18','none','stroke="#1a2a5a" stroke-width="7"')+P('M-10 14l-10 40q-2 10 8 10','none','stroke="#1a2a5a" stroke-width="6"')+P('M14 16q20 20 10 42q-10 14-26 4','none','stroke="#1a2a5a" stroke-width="6"')+P('M70 -4h30','none','stroke="#1a2a5a" stroke-width="6"'));return s},
excalibur(){let s=sky('#1a2a3a','#8ab8a8',160)+R(0,0,400,250,'#000',op(.2))+[...Array(6)].map((_,k)=>R(k*70-10,20+(k%2)*20,14,160,'#1a2a20')+C(k*70-3,30+(k%2)*20,40,'#1a3a24')).join('')+R(0,170,400,80,'#2a3a2a');
 s+=glow(200,90,70,'#cfe8ff')+P('M130 230q0-60 70-64q70 4 70 64z','#5a5a60')+P('M140 228q4-50 60-54','none','stroke="#7a7a80" stroke-width="3"')+R(194,40,12,132,'url(#steel)')+P('M194 40l6-16 6 16z','url(#steel)')+R(170,168,60,8,'url(#gold)','rx="2"')+R(195,176,10,30,'#5a3a20')+C(200,212,7,'url(#gold)');return s},
yggdrasil(){let s=R(0,0,400,250,'#0a1020')+R(0,0,400,250,'url(#stars)')+E(200,250,260,40,'#1a2a20');
 s+=glow(200,100,140,'#7affc8')+P('M180 250q10-60 4-120q-30-30-80-40q50 0 76 24q-6-40-40-70q40 20 52 60q4-50 28-90q-6 50 0 90q14-36 54-56q-36 30-40 70q30-20 80-20q-50 14-70 40q-6 60 4 112z',K);
 for(let k=0;k<40;k++){const a=rnd()*Math.PI,r=60+rnd()*80;s+=C(200+Math.cos(a)*r*1.3,110-Math.sin(a)*r*.8,8+rnd()*10,pick(['#1a4a3a','#2a6a4a','#3a8a5a']),op(.85))}
 s+=snake('M140 250q30-20 60 0t60 0','#0a1a10',10).replace('#0a1a10','#3a2a1a');return s},
kitsune(){let s=msky('#1a1030','#c86a8a')+[[60,140],[340,120]].map(([x,y])=>R(x-4,y,8,90,'#c8322a')+R(x-20,y,40,8,'#c8322a')+R(x-24,y-8,48,6,'#3a1a1a')).join('')+mground('#1a0a14');
 s+=glow(200,150,90,'#ff9a5a');for(let k=0;k<9;k++){const a=-Math.PI*.9+k*Math.PI*.8/8;s+=P(`M200 170Q${200+Math.cos(a)*60} ${170+Math.sin(a)*60} ${200+Math.cos(a)*110} ${160+Math.sin(a)*90}Q${200+Math.cos(a)*70} ${180+Math.sin(a)*50} 200 178Z`,'#f2a03a')+C(200+Math.cos(a)*108,160+Math.sin(a)*88,6,'#fff6e0')}
 s+=E(200,190,26,16,'#f2a03a')+P('M190 176l6-34 14 22z','#f2a03a')+C(206,160,14,'#f2a03a')+P('M196 150l2-18 8 12zM212 150l8-16 2 16z','#f2a03a')+P('M214 162l14 4-12 4z','#f8c070')+C(210,156,1.6,'#2a0a00')+[188,212].map(x=>L(x,204,x,214,'#f2a03a',5)).join('');return s},
hermes(){let s=sky('#5a9ae0','#f0f6fb')+cloud(80,60)+cloud(320,40,.8)+columns('#e8e0cc')+R(0,210,400,40,'#e8e0cc');
 s+=glow(200,120,80,'#fff');[[150,150],[250,150]].forEach(([x,y],i)=>s+=sh(x,y+20,30)+P(`M${x-26} ${y+16}q0-14 20-16h20q12 2 12 16z`,'#c8904a')+L(x-20,y,x+10,y+4,'#8a5a2a',2)+G(`translate(${x+(i?10:-10)} ${y})`,wing(0,0,.35,'#f8f8f8',i?1:-1)));
 s+=L(200,60,200,140,'url(#gold)',4)+C(200,56,6,'url(#gold)')+snake('M190 130q20-12 0-24t0-24q20-12 0-20','#3a8a3a',3)+snake('M210 130q-20-12 0-24t0-24q-20-12 0-20','#3a8a3a',3)+G('translate(200 64)',wing(0,0,.22,'#f8f8f8')+wing(0,0,.22,'#f8f8f8',-1));return s},
narcissus(){let s=sky('#7ab8a8','#e8f4e0',150)+R(0,140,400,110,'#5a8a4a')+E(220,200,130,34,'#4a8ab0')+E(220,200,130,34,'url(#glass)')+E(220,200,118,28,'none','stroke="#cfe8f8" stroke-width="1" opacity=".6"');
 for(let k=0;k<5;k++){const x=110+k*10,y=170;s+=L(x,y+20,x+2,y-20,'#3a7a2a',2)+[0,1,2,3,4,5].map(j=>E(x+2+Math.cos(j)*6,y-22+Math.sin(j)*6,4,2,'#fff',`transform="rotate(${j*60} ${x+2+Math.cos(j)*6} ${y-22+Math.sin(j)*6})"`)).join('')+C(x+2,y-22,3,'#f2c030')}
 s+=P('M150 140q40-10 60 6l-4 10q-26-10-56-6z',K)+C(214,150,9,K)+L(180,150,150,190,K,8)+E(220,206,10,6,K,op(.4))+[...Array(12)].map(()=>C(rnd()*400,rnd()*140,2,'#fff',op(.5))).join('');return s},
ghoul(){let s=R(0,0,400,250,'#0a0a10')+C(320,60,30,'#e8e0c0',op(.9))+P('M0 200q80-30 160-10t140-20 100 10V250H0z','#1a1610')+[...Array(4)].map((_,k)=>P(`M${40+k*100} 200l20-90 20 90z`,'#14120c')).join('');
 s+=glow(200,140,70,'#8aff6a')+G('translate(200 210) scale(1.5)',P('M-14 -60q14-10 28 0l8 40-10 20h-24l-10-20z',K)+P('M-14 -50l-26 30-4 14 10-10 20-20zM14 -50l26 30 4 14-10-10-20-20z',K)+E(0,-72,12,14,K)+P('M-10 -84l-6-14 10 8zM10 -84l6-14-10 8z',K)+C(-5,-74,2,'#8aff6a')+C(5,-74,2,'#8aff6a')+L(-8,0,-12,20,K,6)+L(8,0,12,20,K,6));return s}
};
const QM=[
['ميدوسا','ميدوسا الغورغونة، الغورغون','gr','شعرها ثعابين ونظرتها تحوّل البشر حجارة','medusa'],
['بيغاسوس','بيجاسوس، الحصان المجنح','gr','حصان أبيض بجناحين','pegasus'],
['مينوتور','المينوتور، مينوتوروس','gr','رأس ثور وجسد إنسان في متاهة','minotaur'],
['سايكلوب','سيكلوب، العملاق الأعور','gr','عملاق بعين واحدة','cyclops'],
['العنقاء','الفينيق، فينيكس','world','طائر يحترق ثم يولد من رماده','phoenix'],
['هيدرا','الهيدرا','gr','أفعى بعدة رؤوس تنمو من جديد','hydra'],
['سيربيروس','كيربيروس، سربروس','gr','كلب بثلاثة رؤوس يحرس العالم السفلي','cerberus'],
['كراكن','الكراكن','norse','وحش بحري بمجسّات يُغرق السفن','kraken'],
['التنين','تنين','world','زاحف مجنح ينفث النار','dragon'],
['غريفين','الغريفين، العنقاء الأسد','gr','رأس وجناحا نسر وجسد أسد','griffin'],
['قنطور','سنتور، القنطور','gr','نصفه إنسان ونصفه حصان','centaur'],
['أبو الهول','سفنكس','eg','أسد برأس إنسان قرب الأهرام','sphinx'],
['أنوبيس','أنبو','eg','إله برأس ابن آوى','anubis'],
['ثور','ثور إله الرعد، مطرقة ثور','norse','مطرقة ورعد في السماء','thor'],
['بوسيدون','نبتون','gr','رمح ثلاثي فوق البحر','poseidon'],
['زيوس','جوبيتر','gr','صاعقة فوق جبل الأولمب','zeus'],
['حصان طروادة','طروادة','gr','حصان خشبي ضخم على عجلات','trojan'],
['صندوق باندورا','باندورا','gr','صندوق تخرج منه الشرور','pandora'],
['إيكاروس','ايكاروس','gr','طار بجناحين من الشمع قرب الشمس','icarus'],
['أطلس','اطلس','gr','يحمل الكرة على كتفيه','atlas'],
['حورية البحر','عروس البحر','world','نصفها امرأة ونصفها سمكة','mermaid'],
['وحيد القرن','يونيكورن','world','حصان بقرن ذهبي واحد','unicorn'],
['الرخ','طائر الرخ','arab','طائر عملاق في حكايات السندباد','roc'],
['عين حورس','عين رع','eg','رمز العين المصرية القديمة','horus'],
['إكسكاليبر','سيف الملك آرثر','world','سيف مغروس في صخرة','excalibur'],
['يغدراسيل','شجرة العالم','norse','الشجرة العظيمة التي تربط العوالم','yggdrasil'],
['كيتسوني','الثعلب ذو الذيول التسعة','world','ثعلب ياباني بتسعة ذيول','kitsune'],
['هرمس','عطارد، ميركوري','gr','صندل مجنح وعصا بثعبانين','hermes'],
['نرسيس','نرجس، نارسيس','gr','افتتن بصورته في الماء','narcissus'],
['الغول','غول','arab','وحش الصحراء في الحكايات العربية','ghoul']
].map(([a,alt,c,h,d])=>({a,alt,c,h,d}));
const CM=[['all','الكل'],['noimg','بانتظار صورة'],['gr','إغريقية'],['eg','مصرية'],['norse','إسكندنافية'],['arab','عربية'],['world','عالمية']];

/* ============ خبز إضافي ============ */
Object.assign(BR,{
manakish(){let s=bake()+board(200,196,160,46);[[150,186],[260,192]].forEach(([x,y])=>s+=E(x,y+6,62,18,'#000',op(.2))+E(x,y,62,20,'url(#cp)')+E(x,y,54,16,'#5a6a2a')+seeds(x,y,50,14,60,'#3a4a1a')+seeds(x,y,50,14,30,'#c8b878')+E(x,y,62,20,'none','stroke="#d8a058" stroke-width="5"'));s+=bowl(340,230,20,'#6a7a2a')+bowl(60,230,18,'#c8a020');return s},
lahoh(){let s=bake('url(#tile)')+E(200,206,150,40,'#000',op(.3))+E(200,198,150,40,'#c0c4c8')+E(200,196,138,34,'#e6e8ea');
 for(let k=0;k<3;k++)s+=E(200,190-k*5,110,26,'#e8d4a8','stroke="#c8b080" stroke-width="1"');for(let k=0;k<120;k++){const a=rnd()*6.28,r=Math.sqrt(rnd());s+=C(200+Math.cos(a)*100*r,180+Math.sin(a)*22*r,.8+rnd()*1.4,'#b89a68')}s+=bowl(340,226,22,'#f4f0e6');return s},
maarouk(){let s=bake()+board(200,198,165,42);s+=E(200,204,120,14,'#000',op(.25));for(let k=0;k<3;k++){const y=182+k*7;s+=P(`M90 ${y}q30-20 60 0t60 0t60 0`,'none',`stroke="#b8681e" stroke-width="16" stroke-linecap="round"`)+P(`M90 ${y}q30-20 60 0t60 0t60 0`,'none',`stroke="#e8a850" stroke-width="10" stroke-linecap="round"`)}s+=seeds(200,182,110,16,50,'#2a1a10')+E(340,226,18,8,'#5a2a14')+E(340,224,12,5,'#7a3a1a');return s},
regag(){let s=bake('url(#tile)')+E(200,190,130,40,'#2a2a2e')+E(200,186,124,36,'#3a3a40')+E(200,232,90,10,'url(#fire)',op(.7));
 s+=E(200,186,110,30,'#f4e2b8',op(.9))+spots(200,186,100,26,30,'#c08a40',.5)+[0,1,2,3,4].map(k=>P(`M${300+k} ${230-k*4}l70-4 6 6-74 4z`,'#f2dcae','stroke="#d0b078" stroke-width=".6"')).join('')+E(80,220,24,8,'#f8f0c0')+E(80,218,18,5,'#fff');return s},
rusk(){let s=bake()+board(200,198,165,42);for(let k=0;k<7;k++){const x=90+k*34;s+=G(`rotate(${-6+k*2} ${x} 190)`,R(x-14,168,28,40,'#b8702a','rx="4"')+R(x-11,171,22,34,'#e8b868','rx="3"')+seeds(x,188,9,14,6,'#a86a2a'))}s+=E(340,228,24,10,'#c0c4c8')+E(340,226,18,7,'#7a3a12');return s},
kmaj(){let s=bake()+cloth(80,206,240,28,'#3a6aa8');for(let k=0;k<4;k++)s+=E(200,200-k*7,90,24,'url(#cp)','stroke="#c8a060" stroke-width="1"');s+=E(200,176,90,24,'url(#cg)')+E(186,170,40,8,'#fff4d0',op(.35))+spots(200,176,70,18,10,'#a8601a',.4);return s},
challah(){let s=bake('url(#tile)')+board(200,198,165,42)+E(200,206,120,14,'#000',op(.25));for(let k=0;k<6;k++){const x=100+k*34;s+=E(x,186-Math.sin(k)*2,24,20,'url(#cg)',`transform="rotate(${k%2?30:-30} ${x} 186)"`)+E(x-4,180,10,5,'#fff6d8','opacity=".5"')}s+=seeds(200,182,110,16,40,'#f8f0d8');return s},
panettone(){let s=bake()+board(200,202,120,34)+sh(200,214,64)+R(150,140,100,70,'#c8402a')+R(150,140,100,70,'url(#cyl)',op(.3))+[0,1,2,3,4,5,6].map(k=>L(154+k*14,140,154+k*14,210,'#a8301a',1)).join('')+P('M146 142q54-60 108 0z','url(#cr)')+P('M160 120q40-24 80 0','none','stroke="#8a4a14" stroke-width="2"')+seeds(200,124,44,14,20,'#f8e8c8')+[...Array(6)].map(()=>C(170+rnd()*60,122+rnd()*16,2.4,pick(['#3a1a08','#e86a1a']))).join('');return s},
grissini(){let s=bake('url(#tile)')+sh(200,236,80)+P('M150 236l10-60h80l10 60z','#e8e0d0')+P('M150 236l10-60h80l10 60z','url(#cyl)',op(.3));for(let k=0;k<11;k++){const x=166+k*7,a=-14+k*2.8;s+=G(`rotate(${a} ${x} 200)`,R(x-2.5,60,5,140,'url(#cg)','rx="2.5"'))}s+=[...Array(4)].map((_,k)=>G(`rotate(${-70+k*6} 300 230)`,R(298,120,5,120,'url(#cg)','rx="2.5"'))).join('');return s},
soda(){let s=bake()+board(200,198,165,44)+E(200,206,96,16,'#000',op(.3))+P('M110 200q0-70 90-72t90 72z','url(#cr)')+P('M200 132v66M140 166q60-6 120 0','none','stroke="#7a3a0a" stroke-width="6"')+P('M200 132v66M140 166q60-6 120 0','none','stroke="#f0c070" stroke-width="2"')+flour(50)+wheat(350,236,18);return s},
emuffin(){let s=bake('url(#tile)')+board(200,198,165,42);[[130,182],[220,192]].forEach(([x,y])=>s+=E(x,y+8,44,12,'#000',op(.2))+R(x-42,y-12,84,22,'#e8d4a8','rx="10"')+E(x,y-12,42,12,'#c8904a')+E(x,y-12,42,12,'url(#cr)',op(.6))+E(x,y+10,42,10,'#a86a2a')+[...Array(20)].map(()=>C(x-36+rnd()*72,y-14+rnd()*6,1,'#f4e8c8')).join(''));s+=E(310,206,42,14,'#e8d4a8')+[...Array(40)].map(()=>C(276+rnd()*68,200+rnd()*12,1+rnd()*1.5,'#c8a870')).join('')+R(296,198,20,10,'#fff6b0','rx="2"');return s},
painchoc(){let s=bake()+board(200,198,165,42);[[140,184,-6],[250,194,6]].forEach(([x,y,a])=>s+=G(`rotate(${a} ${x} ${y})`,E(x,y+14,58,10,'#000',op(.2))+R(x-56,y-18,112,34,'url(#cr)','rx="10"')+[0,1,2,3].map(k=>L(x-50,y-10+k*7,x+50,y-10+k*7,'#8a4a10',1,op(.5))).join('')+R(x-58,y-4,6,10,'#3a1a08','rx="2"')+R(x+52,y-4,6,10,'#3a1a08','rx="2"')+R(x-50,y-16,90,6,'#fff3cf',op(.3),'rx="3"')));return s},
scones(){let s=bake('url(#tile)')+board(200,198,165,42);[[120,184],[200,178],[280,186]].forEach(([x,y])=>s+=E(x,y+16,34,9,'#000',op(.2))+R(x-30,y-14,60,30,'#e8c088','rx="8"')+E(x,y-14,30,10,'url(#cg)')+[...Array(5)].map(()=>C(x-20+rnd()*40,y-4+rnd()*14,2,'#5a1a1a')).join(''));s+=bowl(80,232,18,'#c8202a')+bowl(330,232,18,'#fff6e0');return s},
khachapuri(){let s=bake()+board(200,198,170,44)+E(200,204,130,24,'#000',op(.25))+P('M70 196q60-50 130-50t130 50q-60 30-130 30t-130-30z','url(#cr)')+E(200,190,88,26,'#f8d860')+E(200,190,80,22,'#ffe890')+C(200,188,14,'#fff')+C(200,188,7,'#f8a818')+R(230,176,18,10,'#fff6b0','rx="2"');return s},
brotchen(){let s=bake()+sh(200,236,140)+P('M70 230l14-46h232l14 46z','#a8794a')+P('M78 226l12-36h220l12 36z','#c89a64');[[120,194],[170,190],[220,194],[270,190],[145,176],[245,176]].forEach(([x,y])=>s+=E(x,y,26,18,'url(#cr)')+L(x-14,y-2,x+14,y-6,'#f8d898',3)+E(x-6,y-6,10,4,'#fff4d0',op(.35))+seeds(x,y-4,16,8,6,'#f8f0e0'));return s},
lavash(){let s=bake()+[0,1,2,3].map(k=>P(`M${60+k*6} ${220-k*10}q70-30 140-6t140-10l-8 14q-70 10-140-4t-130 16z`,'#efdcb0','stroke="#d8bc88" stroke-width=".8"')).join('')+spots(200,186,110,14,26,'#b8804a',.5)+P('M300 150q40-60 70-20q-10 30-70 20z','#efdcb0','stroke="#d8bc88"')+wheat(60,180,-20);return s},
melonpan(){let s=bake('url(#tile)')+board(200,200,160,40);[[140,184,1],[250,190,.9]].forEach(([x,y,k])=>{s+=E(x,y+12*k,46*k,10*k,'#000',op(.2))+E(x,y,46*k,34*k,'#f8d878');for(let i=-3;i<=3;i++)s+=L(x+i*12*k-20*k,y-30*k,x+i*12*k+20*k,y+30*k,'#d8a840',1.4,op(.7))+L(x+i*12*k+20*k,y-30*k,x+i*12*k-20*k,y+30*k,'#d8a840',1.4,op(.7));s+=E(x-14*k,y-12*k,14*k,8*k,'#fff6d8',op(.4))+seeds(x,y,36*k,26*k,30,'#fff8e8')});return s},
shokupan(){let s=bake('url(#tile)')+board(200,198,165,40)+E(140,206,72,10,'#000',op(.25))+P('M70 204v-52q0-26 34-26q2-18 36-18t36 18q34 0 34 26v52z','url(#cg)')+P('M80 134q60-30 120 0','none','stroke="#fff4d0" stroke-width="5" opacity=".4"');for(let k=0;k<3;k++){const x=250+k*36;s+=G(`rotate(${6+k*6} ${x} 206)`,P(`M${x-26} 206v-44q0-14 13-14q0-10 13-10t13 10q13 0 13 14v44z`,'#d89040')+P(`M${x-22} 202v-40q0-10 10-10q0-8 12-8t12 8q10 0 10 10v40z`,'url(#cw)'))}return s},
paodequeijo(){let s=bake()+E(200,204,150,36,'#000',op(.25))+E(200,196,150,38,'#e8e8ea')+E(200,194,140,32,'#f4f4f6');[[120,186],[160,176],[200,184],[240,174],[280,186],[180,202],[230,202],[140,204],[270,204]].forEach(([x,y])=>s+=E(x,y+3,17,7,'#000',op(.15))+C(x,y,16,'url(#cg)')+E(x-5,y-5,6,4,'#fff6d8',op(.5))+spots(x,y,10,10,3,'#a8601a',.4));return s},
arepa(){let s=bake()+board(200,198,165,44);[[140,184],[250,192]].forEach(([x,y],i)=>s+=E(x,y+10,56,14,'#000',op(.2))+E(x,y+6,54,14,'#e8c878')+E(x,y,54,16,'url(#cp)')+spots(x,y,46,12,10,'#7a4a14',.6)+(i?P(`M${x-50} ${y+4}q50-18 100 0q-50 10-100 0z`,'#3a1a10')+P(`M${x-46} ${y+2}q30-8 60-2`,'none','stroke="#f8e0a0" stroke-width="4"'):''));s+=bowl(60,230,18,'#3a8a3a');return s}
});
QB.push(...[
['مناقيش','منقوشة، مناقيش زعتر','arab','عجينة بالزعتر وزيت الزيتون','manakish'],
['لحوح','اللحوح','arab','خبز يمني إسفنجي رقيق','lahoh'],
['معروك','المعروك','arab','خبز رمضاني مجدول بالسمسم','maarouk'],
['رقاق','خبز الرقاق، رقاق خليجي','arab','رقائق مقرمشة على صاج حار','regag'],
['بقسماط','قرشلة','arab','شرائح خبز محمّصة مجففة','rusk'],
['كماج','خبز الكماج','arab','أرغفة سميكة مكدّسة','kmaj'],
['الخبز المجدول','شالا، خبز مضفور','eu','خبز مضفور بالسمسم','challah'],
['بانيتوني','بانتوني','eu','خبز إيطالي طويل للأعياد بالفواكه','panettone'],
['غريسيني','أصابع الخبز، جريسيني','eu','أعواد خبز إيطالية رفيعة','grissini'],
['خبز الصودا','خبز الصودا الإيرلندي','eu','رغيف إيرلندي بصليب على وجهه','soda'],
['مافن إنجليزي','مفن إنجليزي','eu','أقراص بفتات السميد تُقسم نصفين','emuffin'],
['بان أو شوكولا','كرواسون شوكولاتة','eu','عجين مورّق بشريطي شوكولاتة','painchoc'],
['سكونز','سكون','eu','كعكات إنجليزية مع المربى والقشطة','scones'],
['خاتشابوري','كاتشابوري','eu','قارب خبز جورجي بالجبن والبيض','khachapuri'],
['بروتشن','بروتخن، صمون ألماني','eu','لفائف صغيرة مقرمشة من ألمانيا','brotchen'],
['لافاش','خبز لافاش','asia','رقائق أرمنية رقيقة جدًا','lavash'],
['ميلون بان','خبز البطيخ','asia','خبز ياباني بقشرة مقرمشة مربعات','melonpan'],
['شوكوبان','خبز الحليب الياباني','asia','رغيف ياباني طري جدًا بقبتين','shokupan'],
['باو دي كيجو','خبز الجبن البرازيلي','am','كرات جبن برازيلية','paodequeijo'],
['أريبا','اريبا','am','أقراص ذرة من فنزويلا وكولومبيا','arepa']
].map(([a,alt,c,h,d])=>({a,alt,c,h,d})));

/* ============ أساطير إضافية ============ */
Object.assign(MY,{
siren(){let s=sky('#2a1a3a','#c88a8a',140)+R(0,140,400,110,'url(#sea)')+R(0,140,400,110,'#2a1a3a',op(.3))+P('M40 200q30-50 80-40q40 10 50 40z','#2a2a2a')+P('M290 140l20-10h50l16 10z','#3a2a1a')+L(330,130,330,90,'#3a2a1a',2)+P('M332 92l20 14h-20z','#e8e0d0');
 s+=G('translate(110 170)',C(0,-50,8,K)+P('M-8 -42h16l2 20h-20z',K)+P('M-10 -22q20 8 30 -4q20 0 26 -14l6 4q-6 24-30 22q-16 2-32-2z',K)+P('M-6 -56q-14 4-12 30q4-20 10-24z',K)+L(8,-38,24,-56,K,4))+[...Array(5)].map((_,k)=>S(`M${150+k*20} ${150-k*6}q6-6 12 0`,'#fff',1.2)).join('');return s},
prometheus(){let s=msky('#1a1020','#a85a3a',0)+P('M60 250l40-140 80-20 60 40 40 120z','#2a2028')+P('M60 250l40-140 80-20','none','stroke="#4a3a40" stroke-width="2"');
 s+=person(170,200,1.1,K,'up')+L(150,110,170,150,'#666',2)+L(190,110,172,150,'#666',2)+G('translate(250 80)',P('M0 0Q-40 -20 -70 0Q-40 -6 -20 8Z',K)+P('M0 0Q40 -20 70 0Q40 -6 20 8Z',K)+E(0,6,10,6,K)+C(8,0,4,K)+P('M11 0l6 2-6 2z','#c8a04a'));
 s+=glow(310,180,40,'#ffb02e')+L(310,230,316,190,'#5a3a20',5)+P('M304 192q12-30 20 0q4-14-2-24q16 16 4 30z','#ffb02e');return s},
heracles(){let s=msky('#3a2a1a','#e8b070',0)+columns('#5a4a3a')+mground('#2a1a10');
 s+=G('translate(200 220) scale(1.5)',P('M-14 -60h28l4 34h-8l-2 26h-16l-2-26h-8z',K)+C(0,-70,9,K)+L(-12,-56,-24,-30,K,7)+L(12,-56,30,-70,K,7)+P('M-12 -82q12-14 24 0l4 16h-32z','#c8902a')+P('M-14 -66q-10 20-4 40l6-2q-4-16 4-34z','#c8902a')+P('M30 -70l14 -36q4-6 8 0l-12 38z','#5a3a20'));return s},
achilles(){let s=sky('#3a5a8a','#e8c8a0',180)+R(0,180,400,70,'#b89a6a')+columns('#8a7a6a');
 s+=G('translate(200 160) scale(2.2)',P('M-20 20h30q10 0 10 -6v-14h-14v8h-26z','#d8b088')+P('M-20 20q-6 0-6-6v-6h8z','#d8b088')+L(-14,6,-4,-10,'#8a5a2a',2)+L(-4,-10,10,-10,'#8a5a2a',2));
 s+=L(120,140,168,190,'#3a2a1a',3)+P('M168 190l-12-2 6-8z','#888')+P('M120 140l-8-6 4-2 6 4zM120 140l-6-8 4-2 4 6z','#c83a2a')+glow(170,192,20,'#ff4a2a');return s},
fleece(){let s=sky('#2a4a3a','#c8d8a0',150)+R(0,150,400,100,'#3a5a2a');
 s+=P('M190 250q4-60-4-110q-30-10-40-40q20 20 44 24q0-30-20-60q26 20 30 60q10-40 40-60q-20 30-24 64q30-10 50-30q-14 30-46 44q-6 50-2 108z','#3a2a1a')+[...Array(30)].map(()=>C(150+rnd()*110,40+rnd()*80,10+rnd()*8,pick(['#2a5a2a','#3a7a3a','#1a4a2a']),op(.9))).join('');
 s+=glow(200,120,50,'#ffd84a')+P('M170 110q30-16 60 0l6 30q-36 10-72 0z','url(#gold)')+[...Array(14)].map(()=>C(172+rnd()*56,112+rnd()*24,3,'#ffe890',op(.7))).join('')+snake('M60 230q40-30 80 0t80-6','#1a3a1a',10);return s},
chimera(){let s=msky('#2a0a0a','#c85a2a',0)+P('M0 210q100-30 200 0t200-10V250H0z','#1a0808');
 s+=G('translate(200 170) scale(1.2)',E(0,0,44,18,K)+[[-30,10,-34,44],[-18,12,-14,44],[24,12,30,44],[34,8,40,42]].map(([a,b,c,d])=>L(a,b,c,d,K,7)).join('')+E(40,-16,18,16,K)+P('M28 -30q12-18 30-6l-6 6q-8-8-18 4z',K)+P('M56 -14l14 4-12 6z',K)+C(48,-20,1.6,'#ffcf4a')+P('M0 -16l-6-30 10 6 4-20 6 24z',K)+P('M-4 -46l-8-10 8 2z',K)+snake('M-44 -4q-30-10-34-40q-2-14 10-14','#0c0a14',6)+E(-66,-60,7,5,K)+P('M70 -10q30-4 50 10q-20-2-40 0z','#ff8a1a'));return s},
valkyrie(){let s=msky('#1a2a4a','#e8a87a')+cloud(80,170,1.6)+cloud(300,160,1.8)+P('M0 220q100-20 200 0t200 0V250H0z','#1a1a2a');
 s+=glow(200,130,70,'#fff6d8')+horse(200,170,1,K)+wing(200,150,.9,K)+G('translate(212 150)',C(0,-50,7,K)+P('M-8 -42h16l2 22h-20z',K)+P('M-7 -56l-12-10 10 2zM7 -56l12-10-10 2z','#c8c8d8')+L(8,-38,26,-80,'#888',2)+P('M24 -84l4-8 4 8z','#ccc'));return s},
fenrir(){let s=msky('#0a0a1a','#3a3a5a')+P('M0 220q100-30 200-6t200 0V250H0z','#14141e');
 s+=glow(200,150,80,'#6a8aff')+G('translate(200 190) scale(1.6)',E(0,-6,42,18,K)+[[-30,4,-34,30],[-18,6,-14,30],[24,6,28,30],[34,2,38,28]].map(([a,b,c,d])=>L(a,b,c,d,K,7)).join('')+P('M30 -16q10-20 30-14l8 10-10 6q-6 4-14 2z',K)+P('M44 -30l4-12 6 10zM54 -28l8-10 0 12z',K)+C(52,-20,1.8,'#ff3a2a')+P('M-42 -10q-24-6-28 12q12-8 26-2z',K));
 s+=snake('M110 200q-30 10-60 30','#9a9aa8',3)+snake('M290 200q30 10 60 30','#9a9aa8',3)+[...Array(6)].map((_,k)=>E(120-k*12,202+k*5,5,3,'none','stroke="#9a9aa8" stroke-width="2"')).join('');return s},
jormungandr(){let s=R(0,0,400,250,'#05081a')+R(0,0,400,250,'url(#stars)');s+=C(200,125,60,'#2a6ad8')+P('M160 100q20-20 50-6t20 30q-20 20-40 4t-30-28zM220 150q20-10 30 10q-6 14-24 10z','#3c9a4a')+C(200,125,60,'url(#cyl)',op(.3));
 s+=`<circle cx="200" cy="125" r="88" fill="none" stroke="#1a3a2a" stroke-width="20"/><circle cx="200" cy="125" r="88" fill="none" stroke="#2a5a3a" stroke-width="12" stroke-dasharray="6 4"/>`+E(288,118,16,11,'#1a3a2a')+C(292,114,2,'#ff3')+P('M300 120l8 4-8 2z','#c33');return s},
odin(){let s=msky('#1a1a2a','#8a8aa8')+cloud(90,60,1.4)+P('M0 220q100-20 200 0t200 0V250H0z','#141420');
 s+=glow(200,130,70,'#cfd8ff')+G('translate(200 220) scale(1.5)',P('M-24 0l8-60h32l8 60z',K)+C(0,-70,10,K)+P('M-14 -74q14-16 28 0l4 6h-36z',K)+P('M-10 -60q10 20 0 40q10-14 10-40z','#c8c8d8')+L(16,-58,30,-110,'#5a3a20',3)+P('M28 -114l4-10 4 10z','#ccc'));
 [[120,100,1],[290,90,-1]].forEach(([x,y,f])=>s+=G(`translate(${x} ${y}) scale(${f} 1)`,E(0,0,14,7,K)+C(12,-4,5,K)+P('M16 -4l8 2-8 2z',K)+P('M-4 -2q-20-20-30-6q12 0 20 8z',K)+P('M-12 2l-12 4 10-8z',K)));return s},
ra(){let s=sky('#e8902a','#fde6a0',170)+R(0,170,400,80,'url(#sea)')+R(0,170,400,80,'#e8902a',op(.25));
 s+=glow(200,90,80,'#fff2a0')+C(200,90,36,'#f8c018')+C(200,90,36,'url(#gold)',op(.6))+snake('M168 110q-10-30 10-46','#c8301a',6)+E(180,62,5,4,'#c8301a');
 s+=P('M90 170q110 30 220 0l-20 20h-180z','#8a5a2a')+P('M100 170q-10-30 10-40M300 170q10-30-10-40','none','stroke="#8a5a2a" stroke-width="5"')+R(186,140,28,30,'#c8a04a');return s},
scarab(){let s=R(0,0,400,250,'#e8d0a0')+R(0,0,400,250,'#c8a060',op(.25))+[...Array(12)].map((_,k)=>R(20+k*32,16,20,22,'#a87838',op(.25))+R(20+k*32,212,20,22,'#a87838',op(.25))).join('');
 s+=glow(200,60,40,'#ffcf4a')+C(200,56,22,'#e83a1a')+G('translate(200 140)',E(0,10,34,40,'#1a5a6a')+L(0,-28,0,50,'#0a2a34',2)+E(0,-34,20,12,'#1a5a6a')+[-1,1].map(f=>G(`scale(${f} 1)`,L(30,-10,52,-24,'#0a2a34',4)+L(32,10,56,12,'#0a2a34',4)+L(28,30,48,50,'#0a2a34',4)+P('M20 -6q60-20 90 10q-40 0-80 14z','#3a8ab0'))).join('')+L(-14,-44,-14,-60,'#0a2a34',3)+L(14,-44,14,-60,'#0a2a34',3));return s},
bastet(){let s=R(0,0,400,250,'#2a1a10')+glow(200,110,110,'#ffcf6a')+R(0,200,400,50,'#4a3018')+[80,320].map(x=>R(x-14,40,28,170,'#5a3a20')+[...Array(6)].map((_,k)=>R(x-10,50+k*26,20,4,'#c8a04a',op(.6))).join('')).join('');
 s+=G('translate(200 210) scale(1.6)',P('M-18 0q-4-30 6-46q-8-14 0-28l6 10h12l6-10q8 14 0 28q10 16 6 46z',K)+P('M18 -4q20 2 18-20','none',`stroke="${K}" stroke-width="5"`)+E(-4,-66,1.6,2.4,'#ffcf4a')+E(6,-66,1.6,2.4,'#ffcf4a')+E(0,-46,10,3,'url(#gold)')+C(0,-56,2,'url(#gold)'));return s},
lamp(){let s=R(0,0,400,250,'#1a0a2a')+R(0,0,400,250,'url(#stars)')+R(0,190,400,60,'#3a1a2a');
 s+=P('M200 170q-40-40 0-90q30-30 10-60q40 30 10 70q-30 40 20 80z','#8affd8',op(.25))+P('M200 160q-20-30 0-60q20-20 6-40q24 20 6 46q-16 26 10 54z','#c8fff0',op(.2));
 s+=sh(200,212,70)+P('M130 196q10-26 60-26h40q24 0 50-20q10-6 12 2q-10 10-30 20q-4 26-50 24h-70q-14 0-12 0z','url(#gold)')+E(200,172,28,7,'url(#gold)')+P('M196 164q4-14 12-8q-2 6-8 8z','url(#gold)')+P('M130 196q-30-10-26-26q14 0 24 12','none','stroke="#c8902a" stroke-width="5"')+R(170,196,60,8,'#a8701a','rx="3"')+[...Array(10)].map(()=>C(140+rnd()*130,40+rnd()*120,1.8,'#fff6a0',op(.8))).join('');return s},
carpet(){let s=R(0,0,400,250,'#0a1030')+R(0,0,400,250,'url(#stars)')+C(320,50,20,'#fff4c8')+P('M0 210l20-30h10l6-20 6 20h20l10-30 10 30h30l14-40 14 40h40l12-24 12 24h60l16-34 6-20 6 20 16 34h40l20-20 20 20V250H0z','#14183a');
 s+=G('translate(200 120) skewX(-12)',P('M-90 0q45-14 90 0t90 0v40q-45-14-90 0t-90 0z','#b8202a')+P('M-80 6q40-12 80 0t80 0v28q-40-12-80 0t-80 0z','none','stroke="#f2c030" stroke-width="3"')+P('M-40 14l40 0 0 10-40 0z','#1a3a8a')+[...Array(8)].map((_,k)=>L(-90+k*0,0+k*5,-100,4+k*5,'#f2c030',1.5)).join('')+[...Array(8)].map((_,k)=>L(90,0+k*5,100,4+k*5,'#f2c030',1.5)).join(''))+[...Array(6)].map(()=>E(140+rnd()*120,170+rnd()*20,8,2,'#fff',op(.3))).join('');return s},
salua(){let s=R(0,0,400,250,'#140a0a')+C(80,50,22,'#e8d8b8',op(.8))+P('M0 200q100-40 200-10t200-20V250H0z','#2a1a10')+[...Array(5)].map((_,k)=>P(`M${30+k*90} 200q10-60 0-100q20 30 30 0q-10 50 0 100z`,'#1a1008')).join('');
 s+=glow(220,140,70,'#ff6a2a')+G('translate(220 214) scale(1.6)',P('M-16 -60q16-12 32 0l10 40-8 20h-36l-8-20z',K)+P('M-16 -64q-20 10-18 50q4-30 14-36zM16 -64q20 10 18 50q-4-30-14-36z',K)+E(0,-72,11,13,K)+C(-4,-74,1.8,'#ff6a2a')+C(4,-74,1.8,'#ff6a2a')+P('M-18 -50l-14 30 6 2 12-24zM18 -50l14 30-6 2-12-24z',K)+L(-8,0,-12,20,K,6)+L(8,0,12,20,K,6)+P('M-4 20l-6 6M12 20l6 6','none',`stroke="${K}" stroke-width="3"`));return s},
werewolf(){let s=R(0,0,400,250,'#0a0a1a')+C(200,90,60,'#f4ecd0')+C(200,90,90,'#f4ecd0',op(.12))+P('M0 200q100-30 200 0t200-10V250H0z','#0a0a10')+[...Array(5)].map((_,k)=>P(`M${20+k*90} 200l16-80 16 80z`,'#0a0a10')).join('');
 s+=G('translate(200 196) scale(1.5)',P('M-14 -52q14-10 28 0l8 34-6 18h-32l-6-18z',K)+P('M-12 -50l-20 26-2 10 6-6 18-22zM12 -50l20 26 2 10-6-6-18-22z',K)+P('M-10 -60q0-14 10-16q10 2 14 10l12 4-10 6h-18z',K)+P('M-6 -74l-2-12 6 8zM4 -76l4-12 2 12z',K)+L(-8,0,-12,18,K,6)+L(8,0,12,18,K,6)+C(4,-66,1.4,'#ff3a1a'));return s},
yeti(){let s=sky('#8ab0d0','#e8f0f8')+P('M0 160l80-90 50 50 70-90 80 100 50-40 70 60V250H0z','#e8eef4')+P('M80 70l-20 30h40zM200 30l-24 34h50zM330 80l-16 24h32z','#fff')+R(0,190,400,60,'#f4f8fc');
 s+=G('translate(220 210) scale(1.7)',P('M-18 -60q18-14 36 0l8 40-8 20h-36l-8-20z','#f0f2f6','stroke="#c8d0d8" stroke-width="1.5"')+E(0,-70,12,12,'#f0f2f6','stroke="#c8d0d8" stroke-width="1.5"')+E(0,-66,7,6,'#8a9aa8')+C(-3,-68,1.2,'#1a1a1a')+C(3,-68,1.2,'#1a1a1a')+L(-18,-52,-30,-18,'#e8ecf0',8)+L(18,-52,30,-18,'#e8ecf0',8)+L(-8,0,-10,18,'#e8ecf0',8)+L(8,0,10,18,'#e8ecf0',8))+[...Array(30)].map(()=>C(rnd()*400,rnd()*250,1.2,'#fff',op(.8))).join('')+[...Array(3)].map((_,k)=>E(100+k*30,230+k*4,6,3,'#c8d0d8')).join('');return s},
nessie(){let s=sky('#6a7a8a','#c8d0d0',140)+P('M0 140q60-40 120-10t140-20t140 10V160H0z','#3a4a3a')+R(0,140,400,110,'#2a4a5a')+[...Array(6)].map((_,k)=>L(20+k*60,170+k*10,80+k*60,170+k*10,'#8ab0c0',1,op(.4))).join('');
 s+=P('M330 120l10-30 10 30zM320 120h40v-20h-40z','#3a3a3a',op(.0))+P('M300 130l20-30 6 4v-14l6 10 10 30z','#2a2a2a');
 s+=snake('M140 190q0-60 30-90q10-10 20-4','#1a2a2a',12)+E(196,94,14,8,'#1a2a2a')+P('M200 190q20-24 40 0z','#1a2a2a')+P('M250 190q16-18 32 0z','#1a2a2a')+[140,220,266].map(x=>E(x+10,192,24,3,'#cfe0e8',op(.4))).join('');return s},
quetzal(){let s=sky('#2a6a5a','#e8d890',170)+P('M100 170l100-120 100 120z','#8a7a5a')+[...Array(8)].map((_,k)=>R(100+k*12.5,170-k*15,200-k*25,4,'#6a5a3a')).join('')+R(180,40,40,20,'#6a5a3a')+R(0,170,400,80,'#3a6a3a');
 s+=snake('M60 200q60-60 140-30t140-50','#1a8a5a',14)+snake('M60 200q60-60 140-30t140-50','#2ac88a',6)+E(340,116,20,12,'#1a8a5a')+P('M356 112l12 4-12 6z','#f2c030')+C(342,110,2,'#000');
 for(let k=0;k<10;k++){const x=70+k*28,y=196-k*6-Math.sin(k)*10;s+=P(`M${x} ${y}q-10-30 4-40q4 20-4 40z`,pick(['#e8302a','#f2c030','#2a8ae8','#2ac88a']))}return s}
});
QM.push(...[
['سيرين','حوريات البحر المغنيات، السيرينات','gr','تغني لتُغرق البحّارة','siren'],
['بروميثيوس','برومثيوس','gr','سرق النار من الآلهة وعوقب بالنسر','prometheus'],
['هرقل','هيراكليس','gr','بطل بجلد أسد وهراوة','heracles'],
['كعب أخيل','أخيل، أخيليس','gr','نقطة الضعف الوحيدة في البطل','achilles'],
['الصوف الذهبي','جيسون','gr','جلد كبش ذهبي تحرسه أفعى','fleece'],
['كيميرا','الكيميرا','gr','أسد وماعز وأفعى في جسد واحد','chimera'],
['فالكيري','الفالكيريات','norse','محاربات طائرات يحملن الأبطال','valkyrie'],
['فنرير','فنرير الذئب','norse','ذئب عملاق مقيّد بالسلاسل','fenrir'],
['يورمونغاندر','أفعى العالم، يرمونغاند','norse','أفعى تلتف حول الأرض','jormungandr'],
['أودين','اودين','norse','إله بعين واحدة وغرابين','odin'],
['رع','إله الشمس رع','eg','قرص الشمس على مركب','ra'],
['الجعران','خبري، جعران','eg','خنفساء مقدسة تدحرج الشمس','scarab'],
['باستت','الإلهة باستت','eg','إلهة على هيئة قطة','bastet'],
['مصباح علاء الدين','علاء الدين، الجني','arab','مصباح يخرج منه جني','lamp'],
['بساط الريح','البساط الطائر','arab','سجادة تطير فوق المدينة','carpet'],
['السعلوة','سعلوة','arab','كائن مخيف في حكايات الجدات','salua'],
['المستذئب','الرجل الذئب، مستذئب','world','يتحول ذئبًا عند اكتمال القمر','werewolf'],
['اليتي','رجل الثلج، يتي','world','كائن أبيض كبير في جبال الهيمالايا','yeti'],
['وحش بحيرة لوخ نيس','نيسي، لوخ نيس','world','كائن طويل العنق في بحيرة اسكتلندية','nessie'],
['كيتزالكواتل','الأفعى المريّشة','world','أفعى بريش ملوّن من حضارة الأزتك','quetzal']
].map(([a,alt,c,h,d])=>({a,alt,c,h,d})));

/* ============ الأسئلة ============ */
const QJ=[
 {a:'منجّد',alt:'تنجيد',c:'craft',s:1,h:'يعمل بالقماش والإسفنج ويصلح الكنب',d:'upholster'},
 {a:'صيدلي',alt:'صيدلاني، طبيب صيدلة',c:'care',s:1,h:'يصرف الدواء من خلف الكاونتر',d:'pharmacy'},
 {a:'بقّال',alt:'بقالة، بياع',c:'craft',s:1,h:'دكان الحارة القديم',d:'grocer'},
 {a:'خبّاز',alt:'فرّان',c:'craft',s:1,h:'يصحى قبل الفجر عند الفرن',d:'baker'},
 {a:'طبّاخ',alt:'شيف، طاهي',c:'craft',s:1,h:'قدور ونار وسكاكين',d:'chef'},
 {a:'غوّاص',alt:'',c:'out',s:1,h:'أسطوانات أكسجين وزعانف',d:'diver'},
 {a:'نجّار',alt:'',c:'craft',h:'منشار وخشب ونشارة',d:'carpenter'},
 {a:'حدّاد',alt:'',c:'craft',h:'سندان ونار وشرر',d:'smith'},
 {a:'خيّاط',alt:'',c:'craft',h:'مكينة وخيوط ومانيكان',d:'tailor'},
 {a:'حلّاق',alt:'مزيّن',c:'craft',h:'كرسي ومرآة ومقص',d:'barber'},
 {a:'طبيب أسنان',alt:'دكتور أسنان',c:'care',h:'كرسي مائل وإضاءة فوق الفم',d:'dentist'},
 {a:'معلّم',alt:'مدرّس، أستاذ',c:'art',h:'سبورة وطاولات',d:'teacher'},
 {a:'طيّار',alt:'كابتن',c:'out',h:'فوق الغيوم أمام العدادات',d:'pilot'},
 {a:'مزارع',alt:'فلّاح',c:'out',h:'حظيرة وجرار وحقل',d:'farmer'},
 {a:'صيّاد',alt:'صياد سمك',c:'out',h:'قارب وشبكة ورصيف',d:'fisher'},
 {a:'رسّام',alt:'فنان',c:'art',h:'حامل ولوحة وألوان',d:'painter'},
 {a:'ميكانيكي',alt:'',c:'craft',h:'سيارة على الرافعة',d:'mechanic'},
 {a:'رجل إطفاء',alt:'إطفائي، رجل الإطفاء',c:'out',h:'سيارة حمراء وخرطوم',d:'firefighter'},
 {a:'فلكي',alt:'عالم فلك',c:'art',h:'تلسكوب وليل ونجوم',d:'astronomer'},
 {a:'مصوّر',alt:'فوتوغرافي',c:'art',h:'كاميرا وإضاءة وخلفية بيضاء',d:'photographer'},
 {a:'ساعاتي',alt:'',c:'craft',h:'جدار مليء بالعقارب',d:'watchmaker'},
 {a:'كهربائي',alt:'فني كهرباء',c:'craft',h:'طبلون وأسلاك وسلم',d:'electrician'},
 {a:'سبّاك',alt:'سباكة',c:'craft',h:'مواسير تحت المغسلة',d:'plumber'},
 {a:'صائغ',alt:'جوهرجي، صايغ',c:'craft',h:'ذهب وخواتم في واجهة زجاج',d:'jeweler'},
 {a:'أمين مكتبة',alt:'مكتبي',c:'art',h:'رفوف كتب وسلم',d:'librarian'},
 {a:'طبيب',alt:'دكتور',c:'care',h:'سرير وسماعة وصورة أشعة',d:'doctor'},
 {a:'عازف',alt:'موسيقي',c:'art',h:'عود ودربوكة ومايك',d:'musician'},
 {a:'فخّاري',alt:'خزّاف',c:'craft',h:'دولاب طين وجرار',d:'potter'},
 {a:'كيميائي',alt:'عالم كيمياء',c:'care',h:'دوارق وأنابيب ملوّنة',d:'chemist'},
 {a:'رائد فضاء',alt:'',c:'out',h:'الأرض من النافذة الدائرية',d:'astronaut'},
{a:'ممرض',alt:'ممرضة، تمريض',c:'care',h:'محلول معلّق وكرسي متحرك',d:'nurse'},
{a:'شرطي',alt:'شرطة، رجل شرطة',c:'work',h:'سيارة بأضواء زرقاء وحمراء',d:'police'},
{a:'مهندس',alt:'مهندس مدني',c:'work',h:'رافعة وخوذة ومخطط',d:'engineer'},
{a:'مهندس معماري',alt:'معماري',c:'work',h:'طاولة رسم ومجسّمات مبانٍ',d:'architect'},
{a:'مبرمج',alt:'مطوّر',c:'work',h:'شاشات مليئة بالأكواد',d:'programmer'},
{a:'مخرج',alt:'مخرج أفلام',c:'art',h:'كرسي ولوح تصوير وكاميرا سينما',d:'director'},
{a:'مغني',alt:'مطرب، فنان',c:'art',h:'مسرح وميكروفون وأضواء',d:'singer'},
{a:'مصفف شعر',alt:'كوافير، مصففة',c:'craft',h:'مجففات شعر قبّة ومغسلة',d:'stylist'},
{a:'محامي',alt:'محامٍ',c:'work',h:'ميزان العدالة وكتب القانون',d:'lawyer'},
{a:'قاضي',alt:'قاضٍ',c:'work',h:'منصة ومطرقة في قاعة',d:'judge'},
{a:'عالم',alt:'باحث',c:'care',h:'مجهر ونموذج DNA',d:'scientist'},
{a:'قبطان',alt:'قبطان سفينة، ربّان',c:'out',h:'دفّة السفينة والرادار',d:'captain'},
{a:'سائق قطار',alt:'',c:'out',h:'قضبان أمام الزجاج الأمامي',d:'train'},
{a:'سائق تاكسي',alt:'تاكسي، سائق أجرة',c:'out',h:'سيارة صفراء وسط المدينة',d:'taxi'},
{a:'سائق حافلة',alt:'سائق باص',c:'out',h:'مقود كبير ولوحة خط السير',d:'bus'},
{a:'مدرب لياقة',alt:'مدرب رياضي، مدرب',c:'art',h:'أوزان وأجهزة جري',d:'fitness'},
{a:'لاعب كرة قدم',alt:'لاعب كرة، لاعب',c:'art',h:'ملعب ومرمى وكرة',d:'football'},
{a:'طبيب بيطري',alt:'بيطري',c:'care',h:'قفص حيوانات وعظمة',d:'vet'},
{a:'محاسب',alt:'',c:'work',h:'آلة حاسبة وجداول أرقام',d:'accountant'},
{a:'موظف بنك',alt:'صرّاف، موظف البنك',c:'work',h:'خزنة وأوراق نقدية خلف الزجاج',d:'banker'},
{a:'مندوب توصيل',alt:'مندوب، موصّل',c:'out',h:'فان وطرود عند الباب',d:'delivery'},
{a:'صحفي',alt:'',c:'art',h:'جرائد ومسجل صوت ودفتر',d:'journalist'},
{a:'مذيع',alt:'مذيع أخبار',c:'art',h:'مكتب أخبار وعلامة على الهواء',d:'anchor'},
{a:'مدير',alt:'',c:'work',h:'مكتب كبير وإطلالة ومخطط نمو',d:'manager'},
{a:'حارس أمن',alt:'حارس',c:'work',h:'شاشات مراقبة ومصباح يدوي',d:'guard'},
{a:'عامل نظافة',alt:'عامل النظافة، منظف',c:'work',h:'عربة مماسح ولافتة أرضية مبللة',d:'cleaner'},
{a:'عامل مصنع',alt:'عامل',c:'work',h:'سير ناقل وذراع آلية',d:'factory'},
{a:'فني صيانة',alt:'فني',c:'work',h:'مكيف مفتوح وأدوات قياس',d:'technician'},
{a:'أخصائي نفسي',alt:'طبيب نفسي، معالج نفسي',c:'care',h:'أريكة ومناديل ولوحة دماغ',d:'psych'},
{a:'مفتش سلامة',alt:'مشرف سلامة',c:'work',h:'لافتات تحذير وقائمة تحقق',d:'inspector'},
{a:'مرشد سياحي',alt:'مرشد',c:'art',h:'أعمدة أثرية وأهرامات وخريطة',d:'guide'}
];
const CJ=[['all','الكل'],['site','من الموقع'],['craft','حِرف ومحلات'],['care','صحة وعلوم'],['out','بحر وبرّ وجو'],['work','مكاتب وخدمات'],['art','فن وإعلام ورياضة']];
const NM=['ريال','دينار','درهم','دولار','جنيه','ليرة','روبية','بيزو','كرونة'];
let SAVED=new Set(),FAV=new Set();const inCat=(q,c)=>c=='fav'?FAV.has(q.a):c=='all'||(c=='saved'?SAVED.has(q.a):false)||c!='saved'&&(c=='noimg'?noImg(q):false)||c!='noimg'&&((c=='site'?q.s:c.startsWith('n:')?(c=='n:other'?!NM.includes(q.a.split(' ')[0]):q.a.split(' ')[0]==c.slice(2)):q.c==c));
att('bread',()=>{const IMG_b=KHAMMIN_DATA.IMG_b;QB.forEach((q,i)=>{if(IMG_b[i])q.img=IMG_b[i]})});
att('myth',()=>{const IMG_m=KHAMMIN_DATA.IMG_m;QM.forEach((q,i)=>{if(IMG_m[i])q.img=IMG_m[i]})});

/* ============ أسئلة بانتظار صور ============ */
const PH=(arr,list)=>arr.push(...list.map(([a,alt,c,h,cty])=>({a,alt,c,h,cty,ph:1})));
PH(QC,[
['ريال إيراني','ريال','s','','إيران'],['شيكل','شيكل جديد','s','','إسرائيل'],['كرونة تشيكية','كرونة','e','','التشيك'],['هريفنيا أوكرانية','هريفنيا','e','','أوكرانيا'],
['بيزو تشيلي','بيزو','m','','تشيلي'],['بيزو كولومبي','بيزو','m','','كولومبيا'],['سول بيروفي','سول','m','','بيرو'],['بيزو أوروغواياني','بيزو','m','','الأوروغواي'],
['كرونة آيسلندية','كرونة','e','','آيسلندا'],['فورنت مجري','فورنت','e','','المجر'],['ليو روماني','ليو','e','','رومانيا'],['ليف بلغاري','ليف','e','','بلغاريا']]);
QC.forEach(q=>{if(!q.h)q.h='المنطقة: '+CC.find(c=>c[0]==q.c)[1]});
PH(QM,[
['أوديسيوس','أوليسيس، يوليسيس','gr','بطل رحلة العودة الطويلة بعد حرب طروادة'],['هاديس','بلوتو','gr','إله العالم السفلي'],['أثينا','أثينا إلهة الحكمة','gr','إلهة الحكمة وطائرها البومة'],
['آريس','مارس','gr','إله الحرب'],['أبولو','','gr','إله الشمس والموسيقى'],['أفروديت','فينوس','gr','إلهة الجمال والحب'],
['لوكي','','norse','إله المكر والخداع'],['سيغورد','سيجورد، زيغفريد','norse','البطل الذي قتل التنين فافنير'],['بيولف','بيوولف','world','بطل ملحمة إنجليزية قتل الوحش غريندل'],
['الملك آرثر','آرثر','world','ملك فرسان الطاولة المستديرة'],['ميرلين','','world','ساحر بلاط الملك آرثر'],['روبن هود','','world','يسرق من الأغنياء ليعطي الفقراء'],
['مصاص الدماء','دراكولا، فامبير','world','يخاف الشمس ويشرب الدماء'],['العملاق','عملاق','world','كائن هائل الحجم في الحكايات'],['باسيليسق','باسيلسك، الباسيليسك','world','ملك الأفاعي يقتل بنظرته'],
['ليفياثان','لوياثان','world','وحش بحري عظيم'],['وحش البحر','وحش بحري','world','مخلوق ضخم يهاجم السفن'],['التنين الصيني','تنين صيني','world','تنين طويل بلا أجنحة يجلب المطر'],
['عنترة بن شداد','عنترة','arab','فارس وشاعر جاهلي'],['سيف بن ذي يزن','سيف بن ذي يزن الحميري','arab','بطل سيرة شعبية يمنية'],['الزير سالم','المهلهل، الزير','arab','بطل حرب البسوس'],
['السندباد','السندباد البحري','arab','رحّالة حكايات ألف ليلة وليلة'],['جحا','','arab','صاحب النوادر المضحكة'],['بلقيس','ملكة سبأ','arab','ملكة سبأ'],
['شهريار','الملك شهريار','arab','الملك في ألف ليلة وليلة'],['شهرزاد','','arab','راوية ألف ليلة وليلة'],['مارد','المارد','arab','جني عملاق شديد القوة'],['عفريت','العفريت','arab','من أقوى الجن في الحكايات']]);
PH(QB,[
['خبز لبناني','','arab','رغيف رقيق كبير من لبنان'],['خبز تركي','بيدة، خبز بيدا','asia','خبز تركي منفوخ بالسمسم'],['خبز إيطالي','','eu','رغيف إيطالي مقرمش'],
['خبز التنور العراقي','خبز عراقي، خبز تنور عراقي','arab','الرغيف العراقي من التنور الطيني'],['روتي','خبز روتي','asia','رغيف هندي رقيق من القمح الكامل'],['تشاباتي','خبز تشاباتي','asia','خبز مسطح هندي على الصاج'],
['خبز الشوفان','الشوفان، خبز الشوفان بالحبوب','eu','رغيف مغطى برقائق الشوفان'],['خبز الحبوب الكاملة','حبوب كاملة','eu','رغيف بني بالبذور'],['خبز القمح','خبز القمح الكامل، قمح','eu','رغيف بني من دقيق القمح الكامل'],
['خبز البطاطس','','eu','رغيف طري أصفر من البطاطس'],['خبز الحليب','خبز الحليب الطري','eu','رغيف أبيض طري جدًا'],['خبز بالزبدة','خبز الزبدة','eu','رغيف غني بالزبدة'],
['خبز الهوت دوغ','هوت دوغ','am','لفائف طويلة للنقانق'],['خبز الساندويتش','ساندويتش','am','رغيف مربع للشطائر'],['خبز رولز','رولز','am','لفائف صغيرة طرية'],
['خبز السمسم','سمسم','arab','رغيف مغطى بالسمسم'],['خبز الحبة السوداء','خبز حبة البركة','arab','رغيف بحبة البركة'],['خبز الزيتون','','eu','رغيف بقطع الزيتون']]);
function ph(q){const u=++uid;return `<svg direction="ltr" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="p${u}" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#16306e"/><stop offset="1" stop-color="#050b22"/></radialGradient></defs><rect width="400" height="250" fill="url(#p${u})"/><rect x="40" y="30" width="320" height="190" rx="14" fill="none" stroke="#2f8cff" stroke-width="2" stroke-dasharray="8 6" opacity=".7"/><text x="200" y="140" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="96" fill="#62d4ff" opacity=".85">؟</text><text x="200" y="190" text-anchor="middle" font-family="Cairo" font-weight="700" font-size="16" fill="#8ea6d6">الصورة تُضاف لاحقًا</text></svg>`}
const QT={"منجّد": "من الحرفي الذي يصنع ويصلح الكنب والمراتب بالقماش والإسفنج؟", "صيدلي": "من الذي يصرف الأدوية للمرضى؟", "بقّال": "من صاحب دكان الحارة الذي يبيع المواد الغذائية؟", "خبّاز": "من الذي يخبز الخبز في الفرن كل صباح؟", "طبّاخ": "من الذي يطهو الطعام في المطعم؟", "غوّاص": "من الذي ينزل إلى أعماق البحر بأسطوانة الأكسجين؟", "نجّار": "من الحرفي الذي يصنع الأثاث من الخشب؟", "حدّاد": "من الحرفي الذي يطرق الحديد المحمّى على السندان؟", "خيّاط": "من الذي يفصّل الملابس ويخيطها؟", "حلّاق": "من الذي يقص شعر الرجال ويحلق اللحى؟", "طبيب أسنان": "من الطبيب الذي يعالج الأسنان؟", "معلّم": "من الذي يشرح الدروس للطلاب في الفصل؟", "طيّار": "من الذي يقود الطائرة؟", "مزارع": "من الذي يزرع الأرض ويحصد المحاصيل؟", "صيّاد": "من الذي يصطاد السمك بالقارب والشبكة؟", "رسّام": "من الفنان الذي يرسم اللوحات بالألوان؟", "ميكانيكي": "من الذي يصلح أعطال السيارات؟", "رجل إطفاء": "من الذي يطفئ الحرائق وينقذ الناس؟", "فلكي": "من الذي يرصد النجوم والكواكب بالتلسكوب؟", "مصوّر": "من الذي يلتقط الصور بالكاميرا؟", "ساعاتي": "من الحرفي الذي يصلح الساعات؟", "كهربائي": "من الذي يمدّ الأسلاك ويصلح أعطال الكهرباء؟", "سبّاك": "من الذي يصلح أنابيب الماء والتسربات؟", "صائغ": "من الذي يصنع الحلي ويبيع الذهب؟", "أمين مكتبة": "من الذي ينظّم الكتب ويعيرها في المكتبة؟", "طبيب": "من الذي يفحص المرضى ويشخّص أمراضهم؟", "عازف": "من الذي يعزف على العود والآلات الموسيقية؟", "فخّاري": "من الحرفي الذي يشكّل الأواني من الطين؟", "كيميائي": "من العالم الذي يجري التجارب على المواد في المختبر؟", "رائد فضاء": "من الذي يسافر إلى الفضاء؟", "ممرض": "من الذي يرعى المرضى ويعطيهم الأدوية في المستشفى؟", "شرطي": "من الذي يحفظ الأمن ويطبّق النظام؟", "مهندس": "من الذي يخطط ويشرف على بناء المشاريع؟", "مهندس معماري": "من الذي يصمم المباني ويرسم مخططاتها؟", "مبرمج": "من الذي يكتب الأكواد ويصنع التطبيقات؟", "مخرج": "من الذي يدير تصوير الأفلام والمسلسلات؟", "مغني": "من الذي يؤدي الأغاني على المسرح؟", "مصفف شعر": "من الذي يصفف الشعر ويجففه في الصالون؟", "محامي": "من الذي يدافع عن موكليه أمام المحكمة؟", "قاضي": "من الذي يحكم بين الناس في المحكمة؟", "عالم": "من الذي يجري الأبحاث والتجارب العلمية؟", "قبطان": "من الذي يقود السفينة؟", "سائق قطار": "من الذي يقود القطار على السكة؟", "سائق تاكسي": "من الذي ينقل الركاب بسيارة الأجرة؟", "سائق حافلة": "من الذي يقود الباص وينقل الركاب؟", "مدرب لياقة": "من الذي يدرّب الناس في النادي الرياضي؟", "لاعب كرة قدم": "من الذي يلعب في الملعب ويسجّل الأهداف؟", "طبيب بيطري": "من الطبيب الذي يعالج الحيوانات؟", "محاسب": "من الذي يحسب الأموال ويراجع الحسابات؟", "موظف بنك": "من الذي يستقبل العملاء ويصرف الأموال في البنك؟", "مندوب توصيل": "من الذي يوصّل الطلبات والطرود إلى البيوت؟", "صحفي": "من الذي يكتب الأخبار وينقلها للناس؟", "مذيع": "من الذي يقرأ نشرة الأخبار على الشاشة؟", "مدير": "من الذي يدير الشركة والموظفين؟", "حارس أمن": "من الذي يحرس المكان ويراقب الكاميرات؟", "عامل نظافة": "من الذي ينظّف الشوارع والمباني؟", "عامل مصنع": "من الذي يعمل على خطوط الإنتاج في المصنع؟", "فني صيانة": "من الذي يصلح الأجهزة والمكيفات؟", "أخصائي نفسي": "من الذي يساعد الناس على حل مشكلاتهم النفسية؟", "مفتش سلامة": "من الذي يتأكد من تطبيق إجراءات السلامة في مواقع العمل؟", "مرشد سياحي": "من الذي يرافق السياح ويشرح لهم المعالم؟", "خبز عربي": "ما اسم الخبز الدائري الذي له جيب من الداخل؟", "صامولي": "ما اسم الخبز الأبيض الطري الطويل المشهور في مخابز الخليج؟", "تميس": "ما اسم الخبز البيضاوي الكبير المغطى بالسمسم ويُخبز في التنور؟", "خبز التنور": "ما اسم الخبز الذي يُلصق على جدار فرن طيني؟", "خبز الصاج": "ما اسم الخبز الرقيق الذي يُخبز على قبة حديدية محدّبة؟", "باغيت": "ما اسم الخبز الفرنسي الطويل المقرمش؟", "كرواسون": "ما اسم المعجنات الفرنسية التي على شكل هلال؟", "خبز التوست": "ما اسم الخبز المقطّع شرائح مربعة للتحميص؟", "سميت": "ما اسم الخبز التركي الدائري المغطى بالسمسم؟", "بريتزل": "ما اسم الخبز الألماني المعقود المملّح؟", "نان": "ما اسم الخبز الهندي الذي يُخبز في التندور؟", "تورتيا": "ما اسم الأقراص الرقيقة المكسيكية المصنوعة من الذرة أو القمح؟", "فوكاتشا": "ما اسم الخبز الإيطالي المسطح بزيت الزيتون والإكليل؟", "تشاباتا": "ما اسم الخبز الإيطالي المسطح المليء بفتحات الهواء؟", "بيغل": "ما اسم الخبز الحلقي الكثيف الذي يُسلق قبل خبزه؟", "خبز الجاودار": "ما اسم الخبز الداكن المصنوع من حبوب الشيلم؟", "بريوش": "ما اسم الخبز الفرنسي الغني بالزبدة والبيض؟", "خبز الذرة": "ما اسم الخبز الأمريكي الأصفر المصنوع من دقيق الذرة؟", "باو": "ما اسم الكعك الصيني الأبيض المطهو على البخار؟", "عيش بلدي": "ما اسم الخبز المصري الشعبي المصنوع بالردة؟", "إنجيرا": "ما اسم الخبز الإسفنجي الحامض الذي يؤكل في إثيوبيا؟", "بوري": "ما اسم الخبز الهندي المقلي المنفوخ؟", "خبز الملة": "ما اسم خبز البادية الذي يُدفن في الرمل والجمر؟", "خبز الموز": "ما اسم الكيك المخبوز في قالب بالموز المهروس؟", "خبز الثوم": "ما اسم شرائح الخبز المحمّصة بالزبدة والثوم؟", "خبز البرغر": "ما اسم الخبز الدائري المقسوم المغطى بالسمسم للشطائر؟", "براتا": "ما اسم الرغيف الهندي المورّق بطبقات من السمن؟", "خبز العجين المخمر": "ما اسم الخبز المصنوع بخميرة طبيعية حامضة؟", "بانيني": "ما اسم الشطيرة الإيطالية المشوية بخطوط؟", "خبز الشعير": "ما اسم الخبز الداكن المصنوع من دقيق الشعير؟", "مناقيش": "ما اسم المعجنات الشامية المغطاة بالزعتر وزيت الزيتون؟", "لحوح": "ما اسم الخبز اليمني الإسفنجي الرقيق؟", "معروك": "ما اسم الخبز الرمضاني الحلو المجدول؟", "رقاق": "ما اسم الخبز الرقيق المقرمش الذي يُخبز على صاج حار؟", "بقسماط": "ما اسم شرائح الخبز المجففة المحمّصة؟", "كماج": "ما اسم الأرغفة الشامية السميكة؟", "الخبز المجدول": "ما اسم الخبز المضفور على شكل جديلة؟", "بانيتوني": "ما اسم خبز الأعياد الإيطالي الطويل بالفواكه المجففة؟", "غريسيني": "ما اسم أعواد الخبز الإيطالية الرفيعة المقرمشة؟", "خبز الصودا": "ما اسم الخبز الإيرلندي المخمّر ببيكربونات الصودا؟", "مافن إنجليزي": "ما اسم الأقراص الإنجليزية التي تُقسم نصفين وتُحمّص؟", "بان أو شوكولا": "ما اسم المعجنات الفرنسية المورّقة المحشوة بالشوكولاتة؟", "سكونز": "ما اسم الكعكات الإنجليزية التي تُقدم مع المربى والقشطة؟", "خاتشابوري": "ما اسم الخبز الجورجي على شكل قارب المحشو بالجبن والبيض؟", "بروتشن": "ما اسم لفائف الخبز الألمانية الصغيرة المقرمشة؟", "لافاش": "ما اسم الخبز الأرمني الرقيق جدًا؟", "ميلون بان": "ما اسم الخبز الياباني الحلو ذي القشرة المقرمشة المربعات؟", "شوكوبان": "ما اسم خبز الحليب الياباني الطري جدًا؟", "باو دي كيجو": "ما اسم كرات خبز الجبن البرازيلية؟", "أريبا": "ما اسم أقراص الذرة المشهورة في فنزويلا وكولومبيا؟", "خبز لبناني": "ما اسم الرغيف الرقيق الكبير المشهور في لبنان؟", "خبز تركي": "ما اسم الخبز التركي المنفوخ المغطى بالسمسم؟", "خبز إيطالي": "ما اسم الرغيف الإيطالي المقرمش الشائع في إيطاليا؟", "خبز التنور العراقي": "ما اسم الرغيف العراقي الذي يُخبز في التنور الطيني؟", "روتي": "ما اسم الرغيف الهندي الرقيق المصنوع من القمح الكامل؟", "تشاباتي": "ما اسم الخبز الهندي المسطح الذي يُخبز على الصاج؟", "خبز الشوفان": "ما اسم الخبز المغطى برقائق الشوفان؟", "خبز الحبوب الكاملة": "ما اسم الخبز البني المليء بالبذور والحبوب؟", "خبز القمح": "ما اسم الخبز البني المصنوع من دقيق القمح الكامل؟", "خبز البطاطس": "ما اسم الخبز الطري المصنوع بالبطاطس المهروسة؟", "خبز الحليب": "ما اسم الخبز الأبيض الطري المعجون بالحليب؟", "خبز بالزبدة": "ما اسم الخبز الغني بالزبدة؟", "خبز الهوت دوغ": "ما اسم الخبز الطويل الذي توضع فيه النقانق؟", "خبز الساندويتش": "ما اسم الخبز المربع المستخدم في الشطائر؟", "خبز رولز": "ما اسم لفائف الخبز الصغيرة الطرية؟", "خبز السمسم": "ما اسم الخبز المغطى بحبوب السمسم؟", "خبز الحبة السوداء": "ما اسم الخبز المرشوش بحبة البركة؟", "خبز الزيتون": "ما اسم الخبز المحشو بقطع الزيتون؟", "ميدوسا": "من المرأة الأسطورية التي شعرها ثعابين ونظرتها تحوّل البشر إلى حجارة؟", "بيغاسوس": "ما اسم الحصان الأسطوري المجنّح؟", "مينوتور": "ما اسم الوحش الذي له رأس ثور وجسد إنسان ويعيش في متاهة؟", "سايكلوب": "ما اسم العملاق الأسطوري الذي له عين واحدة؟", "العنقاء": "ما اسم الطائر الذي يحترق ثم يولد من رماده؟", "هيدرا": "ما اسم الأفعى ذات الرؤوس المتعددة التي تنمو من جديد كلما قُطعت؟", "سيربيروس": "ما اسم الكلب ذي الرؤوس الثلاثة حارس العالم السفلي؟", "كراكن": "ما اسم الوحش البحري العملاق ذي المجسات الذي يُغرق السفن؟", "التنين": "ما اسم الزاحف الأسطوري المجنح الذي ينفث النار؟", "غريفين": "ما اسم المخلوق الذي له رأس نسر وجسد أسد؟", "قنطور": "ما اسم المخلوق الذي نصفه إنسان ونصفه حصان؟", "أبو الهول": "ما اسم التمثال الذي له جسد أسد ورأس إنسان قرب أهرامات الجيزة؟", "أنوبيس": "من إله الموتى عند المصريين القدماء برأس ابن آوى؟", "ثور": "من إله الرعد في الأساطير الإسكندنافية صاحب المطرقة؟", "بوسيدون": "من إله البحر عند الإغريق صاحب الرمح الثلاثي؟", "زيوس": "من كبير آلهة الإغريق صاحب الصاعقة؟", "حصان طروادة": "ما اسم الحصان الخشبي الذي اختبأ فيه الجنود لدخول المدينة؟", "صندوق باندورا": "ما اسم الصندوق الذي خرجت منه شرور العالم عند فتحه؟", "إيكاروس": "من الذي طار بجناحين من الشمع فاقترب من الشمس وسقط؟", "أطلس": "من العملاق الذي حُكم عليه بحمل السماء على كتفيه؟", "حورية البحر": "ما اسم المخلوق الذي نصفه امرأة ونصفه سمكة؟", "وحيد القرن": "ما اسم الحصان الأسطوري الذي له قرن واحد في جبهته؟", "الرخ": "ما اسم الطائر العملاق في حكايات السندباد؟", "عين حورس": "ما اسم الرمز المصري القديم للحماية الذي على شكل عين؟", "إكسكاليبر": "ما اسم سيف الملك آرثر الأسطوري؟", "يغدراسيل": "ما اسم الشجرة العظيمة التي تربط العوالم في الأساطير الإسكندنافية؟", "كيتسوني": "ما اسم الثعلب الياباني الأسطوري ذي الذيول التسعة؟", "هرمس": "من رسول الآلهة الإغريقية صاحب الصندل المجنّح؟", "نرسيس": "من الشاب الذي افتتن بصورته المنعكسة في الماء؟", "الغول": "ما اسم الوحش المخيف في الحكايات العربية الذي يسكن الصحراء؟", "سيرين": "ما اسم الكائنات التي تغني لتغري البحّارة وتُغرقهم؟", "بروميثيوس": "من الذي سرق النار من الآلهة وأعطاها للبشر؟", "هرقل": "من البطل الإغريقي المشهور بقوته الخارقة ومهامه الاثنتي عشرة؟", "كعب أخيل": "ما اسم نقطة الضعف الوحيدة في جسد البطل الإغريقي أخيل؟", "الصوف الذهبي": "ما اسم الجلد الذهبي الذي أبحر جيسون للبحث عنه؟", "كيميرا": "ما اسم الوحش الذي يجمع رأس أسد وماعز وذيل أفعى؟", "فالكيري": "ما اسم المحاربات اللواتي يحملن أرواح الأبطال إلى فالهالا؟", "فنرير": "ما اسم الذئب العملاق المقيّد بالسلاسل في الأساطير الإسكندنافية؟", "يورمونغاندر": "ما اسم الأفعى العملاقة التي تلتف حول الأرض؟", "أودين": "من كبير الآلهة الإسكندنافية ذو العين الواحدة والغرابين؟", "رع": "من إله الشمس عند المصريين القدماء؟", "الجعران": "ما اسم الخنفساء المقدسة عند المصريين القدماء؟", "باستت": "من الإلهة المصرية التي تُصوَّر على هيئة قطة؟", "مصباح علاء الدين": "ما اسم المصباح الذي يخرج منه الجني عند فركه؟", "بساط الريح": "ما اسم السجادة الطائرة في حكايات ألف ليلة وليلة؟", "السعلوة": "ما اسم الكائن المخيف في حكايات الجدّات العربية؟", "المستذئب": "ما اسم الإنسان الذي يتحول إلى ذئب عند اكتمال القمر؟", "اليتي": "ما اسم الكائن الأبيض الضخم الذي يُقال إنه يعيش في جبال الهيمالايا؟", "وحش بحيرة لوخ نيس": "ما اسم الكائن الطويل العنق الذي يُقال إنه يعيش في بحيرة اسكتلندية؟", "كيتزالكواتل": "ما اسم الأفعى المريّشة في أساطير الأزتك؟", "أوديسيوس": "من البطل الإغريقي الذي استغرقت رحلة عودته عشر سنوات بعد حرب طروادة؟", "هاديس": "من إله العالم السفلي عند الإغريق؟", "أثينا": "من إلهة الحكمة عند الإغريق وطائرها البومة؟", "آريس": "من إله الحرب عند الإغريق؟", "أبولو": "من إله الشمس والموسيقى عند الإغريق؟", "أفروديت": "من إلهة الجمال والحب عند الإغريق؟", "لوكي": "من إله المكر والخداع في الأساطير الإسكندنافية؟", "سيغورد": "من البطل الإسكندنافي الذي قتل التنين فافنير؟", "بيولف": "من بطل الملحمة الإنجليزية القديمة الذي قتل الوحش غريندل؟", "الملك آرثر": "من الملك الأسطوري قائد فرسان الطاولة المستديرة؟", "ميرلين": "من الساحر الأسطوري في بلاط الملك آرثر؟", "روبن هود": "من الذي كان يسرق من الأغنياء ليعطي الفقراء في غابة شيروود؟", "مصاص الدماء": "ما اسم المخلوق الذي يخاف الشمس ويشرب الدماء؟", "العملاق": "ما اسم الكائن الهائل الحجم في الحكايات الشعبية؟", "باسيليسق": "ما اسم ملك الأفاعي الذي يقتل بنظرته؟", "ليفياثان": "ما اسم الوحش البحري العظيم المذكور في الأساطير القديمة؟", "وحش البحر": "ما اسم المخلوق الضخم الذي يهاجم السفن في حكايات البحّارة؟", "التنين الصيني": "ما اسم التنين الطويل بلا أجنحة الذي يجلب المطر والحظ في الصين؟", "عنترة بن شداد": "من الفارس والشاعر الجاهلي صاحب المعلقة وحبيب عبلة؟", "سيف بن ذي يزن": "من بطل السيرة الشعبية اليمنية الذي حارب الأحباش؟", "الزير سالم": "من البطل الذي ثأر لأخيه كليب في حرب البسوس؟", "السندباد": "من البحّار صاحب الرحلات السبع في ألف ليلة وليلة؟", "جحا": "من صاحب النوادر والحكايات المضحكة في التراث العربي؟", "بلقيس": "من ملكة سبأ في اليمن القديم؟", "شهريار": "من الملك الذي كانت تحكي له شهرزاد الحكايات؟", "شهرزاد": "من راوية حكايات ألف ليلة وليلة؟", "مارد": "ما اسم الجني العملاق شديد القوة في الحكايات؟", "عفريت": "ما اسم الجني الماكر القوي في الحكايات العربية؟"};
[QJ,QB,QM].forEach(A=>A.forEach(q=>q.qt=QT[q.a]||""));
att('jobs',()=>{const IMG2_j=KHAMMIN_DATA.IMG2_j;QJ.forEach((q,i)=>{if(IMG2_j[i])q.img=IMG2_j[i]})});
att('cur',()=>{const IMG2_c=KHAMMIN_DATA.IMG2_c;QC.forEach((q,i)=>{if(IMG2_c[i])q.img=IMG2_c[i]})});
att('bread',()=>{const IMG2_b=KHAMMIN_DATA.IMG2_b;QB.forEach((q,i)=>{if(IMG2_b[i])q.img=IMG2_b[i]})});
att('myth',()=>{const IMG2_m=KHAMMIN_DATA.IMG2_m;QM.forEach((q,i)=>{if(IMG2_m[i])q.img=IMG2_m[i]})});
att('jobs',()=>{const IMG3_j=KHAMMIN_DATA.IMG3_j;QJ.forEach((q,i)=>{if(IMG3_j[i])q.img=IMG3_j[i]})});
att('cur',()=>{const IMG3_c=KHAMMIN_DATA.IMG3_c;QC.forEach((q,i)=>{if(IMG3_c[i])q.img=IMG3_c[i]})});
att('bread',()=>{const IMG3_b=KHAMMIN_DATA.IMG3_b;QB.forEach((q,i)=>{if(IMG3_b[i])q.img=IMG3_b[i]})});
att('myth',()=>{const IMG3_m=KHAMMIN_DATA.IMG3_m;QM.forEach((q,i)=>{if(IMG3_m[i])q.img=IMG3_m[i]})});
QM[70].d='zir';QM[41].d='scarab2';QM[70].ph=0;
att('myth',()=>{const IMG4_m=KHAMMIN_DATA.IMG4_m;QM.forEach((q,i)=>{if(IMG4_m[i])q.img=IMG4_m[i]})});att('myth',()=>{delete QM[41].img});
att('jobs',()=>[57,8,28,42,10,53,44,48,0,6,21,25,34,56].forEach(i=>delete QJ[i].img));
const FLG=KHAMMIN_DATA.FLG;QC.forEach((q,i)=>q.flag=FLG[i]);
/* ============ الفواكه ============ */
const QF=[
['تفاح','تفاحة','com','Apple'],
['موز','موزة','trop','Banana'],
['برتقال','برتقالة','cit','Orange (fruit)'],
['عنب','','com','Grape'],
['فراولة','فراوله، فريز','ber','Strawberry'],
['بطيخ','بطيخة، حبحب، جح','com','Watermelon'],
['شمام','شمامة، كانتالوب','com','Cantaloupe'],
['مانجو','مانجا، منجا، منقا','trop','Mango'],
['أناناس','اناناس','trop','Pineapple'],
['كيوي','','com','Kiwifruit'],
['رمان','رمانة','com','Pomegranate'],
['تمر','بلح، رطب','com','Date palm'],
['تين','تينة','com','Common fig'],
['خوخ','دراق، دراقن','stone','Peach'],
['مشمش','','stone','Apricot'],
['كرز','','stone','Cherry'],
['كمثرى','إجاص، اجاص، عرموط','com','Pear'],
['ليمون','ليمون أصفر','cit','Lemon'],
['ليمون أخضر','لومي، ليم، ليمون بنزهير','cit','Key lime'],
['جريب فروت','ليمون هندي، جريبفروت','cit','Grapefruit'],
['يوسفي','يوسف أفندي، مندرين، كلمنتينا، مندلينا','cit','Mandarin orange'],
['جوافة','جوافه','trop','Guava'],
['بابايا','عنبروت','trop','Papaya'],
['أفوكادو','افوكادو','trop','Avocado'],
['جوز الهند','نارجيل','trop','Coconut'],
['توت أزرق','بلوبيري','ber','Blueberry'],
['توت العليق','توت أحمر، راسبيري، فرامبواز','ber','Raspberry'],
['توت أسود','بلاك بيري، عليق أسود','ber','Blackberry'],
['توت','توت شامي، فرصاد','ber','Mulberry'],
['فاكهة التنين','دراغون فروت، بيتايا','trop','Pitaya'],
['ليتشي','ليشي','trop','Lychee'],
['رامبوتان','','trop','Rambutan'],
['دوريان','','trop','Durian'],
['مانجوستين','مانغوستين، مانغستين','trop','Purple mangosteen'],
['جاك فروت','الكاكايا، فاكهة الخبز الهندية','trop','Jackfruit'],
['كاكا','كاكي، خرما، برسيمون','com','Persimmon'],
['برقوق','خوخ أحمر، بخارى','stone','Plum'],
['سفرجل','','com','Quince'],
['عناب','نبق، سدر، عنّاب','stone','Jujube'],
['زيتون','','stone','Olive'],
['فاكهة النجمة','كرمبولا، كارامبولا','trop','Carambola'],
['باشن فروت','فاكهة العاطفة، الشغف','trop','Passiflora edulis'],
['قشطة','قشطه، سكر التفاح، أتيس','trop','Annona squamosa'],
['تين شوكي','صبار، صبر، برشومي','com','Opuntia ficus-indica'],
['توت بري','كرانبيري','ber','Cranberry'],
['كشمش أحمر','زبيب الثعلب، ريد كرنت','ber','Redcurrant'],
['أكي دنيا','بشملة، إسكدنيا، لوكات','stone','Loquat'],
['فيجوا','فيجوا','trop','Feijoa'],
['كيوانو','الخيار الأفريقي، البطيخ ذو القرون','trop','Kiwano'],
['تمر هندي','حمر، صبار هندي','trop','Tamarind']
].map(([a,alt,c,k])=>({a,alt,c,k,qt:'ما اسم هذه الفاكهة؟'}));
const CF=[['all','الكل'],['noimg','بانتظار صورة'],['com','شائعة'],['cit','حمضيات'],['trop','استوائية'],['ber','توتيات'],['stone','ذات نواة']];
QF.forEach(q=>q.ph=1);
att('fruit',()=>{const IMG_f=KHAMMIN_DATA.IMG_f;QF.forEach((q,i)=>{if(IMG_f[i])q.img=IMG_f[i]})});
/* ============ الممثلون العرب ============ */
// أضف الممثلين الجدد في آخر القائمة دائمًا: الصور في data/actors.js مربوطة بالترتيب
const QA=[
['عادل إمام','عادل امام، الزعيم','eg','m','«مدرسة المشاغبين»|«مراتي مدير عام»|لقبه «الزعيم»'],
['أحمد زكي','احمد زكي','eg','m','«البريء» و«زوجة رجل مهم»|«شفيقة ومتولي» أمام سعاد حسني|آخر أفلامه «حليم»'],
['عمر الشريف','عمر شريف','eg','m','«دكتور زيفاجو»|ترشّح للأوسكار عن «لورنس العرب»|اسمه الأصلي ميشيل شلهوب'],
['فاتن حمامة','فاتن','eg','f','تسعة من أفلامها ضمن أفضل 100 فيلم مصري|تزوّجت عمر الشريف|لقبها «سيدة الشاشة العربية»'],
['سعاد حسني','سعاد حسنى، السندريلا','eg','f','أول بطولة لها «حسن ونعيمة»|«خلي بالك من زوزو»|لقبها «السندريلا»'],
['محمد هنيدي','هنيدي','eg','m','«إسماعيلية رايح جاي»|«همام في أمستردام»|«صعيدي في الجامعة الأمريكية»'],
['أحمد حلمي','احمد حلمي، حلمي','eg','m','بدأ مقدّمًا لبرنامج «لعب عيال»|«عبود على الحدود»|«كده رضا»'],
['كريم عبد العزيز','كريم عبدالعزيز','eg','m','ابن المخرج محمد عبد العزيز|ظهر طفلًا في «المشبوه» مع عادل إمام|«أبو علي» مع منى زكي'],
['أحمد السقا','احمد السقا، السقا','eg','m','يؤدي المشاهد الخطرة بنفسه بدون دوبلير|«مافيا» و«تيتو»|«الجزيرة» و«إبراهيم الأبيض»'],
['محمد رمضان','','eg','m','ممثل ومغنٍ|«عبده موتة» و«الألماني»|لقّب نفسه «نمبر ون»'],
['يسرا','يسرى','eg','f','«حدوتة مصرية» مع يوسف شاهين|ثنائي شهير مع عادل إمام|سفيرة نوايا حسنة للأمم المتحدة'],
['منى زكي','منى زكى','eg','f','بدأت بمسرحية «بالعربي الفصيح» مع محمد صبحي|«خالتي فرنسا»|«أبو علي» مع كريم عبد العزيز'],
['محمود عبد العزيز','محمود عبدالعزيز','eg','m','«الكيف»|عبد الملك زرزور في «إبراهيم الأبيض»|«رأفت الهجان»'],
['يحيى الفخراني','يحيى الفخرانى، الفخراني','eg','m','طبيب قبل أن يصبح ممثلًا|«الخواجة عبد القادر»|«ليالي الحلمية»'],
['ليلى علوي','ليلى علوى','eg','f','والدتها يونانية|بدأت طفلة في برامج الإذاعة والتلفزيون|مسرحية «8 ستات»'],
['إلهام شاهين','الهام شاهين','eg','f','«أمهات في المنفى»|انطلقت بفيلم «العار» 1982|«الهلفوت»'],
['أحمد عز','احمد عز','eg','m','«ملك روحي» أمام يسرا|«ولاد رزق»|«كيرة والجن» الأعلى إيرادًا في السينما المصرية'],
['عمرو واكد','عمرو واكد','eg','m','درس الاقتصاد في الجامعة الأمريكية|«لوسي» مع لوك بيسون|«سيريانا» مع جورج كلوني'],
['خالد النبوي','خالد النبوى','eg','m','«المواطن مصري»|«مملكة السماء» لريدلي سكوت|«المهاجر» ليوسف شاهين'],
['دنيا سمير غانم','دنيا سمير، دنيا','eg','f','أغنية «قصة شتا»|«نيللي وشريهان»|ابنة سمير غانم ودلال عبد العزيز'],
['نيللي كريم','نيلي كريم','eg','f','كانت راقصة باليه في دار الأوبرا|«تحت السيطرة»|«سجن النسا»'],
['رشدي أباظة','رشدي اباظة','eg','m','«في بيتنا رجل»|«الزوجة 13» مع شادية|لقبه «دنجوان السينما»'],
['إسماعيل ياسين','اسماعيل ياسين','eg','m','من مدينة السويس|شُبّه بتشارلي شابلن|سلسلة أفلام تحمل اسمه في الجيش والبوليس'],
['هند رستم','','eg','f','«ابن حميدو»|«باب الحديد» ليوسف شاهين|لقبها «مارلين مونرو الشرق»'],
['أحمد مكي','احمد مكي','eg','m','«طير إنت»|شخصية «هيثم دبور»|«الكبير أوي»'],
['ناصر القصبي','القصبي','sa','m','«سيلفي»|ثنائي مع عبد الله السدحان|«طاش ما طاش»'],
['حياة الفهد','','kw','f','كتبت ديوان شعر «عتاب»|«أم هارون»|«خالتي قماشة»'],
['سعاد عبدالله','سعاد عبد الله','kw','f','وُلدت في البصرة|غنّت أوبريتات مع عبد الحسين عبد الرضا|«رقية وسبيكة» مع حياة الفهد'],
['عبدالحسين عبدالرضا','عبد الحسين عبد الرضا','kw','m','مسرحية «سيف العرب»|«باي باي لندن»|«درب الزلق»'],
['أسيل عمران','اسيل عمران','sa','f','مغنية وممثلة سعودية|بدأت في برنامج «نجم الخليج»|أختها الإعلامية لجين عمران'],
['جمال سليمان','','sy','m','«حليم» مع أحمد زكي|«صلاح الدين الأيوبي» 2001|«التغريبة الفلسطينية»'],
['تيم حسن','تيم','sy','m','دور «الجرو» في «الزير سالم»|«نزار قباني»|«الملك فاروق»'],
['باسل خياط','','sy','m','«ربيع قرطبة»|«أسرار المدينة»|دور «قذاف» في «نيران صديقة»'],
['قصي خولي','قصي الخولي','sy','m','درس الحقوق قبل التمثيل|محقق في «إنت مين؟»|الخديوي إسماعيل في «سرايا عابدين»'],
['نادين لبكي','','lb','f','ممثلة ومخرجة لبنانية|«سكر بنات» (كراميل)|«كفرناحوم» المرشح للأوسكار'],
['ظافر العابدين','ظافر عابدين','mg','m','كان لاعب كرة قدم|شخصية «دالي» في «مكتوب»|«تحت السيطرة»'],
['سعيد التغماوي','سعيد تغماوي','mg','m','«المرأة الخارقة»|«ثلاثة ملوك»|«الكراهية»'],
['رشدي زم','','mg','m','فرنسي من أصل مغربي|«أيام المجد»|أفضل ممثل في مهرجان كان 2006'],
['شكري سرحان','شكرى سرحان','eg','m','«ليلة القبض على فاطمة» مع فاتن حمامة|«اللص والكلاب» و«شباب امرأة»|لقبه «فتى الشاشة»'],
['إياد نصار','اياد نصار','jo','m','ممثل أردني|الخليفة المأمون في «أبناء الرشيد»|«الاجتياح» الفائز بجائزة إيمي'],
['صبا مبارك','','jo','f','ممثلة ومنتجة أردنية|«بنتين من مصر»|«حكايات بنات»'],
['ميرفت أمين','ميرفت امين','eg','f','والدتها اسكتلندية|تزوّجت حسين فهمي|«أبي فوق الشجرة» مع عبد الحليم'],
['نادية الجندي','','eg','f','بدأت بفيلم «جميلة» 1958|«مهمة في تل أبيب»|لقبها «نجمة الجماهير»'],
['نبيلة عبيد','','eg','f','«المماليك» مع عمر الشريف|«رابعة العدوية»|لقبها «نجمة مصر الأولى»'],
['أنور وجدي','انور وجدي','eg','m','قدّم الطفلة المعجزة فيروز|«غزل البنات»|ثنائي مع زوجته ليلى مراد'],
['زبيدة ثروت','','eg','f','«في بيتنا رجل»|«يوم من عمري» مع عبد الحليم|«صاحبة أجمل عيون في السينما»'],
['غانم الصالح','','kw','m','اشتهر بأدوار الشر|«الغرباء» و«الدردور»|ثنائي مع حياة الفهد'],
['غسان مسعود','','sy','m','«قراصنة الكاريبي»|أبو بكر في مسلسل «عمر»|صلاح الدين في «مملكة السماء»'],
['عابد فهد','','sy','m','فاز بجائزة موريكس دور 2009|«لو»|«ولادة من الخاصرة»'],
['أمل عرفة','امل عرفة','sy','f','ابنة الملحن سهيل عرفة|«نهاية رجل شجاع»|شخصية «دنيا أسعد سعيد»'],
['عبدالله السدحان','عبد الله السدحان، السدحان','sa','m','من رواد الدراما السعودية|مسلسل «بدون فلتر»|«طاش ما طاش» مع ناصر القصبي'],
['فايز المالكي','المالكي','sa','m','ممثل ومقدم برامج سعودي|سفير للنوايا الحسنة لكثرة مساعداته|اشتهر بشخصية «مناحي»'],
['إبراهيم الحجاج','الحجاج','sa','m','ستاند أب كوميدي من الدمام|شريك مؤسس في «بيت الكوميديا»|بطل فيلم المصارعة «سطار»'],
['حسن عسيري','عسيري','sa','m','ممثل ومنتج سعودي من مواليد 1967|مسلسل «بيني وبينك»'],
['محمد العيسى','العيسى','sa','m','بدأ بالأدوار الصغيرة عام 1980|ممثل سعودي اشتهر بالأدوار الكوميدية'],
['عبدالإله السناني','عبد الاله السناني، السناني','sa','m','أكاديمي وممثل مسرحي سعودي|أشرف على مسرح التلفزيون السعودي|عضو مجلس إدارة هيئة المسرح والفنون الأدائية'],
['حبيب الحبيب','حبيب','sa','m','ممثل سعودي من مواليد 1976|اسمه الأول واسم عائلته من الكلمة نفسها'],
['راشد الشمراني','الشمراني','sa','m','ممثل سعودي من مواليد 1960|من وجوه «طاش ما طاش»'],
['أسعد الزهراني','الزهراني','sa','m','ممثل سعودي من مواليد 1975|من وجوه الكوميديا السعودية'],
['إلهام علي','الهام علي','sa','f','ممثلة سعودية من مواليد 1985|شاركت في مسلسل «العاصوف»'],
['أمير كرارة','كرارة','eg','m','فيلم «حرب كرموز»|مسلسل «كلبش» بأجزائه|اشتهر بلقب «باشا مصر»'],
['مصطفى شعبان','شعبان','eg','m','بدأ بمسرحية «بالعربي الفصيح» 1992|من نجوم الدراما الرمضانية|مسلسل «الزوجة الرابعة»'],
['محمود حميدة','حميدة','eg','m','يعشق أشعار فؤاد حداد|مسلسل «أبيض وأسود» مع صلاح ذو الفقار|فيلم «الإمبراطور» مع أحمد زكي'],
['آسر ياسين','اسر ياسين','eg','m','ممثل مصري من مواليد 1981|فيلم «رسائل البحر»|فيلم «تراب الماس»'],
['غادة عادل','غاده عادل','eg','f','ظهرت في كليب «راجعين» لعمرو دياب|مسلسل «زيزينيا»|دور «عبلة» في «صعيدي في الجامعة الأمريكية»'],
['منة شلبي','منه شلبي','eg','f','ممثلة مصرية من مواليد 1982|فيلم «هي فوضى»|انطلقت بفيلم «الساحر» 2001'],
['مي عز الدين','مي عزالدين','eg','f','ممثلة مصرية من مواليد 1980|فيلم «عمر وسلمى» مع تامر حسني'],
['ريهام عبدالغفور','ريهام عبد الغفور','eg','f','ممثلة مصرية من مواليد 1978|ابنة ممثل قدير كان نقيبًا للممثلين'],
['سامر المصري','المصري','sy','m','درس الأدب الإنجليزي في جامعة دمشق|تخرج من المعهد العالي للفنون المسرحية 1996|«أبو شهاب» في «باب الحارة»'],
['سلوم حداد','حداد','sy','m','اشتهر بالأدوار التاريخية بالفصحى|لقبه «فارس الدراما العربية»|مسلسل «الزير سالم»'],
['أيمن زيدان','ايمن زيدان','sy','m','ممثل ومخرج ومقدم برامج سوري|مسلسل «نهاية رجل شجاع»|مسلسل «يوميات مدير عام»'],
['معتصم النهار','النهار','sy','m','ممثل سوري من مواليد 1984|مسلسل «خمسة ونص»'],
['قيس الشيخ نجيب','قيس شيخ نجيب، قيس','sy','m','ممثل سوري من مواليد دمشق 1977|اسمه الأول اسم عاشق ليلى'],
['سلاف فواخرجي','سلاف','sy','f','ممثلة سورية من مواليد 1977|مسلسل «أسمهان»|جسدت «كليوباترا»'],
['صباح الجزائري','صباح','sy','f','ممثلة سورية من مواليد 1957|اسم عائلتها نسبة إلى بلد عربي|من وجوه «مرايا» مع ياسر العظمة'],
['سعد الفرج','الفرج','kw','m','من مواليد 1938|رأس قسم الدراما في تلفزيون الكويت|من أبطال «درب الزلق»'],
['طارق العلي','العلي','kw','m','ممثل كوميدي كويتي من مواليد 1966|من نجوم المسرح الكوميدي في الخليج'],
['حسن البلام','البلام','kw','m','يشتهر بالتقليد وكوميديا الموقف|أسس فرقة مسرحية كوميدية تحمل اسمه'],
['جمال الردهان','الردهان','kw','m','ممثل كويتي من مواليد 1961|يدرّس مادة الإلقاء في معهد الفنون المسرحية'],
['إلهام الفضالة','الهام الفضالة، الفضالة','kw','f','ممثلة كويتية من مواليد 1974|من وجوه الدراما الخليجية'],
['هدى حسين','هدي حسين','kw','f','غنّت في أوبريتات وطنية خليجية|ألبومات أطفال مع عبدالكريم عبدالقادر|من مؤسسي مسرح الطفل في الوطن العربي'],
['شجون الهاجري','شجون','kw','f','ممثلة ومذيعة كويتية|من مواليد 1988'],
['فاطمة الصفي','الصفي','kw','f','ممثلة كويتية من مواليد 1981|تعمل في الإخراج أيضًا'],
['مرام البلوشي','مرام','kw','f','وقّعت مع روتانا ثم اتجهت للتمثيل|بدأت مغنية بألبوم «ما أخونك» 1997'],
['نور الغندور','نور','kw','f','ممثلة من مواليد 1993|مصرية الأصل وتعمل في الكويت'],
['عادل كرم','كرم','lb','m','ممثل ومقدم برامج لبناني|برنامج «هيدا حكي»|اللوحات الكوميدية «لا يمل»'],
['رفيق علي أحمد','رفيق علي احمد','lb','m','ممثل ومؤلف ومخرج من جنوب لبنان|من مواليد 1951|عُرف بمسرح الممثل الواحد'],
['عمار شلق','شلق','lb','m','مسلسل «ابنة المعلم»|مسلسل «آخر الفرسان»|بطل «أوراق الزمن المر»'],
['سيرين عبدالنور','سيرين عبد النور، سيرين','lb','f','عارضة أزياء قبل التمثيل|مسلسل «روبي»|ألبوم «ليلة من الليالي» 2004'],
['نادين نسيب نجيم','نادين نجيم، نادين','lb','f','والدتها تونسية|مسلسل «الهيبة»|ملكة جمال لبنان 2004'],
['ماغي بو غصن','ماغي ابو غصن، ماغي','lb','f','حائزة على جائزة الموريكس دور|مسلسل «مثل الكذب»|انطلقت بمسلسل «عصر الحريم»'],
['كارمن لبس','كارمن','lb','f','ممثلة لبنانية من مواليد 1963|مسلسل «عشرين عشرين»|«ابنة المعلم» مع عمار شلق'],
['تقلا شمعون','تقلا','lb','f','ممثلة لبنانية من مواليد 1966|لُقبت بـ«أمينة رزق لبنان»'],
['دانييلا رحمة','دانيلا رحمة، دانييلا','lb','f','بدأت مقدمة برامج|مسلسل «تانغو»|ملكة جمال لبنان للمغتربين 2010'],
['منذر رياحنة','رياحنة','jo','m','من مواليد إربد|درس الإخراج في جامعة اليرموك|دور «أبو مسلم الخراساني»'],
['ياسر المصري','ياسر','jo','m','ممثل أردني رحل عام 2018|من نجوم الدراما البدوية|مسلسل «نمر بن عدوان»'],
['جميل عواد','عواد','jo','m','ممثل وكاتب ومخرج رحل عام 2021|من جيل الرواد في الفن الأردني|اشتهر بأدوار الحزم والشدة'],
['نادرة عمران','نادره عمران','jo','f','ممثلة أردنية من مواليد 1965|من وجوه الدراما الأردنية'],
['ناريمان عبدالكريم','ناريمان عبد الكريم، ناريمان','jo','f','ممثلة أردنية من مواليد 1970|من وجوه الدراما الأردنية'],
['رشيد الوالي','الوالي','mg','m','تخرج من المعهد العالي للفن المسرحي|ممثل ومخرج ومقدم برامج|من أشهر ممثلي المغرب'],
['عزيز داداس','داداس','mg','m','ممثل مغربي من مواليد 1968|يجمع بين الكوميديا والدراما'],
['رفيق بوبكر','بوبكر','mg','m','فيلم «الطريق إلى كابول»|سلسلة «عائلة محترمة جدًا»|بدأ بفيلم «غراميات الحاج المختار الصولدي»'],
['سناء عكرود','عكرود','mg','f','فيلم «احكي يا شهرزاد»|تحولت إلى الإخراج|مسلسل «رمانة وبرطال»'],
['دنيا بوطازوت','دنيا بوتازوت','mg','f','ممثلة مغربية من مواليد 1981|خريجة المعهد العالي للفن المسرحي بالرباط'],
['سامية أقريو','سامية اقريو','mg','f','ممثلة ومخرجة ومقدمة تلفزيونية|«بنات لالة منانة»|بطلة «لالة فاطمة»'],
['لطفي العبدلي','العبدلي','mg','m','ممثل هزلي تونسي|فيلم «آخر فيلم»|أفضل ممثل في أيام قرطاج 2006'],
['أحمد الأندلسي','الاندلسي','mg','m','ممثل تونسي من مواليد 1983|اسم عائلته نسبة إلى بلاد عربية قديمة في أوروبا'],
['فتحي الهداوي','الهداوي','mg','m','ممثل تونسي رحل عام 2024|دور «أبو سفيان» في مسلسل «عمر»'],
['هند صبري','هند صبرى','mg','f','تونسية اشتهرت في مصر|فيلم «الجزيرة»|مسلسل «عايزة أتجوز»'],
['درة زروق','درة','mg','f','تونسية مقيمة في مصر|بدأت من المسرح|تُعرف باسمها الأول فقط'],
['عائشة بن أحمد','عايشة بن احمد','mg','f','تونسية مقيمة في القاهرة|من مواليد 1989|فيلم «بعد ظهر الخميس»'],
['ريم الرياحي','الرياحي','mg','f','ممثلة تونسية|من وجوه الدراما التونسية في رمضان'],
['صالح أوقروت','صويلح','mg','m','كوميدي جزائري|ولد في فرنسا عام 1961|لقبه «صويلح»'],
['عثمان بن داود','بن داود','mg','m','تخرج من معهد برج الكيفان|بدأ بمسرحية الأطفال «حنو» 1992'],
['حسان بن زراري','بن زراري','mg','m','ممثل جزائري من قسنطينة|نال وسام الشرف الجزائري عن مشواره'],
['بيونة','باية بوزار','mg','f','مغنية وكوميدية جزائرية جريئة|رحلت عام 2025|اسمها الحقيقي باية بوزار'],
['بهية راشدي','بهيه راشدي','mg','f','من مواليد الجزائر العاصمة 1948|بدأت في المجموعة الصوتية عام 1969'],
['مريم بن شعبان','بن شعبان','mg','f','مسلسل «مكتوب»|أفضل ممثلة في استفتاء مجلة سيدتي|«فلاش باك» مع لطفي العبدلي'],
['ماجد ياسين','ماجد','iq','m','ممثل كوميدي عراقي|من مواليد 1959'],
['قاسم الملاك','الملاك','iq','m','من مواليد البصرة 1946|أدار الفرقة القومية للتمثيل|دور «رجب» في «الذئب وعيون المدينة»'],
['سامي قفطان','قفطان','iq','m','ممثل تراجيدي من محافظة واسط|بدأ بفيلم «يد القدر» 1960'],
['سنان العزاوي','العزاوي','iq','m','ممثل ومخرج يحمل الدكتوراه|من مواليد بابل 1977'],
['هند كامل','هند كامل','iq','f','أختها الممثلة هديل|ابنة الممثلة فوزية الشندي|زوجة المخرج فيصل الياسري'],
['سهى سالم','سهي سالم','iq','f','ممثلة عراقية من مواليد 1965|لُقبت «نورسة المسرح العراقي»'],
['جابر نغموش','نغموش','ae','m','ممثل إماراتي من مواليد 1950|مسلسل «حاير طاير»'],
['أحمد الجسمي','الجسمي','ae','m','مسرح الشارقة الوطني|مسرحية «ديايه طيروها»|بدأ مع مسرح عجمان 1975'],
['حبيب غلوم','غلوم','ae','m','مخرج وممثل إماراتي|مسرحية «المهرجون»|مؤسس مسرح رأس الخيمة الوطني'],
['رزيقة الطارش','رزيقة','ae','f','ممثلة وإعلامية إماراتية|رحلت عام 2025'],
['أحمد مبارك','احمد مبارك','ae','m','ممثل بحريني|من وجوه المسلسلات والمسرحيات الخليجية'],
['سلوى بخيت','بخيت','ae','f','ممثلة بحرينية|اشتهرت بالأدوار الكوميدية|تُكنى «أم هلال»'],
['زهرة عرفات','زهره عرفات','ae','f','ممثلة بحرينية من مواليد 1969|من أفضل ممثلات الخليج'],
['يعقوب الفرحان','الفرحان','sa','m','بدأ من المسرح عام 2007|متزوج من المغنية اللبنانية ليلى إسكندر|بطل مسلسل «رشاش»'],
['فيصل العيسى','فيصل العيسي','sa','m','ممثل ومذيع سعودي من مواليد 1985|بطل «شباب البومب» بأجزائه'],
['خالد صقر','صقر','sa','m','فيلم «المسافة صفر»|أفضل ممثل في مهرجان أفلام السعودية 2017|مسلسل «شارع الأعشى»'],
['ريم عبدالله','ريم عبد الله','sa','f','ممثلة سعودية من مواليد 1987|فيلم «وجدة»|عُرفت في «طاش ما طاش» 2007'],
['ريم الحبيب','ريم حبيب','sa','f','ممثلة ومخرجة أفلام سعودية|درست القانون وعملت في المحاماة'],
['أمينة العلي','امينة العلي','sa','f','ممثلة من مواليد 1990|مغربية الأصل ولدت في جدة'],
['خيرية أبو لبن','خيرية ابو لبن','sa','f','فيلم «الهامور ح.ع»|مسلسل «منهو ولدنا»'],
['ميلا الزهراني','ميلا','sa','f','ممثلة وعارضة أزياء سعودية|بطلة مسلسل «بنات الملاكمة»'],
['لولو','لولو عبدالعزيز، لولو عبد العزيز','sa','f','ممثلة وسيدة أعمال سعودية|اكتشفها الفنان مشعل المطيري 2017'],
['هاني رمزي','رمزي','eg','m','ممثل كوميدي مصري|فيلم «عايز حقي»|فيلم «غبي منه فيه»'],
['أحمد داود','احمد داوود','eg','m','ممثل مصري من مواليد 1983|متزوج من الفنانة علا رشدي'],
['ياسمين عبدالعزيز','ياسمين عبد العزيز، ياسمين','eg','f','ممثلة مصرية من مواليد 1980|من نجمات الكوميديا|فيلم «الآنسة مامي»'],
['دريد لحام','دريد اللحام، غوار، غوار الطوشة','sy','m','بدأ بشخصية «كارلوس» المكسيكي|ثنائي شهير مع نهاد قلعي|اشتهر بشخصية «غوار الطوشة»'],
['باسم ياخور','ياخور','sy','m','تخرج من المعهد العالي للفنون المسرحية 1993|شخصية «جودة» في «ضيعة ضايعة»'],
['محمود نصر','نصر','sy','m','ممثل سوري من مواليد 1983|من وجوه الدراما السورية الشابة'],
['مكسيم خليل','ماكسيم خليل','sy','m','ممثل سوري من مواليد 1978|مسلسل «روبي» مع سيرين عبدالنور'],
['سلافة معمار','سلافه معمار','sy','f','ممثلة سورية من مواليد 1976|مسلسل «زمن العار»'],
['كاريس بشار','كاريس','sy','f','ممثلة سورية من مواليد 1976|من نجمات الدراما الشامية'],
['نادين تحسين بيك','نادين تحسين بك','sy','f','ممثلة سورية من مواليد 1981|والدتها جورجية|والدها ممثل سوري معروف'],
['شكران مرتجى','شكران مرتجي','sy','f','سورية من أصل فلسطيني|من دفعة باسم ياخور في المعهد|مسلسل «باب الحارة»'],
['داود حسين','داوود حسين','kw','m','ممثل كوميدي من مواليد 1958|اشتهر بتقليد الشخصيات'],
['خالد أمين','خالد امين','kw','m','ممثل كويتي من مواليد 1971|من نجوم الدراما والمسرح الكويتي'],
['أحمد جوهر','احمد جوهر','kw','m','ممثل كويتي|من وجوه الدراما الكويتية'],
['محمد جابر','العيدروسي','kw','m','من مواليد 1945|نال جائزة الدولة التقديرية 2023|شخصية «العيدروسي» في «درب الزلق»'],
['حسين المهدي','المهدي','kw','m','ممثل كويتي من مواليد 1982|من وجوه الدراما الخليجية'],
['هيا عبدالسلام','هيا عبد السلام','kw','f','ممثلة ومخرجة ولدت في الكويت|من مواليد 1983|من أصل باكستاني'],
['يوسف الخال','يوسف','lb','m','ممثل ومذيع لبناني|والده شاعر يحمل الاسم نفسه|شقيق الممثلة ورد'],
['باسم مغنية','مغنية','lb','m','ممثل ومخرج ومغني لبناني|من مواليد 1974'],
['نيقولا معوض','نيكولا معوض','lb','m','ممثل لبناني|لا يخشى أدوار الشر'],
['طوني عيسى','طوني','lb','m','ممثل ومغني لبناني|من مواليد 1979'],
['كارلوس عازار','كارلوس','lb','m','ممثل ومغني ومقدم برامج لبناني|من مواليد 1981'],
['بيتر سمعان','سمعان','lb','m','درس تصميم الأزياء|مسلسل «غنوجة بيا»'],
['ورد الخال','ورد','lb','f','والدها شاعر لبناني سوري|بدأت بمسلسل «ربيع الحب» 1995|شقيقها ممثل يحمل اسم والده'],
['زهير النوباني','النوباني','jo','m','أكثر من 120 عملًا تلفزيونيًا|اشتهر بالأدوار الشريرة|لُقب «سيد الدراما البدوية»'],
['عبير عيسى','عبير','jo','f','ممثلة أردنية من مواليد 1961|من رائدات الدراما الأردنية'],
['أمل الدباس','امل دباس','jo','f','ممثلة أردنية من مواليد 1965|أدوار مسرحية وإذاعية|عملت في دبلجة الرسوم المتحركة'],
['محمد مفتاح','مفتاح','mg','m','من رواد الدراما المغربية|شارك في أعمال عربية تاريخية'],
['أمين الناجي','امين الناجي','mg','m','ممثل مغربي من مواليد 1972|يتميز بالتقمص والتحول بين الشخصيات'],
['سعد موفق','موفق','mg','m','ممثل مغربي شاب من مواليد 1994|تألق في وقت قصير'],
['فاطمة خير','فاطمه خير','mg','f','ممثلة وسياسية ومقدمة تلفزيونية|زوجة الممثل سعد التسولي|نائبة برلمانية منذ 2021'],
['فريال يوسف','فريال','mg','f','ممثلة تونسية تعمل في مصر|من مواليد 1980'],
['أمل بوشوشة','امل بوشوشة','mg','f','مغنية وممثلة ومقدمة برامج جزائرية|شاركت في «ستار أكاديمي»|مسلسل «ذاكرة الجسد»'],
['جواد الشكرجي','الشكرجي','iq','m','ممثل عراقي من مواليد 1951|تخرج من معهد الفنون الجميلة ببغداد 1978'],
['إياد الطائي','اياد الطائي','iq','m','رحل عام 2025|مسلسل «بنات صالح»|شخصية «الشيخ سلام» في «وكر الذيب»'],
['آسيا كمال','اسيا كمال','iq','f','ممثلة عراقية من مواليد 1961|من وجوه الدراما العراقية'],
['سلطان النيادي','النيادي','ae','m','ممثل ومؤلف ومنتج إماراتي|مسلسل «طماشة»|مسلسل «حاير طاير»'],
['سميرة أحمد','سميرة احمد','ae','f','ممثلة إماراتية|من رائدات الدراما الإماراتية'],
['فاطمة الحوسني','الحوسني','ae','f','ممثلة إماراتية|تشتهر بأدوار المرأة القوية'],
['جمعان الرويعي','الرويعي','ae','m','ممثل ومخرج بحريني|من مواليد 1969'],
['محمد ياسين','محمد ياسين البحريني','ae','m','ممثل بحريني|من وجوه الدراما الخليجية'],
['شيماء سبت','شيماء','ae','f','ممثلة بحرينية من المحرق|من مواليد 1977'],
['محمد العربي','العربي','eg','m','ممثل مصري من مواليد 1946|اكتشفه المخرج صلاح أبو سيف|شارك في فيلم «الرسالة» واعتزل عام 1989']
].map(([a,alt,c,g,k])=>({a,alt,c,g,kw:k?k.split('|'):[],qt:g=='f'?'من هذه الممثلة؟':'من هذا الممثل؟'}));
const CA=[['all','الكل'],['noimg','بانتظار صورة'],['eg','مصر'],['sa','السعودية'],['kw','الكويت'],['ae','الإمارات والبحرين'],['iq','العراق'],['sy','سوريا'],['lb','لبنان'],['jo','الأردن'],['mg','المغرب العربي']];
QA.forEach(q=>q.ph=1);
// دولة كل ممثل (لعلمها بعد ظهور الإجابة): من التصنيف، إلا «المغرب العربي» و«الإمارات والبحرين» فتُحدَّد بالاسم
const ACTY={tn:'ظافر العابدين،لطفي العبدلي،أحمد الأندلسي،فتحي الهداوي،هند صبري،درة زروق،عائشة بن أحمد،ريم الرياحي،فريال يوسف،مريم بن شعبان',
 dz:'صالح أوقروت،عثمان بن داود،حسان بن زراري،بيونة،بهية راشدي،أمل بوشوشة',bh:'أحمد مبارك،سلوى بخيت،زهرة عرفات،جمعان الرويعي،محمد ياسين،شيماء سبت'};
const ACOF={};for(const [f,ns] of Object.entries(ACTY))ns.split('،').forEach(n=>ACOF[n]=f);
QA.forEach(q=>{const f=ACOF[q.a]||{mg:'ma'}[q.c]||q.c,c=QC.find(x=>x.f==f);if(c){q.fl=c.flag;q.cn=c.cty}});
att('actors',()=>{const IMG_a=KHAMMIN_DATA.IMG_a;QA.forEach((q,i)=>{if(IMG_a[i])q.img=IMG_a[i]})});
// عناوين الأقسام في صفحة اختيار اللعبة (sec في GM)
/* ============ السيارات ============ */
// أضف الجديد في آخر القائمة دائمًا: الصور في data/cars.js مربوطة بالترتيب
const QV=[
['تويوتا لاندكروزر','لاندكروزر، لاند كروزر، تويوتا لاند كروزر','jp'],
['تويوتا كامري','كامري','jp'],
['تويوتا كورولا','كورولا','jp'],
['تويوتا هايلكس','هايلكس، هيلوكس، هايلوكس','jp'],
['تويوتا بريوس','بريوس','jp'],
['تويوتا سوبرا','سوبرا','jp'],
['تويوتا إف جي كروزر','اف جي، اف جي كروزر، إف جي','jp'],
['نيسان باترول','باترول','jp'],
['نيسان صني','صني','jp'],
['نيسان جي تي آر','جي تي ار، جي تي آر، جودزيلا','jp'],
['هوندا أكورد','أكورد، اكورد','jp'],
['هوندا سيفيك','سيفيك','jp'],
['ميتسوبيشي باجيرو','باجيرو','jp'],
['لكزس','لكزس ال اكس، لكزس إل إكس','jp'],
['فورد موستنج','موستنج، موستانج، فورد موستانج','us'],
['شيفروليه كابريس','كابريس، شفر كابريس','us'],
['شيفروليه تاهو','تاهو','us'],
['شيفروليه كمارو','كمارو، كامارو','us'],
['جي إم سي يوكن','يوكن، يوكون، جمس يوكن، جمس','us'],
['دودج تشارجر','تشارجر، دودج','us'],
['جيب رانجلر','رانجلر، جيب','us'],
['كاديلاك إسكاليد','إسكاليد، اسكاليد، كاديلاك','us'],
['همر','هامر، همر اتش 1','us'],
['تسلا موديل إس','تسلا، تيسلا، تسلا موديل اس','us'],
['فورد موديل تي','موديل تي، فورد تي','us'],
['شيفروليه كورفيت','كورفيت','us'],
['مرسيدس جي كلاس','جي كلاس، مرسيدس جي، جي كلاس مرسيدس','de'],
['مرسيدس إس كلاس','اس كلاس، إس كلاس','de'],
['فولكس فاغن بيتل','خنفساء، بيتل، فولكس، فولكس واجن، فولكس فاجن','de'],
['فولكس فاغن غولف','غولف، جولف، فولكس جولف','de'],
['بورشه 911','بورش، بورشه، بورش 911','de'],
['بورشه كايين','كايين، بورش كايين','de'],
['بي إم دبليو','بي ام دبليو، بي ام، بي إم','de'],
['أودي آر 8','أودي، اودي، اودي ار 8','de'],
['فيراري','فراري','eu'],
['لامبورغيني','لامبورجيني، لمبرقيني، لامبورغيني افينتادور','eu'],
['فيات 500','فيات','eu'],
['بوغاتي شيرون','بوغاتي، بوجاتي، بوقاتي','eu'],
['رولز رويس فانتوم','رولز رويس، رولز، فانتوم','eu'],
['بنتلي','بنتلي كونتيننتال','eu'],
['لاند روفر ديفندر','ديفندر، لاندروفر','eu'],
['رينج روفر','رنج روفر، رنج، رينج','eu'],
['أستون مارتن','استون مارتن','eu'],
['ميني كوبر','ميني','eu'],
['ماكلارين','مكلارين، ماكلارن','eu'],
['هيونداي إلنترا','إلنترا، النترا، هيونداي النترا','kr'],
['هيونداي سوناتا','سوناتا','kr'],
['كيا سبورتاج','سبورتاج','kr'],
['فولفو','فولفو اكس سي 90','eu'],
['بيجو','بيجو 206','eu'],
['تويوتا يارس','يارس','jp'],
['تويوتا راف فور','راف فور، راف 4','jp'],
['تويوتا فورتشنر','فورتشنر','jp'],
['شاص لاندكروزر','شاص، تويوتا شاص، لاندكروزر شاص','jp'],
['نيسان ألتيما','ألتيما، التيما','jp'],
['نيسان ددسن','ددسن، داتسون، نيسان بيك اب، نيسان داتسون','jp'],
['سوزوكي جيمني','جيمني','jp'],
['مازدا 6','مازدا','jp'],
['إنفينيتي','انفينيتي، انفنتي','jp'],
['فورد إكسبلورر','إكسبلورر، اكسبلورر','us'],
['فورد رابتر','رابتر','us'],
['فورد إف 150','اف 150، فورد اف 150','us'],
['شيفروليه سلفرادو','سلفرادو، سيلفرادو','us'],
['جي إم سي سييرا','سييرا، جمس سييرا','us'],
['شيفروليه سوبربان','سوبربان','us'],
['كرايسلر 300','كرايسلر','us'],
['هيونداي أكسنت','أكسنت، اكسنت','kr'],
['كيا سيراتو','سيراتو','kr'],
['كيا كي 5','كي 5، أوبتيما، اوبتيما، كيا اوبتيما','kr'],
['جينيسيس','جنسس، جينسيس','kr'],
['رولز رويس كولينان','كولينان، كلينان','eu'],
['بنتلي بنتايغا','بنتايغا، بنتايجا','eu'],
['لامبورغيني أوروس','أوروس، اوروس، لامبورجيني اوروس','eu'],
['مرسيدس مايباخ','مايباخ','de'],
['لكزس إل إس','لكزس ال اس','jp'],
['إم جي','ام جي','cn'],
['جيلي','جيلي كولراي','cn'],
['شانجان','شانقان','cn'],
['هافال','هافال اتش 6','cn']
].map(([a,alt,c])=>({a,alt,c,qt:'ما هذه السيارة؟',ph:1}));
const CV=[['all','الكل'],['noimg','بانتظار صورة'],['jp','يابانية'],['us','أمريكية'],['de','ألمانية'],['eu','أوروبية'],['kr','كورية'],['cn','صينية']];
att('cars',()=>{const IM=KHAMMIN_DATA.IMG_v;QV.forEach((q,i)=>{if(IM[i])q.img=IM[i]})});
/* ============ الأجهزة والاختراعات ============ */
// أضف الجديد في آخر القائمة دائمًا: الصور في data/inventions.js مربوطة بالترتيب
const QI=[
['الهاتف','تلفون، تليفون، هاتف ارضي','tech'],
['الهاتف الذكي','جوال، جوال ذكي، موبايل، هاتف ذكي، الجوال','tech'],
['الحاسوب','كمبيوتر، حاسب، حاسب آلي','tech'],
['الحاسوب المحمول','لابتوب، لاب توب، كمبيوتر محمول','tech'],
['التلفاز','تلفزيون، تلفاز، تليفزيون','tech'],
['الراديو','مذياع، راديو','tech'],
['الكاميرا','كاميرا، آلة تصوير، الة تصوير','tech'],
['الطابعة','طابعة','tech'],
['فأرة الحاسوب','ماوس، فأرة، فارة','tech'],
['لوحة المفاتيح','كيبورد، كيبورد الكمبيوتر','tech'],
['الساعة الذكية','ساعة ذكية، ساعة ابل','tech'],
['الجهاز اللوحي','آيباد، ايباد، تابلت، لوحي','tech'],
['سماعات الرأس','سماعة، سماعات، هيدفون','tech'],
['جهاز التحكم عن بعد','ريموت، ريموت كنترول، تحكم عن بعد','tech'],
['الآلة الحاسبة','حاسبة، آلة حاسبة، الة حاسبة','tech'],
['الطائرة المسيرة','درون، مسيرة، طائرة بدون طيار، درونز','tech'],
['الروبوت','روبوت، إنسان آلي، انسان الي','tech'],
['شريط الكاسيت','كاسيت، شريط، شريط كاسيت','tech'],
['الفونوغراف','جرامافون، غرامافون، فونوغراف','tech'],
['الآلة الكاتبة','آلة كاتبة، الة كاتبة','tech'],
['الثلاجة','ثلاجة، براد، ثلاجه','home'],
['الغسالة','غسالة، غساله','home'],
['المكنسة الكهربائية','مكنسة، مكنسة كهربائية، مكنسه','home'],
['الميكروويف','ميكرويف، مايكرويف، مايكروويف','home'],
['المكيف','مكيف، تكييف، مكيف هواء','home'],
['المروحة','مروحة، مروحه، مراوح','home'],
['المصباح الكهربائي','لمبة، لمبه، مصباح، لمبة كهرباء','home'],
['المكواة','مكوى، مكواة، مكواه','home'],
['الخلاط','خلاط','home'],
['محمصة الخبز','توستر، محمصة، محمصة خبز','home'],
['الغلاية الكهربائية','غلاية، كتل، غلاية كهربائية، كاتل','home'],
['مجفف الشعر','سشوار، استشوار، سيشوار، مجفف','home'],
['ماكينة الخياطة','مكينة خياطة، ماكينة خياطة، مكينة','home'],
['الساعة المنبهة','منبه، ساعة منبه','home'],
['المطبعة','مطبعة، مطبعة غوتنبرغ','sci'],
['البوصلة','بوصلة','sci'],
['المجهر','ميكروسكوب، مجهر','sci'],
['التلسكوب','منظار، تلسكوب، مقراب','sci'],
['ميزان الحرارة','ثرمومتر، ترمومتر، ميزان حرارة، مقياس الحرارة','sci'],
['السماعة الطبية','سماعة طبيب، سماعة الطبيب، ستيتوسكوب','sci'],
['النظارة','نظارات، نظاره، نظارة','sci'],
['الساعة الرملية','ساعة رملية، ساعة رمل','sci'],
['الأسطرلاب','اسطرلاب، أسطرلاب','sci'],
['البطارية','بطارية، حجر بطارية، بطاريات','sci'],
['الدراجة الهوائية','سيكل، دراجة، بسكليت، دراجة هوائية، سيكيل','move'],
['الطائرة','طيارة، طائرة','move'],
['القطار البخاري','قطار، قطار بخاري','move'],
['المنطاد','منطاد، منطاد هواء ساخن، بالون','move'],
['الهليكوبتر','هليكوبتر، طائرة مروحية، مروحية، هيلوكبتر','move'],
['المصعد','اسانسير، أسانسير، مصعد','move'],
['البيجر','بيجر، جهاز النداء','tech'],
['الفاكس','فاكس','tech'],
['نوكيا 3310','أبو كشاف، ابو كشاف، نوكيا','tech'],
['الووكمان','ووكمان','tech'],
['الأتاري','اتاري','tech'],
['البلايستيشن','بلايستيشن، بلاي ستيشن، سوني','tech'],
['القرص المدمج','سي دي، سيدي، قرص مدمج','tech'],
['الفلاش ميموري','فلاش، فلاشة، يو اس بي','tech'],
['شريط الفيديو','فيديو، شريط فيديو','tech'],
['الباور بانك','باور بانك، شاحن متنقل','tech'],
['الراوتر','راوتر، مودم','tech'],
['غسالة الصحون','غسالة صحون، جلاية','home'],
['المكيف الصحراوي','مكيف صحراوي، صحراوي','home'],
['مكينة القهوة','مكينة قهوة، ماكينة قهوة، اسبريسو','home'],
['الفرن','فرن، فرن كهربائي','home'],
['الشواية','شواية، منقل، باربكيو','home'],
['الدلة','دلة، دله','old'],
['الفنر','فانوس، فنر','old'],
['السراج','سراج، مصباح زيت','old'],
['الرحى','رحى، طاحونة يدوية','old'],
['المهفة','مهفة، مهفه، مروحة يدوية','old'],
['المزولة','ساعة شمسية، مزولة','sci'],
['الطاحونة الهوائية','طاحونة هواء، طاحونة','sci'],
['الناعورة','ناعورة، نواعير','sci'],
['الكاميرا المظلمة','الغرفة المظلمة، كاميرا مظلمة','sci'],
['المحرك البخاري','محرك بخاري','sci'],
['الصندوق المبيت','صندوق مبيت، المبيت','old']
].map(([a,alt,c])=>({a,alt,c,qt:'ما هذا الاختراع؟',ph:1}));
const CI=[['all','الكل'],['noimg','بانتظار صورة'],['tech','اتصالات وإلكترونيات'],['home','أجهزة البيت'],['sci','علوم واختراعات قديمة'],['move','نقل وحركة'],['old','تراثيات']];
att('inv',()=>{const IM=KHAMMIN_DATA.IMG_i;QI.forEach((q,i)=>{if(IM[i])q.img=IM[i]})});
/* ============ العلامات التجارية ============ */
// أضف الجديد في آخر القائمة دائمًا: الصور في data/brands.js مربوطة بالترتيب
const QR=[
['مرسيدس','مرسيدس بنز، بنز، مارسيدس','car'],
['بي إم دبليو','بي ام دبليو، bmw، بيم','car'],
['أودي','اودي، audi','car'],
['تويوتا','toyota','car'],
['فولكس فاجن','فولكس واجن، فولكسفاجن، vw','car'],
['فيراري','ferrari','car'],
['لامبورغيني','لامبورجيني، لمبرقيني، لامبورجيني','car'],
['ميتسوبيشي','متسوبيشي، mitsubishi','car'],
['هيونداي','هونداي، هيونداى','car'],
['هوندا','honda','car'],
['شفروليه','شيفروليه، شفر، شيفي','car'],
['مازدا','مازدا','car'],
['رينو','renault','car'],
['بيجو','peugeot','car'],
['لكزس','لكسس','car'],
['سوبارو','subaru','car'],
['فولفو','فولڤو، volvo','car'],
['ستروين','سيتروين، ستروين','car'],
['مازيراتي','مازراتي، مسراتي','car'],
['تسلا','تيسلا، tesla','car'],
['أبل','ابل، آبل، أبل، apple','tech'],
['مايكروسوفت','ويندوز، microsoft','tech'],
['جوجل','قوقل، غوغل، google','tech'],
['أندرويد','اندرويد، android','tech'],
['كروم','جوجل كروم، قوقل كروم','tech'],
['تويتر','twitter، إكس، اكس','tech'],
['فيسبوك','فيس بوك، facebook','tech'],
['إنستغرام','انستقرام، انستغرام، انستا','tech'],
['واتساب','واتس اب، واتس، whatsapp','tech'],
['سناب شات','سناب، سنابشات','tech'],
['يوتيوب','يوتيوب، youtube','tech'],
['تيك توك','تك توك، tiktok','tech'],
['تيليجرام','تلغرام، تليجرام، telegram','tech'],
['سبوتيفاي','سبوتفاي، spotify','tech'],
['بلايستيشن','بلاي ستيشن، سوني، playstation','tech'],
['إكس بوكس','اكس بوكس، xbox','tech'],
['لينكدإن','لينكد ان، linkedin','tech'],
['فايرفوكس','فاير فوكس، موزيلا','tech'],
['ماستركارد','ماستر كارد، mastercard','oth'],
['نايكي','نايك، nike','fash'],
['أديداس','اديداس، adidas','fash'],
['بوما','puma','fash'],
['لاكوست','lacoste','fash'],
['لويس فيتون','لوي فيتون، louis vuitton','fash'],
['غوتشي','قوتشي، جوتشي، gucci','fash'],
['رولكس','رولكس، rolex','fash'],
['جوردن','اير جوردن، جوردان','fash'],
['ماكدونالدز','ماك، ماكدونالد، مكدونالدز','food'],
['بيبسي','pepsi','food'],
['بنترست','بنتريست، pinterest','tech'],
['بلوتوث','البلوتوث، bluetooth','tech'],
['إير بي إن بي','اير بي ان بي، airbnb','oth'],
['أوبل','opel','car'],
['ستاربكس','ستار بكس، starbucks','food'],
['شل','شيل، shell','oth'],
['كنتاكي','كي إف سي، كي اف سي، kfc','food'],
['ديسكورد','دسكورد، discord','tech'],
['شانيل','شانل، chanel','fash'],
['ريد بول','ردبل، ريدبول، red bull','food'],
['نتفليكس','نتفلكس، نيتفليكس، netflix','tech'],
['ديزني','والت ديزني، disney','oth'],
['البيك','بيك، albaik','food'],
['المراعي','مراعي، almarai','food'],
['أرامكو','ارامكو، أرامكو السعودية، aramco','oth'],
['زين','zain','tech'],
['طيران الإمارات','الإمارات، الاماراتية، طيران الامارات، emirates','oth'],
['الخطوط السعودية','السعودية، الخطوط الجوية السعودية، saudia','oth'],
['القطرية','الخطوط القطرية، الخطوط الجوية القطرية، qatar airways','oth'],
['هرفي','herfy','food'],
['كودو','kudu','food'],
['نون','noon','tech'],
['جرير','مكتبة جرير، jarir','oth'],
['كريم','careem','tech'],
['ليغو','ليجو، lego','oth'],
['برجر كنج','برغر كنغ، برقر كنق، برجر كينج، burger king','food'],
['إس تي سي','اس تي سي، stc، الاتصالات السعودية','tech']
].map(([a,alt,c])=>({a,alt,c,qt:'ما هذه العلامة التجارية؟',ph:1}));
const CR=[['all','الكل'],['noimg','بانتظار صورة'],['tech','تقنية وتطبيقات'],['car','سيارات'],['fash','أزياء وساعات'],['food','مطاعم ومشروبات'],['oth','أخرى']];
att('brand',()=>{const IM=KHAMMIN_DATA.IMG_r;QR.forEach((q,i)=>{if(IM[i])q.img=IM[i]})});
att('brand',()=>{const F=KHAMMIN_DATA.IMG_r2||{};QR.forEach((q,i)=>{if(F[i])q.full=F[i]})});
/* ============ الممثلون الغربيون ============ */
// أضف الجديد في آخر القائمة دائمًا: الصور في data/west.js مربوطة بالترتيب
const QW=[
['توم كروز','كروز','us','m','«المهمة المستحيلة»|«توب غن»|يؤدي مشاهده الخطرة بنفسه','us'],
['براد بيت','براد','us','m','«نادي القتال»|أوسكار عن «حدث ذات مرة في هوليوود»|كان زوج أنجلينا جولي','us'],
['ليوناردو دي كابريو','دي كابريو، ليوناردو، ديكابريو','us','m','«تايتانيك»|أوسكار أفضل ممثل عن «العائد»|«ذئب وول ستريت»','us'],
['توم هانكس','هانكس','us','m','«فورست غامب»|صوت «وودي» في «حكاية لعبة»|«إنقاذ الجندي رايان»','us'],
['ويل سميث','ويل','us','m','«الأمير المرح في بيل إير»|«رجال في الأسود»|أدّى دور الجني في «علاء الدين» 2019','us'],
['جوني ديب','جوني','us','m','القرصان جاك سبارو|«إدوارد ذو الأيدي المقصّية»|«تشارلي ومصنع الشوكولاتة»','us'],
['دينزل واشنطن','دينزل','us','m','أوسكار عن «يوم التدريب»|«المعادل» The Equalizer|«مالكوم إكس»','us'],
['مورغان فريمان','مورجان فريمان، فريمان','us','m','«الخلاص من شاوشانك»|صوته من أشهر أصوات الرواية في الأفلام الوثائقية|أدّى دور الخالق في «بروس القدير»','us'],
['روبرت داوني جونيور','روبرت داوني، داوني','us','m','«الرجل الحديدي» آيرون مان|«شيرلوك هولمز»|أوسكار عن «أوبنهايمر»','us'],
['كيانو ريفز','كيانو','ot','m','«نيو» في «المصفوفة»|«جون ويك»|وُلد في بيروت','ca'],
['دواين جونسون','ذا روك، الصخرة، دوين جونسون','us','m','مصارع سابق لقبه «الصخرة»|«جومانجي»|صوت «ماوي» في «موانا»','us'],
['فين ديزل','فن ديزل','us','m','دومينيك توريتو في «السرعة والغضب»|صوت «غروت» في «حراس المجرة»|«إنقاذ الجندي رايان»','us'],
['سيلفستر ستالون','ستالون','us','m','«روكي»|«رامبو»|كتب سيناريو «روكي» بنفسه','us'],
['أرنولد شوارزنيغر','ارنولد، شوارزنجر، شوارزنيجر','us','m','«المدمّر» Terminator|بطل كمال أجسام من النمسا|حاكم ولاية كاليفورنيا سابقًا','us'],
['آل باتشينو','باتشينو','us','m','مايكل كورليوني في «العرّاب»|«الوجه ذو الندبة» Scarface|أوسكار عن «عطر امرأة»','us'],
['روبرت دي نيرو','دي نيرو','us','m','«سائق التاكسي»|«الثور الهائج»|«العرّاب: الجزء الثاني»','us'],
['مات ديمون','ديمون','us','m','«جيسون بورن»|«المريخي»|أوسكار كتابة عن «غود ويل هانتنغ»','us'],
['جورج كلوني','كلوني','us','m','«أوشن 11»|مسلسل «غرفة الطوارئ» ER|زوجته المحامية أمل علم الدين','us'],
['ريان رينولدز','رينولدز','ot','m','«ديدبول»|كندي الجنسية|زوجته الممثلة بليك ليفلي','ca'],
['كريس هيمسوورث','هيمسورث، هيمسوورث','ot','m','«ثور» في أفلام مارفل|أسترالي|«استخراج» Extraction','au'],
['كريس إيفانز','ايفانز','us','m','«كابتن أمريكا»|«الشعلة البشرية» في «الأربعة المذهلون»|«سكاكين في الظلام»','us'],
['هيو جاكمان','جاكمان','ot','m','«وولفرين»|«أعظم استعراضي»|أسترالي','au'],
['صامويل إل جاكسون','صامويل جاكسون، جاكسون','us','m','نيك فيوري في أفلام مارفل|«خيال رخيص» Pulp Fiction|من أعلى الممثلين إيرادات في التاريخ','us'],
['جيم كاري','كاري','ot','m','«القناع» The Mask|«إيس فينتورا»|«عرض ترومان»','ca'],
['إيدي ميرفي','ميرفي','us','m','«شرطي بيفرلي هيلز»|صوت الحمار في «شريك»|«الأستاذ المجنون»','us'],
['هاريسون فورد','فورد','us','m','«إنديانا جونز»|هان سولو في «حرب النجوم»|«الهارب» The Fugitive','us'],
['ليام نيسون','نيسون','gb','m','«مخطوف» Taken|«قائمة شندلر»|من أيرلندا الشمالية','gb'],
['أنتوني هوبكنز','هوبكنز','gb','m','هانيبال ليكتر في «صمت الحملان»|أوسكار عن «الأب»|من ويلز','gb'],
['دانيال رادكليف','رادكليف','gb','m','«هاري بوتر»|وُلد في لندن عام 1989|اختير لدور البطولة وعمره 11 سنة','gb'],
['إيما واتسون','ايما واتسون، واتسون','gb','f','«هيرميون» في «هاري بوتر»|«الجميلة والوحش» 2017|سفيرة نوايا حسنة لهيئة الأمم المتحدة للمرأة','gb'],
['بينيديكت كامبرباتش','كامبرباتش، بندكت','gb','m','«شيرلوك» في مسلسل BBC|«دكتور سترينج»|«لعبة المحاكاة»','gb'],
['دانيال كريغ','كريغ، دانيال كريج، كريج','gb','m','«جيمس بوند» في «كازينو رويال»|أدّى دور بوند في خمسة أفلام|المحقق بينوا بلان في «سكاكين في الظلام»','gb'],
['توم هولاند','هولاند','gb','m','«الرجل العنكبوت» في أفلام مارفل|أول أفلامه «المستحيل» 2012|«أنتشارتد»','gb'],
['روان أتكينسون','مستر بين، رووان اتكنسون، اتكنسون، مستر بن','gb','m','«مستر بين»|«جوني إنجلش»|«بلاك أدر»','gb'],
['جيسون ستاثام','ستاثام، ستيثام، ستاتهام','gb','m','«الناقل» The Transporter|كان غطّاسًا في منتخب إنجلترا|ديكارد شو في «السرعة والغضب»','gb'],
['كريستيان بيل','بيل','gb','m','«باتمان» في ثلاثية نولان|أوسكار عن «المقاتل»|«مختلّ أمريكي»','gb'],
['كيت وينسلت','وينسليت، وينسلت','gb','f','«روز» في «تايتانيك»|أوسكار عن «القارئ»|مسلسل «فرس إيست تاون»','gb'],
['كيرا نايتلي','نايتلي','gb','f','إليزابيث سوان في «قراصنة الكاريبي»|«كبرياء وتحامل»|«لعبة المحاكاة»','gb'],
['أنجلينا جولي','جولي','us','f','«لارا كروفت»|«ماليفيسنت»|مبعوثة خاصة لمفوضية اللاجئين','us'],
['جوليا روبرتس','روبرتس','us','f','«امرأة جميلة» Pretty Woman|أوسكار عن «إيرين بروكوفيتش»|«نوتينغ هيل»','us'],
['ميريل ستريب','ستريب','us','f','«الشيطان يرتدي برادا»|أكثر ممثل ترشّحًا للأوسكار في التاريخ|«ماما ميا»','us'],
['سكارليت جوهانسون','سكارلت، جوهانسون، سكارليت','us','f','«الأرملة السوداء» في مارفل|«لوسي»|صوت «سامانثا» في فيلم «هي» Her','us'],
['جينيفر لورانس','جينيفر لورنس، لورانس','us','f','«كاتنيس» في «ألعاب الجوع»|أوسكار عن «الجانب المشرق»|«ميستيك» في «إكس من»','us'],
['نيكول كيدمان','كيدمان','ot','f','«الطاحونة الحمراء» Moulin Rouge|أوسكار عن «الساعات»|أسترالية','au'],
['ساندرا بولوك','بولوك','us','f','«السرعة» Speed|«الجاذبية» Gravity|أوسكار عن «النقطة العمياء»','us'],
['إيما ستون','ستون','us','f','أوسكار عن «لا لا لاند»|«كرويلا»|أوسكار ثانٍ عن «كائنات مسكينة»','us'],
['آن هاثاواي','هاثاواي، هاثواي','us','f','«مذكرات أميرة»|أوسكار عن «البؤساء»|«بين النجوم» Interstellar','us'],
['مارغو روبي','مارجو روبي، روبي','ot','f','«باربي»|«هارلي كوين» في «الفرقة الانتحارية»|أسترالية','au'],
['جينيفر أنيستون','انيستون، جينيفر انستون','us','f','«رايتشل» في مسلسل «فريندز»|«لغز جريمة» Murder Mystery|«المدير المرعب» Horrible Bosses','us'],
['زندايا','زندايا كولمان','us','f','«إم جيه» في «الرجل العنكبوت»|«الكثبان» Dune|مسلسل «يوفوريا»','us'],
['مارك والبرغ','والبرغ، والبيرغ','us','m','«المغادرون»|«المتحولون: عصر الانقراض»|كان مغني راب قبل التمثيل','us'],
['بن أفليك','أفليك، افليك','us','m','أدّى دور باتمان|أوسكار عن كتابة «غود ويل هانتنغ» مع مات ديمون|أخرج فيلم «أرغو»','us'],
['جيك جيلنهال','جيلنهال، جيلينهال','us','m','«جبل بروكباك»|«نايت كراولر»|«دوني داركو»','us'],
['ماثيو ماكونهي','ماكونهي، ماكونهاي','us','m','«بين النجوم» (إنترستيلر)|أوسكار عن «نادي دالاس للمشترين»|مسلسل «المحقق الحقيقي»','us'],
['كيفن هارت','هارت','us','m','«جومانجي: مرحبًا بكم في الغابة»|ثنائي كوميدي مع دواين جونسون|مشهور بعروض الستاند أب','us'],
['آدم ساندلر','ساندلر، ادم ساندلر','us','m','«كليك»|«غراون أبس»|«جواهر غير مصقولة»','us'],
['بن ستيلر','ستيلر','us','m','«ليلة في المتحف»|«زولاندر»|«قابل الوالدين»','us'],
['أوين ويلسون','اوين ويلسون','us','m','صوت «لايتنينغ ماكوين» في «سيارات»|«منتصف الليل في باريس»|راعي البقر في «ليلة في المتحف»','us'],
['ستيف كاريل','كاريل','us','m','مايكل سكوت في مسلسل «المكتب»|صوت «غرو» في «أنا الحقير»|«فوكسكاتشر»','us'],
['بيل موراي','موراي','us','m','«صائدو الأشباح»|«يوم جرذ الأرض»|«ضائع في الترجمة»','us'],
['جاك نيكلسون','نيكلسون، نيكولسون','us','m','«البريق» (ذا شاينينغ)|«طار فوق عش الوقواق»|الجوكر في «باتمان» 1989','us'],
['كلينت إيستوود','إيستوود، ايستوود، كلينت ايستوود','us','m','نجم أفلام رعاة البقر|«هاري القذر»|أخرج «طفلة المليون دولار» وأدّى بطولته','us'],
['كيفن كوستنر','كوستنر','us','m','«الرقص مع الذئاب»|«الحارس الشخصي» مع ويتني هيوستن|مسلسل «يلوستون»','us'],
['بروس ويليس','ويليس','us','m','«داي هارد»|«الحاسة السادسة»|«أرمجدون»','us'],
['نيكولاس كيج','كيج، نيكولاس كيدج','us','m','«الصخرة»|«الكنز الوطني»|«الوجه المقابل» (فيس أوف)','us'],
['جون ترافولتا','ترافولتا','us','m','«حمى ليلة السبت»|«غريس»|«بالب فيكشن»','us'],
['مايكل دوغلاس','دوغلاس، مايكل دوجلاس','us','m','غوردن غيكو في «وول ستريت»|«غريزة أساسية»|هانك بيم في «الرجل النملة»','us'],
['داستن هوفمان','هوفمان','us','m','«رجل المطر»|«الخريج»|«توتسي»','us'],
['روبن ويليامز','روبن وليامز','us','m','صوت الجني في «علاء الدين» 1992|«السيدة داوتفاير»|«جمعية الشعراء الموتى»','us'],
['جيف بريدجز','بريدجز','us','m','«ليبوفسكي الكبير»|«ترون»|أوسكار عن «قلب مجنون»','us'],
['إدوارد نورتون','نورتون، ادوارد نورتون','us','m','«نادي القتال»|«التاريخ الأمريكي إكس»|«الخوف البدائي»','us'],
['كريس برات','برات','us','m','ستار لورد في «حراس المجرة»|«العالم الجوراسي»|صوت ماريو في فيلم «سوبر ماريو» 2023','us'],
['كريس باين','باين','us','m','الكابتن كيرك في «ستار تريك»|ستيف تريفور في «المرأة الخارقة»|«الجحيم أو الطوفان»','us'],
['مارك رافالو','رافالو','us','m','«هالك» في أفلام مارفل|«سبوتلايت»|«المحتالون» (ناو يو سي مي)','us'],
['جيريمي رينر','رينر','us','m','«هوك آي» في أفلام مارفل|«خزانة الألم»|ويليام برانت في «المهمة المستحيلة»','us'],
['بول رود','رود','us','m','«الرجل النملة»|مايك صديق فيبي في «الأصدقاء»|«صائدو الأشباح: الآخرة»','us'],
['تشانينغ تيتوم','تيتوم، تاتوم','us','m','«ماجيك مايك»|«21 جمب ستريت»|«ستيب أب»','us'],
['جاريد ليتو','ليتو','us','m','أوسكار عن «نادي دالاس للمشترين»|الجوكر في «فرقة الانتحار»|«موربيوس»','us'],
['أوستن بتلر','بتلر، اوستن بتلر','us','m','«إلفيس»|فيد-روثا في «الكثيب: الجزء الثاني»|«حدث ذات مرة في هوليوود»','us'],
['تيموثي شالاميه','شالاميه، شالاميت','us','m','بول آتريدس في «الكثيب»|«ونكا»|«نادني باسمك»','us'],
['آدم درايفر','درايفر، ادم درايفر','us','m','كايلو رين في «حرب النجوم»|«قصة زواج»|«فيراري»','us'],
['أوسكار آيزك','آيزك، اوسكار ايزك','us','m','الدوق ليتو في «الكثيب»|«فارس القمر»|بو دامرون في «حرب النجوم»','us'],
['بيدرو باسكال','باسكال','us','m','«الماندالوريان»|مسلسل «آخرنا» (ذا لاست أوف أس)|أوبرين مارتل في «صراع العروش»','us'],
['جيسون موموا','موموا','us','m','«أكوامان»|خال دروغو في «صراع العروش»|دنكان أيداهو في «الكثيب»','us'],
['مايكل بي جوردن','مايكل بي جوردان','us','m','«كريد»|كيلمونغر في «النمر الأسود»|«الخطاة» 2025','us'],
['تشادويك بوزمان','بوزمان','us','m','«النمر الأسود»|جاكي روبنسون في فيلم «42»|توفي عام 2020','us'],
['جيمي فوكس','جيمي','us','m','أوسكار عن «راي»|«جانغو طليقًا»|«كولاتيرال» مع توم كروز','us'],
['ستانلي توتشي','توتشي','us','m','«الشيطان يرتدي برادا»|سيزر فليكرمان في «ألعاب الجوع»|«جولي وجوليا»','us'],
['جون كراسينسكي','كراسينسكي','us','m','جيم في مسلسل «المكتب»|أخرج «مكان هادئ» ومثّل فيه|مسلسل «جاك رايان»','us'],
['بريان كرانستون','كرانستون','us','m','والتر وايت في «بريكنغ باد»|الأب في «مالكوم في المنتصف»|«ترامبو»','us'],
['زاك إيفرون','إيفرون، زاك افرون','us','m','«ثانوية الموسيقى» (هاي سكول ميوزيكال)|«باي ووتش»|«الاستعراضي الأعظم»','us'],
['ويل فيريل','فيريل','us','m','«إلف»|رون بورغندي في «المذيع»|«سباق تالاديغا»','us'],
['جاك بلاك','بلاك','us','m','صوت «بو» في «كونغ فو باندا»|«مدرسة الروك»|«جومانجي: مرحبًا بكم في الغابة»','us'],
['جونا هيل','جونا','us','m','«ذئب وول ستريت»|«سوبر باد»|«كرة المال»','us'],
['جوش برولين','برولين','us','m','ثانوس في «المنتقمون»|«لا بلد للعجائز»|غورني هاليك في «الكثيب»','us'],
['إيثان هوك','هوك، ايثان هوك','us','m','«يوم التدريب»|«جمعية الشعراء الموتى»|ثلاثية «قبل الشروق»','us'],
['ويليم دافو','دافو، ويليام دافو','us','m','الغرين غوبلن في «الرجل العنكبوت»|«المنارة»|«بلاتون»','us'],
['مارلون براندو','براندو','us','m','دون كورليوني في «العراب»|«عربة اسمها الرغبة»|«على الواجهة البحرية»','us'],
['داني ديفيتو','ديفيتو','us','m','البطريق في «عودة باتمان»|والد ماتيلدا في «ماتيلدا»|«التوأم» مع شوارزنيغر','us'],
['أدريان برودي','برودي، ادريان برودي','us','m','أوسكار عن «عازف البيانو»|أوسكار ثانٍ عن «الوحشي»|«فندق بودابست الكبير»','us'],
['مايكل كيتون','كيتون','us','m','«باتمان» 1989|«بيردمان»|«بيتلجوس»','us'],
['ناتالي بورتمان','بورتمان','us','f','أوسكار عن «البجعة السوداء»|الملكة أميدالا في «حرب النجوم»|«ليون: المحترف»','us'],
['جينيفر لوبيز','لوبيز، جي لو','us','f','مغنية وممثلة|«سيلينا»|«المحتالات» (هاسلرز)','us'],
['هالي بيري','هالي','us','f','أوسكار عن «حفلة الوحش»|«ستورم» في «إكس من»|«المرأة القطة»','us'],
['كاميرون دياز','دياز','us','f','«القناع» مع جيم كاري|«ملائكة تشارلي»|صوت «فيونا» في «شريك»','us'],
['ريس ويذرسبون','ويذرسبون','us','f','«شقراء قانونيًا»|أوسكار عن «السير على الخط»|«أكاذيب صغيرة كبيرة»','us'],
['درو باريمور','باريمور، دروو باريمور','us','f','طفلة في فيلم «إي تي»|«ملائكة تشارلي»|«50 موعدًا أول»','us'],
['ميغ رايان','ميج رايان','us','f','«عندما التقى هاري بسالي»|«بلا نوم في سياتل»|«لديك بريد»','us'],
['ديمي مور','ديمي','us','f','«الشبح»|«المادة» (ذا سبستانس)|«رجال أوفياء»','us'],
['شارون ستون','شارون','us','f','«غريزة أساسية»|«كازينو»|«الذاكرة الكاملة» 1990','us'],
['سيغورني ويفر','ويفر','us','f','ريبلي في «الفضائي»|«أفاتار»|«صائدو الأشباح»','us'],
['جودي فوستر','فوستر','us','f','«صمت الحملان»|طفلة في «سائق التاكسي»|«غرفة الهلع»','us'],
['جيسيكا ألبا','ألبا، جيسيكا البا','us','f','المرأة الخفية في «الأربعة المذهلون»|«مدينة الخطيئة»|مسلسل «الملاك الداكن»','us'],
['جيسيكا تشاستين','تشاستين','us','f','«زيرو دارك ثيرتي»|«بين النجوم» (إنترستيلر)|أوسكار عن «عيون تامي فاي»','us'],
['إيمي آدامز','آدامز، ايمي ادامز','us','f','«مسحورة»|«الوصول»|لويس لين في «رجل من فولاذ»','us'],
['كريستين ستيوارت','كريستين','us','f','بيلا في «الشفق»|الأميرة ديانا في «سبنسر»|«بياض الثلج والصياد»','us'],
['ميلا كونيس','كونيس','us','f','جاكي في «ذلك العرض السبعيني»|«البجعة السوداء»|صوت «ميغ» في «فاميلي غاي»','us'],
['جينيفر غارنر','غارنر، جارنر','us','f','«إلكترا»|مسلسل «الاسم المستعار»|«13 سنة وتطير»','us'],
['إليزابيث أولسن','أولسن، اليزابيث اولسن','us','f','واندا «الساحرة القرمزية»|مسلسل «واندافيجن»|أختها التوأم ماري-كيت وآشلي أولسن','us'],
['بري لارسون','لارسون','us','f','«كابتن مارفل»|أوسكار عن «الغرفة»|«كونغ: جزيرة الجمجمة»','us'],
['جينيفر كونيلي','كونيلي','us','f','أوسكار عن «عقل جميل»|بيني في «توب غن: مافريك»|«قداس لحلم»','us'],
['فيولا ديفيس','ديفيس','us','f','أوسكار عن «الأسوار»|«كيف تفلت من جريمة قتل»|«المساعدة»','us'],
['سيلينا غوميز','غوميز، سيلينا جوميز','us','f','«آل ويفرلي السحرة»|«جرائم قتل في المبنى فقط»|«إميليا بيريز»','us'],
['جينا أورتيغا','أورتيغا، جينا اورتيجا','us','f','«وينزداي»|«صرخة» 2022|«بيتلجوس بيتلجوس»','us'],
['سيدني سويني','سويني','us','f','«يوفوريا»|«أي أحد إلا أنت»|«اللوتس الأبيض»','us'],
['أنيا تايلور جوي','أنيا، انيا تايلور جوي','us','f','«مناورة الملكة»|«فيوريوسا»|«الساحرة» 2015','us'],
['ووبي غولدبرغ','غولدبرغ، ووبي جولدبرج','us','f','«الأخت تتصرف»|أوسكار عن «الشبح»|«اللون الأرجواني»','us'],
['مارلين مونرو','مونرو','us','f','«البعض يحبونها ساخنة»|«الرجال يفضلون الشقراوات»|أيقونة هوليوود في الخمسينيات','us'],
['جود لو','جود','gb','m','واطسون في «شيرلوك هولمز»|«السيد ريبلي الموهوب»|دمبلدور الشاب في «الوحوش المذهلة»','gb'],
['كولين فيرث','فيرث','gb','m','أوسكار عن «خطاب الملك»|«كينغزمان»|السيد دارسي في «كبرياء وتحامل» 1995','gb'],
['هيو غرانت','غرانت، هيو جرانت','gb','m','«نوتينغ هيل»|رئيس الوزراء في «الحب في الواقع»|«أربعة أعراس وجنازة»','gb'],
['إيوان ماكغريغور','ماكغريغور، ايوان ماكجريجور','gb','m','أوبي وان كينوبي في «حرب النجوم»|«ترينسبوتينغ»|«الطاحونة الحمراء»','gb'],
['أورلاندو بلوم','بلوم، اورلاندو بلوم','gb','m','ليغولاس في «سيد الخواتم»|ويل تيرنر في «قراصنة الكاريبي»|«مملكة الجنة»','gb'],
['مايكل كين','كين','gb','m','ألفريد في ثلاثية «فارس الظلام»|«بين النجوم» (إنترستيلر)|«المهمة الإيطالية»','gb'],
['إيان ماكيلين','ماكيلين، ايان ماكلين','gb','m','غاندالف في «سيد الخواتم»|ماغنيتو في «إكس من»|«آلهة ووحوش»','gb'],
['باتريك ستيوارت','باتريك','gb','m','البروفيسور إكس في «إكس من»|الكابتن بيكارد في «ستار تريك»|«لوغان»','gb'],
['غاري أولدمان','أولدمان، جاري اولدمان','gb','m','أوسكار عن دور تشرشل في «الساعة الأكثر ظلمة»|سيريوس بلاك في «هاري بوتر»|المفوض غوردن في «فارس الظلام»','gb'],
['توم هاردي','هاردي','gb','m','«فينوم»|«بين» في «صعود فارس الظلام»|«ماد ماكس: طريق الغضب»','gb'],
['إدريس إلبا','إلبا، ادريس البا','gb','m','مسلسل «لوثر»|هايمدال في «ثور»|«وحوش بلا وطن»','gb'],
['هنري كافيل','كافيل','gb','m','سوبرمان في «رجل من فولاذ»|مسلسل «الساحر» (ذا ويتشر)|«المهمة المستحيلة: السقوط»','gb'],
['توم هيدلستون','هيدلستون','gb','m','لوكي في أفلام مارفل|مسلسل «مدير الليل»|«كونغ: جزيرة الجمجمة»','gb'],
['إيدي ريدماين','ريدماين، ادي ريدمين','gb','m','أوسكار عن دور ستيفن هوكينغ في «نظرية كل شيء»|نيوت سكاماندر في «الوحوش المذهلة»|«البؤساء»','gb'],
['روبرت باتينسون','باتينسون','gb','m','إدوارد في «الشفق»|«باتمان» 2022|سيدريك ديغوري في «هاري بوتر»','gb'],
['دانيال كالويا','كالويا','gb','m','«اهرب» (غيت أوت)|أوسكار عن «يهوذا والمسيح الأسود»|«النمر الأسود»','gb'],
['جون بوييغا','بوييغا، جون بوييجا','gb','m','فين في «حرب النجوم»|«الهجوم على المبنى»|«حافة المحيط: الانتفاضة»','gb'],
['مارتن فريمان','مارتن','gb','m','بيلبو في «الهوبيت»|واطسون في مسلسل «شيرلوك»|«المكتب» النسخة البريطانية','gb'],
['شون كونري','كونري','gb','m','أول من أدّى جيمس بوند في السينما|«الصخرة»|والد إنديانا جونز في «الحملة الأخيرة»','gb'],
['آلان ريكمان','ريكمان، الان ريكمان','gb','m','سيفيروس سنيب في «هاري بوتر»|هانز غروبر في «داي هارد»|«الحب في الواقع»','gb'],
['رالف فاينز','فاينز، ريف فاينز','gb','m','فولدمورت في «هاري بوتر»|«قائمة شندلر»|«فندق بودابست الكبير»','gb'],
['تارون إيغرتون','إيغرتون، تارون اجرتون','gb','m','«كينغزمان»|إلتون جون في «روكيتمان»|«تتريس»','gb'],
['ديف باتيل','باتيل','gb','m','«المليونير المتشرد»|«الأسد» (لايون)|«رجل القرد» مخرجًا وبطلًا','gb'],
['أندرو غارفيلد','غارفيلد، اندرو جارفيلد','gb','m','«الرجل العنكبوت المذهل»|«هاكسو ريدج»|«الشبكة الاجتماعية»','gb'],
['جيمس ماكافوي','ماكافوي','gb','m','البروفيسور إكس الشاب في «إكس من»|«انقسام» (سبليت)|السيد تومنوس في «نارنيا»','gb'],
['بن كينغسلي','كينغسلي، بن كينجسلي','gb','m','أوسكار عن «غاندي»|«قائمة شندلر»|الماندرين في «الرجل الحديدي 3»','gb'],
['هيلين ميرين','ميرين','gb','f','أوسكار عن «الملكة»|سلسلة «السرعة والغضب»|«ريد» (RED)','gb'],
['جودي دنش','دنش','gb','f','«إم» رئيسة جيمس بوند|أوسكار عن «شكسبير عاشقًا»|«فيلومينا»','gb'],
['ماغي سميث','ماجي سميث','gb','f','البروفيسورة ماكغونغال في «هاري بوتر»|«داونتون آبي»|«الأخت تتصرف»','gb'],
['إيميلي بلانت','بلانت، اميلي بلانت','gb','f','«الشيطان يرتدي برادا»|«مكان هادئ»|«ماري بوبينز تعود»','gb'],
['فلورنس بيو','بيو، فلورنس بيوغ','gb','f','«نساء صغيرات»|«ميدسومر»|يلينا في «الأرملة السوداء»','gb'],
['ميلي بوبي براون','ميلي بوبي','gb','f','إيليفن في «أشياء غريبة»|«إينولا هولمز»|«دامسل»','gb'],
['إميليا كلارك','كلارك، اميليا كلارك','gb','f','دينيريس في «صراع العروش»|«أنا قبلك»|سارة كونور في «المبيد: جينيسيس»','gb'],
['هيلينا بونهام كارتر','بونهام كارتر','gb','f','بيلاتريكس في «هاري بوتر»|«خطاب الملك»|«نادي القتال»','gb'],
['أوليفيا كولمان','كولمان، اوليفيا كولمان','gb','f','أوسكار عن «المفضلة»|الملكة إليزابيث في «التاج»|«ونكا»','gb'],
['ريتشل وايز','وايز، راشيل وايز','gb','f','«المومياء»|أوسكار عن «البستاني الوفي»|«المفضلة»','gb'],
['ديزي ريدلي','ريدلي، دايزي ريدلي','gb','f','راي في «حرب النجوم»|«جريمة في قطار الشرق السريع»|«الأولاد في القارب»','gb'],
['ريان غوسلينغ','غوسلينغ، رايان جوسلينج','ot','m','«لا لا لاند»|كين في «باربي»|«درايف»','ca'],
['مايكل جيه فوكس','مايكل جي فوكس','ot','m','«العودة إلى المستقبل»|«تين وولف»|مصاب بمرض باركنسون ويدعم أبحاثه','ca'],
['سيث روغن','روغن، سيث روجن','ot','m','«حامل» (نوكد أب)|«المقابلة»|صوت «بومبا» في «الأسد الملك» 2019','ca'],
['ريتشل مكآدامز','مكآدامز، راشيل ماك ادامز','ot','f','«المفكرة» (ذا نوت بوك)|«فتيات لئيمات»|«سبوتلايت»','ca'],
['ساندرا أوه','ساندرا اوه','ot','f','«غريز أناتومي»|«قتل إيف»|صوت الأم في «الاحمرار» (تيرنينغ ريد)','ca'],
['كيت بلانشيت','بلانشيت','ot','f','غالادريل في «سيد الخواتم»|أوسكار عن «الياسمين الأزرق»|«إليزابيث»','au'],
['هيث ليدجر','ليدجر','ot','m','الجوكر في «فارس الظلام»|«جبل بروكباك»|«10 أشياء أكرهها فيك»','au'],
['راسل كرو','كرو','ot','m','«المصارع»|«عقل جميل»|جافير في «البؤساء»','nz'],
['جيفري راش','راش','ot','m','أوسكار عن «شاين»|باربوسا في «قراصنة الكاريبي»|«خطاب الملك»','au'],
['إريك بانا','بانا، اريك بانا','ot','m','«هالك» 2003|هكتور في «طروادة»|«ميونخ»','au'],
['ناعومي واتس','واتس، نعومي واتس','ot','f','«الحلقة» (ذا رينغ)|«كينغ كونغ» 2005|«المستحيل»','au'],
['تايكا وايتيتي','وايتيتي','ot','m','أخرج «جوجو رابيت» ومثّل فيه دور هتلر|أخرج «ثور: راغناروك»|صوت «كورغ» في أفلام ثور','nz'],
['كارل أوربان','أوربان، كارل اوربان','ot','m','إيومر في «سيد الخواتم»|بيلي بوتشر في «الأولاد» (ذا بويز)|مكوي في «ستار تريك»','nz'],
['دونالد ساذرلاند','دونالد','ot','m','الرئيس سنو في «ألعاب الجوع»|«ماش»|والد الممثل كيفر ساذرلاند','ca'],
['مايك مايرز','مايرز','ot','m','«أوستن باورز»|صوت «شريك»|«عالم واين»','ca'],
['تشارليز ثيرون','ثيرون، شارليز ثيرون','ot','f','فوريوسا في «ماد ماكس: طريق الغضب»|أوسكار عن «الوحش» (مونستر)|«الشقراء الذرية»','za'],
['سلمى حايك','حايك','ot','f','«فريدا»|«من الغسق حتى الفجر»|«الأبديون»','mx'],
['لوبيتا نيونغو','نيونغو، لوبيتا','ot','f','أوسكار عن «12 عامًا من العبودية»|ناكيا في «النمر الأسود»|«نحن» (أس)','ke']
].map(([a,alt,c,g,k,f])=>({a,alt,c,g,f,kw:k.split('|'),qt:g=='f'?'من هذه الممثلة؟':'من هذا الممثل؟',ph:1}));
QW.forEach(q=>{const c=QC.find(x=>x.f==q.f);if(c){q.fl=c.flag;q.cn=c.cty}});
const CW=[['all','الكل'],['noimg','بانتظار صورة'],['us','أمريكا'],['gb','بريطانيا'],['ot','دول أخرى']];
att('west',()=>{const IM=KHAMMIN_DATA.IMG_w;QW.forEach((q,i)=>{if(IM[i])q.img=IM[i]})});
/* ============ الكائنات البحرية ============ */
// أضف الجديد في آخر القائمة دائمًا: الصور في data/sea.js مربوطة بالترتيب
const QS=[
['سمكة المهرج','المهرج، نيمو','fish'],
['القرش الأبيض','سمكة القرش الأبيض، القرش الأبيض الكبير، القرش','fish'],
['القرش المطرقة','قرش المطرقة، أبو مطرقة','fish'],
['القرش الحوتي','قرش الحوت، الحوت القرش، اللخمة الحوتية','fish'],
['اللخمة','الراي اللاسع، سمكة الراي، الرقيطة','fish'],
['شيطان البحر','المانتا، سمكة المانتا، الراي العملاق','fish'],
['حصان البحر','فرس البحر','fish'],
['السمكة المنتفخة','سمكة البالون، سمكة الفوغو، المنتفخة','fish'],
['سمكة أبو سيف','أبو سيف، سمكة السيف','fish'],
['التونة','سمكة التونة، التونا','fish'],
['الباراكودا','باراكودا، الجد','fish'],
['الموراي','ثعبان الموراي، الحنكليس، أنقليس الموراي','fish'],
['سمكة أبو الشص','السمكة الصيادة، أبو الشص، أبو شص','fish'],
['سمكة الأسد','السمكة الأسد، سمكة الديك','fish'],
['الهامور','سمك الهامور، هامور','fish'],
['سمكة الشمس','سمكة القمر، الشمس','fish'],
['السمكة الطائرة','سمكة طائرة، الطائرة','fish'],
['سمكة الببغاء','الببغاء، سمك الببغاء، الحريد','fish'],
['الحوت الأزرق','الحوت الازرق','mam'],
['الحوت الأحدب','الحوت الاحدب، أبو سنام','mam'],
['الحوت القاتل','الأوركا، اوركا، الحوت السفاح','mam'],
['الدلفين','دلفين، الدولفين، الدلفين قاروري الأنف','mam'],
['حوت العنبر','العنبر، حوت المني','mam'],
['كركدن البحر','الناروال، ناروال، حريش البحر','mam'],
['الحوت الأبيض','البيلوغا، بيلوغا، البيلوجا','mam'],
['الفظ','فظ، حصان البحر الثلجي','mam'],
['ثعلب البحر','قضاعة البحر، ثعالب البحر','mam'],
['الأطوم','عروس البحر، بقرة البحر','mam'],
['الفقمة','فقمة، عجل البحر','mam'],
['أسد البحر','اسد البحر، أسود البحر','mam'],
['البطريق','بطريق، البطريق الإمبراطور','rep'],
['السلحفاة البحرية','السلحفاة الخضراء، سلحفاة بحرية، الحمسة','rep'],
['ثعبان البحر','أفعى البحر، الحية البحرية','rep'],
['الإغوانا البحرية','الإغوانا، إغوانا بحرية','rep'],
['الأخطبوط','أخطبوط، الاخطبوط','inv'],
['الحبار','حبار، الكاليماري، السبيط','inv'],
['السبيدج','الحبار الشائع، السيبيا، الخثاق','inv'],
['قنديل البحر','قنديل، الدعموص','inv'],
['نجم البحر','نجمة البحر، النجم البحري','inv'],
['قنفذ البحر','قنفذ بحري، القنفذ','inv'],
['خيار البحر','خيار بحري','inv'],
['الكركند','جراد البحر، لوبستر، الاستاكوزا','inv'],
['السلطعون','سرطان البحر، القبقب، الكابوريا، القبقوب','inv'],
['السلطعون الناسك','السرطان الناسك، الناسك','inv'],
['الروبيان','الجمبري، الربيان، قريدس','inv'],
['الجمبري السرعوف','السرعوف البحري، قريدس السرعوف','inv'],
['المرجان','الشعاب المرجانية، مرجان','inv'],
['شقائق النعمان البحرية','شقيقة النعمان البحرية، شقائق النعمان','inv'],
['النوتي','النوتيلوس، نوتيلوس','inv'],
['المحار','محار اللؤلؤ، محارة اللؤلؤ، المحارة','inv']
].map(([a,alt,c])=>({a,alt,c,qt:'ما هذا الكائن البحري؟',ph:1}));
const CS=[['all','الكل'],['noimg','بانتظار صورة'],['fish','أسماك'],['mam','ثدييات بحرية'],['rep','زواحف وطيور بحرية'],['inv','لافقاريات']];
att('sea',()=>{const IM=KHAMMIN_DATA.IMG_s;QS.forEach((q,i)=>{if(IM[i])q.img=IM[i]})});
/* ============ القسم الثالث: صورها في مجلدات images/<مجلد اللعبة>/ باسم الإجابة ============ */
// لإضافة صورة أو تبديلها: ضع الملف في المجلد باسم الإجابة تمامًا، مثل images/cartoons/سندباد.jpg (jpg أو png أو webp)
// [الإجابة، إجابات أخرى مقبولة مفصولة بـ «،»، التصنيف، تلميحات مفصولة بـ |]
const QK=[
['عدنان','عدنان ولينا','ar','«عدنان ولينا»|يعيش على جزيرة بعد حرب مدمّرة|صديقه عبسي'],
['لينا','','ar','«عدنان ولينا»|تملك قدرة التخاطر|خطفتها مدينة إندستريا'],
['سندباد','السندباد، السندباد البحري','ar','بحّار صاحب مغامرات|يرافقه الطائر ياسمينة|«مغامرات سندباد»'],
['ساندي بل','ساندي','ar','فتاة اسكتلندية شقراء|تحلم بأن تصبح صحفية|عاشت في قرية مع أبيها'],
['سالي','','ar','يتيمة تعمل خادمة في مدرسة داخلية|مديرة المدرسة الآنسة منشن|صديقتها بيكي'],
['ريمي','','ar','صبي يتجوّل مع فرقة السيد فيتاليس|كلبه كابي|يبحث عن أمه'],
['هايدي','','ar','تعيش مع جدها في جبال الألب|صديقها بيتر راعي الماعز|صديقتها كلارا'],
['فلونة','','ar','عائلتها نجت من غرق سفينة|عاشت على جزيرة مهجورة|عن قصة «عائلة روبنسون السويسرية»'],
['ماوكلي','موغلي، فتى الأدغال','ar','فتى ربّته الذئاب|صديقه الدب بالو|عدوه النمر شيرخان'],
['كابتن ماجد','ماجد،تسوباسا،كابتن تسوباسا','ar','لاعب كرة قدم رقمه 10|حلمه الفوز بكأس العالم|منافسه بسام'],
['النمر المقنع','تايجر ماسك،تايغر ماسك','ar','مصارع يرتدي قناع نمر|يحارب منظمة عرين النمور|نشأ في دار أيتام'],
['بكار','','ar','كرتون مصري من النوبة|عنزته رشيدة|كان يُعرض في رمضان'],
['بوجي','بوجي وطمطم','ar','«بوجي وطمطم»|من أشهر العرائس المصرية|كان يُعرض في رمضان'],
['أم سعيد','ام سعيد، فريج','ar','من مسلسل «فريج» الإماراتي|جدة إماراتية بالبرقع|صديقاتها أم خماس وأم سلوم وأم علاوي'],
['جريندايزر','غريندايزر، جرندايزر، كريندايزر،غرندايزر،دايسكي،دوق فليد','an','روبوت يقوده دوق فليد|يحارب قوات فيغا|من أشهر الدبلجات العربية'],
['ناروتو','ناروتو أوزوماكي','an','نينجا من قرية الورق|بداخله الثعلب ذو التسعة ذيول|حلمه أن يصبح هوكاغي'],
['لوفي','مونكي دي لوفي، لوفى','an','صاحب قبعة القش|جسمه مطاطي|يريد أن يصبح ملك القراصنة'],
['غوكو','جوكو، سون غوكو،قوكو،كاكاروت','an','محارب سايان|«دراغون بول»|ضربته كاميهاميها'],
['المحقق كونان','كونان،كونان إدوغاوا،شينتشي','an','طالب تحوّل جسمه لطفل|اسمه الحقيقي شينيتشي كودو|يحل الجرائم بنظارته وساعته'],
['بيكاتشو','بيكاتشوو','an','بوكيمون كهربائي أصفر|رفيق آش|يقول «بيكا بيكا»'],
['توتورو','جاري توتورو','an','من استوديو جيبلي|مخلوق غابة رمادي ضخم|يركب حافلة على شكل قطة'],
['دورايمون','دوريمون،القط دورايمون','an','قط آلي من المستقبل|عنده جيب سحري|صديقه نوبيتا'],
['سيلور مون','سيلورمون، بحّارة القمر','an','محاربة بزي بحّار|اسمها أوساغي|تقاتل باسم القمر'],
['تانجيرو','تانجيرو كامادو','an','«قاتل الشياطين»|أخته نيزوكو تحوّلت لشيطان|ندبة على جبينه'],
['إيرين','ايرين ييغر، إيرين ييغر، إرين','an','«هجوم العمالقة»|يتحول إلى عملاق|صديقته ميكاسا'],
['ميكي ماوس','ميكي','dp','فأر ديزني الأشهر|صديقته ميني|ظهر لأول مرة عام 1928'],
['دونالد داك','دونالد، البطوط،بطوط،دونالد دك','dp','بطة ببدلة بحّار|صوته غير مفهوم|أبناء أخيه سوسو ولولو وتوتو'],
['سيمبا','سمبا،الملك الأسد','dp','«الأسد الملك»|ابن موفاسا|عمه سكار'],
['علاء الدين','علاء الدين والمصباح السحري','dp','يملك المصباح السحري|يحب الأميرة ياسمين|قرده أبو'],
['الجني','جني المصباح، جني علاء الدين','dp','يخرج من المصباح|يحقق ثلاث أمنيات|لونه أزرق'],
['إلسا','السا،ملكة الثلج','dp','«ملكة الثلج»|تتحكم بالجليد|أختها آنا'],
['موانا','فايانا','dp','ابنة زعيم جزيرة|تبحر عبر المحيط|يرافقها نصف الإله ماوي'],
['ستيتش','ستيج، ليلو وستيتش','dp','كائن فضائي أزرق|صديقته ليلو|التجربة رقم 626'],
['وودي','الشريف وودي','dp','«حكاية لعبة»|دمية راعي بقر|صاحبه آندي'],
['باز يطير','باز، باز لايتيير','dp','رائد فضاء لعبة|«إلى اللانهاية وما بعدها»|«حكاية لعبة»'],
['نيمو','السمكة نيمو','dp','سمكة مهرج صغيرة|زعنفته صغيرة|يبحث عنه أبوه مارلن'],
['ماكوين','لايتنينغ ماكوين، البرق ماكوين،لايتنينج ماكوين','dp','سيارة سباق حمراء|رقمه 95|من فيلم «سيارات»'],
['والي','وول-إي، وول إي، وولي','dp','روبوت ينظّف الأرض|يحب الروبوت إيف|من بيكسار'],
['سولي','سالي الوحش،شلبي،شلبي سولوفان،سوليفان،سولوفان','dp','وحش أزرق كبير بنقاط بنفسجية|«شركة المرعبين المحدودة»|صديقه مايك'],
['توم','القط توم','gl','قط رمادي|يطارد الفأر دائمًا|«توم وجيري»'],
['جيري','الفأر جيري','gl','فأر بني صغير|يهرب من القط دائمًا|«توم وجيري»'],
['سبونج بوب','سبونج، سبونج بوب سكوير بانتس،سبونجبوب','gl','إسفنجة صفراء|يعمل في مطعم السلطعون|صديقه باتريك'],
['باغز باني','بغز باني، الأرنب بغز،باجز باني،بقز باني','gl','أرنب «لوني تونز»|يقول «ماذا يجري يا دكتور؟»|يأكل الجزر'],
['سكوبي دو','سكوبي،سكوبي دوو','gl','كلب يحل الألغاز|يحب البسكويت|صديقه شاغي'],
['هومر سمبسون','هومر،عمر،عمر شمشون،هومر سيمبسون','gl','أب عائلة سمبسون|يحب الدونات|يعمل في محطة نووية'],
['شريك','شرك','gl','غول أخضر|صديقه الحمار|زوجته فيونا'],
['باباي','بوباي، باباي البحار','gl','بحّار|يأكل السبانخ فيصبح قويًا|حبيبته زيتونة'],
['النمر الوردي','الفهد الوردي','gl','نمر وردي لا يتكلم|موسيقاه من أشهر الألحان|أصله من مقدمة فيلم'],
['بابا سنفور','السنافر، سنفور','gl','قائد السنافر|ملابسه حمراء|عدوه شرشبيل'],
['بو','كونغ فو باندا، الباندا بو،بو الباندا','gl','باندا يتعلّم الكونغ فو|«كونغ فو باندا»|معلّمه شيفو'],
['طمطم','','ar','أخت بوجي|دمية من عرائس الماريونيت|فوازير رمضان المصرية'],
['أم خماس','','ar','من مسلسل «فريج»|جارة أم سعيد|كرتون إماراتي'],
['مازنجر','مازنجر زد','ar','روبوت عملاق|يقوده كوجي|سبق جريندايزر'],
['توم سوير','مغامرات توم سوير','ar','فتى مغامر من قرية على نهر المسيسيبي|صديقه هاكلبري فين|من رواية مارك توين'],
['نيلز','مغامرات نيلز،نيلز هولغرسون','ar','فتى صار صغيرًا جدًا|يطير على ظهر إوزة|رواية سويدية'],
['زينة','مايا،النحلة زينة،النحلة مايا','ar','نحلة صغيرة شقراء تحب المغامرة|تطير في الحقول مع صديقها الكسول|كرتون ياباني قديم عن النحل'],
['نحول','ويلي،النحلة نحول','ar','نحلة كسولة تحب الأكل والنوم|صديق النحلة الشقراء المغامرة|كرتون ياباني قديم عن النحل'],
['بشار','هاتش،هتش،النحلة بشار','ar','نحلة صغيرة تبحث عن أمها|تتنقل بين الحشرات وتواجه الدبابير|كرتون ياباني قديم عن النحل'],
['بل','بيل،الكلبة بل','ar','كلبة بيضاء ضخمة من جبال البرانس|يطاردها الناس ظلمًا|صديقة صبي صغير يبحث عن أمه'],
['سبستيان','سباستيان،سيباستيان','ar','صبي صغير يبحث عن أمه|صديقته كلبة بيضاء ضخمة|يعيش في جبال البرانس'],
['زورو','زورو المقنع','ar','فارس مقنّع بالأسود|يرسم حرف Z بسيفه|يدافع عن الفقراء'],
['بينوكيو','بينوكيو الخشبي','ar','دمية خشبية|يطول أنفه إذا كذب|صنعه جيبيتو'],
['الأميرة ياقوت','ياقوت','ar','أميرة تتنكّر في زي فارس|سيف وقبعة بريشة|من أعمال أوسامو تيزوكا'],
['جودي','صاحب الظل الطويل،جودي أبوت','ar','يتيمة في ميتم|تكتب رسائل لمتبرّع مجهول|«صاحب الظل الطويل»'],
['الكابتن رابح','رابح','ar','كابتن فريق كرة قدم مدرسي|كرتون ياباني مدبلج|فريق ضعيف يصير بطلًا'],
['ساسكي','ساسكي أوتشيها','an','من «ناروتو»|آخر عشيرة أوتشيها|عين الشارينغان'],
['كاكاشي','كاكاشي هاتاكي','an','معلّم ناروتو|يغطي نصف وجهه|يقرأ كتابًا برتقاليًا'],
['فيجيتا','فيجيتا،بيجيتا','an','أمير السايان|منافس غوكو|من «دراغون بول»'],
['ليفاي','ليفاي أكرمان','an','من «هجوم العمالقة»|أقوى جندي في البشرية|يحب النظافة'],
['نيزوكو','نيزوكو كامادو','an','أخت تانجيرو|تحمل قطعة خيزران في فمها|تحوّلت إلى شيطانة'],
['ميكاسا','ميكاسا أكرمان','an','من «هجوم العمالقة»|ترتدي وشاحًا أحمر|تحمي إيرين'],
['تشوبر','توني توني تشوبر،شوبر','an','من «ون بيس»|رنّة بأنف أزرق|طبيب طاقم لوفي'],
['إيتاتشي','إيتاتشي أوتشيها','an','أخو ساسكي الأكبر|عضو منظمة الأكاتسوكي|من «ناروتو»'],
['ديكو','إيزوكو ميدوريا، ميدوريا،ديكو ميدوريا','an','من «أكاديميتي للأبطال»|وُلد بلا قوة خارقة|ورث قوة «ون فور أول»'],
['سايتاما','ون بنش مان','an','بطل أصلع|يهزم أي عدو بلكمة واحدة|«ون بنش مان»'],
['غون','غون فريكس،قون','an','من «القناص» هنتر × هنتر|يبحث عن أبيه|صديقه كيلوا'],
['شين شان','شين تشان،شين','an','طفل مشاغب في الخامسة|كرتون ياباني كوميدي|حواجب كثيفة'],
['هامتارو','الهامستر هامتارو','an','هامستر صغير|يعيش مع فتاة اسمها لورا|يحب بذور عباد الشمس'],
['ميني ماوس','ميني،ميني ماوسي','dp','صديقة ميكي|فستان منقّط وفيونكة|فأرة'],
['غوفي','جوفي،بندق،قوفي','dp','كلب طويل أخرق|صديق ميكي ودونالد|ضحكته مشهورة'],
['بلوتو','الكلب بلوتو','dp','كلب ميكي ماوس|لونه أصفر|لا يتكلم'],
['سندريلا','ساندريلا','dp','فقدت حذاءها الزجاجي|عند منتصف الليل|زوجة الأب القاسية'],
['بياض الثلج','سنو وايت،سنووايت','dp','التفاحة المسمومة|الأقزام السبعة|«يا مرآتي يا مرآتي»'],
['آرييل','حورية البحر الصغيرة،أريل،عروس البحر،الحورية الصغيرة','dp','حورية بحر|شعر أحمر|بادلت صوتها بساقين'],
['ياسمين','الأميرة ياسمين','dp','أميرة أغرابة|صديقها علاء الدين|نمرها راجا'],
['مولان','هوا مولان','dp','تنكّرت في زي رجل|حاربت بدل أبيها|معها تنين صغير'],
['رابونزل','ربونزل،ريبونزل،رابونزيل','dp','شعر ذهبي طويل جدًا|عاشت في برج|«تانغلد»'],
['أولاف','رجل الثلج','dp','رجل ثلج يتكلم|يحب الأحضان الدافئة|من «ملكة الثلج»'],
['مايك وازوفسكي','مايك،مارد،شوشني','dp','وحش أخضر بعين واحدة|صديق سولي|«شركة المرعبين المحدودة»'],
['دوري','السمكة دوري','dp','سمكة زرقاء|تنسى بسرعة|صديقة نيمو'],
['السيد الخارق','مستر إنكريدبل،مستر انكريدبل،مستر إنكريبدبل','dp','أب لعائلة أبطال خارقين|قوة جسدية هائلة|«الخارقون»'],
['باتريك','باتريك ستار،بسيط','gl','نجم بحر وردي|صديق سبونج بوب|يعيش تحت صخرة'],
['تويتي','العصفور تويتي','gl','عصفور أصفر صغير|القط سيلفستر يطارده|«رأيت قطة!»'],
['سيلفستر','سلفستر،القط سيلفستر','gl','قط أسود وأبيض|يطارد تويتي|يتلعثم في الكلام'],
['دافي داك','دافي،البطة دافي،دافي دك','gl','بطة سوداء|صديق ومنافس باغز باني|«لوني تونز»'],
['فريد فلينستون','فريد،فريد فلنستون','gl','رجل من العصر الحجري|«يابا دابا دو»|عائلة فلينستون'],
['بارت سمبسون','بارت،بدر،بدر شمشون،بارت سيمبسون','gl','ابن هومر|يتزلّج على لوح|شعره مثل الأشواك'],
['شرشبيل','','gl','ساحر شرير|يطارد السنافر|قطه هرهور'],
['كاسبر','الشبح كاسبر','gl','شبح أبيض لطيف|يريد أصدقاء|«الشبح الودود»'],
['ماشا','ماشا والدب','gl','طفلة روسية مشاغبة|صديقها دب كبير|منديل على رأسها'],
['غارفيلد','جارفيلد،قارفيلد،القط غارفيلد','gl','قط برتقالي كسول|يحب اللازانيا|يكره أيام الاثنين'],
['سنوبي','الكلب سنوبي','gl','كلب أبيض يحلم بالطيران|ينام على سطح بيته|صاحبه تشارلي براون'],
['تان تان','تن تن،تنتن','gl','صحفي شاب بخصلة شعر مرفوعة|كلبه ميلو|قصص مصورة بلجيكية'],
['كاليميرو','كالميرو،كاليمرو','gl','كتكوت أسود صغير|يلبس نصف قشرة بيضته على رأسه|«هذا ظلم!»'],
['كارميلا','بريسيلا،كرميلا','gl','كتكوتة بفستان وردي وشريطة|صديقة كاليميرو المقرّبة|تدافع عنه دائمًا']
].map(([a,alt,c,k])=>({a,alt,c,kw:k.split('|'),qt:'من هذه الشخصية الكرتونية؟',ph:1}));
const CK=[['all','الكل'],['noimg','بانتظار صورة'],['ar','كرتون عربي قديم'],['an','أنمي'],['dp','ديزني وبيكسار'],['gl','كرتون عالمي']];
const QP=[
['الرسالة','فيلم الرسالة،The Message،ذا مسج،ذا ماسج','ac','إخراج مصطفى العقاد|عبدالله غيث في دور حمزة|صُوّر بنسختين عربية وإنجليزية'],
['عمر المختار','أسد الصحراء،Lion of the Desert،Omar Mukhtar،Omar Al Mukhtar،لاين اوف ذا ديزرت','ac','إخراج مصطفى العقاد|أنتوني كوين بطلًا|عن المقاومة الليبية'],
['الناصر صلاح الدين','صلاح الدين،Saladin،Saladin the Victorious،El Naser Salah El Dine،Al Nasser Salah Al Din،صلادين','ac','أحمد مظهر|إخراج يوسف شاهين|تحرير القدس'],
['الكيت كات','الكيت كات،Kit Kat،El Kit Kat','ac','محمود عبد العزيز في دور الشيخ حسني|شيخ كفيف يقود دراجة|إخراج داود عبد السيد'],
['الإرهاب والكباب','الارهاب والكباب،Terrorism and Kebab،Terrorism and Kebabs،El Erhab wal Kabab،تيروريزم اند كباب','ac','عادل إمام|مجمّع التحرير|إخراج شريف عرفة'],
['المصير','Destiny،Al Massir،El Masir،Le Destin،ديستني','ac','إخراج يوسف شاهين|عن ابن رشد|نور الشريف'],
['صعيدي في الجامعة الأمريكية','صعيدي في الجامعة الامريكية،Saidi in the American University،Saeedi fel Gamaa el Amrekeia،An Upper Egyptian at the American University','ac','محمد هنيدي|منى زكي وأحمد السقا|1998'],
['باب الحديد','Cairo Station،Bab El Hadid،كايرو ستيشن','ac','يوسف شاهين ممثلًا ومخرجًا|محطة القطار في القاهرة|هند رستم'],
['الأرض','الارض،The Land،Al Ard،El Ard','ac','إخراج يوسف شاهين|محمود المليجي في دور محمد أبو سويلم|عن رواية عبد الرحمن الشرقاوي'],
['شيء من الخوف','شي من الخوف،Something of Fear،A Taste of Fear،Shey Min El Khof،Shei Min El Khouf','ac','«جواز عتريس من فؤادة باطل»|شادية ومحمود مرسي|1969'],
['الزوجة الثانية','The Second Wife،El Zawga El Tania،ذا سكند وايف','ac','سعاد حسني وشكري سرحان|العمدة عتمان|إخراج صلاح أبو سيف'],
['أبي فوق الشجرة','ابي فوق الشجره،My Father Is Up the Tree،My Father Up the Tree،Abi Fawq El Shagara،Abi Foq El Shagara','ac','عبد الحليم حافظ|نادية لطفي وميرفت أمين|1969'],
['إسماعيلية رايح جاي','اسماعيلية رايح جاي،Ismailia Back and Forth،Ismailia Rayeh Gay','ac','محمد فؤاد|بداية شهرة محمد هنيدي|1997'],
['اللمبي','El Limby،El Lembi،Al Limbi،Limby،ليمبي','am','محمد سعد|شخصية خرجت من فيلم «الناظر»|2002'],
['عمارة يعقوبيان','The Yacoubian Building،Yacoubian Building،Omaret Yacoubian،ذا يعقوبيان بلدنق','am','عن رواية علاء الأسواني|عادل إمام ونور الشريف|2006'],
['الفيل الأزرق','الفيل الازرق،The Blue Elephant،Blue Elephant،El Feel El Azraq،ذا بلو اليفنت،بلو اليفنت','am','كريم عبد العزيز|عن رواية أحمد مراد|مستشفى العباسية'],
['وجدة','Wadjda،Wajda','am','أول فيلم صُوّر كاملًا في السعودية|بنت تحلم بدراجة|إخراج هيفاء المنصور'],
['ذيب','Theeb،Dheeb،ثيب','am','فيلم أردني|ترشّح للأوسكار|صبي بدوي في صحراء الحجاز'],
['كفرناحوم','كفر ناحوم،Capernaum،Capharnaum،كابيرنوم،كابرناوم','am','إخراج نادين لبكي|طفل يقاضي والديه|ترشّح للأوسكار'],
['هلأ لوين','هلا لوين،وهلأ لوين،Where Do We Go Now،Hala2 Lawen،Halla Lawein،وير دو وي قو ناو','am','إخراج نادين لبكي|نساء قرية لبنانية|2011'],
['سكر بنات','Caramel،Sukkar Banat،كراميل','am','إخراج نادين لبكي|صالون تجميل في بيروت|2007'],
['الجزيرة','The Island،El Gezira،El Gezirah','am','أحمد السقا في دور منصور الحفني|الصعيد|2007'],
['الممر','The Passage،El Mamar،El Mamarr،ذا باسج','am','أحمد عز|حرب الاستنزاف|2019'],
['كيرة والجن','كيره والجن،Kira and the Jinn،Kira and El Gin،Kira wel Gin،Kira & El Gin','am','كريم عبد العزيز وأحمد عز|ثورة 1919|عن رواية أحمد مراد'],
['ولاد رزق','اولاد رزق،Welad Rizk،Sons of Rizk،Wlad Rizk','am','أحمد عز|أربعة إخوة|2015'],
['العراب','الأب الروحي،The Godfather،Godfather،ذا قود فاذر،قودفاذر،جودفاذر','wc','مارلون براندو|عائلة كورليوني|1972'],
['تايتانيك','تيتانيك،Titanic','wc','ليوناردو دي كابريو وكيت وينسلت|سفينة تصطدم بجبل جليد|1997'],
['حرب النجوم','ستار وورز،Star Wars،ستار وارز','wc','دارث فيدر|«لتكن القوة معك»|1977'],
['الفك المفترس','الفك،Jaws،جوز،جاوز','wc','سمكة قرش|إخراج ستيفن سبيلبرغ|1975'],
['العودة إلى المستقبل','العودة الى المستقبل،Back to the Future،باك تو ذا فيوتشر','wc','آلة زمن في سيارة|مارتي ودوك|1985'],
['ذهب مع الريح','Gone with the Wind،قون ويذ ذا ويند','wc','سكارليت أوهارا|الحرب الأهلية الأمريكية|1939'],
['الخلاص من شاوشانك','شاوشانك،الخلاص من شوشانك،The Shawshank Redemption،Shawshank Redemption،Shawshank،ذا شوشانك ريدمبشن','wc','قصة سجين|مورغان فريمان|1994'],
['فورست غامب','فورست جامب،Forrest Gump،Forest Gump،فورست قمب،فورست جمب','wc','توم هانكس|«الحياة مثل علبة الشوكولاتة»|1994'],
['ماتريكس','المصفوفة،The Matrix،Matrix،ذا ماتريكس','wc','كيانو ريفز|الحبة الحمراء والحبة الزرقاء|1999'],
['وحيد في المنزل','هوم ألون،هوم الون،Home Alone','wc','طفل يحمي بيته من لصّين|ماكولي كولكن|عيد الميلاد'],
['إي تي','اي تي،الكائن الفضائي،E.T.،ET،E.T. the Extra-Terrestrial،ET the Extra Terrestrial','wc','كائن فضائي يريد العودة لبيته|دراجة تطير أمام القمر|إخراج سبيلبرغ 1982'],
['حديقة الديناصورات','الحديقة الجوراسية،جوراسيك بارك،Jurassic Park،جوراسك بارك','wc','ديناصورات مستنسخة|إخراج سبيلبرغ|1993'],
['المصارع','غلادييتر،جلادييتر،Gladiator،قلادييتر،قلادياتور','wm','راسل كرو|القائد ماكسيموس|روما القديمة'],
['فارس الظلام','باتمان،ذا دارك نايت،The Dark Knight،Dark Knight،Batman،دارك نايت،باتمان ذا دارك نايت','wm','باتمان|هيث ليدجر في دور الجوكر|2008'],
['استهلال','إنسبشن،انسبشن،البداية،Inception','wm','أحلام داخل أحلام|ليوناردو دي كابريو|إخراج كريستوفر نولان'],
['أفاتار','افاتار،Avatar','wm','كائنات زرقاء على كوكب باندورا|إخراج جيمس كاميرون|2009'],
['بين النجوم','إنترستيلار،انترستيلار،Interstellar','wm','رحلة عبر ثقب دودي|ماثيو ماكونهي|إخراج كريستوفر نولان'],
['المنتقمون','المنتقمون نهاية اللعبة،أفنجرز،افنجرز،The Avengers،Avengers،Avengers Endgame،ذا افنجرز','wm','ثانوس|أبطال مارفل|2019'],
['سيد الخواتم','سيد الخواتم عودة الملك،The Lord of the Rings،Lord of the Rings،LOTR،لورد اوف ذا رينقز،لورد اوف ذا رنقز','wm','فرودو|الخاتم الواحد|إخراج بيتر جاكسون'],
['هاري بوتر','هاري بوتر وحجر الفيلسوف،Harry Potter،Harry Potter and the Philosopher’s Stone،Harry Potter and the Sorcerer’s Stone','wm','ساحر بنظارة وندبة|مدرسة هوغوورتس|2001'],
['الجوكر','جوكر،Joker،The Joker،ذا جوكر','wm','واكين فينيكس|مدينة غوثام|2019'],
['أوبنهايمر','اوبنهايمر،Oppenheimer','wm','القنبلة الذرية|كيليان مورفي|إخراج كريستوفر نولان 2023'],
['قراصنة الكاريبي','قراصنة الكاريبى،Pirates of the Caribbean،بايرتس اوف ذا كاريبيان،بايرتس اوف ذا كاريبين','wm','جاك سبارو|جوني ديب|سفينة اللؤلؤة السوداء'],
['الطفيلي','باراسايت،Parasite','wm','فيلم كوري|أول فيلم غير ناطق بالإنجليزية يفوز بأوسكار أفضل فيلم|2019'],
['كثيب','ديون،الكثيب،Dune','wm','كوكب أراكيس الصحراوي|تيموثي شالاميه|الدودة الرملية العملاقة'],
['غزل البنات','Ghazal El Banat،The Flirtation of Girls','ac','نجيب الريحاني وليلى مراد|مدرّس لغة عربية فقير|1949'],
['ابن حميدو','Ibn Hamido،Ebn Hamido','ac','إسماعيل يس وعبد الفتاح القصري|«كلمتي متنزلش الأرض أبدًا»|1957'],
['إشاعة حب','اشاعة حب،Rumor of Love،Eshaet Hob،Esha’et Hob','ac','عمر الشريف وسعاد حسني|يوسف وهبي|1960'],
['دعاء الكروان','The Nightingale’s Prayer،Nightingale’s Prayer،Doaa El Karawan،ذا نايتنقيلز بريير','ac','فاتن حمامة|عن رواية طه حسين|1959'],
['رد قلبي','Rod Qalbi،Rudda Qalbi،Return My Heart،Rod Alby','ac','شكري سرحان ومريم فخر الدين|ثورة يوليو|1957'],
['الحرام','The Sin،El Haram،ذا سن','ac','فاتن حمامة|عمال التراحيل|عن قصة يوسف إدريس 1965'],
['بين القصرين','Palace Walk،Bein El Qasrein،Bein El Kasrein','ac','يحيى شاهين|السيد أحمد عبد الجواد|ثلاثية نجيب محفوظ'],
['البوسطجي','The Postman،El Bostagy،El Bostagi،ذا بوستمان','ac','شكري سرحان|ساعي بريد يقرأ الرسائل|قرية في الصعيد 1968'],
['خلي بالك من زوزو','Watch Out for Zouzou،Khally Balak Men Zouzou،Khali Balak Min Zouzou','ac','سعاد حسني|طالبة جامعية وأمها راقصة|1972'],
['الكرنك','Karnak،El Karnak،Al Karnak،كارناك','ac','سعاد حسني ونور الشريف|طلاب في المعتقل|عن رواية نجيب محفوظ 1975'],
['العار','The Shame،El Aar،Shame','ac','نور الشريف ومحمود عبد العزيز|تجارة مخدرات في البحر|1982'],
['البريء','The Innocent،El Baree،El Bary،ذا انوسنت','ac','أحمد زكي|جندي بسيط في معتقل|1986'],
['الناظر','الناظر صلاح الدين،El Nazer،El Nazir،The Headmaster','am','علاء ولي الدين|عاطف ابن الناظر|2000'],
['همام في أمستردام','همام في امستردام،Hammam in Amsterdam،Hamam in Amsterdam،Hammam fi Amsterdam','am','محمد هنيدي|شاب مصري في هولندا|1999'],
['تيتو','Tito','am','أحمد السقا|شاب تربّى في الإصلاحية|2004'],
['السفارة في العمارة','The Embassy in the Building،El Sefara fi El Emara،Embassy in the Building','am','عادل إمام|مهندس يعود من الخليج|2005'],
['عسل أسود','عسل اسود،Black Honey،Asal Eswed،Asal Aswad،بلاك هوني','am','أحمد حلمي|مصري عائد من أمريكا|2010'],
['زهايمر','الزهايمر،Alzheimer،Alzheimer’s','am','عادل إمام|أب يدّعي أبناؤه أنه مريض|2010'],
['هيبتا','هيبتا المحاضرة الأخيرة،Hepta،Hepta the Last Lecture،هبتا','am','ماجد الكدواني|محاضرة عن مراحل الحب السبع|2016'],
['الخلية','The Cell،El Khaleya،El Khalia،ذا سيل','am','أحمد عز|ضابط في مكافحة الإرهاب|2017'],
['حرب كرموز','The War of Karmouz،War of Karmouz،Harb Karmouz','am','أمير كرارة|قسم شرطة في الإسكندرية|أحداثه عام 1947'],
['قضية رقم 23','قضية رقم ٢٣،The Insult،Case Number 23،Case 23،ذا انسلت','am','فيلم لبناني|خلاف بسيط يصل للمحكمة|ترشّح للأوسكار 2018'],
['ستموت في العشرين','You Will Die at Twenty،You Will Die at 20،يو ويل داي ات توينتي','am','فيلم سوداني|نبوءة بموت طفل في العشرين|2019'],
['بركة يقابل بركة','Barakah Meets Barakah،Baraka Meets Baraka،بركة ميتس بركة','am','فيلم سعودي|موظف بلدية وفتاة مشهورة على إنستغرام|جدة 2016'],
['سطار','Sattar،Star','am','فيلم سعودي|مصارعة حرة|2023'],
['الساحر أوز','ساحر أوز،The Wizard of Oz،Wizard of Oz،ذا ويزرد اوف اوز','wc','دوروثي وحذاؤها الأحمر|طريق من الطوب الأصفر|1939'],
['كازابلانكا','الدار البيضاء،Casablanca','wc','همفري بوغارت|مقهى ريك|1942'],
['بن هور','Ben-Hur،Ben Hur','wc','تشارلتون هستون|سباق العربات الشهير|1959'],
['لورنس العرب','لورانس العرب،Lawrence of Arabia،لورنس اوف اريبيا','wc','بيتر أوتول|صحراء الجزيرة العربية|1962'],
['صوت الموسيقى','The Sound of Music،Sound of Music،ذا ساوند اوف ميوزك','wc','جولي أندروز|عائلة فون تراب|جبال النمسا 1965'],
['الطيب والشرس والقبيح','الطيب والشرس والقبيح،The Good the Bad and the Ugly،Good Bad and Ugly،ذا قود ذا باد اند ذا اقلي','wc','كلينت إيستوود|ويسترن ورعاة بقر|1966'],
['روكي','Rocky','wc','سيلفستر ستالون|ملاكم مغمور|درج متحف فيلادلفيا 1976'],
['إنديانا جونز','انديانا جونز،غزاة تابوت العهد المفقود،Indiana Jones،Raiders of the Lost Ark،Indiana Jones Raiders of the Lost Ark','wc','هاريسون فورد|عالم آثار بقبعة وسوط|1981'],
['المدمر','تيرميناتور،ترميناتور،The Terminator،Terminator،ذا ترميناتور','wc','أرنولد شوارزنيغر|روبوت من المستقبل|«سأعود» 1984'],
['صمت الحملان','The Silence of the Lambs،Silence of the Lambs،ذا سايلنس اوف ذا لامز،سايلنس اوف ذا لامبز','wc','أنتوني هوبكنز|الدكتور هانيبال ليكتر|1991'],
['قائمة شندلر','قائمة شيندلر،Schindler’s List،Schindlers List،شندلرز لست،شيندلرز ليست','wc','ليام نيسون|فيلم بالأبيض والأسود|1993'],
['خيال رخيص','بلب فيكشن،Pulp Fiction،بلب فكشن','wc','جون ترافولتا وصامويل جاكسون|إخراج كوينتن تارانتينو|1994'],
['الرجل العنكبوت','سبايدرمان،سبايدر مان،Spider-Man،Spiderman،Spider Man','wm','توبي ماغواير|عنكبوت مشع يلدغ طالبًا|2002'],
['السرعة والغضب','فاست آند فيوريس،سريع وغاضب،Fast and Furious،The Fast and the Furious،Fast & Furious،ذا فاست اند ذا فيوريس،فاست اند فيوريس','wm','فين ديزل وبول ووكر|سباقات سيارات في الشوارع|2001'],
['الفهد الأسود','بلاك بانثر،Black Panther','wm','تشادويك بوزمان|مملكة واكاندا|2018'],
['باربي','Barbie','wm','مارغو روبي|دمية تخرج إلى العالم الحقيقي|2023'],
['توب غان مافريك','توب غن،توب جن،Top Gun،Top Gun Maverick،Maverick،توب قن مافريك،توب قن','wm','توم كروز|طيار حربي|2022'],
['نادي القتال','نادي الشجار،Fight Club،فايت كلوب','wc','براد بيت وإدوارد نورتون|نادٍ سري للقتال وقاعدته الأولى ألّا تتكلم عنه|1999'],
['الرفاق الطيبون','الأصدقاء الطيبون،Goodfellas،Good Fellas،قود فيلاز،جود فيلاز','wc','روبرت دي نيرو وراي ليوتا|قصة حقيقية عن حياة المافيا|إخراج مارتن سكورسيزي 1990'],
['12 رجلا غاضبا','اثنا عشر رجلا غاضبا،12 Angry Men،Twelve Angry Men،تولف انقري من','wc','هنري فوندا|هيئة محلفين في غرفة واحدة|1957'],
['طار فوق عش الوقواق','أحدهم طار فوق عش الوقواق،One Flew Over the Cuckoo’s Nest،Cuckoo’s Nest،ون فلو اوفر ذا كوكوز نست','wc','جاك نيكلسون|سجين يتظاهر بالجنون في مستشفى للأمراض العقلية|1975'],
['سبعة','Se7en،Seven،سفن،سيفن','wc','براد بيت ومورغان فريمان|محققان يطاردان قاتلًا يعتمد على الخطايا السبع|1995'],
['الساموراي السبعة','الساموراي السبع،Seven Samurai،سفن ساموراي','wc','إخراج أكيرا كوروساوا|قرية تستأجر محاربين لحمايتها من اللصوص|فيلم ياباني 1954'],
['إنقاذ الجندي رايان','انقاذ الجندي ريان،Saving Private Ryan،سيفينق برايفت رايان','wc','توم هانكس|فرقة تبحث عن جندي أثناء الحرب العالمية الثانية|إخراج ستيفن سبيلبرغ 1998'],
['مدينة الرب','مدينة الله،City of God،سيتي اوف قود','wm','فيلم برازيلي|عصابات الأحياء الفقيرة في ريو دي جانيرو|2002'],
['الحياة جميلة','Life Is Beautiful،La vita è bella،لايف از بيوتيفل','wc','روبيرتو بينيني|أب يحمي ابنه بالخيال داخل معسكر اعتقال|فيلم إيطالي 1997'],
['الميل الأخضر','The Green Mile،Green Mile،ذا قرين مايل','wc','توم هانكس|سجين ضخم بقدرات خارقة في عنبر الإعدام|1999'],
['المخطوفة','المخطوفة بعيدا،الحرمان،Spirited Away،سبيريتد اواي','wm','أنمي ياباني من استوديو جيبلي|فتاة تعمل في حمّام للأرواح لتنقذ والديها|2001'],
['عازف البيانو','The Pianist،Pianist،ذا بيانست','wm','أدريان برودي|عازف يهرب من الحرب في وارسو|2002'],
['سايكو','المريض النفسي،Psycho','wc','إخراج ألفريد هيتشكوك|موتيل بيتس ومشهد الاستحمام|1960'],
['الأسد الملك','الملك الأسد،The Lion King،Lion King،ذا لاين كنق','wc','رسوم ديزني|شبل يهرب بعد موت أبيه ثم يعود ليحكم|1994'],
['المغادرون','الراحلون،The Departed،Departed،ذا ديبارتد','wm','ليوناردو دي كابريو ومات ديمون|شرطي متخفٍّ في العصابة وعميل للعصابة في الشرطة|2006'],
['ويبلاش','الجلد،Whiplash','wm','مايلز تيلر وجيه كي سيمونز|طالب طبول ومعلّم قاسٍ|2014'],
['الهيبة','البريستيج،The Prestige،Prestige،ذا برستيج','wm','هيو جاكمان وكريستيان بيل|تنافس بين ساحرين|إخراج كريستوفر نولان 2006'],
['ليون المحترف','ليون،المحترف،Leon،Léon،The Professional،Leon the Professional،ذا بروفشنال','wc','جان رينو وناتالي بورتمان|قاتل مأجور يحمي فتاة صغيرة|1994'],
['المشتبه بهم المعتادون','المشتبه بهم،The Usual Suspects،Usual Suspects،ذا يوجوال سسبكتس','wc','كيفن سبيسي|من هو كايزر سوزي؟|1995'],
['سينما باراديسو','سينما براديسو،Cinema Paradiso،Nuovo Cinema Paradiso','wc','فيلم إيطالي|صبي يحب السينما وعامل العرض في قريته|1988'],
['المنبوذون','لا يمكن المساس بهم،The Intouchables،Intouchables،Untouchable،ذا انتاتشبلز','wm','فيلم فرنسي|مليونير مشلول وممرّضه المرح|2011'],
['الفضائي','الغريب،Alien،ايليان،الين','wc','سيغورني ويفر|مخلوق غريب على متن سفينة فضاء|1979'],
['العصور الحديثة','الأزمنة الحديثة،Modern Times،مودرن تايمز','wc','تشارلي شابلن|عامل في المصنع وسط الآلات|فيلم صامت 1936'],
['النافذة الخلفية','Rear Window،رير ويندو','wc','جيمس ستيوارت وغريس كيلي|مصوّر مكسور الساق يراقب جيرانه|إخراج ألفريد هيتشكوك 1954'],
['جانغو الحر','جانجو،جانغو،دجانغو،Django Unchained،Django،جانقو','wm','جيمي فوكس وكريستوف فالتز|عبد محرّر يبحث عن زوجته|إخراج كوينتن تارانتينو 2012'],
['البريق','السطوع،التألق،The Shining،Shining،ذا شاينينق','wc','جاك نيكلسون|حارس فندق معزول في الشتاء يفقد عقله|إخراج ستانلي كوبريك 1980'],
['وول إي','وولي،WALL-E،Wall E،WALLE','wm','رسوم بيكسار|روبوت ينظّف الأرض وحده|2008'],
['التاريخ الأمريكي إكس','التاريخ الأمريكي اكس،American History X،امريكان هستوري اكس','wc','إدوارد نورتون|شاب عنصري يخرج من السجن ليحمي أخاه|1998'],
['إنها حياة رائعة','انها حياة رائعة،حياة رائعة،It’s a Wonderful Life،Its a Wonderful Life','wc','جيمس ستيوارت|ملاك يُري رجلًا كيف كانت مدينته ستكون بدونه|فيلم عيد الميلاد 1946'],
['جون ويك','John Wick','wm','كيانو ريفز|قاتل مأجور ينتقم لكلبه|2014'],
['المريخي','The Martian،Martian،ذا مارشن،مارشن','wm','مات ديمون|عالم نبات عالق على المريخ|يزرع البطاطس 2015'],
['العائد','The Revenant،Revenant،ذا ريفننت،ريفننت','wm','ليوناردو دي كابريو|هجوم دب في الثلج|2015'],
['ذئب وول ستريت','The Wolf of Wall Street،Wolf of Wall Street،ذا وولف اوف وول ستريت،وولف اوف وول ستريت','wm','ليوناردو دي كابريو|سمسار أسهم محتال|2013'],
['لا لا لاند','La La Land،Lalaland،لالا لاند،لالاند','wm','رايان غوسلينغ وإيما ستون|موسيقي وممثلة في لوس أنجلوس|2016'],
['ماد ماكس طريق الغضب','ماد ماكس،Mad Max،Mad Max Fury Road،ماد ماكس فيوري رود','wm','توم هاردي وتشارليز ثيرون|مطاردة في الصحراء|2015'],
['تينيت','Tenet','wm','جون ديفيد واشنطن|الزمن يسير إلى الوراء|إخراج كريستوفر نولان 2020'],
['شيرلوك هولمز','شرلوك هولمز،Sherlock Holmes،Sherlock','wm','روبرت داوني جونيور|محقق لندن الشهير وصديقه واطسون|2009']
].map(([a,alt,c,k])=>({a,alt,c,kw:k.split('|'),qt:'ما اسم هذا الفيلم؟',ph:1}));
const CP=[['all','الكل'],['noimg','بانتظار صورة'],['ac','عربي كلاسيكي'],['am','عربي حديث'],['wc','عالمي كلاسيكي'],['wm','عالمي حديث']];
// مشاهير وهم صغار / أجهزة وموديلات شهيرة / ظواهر طبيعية وتضاريس: صورها في images/kids و images/devices و images/nature
const QY=[
['محمد عبده','فنان العرب،محمد عبدو','ar','«فنان العرب»|مطرب سعودي|أغنية «الأماكن»'],
['عمرو دياب','الهضبة،عمرو','ar','مطرب مصري|لقبه «الهضبة»|أغنية «تملّي معاك»'],
['أحمد حلمي','حلمي','ar','ممثل كوميدي مصري|فيلم «عسل أسود»|زوج منى زكي'],
['تامر حسني','تامر','ar','مطرب وممثل مصري|لقبه «نجم الجيل»|فيلم «عمر وسلمى»'],
['عادل إمام','عادل امام،الزعيم','ar','«الزعيم»|ممثل كوميدي مصري|«مدرسة المشاغبين» و«الإرهاب والكباب»'],
['كاظم الساهر','كاظم،القيصر','ar','مطرب عراقي|لقبه «القيصر»|صورة من شبابه'],
['نانسي عجرم','نانسي','ar','مطربة لبنانية|أغنية «أخاصمك آه»|لجنة تحكيم «أراب أيدول»'],
['جمال عبد الناصر','عبد الناصر،ناصر،جمال عبدالناصر','ar','رئيس مصر الأسبق|تأميم قناة السويس|صورة من شبابه'],
['محمد صلاح','صلاح،مو صلاح،Mohamed Salah،Mo Salah','sp','لاعب كرة مصري|نجم ليفربول|لقبه «الملك المصري»'],
['كريستيانو رونالدو','رونالدو،كريستيانو،CR7،Ronaldo،Cristiano Ronaldo','sp','لاعب برتغالي|احتفال «سيو»|لعب لريال مدريد والنصر'],
['ليونيل ميسي','ميسي،ليو ميسي،Messi،Lionel Messi،Leo Messi','sp','لاعب أرجنتيني|نجم برشلونة|بطل كأس العالم 2022'],
['نيمار','نيمار جونيور،Neymar','sp','لاعب برازيلي|لعب لبرشلونة وباريس|انتقل إلى الهلال'],
['محمد علي كلاي','محمد علي،كلاي،كاسيوس كلاي،Muhammad Ali','sp','ملاكم أمريكي|«أطير كالفراشة وألسع كالنحلة»|بطل العالم في الوزن الثقيل'],
['ذا روك','دواين جونسون،دوين جونسون،الصخرة،The Rock،Dwayne Johnson','wd','مصارع ثم ممثل|فيلم «جومانجي»|سلسلة «السرعة والغضب»'],
['ليوناردو دي كابريو','دي كابريو،ديكابريو،ليوناردو،ليو،Leonardo DiCaprio،DiCaprio','wd','بطل «تايتانيك»|«ذئب وول ستريت»|أوسكار عن «العائد»'],
['ويل سميث','Will Smith','wd','مسلسل «فرش برنس»|«رجال في الأسود»|الجني في «علاء الدين»'],
['مستر بين','روان أتكينسون،روان اتكنسون،Mr Bean،Rowan Atkinson،مستر بن','wd','كوميدي بريطاني|دبدوب وسيارة صفراء صغيرة|«جوني إنجلش»'],
['جاكي شان','جاكي تشان،Jackie Chan','wd','نجم أكشن من هونغ كونغ|فيلم «ساعة الذروة»|يؤدي مشاهده الخطرة بنفسه'],
['مايكل جاكسون','مايكل جاكسن،ملك البوب،Michael Jackson','wd','لقبه «ملك البوب»|رقصة «مون ووك»|ألبوم «ثريلر»'],
['تايلور سويفت','تايلور،Taylor Swift','wd','مغنية أمريكية|جولة «إيراز»|أغنية «شيك إت أوف»'],
['جاستن بيبر','جستن بيبر،بيبر،Justin Bieber','wd','مغني كندي|اكتُشف من يوتيوب|أغنية «بيبي»'],
['ألبرت أينشتاين','أينشتاين،اينشتاين،انشتاين،آينشتاين،Einstein،Albert Einstein','wd','عالم فيزياء|النظرية النسبية|E=mc²'],
['بيل غيتس','بيل جيتس،بيل قيتس،Bill Gates','wd','مؤسس مايكروسوفت|نظام «ويندوز»|من أغنى أغنياء العالم'],
['ستيف جوبز','ستيف جوبس،Steve Jobs','wd','مؤسس آبل|قدّم الآيفون 2007|كنزة سوداء وجينز'],
['إيلون ماسك','ايلون ماسك،ماسك،Elon Musk','wd','مالك «تسلا»|شركة «سبيس إكس»|اشترى «تويتر»'],
['محمد هنيدي','هنيدي','ar','ممثل كوميدي مصري|«صعيدي في الجامعة الأمريكية»|«همام في أمستردام»'],
['هيفاء وهبي','هيفاء،هيفا وهبي','ar','مطربة لبنانية|أغنية «رجب»|ملكة جمال الجنوب سابقًا'],
['راغب علامة','راغب','ar','مطرب لبناني|لقبه «السوبر ستار»|لجنة تحكيم «سوبر ستار»'],
['وائل كفوري','كفوري','ar','مطرب لبناني|لقبه «ملك الرومانسية»|أغنية «بحبك شو بحبك»'],
['أحلام','الفنانة أحلام،احلام الشامسي','ar','مطربة إماراتية|لقبها «الملكة»|لجنة تحكيم «أراب أيدول»'],
['راشد الماجد','راشد','ar','مطرب سعودي|لقبه «السندباد»|أغنية «المسافر»'],
['ماجد المهندس','ماجد','ar','مطرب عراقي|لقبه «أمير الطرب»|أغنية «إنسى»'],
['ناصر القصبي','القصبي','ar','ممثل سعودي|«طاش ما طاش»|«سيلفي»'],
['ياسمين عبد العزيز','ياسمين عبدالعزيز،ياسمين','ar','ممثلة مصرية كوميدية|«الثلاثة يشتغلونها»|«الإنس والنمس»'],
['أحمد السقا','السقا،احمد السقا','ar','ممثل أكشن مصري|ابن المخرج صلاح السقا|«مافيا» و«الجزيرة»'],
['منى زكي','منى','ar','ممثلة مصرية|زوجة أحمد حلمي|«أصحاب ولا أعز»'],
['محمد رمضان','رمضان،نمبر وان','ar','ممثل ومطرب مصري|لقبه «نمبر وان»|مسلسل «الأسطورة»'],
['كريم عبد العزيز','كريم عبدالعزيز،كريم','ar','ممثل مصري|«الفيل الأزرق»|بدأ التمثيل طفلًا'],
['دنيا سمير غانم','دنيا','ar','ممثلة ومطربة مصرية|ابنة سمير غانم|«لهفة»'],
['أم كلثوم','ام كلثوم،كوكب الشرق،الست','ar','لقبها «كوكب الشرق»|أغنية «إنت عمري»|مطربة مصرية'],
['فيروز','جارة القمر','ar','مطربة لبنانية|لقبها «جارة القمر»|«نسّم علينا الهوا»'],
['سعاد حسني','سعاد،السندريلا','ar','لقبها «السندريلا»|«خلي بالك من زوزو»|ممثلة مصرية'],
['فاتن حمامة','فاتن،سيدة الشاشة العربية','ar','لقبها «سيدة الشاشة العربية»|«دعاء الكروان»|مثّلت طفلة في «يوم سعيد»'],
['سامي الجابر','سامي','sp','لاعب سعودي|أسطورة الهلال|لعب أربع كؤوس عالم'],
['أشرف حكيمي','حكيمي،Hakimi،Achraf Hakimi','sp','لاعب مغربي|ظهير باريس سان جيرمان|نشأ في ريال مدريد'],
['كريم بنزيمة','بنزيمة،Benzema','sp','لاعب فرنسي|الكرة الذهبية 2022|انتقل إلى الاتحاد'],
['دييغو مارادونا','مارادونا،Maradona','sp','لاعب أرجنتيني|«يد الله»|كأس العالم 1986'],
['بيليه','بيلي،Pele،Pelé','sp','لاعب برازيلي|فاز بكأس العالم ثلاث مرات|«الجوهرة السوداء»'],
['رونالدينيو','رونالدينهو،Ronaldinho','sp','لاعب برازيلي|ابتسامته المشهورة|نجم برشلونة'],
['رونالدو البرازيلي','رونالدو نازاريو،الظاهرة،Ronaldo Nazario،R9','sp','لقبه «الظاهرة»|هداف كأس العالم 2002|لعب لريال مدريد'],
['كيليان مبابي','مبابي،Mbappe','sp','لاعب فرنسي|بطل كأس العالم 2018|انتقل إلى ريال مدريد'],
['إيرلينغ هالاند','هالاند،هولاند،Haaland','sp','لاعب نرويجي|هداف مانشستر سيتي|احتفال التأمل'],
['مايك تايسون','تايسون،Mike Tyson','sp','ملاكم أمريكي|أصغر بطل للوزن الثقيل|عضّ أذن هوليفيلد'],
['مايكل جوردن','مايكل جوردان،جوردن،Michael Jordan','sp','نجم كرة سلة|شيكاغو بولز|حذاء «جوردن»'],
['ليبرون جيمس','ليبرون،LeBron James','sp','نجم كرة سلة|لوس أنجلوس ليكرز|لقبه «الملك جيمس»'],
['كوبي براينت','كوبي،Kobe Bryant','sp','نجم كرة سلة|لوس أنجلوس ليكرز|الرقمان 8 و24'],
['تايغر وودز','تايقر وودز،Tiger Woods','sp','لاعب غولف أمريكي|بدأ اللعب وعمره سنتان|بطل «الماسترز»'],
['يوسين بولت','بولت،Usain Bolt','sp','عدّاء جامايكي|أسرع رجل في العالم|حركة «البرق»'],
['روجر فيدرر','فيدرر،Federer','sp','لاعب تنس سويسري|20 بطولة كبرى|ملك «ويمبلدون»'],
['رافائيل نادال','نادال،Nadal','sp','لاعب تنس إسباني|ملك الملاعب الترابية|14 لقبًا في «رولان غاروس»'],
['ديفيد بيكهام','بيكهام،Beckham','sp','لاعب إنجليزي|مانشستر يونايتد|الركلات الحرة المقوّسة'],
['خبيب نورمحمدوف','خبيب،Khabib','sp','مقاتل روسي من داغستان|لم يُهزم في «UFC»|29 فوزًا'],
['كونور ماكغريغور','ماكغريغور،مكغريغور،Conor McGregor','sp','مقاتل إيرلندي|نزال خبيب|«UFC»'],
['براد بيت','Brad Pitt','wd','«نادي القتال»|«طروادة»|ممثل أمريكي'],
['توم كروز','Tom Cruise','wd','«المهمة المستحيلة»|«توب غن»|ممثل أمريكي'],
['جوني ديب','Johnny Depp','wd','جاك سبارو في «قراصنة الكاريبي»|«إدوارد ذو الأيدي المقصّية»|ممثل أمريكي'],
['أنجلينا جولي','انجلينا جولي،Angelina Jolie','wd','«مالفيسنت»|«لارا كروفت»|ممثلة أمريكية'],
['جوليا روبرتس','Julia Roberts','wd','«امرأة جميلة»|«إيرين بروكوفيتش»|ممثلة أمريكية'],
['كيانو ريفز','كيانو،Keanu Reeves','wd','«ماتريكس»|«جون ويك»|ممثل كندي'],
['توم هانكس','Tom Hanks','wd','«فورست غامب»|صوت «وودي»|«المنبوذ»'],
['أرنولد شوارزنيغر','شوارزنيجر،Arnold Schwarzenegger','wd','«المدمّر»|بطل كمال أجسام|حاكم كاليفورنيا'],
['سيلفستر ستالون','ستالون،Sylvester Stallone','wd','«روكي»|«رامبو»|ممثل أمريكي'],
['جيم كاري','Jim Carrey','wd','«القناع»|«ذا ترومان شو»|ممثل كوميدي كندي'],
['دانيال رادكليف','Daniel Radcliffe','wd','هاري بوتر|ممثل بريطاني|بدأ وعمره 11 سنة'],
['إيما واتسون','ايما واتسون،Emma Watson','wd','هيرميون في «هاري بوتر»|«الجميلة والوحش»|ممثلة بريطانية'],
['زندايا','Zendaya','wd','«سبايدر مان»|«يوفوريا»|«كثيب»'],
['بيونسيه','بيونسي،Beyonce','wd','مغنية أمريكية|فرقة «ديستني تشايلد»|«هالو»'],
['ريهانا','Rihanna','wd','مغنية من باربادوس|أغنية «أمبريلا»|علامة «فنتي»'],
['سيلينا غوميز','سيلينا جوميز،Selena Gomez','wd','مغنية وممثلة أمريكية|«ويزاردز أوف ويفرلي بليس»|علامة «رير بيوتي»'],
['أريانا غراندي','اريانا غراندي،اريانا جراندي،Ariana Grande','wd','مغنية أمريكية|شعرها المرفوع|فيلم «ويكد»'],
['إد شيران','اد شيران،Ed Sheeran','wd','مغني بريطاني|أغنية «شيب أوف يو»|شعر أحمر'],
['أديل','اديل،Adele','wd','مغنية بريطانية|أغنية «هالو»|«سكايفول»'],
['ليدي غاغا','ليدي جاجا،Lady Gaga','wd','مغنية أمريكية|«بوكر فيس»|فيلم «مولد نجمة»'],
['إمينيم','امينيم،Eminem','wd','مغني راب أمريكي|«لوز يورسيلف»|فيلم «8 مايل»'],
['مارك زوكربيرغ','زوكربيرغ،زوكربيرج،Mark Zuckerberg','wd','مؤسس فيسبوك|«ميتا»|أسّسه في جامعة هارفارد'],
['باراك أوباما','أوباما،اوباما،Obama','wd','رئيس أمريكا 44|«نعم نستطيع»|جائزة نوبل للسلام'],
['الأميرة ديانا','الليدي ديانا،Princess Diana','wd','«أميرة القلوب»|زوجة الأمير تشارلز|أم ويليام وهاري'],
['الملكة إليزابيث','إليزابيث الثانية،الملكة اليزابيث،Queen Elizabeth','wd','ملكة بريطانيا|حكمت 70 سنة|أم الملك تشارلز'],
['أودري هيبورن','اودري هيبورن،Audrey Hepburn','wd','«إفطار عند تيفاني»|«عطلة رومانية»|ممثلة بريطانية'],
['مارلين مونرو','مارلين،Marilyn Monroe','wd','أيقونة هوليوود|الفستان الأبيض الطائر|اسمها الحقيقي نورما جين'],
['إلفيس بريسلي','الفيس،إلفيس،Elvis Presley','wd','«ملك الروك آند رول»|مغني أمريكي|رقصاته المشهورة'],
['ستيفن هوكينغ','هوكينغ،ستيفن هوكينج،Stephen Hawking','wd','عالم فيزياء بريطاني|«تاريخ موجز للزمن»|الثقوب السوداء'],
['تشارلي تشابلن','شارلي شابلن،شابلن،تشابلن،Charlie Chaplin','wd','نجم الأفلام الصامتة|شارب صغير وقبعة وعصا|«العصور الحديثة»'],
['بروس لي','Bruce Lee','wd','نجم الكونغ فو|«دخول التنين»|مثّل طفلًا في هونغ كونغ'],
['فريدي ميركوري','فريدي ميركيوري،Freddie Mercury','wd','مغني فرقة «كوين»|«بوهيميان رابسودي»|وُلد في زنجبار'],
['كيم كارداشيان','كارداشيان،Kim Kardashian','wd','نجمة تلفزيون الواقع|«عائلة كارداشيان»|علامة «سكيمز»'],
['هيث ليدجر','Heath Ledger','wd','الجوكر في «فارس الظلام»|ممثل أسترالي|أوسكار بعد وفاته'],
['تشادويك بوزمان','بوزمان،Chadwick Boseman','wd','«الفهد الأسود»|ممثل أمريكي|«واكاندا للأبد»'],
['دنزل واشنطن','دينزل واشنطن،Denzel Washington','wd','«يوم التدريب»|«المعادل»|ممثل أمريكي'],
['جاك بلاك','Jack Black','wd','«مدرسة الروك»|صوت «كونغ فو باندا»|«جومانجي»'],
['هاري ستايلز','Harry Styles','wd','مغني بريطاني|فرقة «ون دايركشن»|«ووترميلون شوغر»'],
['بيلي آيليش','بيلي ايليش،Billie Eilish','wd','مغنية أمريكية|«باد غاي»|أغنية فيلم «باربي»'],
].map(([a,alt,c,k])=>({a,alt,c,kw:k.split('|'),qt:'من هذا المشهور وهو صغير؟',ph:1}));
const CY=[['all','الكل'],['noimg','بانتظار صورة'],['ar','مشاهير عرب'],['sp','رياضيون'],['wd','مشاهير عالميون']];
const QD=[
['آيفون الأول','ايفون الاول،آيفون 1،ايفون 1،iPhone،iPhone 2G','ph','من آبل|قدّمه ستيف جوبز|2007'],
['بلاك بيري','بلاكبيري،بلاك بيري بولد،BlackBerry','ph','لوحة مفاتيح كاملة|ماسنجر «BBM»|جوال رجال الأعمال'],
['موتورولا رازر','رازر،موتورولا،Motorola Razr،Razr','ph','جوال قلاب نحيف|2004|موتورولا'],
['نوكيا 1100','نوكيا،نوكيا ١١٠٠،Nokia 1100،Nokia','ph','أكثر جوال مبيعًا في التاريخ|فيه كشاف صغير|2003'],
['جالاكسي نوت 7','نوت 7،سامسونج نوت 7،جالكسي نوت 7،Galaxy Note 7،Note 7','ph','سامسونج|سُحب من الأسواق بسبب البطارية|2016'],
['جيم بوي','قيم بوي،غيم بوي،Game Boy','gm','نينتندو|لعبة «تتريس»|1989'],
['بلايستيشن 2','بلايستيشن ٢،بلاي ستيشن 2،PS2،PlayStation 2','gm','سوني|أكثر جهاز ألعاب مبيعًا في التاريخ|2000'],
['نينتندو سويتش','سويتش،نينتيندو سويتش،Nintendo Switch','gm','تلعب عليه في التلفاز أو بيدك|يدا «جوي كون»|2017'],
['وي','نينتندو وي،نينتيندو وي،Wii،Nintendo Wii','gm','نينتندو|يد تتحرك مع حركتك|2006'],
['إكس بوكس 360','اكس بوكس 360،Xbox 360','gm','مايكروسوفت|«الحلقة الحمراء»|2005'],
['ميغا درايف','سيغا،سيجا،سيقا،سيغا ميغا درايف،ميقا درايف،Mega Drive،Sega Genesis،Sega','gm','سيغا|لعبة «سونيك»|16 بت'],
['نينتندو','ننتندو،نينتيندو،نينتندو الأول،فاميكوم،NES،Nintendo','gm','نينتندو الأول في الثمانينات|«سوبر ماريو»|أشرطة رمادية كبيرة'],
['ماكنتوش','ماك،ماكنتوش الأول،Macintosh،Mac','pc','آبل 1984|شاشة صغيرة مدمجة|أول ماوس شعبي'],
['آي ماك','آيماك،ايماك،اي ماك،iMac','pc','آبل 1998|غلاف ملوّن شفاف|«بوندي بلو»'],
['آيبود','ايبود،آيبود كلاسيك،iPod','pc','آبل 2001|«ألف أغنية في جيبك»|عجلة لمس'],
['آيباد','ايباد،iPad','pc','آبل 2010|جهاز لوحي|قدّمه ستيف جوبز'],
['ساعة آبل','آبل واتش،ابل واتش،ساعة ابل،Apple Watch','pc','ساعة ذكية|من آبل|2015'],
['إيربودز','ايربودز،ايربودز برو،سماعات آبل،AirPods','pc','سماعات لاسلكية|من آبل|2016'],
['كيندل','كندل،أمازون كيندل،Kindle','pc','أمازون|شاشة حبر إلكتروني|لقراءة الكتب'],
['تاماغوتشي','تاماقوتشي،تماغوتشي،Tamagotchi','gm','حيوان أليف رقمي|تطعمه وتنظّفه|بانداي 1996'],
['بولارويد','كاميرا بولارويد،Polaroid','pc','كاميرا تطبع الصورة فورًا|SX-70|1972'],
['كاسيو','ساعة كاسيو،Casio،F-91W','pc','ساعة رقمية رخيصة|F-91W|1989'],
['ديسكمان','Discman،سوني ديسكمان','pc','سوني|مشغّل أقراص CD محمول|جاء بعد الووكمان'],
['كومودور 64','كومودور،Commodore 64،Commodore،C64','pc','1982|أكثر حاسوب منزلي مبيعًا|لوحة مفاتيح بنية'],
['آي بي إم بي سي','آي بي إم،اي بي ام،IBM PC،IBM','pc','1981|أول حاسوب شخصي من آي بي إم|نظام «دوس»'],
['جيم آند ووتش','قيم اند واتش،غيم آند ووتش،Game & Watch،Game and Watch','gm','نينتندو 1980|شاشتان تنفتحان|لعبة «دونكي كونغ»'],
['إن جيج','ان قيج،نوكيا ان جيج،نوكيا إن جيج،N-Gage،Nokia N-Gage','gm','جوال وجهاز ألعاب|نوكيا 2003|شكله يشبه التاكو'],
['موتورولا داينا تاك','داينا تاك،DynaTAC،أول جوال،اول جوال،موتورولا الطوبة','ph','أول جوال تجاري 1983|يشبه الطوبة|سعره قرابة 4000 دولار'],
['موتورولا ستار تاك','ستار تاك،StarTAC','ph','أول جوال قلّاب صغير|من التسعينات|يُطوى من المنتصف'],
['نوكيا كوميونيكيتور','نوكيا 9000،كوميونيكيتور،Nokia Communicator','ph','يفتح مثل حاسوب صغير|لوحة مفاتيح كاملة|من 1996'],
['نوكيا 6600','نوكيا ٦٦٠٠،Nokia 6600','ph','نوكيا بنظام سيمبيان|شكله بيضاوي|من 2003'],
['نوكيا N95','نوكيا ان 95،N95،Nokia N95','ph','نوكيا منزلق من الجهتين|كاميرا 5 ميغابكسل|من 2007'],
['سوني إريكسون K750','سوني اريكسون،سوني إريكسون،K750،Sony Ericsson','ph','جوال الكاميرا الشهير|شركة سويدية يابانية|من 2005'],
['HTC دريم','اتش تي سي دريم،T-Mobile G1،G1،HTC Dream','ph','أول جوال أندرويد|لوحة مفاتيح منزلقة|من 2008'],
['جالاكسي إس','جالكسي اس،جالاكسي اس الأول،Galaxy S','ph','أول جوال من سلسلة سامسونج الشهيرة|من 2010|نظام أندرويد'],
['آيفون 3G','ايفون 3G،آيفون ٣ جي،iPhone 3G','ph','ثاني آيفون|ظهره بلاستيك أسود أو أبيض|معه متجر التطبيقات'],
['آيفون 4','ايفون 4،iPhone 4','ph','آيفون بإطار معدني وظهر زجاجي|أول شاشة «ريتنا»|من 2010'],
['آيفون X','آيفون 10،ايفون اكس،iPhone X','ph','أول آيفون بدون زر رئيسي|بصمة الوجه|من 2017'],
['جالاكسي زد فولد','جالكسي فولد،زد فولد،Galaxy Z Fold','ph','جوال قابل للطي|من سامسونج|يتحول إلى جهاز لوحي'],
['بالم تريو','Palm Treo','ph','جوال ذكي بلوحة مفاتيح|من شركة بالم|بداية الألفينات'],
['تي موبايل سايدكيك','سايدكيك،Sidekick','ph','شاشته تدور لتظهر لوحة المفاتيح|مشهور عند المراهقين|من 2002'],
['نوكيا لوميا','لوميا،Lumia','ph','نظام ويندوز فون|ألوان زاهية|من نوكيا'],
['جوجل بكسل','بكسل،Pixel،Google Pixel','ph','جوال من جوجل|شريط كاميرا عريض|نظام أندرويد'],
['بلاك بيري باسبورت','باسبورت،BlackBerry Passport','ph','شاشة مربعة|بحجم جواز السفر|لوحة مفاتيح ثلاثية الصفوف'],
['ماغنافوكس أوديسي','اوديسي،ماجنافوكس،Magnavox Odyssey','gm','أول جهاز ألعاب منزلي|من 1972|لعبة كرة الطاولة'],
['أتاري 2600','اتاري،أتاري،Atari 2600','gm','واجهة خشبية|ذراع تحكم بزر واحد|من 1977'],
['سيغا ماستر سيستم','ماستر سيستم،سيجا ماستر سيستم،Master System','gm','جهاز سيغا قبل ميغا درايف|لعبة «أليكس كيد»|من الثمانينات'],
['سوبر نينتندو','سوبر نينتيندو،سوبر نينتندو،SNES،Super Nintendo','gm','جهاز التسعينات الرمادي|«سوبر ماريو وورلد»|ذراع بأزرار ملونة'],
['نينتندو 64','نينتيندو 64،N64،Nintendo 64','gm','ذراع بثلاثة مقابض|«ماريو 64»|من 1996'],
['جيم كيوب','قيم كيوب،GameCube','gm','جهاز نينتندو على شكل مكعب|له مقبض حمل|من 2001'],
['فيرتشوال بوي','فرتشوال بوي،Virtual Boy','gm','نظارة ألعاب حمراء من نينتندو|فشلت تجاريًا|من 1995'],
['جيم بوي كلر','قيم بوي كلر،جيم بوي ملون،Game Boy Color','gm','جيم بوي بشاشة ملونة|ألعاب بوكيمون|من 1998'],
['نينتندو دي إس','نينتيندو دي اس،دي اس،DS،Nintendo DS','gm','جهاز محمول بشاشتين|قلم للمس|من نينتندو'],
['بلايستيشن 1','بلايستيشن الأول،بلايستيشن ون،PS1،PlayStation 1','gm','أول بلايستيشن|رمادي بأقراص CD|من 1994'],
['بلايستيشن 3','بلايستيشن ٣،PS3،PlayStation 3','gm','يشغّل أقراص بلوراي|جيل 2006|من سوني'],
['بلايستيشن 4','بلايستيشن ٤،PS4،PlayStation 4','gm','ذراع «دوال شوك 4»|جيل 2013|من سوني'],
['بلايستيشن 5','بلايستيشن ٥،PS5،PlayStation 5','gm','أبيض وأسود بأجنحة|جيل 2020|من سوني'],
['بي إس بي','بي اس بي،PSP،بلايستيشن بورتابل','gm','أول جهاز محمول من سوني|أقراص UMD|من 2004'],
['بي إس فيتا','بي اس فيتا،فيتا،PS Vita','gm','جهاز سوني المحمول الثاني|شاشة لمس أمامية وخلفية|من 2011'],
['إكس بوكس الأول','اكس بوكس الأول،إكس بوكس،Xbox','gm','أول جهاز ألعاب من مايكروسوفت|علامة X خضراء|لعبة «هيلو»'],
['إكس بوكس ون','اكس بوكس ون،Xbox One','gm','جهاز مايكروسوفت 2013|أسود لامع ومطفي|بعد إكس بوكس 360'],
['إكس بوكس سيريس إكس','اكس بوكس سيريس اكس،Xbox Series X','gm','يشبه الثلاجة الصغيرة|جيل 2020|من مايكروسوفت'],
['دريم كاست','دريمكاست،Dreamcast','gm','آخر جهاز من سيغا|شعار دوامة|ذراع فيه شاشة صغيرة'],
['سيغا ساتورن','ساتورن،سيجا ساتورن،Sega Saturn','gm','جهاز سيغا بالأقراص|اسمه كوكب|من 1994'],
['نيو جيو','Neo Geo','gm','جهاز ألعاب الأركيد في البيت|«ملك المقاتلين»|من SNK'],
['ستيم ديك','Steam Deck','gm','حاسوب ألعاب محمول|من شركة فالف|من 2022'],
['كينكت','Kinect','gm','كاميرا تلتقط حركة جسمك|ملحق إكس بوكس|بدون ذراع تحكم'],
['أوكولوس كويست','اوكلس كويست،ميتا كويست،كويست،Oculus Quest','gm','نظارة واقع افتراضي|من ميتا|مع ذراعي تحكم'],
['قفاز نينتندو','باور غلوف،باور جلوف،Power Glove','gm','قفاز تحكم من الثمانينات|ملحق نينتندو|«إنه سيئ جدًا»'],
['آبل 1','ابل 1،آبل الأول','pc','أول حاسوب من آبل|صُنع في المرآب|علبة خشبية'],
['آبل 2','ابل 2،آبل الثاني','pc','حاسوب آبل الشهير 1977|شاشة خضراء|بيع منه الملايين'],
['آبل ليزا','ليزا،ابل ليزا،Apple Lisa','pc','حاسوب سُمّي على ابنة ستيف جوبز|من أوائل الحواسيب بالفأرة|غالٍ جدًا'],
['نكست كيوب','نكست،NeXT،NeXT Cube','pc','حاسوب مكعب أسود|شركة أسسها ستيف جوبز|صُنع عليه أول موقع ويب'],
['زد إكس سبكتروم','سبكتروم،سبيكتروم،ZX Spectrum','pc','حاسوب بريطاني صغير|خط قوس قزح|أزرار مطاطية'],
['أميغا 500','أميجا 500،Amiga 500','pc','حاسوب من كومودور|لوحة المفاتيح هي الحاسوب|من 1987'],
['أوزبورن 1','اوزبورن،Osborne 1','pc','أول حاسوب محمول تجاري|يزن 11 كيلو|شاشة صغيرة جدًا'],
['ثنك باد','ثينك باد،ThinkPad','pc','حاسوب محمول أسود|نقطة حمراء في لوحة المفاتيح|من IBM'],
['ماك بوك إير','ماك بوك اير،MacBook Air','pc','حاسوب نحيف خرج من ظرف ورقي|من آبل|من 2008'],
['راسبيري باي','راسبري باي،Raspberry Pi','pc','حاسوب بحجم بطاقة|لتعليم البرمجة|اسمه فاكهة'],
['سيرفس برو','سيرفيس برو،Surface Pro','pc','جهاز لوحي بحامل خلفي|من مايكروسوفت|يتحول إلى حاسوب'],
['آبل نيوتن','نيوتن،ابل نيوتن،Apple Newton','pc','مساعد شخصي بقلم|من آبل في التسعينات|اسمه عالم مشهور'],
['بالم بايلوت','بالم،Palm Pilot','pc','مساعد رقمي بقلم|التقويم وجهات الاتصال|من التسعينات'],
['آيبود نانو','ايبود نانو،iPod nano','pc','آيبود نحيف ملون|عجلة دوّارة|من آبل'],
['آيبود شفل','ايبود شفل،iPod shuffle','pc','أصغر آيبود|بدون شاشة|تشغيل عشوائي'],
['زيون','زون،Zune','pc','مشغّل موسيقى من مايكروسوفت|منافس الآيبود|من 2006'],
['جوجل جلاس','جوجل غلاس،نظارة جوجل،Google Glass','pc','نظارة ذكية بشاشة صغيرة|من جوجل|فيها كاميرا'],
['أمازون إيكو','امازون ايكو،Amazon Echo','pc','سماعة ذكية تكلّمها|مساعدها اسمه «أليكسا»|من أمازون'],
['آبل فيجن برو','فيجن برو،فيجن،Apple Vision Pro','pc','نظارة واقع مختلط|من آبل|من 2024'],
['فيتبيت','Fitbit','pc','سوار لعدّ الخطوات|يقيس النبض|اشترته جوجل'],
['سيغواي','سيجواي،Segway','pc','مركبة بعجلتين متوازيتين|تتحكم بها بالميلان|من 2001'],
['رومبا','مكنسة رومبا،روبوت التنظيف،Roomba','pc','مكنسة روبوت دائرية|تنظف وحدها|من آي روبوت'],
['أيبو','ايبو،Aibo','pc','كلب آلي من سوني|يلعب بالكرة|من 1999'],
['فربي','فيربي،Furby','pc','دمية فروية تتكلم|عيون كبيرة|انتشرت 1998'],
['كوداك براوني','براوني،Kodak Brownie','pc','كاميرا صندوقية قديمة|من كوداك|جعلت التصوير للجميع'],
['ميني ديسك','مني ديسك،MiniDisc','pc','أقراص موسيقى صغيرة مربعة|من سوني|من التسعينات'],
['بيتاماكس','بيتا ماكس،Betamax','pc','جهاز تسجيل فيديو من سوني|خسر أمام VHS|أشرطة صغيرة'],
['الآلة الحاسبة البيانية','الحاسبة البيانية،حاسبة تكساس،TI-84','pc','آلة حاسبة ترسم الدوال|يستخدمها طلاب الرياضيات|من تكساس إنسترومنتس'],
['إير تاغ','ايرتاغ،إيرتاغ،AirTag','pc','قطعة دائرية لتتبع الأغراض|من آبل|تعلّقها في المفاتيح'],
].map(([a,alt,c,k])=>({a,alt,c,kw:k.split('|'),qt:'ما هذا الجهاز؟',ph:1}));
const CD=[['all','الكل'],['noimg','بانتظار صورة'],['ph','جوالات'],['gm','أجهزة ألعاب'],['pc','حواسيب وأجهزة']];
const QN=[
['الشفق القطبي','الشفق،الأضواء الشمالية،الاضواء القطبية،Aurora،Northern Lights،الأورورا','ph','أضواء ملوّنة في السماء|قرب القطبين|غالبًا خضراء'],
['قوس قزح','قوس المطر،Rainbow','ph','سبعة ألوان|بعد المطر مع الشمس|ضوء ينكسر في قطرات الماء'],
['البرق','برق،الصاعقة،صاعقة،Lightning','ph','شرارة كهربائية في السماء|يأتي بعده الرعد|أثناء العواصف'],
['الإعصار القمعي','الإعصار،اعصار،تورنادو،Tornado','ph','عمود هواء دوّار|شكله قمع|كثير في أمريكا'],
['البركان','بركان،ثوران بركان،ثوران البركان،Volcano','ph','جبل يقذف حممًا|ثوران|فيزوف وإتنا'],
['الحمم البركانية','الحمم،حمم،اللافا،الحمم المنصهرة،Lava','ph','صخور ذائبة حارة|تخرج من البركان|حمراء متوهجة'],
['كسوف الشمس','الكسوف،كسوف،Solar Eclipse','ph','القمر يحجب الشمس|نهارًا|يُرى إكليل الشمس'],
['خسوف القمر','الخسوف،خسوف،القمر الدموي،Lunar Eclipse،Blood Moon','ph','ظل الأرض على القمر|يصير القمر أحمر|ليلًا'],
['العاصفة الرملية','عاصفة رملية،الغبار،عاصفة ترابية،الهبوب،Sandstorm،Haboob','ph','جدار من الغبار|في الصحراء|تحجب الرؤية'],
['الضباب','ضباب،Fog','ph','سحاب قريب من الأرض|تقل الرؤية|في الصباح الباكر'],
['البرد','حبات البرد،البرَد،Hail','ph','كرات ثلج تسقط من السماء|مع العواصف|قد تكسر زجاج السيارات'],
['السخان الطبيعي','الينبوع الحار،الينبوع الفوار،نافورة حارة،جيزر،الحمة،Geyser','ph','ماء حار يندفع من الأرض|بخار|«أولد فيثفول» في أمريكا'],
['الدوامة','دوامة،دوامة بحرية،Whirlpool','ph','ماء يدور بقوة|في البحر أو النهر|تسحب ما حولها'],
['الإعصار المائي','إعصار مائي،اعصار مائي،Waterspout','ph','عمود دوّار فوق البحر|يشبه التورنادو|يسحب الماء'],
['الانهيار الثلجي','انهيار ثلجي،Avalanche','ph','ثلج يندفع من الجبل|خطر على المتزلجين|يحدث فجأة'],
['الشلال','شلال،Waterfall','tr','ماء يسقط من مكان عالٍ|نياجرا|فكتوريا'],
['الكهف','كهف،المغارة،مغارة،Cave','tr','فتحة داخل الجبل|مظلم|كانت مأوى قديمًا'],
['الأخدود','أخدود،الوادي العظيم،جراند كانيون،الخانق،Canyon،Grand Canyon','tr','وادٍ عميق حفره النهر|جدران صخرية|«غراند كانيون»'],
['الكثبان الرملية','كثبان رملية،الكثبان،كثبان،الطعوس،Sand Dunes،Dunes','tr','تلال من الرمل|تحركها الرياح|في الصحراء'],
['الواحة','واحة،Oasis','tr','ماء وسط الصحراء|نخيل|سيوة والأحساء'],
['الجبل الجليدي','جبل جليدي،Iceberg،آيسبرغ','tr','معظمه تحت الماء|يطفو في البحر|أغرق «تايتانيك»'],
['النهر الجليدي','نهر جليدي،Glacier،جليدية','tr','كتلة جليد تتحرك ببطء|بين الجبال|«بيريتو مورينو»'],
['الشعاب المرجانية','شعاب مرجانية،المرجان،الشعب المرجانية،Coral Reef','tr','تحت البحر|ملوّنة وتعيش فيها الأسماك|الحاجز المرجاني العظيم'],
['الهوابط والصواعد','الصواعد والهوابط،الهوابط،الصواعد،Stalactites','tr','داخل الكهوف|أعمدة كلسية|تتكوّن من تقطّر الماء'],
['القوس الصخري','قوس صخري،الجسر الصخري،Natural Arch،Arch','tr','صخرة على شكل باب|نحتها البحر أو الريح|«دوردل دور»'],
['البحيرة البركانية','بحيرة بركانية،بحيرة الفوهة،فوهة البركان،Crater Lake','tr','بحيرة داخل فوهة|بركان خامد|«كريتر ليك»'],
['الجرف','جرف،الجرف البحري،الجروف،Cliff،Cliffs','tr','حافة صخرية عالية|على البحر|جروف موهير'],
['الدلتا','دلتا،دلتا النيل،Delta','tr','مصب النهر في البحر|شكل مثلث|دلتا النيل'],
['الجزيرة','جزيرة،Island','tr','أرض يحيطها الماء|المالديف|شاطئ ونخيل'],
['الجبل','جبل،قمة الجبل،Mountain','tr','قمة مغطاة بالثلج|«ماترهورن»|أعلى من التل'],
['الثقب الأزرق','ثقب أزرق،الحفرة الزرقاء،Blue Hole','tr','حفرة عميقة في البحر|بليز|دائرة زرقاء داكنة'],
['الإعصار المداري','الهوريكان،هوريكان','ph','عاصفة ضخمة تدور فوق المحيط|لها عين في المنتصف|تُصوَّر من الفضاء'],
['الفيضان','فيضان،السيل،السيول','ph','النهر يخرج عن مجراه|بعد أمطار غزيرة|يغرق الشوارع'],
['الجفاف','جفاف،الأرض المتشققة','ph','أرض متشققة|غياب المطر طويلًا|عكس الفيضان'],
['ندفة الثلج','رقاقة الثلج،الثلج،ندفة ثلج','ph','شكل سداسي|لا تتشابه اثنتان منها|تسقط في الشتاء'],
['الصقيع','صقيع،الجليد على الأشجار','ph','الأشجار تبيضّ في البرد|بلورات جليد|درجة تحت الصفر'],
['الندى','ندى،قطرات الندى','ph','قطرات على العشب صباحًا|تكاثف بخار الماء|يختفي مع الشمس'],
['غروب الشمس','الغروب،المغرب','ph','السماء برتقالية|الشمس تنزل للأفق|نهاية النهار'],
['حرائق الغابات','حريق الغابة،حريق غابة،الحريق','ph','نار تلتهم الأشجار|تزيد في الصيف الجاف|دخان كثيف'],
['الزوبعة','زوبعة،الشيطان الترابي،عمود الغبار','ph','عمود غبار يدور|في الأيام الحارة|أصغر من الإعصار'],
['زخات الشهب','الشهب،شهب،مطر الشهب،النيازك','ph','خطوط ضوء سريعة في الليل|«شهب البرشاويات»|نتمنى عندها أمنية'],
['المذنب','مذنب،مذنب هالي','ph','جرم جليدي له ذيل مضيء|مذنب «هالي»|يدور حول الشمس'],
['درب التبانة','مجرة درب التبانة،درب اللبانة','ph','مجرتنا|شريط نجوم في الليل|تُرى بعيدًا عن المدن'],
['الهلال','هلال،القمر الهلال','ph','أول الشهر القمري|يُترقّب في رمضان|قمر نحيل'],
['البدر','القمر المكتمل،القمر،بدر','ph','القمر في منتصف الشهر|مكتمل ومضيء|يُشبَّه به الوجه الجميل'],
['المد الأحمر','مد أحمر،الطحالب الحمراء','ph','البحر يتلون بالأحمر|سببه طحالب|يقتل الأسماك'],
['الأمواج المضيئة','البحر المضيء،التلألؤ الحيوي،الشاطئ المضيء','ph','الموج يلمع بالأزرق ليلًا|كائنات دقيقة مضيئة|يُرى في جزر المالديف'],
['الموجة العاتية','الموج،موجة،الأمواج،موجة عملاقة','ph','موجة ضخمة تلتف|يعشقها راكبو الأمواج|في المحيطات'],
['الدلايات الجليدية','جليد متدلي،الجليد المتدلي','ph','جليد يتدلى من الحواف|يشبه الأسنان|يتكون من قطرات متجمدة'],
['العاصفة الثلجية','عاصفة ثلجية،البليزارد','ph','ثلج ورياح شديدة|تدفن السيارات|رؤية ضعيفة'],
['السحاب الركامي','السحب الركامية،سحابة ركامية،الغيوم الركامية','ph','سحابة عالية كالبرج|تجلب العواصف|شكلها مثل القطن'],
['السحابة العدسية','السحب العدسية،سحابة عدسية','ph','سحابة تشبه الصحن الطائر|تتكون فوق الجبال|ناعمة الحواف'],
['البركان الطيني','بركان طيني،البراكين الطينية','ph','فقاعات طين تخرج من الأرض|ليس فيه حمم|أشهرها في أذربيجان'],
['باموكالي','مدرجات باموكالي،القلعة القطنية','tr','مدرجات بيضاء ومياه زرقاء|في تركيا|اسمها «القلعة القطنية»'],
['الانهيار الأرضي','انهيار أرضي،الانزلاق الأرضي،انزلاق التربة','ph','التربة تنزلق من الجبل|بعد أمطار غزيرة|تقطع الطرق'],
['هالة الشمس','الهالة الشمسية،الهالة،هالة','ph','دائرة ضوء حول الشمس|بسبب بلورات الجليد|تُرى في السماء الصافية'],
['الصدع الزلزالي','الزلزال،زلزال،الصدع،شق الأرض','ph','شق طويل في الأرض|بعد هزة أرضية|حركة الصفائح'],
['الصحراء','صحراء،الصحراء الكبرى','tr','رمال ونخيل|قليلة المطر|الصحراء الكبرى أكبرها الحارة'],
['جبال الهيمالايا','الهيمالايا،هيمالايا،سلسلة جبال','tr','أعلى سلسلة جبال|فيها جبل إيفرست|بين الهند والصين'],
['الوادي','وادي','tr','أرض منخفضة بين جبلين|يجري فيه نهر أحيانًا|خضرة بين القمم'],
['السهل','سهل،السهول','tr','أرض منبسطة واسعة|مناسبة للزراعة|عكس الجبل'],
['الهضبة','هضبة،الهضاب','tr','أرض مرتفعة مسطحة القمة|تشبه الطاولة|حوافها شديدة الانحدار'],
['التلال','التل،تلال،تل','tr','مرتفعات صغيرة ناعمة|أقل من الجبل|خضراء متموجة'],
['شبه الجزيرة','شبه جزيرة','tr','يحيط بها الماء من ثلاث جهات|مثل شبه الجزيرة العربية|متصلة باليابسة'],
['الخليج','خليج','tr','جزء من البحر يدخل في اليابسة|شاطئ مقوّس|مثل الخليج العربي'],
['مضيق جبل طارق','المضيق،مضيق','tr','ممر مائي ضيق بين قارتين|يفصل المغرب عن إسبانيا|يصل الأطلسي بالمتوسط'],
['البحيرة الشاطئية','اللاجون،لاجون،البحيرة الساحلية','tr','مياه فيروزية هادئة|يفصلها حاجز عن البحر|قرب الشواطئ الاستوائية'],
['الشاطئ','شاطئ،الساحل،الشط','tr','رمل وموج|يلتقي فيه البحر باليابسة|مكان المصطافين'],
['النهر','نهر','tr','ماء عذب يجري|ينتهي في البحر|مثل النيل والفرات'],
['البحيرة','بحيرة','tr','ماء تحيط به اليابسة|تعكس الجبال|عذبة غالبًا'],
['المستنقع','مستنقع','tr','أرض مغمورة بالماء الراكد|تكثر فيها الطحالب|موطن التماسيح'],
['غابات المانغروف','المانجروف،أشجار القرم،القرم','tr','أشجار جذورها في ماء البحر|على السواحل الدافئة|جذور متشابكة'],
['الغابة المطيرة','الغابات المطيرة،الغابة الاستوائية،الأمازون','tr','غابة كثيفة ممطرة طوال العام|مثل الأمازون|رئة الأرض'],
['السافانا','سافانا','tr','عشب واسع وأشجار متفرقة|موطن الأسود والزرافات|في أفريقيا'],
['التندرا','تندرا','tr','أرض باردة بلا أشجار|قرب القطب الشمالي|تربة متجمدة'],
['سالار دي أويوني','أويوني،اويوني،سالار دي اويوني،مرآة السماء','tr','أكبر مسطح ملحي|في بوليفيا|يعكس السماء كالمرآة'],
['الجزيرة المرجانية','الحلقة المرجانية','tr','حلقة من المرجان|بحيرة في وسطها|في المحيط الهادئ والمالديف'],
['الأرخبيل','ارخبيل،أرخبيل،مجموعة جزر','tr','مجموعة جزر متقاربة|مثل إندونيسيا والفلبين|جزر متناثرة'],
['الفيورد','فيورد،الفيورد النرويجي','tr','خليج ضيق بين جبال شاهقة|نحتته الأنهار الجليدية|أشهرها في النرويج'],
['مونيومنت فالي','مونومنت فالي،وادي النصب','tr','صخور حمراء ضخمة في الصحراء|في أمريكا|ظهرت في أفلام الغرب الأمريكي'],
['برايس كانيون','الهودو،الأعمدة الصخرية','tr','آلاف الأعمدة الصخرية البرتقالية|في ولاية يوتا|اسمها «الهودو»'],
['العمود البحري','الصخرة البحرية،عمود بحري','tr','صخرة عالية منفصلة في البحر|نحتتها الأمواج|كانت جزءًا من الجرف'],
['الكهف البحري','كهف بحري،المغارة البحرية','tr','كهف على شاطئ البحر|يدخله الموج|نحتته المياه'],
['تعرج النهر','التعرجات النهرية،منعطف النهر،النهر المتعرج','tr','نهر يلتف كالأفعى|يُرى من الطائرة|يتكون في الأراضي المنبسطة'],
['البحيرة الهلالية','بحيرة هلالية،بحيرة القوس','tr','بحيرة على شكل حدوة|كانت منعطفًا لنهر|انفصلت عن مجراه'],
['فوهة النيزك','فوهة نيزكية،الحفرة النيزكية،فوهة أريزونا','tr','حفرة ضخمة مستديرة|سببها صخرة من الفضاء|في صحراء أريزونا'],
['جبال غويلين','غويلين،قويلين،الجبال الكارستية','tr','جبال كالأصابع وسط الحقول|في الصين|مرسومة على العملة الصينية'],
['ممر العملاق','جسر العملاق،الأعمدة البازلتية','tr','أعمدة صخرية سداسية|في أيرلندا الشمالية|تقول الأسطورة إن عملاقًا بناها'],
['الغطاء الجليدي','القارة القطبية،أنتاركتيكا،انتاركتيكا،القطب الجنوبي','tr','جليد يغطي قارة كاملة|في القطب الجنوبي|أكبر خزان ماء عذب'],
['المنحدرات النهرية','المياه البيضاء،الجنادل،منحدرات النهر','tr','ماء سريع بين الصخور|رياضة التجديف بالقوارب|زبد أبيض'],
['النبع','الينبوع،عين ماء،العين','tr','ماء يخرج من باطن الأرض|عذب وبارد|مصدر للأنهار'],
['العين الحارة','عين حارة،الحمامات الطبيعية','tr','ماء ساخن طبيعي|ألوانه زاهية في يلوستون|يتصاعد منه البخار'],
['البحر الميت','بحر الميت','tr','أخفض نقطة على اليابسة|لا يغرق فيه أحد|ملحه يتكتل على الشاطئ'],
['الصحراء البيضاء','صخرة الفطر،الصحراء البيضا','tr','صخور كلسية تشبه الفطر|في مصر|قرب واحة الفرافرة'],
['السينوت','سينوت،سينوتي،البئر الطبيعية','tr','بئر طبيعي فيه ماء فيروزي|في المكسيك|كان مقدسًا عند المايا'],
['الحفرة الانهدامية','الحفرة الأرضية،هبوط أرضي،الهبوط الأرضي','tr','الأرض تنهار فجأة|تبتلع الشوارع والبيوت|سببها ذوبان الصخور تحتها'],
['كابادوكيا','كبادوكيا،مداخن الجنيات','tr','صخور مخروطية ومناطيد|في تركيا|بيوت منحوتة في الصخر'],
['النفق البركاني','أنبوب الحمم،كهف الحمم','tr','نفق صنعته الحمم السائلة|بعد ثوران بركان|جدران متموجة'],
].map(([a,alt,c,k])=>({a,alt,c,kw:k.split('|'),qt:'ما هذه الظاهرة أو التضريسة؟',ph:1}));
const CN=[['all','الكل'],['noimg','بانتظار صورة'],['ph','ظواهر طبيعية'],['tr','تضاريس']];
// يقرأ أسماء الصور الموجودة في مجلد اللعبة (السيرفر يرجعها قائمة)، ويربط كل صورة بسؤالها حسب الاسم
const nfc=t=>String(t).normalize('NFC').trim();
function loadDir(m){const g=GM[m],base='images/'+g.dir+'/';
 const put=files=>{const by={};files.forEach(f=>{const n=nfc(f.replace(/\.[a-z0-9]+$/i,''));if(!by[n])by[n]=f});const FC=FOCUS[g.dir]||{};const TB={};Object.entries(TITLEBOX[g.dir]||{}).forEach(([k,v])=>TB[nfc(k)]=v);g.Q.forEach(q=>{const f=by[nfc(q.a)];q.img=f?[base+encodeURIComponent(f),340,200]:null;q.fc=f&&FC[nfc(q.a)]||null;q.tb=f&&TB[nfc(q.a)]||null;q.lz=1})};
 return fetch(base,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(put,()=>put(g.Q.map(q=>q.a+'.jpg')))}
const SECS=[[1,'القسم الأول'],[2,'القسم الثاني'],[3,'القسم الثالث']];
const GM={jobs:{n:'خمّن المهنة',tag:'مهن',logo:'تحدّي المِهَن',Q:QJ,C:CJ,u:'صورة',th:5,d:q=>q.img?photo(q):svg(SC[q.d]())},
 cur:{n:'خمّن العملة',tag:'عملات',logo:'تحدّي العملات',Q:QC,C:CC,u:'عملة',th:0,d:q=>q.img?photo(q):svg(note(q))},
 bread:{n:'خمّن الخبز',tag:'خبز',logo:'تحدّي الخبز',Q:QB,C:CB,u:'نوع خبز',th:6,d:q=>q.img?photo(q):svg(BR[q.d]())},
 myth:{n:'خمّن الأسطورة',tag:'أساطير',logo:'تحدّي الأساطير',Q:QM,C:CM,u:'أسطورة',th:4,d:q=>q.img?photo(q):svg(MY[q.d]())},
 fruit:{n:'خمّن الفاكهة',tag:'فواكه',logo:'تحدّي الفواكه',Q:QF,C:CF,u:'فاكهة',th:0,d:q=>q.img?photo(q):ph(q)},
 actors:{n:'الممثلون العرب',tag:'ممثلون',logo:'تحدّي الممثلين',Q:QA,C:CA,u:'ممثل',th:0,sec:2,d:q=>q.img?photo(q):ph(q)},
 cars:{n:'السيارات',tag:'سيارات',logo:'تحدّي السيارات',Q:QV,C:CV,u:'سيارة',th:0,sec:2,d:q=>q.img?photo(q):ph(q)},
 inv:{n:'الأجهزة والاختراعات',tag:'اختراعات',logo:'تحدّي الاختراعات',Q:QI,C:CI,u:'اختراع',th:0,sec:2,d:q=>q.img?photo(q):ph(q)},
 brand:{n:'العلامات التجارية',tag:'علامات',logo:'تحدّي العلامات',Q:QR,C:CR,u:'علامة',th:0,sec:2,d:q=>q.img?photo(q):ph(q)},
 west:{n:'الممثلون الغربيون',tag:'هوليوود',logo:'تحدّي هوليوود',Q:QW,C:CW,u:'ممثل',th:0,sec:2,d:q=>q.img?photo(q):ph(q)},
 sea:{n:'الكائنات البحرية',tag:'بحر',logo:'تحدّي البحار',Q:QS,C:CS,u:'كائن',th:0,sec:2,d:q=>q.img?photo(q):ph(q)},
 toon:{n:'خمّن الشخصية الكرتونية',tag:'كرتون',logo:'تحدّي الكرتون',Q:QK,C:CK,u:'شخصية',th:25,sec:3,dir:'cartoons',d:q=>q.img?photo(q):ph(q)},
 poster:{n:'خمّن الفيلم من البوستر',tag:'أفلام',logo:'تحدّي الأفلام',Q:QP,C:CP,u:'فيلم',th:28,sec:3,dir:'posters',d:q=>q.img?photo(q):ph(q)},
 kids:{n:'مشاهير وهم صغار',tag:'مشاهير صغار',logo:'تحدّي المشاهير',Q:QY,C:CY,u:'مشهور',th:7,sec:3,dir:'kids',d:q=>q.img?photo(q):ph(q)},
 devices:{n:'أجهزة وموديلات شهيرة',tag:'أجهزة',logo:'تحدّي الأجهزة',Q:QD,C:CD,u:'جهاز',th:6,sec:3,dir:'devices',d:q=>q.img?photo(q):ph(q)},
 nature:{n:'ظواهر طبيعية وتضاريس',tag:'طبيعة',logo:'تحدّي الطبيعة',Q:QN,C:CN,u:'صورة',th:0,sec:3,dir:'nature',d:q=>q.img?photo(q):ph(q)}};
const draw=q=>q.ph&&!q.img?ph(q):GM[mode].d(q);
// HAS: أرقام الأسئلة التي لها صورة، TH: صورة بطاقة كل لعبة (data/index.js يولّده tools/make-index.cjs)
{const H=KD.HAS||{},T=KD.TH||{};for(const m in GM){const Q=GM[m].Q;(H[m]||[]).forEach(k=>{if(Q[k])Q[k].hi=1});if(T[m]&&Q[GM[m].th]&&!Q[GM[m].th].img)Q[GM[m].th].img=T[m]}}
const DF={jobs:'jobs',cur:'currency',bread:'bread',myth:'myth',fruit:'fruit',actors:'actors',cars:'cars',inv:'inventions',brand:'brands',west:'west',sea:'sea'},LDP={},LDD={};
function loadData(m){if(!LDP[m]&&GM[m]&&GM[m].dir)LDP[m]=loadDir(m).then(()=>{LDD[m]=1});if(!LDP[m])LDP[m]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='data/'+DF[m]+'.js?v=5';// غيّر الرقم مع ?v= في index.html عند تحديث الصور
 s.onload=()=>{(ATT[m]||[]).forEach(f=>f());LDD[m]=1;ok()};s.onerror=()=>{delete LDP[m];s.remove();no(new Error(m))};document.head.appendChild(s)});return LDP[m]}
function withData(ms,go){ms=ms.filter(m=>!LDD[m]);if(!ms.length)return go();const o=$('ldov');o.hidden=false;o.classList.remove('err');
 Promise.all(ms.map(loadData)).then(()=>{o.hidden=true;go()},()=>{o.classList.add('err')})}

/* ============ الحالة ============ */
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem('mihan_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('mihan_'+k,JSON.stringify(v))}catch(e){}}};
let mode='jobs',Q=QJ,CATS=CJ,cat='all',dur=store.get('dur',30),sound=store.get('sound',true),ok=0,bad=0,wrong=[],answered=false;
let order=[],i=0,phase='idle',deadline=0,tick=null,hintLvl=0,lastBeep=99;
const shuffle=a=>{for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// الإجابة مع علم الدولة (إن وُجد) تظهر بعد كشف الإجابة
const ansH=q=>esc(q.a)+(q.fl?` <span class="acty"><img class="flg" src="${q.fl}" alt="">${esc(q.cn)}</span>`:"");
const COLS=['#e23d4a','#2f8cff','#2aa775','#f2a630','#8d4bd1','#e0567f','#18a0b0'];
const colOf=n=>COLS[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%COLS.length];

/* ============ الصوت ============ */
let ac=null;const beep=(f=880,d=.12,v=.15)=>{if(!sound)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.stop(ac.currentTime+d)}catch(e){}};
const fanfare=()=>[523,659,784,1046].forEach((f,k)=>setTimeout(()=>beep(f,.18,.18),k*120));

/* ============ العرض ============ */
function renderChips(){$('chips').innerHTML=CATS.map(([k,n])=>k=='sep'?`<span class="sepc">${n}</span>`:k=='noimg'&&k!=cat&&!Q.some(noImg)?'':`<button class="chip" data-c="${k}" aria-pressed="${k==cat}">${n}<b>${Q.filter(q=>inCat(q,k)).length}</b></button>`).join('')}
let started=false,RES={};
const isLive=()=>document.body.classList.contains('lvm');// وضع البث مُعرَّف لاحقًا داخل كتلة خاصة
/* المراجعة الذكية صفحة مستقلة (انظر «مركز المراجعة» أدناه). من اللعب الفردي يُسجَّل الخطأ فقط فيدخل المراجعة. */
function srsMark(q,y){if(isLive()||!q||y||noImg(q))return;const S=store.get('srs_'+mode,{}),r=S[q.a]||{b:0,t:0,n:0,w:0};
 r.b=r.b>=3?1:0;r.t=Date.now();r.w=(r.w||0)+1;S[q.a]=r;store.set('srs_'+mode,S)}
function build(list){const ks=Q.map((q,k)=>k).filter(k=>inCat(Q[k],cat));order=list?shuffle(list):shuffle(ks);i=0;ok=0;bad=0;wrong=[];RES={};started=false;tally();if(!order.length){stopTimer();phase='idle';answered=false;$('img').innerHTML='<div class="waitmsg" style="display:grid">لا توجد أسئلة هنا بعد</div>';$('go').hidden=true;$('ctrl').hidden=true;$('who').disabled=true;$('who').value='';$('slots').innerHTML='';$('hint').textContent='';$('res').textContent='';$('side').classList.remove('shown');$('cnt').textContent='';return}$('go').hidden=false;show()}
function tally(){$('ok').textContent=ok;$('bad').textContent=bad;$('left').textContent=Math.max(0,order.length-ok-bad);$('redo').hidden=!wrong.length}
function show(){const q=Q[order[i]];stopTimer();phase=started?'run':'idle';hintLvl=0;seed=order[i]*97+13;
 const box=$('img');box.classList.remove('in','shown');box.classList.toggle('wait',!started);delete box.dataset.full;box.innerHTML=draw(q)+'<div class="ans" id="ansOv"></div><div class="waitmsg"><button class="bigstart" type="button">▶ ابدأ</button></div>';void box.offsetWidth;box.classList.add('in');
 $('ansOv').textContent=q.a;$('ans').innerHTML=ansH(q);$('alt').innerHTML=q.alt?'<b>إجابات أخرى مقبولة</b>'+esc(q.alt):'';
 const wc=q.a.trim().split(/\s+/).length;$('words').textContent=wc==1?'الإجابة كلمة واحدة':wc==2?'الإجابة كلمتان':`الإجابة ${wc} كلمات`;
 $('slots').innerHTML='';$('hint').textContent='';$('clues').innerHTML='';$('side').classList.remove('shown');
 $('cnt').textContent=`الصورة ${i+1} من ${order.length}`;answered=false;$('catn').textContent=mode=='cur'?'🌍 '+q.cty:CATS.find(c=>c[0]==cat)[1];$('catn').style.cssText='';if(mode=='cur')$('catn').innerHTML=`ما عملة ${esc(q.cty)}؟ <img class="flg" src="${q.flag}" alt="">`;else $('catn').textContent=q.qt||CATS.find(c=>c[0]==cat)[1];$('catn').classList.add('qq');$('qtxt').innerHTML=mode=='cur'?`ما عملة هذه الدولة؟<span class="cty"><img class="flg" src="${q.flag}" alt="">${esc(q.cty)}</span>`:esc(q.qt||'ما الإجابة؟');$('qtxt').classList.toggle('long',mode!='cur');$('res').textContent='';$('res').className='res';$('who').value='';$('who').disabled=false;
 $('go').textContent=started?'التالي ⟵':'▶ ابدأ';$('go').classList.remove('rev');$('ctrl').hidden=!started;$('who').disabled=!started;paintSave();
 $('foot').innerHTML=started?'اكتب إجابتك <i>واضغط تحقق</i>':'جاهز؟ <i>اضغط ابدأ</i>';
 const rs=RES[order[i]];if(rs){answered=true;$('who').disabled=true;$('res').textContent=rs=='ok'?'✔ صح!':rs=='rev'?'👁 تم عرض الإجابة':'✘ خطأ';$('res').className='res '+(rs=='ok'?'y':'n');phase='shown';showFull(q,box);box.classList.add('shown');$('side').classList.add('shown');$('foot').innerHTML='الإجابة: <i>'+ansH(q)+'</i>'}}
function paintSave(){const q=Q[order[i]];if(!q)return;const s=SAVED.has(q.a);$('saveb').textContent=s?'★ في المحفوظات':'☆ حفظ';$('saveb').classList.toggle('saved',s);const f=FAV.has(q.a);$('favb').textContent=f?'❤ في المفضلة':'♡ مفضلة';$('favb').classList.toggle('fav',f)}
function letters(q,reveal){const plain=q.a.replace(/[ً-ْ]/g,'');$('slots').innerHTML=[...plain].map((ch,k)=>ch==' '?'<span class="gap"></span>':`<span>${reveal&&k==0?esc(ch):''}</span>`).join('')}
function hint(){const q=Q[order[i]];if(!q)return;hintLvl=Math.min(hintLvl+1,3);
 if(hintLvl>=1)letters(q,hintLvl>=2);
 $('hint').textContent=hintLvl==1?`عدد الحروف: ${q.a.replace(/[ً-ْ\s]/g,'').length}`:hintLvl==2?'الحرف الأول ظاهر':(mode=='cur'?q.h:'الحرف الأخير: '+[...q.a.replace(/[\u064B-\u0652\s]/g,'')].pop());showClues(hintLvl);beep(660,.08)}
// جمل مفتاحية (q.kw): تظهر واحدة مع كل تلميح، وكلها عند كشف الإجابة، وفي البث واحدة كل ٥ ثوانٍ
function showClues(n){const q=Q[order[i]],k=(q&&q.kw)||[];$('clues').innerHTML=k.slice(0,Math.min(n,k.length)).map(t=>'<li>'+esc(t)+'</li>').join('')}
function start(){started=true;phase='run';$('img').classList.remove('wait');$('go').textContent='التالي ⟵';$('ctrl').hidden=false;$('who').disabled=false;$('foot').innerHTML='اكتب إجابتك <i>واضغط تحقق</i>';setTimeout(()=>$('who').focus({preventScroll:true}),30);beep(740,.1)}
function stopTimer(){clearInterval(tick);tick=null}
function showFull(q,box){const sv=box&&box.querySelector('svg');if(q&&q.fc&&q.img&&sv&&!box.dataset.full){box.dataset.full=1;sv.outerHTML=photoFocus(q,true);return}if(q&&q.tb&&q.img&&sv&&!box.dataset.full){box.dataset.full=1;sv.outerHTML=photo(Object.assign({},q,{tb:null}));return}if(q&&q.full&&sv&&!box.dataset.full){box.dataset.full=1;sv.outerHTML=photo(Object.assign({},q,{img:q.full}))}}
function reveal(){stopTimer();phase='shown';showFull(Q[order[i]],$('img'));showClues(99);$('img').classList.add('shown');$('side').classList.add('shown');$('foot').innerHTML='الإجابة: <i>'+ansH(Q[order[i]])+'</i>';if(!answered)mark(false,true)}
function step(d){if(!order.length)return;if(d>0&&i==order.length-1&&ok+bad>=order.length){done();return}i=(i+d+order.length)%order.length;show()}
function main(){if(!order.length)return;if(!started)start();else step(1)}
const norm=t=>t.toLowerCase().replace(/&/g,' and ').replace(/[.,:;!?"'’`\-–_()]/g,' ').replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim().split(/\s+/).map(w=>w.replace(/^ال(?=..)/,'')).join(' ');
function mark(y,timeout){answered=true;$('who').disabled=true;const q=Q[order[i]];if(RES[order[i]]){if(phase!='shown')reveal();return}RES[order[i]]=y?'ok':timeout?'rev':'bad';srsMark(q,y);
 if(y){ok++;$('res').textContent='✔ صح!';$('res').className='res y';fanfare()}else{bad++;wrong.push(order[i]);$('res').textContent=timeout?'👁 تم عرض الإجابة':'✘ خطأ';$('res').className='res n';beep(220,.3,.15)}tally();
 if(phase!='shown')reveal()}
const SKW=['the','a','an','ذا','دا','ذي','دي'];
const sk=t=>norm(t).replace(/[ؤ]/g,'و').replace(/[ئ]/g,'ي').split(' ').filter(w=>w&&!SKW.includes(w)).join('').replace(/[غقجك]/g,'ك').replace(/[طت]/g,'ت').replace(/[ثذزسص]/g,'س').replace(/[ضدظ]/g,'د').replace(/[اويءى]/g,'').replace(/[aeiouy]/g,'');
const skw=t=>norm(t).split(' ').filter(w=>w&&!SKW.includes(w)).length;
const looseOK=(q,v)=>{if(!q.lz)return false;const x=sk(v),n=skw(v);return x.length>=3&&[q.a,...(q.alt?q.alt.split('،'):[])].some(a=>sk(a)===x&&skw(a)===n)};
function check(){if(answered||phase=='shown'||!order.length)return;const v=norm($('who').value);if(!v)return;if(!started)start();
 const q=Q[order[i]];const ans=[q.a,...(q.alt?q.alt.split('،'):[])].map(norm);mark(ans.includes(v)||looseOK(q,$('who').value))}
function done(){$('wn').textContent=`${ok} من ${order.length}`;$('wp').textContent=wrong.length?`أخطأت في ${wrong.length} — راجعها`:'كلها صح 👏';$('again2').hidden=!wrong.length;$('win').classList.add('on');fanfare();if(!wrong.length)confetti()}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=$('conf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
 const ps=Array.from({length:160},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height,v:2+Math.random()*4,r:Math.random()*6,c:pick(['#62d4ff','#f6c84a','#ff5d73','#36e09a','#fff'])}));let f=0;
 const run=()=>{x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.y+=p.v;p.x+=Math.sin((p.y+p.r*20)/30);x.fillStyle=p.c;x.fillRect(p.x,p.y,6,10)});if(++f<260)requestAnimationFrame(run);else x.clearRect(0,0,c.width,c.height)};run()}
/* ملء الشاشة: يعمل في كل الصفحات، ويختفي الزر في الأجهزة التي لا تدعمه (آيفون) */
const D=document,fsEl=()=>D.fullscreenElement||D.webkitFullscreenElement,fsOK=!!(D.fullscreenEnabled||D.webkitFullscreenEnabled);
const fsToggle=()=>{try{const r=D.documentElement;if(fsEl())(D.exitFullscreen||D.webkitExitFullscreen).call(D);else{const p=(r.requestFullscreen||r.webkitRequestFullscreen).call(r);p&&p.catch&&p.catch(()=>{})}}catch(e){}};
const fsPaint=()=>{const on=!!fsEl();D.body.classList.toggle('isfs',on);D.querySelectorAll('.fsb').forEach(b=>{b.title=on?'خروج من ملء الشاشة':'ملء الشاشة'});$('full').textContent=on?'✕ خروج من ملء الشاشة':'⛶ ملء الشاشة'};
D.body.classList.toggle('nofs',!fsOK);D.addEventListener('fullscreenchange',fsPaint);D.addEventListener('webkitfullscreenchange',fsPaint);

/* ============ الأحداث ============ */
$('chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;cat=b.dataset.c;store.set('cat_'+mode,cat);renderChips();build()});
$('go').onclick=main;$('img').addEventListener('click',e=>{if(e.target.closest('.bigstart')&&!started)start()});$('prevb').onclick=()=>step(-1);$('revb').onclick=()=>{if(!started)start();if(!answered)mark(false,true);else reveal()};
$('saveb').onclick=()=>{const q=Q[order[i]];if(!q)return;SAVED.has(q.a)?SAVED.delete(q.a):SAVED.add(q.a);store.set('saved_'+mode,[...SAVED]);paintSave();renderChips()};$('favb').onclick=()=>{const q=Q[order[i]];if(!q)return;FAV.has(q.a)?FAV.delete(q.a):FAV.add(q.a);store.set('fav_'+mode,[...FAV]);paintSave();renderChips()};$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);$('hintb').onclick=hint;
$('full').onclick=fsToggle;$('fs2').onclick=fsToggle;$('fsg').onclick=fsToggle;
$('ff').addEventListener('submit',e=>{e.preventDefault();check()});
let MREQ=0;function setMode(m){const id=++MREQ;withData([m],()=>{if(id==MREQ)applyMode(m)})}
function applyMode(m){mode=m;document.body.classList.toggle('cur',m=='cur');const g=GM[m];Q=g.Q;CATS=[...g.C.slice(0,1),['saved','⭐ المحفوظات'],['fav','❤️ المفضلة'],...g.C.slice(1)];SAVED=new Set(store.get('saved_'+m,[]));FAV=new Set(store.get('fav_'+m,[]));cat=store.get('cat_'+m,'all');if(!CATS.some(c=>c[0]==cat))cat='all';
 $('gname').textContent=g.n;$('tagn').textContent=g.tag;$('ltxt').textContent=g.logo;document.title=g.n;
 $('home').hidden=true;renderChips();build()}
function home(){stopTimer();$('home').hidden=false;const m0=mode;
 const card=([k,g])=>{mode=k;const qi=g.th;seed=qi*97+13;return `<button class="gc" data-m="${k}"><div class="gimg">${g.d(g.Q[qi])}</div><b>${g.n}</b><span>${g.Q.length} ${g.u}</span></button>`};
 $('cards').innerHTML=SECS.map(([s,t])=>{const gs=Object.entries(GM).filter(([,g])=>(g.sec||1)==s);return gs.length?`<h2 class="sect">${t}</h2>`+gs.map(card).join(''):''}).join('');mode=m0;
 document.querySelectorAll('.gc').forEach(b=>b.onclick=()=>setMode(b.dataset.m))}
$('homeb').onclick=home;$('backb').onclick=home;
function gallery(){const cn=Object.fromEntries(CATS);$('gcount').textContent=`(${Q.length})`;$('ggrid').innerHTML=Q.map((q,k)=>{seed=k*97+13;return `<button class="gi" data-k="${k}">${draw(q)}<span>${esc(q.a)}</span><small>${cn[q.c]}${q.s?' · من الموقع':''}</small></button>`}).join('');$('gal').showModal()}
$('galb').onclick=gallery;$('gcls').onclick=()=>$('gal').close();
$('gnames').onclick=()=>{const g=$('gal');g.classList.toggle('hide');const hd=g.classList.contains('hide');$('gnames').textContent=hd?'إظهار الأسماء':'إخفاء الأسماء';$('gnames').setAttribute('aria-pressed',!hd)};
$('ggrid').addEventListener('click',e=>{const b=e.target.closest('.gi');if(!b)return;const k=+b.dataset.k;$('gal').close();if(!inCat(Q[k],cat)){cat='all';store.set('cat_'+mode,cat);renderChips();build()}else if(!order.includes(k))build();i=order.indexOf(k);if(i<0)i=0;show()});
$('setb').onclick=()=>$('dlg').showModal();$('cls').onclick=()=>$('dlg').close();
$('redo').onclick=()=>build(wrong.slice());
/* ============ مركز المراجعة الذكية (صفحة مستقلة) ============
   لكل صورة مستوى من 0 إلى 6 محفوظ في الجهاز (srs_<اللعبة>): الصح يرفعه درجة، والخطأ يرجعه للبداية.
   تعود الصورة بعد: فورًا، 10 دقائق، يوم، 3 أيام، أسبوع، 16 يومًا، 35 يومًا. المستوى 4 فما فوق = «أتقنتها».
   الصور الجديدة والضعيفة تُسأل باختيار من 4، ومن المستوى 2 تكتب الإجابة بنفسك (تذكّر حقيقي).
   الخطأ يعود مرة ثانية في نفس الجولة بعد ثلاث صور. أخطاء اللعب الفردي تدخل هنا تلقائيًا. */
const RVI=[0,6e5,864e5,3*864e5,7*864e5,16*864e5,35*864e5],RVMAX=6,RVM=4,RVN=20,RVNEW=8,RVGOAL=20;
const rvLoad=m=>store.get('srs_'+m,{}),rvDue=r=>r.t+RVI[Math.min(r.b,RVMAX)];
const rvPool=m=>GM[m].Q.map((q,k)=>({m,k,q})).filter(x=>x.q&&x.q.a&&!noImg(x.q));
const rvDay=(d=new Date())=>d.toLocaleDateString('en-CA');
function rvStats(m){const S=rvLoad(m),now=Date.now();let nw=0,lr=0,ms=0,due=0,next=Infinity;
 rvPool(m).forEach(({q})=>{const r=S[q.a];if(!r){nw++;return}r.b>=RVM?ms++:lr++;const d=rvDue(r);d<=now?due++:next=Math.min(next,d)});return {nw,lr,ms,due,next,tot:nw+lr+ms}}
function rvStreak(){const L=store.get('rvlog',{}),d=new Date();let s=0;if(!L[rvDay(d)])d.setDate(d.getDate()-1);while(L[rvDay(d)]){s++;d.setDate(d.getDate()-1)}return s}
const arN=(n,one,two,few)=>n==1?one:n==2?two:n>=3&&n<=10?n+' '+few:n+' '+one.split(' ')[0];// عدد مع المعدود بالعربي
const rvWhen=t=>{const s=(t-Date.now())/1e3;return s<60?'الآن':'بعد '+(s<3600?arN(Math.ceil(s/60),'دقيقة','دقيقتين','دقائق'):s<86400?arN(Math.ceil(s/3600),'ساعة','ساعتين','ساعات'):arN(Math.ceil(s/86400),'يوم','يومين','أيام'))};
function rvDraw(x){const m0=mode;mode=x.m;seed=x.k*97+13;try{return draw(x.q)}finally{mode=m0}}
const rvQt=x=>x.m=='cur'?`ما عملة ${esc(x.q.cty)}؟ <img class="flg" src="${x.q.flag}" alt="">`:esc(x.q.qt||'ما الإجابة؟');
let RV=null;
function rvOpen(){$('rv').hidden=false;rvHub()}
function rvClose(){$('rv').hidden=true;RV=null;rvBadge()}
function rvBadge(){let d=0;for(const m in GM)d+=rvStats(m).due;const b=$('rvbadge');if(b)b.textContent=d?`${arN(d,'صورة واحدة','صورتان','صور')} تنتظر مراجعتك`:'تعلّم الصور وثبّتها في ذاكرتك'}
function rvView(v){['rvhub','rvplay','rvend'].forEach(id=>$(id).hidden=id!=v);$('rv').scrollTop=0}
function rvHub(){rvView('rvhub');const L=store.get('rvlog',{}),td=L[rvDay()]||0;let due=0,nw=0,ms=0,tot=0;
 const rows=Object.entries(GM).map(([m,g])=>{const s=rvStats(m);due+=s.due;nw+=s.nw;ms+=s.ms;tot+=s.tot;return [m,g,s]});
 $('rvstats').innerHTML=[['🔥',rvStreak(),'أيام متتالية'],['🎯',`${Math.min(td,RVGOAL)}/${RVGOAL}`,'هدف اليوم',Math.min(1,td/RVGOAL)],['⏰',due,'تنتظر المراجعة'],['🏆',ms,`أتقنتها من ${tot}`]]
  .map(([i,v,t,p])=>`<div class="rvs"><span>${i}</span><b>${v}</b><small>${t}</small>${p!=null?`<i style="--p:${p}"></i>`:''}</div>`).join('');
 const dn=Math.min(due,RVN),sz=dn+Math.min(nw,RVNEW,RVN-dn);$('rvall').textContent=due?`▶ ابدأ مراجعة اليوم · ${arN(sz,'صورة واحدة','صورتان','صور')}`:nw?'▶ تعلّم صورًا جديدة':'▶ تدرّب قبل موعدك';
 $('rvgames').innerHTML=rows.map(([m,g,s])=>{const pc=n=>(100*n/Math.max(1,s.tot)).toFixed(1)+'%';const th=rvPool(m).find(x=>x.k==g.th)||rvPool(m)[0];
  return `<div class="rvg"><div class="gimg">${th?rvDraw(th):''}</div><div><b>${g.n}</b>
  <div class="rvmb" title="أتقنت ${s.ms} · أتعلّم ${s.lr} · جديدة ${s.nw}"><i class="ms" style="width:${pc(s.ms)}"></i><i class="lr" style="width:${pc(s.lr)}"></i></div>
  <small>${s.due?`<em>${s.due} تنتظرك الآن</em> · `:''}أتقنت ${s.ms} من ${s.tot}${!s.due&&s.next<Infinity?` · القادمة ${rvWhen(s.next)}`:''}</small></div>
  <button class="btn" data-rm="${m}">${s.due?'راجع':s.nw?'تعلّم':'تدرّب'}</button></div>`}).join('');
 const hard=[];for(const m in GM){const S=rvLoad(m);rvPool(m).forEach(x=>{const r=S[x.q.a];if(r&&(r.w||0)>=2&&r.b<RVM)hard.push(Object.assign(x,{w:r.w}))})}
 hard.sort((a,b)=>b.w-a.w);RV={hard:hard.slice(0,12)};
 $('rvhard').innerHTML=hard.length?`<h3>😓 الأصعب عليك</h3><div class="rvhl">${RV.hard.map(x=>`<span>${esc(x.q.a)} <small>✘${x.w}</small></span>`).join('')}</div><button class="btn" id="rvhardb">ركّز على الأصعب</button>`:'';
 if(hard.length)$('rvhardb').onclick=()=>rvStart(RV.hard.slice(),Object.keys(GM))}
function rvPick(ms){const now=Date.now(),due=[],fresh=[],later=[];
 ms.forEach(m=>{const S=rvLoad(m);rvPool(m).forEach(x=>{x.r=S[x.q.a];(!x.r?fresh:rvDue(x.r)<=now?due:later).push(x)})});
 shuffle(due).sort((a,b)=>a.r.b-b.r.b);later.sort((a,b)=>rvDue(a.r)-rvDue(b.r));
 let L=due.slice(0,RVN);if(L.length<RVN)L=L.concat(shuffle(fresh).slice(0,Math.min(RVNEW,RVN-L.length)));
 if(!L.length)L=later.slice(0,10);return shuffle(L)}
function rvStart(L,scope){if(!L.length)return;withData([...new Set(L.map(x=>x.m))],()=>{RV={list:L,scope,i:0,ok:0,bad:0,up:0,miss:[],n:L.length};rvView('rvplay');rvShow()})}
function rvOpts(x){const P=rvPool(x.m).map(y=>y.q).filter(q=>norm(q.a)!=norm(x.q.a)),sg=q=>!x.q.g||q.g==x.q.g;
 const out=[];for(const q of [...shuffle(P.filter(q=>q.c==x.q.c&&sg(q))),...shuffle(P.filter(sg)),...shuffle(P)]){if(out.length>=3)break;if(!out.some(o=>o.a==q.a))out.push(q)}return shuffle([x.q,...out])}
function rvShow(){const x=RV.list[RV.i],r=rvLoad(x.m)[x.q.a],typed=!x.re&&r&&r.b>=2;RV.ans=false;
 $('rvpi').style.width=(100*RV.i/RV.list.length)+'%';$('rvpn').textContent=`${RV.i+1} / ${RV.list.length}`;
 delete $('rvimg').dataset.full;$('rvimg').innerHTML=rvDraw(x);$('rvtag').textContent=GM[x.m].tag;$('rvqt').innerHTML=rvQt(x);
 $('rvlvl').innerHTML=x.re?'↺ محاولة ثانية — ثبّتها':!r?'🆕 صورة جديدة':`المستوى <span class="rvdots">${[...Array(RVMAX)].map((_,k)=>`<i class="${k<r.b?'on':''}"></i>`).join('')}</span>`;
 $('rvfb').innerHTML='';$('rvnext').hidden=true;$('rvidk').hidden=false;
 $('rvopts').hidden=typed;$('rvform').hidden=!typed;$('rvin').value='';$('rvin').disabled=false;
 if(typed)setTimeout(()=>$('rvin').focus({preventScroll:true}),30);
 else $('rvopts').innerHTML=rvOpts(x).map((q,k)=>`<button class="rvo" data-a="${esc(q.a)}"><kbd>${k+1}</kbd>${esc(q.a)}</button>`).join('')}
function rvAnswer(y,given){if(!RV||RV.ans)return;RV.ans=true;const x=RV.list[RV.i],now=Date.now();
 document.querySelectorAll('.rvo').forEach(b=>{b.disabled=true;if(b.dataset.a==x.q.a)b.classList.add('y');else if(b.dataset.a===given)b.classList.add('n')});$('rvin').disabled=true;$('rvidk').hidden=true;
 showFull(x.q,$('rvimg'));let msg='';
 if(!x.re){const S=rvLoad(x.m),r=S[x.q.a]||{b:0,t:0,n:0,w:0},b0=r.b;
  r.b=y?Math.min(b0+1,RVMAX):b0>=3?1:0;r.t=now;r.n=(r.n||0)+1;if(!y)r.w=(r.w||0)+1;S[x.q.a]=r;store.set('srs_'+x.m,S);
  const L=store.get('rvlog',{});L[rvDay()]=(L[rvDay()]||0)+1;store.set('rvlog',L);
  if(y){RV.ok++;if(r.b>b0)RV.up++;msg=r.b>=RVM&&b0<RVM?'🏆 أتقنتها! ':'';msg+=`تعود لك ${rvWhen(now+RVI[r.b])}`}
  else{RV.bad++;RV.miss.push(x);msg='ستعود لك بعد قليل في هذه الجولة'}}
 else msg=y?'👍 ثبتت':'لا بأس — ستعود في الجولة القادمة';
 if(!y&&!x.re)RV.list.splice(Math.min(RV.i+4,RV.list.length),0,Object.assign({},x,{re:true}));
 const kw=(x.q.kw||[]).map(t=>'<li>'+esc(t)+'</li>').join('');
 $('rvfb').innerHTML=`<div class="res ${y?'y':'n'}">${y?'✔ صح!':'✘ '+(given?'إجابتك: '+esc(given):'لا بأس')}</div>
  <div class="rva"><small>الإجابة</small><b>${ansH(x.q)}</b>${x.q.alt?`<p>يُقبل أيضًا: ${esc(x.q.alt)}</p>`:''}</div>${kw?`<ul class="clues">${kw}</ul>`:''}<p class="rvwhen">${msg}</p>`;
 y?beep(880,.12):beep(220,.3,.15);$('rvnext').hidden=false;$('rvnext').focus({preventScroll:true})}
function rvNext(){if(!RV)return;RV.i++;RV.i>=RV.list.length?rvEnd():rvShow()}
function rvEnd(){rvView('rvend');const t=RV.ok+RV.bad,p=t?Math.round(100*RV.ok/t):0;let nx=Infinity;for(const m of RV.scope)nx=Math.min(nx,rvStats(m).next);
 let due=0;for(const m of RV.scope)due+=rvStats(m).due;
 $('rvend').innerHTML=`<div class="crown">انتهت الجولة</div><div class="rvbig">${p}%</div><p class="hs">أجبت صح ${RV.ok} من ${t} · ارتقى مستوى ${arN(RV.up,'صورة واحدة','صورتين','صور')} · 🔥 ${arN(rvStreak(),'يوم','يومين','أيام')} متتالية</p>
  ${RV.miss.length?`<h3>تحتاج تثبيت</h3><div class="rvhl">${RV.miss.map(x=>`<span>${ansH(x.q)}</span>`).join('')}</div>`:'<p class="rvwhen">كلها صح 👏</p>'}
  <p class="rvwhen">${due?`ما زال ينتظرك ${arN(due,'صورة واحدة','صورتين','صور')}`:nx<Infinity?`المراجعة القادمة ${rvWhen(nx)}`:''}</p>
  <button class="go" id="rvagain">جولة أخرى</button> <button class="btn" id="rvhome">العودة للمراجعة</button>`;
 $('rvagain').onclick=()=>rvStart(rvPick(RV.scope),RV.scope);$('rvhome').onclick=rvHub;if(t&&!RV.bad){fanfare();confetti()}}
$('rvopen').onclick=$('rvopen2').onclick=rvOpen;$('rvback').onclick=()=>{if(!$('rvplay').hidden&&RV&&RV.ok+RV.bad)rvEnd();else if(!$('rvhub').hidden)rvClose();else rvHub()};
$('rvall').onclick=()=>{const s=Object.keys(GM);rvStart(rvPick(s),s)};
$('rvgames').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b)rvStart(rvPick([b.dataset.rm]),[b.dataset.rm])});
$('rvopts').addEventListener('click',e=>{const b=e.target.closest('.rvo');if(b)rvAnswer(b.dataset.a==RV.list[RV.i].q.a,b.dataset.a)});
$('rvform').addEventListener('submit',e=>{e.preventDefault();const v=$('rvin').value.trim();if(!v||RV.ans)return;const q=RV.list[RV.i].q;rvAnswer([q.a,...(q.alt?q.alt.split('،'):[])].map(norm).includes(norm(v))||looseOK(q,v),v)});
$('rvidk').onclick=()=>rvAnswer(false,'');$('rvnext').onclick=rvNext;$('rvquit').onclick=()=>RV&&RV.ok+RV.bad?rvEnd():rvHub();
document.addEventListener('keydown',e=>{if($('rv').hidden||$('rvplay').hidden||!RV||RV.ans||e.target.tagName=='INPUT')return;const b=document.querySelectorAll('.rvo')[+e.key-1];if(b&&!$('rvopts').hidden){e.preventDefault();b.click()}});
rvBadge();
const sb=$('snd');const paintS=()=>{sb.textContent=sound?'🔊 الصوت':'🔇 صامت';sb.setAttribute('aria-pressed',sound)};paintS();sb.onclick=()=>{sound=!sound;store.set('sound',sound);paintS()};
$('end').onclick=()=>build();
$('again').onclick=()=>{$('win').classList.remove('on');build()};
$('again2').onclick=()=>{$('win').classList.remove('on');build(wrong.slice())};
document.addEventListener('keydown',e=>{if(e.target.tagName=='INPUT'||e.target.tagName=='SELECT'||$('dlg').open||$('gal').open||$('lvdlg').open||$('win').classList.contains('on')||!$('home').hidden)return;
 if(e.code=='Space'){e.preventDefault();main()}else if(e.key=='ArrowLeft')step(1);else if(e.key=='ArrowRight')step(-1);else if(e.key=='h'||e.key=='ا')hint();else if(e.key=='f')fsToggle()});

/* ============ بث تيك توك (بيتا) ============ */
const LV={ws:null,want:false,user:store.get('lv_user',''),auto:store.get('lv_auto',true),delay:store.get('lv_delay',6),feed:[],t:null,rt:null};
let LVW={};
const lvSt=(t,c)=>{$('lvst').textContent=t;$('lvst').className='lvst '+(c||'');$('liveb').classList.toggle('on',c=='ok');$('liveh').classList.toggle('on',c=='ok')};
// طريقة ربط واحدة: سيرفر اللعبة نفسه يقرأ تعليقات البث باسم الحساب. لو فُتحت اللعبة كملف من الجهاز نستخدم سيرفر الرابط.
const LVSRV=/^https?:$/.test(location.protocol)?location.origin:'https://tiktok-live-link.onrender.com';
function lvUrl(){return LVSRV.replace(/^http/i,'ws')+'/?user='+encodeURIComponent(LV.user.trim().replace(/^@/,''))}
function lvConnect(){lvClose(true);LV.want=true;
 if(!LV.user.trim()){lvSt('اكتب اسم حسابك أولاً','bad');return}
 if(!/^[a-z0-9._]{2,30}$/i.test(LV.user.trim().replace(/^@/,''))){lvSt('اسم الحساب غير صحيح — حروف إنجليزية وأرقام و . _ فقط','bad');return}
 lvSt('جارٍ الاتصال…','wait');
 try{LV.ws=new WebSocket(lvUrl())}catch(e){lvSt('تعذّر الاتصال','bad');return}
 LV.ws.onopen=()=>{lvSt('متصل — بانتظار البث…','ok');$('lvfeed').hidden=false};
 LV.ws.onmessage=e=>{let o;try{o=JSON.parse(e.data)}catch(_){return}lvMsg(o)};
 LV.ws.onerror=()=>{};
 LV.ws.onclose=()=>{if(!LV.want)return;lvSt('انقطع الاتصال — إعادة المحاولة…','bad');clearTimeout(LV.rt);LV.rt=setTimeout(()=>{if(LV.want)lvConnect()},4000)}}
function lvClose(keep){if(!keep)LV.want=false;clearTimeout(LV.rt);if(LV.ws){LV.ws.onclose=null;try{LV.ws.close()}catch(e){}LV.ws=null}if(!keep){lvSt('غير متصل','');$('lvfeed').hidden=true}}
function lvMsg(o){
 if(o.event=='status'){const d=o.data||{};lvSt(d.msg||d.state,d.state=='connected'?'ok':d.state=='error'||d.state=='offline'?'bad':'wait');return}
 if(o.event&&!/^(chat|comment)$/i.test(o.event))return;
 const d=o.data||o,u=d.user||d,c=d.comment||d.text||d.message;if(!c||typeof c!='string')return;
 const pic=u.profilePictureUrl||(u.avatarThumb&&u.avatarThumb.urlList&&u.avatarThumb.urlList[0])||(u.profilePicture&&u.profilePicture.urls&&u.profilePicture.urls[0])||'';
 lvChat({id:String(u.uniqueId||u.displayId||''),name:String(u.nickname||u.uniqueId||'مشاهد'),pic:typeof pic=='string'?pic:'',c})}
function lvMatch(q,c){const nc=norm(c.replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' '));if(!nc)return false;
 const ans=[q.a,...(q.alt?q.alt.split('،'):[])].map(norm).filter(Boolean);
 return ans.some(a=>nc==a||(a.length>=3&&(' '+nc+' ').includes(' '+a+' ')))||looseOK(q,c)}
function lvAv(m){const ini=esc([...(m.name||'؟')][0]);return `<span class="lvav" style="background:${colOf(m.name||'x')}">${ini}${m.pic&&/^https?:/.test(m.pic)?`<img src="${esc(m.pic)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span>`}
function lvFeed(m,good){LV.feed.unshift({m,good});LV.feed.length=Math.min(LV.feed.length,7);
 $('lvlist').innerHTML=LV.feed.map(({m,good})=>`<li class="${good?'g':''}">${lvAv(m)}<b>${esc(m.name)}</b><span>${esc(m.c.slice(0,60))}</span>${good?'<i>✔</i>':''}</li>`).join('')}
function lvChat(m){
 const can=!$('home').hidden?false:started&&phase=='run'&&!answered&&!RES[order[i]];
 const q=Q[order[i]],good=can&&q&&lvMatch(q,m.c);lvFeed(m,good);if(!good)return;
 const k=order[i];LVW[k]=m;mark(true);lvWin(m);
 if(LV.auto){clearTimeout(LV.t);LV.t=setTimeout(()=>{if(order[i]===k&&phase=='shown'&&$('home').hidden)step(1)},LV.delay*1000)}}
function lvWin(m){const box=$('img');box.querySelector('.lvwin')?.remove();const d=document.createElement('div');d.className='lvwin';
 d.innerHTML=`${lvAv(m)}<div><small>أول إجابة صحيحة</small><b>${esc(m.name)}</b>${m.id?`<em>@${esc(m.id)}</em>`:''}</div><span class="ck">✔</span>`;box.appendChild(d)}
{const _sh=show;show=function(){_sh();const m=LVW[order[i]];if(m&&RES[order[i]])lvWin(m)}}
{const _b=build;build=function(...a){LVW={};clearTimeout(LV.t);return _b(...a)}}
function lvPaint(){$('lvuser').value=LV.user;$('lvauto').checked=LV.auto;$('lvdelay').value=LV.delay}
$('liveb').onclick=$('liveh').onclick=()=>{lvPaint();$('lvdlg').showModal()};$('lvcls').onclick=()=>$('lvdlg').close();
$('lvuser').oninput=e=>{LV.user=e.target.value.trim();store.set('lv_user',LV.user)};
$('lvauto').onchange=e=>{LV.auto=e.target.checked;store.set('lv_auto',LV.auto)};
$('lvdelay').onchange=e=>{LV.delay=Math.max(2,Math.min(30,+e.target.value||6));store.set('lv_delay',LV.delay)};
$('lvgo').onclick=lvConnect;$('lvstop').onclick=()=>lvClose();
/* ============ وضع البث ============ */
{
let PLAY=store.get('play','solo'),PLAYSET=false,LIVEM=false,SC=new Map(),LQ={},LT={},LQT=null;const PTS=[30,20,10],MED=['🥇','🥈','🥉'];
function applyPlay(){LIVEM=PLAY=='live';document.body.classList.toggle('lvm',LIVEM);$('liveh').hidden=!LIVEM;$('msub').innerHTML=LIVEM?'🔴 وضع البث <span class="beta">بيتا</span> — أول ٣ يجاوبون صح: ٣٠ · ٢٠ · ١٠ نقطة':'🎯 اللعب الفردي — راجع بالصور واكتب إجابتك'}
document.querySelectorAll('.mc[data-p]').forEach(b=>b.onclick=()=>{PLAY=b.dataset.p;store.set('play',PLAY);PLAYSET=true;applyPlay();$('msel').hidden=true;$('gsel').hidden=false});
$('mback').onclick=()=>{PLAYSET=false;$('msel').hidden=false;$('gsel').hidden=true};
{const _h=home;home=function(){clearTimeout(LQT);_h();$('msel').hidden=PLAYSET;$('gsel').hidden=!PLAYSET;applyPlay()}}
$('homeb').onclick=$('backb').onclick=()=>home();
{const _sm=setMode;setMode=function(m){_sm(m);if(LIVEM&&(cat=='saved'||cat=='fav')){cat='all';renderChips();build()}if(LIVEM&&!(LV.ws&&LV.ws.readyState==1)){lvPaint();$('lvdlg').showModal()}}}
const rowHTML=(s,k,u)=>`<li>${k<3?MED[k]:'<i>'+(k+1)+'</i>'}${lvAv(s.m)}<b>${esc(s.m.name)}</b><em>${s.p}${u||''}</em></li>`;
function lvBoard(){const a=[...SC.values()].sort((x,y)=>y.p-x.p||x.t-y.t);$('lvboard').hidden=!LIVEM;$('lvbl').innerHTML=a.length?a.slice(0,10).map((s,k)=>rowHTML(s,k)).join(''):'<li class="empty">لسّه ما أحد جاوب — اكتبوا الإجابة في التعليقات!</li>';return a}
function lvTop(){const box=$('img');box.querySelector('.lvtop')?.remove();const W=LQ[order[i]];if(!LIVEM||!W||!W.length)return;const d=document.createElement('div');d.className='lvtop';d.innerHTML=W.map((w,k)=>`<div class="lvp r${k}"><span class="md">${MED[k]}</span>${lvAv(w.m)}<b>${esc(w.m.name)}</b><em>+${PTS[k]}</em></div>`).join('');box.appendChild(d)}
function lvFinish(){clearTimeout(LQT);if(!LIVEM||phase=='shown'||!started)return;const k=order[i],W=LQ[k]||[];RES[k]=W.length?'ok':'rev';answered=true;reveal();if(W.length)fanfare();
 if(LV.auto&&W.length){clearTimeout(LV.t);LV.t=setTimeout(()=>{if(order[i]===k&&phase=='shown'&&$('home').hidden&&!$('win').classList.contains('on'))step(1)},LV.delay*1000)}}
let LCD=null,LCN=0;
function lvClock(){clearInterval(LCD);LCD=null;if(!LIVEM||!started||phase!='run'||RES[order[i]])return;LCN=20;const k=order[i];
 const paint=()=>{$('foot').innerHTML=`⏱ <i>${LCN}</i> ثانية — اكتبوا الإجابة في التعليقات`};paint();
 LCD=setInterval(()=>{if(order[i]!==k||phase!='run'||!$('home').hidden){clearInterval(LCD);LCD=null;return}LCN--;showClues(Math.floor((20-LCN)/5));if(LCN>0){paint();return}clearInterval(LCD);LCD=null;if(!(LQ[k]||[]).length)lvFinish()},1000)}
{const _st=start;start=function(){_st();lvClock()}}
$('skipb').onclick=()=>{if(!started)return;clearTimeout(LQT);clearTimeout(LV.t);clearInterval(LCD);LCD=null;step(1)};
function liveChat(m){const k=order[i],q=Q[k];const can=$('home').hidden&&started&&phase=='run'&&!RES[k]&&q;const uid=m.id||m.name;const W=LQ[k]||(LQ[k]=[]);let good=false;
 if(can&&W.length<3&&!W.some(w=>w.uid==uid)&&lvMatch(q,m.c)){good=true;W.push({uid,m});const r=W.length;const s=SC.get(uid)||{m,p:0,n:0,t:Date.now()};s.m=m;s.p+=PTS[r-1];s.n++;SC.set(uid,s);beep(r==1?988:r==2?880:784,.15,.18);lvTop();lvBoard();
  if(s.p>=150){lvFinish();clearTimeout(LV.t);setTimeout(liveDone,2500);lvFeed(m,good);return}
  if(r==3)lvFinish();else if(r==1){clearTimeout(LQT);LQT=setTimeout(lvFinish,10000)}}
 lvFeed(m,good)}
function liveDone(){clearTimeout(LQT);clearTimeout(LV.t);clearInterval(LCD);LCD=null;stopTimer();const a=lvBoard();$('wcrown').textContent='🏆 الفائز';
 if(a.length){$('wn').innerHTML=`<span class="wav">${lvAv(a[0].m)}</span>${esc(a[0].m.name)}`;$('wp').textContent=`${a[0].p} نقطة — جاوب صح ${a[0].n} مرة`}else{$('wn').textContent='ما أحد جاوب 😅';$('wp').textContent=''}
 $('wlist').hidden=!a.length;$('wlist').innerHTML=a.map((s,k)=>rowHTML(s,k,' نقطة')).join('');$('again').textContent='جولة جديدة';$('win').classList.add('on');fanfare();if(a.length)confetti()}
{const _lc=lvChat;lvChat=function(m){return LIVEM?liveChat(m):_lc(m)}}
{const _s=step;step=function(d){if(LIVEM&&d>0&&order.length&&i==order.length-1){liveDone();return}return _s(d)}}
{const _sh2=show;show=function(){clearTimeout(LQT);_sh2();lvTop();lvClock()}}
{const _b2=build;build=function(...a){clearTimeout(LQT);if(LIVEM){SC=new Map();LQ={};LT={}}const r=_b2(...a);lvBoard();return r}}
{const _d=done;done=function(){$('wcrown').textContent='انتهت المراجعة';$('wlist').hidden=true;$('again').textContent='ابدأ من جديد';_d()}}
$('revb').onclick=()=>{if(!started)start();if(LIVEM){lvFinish();return}if(!answered)mark(false,true);else reveal()};
}
{let SIMT=null;const SN=['أبو فهد','نورة','سلطان','ريم','خالد','جود','فيصل','لمى','تركي','سارة','عبدالله','هيا','ماجد','شهد'];
const SW=['ههههه','يلا يلا','صعبة 😅','سهلة','؟؟','وش هذا','أعرفها!','🔥🔥','ما عرفت','السلام عليكم'];
const simTick=()=>{let c;const n=SN[Math.random()*SN.length|0];try{const q=Q[order[i]],r=Math.random();
 if(q&&started&&phase=='run'&&r<.35){const al=[q.a,...(q.alt?q.alt.split('،'):[])].filter(Boolean);c=al[Math.random()*al.length|0].trim()}
 else if(r<.6&&order.length){const w=Q[order[Math.random()*order.length|0]];c=w&&w.a?w.a:SW[0]}else c=SW[Math.random()*SW.length|0]}catch(e){c=SW[0]}
 lvChat({id:'sim_'+n,name:n,pic:'',c});SIMT=setTimeout(simTick,500+Math.random()*1300)};
$('lvsim').onclick=()=>{if(SIMT){clearTimeout(SIMT);SIMT=null;$('lvsim').textContent='🤖 محاكاة بث';if(LV.ws&&LV.ws.readyState==1)lvSt('متصل','ok');else{lvSt('غير متصل','');$('lvfeed').hidden=true}}
 else{$('lvfeed').hidden=false;lvSt('محاكاة: مشاهدون وهميون','ok');$('lvsim').textContent='⏹ إيقاف المحاكاة';$('lvdlg').close();simTick()}}}
$('lvtest').onclick=()=>{const c=$('lvtc').value.trim();if(!c)return;lvChat({id:'test_user',name:$('lvtn').value.trim()||'مشاهد تجريبي',pic:'',c});$('lvtc').value=''};
$('lvtc').onkeydown=e=>{if(e.key=='Enter')$('lvtest').click()};

applyMode('jobs');home();
// صور القسم الثالث: قائمة صغيرة تُجلب مبكرًا حتى تظهر صورة بطاقة اللعبة
for(const m in GM)if(GM[m].dir)loadData(m).then(()=>{if(!$('home').hidden)home()});
/* ============ تكبير الصورة بالضغط عليها ============ */
function zoomFrom(box){if(!box||box.classList.contains('wait'))return;const im=box.querySelector('svg .fczoom,svg .tbm')?null:box.querySelector('svg image'),c=$('lbxc');c.innerHTML='';
 if(im){const i=new Image();i.alt='';i.src=im.getAttribute('href');c.append(i)}else{const sv=box.querySelector('svg');if(!sv)return;c.append(sv.cloneNode(true))}
 $('lbx').hidden=false;$('lbxx').focus()}
const lbxClose=()=>{$('lbx').hidden=true;$('lbxc').innerHTML=''};
$('lbx').addEventListener('click',lbxClose);
D.addEventListener('keydown',e=>{if($('lbx').hidden)return;e.stopImmediatePropagation();if(e.key=='Escape'||e.key==' '||e.key=='Enter'){e.preventDefault();lbxClose()}},true);
$('img').addEventListener('click',e=>{if(!started||e.target.closest('button,a,.bigstart'))return;zoomFrom($('img'))});
$('rvimg').addEventListener('click',()=>zoomFrom($('rvimg')));

/* ============ ملاءمة المسرح لارتفاع الشاشة (كمبيوتر وآيباد بالعرض) ============ */
function fitStage(){const st=D.querySelector('.stage'),fr=st.querySelector('.frame'),im=$('img');
 if(!matchMedia('(min-width:901px)').matches){fr.style.width='';return}
 const cs=getComputedStyle(st),avH=st.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),avW=st.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
 for(let k=0;k<3;k++){const extraH=fr.offsetHeight-im.offsetHeight,extraW=fr.offsetWidth-im.offsetWidth;const w=Math.max(220,Math.min(avW,(avH-extraH)*1.6+extraW));fr.style.width=w.toFixed(1)+'px'}}
new ResizeObserver(()=>requestAnimationFrame(fitStage)).observe(D.querySelector('.stage'));
new MutationObserver(()=>requestAnimationFrame(fitStage)).observe(D.querySelector('.badge'),{subtree:true,childList:true,characterData:true});
}
