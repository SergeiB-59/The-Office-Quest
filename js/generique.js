/* Le générique : 13 plans dessinés sur le modèle du générique de la série (20,8 s).
   Chaque plan : [titre en bas à droite (HTML), durée en secondes, mouvement de caméra, dessin SVG en 1600 x 900].
   Mouvements : pan-l, pan-r, push, still, drift, slide.
   Avec une musique chargée, les durées sont étirées pour finir avec elle. */
const GENERIQUE=(()=>{
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const rnd=(i,k=1)=>((Math.sin(i*12.9898+k*78.233)*43758.5453)%1+1)%1;

const defs=`<defs>
 <linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7fcf"/><stop offset="1" stop-color="#9cc3ea"/></linearGradient>
 <linearGradient id="gsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ecee"/><stop offset="1" stop-color="#b9c2c6"/></linearGradient>
 <linearGradient id="gskin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#efc8a6"/><stop offset=".65" stop-color="#ddaa86"/><stop offset="1" stop-color="#c08a68"/></linearGradient>
 <linearGradient id="gwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8cfb6"/><stop offset="1" stop-color="#bfb59a"/></linearGradient>
 <linearGradient id="gmetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dcdf"/><stop offset=".5" stop-color="#a7adb2"/><stop offset="1" stop-color="#7d8489"/></linearGradient>
 <linearGradient id="ggold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a5a14"/><stop offset=".35" stop-color="#f2d27a"/><stop offset=".6" stop-color="#c9982e"/><stop offset="1" stop-color="#6e5010"/></linearGradient>
 <linearGradient id="gplaque" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a20"/><stop offset="1" stop-color="#1e140f"/></linearGradient>
 <radialGradient id="gface" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#f6d6ba"/><stop offset=".6" stop-color="#e2b08e"/><stop offset="1" stop-color="#c48b69"/></radialGradient>
 <radialGradient id="glamp" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fffbe8" stop-opacity=".5"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></radialGradient>
 <filter id="ink" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>
 <pattern id="phatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V9" stroke="#2a1c15" stroke-width="1.4" opacity=".45"/></pattern>
 <pattern id="pstub" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#2a1c15" opacity=".5"/><circle cx="5.5" cy="5" r=".8" fill="#2a1c15" opacity=".4"/></pattern>
 <pattern id="pbrick" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#7c4a3a"/><path d="M0 19.5H40M20 0V10M0 10H40M0 10V20M40 10V20" stroke="#5e3428" stroke-width="1.5"/></pattern>
 <pattern id="pblind" width="10" height="22" patternUnits="userSpaceOnUse"><rect width="10" height="22" fill="#eef1f0"/><rect y="15" width="10" height="4" fill="#c5cbcb"/></pattern>
 <pattern id="pfence" width="70" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V70M0 0H70" stroke="#2f3a33" stroke-width="12"/></pattern>
 <pattern id="pshred" width="16" height="30" patternUnits="userSpaceOnUse"><rect width="16" height="30" fill="#f4f4f2"/><path d="M3 0 Q8 15 3 30 M11 0 Q6 15 11 30" stroke="#c9ccd0" stroke-width="2" fill="none"/></pattern>
</defs>`;

const blinds=(x,y,w,h,frame="#4a4a48")=>`<rect x="${x-12}" y="${y-12}" width="${w+24}" height="${h+24}" fill="${frame}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#pblind)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" opacity=".25"/>`;
const binders=(x,y,n,h=150)=>R(n,i=>`<rect x="${x+i*34}" y="${y+(i%3)*4}" width="30" height="${h-(i%3)*4}" fill="${["#2d4c86","#6e2230","#2f5a4a","#1f2f55","#d9d4c4","#3a3a3a"][Math.floor(rnd(i+x,7)*6)]}"/><rect x="${x+i*34+6}" y="${y+30}" width="18" height="30" fill="#f1eee4" opacity=".8"/>`);
const monitorCRT=(x,y,s=1,screen="#c8b8dc")=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-130" y="-200" width="260" height="200" rx="12" fill="#2a2a2c"/><rect x="-112" y="-184" width="224" height="160" fill="${screen}"/>${R(8,i=>`<rect x="-100" y="${-172+i*18}" width="${100+rnd(i,3)*100}" height="7" fill="#fff" opacity=".55"/>`)}<rect x="-30" y="0" width="60" height="26" fill="#1f1f21"/><rect x="-80" y="26" width="160" height="14" rx="4" fill="#2a2a2c"/></g>`;
const deskPhone=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-150 60 L-120 -30 L150 -30 L170 60Z" fill="#2c2d30"/><rect x="-40" y="-20" width="150" height="56" rx="6" fill="#9aa59a"/>${R(12,i=>`<rect x="${-110+(i%3)*24}" y="${-14+Math.floor(i/3)*16}" width="18" height="10" rx="3" fill="#55585c"/>`)}<path d="M-170 -36 Q-160 -76 -120 -78 L60 -78 Q90 -76 96 -40 L60 -36 Q50 -52 30 -52 L-90 -52 Q-112 -52 -120 -36Z" fill="#1b1b1d"/></g>`;
const papers=(x,y,n=6,w=200)=>R(n,i=>`<rect x="${x+rnd(i,2)*14}" y="${y-i*6}" width="${w}" height="${w*.7}" fill="${i%2?"#fbfaf5":"#efeadc"}" stroke="#d4cebd" stroke-width="2" transform="rotate(${(rnd(i,5)-.5)*6} ${x+w/2} ${y})"/>`);
const credit=(n,first)=>`${first?`<small>starring</small>`:""}${n}`;

let uid=0;
const SK={hi:"#f6d6ba",mid:"#e2b08e",lo:"#bf8665",line:"#a46e50"};
/* un œil en amande : iris, pupille, reflet, paupière supérieure, pli, cils du bas */
const INK="#2a1c15";
/* œil au trait : amande blanche, iris sombre, paupière supérieure appuyée */
const eye=(x,flip,o,id,es=1)=>{const lx=Math.max(-10,Math.min(10,(o.lx||0)*.5))*(flip?-1:1),ly=Math.max(-3,Math.min(4,(o.ly||0)*.3)),sq=o.squint||0,sh=`M-24 2 Q-8 ${-17+sq} 24 -2 Q8 ${13-sq*.5} -24 2Z`;
 return `<g transform="translate(${x} -6) scale(${flip?-es:es} ${es})"><clipPath id="ec${id}${flip?"l":"r"}"><path d="${sh}"/></clipPath>
 <path d="${sh}" fill="#f4ede2"/><g clip-path="url(#ec${id}${flip?"l":"r"})"><circle cx="${lx}" cy="${ly}" r="10.5" fill="${o.eye||"#4a3426"}"/><circle cx="${lx}" cy="${ly}" r="5.5" fill="${INK}"/><circle cx="${lx+(flip?-3:3)}" cy="${ly-4}" r="2.2" fill="#fff"/></g>
 <path d="M-27 4 Q-10 ${-20+sq} 26 -3" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-18 7 Q2 ${13-sq*.5} 20 3" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".7"/>
 <path d="M-16 ${-14+sq*.6} Q2 ${-24+sq} 20 -12" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".55"/>${o.lashes?`<path d="M18 -8 l7 -5 M23 -4 l7 -3" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`:""}</g>`};
const face=o=>{const id=++uid,m=Object.assign({wx:1,hy:1,jw:94,chw:58,cy:140,es:1,ex:46,nl:1,nw:1,mw:1,mh:1,skin:[SK.hi,SK.mid,"#c48b69"],extra:""},o.m||{}),k=m.skin,s=o.s||1,dk=o.hairDk||"rgba(0,0,0,.3)";
 const head=`M-110 -56 Q-118 6 -110 40 Q-102 74 ${-m.jw} 90 Q${-m.chw} ${m.cy-6} 0 ${m.cy} Q${m.chw} ${m.cy-6} ${m.jw} 90 Q104 74 112 40 Q120 6 110 -56 Q104 -154 0 -158 Q-104 -154 -110 -56Z`;
 return `<g filter="url(#ink)" transform="translate(${o.x} ${o.y}) rotate(${o.r||0}) scale(${s*m.wx*1.06} ${s*m.hy*.9})">
 <path d="M-50 60 L50 60 L58 170 Q0 190 -58 170Z" fill="${k[1]}" stroke="${INK}" stroke-width="4"/><path d="M-52 88 Q0 150 52 88 L56 130 Q0 168 -56 130Z" fill="${k[2]}"/><path d="M-52 88 Q0 150 52 88 L56 130 Q0 168 -56 130Z" fill="url(#phatch)"/>
 ${o.back||""}
 <path d="M-102 -30 Q-138 -46 -134 4 Q-130 48 -98 46Z" fill="${k[1]}" stroke="${INK}" stroke-width="4"/><path d="M-108 -14 Q-124 -14 -120 10 Q-118 26 -104 28" stroke="${INK}" stroke-width="2.5" fill="none"/>
 <path d="M102 -30 Q138 -46 134 4 Q130 48 98 46Z" fill="${k[2]}" stroke="${INK}" stroke-width="4"/><path d="M108 -14 Q124 -14 120 10 Q118 26 104 28" stroke="${INK}" stroke-width="2.5" fill="none"/>
 <path d="${head}" fill="${k[1]}"/><clipPath id="fc${id}"><path d="${head}"/></clipPath><g clip-path="url(#fc${id})">
 <path d="M56 -160 Q100 -110 96 -50 Q104 20 90 70 Q66 130 10 160 L200 200 L200 -200Z" fill="${k[2]}"/><path d="M70 -60 Q96 0 84 70 Q66 120 30 150 L200 200 L200 -60Z" fill="url(#phatch)"/>
 <path d="M-60 -150 Q-30 -164 20 -156 Q-20 -120 -60 -150Z" fill="${k[0]}" opacity=".7"/><path d="M-74 10 Q-60 0 -44 12 Q-60 22 -74 10Z" fill="${k[0]}" opacity=".6"/>
 ${o.stubble?`<path d="M-106 36 Q-96 132 0 164 Q96 132 106 36 Q76 70 40 98 Q14 76 0 78 Q-14 76 -40 98 Q-76 70 -106 36Z" fill="url(#pstub)" opacity="${o.stubble===true?.8:Math.min(1,o.stubble*4)}"/>`:""}
 <ellipse cx="-60" cy="46" rx="24" ry="13" fill="#d9705e" opacity="${m.blush||.14}"/><ellipse cx="60" cy="46" rx="24" ry="13" fill="#d9705e" opacity="${(m.blush||.14)*.8}"/>${m.extra}</g>
 <path d="${head}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
 ${eye(-m.ex,true,o,id,m.es)}${eye(m.ex,false,o,id,m.es*(m.eyeR||1))}
 <path d="${o.brows||"M-80 -36 Q-52 -52 -18 -42 M18 -42 Q52 -52 80 -36"}" fill="none" stroke="${o.browC||INK}" stroke-width="${o.bw||9}" stroke-linecap="round"/>
 <g transform="translate(0 -14) scale(${m.nw} ${m.nl}) translate(0 14)"><path d="M10 -12 Q12 20 22 40 Q14 52 4 50 L0 40Z" fill="${k[2]}"/><path d="M-6 -16 Q-6 16 -20 40 Q-18 54 -4 51" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M8 50 Q20 50 22 38" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M-12 46 q4 -3 8 0 M6 46 q4 -3 8 0" stroke="${INK}" stroke-width="3" fill="none"/></g>
 <g transform="translate(0 ${(m.nl-1)*60+84}) scale(${m.mw} ${m.mh}) translate(0 -84)">${o.mouth||`<path d="M-34 84 Q0 92 34 82" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-16 98 Q0 104 16 98" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`}</g>
 ${o.glasses==="wire"?`<g fill="rgba(230,240,245,.12)" stroke="#8f7c52" stroke-width="3.5" stroke-linejoin="round"><path d="M-96 -30 H-14 Q-10 -4 -22 14 Q-40 26 -70 24 Q-94 20 -96 -6Z"/><path d="M96 -30 H14 Q10 -4 22 14 Q40 26 70 24 Q94 20 96 -6Z"/><path d="M-14 -26 Q0 -32 14 -26 M-13 -12 Q0 -18 13 -12 M-96 -24 L-116 -18 M96 -24 L116 -18" fill="none"/></g><path d="M-86 -22 L-66 -26 M24 -22 L44 -26" stroke="#fff" stroke-width="3" opacity=".6"/>`:o.glasses?`<g fill="rgba(230,240,245,.15)" stroke="${INK}" stroke-width="6"><rect x="-90" y="-30" width="78" height="50" rx="12"/><rect x="12" y="-30" width="78" height="50" rx="12"/><path d="M-12 -12 Q0 -20 12 -12 M-90 -16 L-112 -10 M90 -16 L112 -10" fill="none"/></g>`:""}
 <clipPath id="hc${id}"><path d="${o.hairPath}"/></clipPath>
 <path d="${o.hairPath}" fill="${o.hair}"/>
 <g clip-path="url(#hc${id})"><path d="M30 -220 Q140 -160 150 40 L220 40 L220 -220Z" fill="${dk}"/><path d="M-40 -186 Q-90 -160 -110 -100" stroke="#fff" stroke-width="10" fill="none" opacity=".14" stroke-linecap="round"/>
 ${R(9,i=>{const x=-110+i*27,b=(rnd(i,9)-.5)*60;return `<path d="M${x} -${170+rnd(i,3)*30} Q${x+b} -120 ${x+b*1.5} -${40+rnd(i,5)*50}" stroke="${INK}" stroke-width="${1.5+rnd(i,7)*2.5}" fill="none" stroke-linecap="round" opacity=".7"/>`})}</g>
 <path d="${o.hairPath}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
 ${o.front||""}
</g>`};
/* torse : col, revers crantés, nœud de cravate, plis */
const torso=o=>{const id=++uid,j=o.jacket,sh=o.shirt;return `<g filter="url(#ink)" transform="translate(${o.x} ${o.y}) scale(${o.s||1})">
 <path d="M-270 420 Q-264 92 -168 38 Q-118 10 -64 -6 L64 -6 Q118 10 168 38 Q264 92 270 420Z" fill="${j||sh}" stroke="${INK}" stroke-width="5"/>
 <path d="M90 6 Q170 30 210 90 Q262 150 270 420 L150 420 Q170 200 90 6Z" fill="rgba(0,0,0,.18)"/><path d="M90 6 Q170 30 210 90 Q262 150 270 420 L150 420 Q170 200 90 6Z" fill="url(#phatch)"/><path d="M-160 50 Q-210 90 -230 200" stroke="#fff" stroke-width="18" opacity=".07" fill="none"/>
 <g stroke="${INK}" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"><path d="M-190 160 Q-170 240 -186 330 M180 150 Q200 230 190 320 M-150 60 Q-176 110 -172 150"/></g>
 ${j?`<path d="M-66 -6 L0 240 L66 -6Z" fill="${sh}"/><path d="M-30 -6 L0 120 L30 -6Z" fill="rgba(0,0,0,.08)"/>`:`<path d="M0 50 V420" stroke="rgba(0,0,0,.14)" stroke-width="4"/>${R(4,i=>`<circle cx="6" cy="${90+i*80}" r="5" fill="rgba(255,255,255,.7)" stroke="rgba(0,0,0,.2)"/>`)}${o.pocket?`<path d="M-150 120 h80 v70 q-40 10 -80 0Z" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="3"/><rect x="-136" y="96" width="8" height="40" rx="3" fill="#2a3b8f"/>`:""}`}
 ${o.tie?`<clipPath id="tc${id}"><path d="M-13 66 L13 66 L30 252 L0 296 L-30 252Z"/></clipPath><path d="M-13 66 L13 66 L30 252 L0 296 L-30 252Z" fill="${o.tie}"/>
  <g clip-path="url(#tc${id})">${o.tiePat?R(12,i=>`<path d="M-60 ${40+i*26} L60 ${110+i*26}" stroke="${o.tiePat}" stroke-width="7"/>`):""}<path d="M8 66 L26 252 L0 296Z" fill="rgba(0,0,0,.2)"/></g>
  <path d="M-20 34 L20 34 L14 70 L-14 70Z" fill="${o.tie}"/><path d="M-20 34 L20 34 L14 70 L-14 70Z" fill="rgba(0,0,0,.22)"/><path d="M-12 40 L10 40" stroke="#fff" stroke-width="2" opacity=".25"/>`:""}
 <path d="M-64 -8 L-6 40 L-24 78 L-80 20Z" fill="${sh}" stroke="${INK}" stroke-width="3.5"/><path d="M64 -8 L6 40 L24 78 L80 20Z" fill="${sh}" stroke="${INK}" stroke-width="3.5"/><path d="M6 40 L24 78 L80 20 L72 12Z" fill="rgba(0,0,0,.08)"/>
 ${j?`<path d="M-66 -6 L-6 250 L-48 178 L-112 128 L-84 98 L-114 62 L-100 14Z" fill="${j}" stroke="${INK}" stroke-width="4"/><path d="M66 -6 L6 250 L48 178 L112 128 L84 98 L114 62 L100 14Z" fill="${j}" stroke="${INK}" stroke-width="4"/>
  <path d="M66 -6 L6 250 L48 178 L112 128 L84 98 L114 62 L100 14Z" fill="rgba(0,0,0,.18)"/><path d="M-110 64 L-84 98" stroke="#fff" stroke-width="2" opacity=".2"/>
  <path d="M-150 210 h60" stroke="rgba(0,0,0,.35)" stroke-width="4"/><circle cx="-4" cy="300" r="7" fill="#111"/><circle cx="-4" cy="370" r="7" fill="#111"/>`:""}
 ${o.cardigan?`<path d="M-270 420 Q-264 92 -168 38 Q-118 10 -64 -6 L-40 420Z M270 420 Q264 92 168 38 Q118 10 64 -6 L40 420Z" fill="${o.cardigan}"/><path d="M-64 -6 L-40 420 M64 -6 L40 420" stroke="rgba(0,0,0,.2)" stroke-width="10"/>${R(5,i=>`<circle cx="-46" cy="${80+i*70}" r="6" fill="#fff" opacity=".8"/>`)}<path d="M-60 30 Q0 90 60 30" stroke="#d9c27a" stroke-width="3" fill="none"/><circle cx="0" cy="62" r="6" fill="#e9d38a"/>`:""}
</g>`};
const arm=(pts,col,w=70)=>`<path d="${pts}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${pts}" fill="none" stroke="rgba(0,0,0,.1)" stroke-width="${w*.5}" stroke-linecap="round" transform="translate(${w*.1} ${w*.1})"/><path d="${pts}" fill="none" stroke="#fff" stroke-width="${w*.12}" stroke-linecap="round" opacity=".1" transform="translate(${-w*.22} ${-w*.22})"/>`;
/* main : paume, quatre doigts (ou l'index tendu), pouce, ongles */
const handAt=(x,y,r=0,s=1,k)=>{const f=(i,len,cy)=>`<rect x="18" y="${cy}" width="${len}" height="12" rx="6" fill="${SK.mid}" stroke="${INK}" stroke-width="2.6"/><rect x="${12+len}" y="${cy+2}" width="6" height="8" rx="3" fill="#f3d4c4"/>`;
 return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-36 -26 Q0 -34 28 -28 Q34 0 28 28 Q0 34 -36 26Z" fill="${SK.mid}" stroke="${INK}" stroke-width="2.6"/>
 ${k==="point"?`${f(0,58,-26)}${R(3,i=>`<path d="M22 ${-10+i*12} q18 2 16 10 q-2 6 -16 4" fill="${SK.mid}" stroke="${INK}" stroke-width="2.6"/>`)}`:R(4,i=>f(i,[40,46,42,34][i],-26+i*13))}
 <path d="M-6 -26 Q14 -50 40 -50 Q50 -46 40 -38 Q20 -34 12 -20" fill="${SK.mid}" stroke="${INK}" stroke-width="2.6"/>
 <path d="M-26 -6 Q-6 0 10 -4" stroke="${INK}" stroke-width="2.6" fill="none" opacity=".6"/></g>`};
const handset=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-20 -110 Q-40 -110 -40 -80 L-40 80 Q-40 110 -20 110 L10 110 Q24 110 24 92 L24 70 L0 60 L0 -60 L24 -70 L24 -92 Q24 -110 10 -110Z" fill="#141416"/></g>`;
const cord=d=>`<path d="${d}" fill="none" stroke="#141416" stroke-width="5" stroke-dasharray="7 4"/>`;

const H_MICHAEL="M-114 -40 Q-124 -136 -84 -176 Q-20 -206 54 -196 Q116 -182 122 -120 Q124 -80 114 -40 L104 -50 Q100 -110 88 -138 Q60 -120 20 -124 Q-30 -128 -60 -124 Q-84 -138 -92 -140 Q-102 -110 -104 -50Z";
const H_DWIGHT="M-124 -10 Q-132 -172 0 -184 Q132 -172 124 -10 L110 -14 Q106 -70 92 -98 Q62 -118 30 -124 Q12 -136 0 -150 Q-12 -136 -30 -124 Q-62 -118 -92 -98 Q-106 -70 -110 -14Z";
const H_JIM="M-132 14 Q-152 -100 -110 -162 Q-40 -216 40 -208 Q132 -198 142 -110 Q152 -40 134 22 Q124 4 116 -8 Q110 -70 94 -98 Q58 -120 18 -104 Q-22 -112 -52 -90 Q-82 -84 -100 -66 Q-110 -30 -112 -2 Q-124 -6 -132 14Z";
const H_PAM="M-134 60 Q-154 -120 -60 -184 Q10 -204 84 -182 Q154 -130 136 60 L112 40 Q114 -30 100 -76 Q80 -118 24 -140 Q-10 -120 -50 -104 Q-92 -84 -106 -40 Q-114 0 -112 40Z";
const PAM_BACK=`<path d="M-140 -40 Q-172 40 -150 120 Q-176 184 -140 246 Q-108 276 -82 236 Q-100 174 -84 112 Q-100 40 -96 -10Z M140 -40 Q172 40 152 120 Q178 186 144 250 Q110 280 84 238 Q102 176 86 112 Q100 40 96 -10Z" fill="#8a4a28"/>${R(10,i=>{const s=i<5?-1:1,x=s*(150-(i%5)*12);return `<path d="M${x} -10 q${s*-14} 50 0 100 q${s*16} 50 -4 110" stroke="${i%2?"#6a3519":"#c27a46"}" stroke-width="${i%2?4:3}" fill="none" opacity=".8"/>`})}`;
const H_RYAN="M-120 -20 Q-134 -150 -60 -188 Q20 -212 92 -182 Q132 -150 122 -20 L108 -30 Q104 -92 86 -112 Q50 -106 10 -120 Q-40 -110 -80 -114 Q-100 -92 -106 -30Z";
const RYAN_CURLS=R(16,i=>`<circle cx="${-112+i*15}" cy="${-150-Math.sin(i/15*Math.PI)*34+rnd(i,4)*12}" r="${15+rnd(i,6)*8}" fill="${i%4?"#1d1612":"#2e241d"}"/>`)+R(5,i=>`<path d="M${-90+i*40} -118 q10 14 0 26" stroke="#1d1612" stroke-width="7" fill="none" stroke-linecap="round"/>`);
const H_ANDY="M-114 -30 Q-122 -170 0 -174 Q122 -170 114 -30 L104 -36 Q102 -90 80 -106 Q20 -100 -30 -112 Q-80 -106 -96 -92 Q-104 -70 -106 -36Z";

const SC=[
["",1.33,"pan-l",`${defs}<rect width="1600" height="900" fill="url(#gsky)"/>
 <rect x="560" y="520" width="1040" height="380" fill="#3b3a36"/><rect x="560" y="500" width="1040" height="34" fill="#e9ecee"/><rect x="1080" y="440" width="120" height="80" fill="#8e4a3a"/>
 ${R(6,i=>`<rect x="${600+i*160}" y="600" width="110" height="140" fill="#2a2926"/>`)}
 <rect x="250" y="620" width="340" height="280" fill="url(#pbrick)"/>
 <g><path d="M380 260 L420 110 L700 110 L740 260Z" fill="#3a3430"/><rect x="380" y="250" width="360" height="650" fill="#8d7c66"/><rect x="380" y="250" width="360" height="650" fill="url(#pbrick)" opacity=".25"/><path d="M380 250 H740 V275 H380Z" fill="#5e3428"/>
  <rect x="490" y="210" width="140" height="120" fill="#7a5a4a"/><circle cx="560" cy="268" r="44" fill="#ece8dc" stroke="#3a2a22" stroke-width="6"/><text x="560" y="262" font-size="20" text-anchor="middle" font-family="Georgia,serif" font-weight="700" fill="#2b2b2b">PENN</text><text x="560" y="286" font-size="20" text-anchor="middle" font-family="Georgia,serif" font-weight="700" fill="#2b2b2b">PAPER</text>
  <path d="M480 206 L640 206 L620 190 L500 190Z" fill="#f4f4f2"/><path d="M420 112 L700 112 L690 124 L430 124Z" fill="#f4f4f2"/>
  ${R(6,i=>`<path d="M${420+(i%2)*170} ${380+Math.floor(i/2)*170} h90 v130 h-90Z" fill="#8c2f22" stroke="#d9cfc2" stroke-width="8"/>`)}</g>
 <path d="M0 300 Q400 360 1600 120 M0 340 Q420 400 1600 170 M0 380 Q440 440 1600 220 M140 0 Q300 500 420 900 M200 0 Q360 500 470 900" fill="none" stroke="#1d1d1d" stroke-width="5"/>
 <rect x="1240" y="0" width="80" height="900" fill="#5a4636"/><rect x="1240" y="0" width="22" height="900" fill="#7a6250"/><rect x="190" y="230" width="22" height="670" fill="#4a3a2c"/><rect x="140" y="250" width="120" height="12" fill="#4a3a2c"/>`],
["",1.3,"push",`${defs}<rect width="1600" height="900" fill="url(#gsky2)"/>
 <path d="M0 380 Q500 250 1000 330 T1600 300 V500 H0Z" fill="#8d9a98" opacity=".7"/>
 ${R(5,i=>`<rect x="${i*90}" y="${80+i*30}" width="120" height="600" fill="${["#a69b8c","#8d8478","#bdb3a2","#968c7f","#a39684"][i]}"/>${R(18,k=>`<rect x="${i*90+14+(k%3)*34}" y="${110+i*30+Math.floor(k/3)*60}" width="22" height="34" fill="#55606a"/>`)}`)}
 ${R(5,i=>`<rect x="${1100+i*100}" y="${160+((i+1)%3)*40}" width="110" height="600" fill="${["#b5ab9a","#8f877a","#a59a88"][i%3]}"/>`)}
 <path d="M640 520 L960 520 L1200 900 L380 900Z" fill="#c9ccce"/><path d="M800 520 L800 900" stroke="#f2f2f2" stroke-width="6" stroke-dasharray="40 40"/>
 <path d="M200 150 H1400" stroke="#2b2b2b" stroke-width="10"/><g fill="#1f1f1f"><rect x="560" y="150" width="40" height="100" rx="6"/><rect x="1180" y="150" width="40" height="100" rx="6"/></g><circle cx="580" cy="174" r="13" fill="#ff2a1a"/><circle cx="1200" cy="174" r="13" fill="#ff2a1a"/><circle cx="580" cy="174" r="40" fill="#ff2a1a" opacity=".15"/>
 <rect x="800" y="120" width="190" height="44" rx="4" fill="#2f63a8"/><text x="895" y="150" font-size="26" text-anchor="middle" font-family="Work Sans" font-weight="600" fill="#fff">Mulberry</text>
 <rect x="640" y="200" width="160" height="70" fill="#f4f4f2"/><text x="720" y="232" font-size="22" text-anchor="middle" font-family="Work Sans" font-weight="800" fill="#111">NO TURN</text><text x="720" y="258" font-size="22" text-anchor="middle" font-family="Work Sans" font-weight="800" fill="#111">ON RED</text>
 <rect x="900" y="250" width="420" height="60" fill="#2f5a5e"/><text x="1110" y="290" font-size="24" text-anchor="middle" font-family="Georgia,serif" fill="#e6efe9">HOME SHOWCASE</text>
 ${R(7,i=>`<rect x="${700+((i*53)%200)}" y="${560+i*6}" width="${40+i*6}" height="${26+i*4}" rx="6" fill="${["#ddd","#888","#556","#a33","#ccc","#333","#999"][i]}"/>`)}
 <g><rect x="0" y="440" width="560" height="460" rx="20" fill="#7a2e26"/><rect x="0" y="440" width="560" height="60" fill="#8e3a30"/><rect x="40" y="520" width="380" height="140" fill="#4a1a16"/><circle cx="500" cy="760" r="18" fill="#ff2a1a"/><circle cx="500" cy="800" r="18" fill="#ff2a1a"/></g>
 <g><path d="M720 640 Q730 560 800 550 L1000 550 Q1080 560 1090 640 L1110 900 L700 900Z" fill="#cfcbbf"/><rect x="760" y="580" width="290" height="110" rx="12" fill="#4a5258"/><rect x="760" y="760" width="290" height="50" fill="#e6e2d6"/><circle cx="730" cy="740" r="20" fill="#ff2a1a"/><circle cx="1080" cy="740" r="20" fill="#ff2a1a"/></g>
 <path d="M1260 600 Q1300 560 1420 560 L1600 560 L1600 900 L1230 900Z" fill="#eef0f1"/><rect x="1300" y="610" width="300" height="140" rx="16" fill="#3a4248"/>`],
["",1.5,"pan-l",`${defs}<rect width="1600" height="900" fill="#e6ebef"/>
 ${R(10,i=>`<rect x="${700+i*90}" y="${300+rnd(i)*140}" width="${80+rnd(i,2)*80}" height="200" fill="${["#d9c8a8","#c9b590","#efe6d0","#b8a07a"][i%4]}"/><path d="M${690+i*90} ${300+rnd(i)*140} l${50+rnd(i,2)*40} -40 l${50+rnd(i,2)*40} 40Z" fill="#5a4a3c"/>`)}
 ${R(26,i=>{const x=rnd(i,3)*1600,h=300+rnd(i,4)*400;return `<path d="M${x} 620 L${x+4} ${620-h}" stroke="#4a3e34" stroke-width="${6+rnd(i)*8}"/>${R(6,k=>`<path d="M${x+2} ${620-h*(.3+k*.11)} l${(k%2?1:-1)*(40+rnd(i+k)*60)} -${30+rnd(k,i)*40}" stroke="#5a4c40" stroke-width="3"/>`)}`})}
 ${R(5,i=>`<path d="M${900+i*150} 640 l60 -${160+rnd(i)*80} l60 ${160+rnd(i)*80}Z" fill="#1f3a2a"/>`)}
 <path d="M0 600 Q600 560 1600 610 V900 H0Z" fill="#f7f9fb"/><path d="M0 700 Q700 660 1600 720" stroke="#dde4ea" stroke-width="30" fill="none"/>
 <rect x="140" y="250" width="24" height="560" fill="#3a2e28"/><rect x="720" y="260" width="24" height="560" fill="#3a2e28"/>
 <rect x="120" y="220" width="640" height="420" fill="#4a2c3a" stroke="#2a1820" stroke-width="16"/><rect x="140" y="240" width="600" height="380" fill="none" stroke="#c9b9c2" stroke-width="3"/>
 <text x="440" y="360" font-size="96" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" fill="#efe9ee">Scranton</text><text x="440" y="450" font-size="56" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" fill="#efe9ee">Welcomes You</text>
 <text x="440" y="530" font-size="30" text-anchor="middle" font-family="Georgia,serif" font-style="italic" fill="#c9b9c2">Embracing Our People</text><text x="440" y="574" font-size="30" text-anchor="middle" font-family="Georgia,serif" font-style="italic" fill="#c9b9c2">Our Traditions, Our Future</text>
 <path d="M120 215 Q440 190 760 215 L760 230 L120 230Z" fill="#fbfcfd"/><path d="M80 900 Q160 640 260 900Z M300 900 Q380 700 470 900Z" fill="#16261c"/>`],
["",1.5,"drift",`${defs}<rect width="1600" height="900" fill="#c9ccc8"/>
 <rect x="0" y="0" width="560" height="900" fill="#d7dad6"/>${R(30,i=>`<rect x="0" y="${i*30}" width="560" height="22" fill="#e9ebe8"/>`)}<rect x="0" y="0" width="560" height="900" fill="#fff" opacity=".2"/>
 <rect x="560" y="0" width="1040" height="900" fill="#b9bdb8"/><rect x="560" y="0" width="1040" height="900" fill="url(#pfence)" opacity=".35"/>
 <rect x="300" y="0" width="660" height="900" fill="#9aa09a"/><rect x="980" y="260" width="300" height="420" fill="#f4f3ee" stroke="#555" stroke-width="4"/><text x="1130" y="320" font-size="44" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" fill="#111">DUNDER</text><text x="1130" y="368" font-size="44" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" fill="#111">MIFFLIN</text><text x="1130" y="398" font-size="18" text-anchor="middle" font-family="Arial,sans-serif" fill="#333">PAPER COMPANY</text>
 <text x="1130" y="460" font-size="30" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" fill="#111">DELIVERIES</text><text x="1060" y="520" font-size="24" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700">DOCK</text><text x="1200" y="520" font-size="24" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700">DOCK</text><rect x="1040" y="530" width="40" height="44" fill="none" stroke="#111" stroke-width="3"/><text x="1060" y="564" font-size="30" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700">1</text><rect x="1180" y="530" width="40" height="44" fill="none" stroke="#111" stroke-width="3"/><text x="1200" y="564" font-size="30" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700">2</text>
 <text x="1110" y="640" font-size="22" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700">WILL CALL →</text>
 <g class="g-fence"><rect x="-200" y="-200" width="2000" height="1300" fill="url(#pfence)" opacity=".6"/><path d="M300 -100 Q500 300 420 1000" stroke="#1e2a22" stroke-width="90" fill="none" opacity=".85"/><path d="M900 -100 Q1100 400 1500 1000" stroke="#24302a" stroke-width="70" fill="none" opacity=".6"/><rect x="760" y="-50" width="60" height="1000" fill="#2a352e" opacity=".75"/></g>`],
[credit("STEVE CARELL",true),2.1,"drift",`${defs}<rect width="1600" height="900" fill="url(#gwall)"/>
 <rect x="700" y="60" width="300" height="400" fill="#1d1d1d"/><rect x="726" y="86" width="248" height="348" fill="#3c4a50"/><rect x="1100" y="200" width="210" height="160" fill="#f4efe2" stroke="#a5864e" stroke-width="12"/><rect x="1120" y="220" width="170" height="120" fill="none" stroke="#c9b98e" stroke-width="3"/><rect x="1150" y="50" width="160" height="70" fill="#2d5aa8"/><rect x="1340" y="160" width="100" height="70" fill="#f4efe2" stroke="#a5864e" stroke-width="8"/>
 <rect x="0" y="0" width="140" height="900" fill="#c9c0a6"/><rect x="40" y="0" width="12" height="900" fill="#8a8f94"/>${R(5,i=>`<rect x="70" y="${80+i*150}" width="60" height="80" fill="#e8e2d0"/>`)}
 <rect x="160" y="360" width="320" height="200" fill="#e9e6de"/><rect x="190" y="380" width="200" height="120" fill="#fff"/><path d="M210 420 q40 -30 80 0 t80 0" stroke="#2b4c9b" stroke-width="5" fill="none"/><rect x="160" y="560" width="320" height="200" fill="#d6dfd0"/>
 <rect x="1200" y="540" width="400" height="360" fill="#7d8a99"/>${binders(1230,380,8,160)}
 ${torso({x:900,y:420,jacket:"#33363b",shirt:"#bcd0ee",tie:"#2a2f4a",tiePat:"#c9b27a"})}
 ${arm("M760 520 Q560 520 470 470","#33363b",96)}${handAt(440,470,180,1.25,"point")}
 ${face({x:900,y:250,r:-6,hair:"#241b16",hairPath:H_MICHAEL,m:{wx:.92,hy:1.13,jw:94,chw:62,cy:154,es:.86,ex:44,nl:1.16,nw:1,mw:1.15,skin:["#eec8a4","#d6a07a","#ad7654"],extra:`<path d="M-76 -28 Q-46 -40 -18 -28 Q-46 -14 -76 -28Z M76 -28 Q46 -40 18 -28 Q46 -14 76 -28Z" fill="#6e3e2a" opacity=".28"/><path d="M-70 14 Q-46 26 -22 16 M70 14 Q46 26 22 16" stroke="#a46e50" stroke-width="3" fill="none" opacity=".5"/><path d="M-64 58 Q-76 92 -54 120 M64 58 Q76 92 54 120" stroke="#a46e50" stroke-width="3.5" fill="none" opacity=".6"/><path d="M-26 146 Q0 156 26 146" stroke="#a46e50" stroke-width="2.5" fill="none" opacity=".45"/>`},squint:7,eye:"#5a4a38",front:`<path d="M-80 -150 Q-20 -186 60 -176 M-60 -132 Q0 -160 80 -150" stroke="#3e3028" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,lx:-10,ly:-4,brows:"M-84 -38 Q-56 -58 -20 -44 M20 -46 Q56 -62 86 -40",mouth:`<path d="M-56 70 Q0 140 56 70 Q0 92 -56 70Z" fill="#6b2a22"/><path d="M-46 74 Q0 88 46 74 L42 84 Q0 96 -42 84Z" fill="#fff"/>`})}
 <ellipse cx="420" cy="900" rx="220" ry="160" fill="#5a3e2c"/><path d="M220 900 Q240 760 420 740 Q600 760 620 900Z" fill="#6b4a33"/><rect x="0" y="780" width="420" height="120" fill="#24406e"/><rect x="20" y="796" width="380" height="104" fill="#3f78c8"/>`],
[credit("RAINN WILSON"),1.83,"still",`${defs}<rect width="1600" height="900" fill="#d9d4c4"/>
 <rect x="200" y="0" width="200" height="420" fill="#e9e6de"/><rect x="230" y="20" width="140" height="180" fill="#f4f3ee" stroke="#ccc"/><rect x="280" y="40" width="40" height="120" rx="14" fill="#c4161c"/><rect x="290" y="20" width="20" height="30" fill="#222"/>
 ${blinds(1000,0,560,360,"#5a5a58")}<rect x="1180" y="0" width="16" height="380" fill="#3a3a38"/>
 <rect x="0" y="500" width="1600" height="400" fill="#7d5e40"/><rect x="0" y="500" width="1600" height="14" fill="#9a7a58"/>
 ${monitorCRT(560,420,1.1,"#d9c2e2")}<rect x="420" y="440" width="260" height="40" fill="#5fae6a"/><rect x="420" y="430" width="260" height="14" fill="#7fc88a"/><rect x="900" y="380" width="80" height="100" fill="#5a3e2c"/>
 <g transform="translate(1340 300)"><path d="M-120 0 Q-120 -100 0 -110 Q120 -100 130 0 L160 220 L-140 220Z" fill="#7a2230"/><circle cx="0" cy="-160" r="70" fill="#5a3e2c"/></g>
 <g transform="translate(1440 470)">${deskPhone(0,0,.8)}</g>
 ${torso({x:820,y:470,shirt:"#cbb37a",tie:"#5c4420",tiePat:"#7a5c30",pocket:true})}
 ${face({x:820,y:300,r:4,hair:"#5a3f26",bw:10,hairPath:H_DWIGHT,m:{wx:1,hy:1.12,jw:100,chw:62,cy:150,es:.86,ex:44,nl:1.05,nw:.9,mw:.72,mh:1.3,blush:.2,skin:["#f8dcc6","#ebbaa0","#cc9478"],extra:`<path d="M-100 64 Q-72 124 -30 134 M100 64 Q72 124 30 134" stroke="#b97a5c" stroke-width="3" fill="none" opacity=".3"/><path d="M-60 -110 Q0 -96 60 -110" stroke="#cc9478" stroke-width="3" fill="none" opacity=".3"/>`},eye:"#5f7a86",glasses:"wire",lx:8,ly:8,brows:"M-82 -44 Q-52 -42 -20 -32 M20 -32 Q52 -42 82 -44",
 front:`<path d="M-112 -30 L-100 -30 L-98 44 Q-106 50 -110 40Z M112 -30 L100 -30 L98 44 Q106 50 110 40Z" fill="#5a3f26"/><path d="M-6 -150 Q-40 -120 -70 -96 M6 -150 Q40 -120 74 -94" stroke="#4a321e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>`,
 mouth:`<path d="M-28 84 Q-12 78 0 81 Q12 78 28 84 Q0 86 -28 84Z" fill="#b0675c"/><path d="M-26 85 Q0 104 26 85 Q0 90 -26 85Z" fill="#cf8a7a"/><path d="M-30 84 Q0 88 30 84" stroke="#6a3026" stroke-width="3" fill="none" stroke-linecap="round"/>`})}
 <g transform="translate(1030 640)"><path d="M-170 -150 L170 -150 L190 260 L-190 260Z" fill="url(#gmetal)"/><rect x="-190" y="-190" width="380" height="60" rx="10" fill="#b9bfc4"/><rect x="-120" y="-176" width="240" height="12" fill="#222"/><rect x="-150" y="-100" width="300" height="340" fill="url(#pshred)" opacity=".95"/><rect x="-150" y="-100" width="300" height="340" fill="rgba(200,210,220,.25)"/>
  <g class="g-shred"><rect x="-60" y="-330" width="120" height="160" fill="#fbfbf8" stroke="#ccc" stroke-width="2"/>${R(5,i=>`<rect x="-44" y="${-310+i*22}" width="${70+rnd(i)*20}" height="6" fill="#aaa"/>`)}</g></g>
 ${arm("M700 600 Q800 740 900 720","#cbb37a",90)}${handAt(910,700,-20,1.3)}${arm("M960 560 Q1080 520 1060 450","#cbb37a",86)}${handAt(1040,450,-70,1.2)}`],
[credit("JOHN KRASINSKI"),1.57,"still",`${defs}<rect width="1600" height="900" fill="#b8b6a8"/>
 ${blinds(0,0,560,760,"#2a2a28")}<rect x="560" y="0" width="110" height="900" fill="#3a3a36"/>${blinds(700,120,400,500,"#2a2a28")}<rect x="1100" y="0" width="500" height="900" fill="#cfcbbd"/>
 <rect x="1180" y="0" width="12" height="900" fill="#7a7a74"/><rect x="0" y="630" width="1600" height="270" fill="#6b5138"/><rect x="0" y="630" width="1600" height="12" fill="#8a6a48"/>
 <rect x="380" y="540" width="240" height="100" fill="#e9dc9a"/><rect x="390" y="530" width="220" height="16" fill="#d8c87a"/>
 ${torso({x:960,y:470,shirt:"#f4f2ec",tie:"#3b2a26"})}
 ${face({x:960,y:300,r:8,hair:"#6a4a30",squint:5,hairPath:H_JIM,m:{wx:.9,hy:1.14,jw:86,chw:54,cy:152,es:.92,ex:46,nl:1.16,nw:.95,mw:1.05,skin:["#f2cdb0","#dfab88","#bd8462"],extra:`<path d="M-96 10 Q-84 50 -70 70 M96 10 Q84 50 70 70" stroke="#a46e50" stroke-width="5" fill="none" opacity=".3"/><path d="M40 66 Q58 74 60 92" stroke="#a46e50" stroke-width="3" fill="none" opacity=".5"/>`},stubble:.2,eye:"#5a5a3a",lx:0,ly:0,brows:"M-82 -46 Q-54 -64 -20 -50 M20 -40 Q52 -50 82 -38",
 front:`<path d="M-134 10 q-16 10 -12 26 q6 -12 18 -14Z M136 18 q16 10 12 26 q-6 -12 -18 -14Z M-70 -86 Q-40 -110 -10 -102 Q-50 -100 -78 -70Z" fill="#6a4a30"/><path d="M-20 -200 Q-60 -150 -96 -100 M30 -200 Q10 -150 -20 -110 M80 -190 Q90 -150 100 -110" stroke="#4e3420" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`,
 mouth:`<path d="M-34 88 Q0 94 40 76 Q8 92 -34 88Z" fill="#b5695c"/><path d="M-32 89 Q4 104 38 80 Q6 96 -32 89Z" fill="#c98070"/><path d="M-36 88 Q4 94 42 75" stroke="#6a3026" stroke-width="3.2" fill="none" stroke-linecap="round"/>`})}
 ${handset(860,280,20)}${arm("M800 620 Q760 470 820 360","#f4f2ec",90)}${handAt(840,350,-80,1.25)}<rect x="770" y="540" width="80" height="24" rx="6" fill="#5a3a24"/>${cord("M840 380 Q700 560 520 720")}
 ${deskPhone(400,740,1.3)}<g transform="translate(860 760)"><rect x="-60" y="-110" width="120" height="140" rx="8" fill="#f3efe2"/><circle cx="0" cy="-50" r="34" fill="#2f6b3a"/><rect x="-60" y="-110" width="120" height="20" fill="#e2dccb"/></g>
 <g transform="translate(700 660)">${R(6,i=>`<rect x="${-30+i*10}" y="${-130+rnd(i)*30}" width="6" height="130" fill="${["#c0262d","#2b4c9b","#111","#e9e6de"][i%4]}"/>`)}<rect x="-40" y="-40" width="80" height="80" rx="8" fill="#2a2a2a"/></g>
 <rect x="1060" y="640" width="200" height="200" fill="#1d1d1f"/><rect x="1100" y="560" width="160" height="80" rx="20" fill="#2a2a2c"/>`],
[credit("JENNA FISCHER"),1.5,"still",`${defs}<rect width="1600" height="900" fill="#e6e6e2"/>
 <rect x="0" y="0" width="1600" height="180" fill="#f2f2ef"/><rect x="300" y="0" width="14" height="420" fill="#9aa0a4"/><rect x="560" y="0" width="14" height="420" fill="#9aa0a4"/>
 <rect x="880" y="120" width="160" height="200" fill="#a9df8a"/>${R(6,i=>`<rect x="900" y="${150+i*22}" width="${90+rnd(i)*30}" height="6" fill="#3a6a2a"/>`)}<rect x="930" y="230" width="60" height="40" fill="#2f5a2a"/>
 <rect x="1200" y="300" width="300" height="200" fill="#d9d2bf"/>${papers(1220,300,4,160)}<rect x="1320" y="230" width="120" height="70" fill="#4a8ad0"/>
 <rect x="700" y="420" width="300" height="200" fill="#7a5a40"/>${papers(720,420,5,140)}
 <path d="M0 980 Q300 540 1600 560 L1600 900 L0 900Z" fill="#8f9488"/><path d="M0 980 Q300 540 1600 560 L1600 590 Q320 580 30 980Z" fill="#a8ad9f"/>
 <g transform="translate(860 560)"><rect x="-130" y="-170" width="260" height="190" rx="10" fill="#2a2a2c"/><rect x="-110" y="-152" width="220" height="150" fill="#5a6066"/><rect x="-40" y="20" width="80" height="30" fill="#2a2a2c"/></g>
 <g transform="translate(830 600)"><path d="M-70 -50 L70 -50 L80 50 L-80 50Z" fill="rgba(220,235,240,.5)" stroke="#fff" stroke-width="3"/>${R(14,i=>`<circle cx="${-60+rnd(i)*120}" cy="${rnd(i,2)*40}" r="12" fill="${["#c0262d","#f2c522","#e07a2a","#3fae5b"][i%4]}"/>`)}</g>
 <g transform="translate(970 560)"><circle cx="0" cy="0" r="40" fill="none" stroke="#c0262d" stroke-width="10"/><path d="M-26 -26 L26 26" stroke="#c0262d" stroke-width="10"/></g>
 ${torso({x:1340,y:560,shirt:"#f2c6d4",cardigan:"#e9b2c4"})}
 ${face({x:1340,y:380,r:-4,hair:"#86441f",hairDk:"rgba(60,20,5,.55)",hairPath:H_PAM,back:PAM_BACK,lashes:true,bw:7,m:{wx:.96,hy:1.02,jw:88,chw:44,cy:136,es:1.08,ex:46,nl:.86,nw:.86,mw:1,mh:1,blush:.24,skin:["#f8dcc6","#ecbea2","#cf9678"]},eye:"#6e6a40",lx:-14,ly:10,brows:"M-76 -40 Q-50 -54 -22 -46 M22 -46 Q50 -56 76 -42",
 front:`<path d="M-112 -10 Q-130 80 -106 150 Q-124 200 -100 250" stroke="#94502a" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M114 -10 Q132 80 108 150 Q126 200 104 250" stroke="#8a4a28" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-116 0 Q-130 80 -110 150 M118 0 Q134 80 112 150" stroke="#c27a46" stroke-width="4" fill="none" opacity=".7"/><path d="M-16 -152 Q-70 -120 -96 -60" stroke="#c27a46" stroke-width="5" fill="none" opacity=".6"/>`,
 mouth:`<path d="M-32 82 Q0 77 32 82 Q20 101 0 103 Q-20 101 -32 82Z" fill="#8a3a32"/><path d="M-24 83 Q0 80 24 83 L22 88 Q0 86 -22 88Z" fill="#f4ece4"/><path d="M-35 82 Q-14 71 0 76 Q14 71 35 82" stroke="#bd6a5e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-26 97 Q0 110 26 97" stroke="#cf857a" stroke-width="7" fill="none" stroke-linecap="round"/>`})}
 <g transform="translate(1180 740)"><rect x="-50" y="-120" width="100" height="140" fill="url(#gmetal)"/><rect x="-36" y="-220" width="12" height="120" fill="#fff" transform="rotate(-8)"/><rect x="10" y="-210" width="12" height="110" fill="#fff" transform="rotate(6)"/></g>
 <g transform="translate(860 820) rotate(8)"><path d="M-170 -40 L170 -40 L190 60 L-190 60Z" fill="url(#gmetal)"/><text x="0" y="28" font-size="44" text-anchor="middle" font-family="Arial,sans-serif" fill="#3a3a3a" letter-spacing="3">RECEPTIONIST</text></g>
 <g transform="translate(1520 760)">${R(4,i=>`<rect x="-90" y="${-130+i*40}" width="180" height="110" fill="#fbfbf8" stroke="#ccc" transform="rotate(${-10+i*5})"/>`)}</g>`],
[credit("B.J. NOVAK"),1.5,"drift",`${defs}<rect width="1600" height="900" fill="#cfc7b0"/>
 ${blinds(380,0,420,520,"#3a3a38")}<rect x="800" y="0" width="30" height="900" fill="#3a3a38"/>${blinds(830,0,560,520,"#3a3a38")}<rect x="1380" y="0" width="220" height="900" fill="#d8d0b8"/>
 <g opacity=".75"><g transform="translate(1060 200)"><rect x="-50" y="0" width="100" height="300" fill="#f4f4f2"/><circle cx="0" cy="-40" r="44" fill="#4a3426"/></g><g transform="translate(860 380)"><circle cx="0" cy="0" r="56" fill="#9a8a7a"/><rect x="-80" y="50" width="160" height="200" fill="#a7a0a0"/></g><g transform="translate(700 360)"><circle cx="0" cy="0" r="54" fill="#6a5040"/><rect x="-80" y="50" width="160" height="200" fill="#c9c2b8"/></g></g>
 <rect x="300" y="520" width="1300" height="380" fill="#6b5138"/>${binders(420,360,10,170)}<rect x="1000" y="440" width="300" height="200" fill="#7a5a40"/>
 <path d="M840 470 Q900 380 1020 400" stroke="#1d1d1d" stroke-width="14" fill="none"/><ellipse cx="840" cy="480" rx="60" ry="30" fill="#1d1d1d"/>
 ${papers(1020,600,6,220)}<rect x="900" y="600" width="140" height="110" rx="10" fill="#3a5aa8"/><path d="M930 610 q40 -40 80 0" fill="#e35a9a"/>
 ${torso({x:440,y:560,s:.95,jacket:"#1a2433",shirt:"#8fb1e0",tie:"#2f4f8f"})}
 ${face({x:440,y:380,s:.95,r:-10,hair:"#221914",bw:12,squint:5,hairPath:H_RYAN,m:{wx:.9,hy:1.1,jw:84,chw:46,cy:152,es:1,ex:46,nl:1.14,nw:.95,mw:.9,mh:1.15,skin:["#eec8a6","#d6a47e","#ad7856"],extra:`<path d="M-90 30 Q-80 70 -60 96 M90 30 Q80 70 60 96" stroke="#8e5e40" stroke-width="5" fill="none" opacity=".3"/>`},stubble:.28,eye:"#7896aa",lx:22,ly:-2,brows:"M-84 -34 Q-52 -42 -16 -34 M16 -34 Q52 -42 84 -34",
 front:`<path d="M-60 -180 Q-30 -170 -10 -186 Q20 -176 40 -190 Q70 -176 90 -176" stroke="#3a2c22" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-90 -110 Q-60 -140 -20 -128 Q10 -150 50 -128 Q80 -134 96 -110" stroke="#120c09" stroke-width="5" fill="none" opacity=".6"/>`,
 mouth:`<path d="M-28 84 Q-12 78 0 81 Q12 78 28 84 Q0 87 -28 84Z" fill="#b0675c"/><path d="M-26 85 Q0 102 26 85 Q0 90 -26 85Z" fill="#c8857a"/><path d="M-30 84 Q0 88 30 83" stroke="#6a3026" stroke-width="3" fill="none" stroke-linecap="round"/>`})}
 ${handset(340,420,-24)}${arm("M260 900 Q240 620 300 470","#1a2433",92)}${handAt(330,460,-70,1.2)}${cord("M330 520 Q520 700 760 640 Q900 610 980 690")}
 ${arm("M560 900 Q600 760 700 760","#1a2433",90)}${handAt(720,760,0,1.2)}
 <g opacity=".85">${R(9,i=>`<rect x="${-40+rnd(i)*20}" y="${80+i*90}" width="${300+rnd(i,3)*40}" height="${70+rnd(i,2)*20}" fill="${["#c9b88f","#e9e2cf","#d6c49a"][i%3]}"/>`)}</g>`],
[credit("ED HELMS"),1.5,"still",`${defs}<rect width="1600" height="900" fill="#d9d2bd"/>
 ${blinds(0,0,300,600,"#3a3a38")}<rect x="420" y="40" width="700" height="460" fill="#6b5138"/><rect x="420" y="250" width="700" height="14" fill="#5a4330"/>${binders(450,80,19,170)}${binders(450,280,10,160)}<rect x="880" y="20" width="200" height="60" fill="#f4f4f2"/>
 <rect x="1180" y="0" width="420" height="900" fill="#e3ddcc"/><path d="M1300 80 Q1260 300 1320 520 L1460 520 Q1500 300 1440 80Z" fill="#5a4a3a"/><path d="M1400 70 Q1380 300 1430 540 L1560 540 Q1580 300 1520 60Z" fill="#7a6a58"/>
 <rect x="0" y="620" width="1600" height="280" fill="#d6c39a"/><rect x="0" y="610" width="1600" height="16" fill="#c4ae82"/>
 ${torso({x:820,y:470,jacket:"#d7c296",shirt:"#d9d2ee",tie:"#4f7a3f",tiePat:"#9cc06a"})}
 ${face({x:820,y:300,hair:"#4a3626",brows:"M-80 -44 Q-52 -62 -22 -50 M22 -50 Q52 -62 80 -44",hairPath:H_ANDY,m:{wx:1.12,hy:.96,jw:108,chw:80,cy:140,es:.8,ex:42,nl:.95,nw:1.25,mw:1.05,blush:.24,skin:["#f6d4bc","#e6b498","#c98c70"],extra:`<path d="M0 128 Q-4 138 0 142" stroke="#2a1c15" stroke-width="3" fill="none"/><path d="M-60 126 Q0 150 60 126" stroke="#b97a5c" stroke-width="3" fill="none" opacity=".45"/><ellipse cx="-70" cy="70" rx="30" ry="22" fill="#fff" opacity=".08"/><ellipse cx="70" cy="70" rx="30" ry="22" fill="#fff" opacity=".06"/>`},lx:18,ly:4,mouth:`<path d="M-34 88 Q0 96 34 88" fill="none" stroke="#8a4a3a" stroke-width="8" stroke-linecap="round"/>`})}
 ${arm("M640 640 Q620 720 700 760","#d7c296",86)}${handAt(720,760,10,1.2)}
 <g transform="translate(1200 620)"><rect x="-190" y="-220" width="380" height="270" rx="14" fill="#1b1c1e"/><rect x="-170" y="-200" width="340" height="230" fill="#26282b"/><rect x="-40" y="50" width="80" height="30" fill="#1b1c1e"/></g>
 <g transform="translate(980 700)"><rect x="-120" y="-30" width="240" height="70" rx="10" fill="#e6e4ea"/><rect x="-100" y="-20" width="200" height="14" fill="#6aa8ff" opacity=".7"/>${R(4,i=>`<rect x="${-80+i*44}" y="-60" width="34" height="30" rx="6" fill="${["#4a8f7a","#d9b04a","#4a5ad9","#3a3a3a"][i]}"/>`)}</g>
 <g transform="translate(1480 560)"><rect x="-100" y="-40" width="200" height="80" rx="20" fill="#2b4c9b"/><rect x="-60" y="-80" width="120" height="50" rx="14" fill="#3a5ab0"/></g>${papers(1380,680,5,200)}`],
["",1.77,"pan-r",`${defs}<rect width="1600" height="900" fill="#9fa596"/><rect x="0" y="0" width="1600" height="900" fill="url(#glamp)" opacity=".5"/>
 <rect x="1000" y="0" width="600" height="600" fill="#8a9086"/><rect x="1200" y="300" width="400" height="300" fill="#7a5a40" opacity=".7"/>
 <path d="M0 600 L1600 520 L1600 900 L0 900Z" fill="#cfcabb"/><path d="M0 600 L1600 520 L1600 540 L0 620Z" fill="#e6e2d6"/>
 ${papers(820,700,4,320)}<path d="M760 800 L1500 600" stroke="#1d1d1d" stroke-width="12"/><path d="M1200 420 Q1300 380 1360 460 L1300 520 Q1260 470 1200 480Z" fill="#2a2a2c"/>
 <g opacity=".85"><path d="M0 0 L520 0 Q600 300 520 560 Q300 700 0 640Z" fill="#f4f2ee"/><path d="M200 300 Q400 380 560 560" stroke="#dcd8cf" stroke-width="40" fill="none"/>${arm("M360 560 Q620 620 860 700","#f4f2ee",120)}${handAt(880,700,10,1.5)}<path d="M250 0 Q300 200 260 420" stroke="#3a2a26" stroke-width="40" fill="none"/></g>
 <g transform="translate(1040 760)"><ellipse cx="0" cy="20" rx="120" ry="24" fill="rgba(0,0,0,.25)"/><rect x="-90" y="-30" width="180" height="50" fill="url(#ggold)"/><rect x="-60" y="-70" width="120" height="44" fill="url(#ggold)"/>
  <path d="M-30 -70 L-26 -230 L26 -230 L30 -70Z" fill="url(#ggold)"/><path d="M-40 -230 Q-48 -330 0 -340 Q48 -330 40 -230Z" fill="url(#ggold)"/><circle cx="0" cy="-372" r="34" fill="url(#ggold)"/>
  <path d="M-40 -320 Q-90 -300 -84 -250 M40 -320 Q90 -300 84 -250" stroke="#c9982e" stroke-width="18" fill="none" stroke-linecap="round"/><rect x="-60" y="-28" width="120" height="16" fill="#3a2a14"/></g>
 <g opacity=".7"><circle cx="560" cy="220" r="120" fill="#e9e6df"/><rect x="545" y="300" width="30" height="400" fill="#9aa0a4"/></g>`],
["",1.1,"slide",`${defs}<rect width="1600" height="900" fill="#050505"/>
 <g><rect x="-300" y="80" width="2600" height="740" rx="60" fill="url(#gplaque)"/><rect x="-300" y="80" width="2600" height="740" rx="60" fill="none" stroke="#6a5546" stroke-width="10"/>
  <rect x="1060" y="170" width="500" height="560" rx="18" fill="none" stroke="#efe9e0" stroke-width="10"/>
  <g fill="#efe9e0"><circle cx="1220" cy="270" r="40"/><path d="M1170 320 L1270 320 L1270 500 L1250 500 L1250 660 L1226 660 L1226 520 L1214 520 L1214 660 L1190 660 L1190 500 L1170 500Z"/><rect x="1130" y="460" width="60" height="80" rx="6"/>
   <circle cx="1440" cy="370" r="34"/><path d="M1410 410 L1470 410 L1480 560 L1430 560 L1440 640 L1420 640 L1400 540 Q1390 470 1410 410Z"/><path d="M1300 520 L1400 520 L1400 540 L1360 540 L1360 660 L1344 660 L1344 540 L1300 540Z"/><path d="M1490 470 L1500 650 L1484 650 L1476 480Z"/></g>
  ${R(40,i=>`<circle cx="${rnd(i)*1600}" cy="${100+rnd(i,2)*700}" r="${1+rnd(i,3)*2}" fill="#fff" opacity="${.08+rnd(i,4)*.12}"/>`)}</g>`],
["",2.26,"push",`${defs}<rect width="1600" height="900" fill="#050505"/>
 <rect x="300" y="110" width="1500" height="680" rx="56" fill="url(#gplaque)"/><rect x="300" y="110" width="1500" height="680" rx="56" fill="none" stroke="#6a5546" stroke-width="10"/><path d="M330 140 H1800" stroke="#8a7464" stroke-width="3" opacity=".5"/>
 <text x="450" y="420" font-size="150" font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-weight="700" fill="#e9e4dc">The</text>
 <text x="450" y="640" font-size="210" font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-weight="700" fill="#e9e4dc">Office</text>
 ${R(50,i=>`<circle cx="${300+rnd(i)*1300}" cy="${120+rnd(i,2)*660}" r="${1+rnd(i,3)*2.5}" fill="#fff" opacity="${.06+rnd(i,4)*.14}"/>`)}
 <path d="M320 760 Q900 790 1800 750" stroke="#000" stroke-width="20" opacity=".3" fill="none"/>`]
];
const grain=(()=>{try{const c=document.createElement("canvas");c.width=c.height=160;const x=c.getContext("2d"),d=x.createImageData(160,160);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=34}x.putImageData(d,0,0);return c.toDataURL()}catch(e){return ""}})();
/* personnages animés (js/persos.js) à la place des dessins fixes */
if(typeof PERSOS!=="undefined")for(const k in PERSOS.SCN){SC[k][3]=PERSOS.SCN[k].svg;SC[k][4]=PERSOS.SCN[k].tr}
const rig=typeof PERSOS!=="undefined"?PERSOS.rig:null;
/* version PC seulement : photos fournies au montage (tools/build-pc.py), à la place des dessins */
const PHOTOS={};
for(const k in PHOTOS)SC[k][3]=`<image href="${PHOTOS[k]}" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/><rect width="1600" height="900" fill="#ffd9a0" opacity=".08"/>`;
return {SC,grain,rig};
})();
