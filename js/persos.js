/* Personnages du générique en dessin animé articulé : chaque partie du corps tourne autour de son articulation,
   les clés d'animation reprennent les gestes de chaque plan du générique de la série. */
const PERSOS=(()=>{
const INK="#1d1510";
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const val=(k,t)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<=k[i][0]){const a=k[i-1],b=k[i];return a[1]+(b[1]-a[1])*ease((t-a[0])/(b[0]-a[0]))}return k[k.length-1][1]};
function rig(root,all){ // tracks: id -> {p:[x,y], r:[[t,v]..], tx, ty, sy, o} ; ik: bras guidé par la position de la main
 const tracks={},iks={},els={};for(const id in all)(all[id].ik?iks:tracks)[id]=all[id];for(const id in tracks)els[id]=root.querySelector("#"+id);for(const id in iks){els[id+"#a"]=root.querySelector("#"+iks[id].ik);els[id+"#e"]=root.querySelector("#"+iks[id].ik+"_e")}
 return t=>{for(const id in tracks){const T=tracks[id],e=els[id];if(!e)continue;const [px,py]=T.p||[0,0];
  const tx=T.tx?val(T.tx,t):0,ty=T.ty?val(T.ty,t):0,r=T.r?val(T.r,t):0,sy=T.sy?val(T.sy,t):1,sx=T.sx?val(T.sx,t):1;
  e.setAttribute("transform",`translate(${tx} ${ty}) rotate(${r} ${px} ${py}) translate(${px} ${py}) scale(${sx} ${sy}) translate(${-px} ${-py})`);
  if(T.o)e.setAttribute("opacity",val(T.o,t))}
 for(const id in iks){const K=iks[id],a=els[id+"#a"],b=els[id+"#e"];if(!a||!b)continue;const [sx,sy]=K.S,u=K.u,f=K.f,tx=val(K.x,t),ty=val(K.y,t);
  const dx=tx-sx,dy=ty-sy,d=Math.min(Math.hypot(dx,dy),u+f-.5),a0=Math.atan2(dy,dx),c=Math.max(-1,Math.min(1,(u*u+d*d-f*f)/(2*u*d))),au=a0+K.bend*Math.acos(c);
  const ex=sx+u*Math.cos(au),ey=sy+u*Math.sin(au),deg=180/Math.PI,tu=Math.atan2(-Math.cos(au),Math.sin(au))*deg,tf=Math.atan2(-(tx-ex),ty-ey)*deg;let rel=tf-tu;rel=((rel+540)%360)-180;
  a.setAttribute("transform",`rotate(${tu} ${sx} ${sy})`);b.setAttribute("transform",`rotate(${rel} 0 ${u})`)}}}
const osc=(t0,t1,per,a,b)=>{const k=[];for(let t=t0;t<=t1+1e-6;t+=per/2)k.push([+t.toFixed(3),k.length%2?b:a]);return k};

/* ---------- décor commun ---------- */
const frame=(x,y,w,h,c="#f4efe2",b="#8c6a3a")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${b}" stroke-width="10"/><rect x="${x+16}" y="${y+16}" width="${w-32}" height="${h-32}" fill="none" stroke="${INK}" stroke-width="2" opacity=".3"/>`;
const blinds=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e9ece8" stroke="${INK}" stroke-width="4"/>${Array.from({length:Math.floor(h/22)},(_,i)=>`<line x1="${x}" x2="${x+w}" y1="${y+16+i*22}" y2="${y+16+i*22}" stroke="#b9bfbd" stroke-width="5"/>`).join("")}`;

