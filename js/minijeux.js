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
  let n=0,made=0,state="aim",t=0,ball=null,charge=0,held=false,msg="",msgT=0,wait=0,net=0,row=0;const PW=c=>(Math.sin(c*3.2-Math.PI/2)+1)/2;
  const shooterX=()=>SH[n];
  io.loop(dt=>{t+=dt;
   const down=io.down(" ");
   if(state==="aim"){if(down){held=true;charge+=dt}else if(held){held=false;const p=PW(charge),v=600+p*250,a=52*Math.PI/180;
     ball={x:shooterX()+20,y:300,vx:v*Math.cos(a),vy:-v*Math.sin(a),in:false};state="fly";charge=0}}
   if(state==="fly"){const b=ball,py=b.y;b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    for(const rx of [RIM.x1,RIM.x2]){const dx=b.x-rx,dy=b.y-RIM.y,d=Math.hypot(dx,dy);if(d<15){const nx=dx/d,ny=dy/d,dot=b.vx*nx+b.vy*ny;if(dot<0){b.vx-=1.6*dot*nx;b.vy-=1.6*dot*ny}}}
    if(b.x>712&&b.x<730&&b.y>100&&b.y<205&&b.vx>0){b.vx=-b.vx*.55;b.x=712}
    if(!b.in&&py<RIM.y&&b.y>=RIM.y&&b.x>RIM.x1+6&&b.x<RIM.x2-6&&b.vy>0){b.in=true;made++;row++;net=.5;msg=row>=3?`${row} d'affilée ! L'entrepôt est en feu.`:["Panier !","Swish !","Darryl est impressionné.","Michael réclame le mérite."][made%4];msgT=1.4}
    if(b.y>440||b.x<-30||b.x>830){n++;if(!b.in){row=0;msg=["Raté. Stanley soupire.","Air ball !","Michael : « C'était une passe. »"][n%3];msgT=1.2}state=n>=6?"over":"wait";wait=.8}}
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
   c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=1.5;const nw=net>0?Math.sin(net*30)*5:0;net-=1/60;for(let k=0;k<6;k++){c.beginPath();c.moveTo(RIM.x1+k*10,RIM.y);c.lineTo(RIM.x1+8+k*7+nw,RIM.y+36+Math.abs(nw));c.stroke()}
   if(state!=="over"&&state!=="done")person(c,shooterX(),400,{shirt:"#f4f4f4",tie:"#2b4c9b",step:0});
   person(c,560,400,{shirt:"#7a3f8f",skin:"#7a4b2e",hair:"#1b1410",s:.95});
   const b=ball&&state!=="aim"?ball:{x:shooterX()+20,y:300};c.fillStyle="#e07a2a";c.beginPath();c.arc(b.x,b.y,11,0,7);c.fill();c.strokeStyle="#5a2a0a";c.lineWidth=1.5;c.beginPath();c.moveTo(b.x-11,b.y);c.lineTo(b.x+11,b.y);c.stroke();
   if(state==="aim"&&held){const p=PW(charge),v=600+p*250,a=52*Math.PI/180;let x=shooterX()+20,y=300,vx=v*Math.cos(a),vy=-v*Math.sin(a);const N=n<3?26:12;c.fillStyle="rgba(255,255,255,.75)";
    for(let k=0;k<N;k++){for(let q=0;q<2;q++){vy+=900/60;x+=vx/60;y+=vy/60}c.beginPath();c.arc(x,y,3,0,7);c.fill()}}
   if(state==="aim"){const p=held?PW(charge):0;c.fillStyle="#fff";c.fillRect(30,30,24,150);c.fillStyle=p>.75?"#c0262d":"#2f6b3a";c.fillRect(32,178-146*p,20,146*p);txt(c,"Puissance",42,200,13,"#fff")}
   txt(c,`Tir ${Math.min(n+1,6)}/6 · Paniers : ${made}`,W-20,36,20,"#fff","right");
   if(msgT>0){msgT-=dt;txt(c,msg,W/2,70,30,"#fff")}
  })}};

/* ---------- 2. Flonkerton (saison 2) ---------- */
const flonk={t:"Flonkerton",ep:"Saison 2 · « Office Olympics »",
 how:"La course en raquettes de rames de papier, contre Dwight. Alternez ← et → (ou touchez la moitié gauche puis droite de l'écran). Un rythme régulier va plus vite que taper comme un fou. Deux fois le même pied, et vous trébuchez.",taps:true,
 keys:[["Pied gauche","ArrowLeft"],["Pied droit","ArrowRight"]],
 start(c,io,end){let t=-3,px=60,pv=0,dx=60,last="",step=0,dstep=0,win=null,trip=0,lt=0,good=0;const FIN=720;
  io.press(k=>{if(t<0||win!==null)return;const f=k==="ArrowLeft"||k==="a"||k==="q"?"L":k==="ArrowRight"||k==="d"?"R":"";if(!f)return;
   if(f===last){pv*=.3;trip=.4;good=0}else{const gap=t-lt;lt=t;const ok=gap>.1&&gap<.3;good=ok?good+1:0;pv=Math.min(pv+(gap<.1?14:ok?32+Math.min(good,6):24),300);step+=1.2}last=f});
  io.loop(dt=>{t+=dt;
   if(t>0&&win===null){pv-=pv*1.6*dt;px+=pv*dt;dx+=(70+Math.sin(t*3)*12+(px>dx?14:0))*dt;dstep+=dt*5;
    if(px>=FIN||dx>=FIN){win=px>=dx;setTimeout(()=>end(win?9:Math.round(6*(px-60)/(FIN-60)),win?"Vous battez Dwight sur la ligne. Il demande à revoir la photo.":"Dwight gagne. Il garde la médaille en couvercle de yaourt."),900)}}
   c.fillStyle="#d9d4c4";c.fillRect(0,0,W,H);c.fillStyle="#b8b09a";for(let x=0;x<W;x+=100)c.fillRect(x,0,2,230);
   c.fillStyle="#7d8a99";c.fillRect(0,230,W,220);c.fillStyle="#6b7887";for(let x=0;x<W;x+=40)c.fillRect(x,230,1,220);
   c.fillStyle="#fff";c.fillRect(FIN,230,8,220);txt(c,"Arrivée",FIN+4,222,16);
   c.fillStyle="#c0262d";c.fillRect(60,230,4,220);
   person(c,dx,330,{shirt:"#e9d36a",tie:"#5a4a20",hair:"#6b4b2a",glasses:true,feet:true,step:dstep});txt(c,"Dwight",dx,180,15,"#1d1b18");
   person(c,px,430,{shirt:"#cfe0f0",tie:"#2b4c9b",feet:true,step:step,s:1});txt(c,"Vous",px,282,15,"#1d1b18");
   if(trip>0){trip-=dt;txt(c,"Oups !",px,260,22,"#c0262d")}else if(good>=4)txt(c,"Bon rythme !",px,260,18,"#2f6b3a");
   c.fillStyle="rgba(0,0,0,.25)";c.fillRect(20,20,160,14);c.fillStyle=good>=4?"#3fae5b":"#f2c522";c.fillRect(20,20,160*pv/300,14);txt(c,"Vitesse",100,52,13);
   c.fillStyle="rgba(255,255,255,.12)";c.fillRect(0,230,W/2-1,220);
   if(t<0)txt(c,String(Math.ceil(-t)),W/2,150,90,"#c0262d","center","Courier Prime");else if(t<.7)txt(c,"Partez !",W/2,150,60,"#2f6b3a");
  })}};

