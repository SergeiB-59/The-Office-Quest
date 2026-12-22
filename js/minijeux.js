/* Mini-jeux : chacun rapporte de 0 à 9 Schrute Bucks.
   MJ.mount(élément, clé, fin) affiche le jeu et appelle fin(score) quand le joueur continue. */
const MJ=(()=>{
const W=800,H=450;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const txt=(c,s,x,y,size=24,col="#1d1b18",al="center",font="Work Sans")=>{c.font=`800 ${size}px "${font}",sans-serif`;c.fillStyle=col;c.textAlign=al;c.fillText(s,x,y)};

/* personnages vus de côté, en aplats */
const person=(c,x,y,o)=>{const s=o.s||1;c.save();c.translate(x,y);c.scale(s,s);
 const leg=o.step?Math.sin(o.step)*8:0;
 c.fillStyle=o.pants||"#2d3440";rr(c,-14+leg*.3,-50,12,50,3);rr(c,2-leg*.3,-50,12,50,3);
 if(o.feet){c.fillStyle="#fff";c.strokeStyle="#bbb";[-20+leg,-4-leg].forEach(f=>{c.fillRect(f,-6,26,10);c.strokeRect(f,-6,26,10)})}
 c.fillStyle=o.shirt||"#cfe0f0";rr(c,-(o.w||20),-112,(o.w||20)*2,66,o.w>26?22:10);
 if(o.tie){c.fillStyle=o.tie;c.fillRect(-3,-110,6,34)}
 c.fillStyle=o.skin||"#e9c4a0";c.beginPath();c.arc(0,-130,18,0,7);c.fill();
 c.fillStyle=o.hair||"#2b241f";c.beginPath();c.arc(0,-136,18,Math.PI*1.05,Math.PI*1.95);c.fill();
 if(o.glasses){c.strokeStyle="#222";c.lineWidth=2;c.strokeRect(-12,-136,9,7);c.strokeRect(3,-136,9,7)}
 c.fillStyle="#222";c.fillRect(-8,-132,3,3);c.fillRect(6,-132,3,3);
 c.restore()};

/* ---------- 1. Basket dans l'entrepôt (saison 1) ---------- */
const basket={t:"Basket dans l'entrepôt",ep:"Saison 1 · « Basketball »",
 how:"Le bureau contre l'entrepôt. Maintenez Espace (ou le doigt sur l'écran) pour charger le tir, relâchez au bon moment. 6 tirs, de plus en plus loin.",
 keys:[["Tirer"," "]],
 start(c,io,end){const SH=[230,190,270,150,300,120],RIM={x1:640,x2:690,y:170};
  let n=0,made=0,state="aim",t=0,ball=null,charge=0,held=false,msg="",msgT=0,wait=0;
  const shooterX=()=>SH[n];
  io.loop(dt=>{t+=dt;
   const down=io.down(" ");
   if(state==="aim"){if(down){held=true;charge+=dt}else if(held){held=false;const p=(Math.sin(charge*4.5-Math.PI/2)+1)/2,v=600+p*250,a=52*Math.PI/180;
     ball={x:shooterX()+20,y:300,vx:v*Math.cos(a),vy:-v*Math.sin(a),in:false};state="fly";charge=0}}
   if(state==="fly"){const b=ball,py=b.y;b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    for(const rx of [RIM.x1,RIM.x2]){const dx=b.x-rx,dy=b.y-RIM.y,d=Math.hypot(dx,dy);if(d<15){const nx=dx/d,ny=dy/d,dot=b.vx*nx+b.vy*ny;if(dot<0){b.vx-=1.6*dot*nx;b.vy-=1.6*dot*ny}}}
    if(b.x>712&&b.x<730&&b.y>100&&b.y<205&&b.vx>0){b.vx=-b.vx*.55;b.x=712}
    if(!b.in&&py<RIM.y&&b.y>=RIM.y&&b.x>RIM.x1+6&&b.x<RIM.x2-6&&b.vy>0){b.in=true;made++;msg=["Panier !","Swish !","Darryl est impressionné.","Michael réclame le mérite."][made%4];msgT=1.4}
    if(b.y>440||b.x<-30||b.x>830){n++;if(!b.in){msg=["Raté. Stanley soupire.","Air ball !","Michael : « C'était une passe. »"][n%3];msgT=1.2}state=n>=6?"over":"wait";wait=.8}}
   if(state==="wait"&&(wait-=dt)<0)state="aim";
   if(state==="over"&&(wait-=dt)<0){state="done";end(Math.min(9,Math.round(made*1.5)),`${made} panier${made>1?"s":""} sur 6.`)}
   /* dessin */
   c.fillStyle="#8f938d";c.fillRect(0,0,W,H);
   c.fillStyle="rgba(0,0,0,.12)";for(let y=0;y<400;y+=40)c.fillRect(0,y,W,2);
   for(const x of [40,430]){c.fillStyle="#2a5ea8";c.fillRect(x,80,10,320);c.fillRect(x+170,80,10,320);c.fillStyle="#e2652a";c.fillRect(x,170,180,10);c.fillRect(x,290,180,10);
    ["#2b4c9b","#c0262d","#2f6b3a","#b8860b"].forEach((col,k)=>{c.fillStyle=col;c.fillRect(x+16+k*40,130,34,40);c.fillRect(x+16+((k+2)%4)*40,250,34,40)})}
   c.fillStyle="#b9b4a8";c.fillRect(0,400,W,50);c.fillStyle="#f2c522";c.fillRect(0,400,W,5);
   c.fillStyle="#555";c.fillRect(740,110,10,290);c.fillStyle="#fff";c.fillRect(718,100,14,110);c.strokeStyle="#c0262d";c.lineWidth=3;c.strokeRect(720,140,10,40);
   c.strokeStyle="#e2652a";c.lineWidth=5;c.beginPath();c.moveTo(RIM.x1,RIM.y);c.lineTo(RIM.x2+28,RIM.y);c.stroke();
   c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=1.5;for(let k=0;k<6;k++){c.beginPath();c.moveTo(RIM.x1+k*10,RIM.y);c.lineTo(RIM.x1+8+k*7,RIM.y+36);c.stroke()}
   if(state!=="over"&&state!=="done")person(c,shooterX(),400,{shirt:"#f4f4f4",tie:"#2b4c9b",step:0});
   person(c,560,400,{shirt:"#7a3f8f",skin:"#7a4b2e",hair:"#1b1410",s:.95});
   const b=ball&&state!=="aim"?ball:{x:shooterX()+20,y:300};c.fillStyle="#e07a2a";c.beginPath();c.arc(b.x,b.y,11,0,7);c.fill();c.strokeStyle="#5a2a0a";c.lineWidth=1.5;c.beginPath();c.moveTo(b.x-11,b.y);c.lineTo(b.x+11,b.y);c.stroke();
   if(state==="aim"){const p=held?(Math.sin(charge*4.5-Math.PI/2)+1)/2:0;c.fillStyle="#fff";c.fillRect(30,30,24,150);c.fillStyle=p>.75?"#c0262d":"#2f6b3a";c.fillRect(32,178-146*p,20,146*p);txt(c,"Puissance",42,200,13,"#fff")}
   txt(c,`Tir ${Math.min(n+1,6)}/6 · Paniers : ${made}`,W-20,36,20,"#fff","right");
   if(msgT>0){msgT-=dt;txt(c,msg,W/2,70,30,"#fff")}
  })}};

/* ---------- 2. Flonkerton (saison 2) ---------- */
const flonk={t:"Flonkerton",ep:"Saison 2 · « Office Olympics »",
 how:"La course en raquettes de rames de papier, contre Dwight. Appuyez en alternant ← et → (ou les deux boutons). Deux fois le même pied, et vous trébuchez.",
 keys:[["Pied gauche","ArrowLeft"],["Pied droit","ArrowRight"]],
 start(c,io,end){let t=-3,px=60,pv=0,dx=60,last="",step=0,dstep=0,win=null,trip=0;const FIN=720;
  io.press(k=>{if(t<0||win!==null)return;const f=k==="ArrowLeft"||k==="a"||k==="q"?"L":k==="ArrowRight"||k==="d"?"R":"";if(!f)return;
   if(f===last){pv*=.3;trip=.4}else{pv=Math.min(pv+30,280);step+=1.2}last=f});
  io.loop(dt=>{t+=dt;
   if(t>0&&win===null){pv-=pv*1.6*dt;px+=pv*dt;dx+=(72+Math.sin(t*3)*12)*dt;dstep+=dt*5;
    if(px>=FIN||dx>=FIN){win=px>=dx;setTimeout(()=>end(win?9:Math.round(6*(px-60)/(FIN-60)),win?"Vous battez Dwight sur la ligne. Il demande à revoir la photo.":"Dwight gagne. Il garde la médaille en couvercle de yaourt."),900)}}
   c.fillStyle="#d9d4c4";c.fillRect(0,0,W,H);c.fillStyle="#b8b09a";for(let x=0;x<W;x+=100)c.fillRect(x,0,2,230);
   c.fillStyle="#7d8a99";c.fillRect(0,230,W,220);c.fillStyle="#6b7887";for(let x=0;x<W;x+=40)c.fillRect(x,230,1,220);
   c.fillStyle="#fff";c.fillRect(FIN,230,8,220);txt(c,"Arrivée",FIN+4,222,16);
   c.fillStyle="#c0262d";c.fillRect(60,230,4,220);
   person(c,dx,330,{shirt:"#e9d36a",tie:"#5a4a20",hair:"#6b4b2a",glasses:true,feet:true,step:dstep});txt(c,"Dwight",dx,180,15,"#1d1b18");
   person(c,px,430,{shirt:"#cfe0f0",tie:"#2b4c9b",feet:true,step:step,s:1});txt(c,"Vous",px,282,15,"#1d1b18");
   if(trip>0){trip-=dt;txt(c,"Oups !",px,260,22,"#c0262d")}
   if(t<0)txt(c,String(Math.ceil(-t)),W/2,150,90,"#c0262d","center","Courier Prime");else if(t<.7)txt(c,"Partez !",W/2,150,60,"#2f6b3a");
  })}};

/* ---------- 3. Pretzel Day (saison 3) ---------- */
const pretzel={t:"Pretzel Day",ep:"Saison 3 · le jour du bretzel",
 how:"Stanley n'attend que ça de l'année. Déplacez le bretzel avec ← et →, la souris ou le doigt. Attrapez les garnitures, évitez la photo de Toby. 35 secondes.",
 keys:[["←","ArrowLeft"],["→","ArrowRight"]],
 start(c,io,end){let t=0,x=W/2,pts=0,items=[],spawn=0,flash=0,done=false;
  const KIND=[["sucre glace","#fff",1],["cannelle","#8a5a2b",1],["chocolat","#4a2a15",1],["caramel","#d9902a",1],["Toby","#9aa0a6",-3]];
  io.loop(dt=>{t+=dt;
   if(io.down("ArrowLeft"))x-=420*dt;if(io.down("ArrowRight"))x+=420*dt;if(io.ptr.active)x+=(io.ptr.x-x)*Math.min(1,dt*14);x=clamp(x,60,W-60);
   if(t<35){spawn-=dt;if(spawn<0){spawn=Math.max(.32,.9-t*.017);const k=Math.random()<.2?4:Math.floor(Math.random()*4);items.push({x:40+Math.random()*(W-80),y:-20,v:150+t*6+Math.random()*60,k})}}
   else if(!done&&!items.length){done=true;end(clamp(Math.round(pts/3),0,9),`${pts} point${pts>1?"s":""} de garniture. Stanley ${pts>=20?"sourit. Si, si.":"hausse un sourcil."}`)}
   items.forEach(o=>{o.y+=o.v*dt;if(!o.got&&o.y>370&&o.y<400&&Math.abs(o.x-x)<62){o.got=1;pts=Math.max(0,pts+KIND[o.k][2]);if(o.k===4)flash=.4}});items=items.filter(o=>!o.got&&o.y<H+20);
   c.fillStyle=flash>0?"#e9b3b3":"#efe7d2";c.fillRect(0,0,W,H);flash-=dt;
   c.fillStyle="#6b4f35";c.fillRect(0,400,W,50);
   items.forEach(o=>{const [n,col]=KIND[o.k];if(o.k===4){c.fillStyle="#fff";c.fillRect(o.x-18,o.y-22,36,44);c.fillStyle=col;c.fillRect(o.x-14,o.y-18,28,28);c.fillStyle="#e9c4a0";c.beginPath();c.arc(o.x,o.y-6,8,0,7);c.fill();txt(c,"Toby",o.x,o.y+18,10)}
    else{c.fillStyle=col;c.beginPath();c.arc(o.x,o.y,11,0,7);c.fill();c.strokeStyle="rgba(0,0,0,.25)";c.lineWidth=1;c.stroke();txt(c,n,o.x,o.y-16,11,"#5b554b")}});
   c.strokeStyle="#b5702a";c.lineWidth=12;c.lineCap="round";c.beginPath();c.arc(x-20,388,22,Math.PI*.2,Math.PI*1.9);c.stroke();c.beginPath();c.arc(x+20,388,22,Math.PI*1.1,Math.PI*.8);c.stroke();c.beginPath();c.moveTo(x-38,400);c.lineTo(x+38,400);c.stroke();
   txt(c,`Points : ${pts}`,20,36,22,"#1d1b18","left");txt(c,`${Math.max(0,Math.ceil(35-t))} s`,W-20,36,22,"#1d1b18","right");
  })}};

/* ---------- 4. Le chili de Kevin (saison 5) ---------- */
const chili={t:"Le chili de Kevin",ep:"Saison 5 · « Casual Friday »",
 how:"Kevin apporte son chili, du parking jusqu'à son bureau. Il avance tout seul : gardez la marmite droite avec ← et → (ou les deux boutons). L'escalier et Dwight ne vont pas vous aider.",
 keys:[["← Pencher","ArrowLeft"],["Pencher →","ArrowRight"]],
 start(c,io,end){let x=0,th=0,om=0,t=0,over=false,spill=0,dwight=-1;const LEN=2400,SP=62;
  const zone=x=>x<500?["Parking",0]:x<1100?["Escalier",1]:x<1900?["Couloir",0]:["Bureau des comptables",0];
  io.loop(dt=>{t+=dt;
   if(!over){x+=SP*dt;const [,st]=zone(x);
    const noise=(Math.random()-.5)*(st?5.2:2.6);let u=0;if(io.down("ArrowLeft"))u-=3.2;if(io.down("ArrowRight"))u+=3.2;
    if(io.ptr.active)u+=io.ptr.x<W/2?-3.2:3.2;
    if(x>1350&&dwight<0){dwight=0;om+=(Math.random()<.5?-1:1)*.9}
    om+=(1.3*th+noise+u)*dt;om*=1-1.2*dt;th+=om*dt;
    if(Math.abs(th)>.62){over=true;spill=.01;setTimeout(()=>end(Math.floor(6*x/LEN),"Le chili est par terre. Kevin s'assoit dedans pour le ramasser."),1600)}
    if(x>=LEN){over=true;setTimeout(()=>end(9,"Le chili arrive intact. Kevin : « C'est probablement ce que je fais de mieux. »"),700)}}
   if(dwight>=0)dwight+=dt;
   /* décor qui défile */
   const cam=x-250;c.fillStyle="#9fb8cc";c.fillRect(0,0,W,H);
   for(let k=-1;k<8;k++){const wx=Math.floor(cam/400)*400+k*400,sx=wx-cam,[n]=zone(wx+200);
    if(n==="Parking"){c.fillStyle="#8a8e92";c.fillRect(sx,330,400,120);c.fillStyle="#fff";c.fillRect(sx+180,360,6,60)}
    else if(n==="Escalier"){c.fillStyle="#cfc6b2";c.fillRect(sx,0,400,450);c.fillStyle="#a89e88";for(let s=0;s<8;s++)c.fillRect(sx+s*50,360+((s%2)*4),50,90)}
    else{c.fillStyle="#e9e4d6";c.fillRect(sx,0,400,450);c.fillStyle="#7d8a99";c.fillRect(sx,360,400,90);c.fillStyle="#b9b2a0";c.fillRect(sx+60,200,80,160);c.fillStyle="#c8d6e2";c.fillRect(sx+250,120,90,70)}}
   const dsx=LEN-cam+60;if(dsx<W+100){c.fillStyle="#6b4f35";c.fillRect(dsx,300,180,60);c.fillStyle="#3c3c3c";c.fillRect(dsx+20,240,60,60);txt(c,"Bureau de Kevin",dsx+90,290,15)}
   if(dwight>=0&&dwight<3){const sx=W+100-dwight*520;person(c,sx,360,{shirt:"#e9d36a",tie:"#5a4a20",hair:"#6b4b2a",glasses:true,step:dwight*14});txt(c,"Dwight !",sx,200,18,"#c0262d")}
   /* Kevin et la marmite */
   person(c,250,360,{shirt:"#b9c9e8",tie:"#555",hair:"#3a2e25",w:32,step:over?0:t*6,s:1.05});
   c.strokeStyle="#b9c9e8";c.lineWidth=11;c.lineCap="round";c.beginPath();c.moveTo(232,262);c.lineTo(282+Math.sin(th)*-30,286);c.moveTo(268,262);c.lineTo(300+Math.sin(th)*30,286);c.stroke();c.save();c.translate(250+40,296);c.rotate(th);c.fillStyle="#3c3c3c";c.fillRect(-40,-34,80,40);c.fillRect(-48,-30,10,6);c.fillRect(38,-30,10,6);c.fillStyle="#9b3b17";c.fillRect(-38,-36,76,6);c.restore();
   if(spill>0){spill+=dt;c.fillStyle="#9b3b17";c.beginPath();c.ellipse(250+40+Math.sign(th)*60,365,Math.min(140,spill*160),14,0,0,7);c.fill()}
   /* jauge */
   c.fillStyle="#fff";c.fillRect(W/2-150,20,300,22);const gx=W/2+clamp(th/.62,-1,1)*145;c.fillStyle=Math.abs(th)>.42?"#c0262d":"#2f6b3a";c.fillRect(gx-6,18,12,26);c.fillStyle="#1d1b18";c.fillRect(W/2-1,20,2,22);
   txt(c,zone(x)[0],20,74,20,"#1d1b18","left");txt(c,`${Math.min(100,Math.round(x/LEN*100))} %`,W-20,74,20,"#1d1b18","right");
  })}};

/* ---------- 5. Yankee Swap (saison 2) ---------- */
const swap={t:"Le Yankee Swap",ep:"Saison 2 · « Christmas Party »",
 how:"Six cadeaux, six collègues. À votre tour, ouvrez un paquet ou volez un cadeau déjà ouvert. Lisez bien les étiquettes. Un cadeau volé deux fois est gelé. À la fin, vous avez droit à un dernier échange.",
 dom(el,end){
  const GIFTS=[["La théière de Jim",9,"Ça tinte comme de la porcelaine","#7fb3d9"],["Un iPod vidéo",8,"Tout petit et ça a coûté une fortune","#c0262d"],["Une bougie Serenity by Jan",5,"Sent la lavande et l'ambition","#7a3f8f"],["Un couvercle de yaourt doré",3,"Léger comme une médaille olympique","#b8860b"],["Une betterave de la ferme Schrute",2,"Lourd, terreux, un peu humide","#2f6b3a"],["Une manique tricotée par Phyllis",1,"Doux, fait main, avec amour","#d0602a"]].sort(()=>Math.random()-.5).map(([n,v,h,c],i)=>({n,v,h,c,i,open:false,owner:null,steals:0}));
  const P=["Kevin","Vous","Angela","Dwight","Phyllis","Michael"];let turn=0,phase="play",log="Kevin commence.";
  const held=p=>GIFTS.find(g=>g.owner===p);
  const give=(p,g)=>{const old=held(p);if(old)old.owner=null;g.owner=p;g.open=true};
  const openNew=p=>{const g=GIFTS.find(x=>!x.open);give(p,g);return g};
  const steal=(p,g)=>{const victim=g.owner;g.steals++;give(p,g);const ng=openNew(victim);return [victim,ng]};
  const ai=p=>{const best=GIFTS.filter(g=>g.open&&g.owner!==p&&g.steals<2).sort((a,b)=>b.v-a.v)[0];
   if(best&&best.v>=5&&GIFTS.some(x=>!x.open)){const [v,ng]=steal(p,best);return `${p} vole « ${best.n} » à ${v==="Vous"?"vous":v}. ${v==="Vous"?"Vous ouvrez":v+" ouvre"} : ${ng.n}.`}
   const g=openNew(p);return `${p} ouvre : ${g.n}.`};
  const advance=()=>{while(turn<P.length&&P[turn]!=="Vous"){log+=" "+ai(P[turn]);turn++}if(turn>=P.length)phase="final";draw()};
  const draw=()=>{const mine=held("Vous");
   el.innerHTML=`<div class="swap"><p class="swaplog">${log}</p>
   <p class="swapq"><b>${phase==="play"?"À vous : ouvrez un paquet, ou volez un cadeau.":phase==="final"?`Dernier échange : vous avez « ${mine.n} ». Gardez-le, ou échangez-le contre un cadeau non gelé.`:""}</b></p>
   <div class="gifts">${GIFTS.map(g=>`<button data-i="${g.i}" ${phase==="done"||(g.open&&(g.owner==="Vous"||g.steals>=2))?"disabled":""} style="--c:${g.c}" class="${g.open?"opened":""}">${g.open?`<b>${g.n}</b><small>chez ${g.owner==="Vous"?"vous":g.owner}${g.steals>=2?" · gelé":""}</small>`:`<span class="ribbon"></span><small>« ${g.h} »</small>`}</button>`).join("")}</div>
   ${phase==="final"?`<button class="btn" id="keep">Je garde mon cadeau</button>`:""}</div>`;
   el.querySelectorAll(".gifts button").forEach(b=>b.addEventListener("click",()=>pick(+b.dataset.i)));
   el.querySelector("#keep")?.addEventListener("click",finish)};
  const pick=i=>{const g=GIFTS[i];
   if(phase==="play"){if(g.open){const [v,ng]=steal("Vous",g);log=`Vous volez « ${g.n} » à ${v}. ${v} ouvre : ${ng.n}.`}else{openNew("Vous");log=`Vous ouvrez : ${g.n}.`}turn++;advance()}
   else if(phase==="final"&&g.open){const mine=held("Vous"),other=g.owner;mine.owner=other;g.owner="Vous";log=`Vous échangez avec ${other}.`;finish()}};
  const finish=()=>{phase="done";draw();const m=held("Vous");end(m.v,`Vous repartez avec ${m.n}.${m.v===9?" Pam fait la tête, Jim regarde la caméra.":m.v===1?" Phyllis est ravie que quelqu'un l'aime.":""}`)};
  log="Kevin commence. "+ai("Kevin");turn=1;draw()}};

/* ---------- 6. Le massage cardiaque (saison 5) ---------- */
const cpr={t:"Le massage cardiaque",ep:"Saison 5 · « Stress Relief »",
 how:"La formation secourisme tourne mal. Appuyez (Espace ou un tap sur le mannequin) en rythme, 100 fois par minute. Le métronome vous guide au début, puis Dwight le débranche. 30 compressions.",
 keys:[["Appuyer"," "]],
 start(c,io,end){const BEAT=.6;let t=-1.8,n=0,acc=0,last=null,push=0,fb="",fbT=0,cut=false;
  io.press(k=>{if(k!==" "||n>=30||t<0)return;const ph=((t%BEAT)+BEAT)%BEAT,err=Math.min(ph,BEAT-ph);const q=err<.07?1:err<.15?.6:err<.25?.25:0;acc+=q;n++;push=.15;fb=q===1?"Parfait":q>=.6?"Bien":q>0?"Un peu à côté":"Hors rythme";fbT=.5;
   if(n===12&&!cut){cut=true}if(n>=30)setTimeout(()=>{const sc=Math.round(9*acc/30);end(sc,sc>=7?"Le mannequin est sauvé. Dwight lui découpe quand même le visage.":"Le mannequin n'a pas survécu. Dwight porte son visage comme un masque.")},500)});
  io.loop(dt=>{t+=dt;push-=dt;fbT-=dt;
   c.fillStyle="#e9e4d6";c.fillRect(0,0,W,H);c.fillStyle="#7d8a99";c.fillRect(0,330,W,120);
   c.fillStyle="#2b4c9b";rr(c,170,300,460,50,20);
   const sq=push>0?8:0;c.fillStyle="#e9c4a0";c.beginPath();c.arc(230,300,34,0,7);c.fill();c.fillStyle="#d8b088";rr(c,270,270+sq,260,52-sq,22);c.fillRect(530,286,90,22);
   c.fillStyle="#222";c.fillRect(218,292,4,4);c.fillRect(238,292,4,4);
   c.fillStyle="#cfe0f0";rr(c,360,140+sq,60,120,12);c.fillStyle="#e9c4a0";rr(c,365,250+sq,50,22,8);
   const ph=((t%BEAT)+BEAT)%BEAT,pulse=t>0&&(!cut)?Math.max(0,1-ph/.25):0;
   c.fillStyle=`rgba(192,38,45,${.25+pulse*.75})`;c.beginPath();c.arc(W-110,110,30+pulse*18,0,7);c.fill();
   txt(c,cut?"Métronome débranché":"Métronome",W-110,180,15);
   if(t<0)txt(c,"Préparez-vous…",W/2,90,34,"#c0262d");
   txt(c,`${n}/30`,40,50,26,"#1d1b18","left");if(fbT>0)txt(c,fb,W/2,90,32,fb==="Parfait"?"#2f6b3a":"#c0262d");
  })}};

/* ---------- 7. Le logo DVD ---------- */
const dvd={t:"Le logo DVD",ep:"Salle de réunion · le moment le plus attendu",
 how:"Tout le bureau retient son souffle : le logo va-t-il toucher le coin ? Visez avec ← et → (ou les boutons), puis lancez avec Espace. Il a quatre rebonds pour atteindre un coin. 3 essais.",
 keys:[["← Viser","ArrowLeft"],["Lancer"," "],["Viser →","ArrowRight"]],
 start(c,io,end){const TV={x:120,y:50,w:560,h:320},LW=70,LH=36,COL=["#e23b3b","#3aa0e8","#3fae5b","#f2c522","#b06ad9"];
  let tries=0,hits=0,state="aim",ang=-.6,o,ci=0,bounces=0,msg="",msgT=0,wait=0;
  const reset=()=>{o={x:TV.x+60+Math.random()*(TV.w-200),y:TV.y+60+Math.random()*(TV.h-140)};state="aim";bounces=0};reset();
  io.press(k=>{if(k===" "&&state==="aim"){state="fly";o.vx=Math.cos(ang)*230;o.vy=Math.sin(ang)*230}});
  io.loop(dt=>{if(state==="aim"){if(io.down("ArrowLeft"))ang-=1.4*dt;if(io.down("ArrowRight"))ang+=1.4*dt;}
   if(state==="fly"){o.x+=o.vx*dt;o.y+=o.vy*dt;let hx=false,hy=false;
    if(o.x<TV.x){o.x=TV.x;o.vx*=-1;hx=true}if(o.x+LW>TV.x+TV.w){o.x=TV.x+TV.w-LW;o.vx*=-1;hx=true}
    if(o.y<TV.y){o.y=TV.y;o.vy*=-1;hy=true}if(o.y+LH>TV.y+TV.h){o.y=TV.y+TV.h-LH;o.vy*=-1;hy=true}
    if(hx||hy){ci++;const nearX=Math.min(o.x-TV.x,TV.x+TV.w-LW-o.x)<20,nearY=Math.min(o.y-TV.y,TV.y+TV.h-LH-o.y)<20;
     if(nearX&&nearY){hits++;msg="LE COIN ! Tout le bureau hurle.";msgT=2;state="next";wait=2}
     else if(++bounces>=4){msg=["Raté de peu. Kevin pleure.","Pas de coin. Michael fait semblant de s'en ficher.","Oscar : « Statistiquement, c'était improbable. »"][tries%3];msgT=1.6;state="next";wait=1.6}}}
   if(state==="next"&&(wait-=dt)<0){tries++;if(tries>=3){state="done";end(hits*3,`${hits} coin${hits>1?"s":""} touché${hits>1?"s":""} sur 3 essais.`)}else reset()}
   c.fillStyle="#3b3f45";c.fillRect(0,0,W,H);c.fillStyle="#222";rr(c,TV.x-18,TV.y-18,TV.w+36,TV.h+36,14);c.fillStyle="#05060a";c.fillRect(TV.x,TV.y,TV.w,TV.h);
   c.fillStyle="#6b4f35";c.fillRect(0,405,W,45);
   ["#cfe0f0","#e9d36a","#b9c9e8","#7a3f8f","#f4f4f4"].forEach((col,k)=>{c.fillStyle=col;c.beginPath();c.arc(110+k*145,450,40,Math.PI,0);c.fill();c.fillStyle="#2b241f";c.beginPath();c.arc(110+k*145,398,18,0,7);c.fill()});
   c.fillStyle=COL[ci%5];rr(c,o.x,o.y,LW,LH,18);c.font='800 20px "Work Sans",sans-serif';c.fillStyle="#05060a";c.textAlign="center";c.fillText("DVD",o.x+LW/2,o.y+25);
   if(state==="aim"){c.strokeStyle="rgba(255,255,255,.7)";c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();c.moveTo(o.x+LW/2,o.y+LH/2);c.lineTo(o.x+LW/2+Math.cos(ang)*120,o.y+LH/2+Math.sin(ang)*120);c.stroke();c.setLineDash([])}
   txt(c,`Essai ${Math.min(tries+1,3)}/3 · Coins : ${hits}`,W-20,30,18,"#fff","right");if(state==="fly")txt(c,`Rebonds : ${bounces}/4`,20,30,18,"#fff","left");
   if(msgT>0){msgT-=dt;txt(c,msg,W/2,TV.y+TV.h/2,26,"#fff")}
  })}};

const G={basket,swap,dvd,cpr,chili,flonk,pretzel};

/* cadre commun */
const mount=(el,key,fin)=>{const g=G[key];
 el.innerHTML=`<div class="mj"><p class="mjep">${g.ep}</p><h3>${g.t}</h3><p class="mjhow">${g.how}</p>
 <div class="mjscreen${g.dom?" dom":""}">${g.dom?`<div class="mjdom"></div>`:`<canvas width="${W}" height="${H}" tabindex="0" aria-label="${g.t}"></canvas>`}
 <div class="mjover" id="mjstart"><button class="btn alt">▶ Jouer</button></div></div>
 <div class="mjkeys">${(g.keys||[]).map(([l,k])=>`<button class="btn" data-k="${k}">${l}</button>`).join("")}</div>
 <div class="mjres" hidden></div></div>`;
 if(g.dom){let done=false;el.querySelector("#mjstart button").addEventListener("click",()=>{el.querySelector("#mjstart").remove();g.dom(el.querySelector(".mjdom"),(score,msg)=>{if(done)return;done=true;const r=el.querySelector(".mjres");r.hidden=false;r.innerHTML=`<p><b>+${score} Schrute Buck${score>1?"s":""}</b> ${msg}</p><button class="btn">Continuer →</button>`;const b=r.querySelector("button");b.addEventListener("click",()=>fin(score));b.focus({preventScroll:true})})});return ()=>{}}
 const cv=el.querySelector("canvas"),c=cv.getContext("2d"),held=new Set(),ptr={x:0,active:false};let raf=0,last=0,step=null,onPress=null,alive=true;
 const kd=e=>{const k=e.key;if([" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k)&&document.activeElement?.tagName!=="INPUT")e.preventDefault();if(!held.has(k)&&onPress)onPress(k);held.add(k)};
 const ku=e=>held.delete(e.key);
 addEventListener("keydown",kd);addEventListener("keyup",ku);
 const pos=e=>{const r=cv.getBoundingClientRect();ptr.x=(e.clientX-r.left)/r.width*W};
 cv.addEventListener("pointerdown",e=>{pos(e);ptr.active=true;held.add(" ");cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",e=>{pos(e);if(e.pointerType==="mouse"&&key==="pretzel")ptr.active=true});
 const up=()=>{if(key!=="pretzel"||ptr.active)held.delete(" ");if(key!=="pretzel")ptr.active=false};
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 el.querySelectorAll(".mjkeys button").forEach(b=>{const k=b.dataset.k;
  b.addEventListener("pointerdown",e=>{e.preventDefault();if(!held.has(k)&&onPress)onPress(k);held.add(k)});
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>held.delete(k)))});
 const io={down:k=>held.has(k)||(k==="ArrowLeft"&&(held.has("a")||held.has("q")))||(k==="ArrowRight"&&held.has("d")),ptr,loop:f=>{step=f},press:f=>{onPress=f}};
 const tick=now=>{if(!alive)return;const dt=Math.min(.05,(now-(last||now))/1000);last=now;step&&step(dt);raf=requestAnimationFrame(tick)};
 const stop=()=>{alive=false;cancelAnimationFrame(raf);removeEventListener("keydown",kd);removeEventListener("keyup",ku)};
 const end=(score,msg)=>{if(!alive)return;stop();const r=el.querySelector(".mjres");r.hidden=false;
  r.innerHTML=`<p><b>+${score} Schrute Buck${score>1?"s":""}</b> ${msg}</p><button class="btn">Continuer →</button>`;
  const b=r.querySelector("button");b.addEventListener("click",()=>fin(score));b.focus({preventScroll:true});el.querySelector(".mjkeys").hidden=true};
 el.querySelector("#mjstart button").addEventListener("click",()=>{el.querySelector("#mjstart").remove();cv.focus({preventScroll:true});g.start(c,io,end);raf=requestAnimationFrame(tick)});
 /* aperçu fixe avant de jouer */
 c.fillStyle="#1d1b18";c.fillRect(0,0,W,H);txt(c,g.t,W/2,H/2-10,40,"#f3f0e6","center","Courier Prime");txt(c,g.ep,W/2,H/2+30,18,"#c9c2b0");
 return stop};

return {G,mount};
})();