/* ---------- MICHAEL : construit à part (visage long, menton fort, front haut, sourcils lourds) ---------- */
const MSK="#e6b38c",MSH="#c78d67",MHAIR="#2a201b",SUIT="#1f2740",SUITD="#161c30",SHIRT="#bcd0ec";
const michaelSVG=`
<rect width="1600" height="900" fill="#d9cfb3"/><rect y="640" width="1600" height="260" fill="#bfb398"/>
<rect x="560" y="60" width="300" height="420" fill="#2a2a2c" stroke="${INK}" stroke-width="5"/><rect x="586" y="86" width="248" height="368" fill="#3f4e55"/>
${frame(1110,220,220,170)}<rect x="1150" y="60" width="150" height="66" fill="#2f5fb0" stroke="${INK}" stroke-width="4"/>${frame(1360,170,110,80)}
<rect x="0" y="0" width="150" height="900" fill="#cdc4a8" stroke="${INK}" stroke-width="4"/><rect x="44" y="0" width="12" height="900" fill="#8a9095"/>
<rect x="170" y="380" width="300" height="190" fill="#ecebe4" stroke="${INK}" stroke-width="4"/><path d="M200 430 q40 -30 80 0 t80 0" stroke="#2b4c9b" stroke-width="5" fill="none"/><rect x="170" y="570" width="300" height="200" fill="#d8e2d2" stroke="${INK}" stroke-width="4"/>
<rect x="1220" y="520" width="380" height="380" fill="#7f8c9b" stroke="${INK}" stroke-width="4"/>${Array.from({length:8},(_,i)=>`<rect x="${1240+i*40}" y="${400+(i%3)*5}" width="34" height="${120-(i%3)*5}" fill="${["#2d4c86","#6e2230","#2f5a4a","#d9d4c4"][i%4]}" stroke="${INK}" stroke-width="3"/>`).join("")}
<g id="m_body">
 <g id="m_armL"><path d="M-30 0 A30 30 0 0 1 30 0 Q34 80 28 150 A28 28 0 0 1 -28 150 Q-36 80 -30 0Z" transform="translate(130 46)" fill="${SUIT}" stroke="${INK}" stroke-width="4"/>
  <g transform="translate(130 46)"><g id="m_elbL"><path d="M-26 150 A26 26 0 0 1 26 150 L22 290 L-22 290Z" fill="${SUIT}" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="150" r="24" fill="${SUIT}"/><rect x="-22" y="284" width="44" height="14" fill="${SHIRT}" stroke="${INK}" stroke-width="3"/><path d="M-20 298 Q-26 340 0 346 Q24 342 22 300Z" fill="${MSK}" stroke="${INK}" stroke-width="3.5"/></g></g></g>
 <path d="M-160 36 Q-150 2 -62 -8 L62 -8 Q150 2 160 36 L182 440 L-182 440Z" fill="${SUIT}" stroke="${INK}" stroke-width="5"/>
 <path d="M-44 -8 L0 170 L44 -8Z" fill="${SHIRT}" stroke="${INK}" stroke-width="3"/>
 <path d="M-10 26 L10 26 L8 48 L-8 48Z" fill="#2b2d44" stroke="${INK}" stroke-width="3"/><path d="M-8 48 L8 48 L20 210 L0 238 L-20 210Z" fill="#2b2d44" stroke="${INK}" stroke-width="3"/>
 ${Array.from({length:6},(_,i)=>`<path d="M-12 ${70+i*26} q8 -8 16 0 q-8 8 -16 0" fill="#c9b27a"/>`).join("")}
 <path d="M-46 -10 L-6 30 L-22 54 L-56 8Z M46 -10 L6 30 L22 54 L56 8Z" fill="${SHIRT}" stroke="${INK}" stroke-width="3"/>
 <path d="M-48 -8 L-6 200 L-36 140 L-82 104 L-64 82 L-86 54 L-70 0Z" fill="${SUITD}" stroke="${INK}" stroke-width="4"/><path d="M48 -8 L6 200 L36 140 L82 104 L64 82 L86 54 L70 0Z" fill="${SUITD}" stroke="${INK}" stroke-width="4"/>
 <circle cx="-2" cy="270" r="7" fill="#0c0c10"/><path d="M110 120 h50" stroke="${INK}" stroke-width="3"/>
 <path d="M-30 -6 L30 -6 L28 -60 L-28 -60Z" fill="${MSK}" stroke="${INK}" stroke-width="4"/><path d="M-28 -40 Q0 -20 28 -40 L28 -10 L-28 -10Z" fill="${MSH}"/>
 <g id="m_head"><g transform="translate(0 -52)">
  <ellipse cx="80" cy="-120" rx="17" ry="27" fill="${MSH}" stroke="${INK}" stroke-width="4"/><path d="M82 -134 q8 10 0 24" stroke="${INK}" stroke-width="2.5" fill="none"/>
  <path id="m_face" d="M-72 -40 Q-84 -112 -78 -172 Q-66 -238 2 -246 Q72 -246 82 -178 Q90 -112 78 -52 Q68 -8 28 8 Q-6 18 -32 6 Q-64 -10 -72 -40Z" fill="${MSK}" stroke="${INK}" stroke-width="5"/>
  <path d="M50 -220 Q80 -180 78 -110 Q74 -40 30 4 Q60 -10 72 -40 Q90 -110 82 -176Z" fill="${MSH}"/>
  <ellipse cx="-80" cy="-118" rx="12" ry="22" fill="${MSK}" stroke="${INK}" stroke-width="4"/>
  <path d="M-80 -158 Q-92 -240 -24 -266 Q50 -280 90 -230 Q102 -192 90 -150 L82 -160 Q80 -200 64 -226 Q40 -208 6 -212 Q-30 -216 -54 -226 Q-70 -208 -72 -178Z" fill="${MHAIR}" stroke="${INK}" stroke-width="4"/>
  <path d="M-40 -246 Q10 -262 60 -240 M-30 -230 Q20 -246 70 -222" stroke="#4a3a30" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g id="m_eyes">
   <g><ellipse cx="-36" cy="-140" rx="15" ry="7.5" fill="#f6f0e6" stroke="${INK}" stroke-width="2.5"/><circle id="m_pl" cx="-41" cy="-140" r="5.5" fill="#2a1d14"/><rect id="m_lidL" x="-54" y="-152" width="36" height="13" fill="${MSK}" stroke="${INK}" stroke-width="3"/></g>
   <g><ellipse cx="34" cy="-140" rx="14" ry="7" fill="#f6f0e6" stroke="${INK}" stroke-width="2.5"/><circle id="m_pr" cx="29" cy="-140" r="5.2" fill="#2a1d14"/><rect id="m_lidR" x="18" y="-152" width="34" height="13" fill="${MSK}" stroke="${INK}" stroke-width="3"/></g>
   <path d="M-56 -128 Q-36 -120 -18 -128 M16 -128 Q34 -120 52 -128" stroke="${INK}" stroke-width="2" fill="none" opacity=".6"/><path d="M-58 -144 l-8 -4 M-58 -138 l-9 2 M54 -144 l8 -4 M54 -138 l9 2" stroke="${INK}" stroke-width="2"/>
  </g>
  <g id="m_brows"><path d="M-62 -160 Q-40 -178 -12 -166" stroke="#20160f" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M12 -168 Q38 -182 62 -164" stroke="#20160f" stroke-width="10" fill="none" stroke-linecap="round"/></g>
  <path d="M-2 -146 Q-4 -116 -16 -98 Q-12 -86 0 -88 Q10 -86 14 -94" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M2 -140 Q10 -116 14 -94 L4 -92Z" fill="${MSH}"/>
  <path d="M-52 -92 Q-62 -66 -46 -42 M44 -96 Q56 -70 42 -46" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g id="m_mopen"><path d="M-40 -66 Q-6 -58 36 -68 Q26 -28 -4 -26 Q-34 -30 -40 -66Z" fill="#5a1d19" stroke="${INK}" stroke-width="3.5"/><path d="M-36 -65 Q-4 -58 32 -67 L30 -56 Q-4 -50 -34 -56Z" fill="#fbf7f0"/><path d="M-20 -34 Q-4 -42 14 -34 Q0 -28 -20 -34Z" fill="#c4544c"/></g>
  <g id="m_mshut" opacity="0"><path d="M-40 -64 Q-4 -44 36 -68" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M-36 -63 Q-4 -50 32 -66 Q-4 -56 -36 -63Z" fill="#fbf7f0"/></g>
  <path d="M-12 2 Q-4 8 6 2" stroke="${INK}" stroke-width="2.5" fill="none"/>
 </g></g>
 <g id="m_armR"><path d="M-30 0 A30 30 0 0 1 30 0 Q34 80 28 150 A28 28 0 0 1 -28 150 Q-36 80 -30 0Z" transform="translate(-130 46)" fill="${SUIT}" stroke="${INK}" stroke-width="4"/>
  <g transform="translate(-130 46)"><g id="m_elbR"><path d="M-26 150 A26 26 0 0 1 26 150 L22 290 L-22 290Z" fill="${SUIT}" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="150" r="24" fill="${SUIT}"/><rect x="-22" y="284" width="44" height="14" fill="${SHIRT}" stroke="${INK}" stroke-width="3"/>
   <g id="m_hand"><path d="M-22 298 Q-30 322 -18 338 L18 338 Q28 320 22 298Z" fill="${MSK}" stroke="${INK}" stroke-width="3.5"/><path d="M-6 334 L-6 384 Q0 392 6 384 L8 334" fill="${MSK}" stroke="${INK}" stroke-width="3.5"/><path d="M18 304 Q36 300 34 318" fill="${MSK}" stroke="${INK}" stroke-width="3.5"/><path d="M-18 336 q10 8 20 0 M-14 326 h22" stroke="${INK}" stroke-width="2"/></g></g></g></g>