/* ---------- 3. Pretzel Day (saison 3) ---------- */
const pretzel={t:"Pretzel Day",ep:"Saison 3 · le jour du bretzel",
 how:"Stanley n'attend que ça de l'année. Déplacez le bretzel avec ← et →, la souris ou le doigt. Attrapez les garnitures, évitez la photo de Toby. 35 secondes.",
 keys:[["←","ArrowLeft"],["→","ArrowRight"]],
 start(c,io,end){let t=0,x=W/2,pts=0,items=[],spawn=0,flash=0,done=false,combo=0,slow=0,pops=[];
  const KIND=[["sucre glace","#fff",1],["cannelle","#8a5a2b",1],["chocolat","#4a2a15",1],["caramel","#d9902a",1],["Toby","#9aa0a6",-3],["bretzel doré","#f2c522",5]];
  io.loop(dt=>{t+=dt;
   const sp=slow>0?.45:1;slow-=dt;if(io.down("ArrowLeft"))x-=460*sp*dt;if(io.down("ArrowRight"))x+=460*sp*dt;if(io.ptr.active)x+=(io.ptr.x-x)*Math.min(1,dt*14*sp);x=clamp(x,60,W-60);
   if(t<35){spawn-=dt;if(spawn<0){spawn=Math.max(.32,.9-t*.017);const r=Math.random(),k=r<.18?4:r<.23?5:Math.floor(Math.random()*4);items.push({x:40+Math.random()*(W-80),y:-20,v:150+t*6+Math.random()*60,k})}}
   else if(!done&&!items.length){done=true;end(clamp(Math.round(pts/6),0,9),`${pts} point${pts>1?"s":""} de garniture. Stanley ${pts>=20?"sourit. Si, si.":"hausse un sourcil."}`)}
   items.forEach(o=>{o.y+=o.v*dt;if(!o.got&&o.y>365&&o.y<405&&Math.abs(o.x-x)<66){o.got=1;
    if(o.k===4){pts=Math.max(0,pts-3);combo=0;slow=1;flash=.4;pops.push({x:o.x,y:o.y,s:"Toby ! −3",c:"#c0262d",t:.9})}
    else{combo++;const m=1+Math.min(2,Math.floor(combo/5)),g=KIND[o.k][2]*m;pts+=g;pops.push({x:o.x,y:o.y,s:`+${g}${m>1?` ×${m}`:""}`,c:"#2f6b3a",t:.8})}}
    else if(!o.got&&o.y>=H&&o.k!==4&&!o.miss){o.miss=1;combo=0}});items=items.filter(o=>!o.got&&o.y<H+20);
   c.fillStyle=flash>0?"#e9b3b3":"#efe7d2";c.fillRect(0,0,W,H);flash-=dt;
   c.fillStyle="#6b4f35";c.fillRect(0,400,W,50);
   items.forEach(o=>{const [n,col]=KIND[o.k];if(o.k===5){c.strokeStyle="#f2c522";c.lineWidth=6;c.beginPath();c.arc(o.x-6,o.y,9,0,7);c.arc(o.x+6,o.y,9,0,7);c.stroke();txt(c,"doré !",o.x,o.y-16,11,"#b8860b")}
    else if(o.k===4){c.fillStyle="#fff";c.fillRect(o.x-18,o.y-22,36,44);c.fillStyle=col;c.fillRect(o.x-14,o.y-18,28,28);c.fillStyle="#e9c4a0";c.beginPath();c.arc(o.x,o.y-6,8,0,7);c.fill();txt(c,"Toby",o.x,o.y+18,10)}
    else{c.fillStyle=col;c.beginPath();c.arc(o.x,o.y,11,0,7);c.fill();c.strokeStyle="rgba(0,0,0,.25)";c.lineWidth=1;c.stroke();txt(c,n,o.x,o.y-16,11,"#5b554b")}});
   c.strokeStyle="#b5702a";c.lineWidth=12;c.lineCap="round";c.beginPath();c.arc(x-20,388,22,Math.PI*.2,Math.PI*1.9);c.stroke();c.beginPath();c.arc(x+20,388,22,Math.PI*1.1,Math.PI*.8);c.stroke();c.beginPath();c.moveTo(x-38,400);c.lineTo(x+38,400);c.stroke();
   pops=pops.filter(o=>(o.t-=dt)>0);pops.forEach(o=>txt(c,o.s,o.x,o.y-(1-o.t)*40,18,o.c));
   txt(c,`Points : ${pts}`,20,36,22,"#1d1b18","left");if(combo>=5)txt(c,`Série ×${1+Math.min(2,Math.floor(combo/5))}`,20,64,18,"#2f6b3a","left");if(slow>0)txt(c,"Toby vous parle de la paperasse… ralenti",W/2,70,18,"#c0262d");txt(c,`${Math.max(0,Math.ceil(35-t))} s`,W-20,36,22,"#1d1b18","right");
  })}};

