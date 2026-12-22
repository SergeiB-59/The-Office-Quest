/* Le générique : une suite de plans dessinés, façon documentaire.
   Chaque plan : [nom affiché en bas à gauche, durée relative, dessin SVG en 1600 x 900].
   Avec une musique chargée, les durées sont étirées pour finir avec elle. */
const GENERIQUE=(()=>{
const wall=(c1,c2)=>`<rect width="1600" height="900" fill="${c1}"/><g fill="${c2}">${Array.from({length:18},(_,i)=>`<rect x="0" y="${i*50}" width="1600" height="22"/>`).join("")}</g>`;
const cube=(col)=>`<rect x="0" y="560" width="1600" height="340" fill="${col}"/><rect x="0" y="540" width="1600" height="24" fill="#8a8f94"/>`;
/* buste vu de face : x centre, cheveux, chemise, cravate, lunettes, regard caméra */
const bust=o=>{const x=o.x||800,s=o.s||1;return `<g transform="translate(${x} ${o.y||900}) scale(${s})">
 <path d="M-270 0 Q-260 -250 -90 -290 L90 -290 Q260 -250 270 0Z" fill="${o.jacket||o.shirt}"/>
 ${o.jacket?`<path d="M-90 -290 L0 -60 L90 -290Z" fill="${o.shirt}"/>`:""}
 ${o.tie?`<path d="M-18 -282 L18 -282 L26 -100 L0 -60 L-26 -100Z" fill="${o.tie}"/>`:""}
 ${o.cardigan?`<path d="M-270 0 Q-260 -250 -90 -290 L-40 0Z M270 0 Q260 -250 90 -290 L40 0Z" fill="${o.cardigan}"/>`:""}
 <rect x="-45" y="-340" width="90" height="70" fill="${o.skin||"#e8c3a0"}"/>
 ${o.long?`<path d="M-140 -480 Q-150 -300 -120 -230 L120 -230 Q150 -300 140 -480Z" fill="${o.hair}"/>`:""}
 <ellipse cx="0" cy="-470" rx="118" ry="140" fill="${o.skin||"#e8c3a0"}"/>
 <path d="${o.cut||"M-122 -470 Q-130 -620 0 -620 Q130 -620 122 -470 Q100 -560 0 -560 Q-100 -560 -122 -470Z"}" fill="${o.hair}"/>
 ${o.glasses?`<g fill="none" stroke="#2b2b2b" stroke-width="8"><rect x="-92" y="-500" width="70" height="44" rx="6"/><rect x="22" y="-500" width="70" height="44" rx="6"/><path d="M-22 -482 L22 -482"/></g>`:""}
 <circle cx="${-48+(o.look||0)}" cy="-478" r="9" fill="#2b2b2b"/><circle cx="${48+(o.look||0)}" cy="-478" r="9" fill="#2b2b2b"/>
 <path d="M-70 -520 l40 -6 M30 -526 l40 6" stroke="${o.brow||o.hair}" stroke-width="9" stroke-linecap="round"/>
 <path d="M0 -470 l-10 44 l18 0" fill="none" stroke="#b88a68" stroke-width="6" stroke-linecap="round"/>
 <path d="${o.mouth||"M-40 -392 Q0 -372 40 -392"}" fill="none" stroke="#8a4a3a" stroke-width="8" stroke-linecap="round"/>
 ${o.stache?`<path d="M-44 -404 Q0 -424 44 -404 Q0 -396 -44 -404Z" fill="${o.hair}"/>`:""}
</g>`};
const desk=(y=760)=>`<rect x="0" y="${y}" width="1600" height="${900-y}" fill="#6b4f35"/><rect x="0" y="${y}" width="1600" height="14" fill="#7d5e40"/>`;
const phone=`<g transform="translate(1180 700)"><rect x="-90" y="-20" width="180" height="80" rx="16" fill="#2b2b2b"/><rect x="-110" y="-60" width="220" height="44" rx="22" fill="#1d1d1d"/></g>`;
const mug=`<g transform="translate(1250 600)"><path d="M120 60 q70 0 70 70 t-70 70" fill="none" stroke="#eee" stroke-width="24"/><rect x="0" y="40" width="130" height="190" rx="14" fill="#fafafa"/><text x="65" y="110" font-size="26" text-anchor="middle" font-family="Courier Prime" font-weight="700">WORLD'S</text><text x="65" y="148" font-size="26" text-anchor="middle" font-family="Courier Prime" font-weight="700">BEST</text><text x="65" y="186" font-size="26" text-anchor="middle" font-family="Courier Prime" font-weight="700">BOSS</text></g>`;
const blinds=`<g>${Array.from({length:14},(_,i)=>`<rect x="1000" y="${60+i*28}" width="520" height="16" fill="#dfe6ea"/>`).join("")}<rect x="990" y="50" width="540" height="420" fill="none" stroke="#8a8f94" stroke-width="12"/></g>`;
const S=[
/* 1. sur la route de Scranton : le panneau défile */
["",2.6,`<rect width="1600" height="900" fill="#a9bfd0"/><path d="M0 520 Q300 420 650 500 T1600 470 V900H0Z" fill="#6f7d58"/><path d="M0 600 Q500 540 1600 600 V900H0Z" fill="#59683f"/><rect y="700" width="1600" height="200" fill="#4b4f54"/><g class="g-drive"><rect x="1210" y="430" width="16" height="280" fill="#555"/><rect x="1530" y="430" width="16" height="280" fill="#555"/><rect x="1150" y="270" width="460" height="190" rx="8" fill="#2d5f3b" stroke="#fff" stroke-width="8"/><text x="1380" y="345" font-size="48" fill="#fff" text-anchor="middle" font-family="Work Sans" font-weight="800">Welcome to</text><text x="1380" y="420" font-size="66" fill="#fff" text-anchor="middle" font-family="Work Sans" font-weight="800">Scranton</text></g><g fill="#f2c522" class="g-lane">${Array.from({length:10},(_,i)=>`<rect x="${i*220}" y="796" width="110" height="10"/>`).join("")}</g>`],
/* 2. le parc d'activités et l'enseigne */
["",2.2,`<rect width="1600" height="900" fill="#b8c8d6"/><rect y="690" width="1600" height="210" fill="#7d7d74"/><rect x="200" y="230" width="1200" height="470" fill="#c4b49a"/><g fill="#5d6c78">${Array.from({length:14},(_,i)=>`<rect x="${250+(i%7)*160}" y="${280+Math.floor(i/7)*170}" width="110" height="110"/>`).join("")}</g><rect x="520" y="600" width="560" height="74" fill="#fff"/><text x="800" y="652" font-size="46" text-anchor="middle" font-family="Work Sans" font-weight="800" fill="#1f3b70">Dunder Mifflin</text>`],
/* 3. la photocopieuse crache ses feuilles */
["",2.4,`${wall("#d8d3c4","#cfc9b8")}<rect x="380" y="300" width="840" height="520" fill="#e9e7e1"/><rect x="380" y="300" width="840" height="60" fill="#c8c5bc"/><rect x="460" y="430" width="680" height="24" fill="#333"/><rect x="980" y="250" width="160" height="50" fill="#bfbcb3"/><circle cx="1110" cy="275" r="12" fill="#3aa04a" class="g-blink"/><g class="g-sheets">${[0,1,2,3].map(i=>`<rect x="560" y="455" width="480" height="300" fill="#fff" stroke="#ccc" stroke-width="2" style="animation-delay:${i*.45}s"/>`).join("")}</g><rect x="380" y="800" width="840" height="100" fill="#8a8780"/>`],
/* 4 à 8. les portraits, avec les noms des acteurs comme dans la série */
["Steve Carell",2.2,`${wall("#c9c1ae","#bfb6a2")}${blinds}${bust({x:640,jacket:"#4a4f57",shirt:"#dfe8f2",tie:"#8a2a2a",hair:"#2b241f",cut:"M-122 -470 Q-128 -610 10 -618 Q130 -612 122 -480 Q90 -560 -20 -566 Q-90 -560 -122 -470Z",mouth:"M-50 -396 Q0 -356 50 -396",look:20})}${desk()}${phone}`],
["Rainn Wilson",2.2,`${wall("#d4cfbf","#c9c3b1")}${cube("#6f7f8f")}${bust({x:800,shirt:"#d9c25a",tie:"#5a4a20",hair:"#5a3d24",glasses:true,cut:"M-122 -470 Q-126 -620 0 -620 Q126 -620 122 -470 Q110 -540 12 -566 L0 -540 L-12 -566 Q-110 -540 -122 -470Z",mouth:"M-36 -390 L36 -390"})}${desk(800)}`],
["John Krasinski",2.2,`${wall("#d4cfbf","#c9c3b1")}${cube("#6f7f8f")}${bust({x:760,shirt:"#cfe0f0",tie:"#2b4c9b",hair:"#4a3626",cut:"M-124 -460 Q-140 -630 10 -630 Q150 -622 124 -470 Q60 -590 -40 -540 Q-100 -520 -124 -460Z",mouth:"M-34 -392 Q10 -380 44 -400",look:0,brow:"#4a3626"})}${desk(800)}`],
["Jenna Fischer",2.2,`${wall("#c8bba0","#bdb093")}<rect x="0" y="560" width="1600" height="340" fill="#7a5a3c"/>${bust({x:820,shirt:"#f3e6e6",cardigan:"#d98fa6",hair:"#9a5a32",long:true,cut:"M-126 -460 Q-140 -630 0 -628 Q140 -630 126 -460 Q120 -540 60 -560 Q0 -520 -70 -540 Q-110 -530 -126 -460Z",mouth:"M-34 -394 Q0 -378 34 -394"})}<rect x="0" y="700" width="1600" height="200" fill="#8a6a4a"/>${phone}`],
["B.J. Novak",2.2,`${wall("#d4cfbf","#c9c3b1")}${cube("#6f7f8f")}${bust({x:840,jacket:"#2f3540",shirt:"#f4f4f4",hair:"#1b1410",cut:"M-122 -470 Q-128 -626 0 -624 Q128 -626 122 -470 Q100 -580 0 -584 Q-100 -580 -122 -470Z",mouth:"M-30 -394 L34 -398"})}${desk(800)}`],
/* 9. une rame de papier atterrit sur le bureau */
["",2.0,`${wall("#d8d3c4","#cfc9b8")}${desk(640)}<g class="g-ream"><rect x="600" y="440" width="400" height="200" fill="#2b4c9b"/><rect x="600" y="500" width="400" height="70" fill="#fff"/><text x="800" y="548" font-size="40" text-anchor="middle" font-family="Work Sans" font-weight="800" fill="#2b4c9b">Dunder Mifflin</text><rect x="600" y="420" width="400" height="20" fill="#f4f1e8"/></g>`],
/* 10. la compta */
["Et toute l'équipe de Scranton",2.2,`${wall("#c9c1ae","#bfb6a2")}${cube("#6f7f8f")}${bust({x:330,s:.7,shirt:"#b9c9e8",tie:"#555",hair:"#3a2e25",cut:"M-118 -500 Q-110 -560 0 -566 Q110 -560 118 -500 Q60 -540 0 -540 Q-60 -540 -118 -500Z",mouth:"M-40 -392 Q0 -370 40 -392"})}${bust({x:800,s:.7,shirt:"#f6f0e4",cardigan:"#b7a58a",hair:"#e3c77a",cut:"M-124 -470 Q-134 -650 0 -640 Q134 -650 124 -470 Q110 -580 0 -580 Q-110 -580 -124 -470Z M-40 -660 a40 34 0 1 0 80 0 a40 34 0 1 0 -80 0Z",mouth:"M-30 -390 L30 -390"})}${bust({x:1270,s:.7,shirt:"#e9e6df",tie:"#3a5a3a",hair:"#1b1410",skin:"#cf9e7a",stache:true,mouth:"M-30 -388 Q0 -380 30 -388"})}${desk(800)}`],
/* 11. le mug du patron */
["",2.0,`${wall("#c6b9a0","#bcae93")}${desk(760)}<rect x="300" y="610" width="520" height="150" fill="#2b2b2b"/><rect x="320" y="630" width="480" height="110" fill="#d8b45a"/><text x="560" y="705" font-size="50" text-anchor="middle" font-family="Work Sans" font-weight="800" fill="#2b2b2b">Michael Scott</text>${mug}`],
/* 12. le titre */
["",4,`<rect width="1600" height="900" fill="#0b0b0b"/><rect x="420" y="330" width="760" height="190" fill="#f3f0e6"/><text x="800" y="460" font-size="130" text-anchor="middle" font-family="Courier Prime" font-weight="700" fill="#0b0b0b">the office</text><text x="800" y="620" font-size="46" text-anchor="middle" font-family="Permanent Marker" fill="#e23b3b">Le grand quiz de Noël</text>`]
];
return S})();