</g>`;
const michaelTracks=(D)=>({
 m_body:{p:[0,300],ty:osc(0,D,.24,0,-5),r:[[0,0],[.6,-1.5],[1.4,1],[D,0]]},
 m_head:{p:[0,-40],r:[[0,-3],[.25,3],[.55,-7],[.8,-2],[1.1,-8],[1.4,-3],[1.7,-7],[2.0,-2],[D,-3]],tx:[[0,0],[.6,-6],[1.5,-4],[D,0]]},
 m_mopen:{o:[[0,1],[.12,1],[.16,.0],[.28,0],[.32,1],[.62,1],[.66,0],[.76,0],[.8,1],[1.18,1],[1.22,0],[1.3,0],[1.34,1],[D,1]]},
 m_mshut:{o:[[0,0],[.12,0],[.16,1],[.28,1],[.32,0],[.62,0],[.66,1],[.76,1],[.8,0],[1.18,0],[1.22,1],[1.3,1],[1.34,0],[D,0]]},
 m_lidL:{p:[-36,-152],sy:[[0,.55],[1.30,.55],[1.36,1.5],[1.44,1.5],[1.5,.55],[D,.55]]},
 m_lidR:{p:[34,-152],sy:[[0,.55],[1.30,.55],[1.36,1.5],[1.44,1.5],[1.5,.55],[D,.55]]},
 m_brows:{p:[0,-160],ty:[[0,0],[.5,-6],[.9,-2],[1.3,-7],[D,0]]},
 m_armR:{p:[-130,46],r:[[0,12],[.3,24],[.55,66],[.75,74],[.95,66],[1.15,76],[1.35,66],[1.55,76],[1.7,70],[1.95,108],[D,112]]},
 m_elbR:{p:[0,150],r:[[0,70],[.3,60],[.55,14],[.75,30],[.95,10],[1.15,32],[1.35,10],[1.55,30],[1.7,14],[1.95,28],[D,30]]},
 m_hand:{p:[0,300],r:[[0,0],[.75,-10],[.95,6],[1.15,-10],[1.35,6],[D,0]]},
 m_armL:{p:[130,46],r:[[0,-6],[1,-9],[D,-6]]},m_elbL:{p:[0,150],r:[[0,-14],[1,-18],[D,-14]]},
 m_pl:{tx:[[0,-1],[D,-1]]}
});

/* ---------- DWIGHT : construit à part (mâchoire large, raie au milieu, favoris, lunettes métal) ---------- */
const DSK="#efc3a2",DSH="#d39c7c",DHAIR="#5b3f27",SHT="#c9b07a",SHTD="#a98f5c";
const dwightSVG=`
<rect width="1600" height="900" fill="#d8d2c0"/>
<rect x="200" y="0" width="200" height="430" fill="#e8e6df" stroke="${INK}" stroke-width="4"/><rect x="276" y="40" width="44" height="120" rx="14" fill="#c4161c" stroke="${INK}" stroke-width="4"/>
${blinds(980,0,560,370)}<rect x="1180" y="0" width="16" height="380" fill="#3a3a38"/>
<rect x="0" y="520" width="1600" height="380" fill="#7a5c3f" stroke="${INK}" stroke-width="4"/>
<rect x="440" y="250" width="250" height="190" rx="10" fill="#2a2a2c" stroke="${INK}" stroke-width="4"/><rect x="458" y="266" width="214" height="150" fill="#d9c2e2"/><rect x="420" y="470" width="260" height="40" fill="#5fae6a" stroke="${INK}" stroke-width="4"/>
<g transform="translate(1340 300)"><path d="M-120 0 Q-120 -100 0 -110 Q120 -100 130 0 L160 230 L-140 230Z" fill="#7a2230" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="-160" r="68" fill="#4a3426" stroke="${INK}" stroke-width="4"/></g>
<g transform="translate(1450 490)"><path d="M-110 50 L-90 -20 L110 -20 L124 50Z" fill="#2c2d30" stroke="${INK}" stroke-width="4"/><rect x="-30" y="-12" width="110" height="40" rx="5" fill="#9aa59a"/></g>
<g transform="translate(790 450) scale(1.3)"><g id="d_body">
 <path d="M-170 40 Q-160 4 -64 -8 L64 -8 Q160 4 170 40 L186 420 L-186 420Z" fill="${SHT}" stroke="${INK}" stroke-width="5"/>
 <path d="M120 10 Q170 40 176 120 L186 420 L120 420Z" fill="${SHTD}"/>
 <path d="M-46 -10 L-6 32 L-24 58 L-58 8Z M46 -10 L6 32 L24 58 L58 8Z" fill="${SHT}" stroke="${INK}" stroke-width="3"/>
 <path d="M-10 26 L10 26 L8 48 L-8 48Z" fill="#5c4420" stroke="${INK}" stroke-width="3"/><path d="M-8 48 L8 48 L18 200 L0 226 L-18 200Z" fill="#5c4420" stroke="${INK}" stroke-width="3"/>
 <path d="M-130 90 h70 v60 q-35 8 -70 0Z" fill="none" stroke="${INK}" stroke-width="3"/><rect x="-118" y="70" width="8" height="40" rx="3" fill="#2a3b8f"/>
 <path d="M-32 -6 L32 -6 L30 -58 L-30 -58Z" fill="${DSK}" stroke="${INK}" stroke-width="4"/><path d="M-30 -38 Q0 -18 30 -38 L30 -8 L-30 -8Z" fill="${DSH}"/>
 <g id="d_head"><g transform="translate(0 -50)">
  <ellipse cx="-86" cy="-112" rx="15" ry="25" fill="${DSK}" stroke="${INK}" stroke-width="4"/><ellipse cx="88" cy="-112" rx="15" ry="25" fill="${DSH}" stroke="${INK}" stroke-width="4"/>
  <path d="M-82 -62 Q-88 -152 -66 -200 Q-36 -236 4 -236 Q54 -236 76 -200 Q94 -152 88 -62 Q84 -14 50 4 Q14 18 -22 10 Q-66 -2 -82 -62Z" fill="${DSK}" stroke="${INK}" stroke-width="5"/>
  <path d="M60 -200 Q90 -150 84 -66 Q78 -16 44 4 Q70 -30 72 -80Z" fill="${DSH}"/>
  <path d="M-88 -108 Q-98 -214 -42 -246 Q4 -264 54 -248 Q104 -220 94 -108 L82 -118 Q80 -170 58 -194 Q30 -198 6 -224 Q-16 -200 -46 -194 Q-72 -178 -78 -118Z" fill="${DHAIR}" stroke="${INK}" stroke-width="4"/>
  <path d="M-84 -128 L-72 -128 L-71 -66 Q-78 -62 -84 -70Z M88 -128 L78 -128 L77 -66 Q84 -62 90 -70Z" fill="${DHAIR}" stroke="${INK}" stroke-width="3"/>
  <path d="M6 -246 L6 -224 M2 -222 Q-30 -204 -60 -186 M10 -222 Q40 -206 66 -188" stroke="#3a2716" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g id="d_eyes">
   <g><ellipse cx="-34" cy="-138" rx="12" ry="8" fill="#f6f0e6" stroke="${INK}" stroke-width="2.5"/><circle id="d_pl" cx="-34" cy="-136" r="5" fill="#3d5560"/><circle cx="-34" cy="-136" r="2.4" fill="#111"/><rect id="d_lidL" x="-48" y="-150" width="28" height="13" fill="${DSK}" stroke="${INK}" stroke-width="2.5"/></g>
   <g><ellipse cx="32" cy="-138" rx="12" ry="8" fill="#f6f0e6" stroke="${INK}" stroke-width="2.5"/><circle id="d_pr" cx="32" cy="-136" r="5" fill="#3d5560"/><circle cx="32" cy="-136" r="2.4" fill="#111"/><rect id="d_lidR" x="18" y="-150" width="28" height="13" fill="${DSK}" stroke="${INK}" stroke-width="2.5"/></g>
  </g>
  <path d="M-58 -160 Q-36 -164 -14 -154 M14 -154 Q36 -164 58 -160" stroke="#3a2716" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g fill="rgba(220,235,240,.18)" stroke="#a8935f" stroke-width="3.5" stroke-linejoin="round"><path d="M-70 -158 H-8 Q-4 -136 -14 -120 Q-30 -112 -54 -114 Q-70 -118 -70 -136Z"/><path d="M70 -158 H8 Q4 -136 14 -120 Q30 -112 54 -114 Q70 -118 70 -136Z"/><path d="M-8 -154 Q0 -160 8 -154 M-8 -142 Q0 -148 8 -142 M-70 -152 L-86 -144 M70 -152 L88 -144" fill="none"/></g>
  <path d="M-62 -152 l14 0 M18 -152 l14 0" stroke="#fff" stroke-width="2.5" opacity=".6"/>
  <path d="M0 -132 Q-6 -110 -14 -96 Q-6 -88 6 -90 Q16 -90 18 -98" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M4 -128 Q12 -110 18 -98 L8 -94Z" fill="${DSH}"/>
  <path d="M-62 -70 Q-56 -40 -34 -26 M64 -70 Q58 -40 36 -26" stroke="${INK}" stroke-width="2.5" fill="none" opacity=".5"/>
  <path d="M-18 -58 Q-6 -64 0 -60 Q6 -64 18 -58 Q0 -54 -18 -58Z" fill="#b5675a" stroke="${INK}" stroke-width="2.5"/><path d="M-14 -56 Q0 -44 14 -56 Q0 -52 -14 -56Z" fill="#cf8a7a" stroke="${INK}" stroke-width="2.5"/>
 </g></g>
 <g id="d_armL" transform=""><path d="M-30 0 A30 30 0 0 1 30 0 Q34 50 30 100 L-30 100 Q-36 50 -30 0Z" transform="translate(-150 50)" fill="${SHT}" stroke="${INK}" stroke-width="4"/>
  <g transform="translate(-150 50)"><g id="d_elbL"><path d="M-22 150 L-18 270 L18 270 L22 150Z" fill="${DSK}" stroke="${INK}" stroke-width="4"/></g><path d="M-24 96 L-22 150 A22 22 0 0 0 22 150 L24 96Z" fill="${DSK}" stroke="${INK}" stroke-width="4"/></g></g>
 <g id="d_shred"><g transform="translate(70 200)">
  <path d="M-130 -100 L130 -100 L146 230 L-146 230Z" fill="#b4bac0" stroke="${INK}" stroke-width="5"/><path d="M60 -100 L130 -100 L146 230 L80 230Z" fill="#8e959b"/>
  <rect x="-110" y="-40" width="220" height="250" fill="#eef0f0" stroke="${INK}" stroke-width="3" opacity=".9"/>
  ${Array.from({length:40},(_,i)=>`<path d="M${-100+(i*37)%200} ${200-(i*53)%200} q6 ${10+i%3*4} 0 ${20+i%4*5}" stroke="${["#c7cbd0","#fff","#aab0b8"][i%3]}" stroke-width="3" fill="none"/>`).join("")}
  <rect x="-146" y="-150" width="292" height="62" rx="10" fill="#9aa1a8" stroke="${INK}" stroke-width="5"/><rect x="-100" y="-128" width="200" height="12" fill="${INK}"/>
  
  <rect x="-160" y="-140" width="320" height="22" fill="#9aa1a8"/><clipPath id="slotclip"><rect x="-200" y="-700" width="400" height="578"/></clipPath><g clip-path="url(#slotclip)"><g id="d_paper"><rect x="-70" y="-262" width="140" height="150" fill="#fbfbf8" stroke="${INK}" stroke-width="3"/>${Array.from({length:5},(_,i)=>`<rect x="-54" y="${-246+i*20}" width="${70+(i*29)%40}" height="6" fill="#9a9a9a"/>`).join("")}</g></g><rect x="-100" y="-128" width="200" height="10" fill="${INK}"/>
 </g></g>
 <g id="d_handL"><path d="M-40 230 Q-58 250 -46 280 L-10 282 Q4 260 -6 232Z" fill="${DSK}" stroke="${INK}" stroke-width="3.5"/><path d="M-8 240 h30 M-8 256 h32 M-10 272 h28" stroke="${INK}" stroke-width="3"/><path d="M-12 236 q36 -4 40 6 q-10 6 -38 6 M-12 252 q38 -4 42 6 q-10 6 -40 6 M-14 268 q34 -4 38 6 q-10 6 -36 6" fill="${DSK}" stroke="${INK}" stroke-width="3"/></g>
 <g id="d_armR"><g transform="translate(150 50)"><g id="d_elbR"><path d="M-23 96 A23 23 0 0 1 23 96 L18 220 L-18 220Z" fill="${DSK}" stroke="${INK}" stroke-width="4"/>
   <g id="d_handR"><path d="M-20 212 Q-28 236 -20 256 Q-6 268 12 262 Q26 252 24 230 Q22 214 18 210Z" fill="${DSK}" stroke="${INK}" stroke-width="3.5"/><path d="M18 222 q14 2 12 12 q-2 8 -14 6 M18 238 q14 2 12 12 q-2 8 -14 6" fill="${DSK}" stroke="${INK}" stroke-width="3"/><path d="M-20 232 Q-34 238 -30 254 Q-24 262 -12 256" fill="${DSK}" stroke="${INK}" stroke-width="3.5"/></g></g><path d="M-30 0 A30 30 0 0 1 30 0 Q34 50 30 100 L-30 100 Q-36 50 -30 0Z" fill="${SHT}" stroke="${INK}" stroke-width="4"/>
  </g></g>