/* ---------- Exercice d'évacuation : vue de dessus ---------- */
const evac={t:"Exercice d'évacuation",ep:"Mise en situation · sang-froid",
 how:"L'alarme sonne et personne ne sait où aller. Déplacez-vous avec les flèches, ou maintenez le doigt (ou la souris) sur le plan pour vous diriger. Restez un instant près d'un collègue pour qu'il vous suive, puis menez le groupe vers la sortie verte. Les portes coupe-feu clignotent avant de se fermer. Près de la sortie, le groupe court tout seul dehors. 60 secondes.",
 keys:[["←","ArrowLeft"],["↑","ArrowUp"],["↓","ArrowDown"],["→","ArrowRight"]],
 start(c,io,end){const T=60;let t=-2,saved=0,done=false,pops=[];
  const WL=[[0,0,W,10],[0,H-10,W,10],[0,0,10,H],[W-10,0,10,190],[W-10,262,10,H-262],
   [262,10,16,70],[262,140,16,160],[262,360,16,80],[522,10,16,170],[522,250,16,110],[522,420,16,20]];
  const DESK=[[60,60,90,40],[60,200,90,40],[60,340,90,40],[330,80,120,40],[330,250,120,40],[600,90,100,40],[600,330,100,40]];
  /* portes coupe-feu : [x,y,w,h, période, décalage, durée fermée] */
  const DOORS=[[262,80,16,60,7,1.5,3],[522,180,16,70,8,4.5,3.2],[262,300,16,60,9,6,2.6]];
  const doorState=d=>{if(t<0)return 0;const ph=(t+d[5])%d[4];return ph<d[6]?2:ph>d[4]-1.1?1:0};
  const solids=()=>WL.concat(DESK,DOORS.filter(d=>doorState(d)===2).map(d=>d.slice(0,4)));
  const push=(o,r)=>{for(const [x,y,w,h] of solids()){const nx=clamp(o.x,x,x+w),ny=clamp(o.y,y,y+h),dx=o.x-nx,dy=o.y-ny,d=Math.hypot(dx,dy);
   if(d<r){if(d>0.01){o.x=nx+dx/d*r;o.y=ny+dy/d*r}else{const l=o.x-x,ri=x+w-o.x,u=o.y-y,b=y+h-o.y,m=Math.min(l,ri,u,b);if(m===l)o.x=x-r;else if(m===ri)o.x=x+w+r;else if(m===u)o.y=y-r;else o.y=y+h+r}}}};
  const me={x:40,y:H/2};
  const COLS=["#9bb7d4","#d98aa0","#7fae7a","#e9d36a","#b9a0d9","#f0a35e","#8fd1c8","#d4b483","#c0c0c0"];
  const P=[[110,140],[200,280],[110,420-20],[200,40+40],[380,170],[420,330],[350,400],[640,180],[700,410-20]].map(([x,y],k)=>({x,y,col:COLS[k],f:false,lock:0,ph:Math.random()*7,out:false}));
  const EXIT={x:W-10,y:190,w:10,h:72};
  io.loop(dt=>{t+=dt;
   if(t>0&&!done){let vx=0,vy=0;if(io.down("ArrowLeft"))vx--;if(io.down("ArrowRight"))vx++;if(io.down("ArrowUp"))vy--;if(io.down("ArrowDown"))vy++;
    if(io.ptr.active){const dx=io.ptr.x-me.x,dy=io.ptr.y-me.y,d=Math.hypot(dx,dy);if(d>6){vx=dx/d;vy=dy/d}}
    const l=Math.hypot(vx,vy)||1;me.x+=vx/l*190*dt;me.y+=vy/l*190*dt;push(me,11);
    const fol=P.filter(p=>p.f&&!p.out);
    P.forEach((p,k)=>{if(p.out)return;const dx=me.x-p.x,dy=me.y-p.y,d=Math.hypot(dx,dy);
     if(!p.f){if(d<55){p.lock+=dt;if(p.lock>.45){p.f=true;pops.push({x:p.x,y:p.y-18,s:"Je vous suis !",t:1})}}else p.lock=Math.max(0,p.lock-dt);
      p.x+=Math.sin(t*3+p.ph)*20*dt;p.y+=Math.cos(t*2.3+p.ph)*20*dt}
     else if(Math.hypot(me.x-(W-10),me.y-226)<120||Math.hypot(p.x-(W-10),p.y-226)<90){const ex=W+20-p.x,ey=226-p.y,e=Math.hypot(ex,ey);p.x+=ex/e*190*dt;p.y+=ey/e*190*dt}
     else{const idx=fol.indexOf(p),want=26+idx*7;if(d>want){p.x+=dx/d*Math.min(175,(d-want)*5)*dt;p.y+=dy/d*Math.min(175,(d-want)*5)*dt}
      P.forEach(q=>{if(q!==p&&!q.out){const ex=p.x-q.x,ey=p.y-q.y,e=Math.hypot(ex,ey);if(e<18&&e>0){p.x+=ex/e*(18-e)*.5;p.y+=ey/e*(18-e)*.5}}})}
     push(p,9);
     if(p.x>W-26&&p.y>EXIT.y-4&&p.y<EXIT.y+EXIT.h+4){p.out=true;saved++;pops.push({x:W-60,y:p.y-14,s:"+1",t:1})}});
    if(saved>=9||t>=T){done=true;setTimeout(()=>end(saved,saved>=9?"Tout le monde est dehors, et en bon ordre. Le comité de recrutement prend des notes admiratives.":`${saved} collègue${saved>1?"s":""} évacué${saved>1?"s":""} sur 9. Les autres ont fini leurs mails.`),900)}}
   /* dessin */
   c.fillStyle="#d9d2c0";c.fillRect(0,0,W,H);c.strokeStyle="rgba(0,0,0,.05)";c.lineWidth=1;for(let x=0;x<W;x+=30){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=30){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
   const al=t>0&&Math.sin(t*8)>0;if(al){c.fillStyle="rgba(192,38,45,.08)";c.fillRect(0,0,W,H)}
   c.fillStyle="#3fae5b";c.fillRect(W-30,EXIT.y,30,EXIT.h);txt(c,"SORTIE",W-48,EXIT.y-8,13,"#2f6b3a");
   c.fillStyle="#8a7f6c";DESK.forEach(([x,y,w,h])=>{rr(c,x,y,w,h,4)});c.fillStyle="#2c2f33";DESK.forEach(([x,y,w])=>{c.fillRect(x+w/2-10,y+6,20,12)});
   c.fillStyle="#4a4540";WL.forEach(([x,y,w,h])=>c.fillRect(x,y,w,h));
   DOORS.forEach(d=>{const s=doorState(d);if(s===2){c.fillStyle="#c0262d";c.fillRect(d[0],d[1],d[2],d[3])}else{c.fillStyle=s===1&&Math.sin(t*20)>0?"#f2c522":"rgba(242,197,34,.35)";c.fillRect(d[0]+5,d[1],6,d[3])}});
   P.forEach(p=>{if(p.out)return;c.fillStyle="rgba(0,0,0,.15)";c.beginPath();c.ellipse(p.x,p.y+8,10,4,0,0,7);c.fill();c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,10,0,7);c.fill();c.fillStyle="#2b241f";c.beginPath();c.arc(p.x,p.y-2,5.5,0,7);c.fill();
    if(!p.f){txt(c,"!",p.x+12,p.y-10,16,"#c0262d");if(p.lock>0){c.strokeStyle="#2f6b3a";c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,15,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,p.lock/.45));c.stroke()}}});
   c.fillStyle="rgba(242,197,34,.18)";c.beginPath();c.arc(me.x,me.y,55,0,7);c.fill();
   c.fillStyle="#f2c522";c.beginPath();c.arc(me.x,me.y,12,0,7);c.fill();c.strokeStyle="#1d1b18";c.lineWidth=2;c.stroke();txt(c,"Vous",me.x,me.y-18,12,"#1d1b18");
   pops=pops.filter(o=>(o.t-=dt)>0);pops.forEach(o=>txt(c,o.s,o.x,o.y-(1-o.t)*20,13,"#2f6b3a"));
   c.fillStyle="rgba(29,27,24,.8)";rr(c,W/2-150,14,300,28,8);txt(c,`Évacués : ${saved}/9 · ${Math.max(0,Math.ceil(T-Math.max(t,0)))} s`,W/2,34,16,"#fff");
   if(t<0)txt(c,`Alarme dans ${Math.ceil(-t)}…`,W/2,H/2,34,"#c0262d");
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
   <div class="gifts">${GIFTS.map(g=>`<button data-i="${g.i}" ${phase==="done"||(g.open&&(g.owner==="Vous"||g.steals>=2))?"disabled":""} style="--c:${g.c}" class="${g.open?"opened":""}">${g.open?`<b>${g.n}</b><small>chez ${g.owner==="Vous"?"vous":g.owner}${g.steals>=2?" · gelé":g.steals?` · volé ${g.steals}/2`:""}</small>`:`<span class="ribbon"></span><small>« ${g.h} »</small>`}</button>`).join("")}</div>
   ${phase==="final"?`<button class="btn" id="keep">Je garde mon cadeau</button>`:""}</div>`;
   el.querySelectorAll(".gifts button").forEach(b=>b.addEventListener("click",()=>pick(+b.dataset.i)));
   el.querySelector("#keep")?.addEventListener("click",finish)};
  const pick=i=>{const g=GIFTS[i];
   if(phase==="play"){if(g.open){const [v,ng]=steal("Vous",g);log=`Vous volez « ${g.n} » à ${v}. ${v} ouvre : ${ng.n}.`}else{openNew("Vous");log=`Vous ouvrez : ${g.n}.`}turn++;advance()}
   else if(phase==="final"&&g.open){const mine=held("Vous"),other=g.owner;mine.owner=other;g.owner="Vous";log=`Vous échangez avec ${other}.`;finish()}};
  const finish=()=>{phase="done";draw();const m=held("Vous");end(m.v,`Vous repartez avec ${m.n}.${m.v===9?" Pam fait la tête, Jim regarde la caméra.":m.v===1?" Phyllis est ravie que quelqu'un l'aime.":""}`)};
  log="Kevin commence. "+ai("Kevin");turn=1;draw()}};

/* ---------- Le bureau emballé : façon « 1, 2, 3, soleil » ---------- */
const farce={t:"Le bureau emballé",ep:"Mise en situation · esprit de Noël",
 how:"Emballez en papier cadeau le bureau de trois collègues pendant qu'ils ont le dos tourné. Maintenez Espace (ou le doigt sur l'écran) pour emballer. Relâchez dès que le collègue s'apprête à se retourner : sa chaise grince et un « ? » apparaît. Trois fois pris, et c'est fini.",
 keys:[["Emballer (maintenir)"," "]],
 start(c,io,end){
  const D=[{n:"Bernard, de la compta",shirt:"#9bb7d4",hair:"#8a8a8a",back:[1.6,3.4],tell:.62,look:[1.1,1.6],fake:0,rate:.26},
   {n:"Sylvie, de l'accueil",shirt:"#d98aa0",hair:"#5a3520",back:[1.1,2.8],tell:.5,look:[1,1.5],fake:.25,rate:.24},
   {n:"Marc, des ventes",shirt:"#7fae7a",hair:"#2b241f",back:[.8,2.2],tell:.4,look:[.9,1.4],fake:.35,rate:.22}];
  const CAUGHT=["Hé ! Qu'est-ce que tu fabriques ?","C'est du papier cadeau, ça ?","Je t'ai vu. Je note.","Tu crois que je ne t'entends pas ?"];
  let d=0,prog=0,strikes=0,st="back",timer=1.5,fake=false,t=0,msg="",msgT=0,over=false,shake=0,wrapped=0,pause=1.2,hold=0;
  const rnd=([a,b])=>a+Math.random()*(b-a);
  const next=()=>{const o=D[d];if(st==="back"){fake=Math.random()<o.fake;st="tell";timer=o.tell}
   else if(st==="tell"){if(fake){st="back";timer=rnd(o.back)}else{st="look";timer=rnd(o.look)}}
   else{st="back";timer=rnd(o.back)}};
  const finish=why=>{if(over)return;over=true;const sc=Math.min(9,wrapped*3+(wrapped<3?Math.floor(prog*3):0));
   setTimeout(()=>end(sc,why),1100)};
  io.loop(dt=>{t+=dt;const o=D[d];const h=io.down(" ")&&!over&&pause<=0;hold=h?hold+dt:0;
   if(!over){if(pause>0)pause-=dt;else{timer-=dt;if(timer<=0)next();
    if(h)prog+=o.rate*dt;
    if(h&&st==="look"){strikes++;prog=Math.max(0,prog-.25);shake=.4;msg=CAUGHT[(strikes+d)%CAUGHT.length];msgT=1.5;st="back";timer=rnd(o.back)+.8;pause=1;
     if(strikes>=3)finish(`Pris trois fois. ${wrapped} bureau${wrapped>1?"x":""} emballé${wrapped>1?"s":""}. Le comité de recrutement salue l'audace.`)}
    if(prog>=1){prog=1;wrapped++;msg="Emballé ! Joli nœud.";msgT=1.4;
     if(d===2)finish(`Les trois bureaux sont emballés sans vous faire prendre. Le comité de recrutement applaudit discrètement.`);
     else{d++;prog=0;st="back";timer=rnd(D[d].back);pause=1.4}}}}
   if(t>75&&!over)finish(`Le temps est écoulé. ${wrapped} bureau${wrapped>1?"x":""} emballé${wrapped>1?"s":""}.`);
   /* décor */
   const sx=shake>0?(Math.random()-.5)*10:0;shake-=dt;c.save();c.translate(sx,0);
   c.fillStyle="#e7e1d1";c.fillRect(-10,0,W+20,H);c.fillStyle="#d6cdb7";c.fillRect(-10,0,W+20,40);
   c.fillStyle="#c8d6e2";c.fillRect(80,70,150,100);c.fillRect(250,70,150,100);c.fillStyle="#fff";c.fillRect(153,70,4,100);c.fillRect(323,70,4,100);
   c.fillStyle="#7d8a99";c.fillRect(-10,380,W+20,80);
   /* guirlande */
   for(let k=0;k<14;k++){c.fillStyle=["#e23b3b","#f2c522","#3fae5b","#3aa0e8"][k%4];c.beginPath();c.arc(30+k*58,48+Math.sin(k)*6,6,0,7);c.fill()}
   /* bureau du collègue */
   const bx=440,by=290;
   c.fillStyle="#8a6a48";c.fillRect(bx,by,260,16);c.fillRect(bx+10,by+16,14,74);c.fillRect(bx+236,by+16,14,74);c.fillStyle="#755a3c";c.fillRect(bx+150,by+16,90,70);
   c.fillStyle="#2c2f33";c.fillRect(bx+150,by-84,96,70);c.fillStyle="#5a8fb3";c.fillRect(bx+156,by-78,84,58);c.fillStyle="#2c2f33";c.fillRect(bx+190,by-14,16,14);
   c.fillStyle="#f4f4f4";c.fillRect(bx+30,by-10,40,10);c.fillStyle="#c0262d";c.fillRect(bx+90,by-26,22,26);
   /* papier cadeau qui recouvre le bureau de gauche à droite */
   if(prog>0){const ww=262*prog;c.save();c.beginPath();c.rect(bx-1,by-90,ww,200);c.clip();
    c.fillStyle="#b3202a";c.fillRect(bx-1,by-1,262,18);c.fillRect(bx+148,by-86,100,74);c.fillRect(bx+88,by-28,26,28);c.fillRect(bx+28,by-12,44,12);c.fillRect(bx+8,by+16,18,74);c.fillRect(bx+234,by+16,18,74);c.fillRect(bx+148,by+16,94,70);
    c.strokeStyle="#f2c522";c.lineWidth=3;for(let k=-10;k<30;k++){c.beginPath();c.moveTo(bx+k*16,by-90);c.lineTo(bx+k*16+120,by+110);c.stroke()}
    c.fillStyle="#2f6b3a";c.fillRect(bx+192,by-86,8,172);c.restore()}
   if(wrapped>d||prog>=1){c.fillStyle="#2f6b3a";c.beginPath();c.ellipse(bx+184,by-92,16,9,-.5,0,7);c.ellipse(bx+212,by-92,16,9,.5,0,7);c.fill()}
   /* le collègue, assis face à son écran */
   const look=st==="look",tell=st==="tell";const cx=bx+120,cy=by+60;
   c.fillStyle="#3c3c3c";c.fillRect(cx-26,cy-30,8,60);c.fillRect(cx-30,cy+20,50,8);c.fillRect(cx-6,cy+28,6,30);
   c.save();c.translate(cx,cy);if(tell)c.rotate(Math.sin(t*40)*.03);
   c.fillStyle="#2d3440";c.fillRect(-12,-10,40,14);
   c.fillStyle=o.shirt;rr(c,-20,-74,40,66,12);
   c.fillStyle="#e9c4a0";c.beginPath();c.arc(0,-92,17,0,7);c.fill();c.fillStyle=o.hair;
   if(look){c.beginPath();c.arc(0,-98,17,Math.PI*1.05,Math.PI*1.95);c.fill();c.fillStyle="#222";c.fillRect(-9,-94,4,4);c.fillRect(5,-94,4,4);c.fillRect(-6,-82,12,3)}
   else{c.beginPath();c.arc(-4,-94,16,Math.PI*.6,Math.PI*1.9);c.fill();if(!tell){c.fillStyle="#e9c4a0";rr(c,14,-56+Math.sin(t*18)*2,24,8,4)}}
   c.restore();
   if(tell){txt(c,"?",cx+26,cy-120,40,"#c0262d");txt(c,"grince…",cx-50,cy-118,14,"#5b554b")}
   if(look){c.fillStyle="#fff";rr(c,cx-150,cy-190,170,44,10);txt(c,"…",cx-65,cy-160,26,"#1d1b18")}
   txt(c,o.n,bx+130,by+120,15,"#fff");
   /* vous, avec le rouleau */
   const px=330,py=380;person(c,px,py,{shirt:"#f4f4f4",tie:"#c0262d"});
   if(h){c.fillStyle="#b3202a";c.save();c.translate(px+30,py-90);c.rotate(Math.sin(t*14)*.4);rr(c,-6,-6,60,14,6);c.restore()}
   else{c.fillStyle="#b3202a";rr(c,px+12,py-70,14,44,6);if(look||tell)txt(c,"♪",px-30,py-150+Math.sin(t*6)*4,24,"#2b4c9b")}
   c.restore();
   /* interface */
   c.fillStyle="rgba(0,0,0,.55)";rr(c,20,14,260,28,8);c.fillStyle="#f2c522";rr(c,24,18,252*prog,20,6);txt(c,`Bureau ${d+1}/3`,150,34,14,"#fff");
   for(let k=0;k<3;k++){c.fillStyle=k<strikes?"#c0262d":"rgba(0,0,0,.25)";c.beginPath();c.arc(W-90+k*30,28,10,0,7);c.fill()}txt(c,"Pris :",W-112,33,14,"#1d1b18","right");
   if(pause>0&&!over&&!msgT)txt(c,"Préparez-vous…",W/2,120,28,"#1d1b18");
   if(msgT>0){msgT-=dt;c.fillStyle="rgba(29,27,24,.85)";rr(c,W/2-230,92,460,46,10);txt(c,msg,W/2,123,22,"#fff")}
  })}};

/* ---------- Le duel de vente contre l'IA ---------- */
const vente={t:"Duel de vente contre l'IA",ep:"Épreuve finale · le téléphone sonne",
 how:"Le siège a installé ORDO-PAPIER 3000, un logiciel qui vend du papier tout seul. Prouvez qu'un humain vend mieux. Pour chaque client : choisissez le bon papier, puis le bon ton. Enchaîner les bonnes ventes rapporte des bonus. La machine vend sans arrêt, mais elle n'a aucun tact. 75 secondes. Au clavier : touches 1 à 4.",
 dom(el,end){
  const PAP=["Ramette standard 80 g","Papier recyclé","Papier épais 160 g","Papier photo brillant"],TON=["Direct","Chaleureux","Technique"];
  const CL=[["Cabinet d'avocats","pressé","Il nous faut vingt cartons. Pour hier.",0,0,0],
   ["Association écologiste","méfiante","Votre papier, il vient d'où, au juste ?",1,2,0],
   ["Mairie, marché de Noël","organisée","Des affiches solides, qui ne gondolent pas sous le givre.",2,2,0],
   ["Photographe de mariage","ému","Les tirages d'un couple… c'est important pour moi.",3,1,1],
   ["Directrice d'école maternelle","débordée","Les enfants font leurs cartes de vœux demain matin !",2,1,0],
   ["Imprimerie Lemaire","pointilleux","Grammage, opacité, blancheur : je veux des chiffres.",0,2,0],
   ["Pompes funèbres","voix basse","C'est pour des faire-part… avec délicatesse, s'il vous plaît.",2,1,1],
   ["Jeune entreprise","très pressée","Du papier. Vite. Le moins cher.",0,0,0],
   ["Une grand-mère","nostalgique","C'est pour l'album photo des petits-enfants, vous voyez ?",3,1,1],
   ["Épicerie bio","convaincue","On veut afficher qu'on est zéro déchet.",1,0,0],
   ["Agence de publicité","exigeante","Un rendu brillant pour la plaquette d'un gros client.",3,2,0],
   ["Clinique vétérinaire","paniquée","Notre imprimante a tout mangé, on n'a plus rien !",0,1,1],
   ["Lycée professionnel","budget serré","On a peu d'argent, mais on veut faire les choses bien pour la planète.",1,1,0],
   ["Club de scrabble","tatillon","Il nous faut des feuilles de score qui ne se déchirent pas.",2,2,0]];
  const AIL=["ORDO-PAPIER 3000 vend {n} ramettes à un garage.","ORDO-PAPIER 3000 vend {n} ramettes à une banque.","ORDO-PAPIER 3000 relance un client à 3 h du matin. {n} ramettes.","ORDO-PAPIER 3000 envoie 400 courriels. {n} ramettes."];
  const AIF=["ORDO-PAPIER 3000 propose une « offre funèbre -20 % ». Le client raccroche.","ORDO-PAPIER 3000 répond « ÉMOTION NON RECONNUE ». Raté.","ORDO-PAPIER 3000 récite les conditions générales. Le client pleure. Pas de vente."];
  const T=75;let me=0,ai=0,t0=performance.now(),cur=null,pap=-1,streak=0,feed="Le téléphone sonne…",aiFeed="ORDO-PAPIER 3000 démarre. Bip.",over=false,raf=0,lastAi=0,aiAcc=0,order=[],flash="";
  const now=()=>(performance.now()-t0)/1000;
  const nextClient=()=>{if(!order.length)order=CL.map((_,i)=>i).sort(()=>Math.random()-.5);const k=order.pop();cur={c:CL[k],q:3+Math.floor(Math.random()*5),t:now()};pap=-1;draw()};
  const resolve=(p,tn)=>{const [,,,P,Tn,tact]=cur.c;let gain=0,msg;
   if(p===P&&tn===Tn){streak++;gain=cur.q+Math.min(streak-1,4);msg=`Vendu ! ${gain} ramettes${streak>1?` (série ×${streak})`:""}.`;flash="ok"}
   else if(p===P){streak=0;gain=Math.floor(cur.q/2);msg=`Bon papier, mauvais ton. Le client prend ${gain} ramette${gain>1?"s":""} du bout des lèvres.`;flash="half"}
   else{streak=0;msg=tact?"Le client raccroche, vexé.":"Ce n'est pas ce qu'il cherchait. Pas de vente.";flash="ko"}
   me+=gain;feed=msg;cur=null;draw();setTimeout(()=>{if(!over)nextClient()},550)};
  const pick=i=>{if(!cur||over)return;if(pap<0){if(i<4){pap=i;draw()}}else if(i<3)resolve(pap,i)};
  const key=e=>{const n=+e.key;if(n>=1&&n<=4){e.preventDefault();pick(n-1)}};addEventListener("keydown",key);
  const tick=()=>{if(over)return;const tt=now();
   if(cur&&tt-cur.t>8){streak=0;feed="Trop lent : le client a raccroché.";flash="ko";cur=null;draw();setTimeout(()=>{if(!over)nextClient()},500)}
   const rate=1.1+(me>ai+5?.75:0)+(tt>T-15?.5:0),tact=cur&&cur.c[5];
   if(tt-lastAi>2.6){lastAi=tt;if(tact&&Math.random()<.8){aiFeed=AIF[Math.floor(Math.random()*AIF.length)]}else{const n=Math.round(rate*2.6+Math.random()*2-1);ai+=n;aiFeed=AIL[Math.floor(Math.random()*AIL.length)].replace("{n}",n)}scores()}
   const tl=el.querySelector(".vtime");if(tl)tl.textContent=Math.max(0,Math.ceil(T-tt))+" s";
   const cb=el.querySelector(".vclk i");if(cb&&cur)cb.style.width=Math.max(0,100-(tt-cur.t)/8*100)+"%";
   if(tt>=T){over=true;removeEventListener("keydown",key);cur=null;draw();const win=me>ai,sc=win?9:Math.max(0,Math.min(8,Math.round(9*me/Math.max(1,ai))));
    end(sc,win?`${me} ramettes contre ${ai}. L'humain l'emporte. ORDO-PAPIER 3000 est reconverti en presse-papier.`:`${me} ramettes contre ${ai} pour la machine. Le comité note « bon relationnel, à muscler ».`);return}
   raf=requestAnimationFrame(tick)};
  const scores=()=>{const max=Math.max(60,me,ai)*1.15,q=x=>el.querySelector(x);if(!q(".vscore"))return;
   q(".vscore .me i").style.width=me/max*100+"%";q(".vscore .ai i").style.width=ai/max*100+"%";q(".vscore .me em").textContent=me;q(".vscore .ai em").textContent=ai;q(".vai").textContent=aiFeed};
  let shown=null;
  const draw=()=>{const max=Math.max(60,me,ai)*1.15,fresh=cur&&cur!==shown;shown=cur;
   el.innerHTML=`<div class="vente">
   <div class="vscore"><div class="me"><b>Vous</b><span class="vbar"><i style="width:${me/max*100}%"></i></span><em>${me}</em></div><div class="ai"><b>ORDO-PAPIER 3000</b><span class="vbar"><i style="width:${ai/max*100}%"></i></span><em>${ai}</em></div><span class="vtime">${Math.max(0,Math.ceil(T-now()))} s</span></div>
   <p class="vfeed ${flash}">${feed}</p>
   ${cur?`<div class="vcall${fresh?" ring":""}"><p class="vwho">📞 ${cur.c[0]} <small>${cur.c[1]}${streak>1?` · série ×${streak}`:""}</small></p><p class="vq">« ${cur.c[2]} »</p><div class="vclk"><i></i></div>
    <p class="vstep">${pap<0?"1. Quel papier ?":`2. Quel ton ? <small>(${PAP[pap]})</small>`}</p>
    <div class="vopts n${pap<0?4:3}">${(pap<0?PAP:TON).map((o,i)=>`<button data-i="${i}"><kbd>${i+1}</kbd>${o}</button>`).join("")}</div></div>`:`<div class="vcall idle"><p>${over?"Fin de la journée.":"…"}</p></div>`}
   <p class="vai">${aiFeed}</p></div>`;
   el.querySelectorAll(".vopts button").forEach(b=>b.addEventListener("click",()=>pick(+b.dataset.i)))};
  draw();setTimeout(()=>{t0=performance.now();lastAi=0;nextClient();raf=requestAnimationFrame(tick)},900);
  return ()=>{over=true;cancelAnimationFrame(raf);removeEventListener("keydown",key)}}};