</g></g>
<rect x="0" y="830" width="1600" height="70" fill="#6a4e35" stroke="${INK}" stroke-width="4"/>`;
const dwightTracks=(D)=>{const sh=[];for(let t=0;t<=D+1e-6;t+=.05)sh.push([+t.toFixed(2),(Math.round(t*20)%2?1.6:-1.6)]);return{
 d_head:{p:[0,-50],r:[[0,5],[.6,7],[1.1,4],[D,5]],ty:[[0,6],[.9,9],[D,6]]},
 d_lidL:{p:[-34,-150],sy:[[0,.85],[.85,.85],[.9,1.9],[.98,1.9],[1.04,.85],[D,.85]]},
 d_lidR:{p:[32,-150],sy:[[0,.85],[.85,.85],[.9,1.9],[.98,1.9],[1.04,.85],[D,.85]]},
 d_pl:{ty:[[0,4],[D,4]],tx:[[0,2],[D,2]]},d_pr:{ty:[[0,4],[D,4]],tx:[[0,2],[D,2]]},
 d_paper:{ty:[[0,0],[.15,8],[.75,110],[.9,124],[.91,-30],[1.15,0],[1.3,14],[1.75,104],[D,112]],o:[[0,1],[.89,1],[.9,0],[.95,0],[1.05,1],[D,1]]},
 d_armR:{p:[150,50],r:[[0,20],[.75,12],[.9,10],[1.15,22],[1.3,20],[1.75,12],[D,12]]},
 d_elbR:{p:[0,96],r:[[0,166],[.75,138],[.9,134],[1.15,168],[1.3,166],[1.75,140],[D,140]]},
 d_handR:{p:[0,214],r:[[0,0],[.75,10],[1.15,-4],[D,8]]},
 d_shred:{tx:sh},d_handL:{tx:sh},
 d_armL:{p:[-150,50],r:[[0,-24],[D,-24]]},d_elbL:{p:[0,150],r:[[0,-62],[D,-62]]},
 d_body:{p:[0,300],ty:[[0,0],[.9,2],[D,0]]}
}};

/* ---------- outils communs aux quatre suivants ---------- */
const E=(d,f,w=4,x="")=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
const L=(d,w=3,o=1,c=INK)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
/* bras articulé : groupe épaule (pivot sx,sy), coude (0,u), main (0,u+f) ; la manche recouvre l'articulation */
const limb=(id,sx,sy,col,skin,o={})=>{const u=o.u||150,f=o.f||135,w=o.w||28,sh=o.short;
 return `<g id="${id}"><g transform="translate(${sx} ${sy})">
 <g id="${id}_e">${E(`M${-w+3} ${u} A${w-3} ${w-3} 0 0 1 ${w-3} ${u} L${w-7} ${u+f} L${-w+7} ${u+f}Z`,sh?skin:col)}
  ${o.cuff?E(`M${-w+6} ${u+f-8} h${2*w-12} v14 h${-(2*w-12)}Z`,o.cuff,3):""}
  <g id="${id}_h">${(o.hand||handOpen)(u+f+4,skin)}</g></g>
 ${sh?E(`M${-w+2} ${u*.5} L${-w+3} ${u} A${w-3} ${w-3} 0 0 0 ${w-3} ${u} L${w-2} ${u*.5}Z`,skin):""}
 ${E(`M${-w} 0 A${w} ${w} 0 0 1 ${w} 0 Q${w+4} ${u*.5} ${w-2} ${sh?u*.62:u} ${sh?`L${-w+2} ${u*.62}`:`A${w-2} ${w-2} 0 0 1 ${-w+2} ${u}`} Q${-w-5} ${u*.5} ${-w} 0Z`,col)}
 </g></g>`};
const handOpen=(y,s)=>E(`M-20 ${y-6} Q-28 ${y+20} -16 ${y+40} L16 ${y+40} Q26 ${y+20} 20 ${y-6}Z`,s,3.5)+L(`M-8 ${y+40} v10 M4 ${y+40} v12 M14 ${y+38} v8`,3);
const handGrip=(y,s,extra="")=>extra+E(`M-21 ${y-6} Q-28 ${y+18} -20 ${y+36} Q-4 ${y+48} 14 ${y+42} Q26 ${y+30} 22 ${y+8} Q20 ${y-6} 16 ${y-8}Z`,s,3.5)+L(`M-12 ${y+30} q14 6 28 -2 M-14 ${y+18} q16 6 30 -2`,2.5,.8)+E(`M-21 ${y+10} Q-36 ${y+18} -30 ${y+32} Q-24 ${y+40} -12 ${y+34}`,s,3);
const handset=(y,r=0)=>`<g transform="translate(0 ${y+20}) rotate(${r})">${E("M-14 -70 Q-30 -70 -30 -50 L-30 50 Q-30 70 -14 70 L8 70 Q20 70 20 58 L20 44 L4 38 L4 -38 L20 -44 L20 -58 Q20 -70 8 -70Z","#17171a",3.5)}</g>`;
const pen=(y)=>`<g transform="translate(-4 ${y+18}) rotate(-30)">${E("M-4 -60 L4 -60 L4 30 L0 42 L-4 30Z","#2f4fa8",3)}</g>`;
const eyes=(p,lx,rx,y,sk,o={})=>{const ry=o.ry||8,rx2=o.rx||13,ir=o.ir||"#3b2a20";const one=(x,s)=>`<g>${E(`M${x-rx2} ${y} Q${x} ${y-ry*2} ${x+rx2} ${y} Q${x} ${y+ry*1.6} ${x-rx2} ${y}Z`,"#f7f1e7",2.5)}<circle id="${p}_p${s}" cx="${x}" cy="${y}" r="${ry*.75}" fill="${ir}"/><circle id="${p}_q${s}" cx="${x}" cy="${y}" r="${ry*.35}" fill="#111"/><rect id="${p}_lid${s}" x="${x-rx2-2}" y="${y-ry*2-4}" width="${2*rx2+4}" height="${ry*1.5}" fill="${sk}" stroke="${INK}" stroke-width="3"/>${o.lash?L(`M${x+(s=="L"?-rx2:rx2)} ${y-2} l${s=="L"?-8:8} -6 M${x+(s=="L"?-rx2+4:rx2-4)} ${y-6} l${s=="L"?-6:6} -7`,2.4):""}</g>`;return one(lx,"L")+one(rx,"R")};
const lidT=(p,yTop,base,blinks)=>{const k=[[0,base]];for(const b of blinks){k.push([b-.05,base],[b,2.2],[b+.07,2.2],[b+.12,base])}k.push([9,base]);return {[p+"_lidL"]:{p:[0,yTop],sy:k},[p+"_lidR"]:{p:[0,yTop],sy:k}}};
const look=(p,keysX,keysY)=>({[p+"_pL"]:{tx:keysX,ty:keysY},[p+"_pR"]:{tx:keysX,ty:keysY},[p+"_qL"]:{tx:keysX,ty:keysY},[p+"_qR"]:{tx:keysX,ty:keysY}});

/* ---------- JIM : visage long, cheveux en bataille, sourcils épais, sourire en coin ---------- */
const JSK="#efc6a6",JSH="#d29e7d",JHAIR="#6b482c";
const jimHead=`<g id="j_head"><g transform="translate(0 -50)">
 ${E("M-82 -126 Q-100 -126 -98 -100 Q-96 -76 -78 -72Z",JSK)}${E("M82 -126 Q100 -126 98 -100 Q96 -76 78 -72Z",JSH)}
 ${E("M-76 -50 Q-84 -130 -70 -190 Q-40 -238 6 -238 Q60 -236 78 -190 Q90 -130 80 -50 Q72 -6 36 8 Q4 18 -26 8 Q-64 -6 -76 -50Z",JSK,5)}
 <path d="M52 -214 Q86 -160 80 -60 Q72 -6 36 8 Q66 -40 66 -100Z" fill="${JSH}"/>
 ${Array.from({length:60},(_,i)=>`<circle cx="${-60+(i*37)%124}" cy="${-56+((i*53)%60)}" r="1.3" fill="${INK}" opacity=".35"/>`).join("")}
 ${E("M-92 -108 Q-108 -170 -80 -224 Q-40 -272 22 -268 Q86 -262 102 -208 Q112 -158 96 -108 Q90 -128 84 -150 Q80 -178 66 -196 Q40 -186 10 -200 Q-14 -176 -46 -170 Q-66 -164 -76 -150 Q-84 -130 -92 -108Z",JHAIR,4)}
 ${E("M-92 -112 q-20 12 -14 34 q8 -16 22 -18Z M98 -110 q20 12 14 34 q-8 -16 -22 -18Z",JHAIR,3)}
 ${L("M10 -200 Q-22 -172 -52 -168 M40 -240 Q20 -220 6 -204 M-30 -250 Q-56 -226 -66 -196 M70 -236 Q86 -210 88 -180",3,.8,"#3d2814")}
 <g id="j_brows">${L("M-58 -164 Q-36 -178 -12 -166",9,1,"#3d2814")}${L("M12 -160 Q36 -168 58 -158",9,1,"#3d2814")}</g>
 ${eyes("j",-34,32,-138,JSK,{ir:"#5a5a35"})}
 ${L("M0 -140 Q-2 -110 -12 -92 Q-6 -82 6 -84 Q14 -84 16 -92",3.5)}<path d="M4 -136 Q12 -110 16 -92 L6 -88Z" fill="${JSH}"/>
 ${L("M-30 -58 Q0 -52 34 -68",4)}${L("M30 -72 q6 4 6 10",2.5,.8)}${L("M-12 -46 Q2 -42 14 -48",2.5,.6)}
</g></g>`;
const jimSVG=`<rect width="1600" height="900" fill="#c7c4b4"/>
${blinds(0,0,520,700)}<rect x="520" y="0" width="120" height="900" fill="#3a3a36" stroke="${INK}" stroke-width="4"/>${blinds(680,110,420,470)}
<rect x="1120" y="0" width="480" height="900" fill="#d6d2c3" stroke="${INK}" stroke-width="4"/>
<rect x="0" y="640" width="1600" height="260" fill="#6b5138" stroke="${INK}" stroke-width="5"/>
<rect x="360" y="560" width="230" height="84" fill="#e9dc9a" stroke="${INK}" stroke-width="4"/><path d="M372 560 v-14 h206 v14" fill="#d8c87a" stroke="${INK}" stroke-width="3"/>
<g transform="translate(1000 470) scale(1.3)"><g id="j_body">
 ${limb("j_armL",-128,48,"#f4f2ec",JSK,{cuff:"#f4f2ec",hand:(y,s)=>handOpen(y,s)})}
 ${E("M-160 36 Q-150 2 -62 -8 L62 -8 Q150 2 160 36 L182 440 L-182 440Z","#f4f2ec",5)}<path d="M110 10 Q160 40 168 120 L180 440 L120 440Z" fill="#dcd8cc"/>
 ${E("M-46 -10 L-6 32 L-24 58 L-58 8Z M46 -10 L6 32 L24 58 L58 8Z","#f4f2ec",3)}
 ${E("M-11 26 L11 26 L8 50 L-8 50Z","#3b2a26",3)}${E("M-8 50 L8 50 L18 220 L0 246 L-18 220Z","#3b2a26",3)}
 ${E("M-30 -6 L30 -6 L28 -58 L-28 -58Z",JSK)}<path d="M-28 -38 Q0 -18 28 -38 L28 -8 L-28 -8Z" fill="${JSH}"/>
 ${jimHead}
 ${limb("j_armR",128,48,"#f4f2ec",JSK,{cuff:"#f4f2ec",hand:(y,s)=>handset(y-10,-8)+handGrip(y,s)})}