/* ---------- 7. Le logo DVD ---------- */
const dvd={t:"Le logo DVD",ep:"Salle de réunion · le moment le plus attendu",
 how:"Tout le bureau retient son souffle : le logo va-t-il toucher le coin ? Visez avec ← et → (ou les boutons) : la ligne pointillée montre ses deux premiers rebonds. Lancez avec Espace. Il a quatre rebonds pour atteindre un coin. 3 essais, et un « presque » rapporte quand même un point.",
 keys:[["← Viser","ArrowLeft"],["Lancer"," "],["Viser →","ArrowRight"]],
 start(c,io,end){const TV={x:120,y:50,w:560,h:320},LW=70,LH=36,COL=["#e23b3b","#3aa0e8","#3fae5b","#f2c522","#b06ad9"];
  let tries=0,hits=0,near=0,nearT=false,state="aim",ang=-.6,o,ci=0,bounces=0,msg="",msgT=0,wait=0;const SPD=320;
  const reset=()=>{o={x:TV.x+60+Math.random()*(TV.w-200),y:TV.y+60+Math.random()*(TV.h-140)};state="aim";bounces=0;nearT=false};reset();
  const path=()=>{let x=o.x,y=o.y,vx=Math.cos(ang),vy=Math.sin(ang),pts=[[x,y]],b=0;for(let k=0;k<2000&&b<2;k++){x+=vx*2;y+=vy*2;let h=false;
    if(x<TV.x||x+LW>TV.x+TV.w){vx*=-1;x=clamp(x,TV.x,TV.x+TV.w-LW);h=true}if(y<TV.y||y+LH>TV.y+TV.h){vy*=-1;y=clamp(y,TV.y,TV.y+TV.h-LH);h=true}if(h){b++;pts.push([x,y])}}pts.push([x,y]);return pts};
  io.press(k=>{if(k===" "&&state==="aim"){state="fly";o.vx=Math.cos(ang)*SPD;o.vy=Math.sin(ang)*SPD}});
  io.loop(dt=>{if(state==="aim"){if(io.down("ArrowLeft"))ang-=.9*dt;if(io.down("ArrowRight"))ang+=.9*dt;}
   if(state==="fly"){o.x+=o.vx*dt;o.y+=o.vy*dt;let hx=false,hy=false;
    if(o.x<TV.x){o.x=TV.x;o.vx*=-1;hx=true}if(o.x+LW>TV.x+TV.w){o.x=TV.x+TV.w-LW;o.vx*=-1;hx=true}
    if(o.y<TV.y){o.y=TV.y;o.vy*=-1;hy=true}if(o.y+LH>TV.y+TV.h){o.y=TV.y+TV.h-LH;o.vy*=-1;hy=true}
    if(hx||hy){ci++;const dX=Math.min(o.x-TV.x,TV.x+TV.w-LW-o.x),dY=Math.min(o.y-TV.y,TV.y+TV.h-LH-o.y),nearX=dX<26,nearY=dY<26;if(!(nearX&&nearY)&&!nearT&&dX<60&&dY<60){nearT=true;near++;msg="Presque ! Tout le bureau se lève.";msgT=1.2}
     if(nearX&&nearY){hits++;msg="LE COIN ! Tout le bureau hurle.";msgT=2;state="next";wait=2}
     else if(++bounces>=4){msg=["Raté de peu. Kevin pleure.","Pas de coin. Michael fait semblant de s'en ficher.","Oscar : « Statistiquement, c'était improbable. »"][tries%3];msgT=1.6;state="next";wait=1.6}}}
   if(state==="next"&&(wait-=dt)<0){tries++;if(tries>=3){state="done";end(Math.min(9,hits*3+near),`${hits} coin${hits>1?"s":""} touché${hits>1?"s":""} sur 3 essais${near?`, et ${near} « presque »`:""}.`)}else reset()}
   c.fillStyle="#3b3f45";c.fillRect(0,0,W,H);c.fillStyle="#222";rr(c,TV.x-18,TV.y-18,TV.w+36,TV.h+36,14);c.fillStyle="#05060a";c.fillRect(TV.x,TV.y,TV.w,TV.h);
   c.fillStyle="#6b4f35";c.fillRect(0,405,W,45);
   ["#cfe0f0","#e9d36a","#b9c9e8","#7a3f8f","#f4f4f4"].forEach((col,k)=>{c.fillStyle=col;c.beginPath();c.arc(110+k*145,450,40,Math.PI,0);c.fill();c.fillStyle="#2b241f";c.beginPath();c.arc(110+k*145,398,18,0,7);c.fill()});
   c.fillStyle=COL[ci%5];rr(c,o.x,o.y,LW,LH,18);c.font='800 20px "Work Sans",sans-serif';c.fillStyle="#05060a";c.textAlign="center";c.fillText("DVD",o.x+LW/2,o.y+25);
   if(state==="aim"){const pp=path();c.strokeStyle="rgba(255,255,255,.55)";c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();pp.forEach(([x,y],k)=>k?c.lineTo(x+LW/2,y+LH/2):c.moveTo(x+LW/2,y+LH/2));c.stroke();c.setLineDash([]);c.strokeStyle="rgba(242,197,34,.6)";c.lineWidth=2;[[TV.x,TV.y],[TV.x+TV.w,TV.y],[TV.x,TV.y+TV.h],[TV.x+TV.w,TV.y+TV.h]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,30,0,7);c.stroke()})}
   txt(c,`Essai ${Math.min(tries+1,3)}/3 · Coins : ${hits}`,W-20,30,18,"#fff","right");if(state==="fly")txt(c,`Rebonds : ${bounces}/4`,20,30,18,"#fff","left");
   if(msgT>0){msgT-=dt;txt(c,msg,W/2,TV.y+TV.h/2,26,"#fff")}
  })}};