</g></g>
<g transform="translate(330 760)">${E("M-180 70 L-150 -30 L190 -30 L210 70Z","#2c2d30",5)}${E("M-40 -20 L110 -20 L110 40 L-40 40Z","#9aa59a",3)}${E("M-200 -40 Q-190 -90 -140 -92 L80 -92 Q116 -90 124 -46 L80 -40 Q70 -60 40 -60 L-100 -60 Q-130 -60 -140 -40Z","#1b1b1d",4)}</g>
<g transform="translate(700 690)">${E("M-46 -50 L46 -50 L40 60 L-40 60Z","#f3efe2",4)}<circle cy="6" r="26" fill="#2f6b3a" stroke="${INK}" stroke-width="3"/></g>
<rect x="0" y="830" width="1600" height="70" fill="#5a4330" stroke="${INK}" stroke-width="4"/>`;
const jimTracks=D=>({
 j_body:{p:[0,300],r:[[0,1],[.9,1],[1.2,-1],[D,-1]],ty:[[0,6],[.8,6],[1.1,0],[D,0]]},
 j_head:{p:[0,-50],r:[[0,10],[.85,9],[1.1,-3],[1.4,-5],[D,-5]],ty:[[0,10],[.85,10],[1.1,0],[D,0]]},
 j_brows:{ty:[[0,4],[.9,4],[1.05,-6],[D,-4]]},
 ...lidT("j",-158,1.15,[1.0]),
 ...look("j",[[0,-2],[.85,-2],[1.15,3],[D,3]],[[0,3],[.85,3],[1.15,-1],[D,-1]]),
 ik_j:{ik:"j_armR",S:[128,48],u:150,f:135,bend:1,x:[[0,128],[.85,128],[1.15,116],[D,116]],y:[[0,-104],[.85,-104],[1.15,-122],[D,-122]]},j_armR_h:{p:[0,289],r:[[0,50],[D,50]]},
 j_armL:{p:[-128,48],r:[[0,-14],[D,-14]]},j_armL_e:{p:[0,150],r:[[0,-70],[.6,-66],[D,-70]]},j_armL_h:{p:[0,289],r:[[0,0],[.6,8],[1.2,0],[D,0]]}
});

/* ---------- PAM : visage rond et doux, cheveux auburn ondulés, raie sur le côté ---------- */
const PSK="#f4cfb2",PSH="#dfab8c",PHAIR="#8e4a24",PHAIRD="#6a3315";
const pamHead=`<g id="p_head"><g transform="translate(0 -50)">
 ${E("M-104 -200 Q-150 -90 -124 10 Q-146 70 -112 108 Q-90 126 -64 100 L66 100 Q94 128 116 108 Q150 70 128 10 Q152 -90 108 -200Z",PHAIRD,4)}${L("M-140 -40 q-14 30 0 60 q14 30 0 60 M144 -40 q14 30 0 60 q-14 30 0 60",3,.6,"#b0682f")}
 ${E("M-74 -60 Q-82 -140 -62 -192 Q-30 -228 6 -228 Q52 -226 72 -190 Q88 -140 80 -60 Q72 -14 36 4 Q6 14 -22 4 Q-62 -10 -74 -60Z",PSK,5)}
 <path d="M48 -206 Q84 -150 78 -62 Q70 -14 36 4 Q62 -40 62 -100Z" fill="${PSH}"/>
 <ellipse cx="-44" cy="-86" rx="18" ry="10" fill="#e88a7a" opacity=".35"/><ellipse cx="44" cy="-86" rx="16" ry="9" fill="#e88a7a" opacity=".3"/>
 ${E("M-96 -60 Q-112 -160 -70 -226 Q-20 -268 40 -258 Q104 -240 108 -160 Q110 -100 98 -50 Q90 -110 82 -150 Q70 -196 20 -212 Q-20 -190 -60 -178 Q-80 -150 -84 -100Z",PHAIR,4)}
 ${L("M20 -212 Q-30 -200 -70 -160 M40 -250 Q10 -226 -14 -214 M-50 -238 Q-80 -200 -88 -140 M80 -220 Q98 -170 96 -110",3,.7,PHAIRD)}
 ${L("M-56 -160 Q-36 -174 -14 -166",6,1,"#5a2d14")}${L("M14 -166 Q36 -176 56 -164",6,1,"#5a2d14")}
 ${eyes("p",-32,32,-136,PSK,{ir:"#6b6a3e",ry:9,rx:14,lash:true})}
 ${L("M2 -132 Q0 -110 -8 -98 Q-2 -90 8 -92 Q14 -92 14 -98",3)}
 <g id="p_mo">${E("M-24 -60 Q0 -52 24 -60 Q14 -44 0 -42 Q-14 -44 -24 -60Z","#7a2a28",3)}${E("M-20 -59 Q0 -54 20 -59 L18 -54 Q0 -50 -18 -54Z","#fbf6ee",0)}</g>
 <g id="p_mc" opacity="0">${L("M-24 -60 Q0 -50 24 -60",4)}</g>${L("M-26 -62 Q-10 -70 0 -66 Q10 -70 26 -62",4,1,"#b8645a")}
 <circle cx="-78" cy="-80" r="5" fill="none" stroke="#d9b45a" stroke-width="3"/>
</g></g>`;
const pamSVG=`<rect width="1600" height="900" fill="#e4e4df"/>
<rect x="0" y="0" width="1600" height="190" fill="#f0f0ec"/><rect x="300" y="0" width="14" height="430" fill="#9aa0a4"/><rect x="560" y="0" width="14" height="430" fill="#9aa0a4"/>
<rect x="880" y="110" width="150" height="190" fill="#a9df8a" stroke="${INK}" stroke-width="4"/>${Array.from({length:6},(_,i)=>`<rect x="898" y="${136+i*22}" width="${80+(i*31)%40}" height="6" fill="#3a6a2a"/>`).join("")}
<rect x="1080" y="250" width="420" height="200" fill="#c9b893" stroke="${INK}" stroke-width="4"/>${Array.from({length:7},(_,i)=>`<rect x="${1100+i*56}" y="${270+(i%2)*10}" width="46" height="${100-(i%2)*10}" fill="${["#e9e2cf","#d6c49a","#8a6a48"][i%3]}" stroke="${INK}" stroke-width="2"/>`).join("")}
<g transform="translate(1150 500) scale(1.2)"><g id="p_body">
 ${limb("p_armL",-118,46,"#f2bfd0",PSK,{w:24,u:140,f:125,cuff:"#f2bfd0"})}
 ${E("M-150 36 Q-140 4 -56 -8 L56 -8 Q140 4 150 36 L170 440 L-170 440Z","#f2bfd0",5)}<path d="M100 10 Q150 40 156 120 L168 440 L110 440Z" fill="#dba3b8"/>
 ${E("M-40 -10 L-4 30 L-20 54 L-52 8Z M40 -10 L4 30 L20 54 L52 8Z","#f6cede",3)}${L("M0 30 V420",3,.5)}
 ${E("M-28 -6 L28 -6 L26 -56 L-26 -56Z",PSK)}<path d="M-26 -36 Q0 -18 26 -36 L26 -8 L-26 -8Z" fill="${PSH}"/>
 ${pamHead}
 ${limb("p_armR",118,46,"#f2bfd0",PSK,{w:24,u:140,f:125,cuff:"#f2bfd0",hand:(y,s)=>pen(y)+handGrip(y,s)})}
</g></g>
<path d="M0 980 Q300 560 1600 590 L1600 900 L0 900Z" fill="#8f9488" stroke="${INK}" stroke-width="5"/><path d="M0 980 Q300 560 1600 590 L1600 620 Q320 610 30 980Z" fill="#a8ad9f"/>
<g transform="translate(760 560)">${E("M-120 -150 L120 -150 L120 20 L-120 20Z","#2a2a2c",4)}<rect x="-104" y="-136" width="208" height="140" fill="#596066"/>${E("M-30 20 h60 v24 h-60Z","#2a2a2c",3)}</g>
<g transform="translate(560 640)">${E("M-60 -46 L60 -46 L70 46 L-70 46Z","rgba(225,238,242,.6)",3)}${Array.from({length:14},(_,i)=>`<circle cx="${-50+(i*23)%100}" cy="${-10+(i*17)%44}" r="11" fill="${["#c0262d","#f2c522","#e07a2a","#3fae5b"][i%4]}" stroke="${INK}" stroke-width="1.5"/>`).join("")}</g>
<g transform="translate(990 700)">${E("M-46 -110 L46 -110 L40 30 L-40 30Z","#b4bac0",4)}${E("M-26 -200 h12 v100 h-12Z","#fff",2.5)}${E("M8 -190 h12 v90 h-12Z","#fff",2.5)}</g>
<g transform="translate(700 830) rotate(8)">${E("M-190 -44 L190 -44 L206 60 L-206 60Z","#c9ced2",4)}<text x="0" y="30" font-size="46" text-anchor="middle" font-family="Arial,sans-serif" fill="#3a3a3a" letter-spacing="3">RECEPTIONIST</text></g>`;
const pamTracks=D=>({
 p_body:{p:[0,300],r:[[0,-2],[.7,-2],[1.1,2],[D,2]]},
 p_head:{p:[0,-50],r:[[0,-8],[.55,-8],[.95,6],[D,8]],tx:[[0,-6],[.55,-6],[.95,6],[D,6]],ty:[[0,0],[.95,6],[D,6]]},
 ...lidT("p",-160,.9,[.6]),...look("p",[[0,-6],[.5,-6],[.9,5],[D,5]],[[0,2],[.9,5],[D,5]]),
 p_mo:{o:[[0,1],[.4,1],[.5,0],[D,0]]},p_mc:{o:[[0,0],[.4,0],[.5,1],[D,1]]},
 ik_p:{ik:"p_armR",S:[118,46],u:140,f:125,bend:-1,x:[[0,10],[.45,14],[.95,40],[D,44]],y:[[0,-80],[.45,-76],[.95,150],[D,156]]},p_armR_h:{p:[0,269],r:[[0,-20],[.45,-20],[.95,10],[D,10]]},
 p_armL:{p:[-118,46],r:[[0,-6],[D,-6]]},p_armL_e:{p:[0,140],r:[[0,-62],[1,-66],[1.2,-60],[D,-64]]}
});

/* ---------- RYAN : visage étroit, cheveux bruns bouclés, sourcils lourds, barbe naissante ---------- */
const RSK="#eac2a0",RSH="#cf9c78",RHAIR="#211812";
const ryanHead=`<g id="r_head"><g transform="translate(0 -50)">
 ${E("M-78 -126 Q-96 -126 -94 -100 Q-92 -76 -74 -72Z",RSK)}${E("M78 -126 Q96 -126 94 -100 Q92 -76 74 -72Z",RSH)}
 ${E("M-70 -50 Q-78 -130 -64 -190 Q-36 -232 4 -232 Q52 -230 70 -190 Q82 -130 74 -50 Q66 -8 30 8 Q2 16 -24 8 Q-58 -6 -70 -50Z",RSK,5)}
 <path d="M44 -210 Q78 -160 72 -60 Q64 -8 30 8 Q58 -40 58 -100Z" fill="${RSH}"/>
 ${Array.from({length:90},(_,i)=>`<circle cx="${-62+(i*37)%124}" cy="${-70+((i*53)%78)}" r="1.4" fill="${INK}" opacity=".45"/>`).join("")}
 ${E("M-80 -120 Q-96 -200 -40 -244 Q20 -270 70 -236 Q100 -200 82 -120 Q78 -160 64 -186 Q30 -176 0 -190 Q-30 -176 -60 -180 Q-74 -156 -80 -120Z",RHAIR,4)}
 ${Array.from({length:12},(_,i)=>`<circle cx="${-74+i*14}" cy="${-232-Math.sin(i/11*Math.PI)*22+(i%3)*4}" r="${14+(i%4)*3}" fill="${RHAIR}" stroke="${INK}" stroke-width="3"/>`).join("")}
 ${L("M-60 -186 q10 12 0 24 M-20 -186 q10 12 0 24 M24 -188 q10 12 0 24",4,.9,"#0e0a08")}
 ${L("M-60 -160 Q-36 -168 -12 -158",11,1,"#140e0a")}${L("M12 -158 Q36 -168 60 -160",11,1,"#140e0a")}
 ${eyes("r",-32,30,-136,RSK,{ir:"#6d8ea4",ry:8,rx:13})}
 ${L("M0 -138 Q-2 -108 -12 -92 Q-6 -82 6 -84 Q14 -84 14 -92",3.5)}
 <g id="r_mo">${E("M-20 -58 Q0 -62 20 -58 Q0 -50 -20 -58Z","#b06a5c",3)}${L("M-14 -50 Q0 -44 14 -50",3,.7)}</g>
</g></g>`;
const ryanSVG=`<rect width="1600" height="900" fill="#cfc7b0"/>
${blinds(380,0,420,520)}<rect x="800" y="0" width="30" height="900" fill="#3a3a38"/>${blinds(830,0,560,520)}<rect x="1380" y="0" width="220" height="900" fill="#d8d0b8" stroke="${INK}" stroke-width="4"/>
<g opacity=".8"><circle cx="1060" cy="160" r="40" fill="#4a3426" stroke="${INK}" stroke-width="3"/>${E("M1010 200 h100 v260 h-100Z","#f4f4f2",3)}<circle cx="1230" cy="340" r="46" fill="#7a6a5a" stroke="${INK}" stroke-width="3"/></g>
<rect x="300" y="520" width="1300" height="380" fill="#6b5138" stroke="${INK}" stroke-width="5"/>${Array.from({length:9},(_,i)=>`<rect x="${640+i*34}" y="${370+(i%3)*4}" width="30" height="${150-(i%3)*4}" fill="${["#2d4c86","#6e2230","#2f5a4a","#d9d4c4"][i%4]}" stroke="${INK}" stroke-width="3"/>`).join("")}
${L("M1000 480 Q1060 380 1180 400",14)}<ellipse cx="1000" cy="490" rx="56" ry="26" fill="#1d1d1d" stroke="${INK}" stroke-width="3"/>
<g transform="translate(1180 620)">${E("M-100 -60 h200 v130 h-200Z","#fbfbf8",3)}${E("M-140 -30 h110 v90 h-110Z","#3a5aa8",3)}<path d="M-120 -24 q40 -40 80 0" fill="#e35a9a" stroke="${INK}" stroke-width="2"/></g>
<g transform="translate(640 470) scale(1.3)"><g id="r_body">
 ${limb("r_armR",128,48,"#1a2433","#eac2a0",{cuff:"#8fb1e0"})}
 ${E("M-160 36 Q-150 2 -62 -8 L62 -8 Q150 2 160 36 L182 440 L-182 440Z","#1a2433",5)}
 ${E("M-44 -8 L0 170 L44 -8Z","#8fb1e0",3)}${E("M-10 26 L10 26 L8 48 L-8 48Z","#2f4f8f",3)}${E("M-8 48 L8 48 L20 210 L0 238 L-20 210Z","#2f4f8f",3)}
 ${E("M-46 -10 L-6 30 L-22 54 L-56 8Z M46 -10 L6 30 L22 54 L56 8Z","#8fb1e0",3)}
 ${E("M-48 -8 L-6 200 L-36 140 L-82 104 L-64 82 L-86 54 L-70 0Z","#121a28",4)}${E("M48 -8 L6 200 L36 140 L82 104 L64 82 L86 54 L70 0Z","#121a28",4)}
 ${E("M-28 -6 L28 -6 L26 -58 L-26 -58Z",RSK)}<path d="M-26 -38 Q0 -18 26 -38 L26 -8 L-26 -8Z" fill="${RSH}"/>
 ${ryanHead}
 ${limb("r_armL",-128,48,"#1a2433","#eac2a0",{cuff:"#8fb1e0",hand:(y,s)=>handset(y-10,8)+handGrip(y,s)})}