const G={basket,swap,dvd,farce,evac,vente,flonk,pretzel};

/* cadre commun */
const mount=(el,key,fin)=>{const g=G[key];
 el.innerHTML=`<div class="mj"><p class="mjep">${g.ep}</p><h3>${g.t}</h3><p class="mjhow">${g.how}</p>
 <div class="mjscreen${g.dom?" dom":""}">${g.dom?`<div class="mjdom"></div>`:`<canvas width="${W}" height="${H}" tabindex="0" aria-label="${g.t}"></canvas>`}
 <div class="mjover" id="mjstart"><button class="btn alt">▶ Jouer</button></div></div>
 <div class="mjkeys">${(g.keys||[]).map(([l,k])=>`<button class="btn" data-k="${k}">${l}</button>`).join("")}</div>
 <div class="mjres" hidden></div></div>`;
 if(g.dom){let done=false,clean=null;el.querySelector("#mjstart button").addEventListener("click",()=>{el.querySelector("#mjstart").remove();clean=g.dom(el.querySelector(".mjdom"),(score,msg)=>{if(done)return;done=true;const r=el.querySelector(".mjres");r.hidden=false;r.innerHTML=`<p><b>+${score} Schrute Buck${score>1?"s":""}</b> ${msg}</p><button class="btn">Continuer →</button>`;const b=r.querySelector("button");b.addEventListener("click",()=>fin(score));b.focus({preventScroll:true})})});return ()=>{if(typeof clean==="function")clean()}}
 const cv=el.querySelector("canvas"),c=cv.getContext("2d"),held=new Set(),ptr={x:0,y:0,active:false};let raf=0,last=0,step=null,onPress=null,alive=true;
 const kd=e=>{const k=e.key;if([" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k)&&document.activeElement?.tagName!=="INPUT")e.preventDefault();if(!held.has(k)&&onPress)onPress(k);held.add(k)};
 const ku=e=>held.delete(e.key);
 addEventListener("keydown",kd);addEventListener("keyup",ku);
 const pos=e=>{const r=cv.getBoundingClientRect();ptr.x=(e.clientX-r.left)/r.width*W;ptr.y=(e.clientY-r.top)/r.height*H};const hov=key==="pretzel"||g.hover;
 cv.addEventListener("pointerdown",e=>{pos(e);if(g.taps){const k=ptr.x<W/2?"ArrowLeft":"ArrowRight";if(onPress)onPress(k);return}ptr.active=true;held.add(" ");cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",e=>{pos(e);if(e.pointerType==="mouse"&&hov)ptr.active=true});cv.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse"&&g.hover)ptr.active=false});
 const up=e=>{held.delete(" ");if(!hov||e.pointerType!=="mouse")ptr.active=false};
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