</g></g>
${L("M380 560 Q520 760 800 680 Q960 640 1040 700",4,1,"#17171a")}
<g opacity=".9">${Array.from({length:8},(_,i)=>E(`M${-30+(i*7)%20} ${90+i*100} h${300+(i*23)%60} v${70+(i*11)%20} h${-(300+(i*23)%60)}Z`,["#c9b88f","#e9e2cf","#d6c49a"][i%3],3)).join("")}</g>`;
const ryanTracks=D=>({
 r_body:{p:[0,300],r:[[0,-2],[D,1]]},
 r_head:{p:[0,-50],r:[[0,-10],[.5,-4],[.9,2],[D,4]],tx:[[0,0],[D,4]]},
 ...lidT("r",-158,1.05,[.75]),...look("r",[[0,-5],[.45,-5],[.6,6],[D,6]],[[0,0],[D,-1]]),
 ik_r:{ik:"r_armL",S:[-128,48],u:150,f:135,bend:-1,x:[[0,-122],[.6,-122],[1.0,-50],[D,-46]],y:[[0,-96],[.6,-96],[1.0,-60],[D,-58]]},r_armL_h:{p:[0,289],r:[[0,-50],[.6,-50],[1,-36],[D,-36]]},
 r_armR:{p:[128,48],r:[[0,-10],[D,-10]]},r_armR_e:{p:[0,150],r:[[0,-50],[1,-56],[D,-52]]}
});

/* ---------- ANDY : visage large, menton carré, raie sur le côté, joues roses ---------- */
const ASK="#f1c8ac",ASH="#d9a588",AHAIR="#4a3424";
const andyHead=`<g id="a_head"><g transform="translate(0 -50)">
 ${E("M-90 -124 Q-108 -124 -106 -98 Q-104 -74 -86 -70Z",ASK)}${E("M90 -124 Q108 -124 106 -98 Q104 -74 86 -70Z",ASH)}
 ${E("M-88 -50 Q-96 -130 -80 -184 Q-48 -224 4 -224 Q58 -222 82 -184 Q98 -130 90 -50 Q84 4 44 16 Q4 24 -36 16 Q-78 4 -88 -50Z",ASK,5)}
 <path d="M56 -204 Q94 -150 90 -54 Q84 4 44 16 Q74 -30 74 -100Z" fill="${ASH}"/>
 <ellipse cx="-52" cy="-84" rx="22" ry="13" fill="#e8806e" opacity=".4"/><ellipse cx="52" cy="-84" rx="20" ry="12" fill="#e8806e" opacity=".35"/>
 ${E("M-92 -120 Q-104 -210 -30 -240 Q40 -256 86 -214 Q104 -180 92 -120 Q86 -160 72 -182 Q20 -176 -20 -196 Q-60 -178 -74 -170 Q-86 -150 -92 -120Z",AHAIR,4)}
 ${L("M-20 -196 Q20 -220 60 -224 M-60 -178 Q-30 -204 0 -214",3,.7,"#2c1e14")}
 <g id="a_brows">${L("M-62 -160 Q-40 -176 -16 -166",7,1,"#2c1e14")}${L("M16 -166 Q40 -176 62 -160",7,1,"#2c1e14")}</g>
 ${eyes("a",-34,34,-136,ASK,{ir:"#4b3b2c",ry:7,rx:12})}
 ${L("M0 -136 Q-6 -108 -18 -94 Q-10 -82 4 -84 Q18 -82 22 -94",3.5)}
 ${L("M-30 -54 Q0 -48 30 -54",4)}${L("M-18 -42 Q0 -36 18 -42",2.5,.6)}${L("M-6 8 Q0 14 6 8",2.5,.7)}
</g></g>`;
const andySVG=`<rect width="1600" height="900" fill="#d9d2bd"/>
${blinds(0,0,300,600)}<rect x="420" y="40" width="700" height="460" fill="#6b5138" stroke="${INK}" stroke-width="5"/><rect x="420" y="256" width="700" height="14" fill="#5a4330"/>
${Array.from({length:19},(_,i)=>`<rect x="${450+i*34}" y="${80+(i%3)*4}" width="30" height="${166-(i%3)*4}" fill="${["#2d4c86","#6e2230","#2f5a4a","#1f2f55","#d9d4c4"][i%5]}" stroke="${INK}" stroke-width="2.5"/>`).join("")}
${Array.from({length:10},(_,i)=>`<rect x="${450+i*34}" y="${286+(i%3)*4}" width="30" height="${160-(i%3)*4}" fill="${["#d9d4c4","#2d4c86","#6e2230"][i%3]}" stroke="${INK}" stroke-width="2.5"/>`).join("")}
<rect x="1180" y="0" width="420" height="900" fill="#e3ddcc" stroke="${INK}" stroke-width="4"/>${E("M1300 80 Q1260 300 1320 520 L1460 520 Q1500 300 1440 80Z","#5a4a3a",4)}
<g transform="translate(820 430) scale(1.3)"><g id="a_body">
 
 ${E("M-168 36 Q-158 2 -64 -8 L64 -8 Q158 2 168 36 L188 440 L-188 440Z","#d7c296",5)}<path d="M110 10 Q164 40 172 120 L186 440 L120 440Z" fill="#c2ad80"/>
 ${E("M-46 -8 L0 170 L46 -8Z","#dcd3f0",3)}${E("M-11 26 L11 26 L8 48 L-8 48Z","#4f7a3f",3)}${E("M-8 48 L8 48 L20 210 L0 238 L-20 210Z","#4f7a3f",3)}
 ${Array.from({length:7},(_,i)=>`<path d="M-14 ${60+i*24} L14 ${76+i*24}" stroke="#9cc06a" stroke-width="6"/>`).join("")}
 ${E("M-48 -10 L-6 30 L-22 54 L-58 8Z M48 -10 L6 30 L22 54 L58 8Z","#dcd3f0",3)}
 ${E("M-50 -8 L-6 200 L-36 140 L-84 104 L-66 82 L-88 54 L-72 0Z","#c9b384",4)}${E("M50 -8 L6 200 L36 140 L84 104 L66 82 L88 54 L72 0Z","#c9b384",4)}
 ${E("M-32 -6 L32 -6 L30 -58 L-30 -58Z",ASK)}<path d="M-30 -38 Q0 -18 30 -38 L30 -8 L-30 -8Z" fill="${ASH}"/>
 ${andyHead}
 ${limb("a_armR",132,48,"#d7c296",ASK,{cuff:"#dcd3f0",w:30})}
</g></g>
<rect x="0" y="690" width="1600" height="210" fill="#d6c39a" stroke="${INK}" stroke-width="5"/>
<g transform="translate(1230 640)">${E("M-190 -230 h380 v270 h-380Z","#1b1c1e",5)}<rect x="-172" y="-212" width="344" height="234" fill="#26282b"/>${E("M-36 40 h72 v34 h-72Z","#1b1c1e",3)}</g>
<g transform="translate(560 740)">${E("M-120 -30 h240 v60 h-240Z","#e6e4ea",3)}${Array.from({length:4},(_,i)=>E(`M${-80+i*44} -62 h34 v32 h-34Z`,["#4a8f7a","#d9b04a","#4a5ad9","#3a3a3a"][i],2.5)).join("")}</g>
<g transform="translate(820 430) scale(1.3)">${limb("a_armL",-132,48,"#d7c296",ASK,{cuff:"#dcd3f0",w:30})}</g>`;
const andyTracks=D=>({
 
 a_head:{p:[0,-50],r:[[0,-8],[.5,-8],[.9,5],[D,6]],tx:[[0,-6],[.9,6],[D,6]]},
 a_brows:{ty:[[0,0],[.9,0],[1.1,-8],[D,-8]]},
 ...lidT("a",-156,.9,[.7]),...look("a",[[0,-6],[.6,-6],[.9,5],[D,5]],[[0,1],[.9,1],[1.1,-4],[D,-4]]),
 ik_a:{ik:"a_armL",S:[-132,48],u:150,f:135,bend:1,x:[[0,-120],[.3,-190],[.7,-210],[1.0,-130],[D,-120]],y:[[0,210],[.3,200],[.7,196],[1.0,212],[D,210]]},a_armL_h:{p:[0,289],r:[[0,0],[.5,-20],[1,0],[D,0]]},
 a_armR:{p:[132,48],r:[[0,6],[D,6]]},a_armR_e:{p:[0,150],r:[[0,40],[D,44]]}
});

const wrap=(t,s)=>s.replace(/<g id="(m|d)_body">/,m=>`<g transform="${t}">`+m)+"";
const SCN={
 4:{svg:michaelSVG.replace('<g id="m_body">','<g transform="translate(930 500) scale(1.35)"><g id="m_body">').replace(/(<\/g>\s*)$/,"$1")+"</g>",tr:michaelTracks},
 5:{svg:dwightSVG,tr:dwightTracks},6:{svg:jimSVG,tr:jimTracks},7:{svg:pamSVG,tr:pamTracks},8:{svg:ryanSVG,tr:ryanTracks},9:{svg:andySVG,tr:andyTracks}};
return {rig,SCN};
})();
