/* Épreuves en 3D (Three.js, embarqué dans js/vendor/three-bundle.js).
   JEUX3D.boulettes(conteneur, fin) lance la bataille de boulettes et renvoie une fonction d'arrêt.
   fin(score 0..9, message) est appelé à la fin de la manche.
   Tout est généré ici : textures peintes sur canvas, personnages en volumes simples, sons synthétisés. */
const JEUX3D=(()=>{
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

/* ---------- WebGL disponible ? ---------- */
const webgl=()=>{try{const c=document.createElement("canvas");return !!(window.WebGLRenderingContext&&(c.getContext("webgl2")||c.getContext("webgl")))}catch(e){return false}};
const mobile=()=>matchMedia("(pointer:coarse)").matches||Math.min(screen.width,screen.height)<700;

/* ---------- sons ---------- */
let AC=null;const ac=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==="suspended")AC.resume();return AC};
const tone=(f,d=.12,type="square",v=.12,f2=null,delay=0)=>{const a=ac();if(!a)return;const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)};
const noise=(d=.15,v=.2,f=1200,q=.8,delay=0)=>{const a=ac();if(!a)return;const t=a.currentTime+delay,n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let k=0;k<n;k++)x[k]=(Math.random()*2-1)*Math.pow(1-k/n,1.5);
 const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=b;fl.type="bandpass";fl.frequency.value=f;fl.Q.value=q;g.gain.value=v;s.connect(fl).connect(g).connect(a.destination);s.start(t)};
const SFX={throw:()=>{noise(.16,.22,1800,.5);tone(500,.12,"sine",.04,900)},hit:()=>{tone(170,.16,"sine",.4,55);noise(.1,.3,1100,.6)},ouch:()=>{noise(.3,.35,600,.4);tone(140,.25,"sawtooth",.1,60)},
 thud:()=>{tone(85,.14,"sine",.35,45);noise(.07,.2,350)},duck:()=>noise(.12,.12,600,.6),warn:()=>tone(980,.07,"square",.05),block:()=>{tone(620,.08,"square",.08);tone(410,.1,"square",.06,null,.05)},
 big:()=>{tone(65,.5,"sine",.5,35);noise(.45,.4,500,.35)},ready:()=>[660,880,1320].forEach((f,k)=>tone(f,.1,"square",.07,null,k*.07)),
 win:()=>[523,659,784,1046,1318].forEach((f,k)=>tone(f,.18,"square",.07,null,k*.1)),wave:()=>[392,523].forEach((f,k)=>tone(f,.2,"triangle",.12,null,k*.12))};

/* ---------- textures peintes ---------- */
const cnv=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);return c};
const speckle=(g,w,h,n,cols,s=1.5)=>{for(let k=0;k<n;k++){g.fillStyle=cols[k%cols.length];g.globalAlpha=Math.random()*.5+.2;g.fillRect(Math.random()*w,Math.random()*h,s,s)}g.globalAlpha=1};
const TEX={
 carpet:()=>cnv(512,512,(g,w,h)=>{g.fillStyle="#4b5866";g.fillRect(0,0,w,h);speckle(g,w,h,26000,["#3c4753","#5a6876","#45515e","#66737f"],2);
  g.strokeStyle="rgba(0,0,0,.10)";g.lineWidth=2;for(let k=0;k<=4;k++){g.beginPath();g.moveTo(k*128,0);g.lineTo(k*128,h);g.moveTo(0,k*128);g.lineTo(w,k*128);g.stroke()}}),
 wood:()=>cnv(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#9a7048");gr.addColorStop(1,"#8a6240");g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<90;k++){g.strokeStyle=`rgba(${60+Math.random()*30},${35+Math.random()*20},15,${.08+Math.random()*.15})`;g.lineWidth=1+Math.random()*2;g.beginPath();const y=Math.random()*h;g.moveTo(0,y);for(let x=0;x<=w;x+=32)g.lineTo(x,y+Math.sin(x*.02+k)*4+Math.random()*2);g.stroke()}
  speckle(g,w,h,3000,["#6e4c2e","#b08458"],1)}),
 wall:()=>cnv(512,512,(g,w,h)=>{g.fillStyle="#d9d1c0";g.fillRect(0,0,w,h);speckle(g,w,h,20000,["#cfc6b3","#e3dccd","#c8bfac"],2)}),
 ceiling:()=>cnv(512,512,(g,w,h)=>{g.fillStyle="#e8e5dc";g.fillRect(0,0,w,h);speckle(g,w,h,14000,["#d9d5ca","#f2efe8"],2);g.strokeStyle="#b9b4a8";g.lineWidth=6;g.strokeRect(0,0,w,h);g.strokeRect(w/2,0,0,h);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()}),
 metal:()=>cnv(256,256,(g,w,h)=>{g.fillStyle="#8d959e";g.fillRect(0,0,w,h);for(let k=0;k<400;k++){g.strokeStyle=`rgba(255,255,255,${Math.random()*.06})`;g.beginPath();const y=Math.random()*h;g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}),
 paper:()=>cnv(256,256,(g,w,h)=>{g.fillStyle="#f7f5ee";g.fillRect(0,0,w,h);for(let k=0;k<26;k++){g.strokeStyle=`rgba(120,110,90,${rnd(.08,.22)})`;g.lineWidth=rnd(.5,1.6);g.beginPath();g.moveTo(Math.random()*w,Math.random()*h);g.lineTo(Math.random()*w,Math.random()*h);g.stroke()}
  g.strokeStyle="rgba(90,120,190,.35)";g.lineWidth=1;for(let y=20;y<h;y+=18){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}),
 city:()=>cnv(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#1b2140");gr.addColorStop(.55,"#6a4a6e");gr.addColorStop(.8,"#e0875a");gr.addColorStop(1,"#f3b46a");g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<26;k++){const bw=rnd(20,50),bh=rnd(40,140),x=Math.random()*w;g.fillStyle=`rgb(${30+k%3*6},${28+k%4*5},${44})`;g.fillRect(x,h-bh,bw,bh);for(let y=h-bh+6;y<h-6;y+=10)for(let xx=x+4;xx<x+bw-4;xx+=8)if(Math.random()<.35){g.fillStyle=Math.random()<.8?"#ffd58a":"#9fd0ff";g.fillRect(xx,y,3,4)}}
  g.fillStyle="#fff";for(let k=0;k<30;k++)g.fillRect(Math.random()*w,Math.random()*h*.5,1.2,1.2)}),
 screen:(c1,c2)=>cnv(256,160,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle="rgba(255,255,255,.55)";for(let y=18;y<h-10;y+=14)g.fillRect(14,y,rnd(60,200),5);g.fillStyle="rgba(255,255,255,.9)";g.fillRect(0,0,w,12)}),
 sign:(s,bg,fg,w=512,h=128,size=64)=>cnv(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=`900 ${size}px "Work Sans",Arial,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(s,w/2,h/2+4)}),
 bang:()=>cnv(128,128,(g)=>{g.fillStyle="#ff3b2f";g.beginPath();g.arc(64,64,56,0,7);g.fill();g.strokeStyle="#fff";g.lineWidth=8;g.stroke();g.fillStyle="#fff";g.font="900 88px Arial";g.textAlign="center";g.textBaseline="middle";g.fillText("!",64,70)})};

/* ---------- moteur commun d'une scène ---------- */
const stage=(host,{fov=60}={})=>{const T=window.THREE;
 const mob=mobile();let Q=mob?1:2; /* 2 = complet, 1 = allégé, 0 = minimal */
 const r=new T.WebGLRenderer({antialias:!mob,powerPreference:"high-performance"});
 r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.92;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 host.append(r.domElement);r.domElement.className="g3d";
 const scene=new T.Scene();const cam=new T.PerspectiveCamera(fov,16/9,.05,80);
 const pmrem=new T.PMREMGenerator(r);scene.environment=pmrem.fromScene(new T.RoomEnvironment(),.04).texture;scene.environmentIntensity=.28;
 const comp=new T.EffectComposer(r);comp.addPass(new T.RenderPass(scene,cam));
 const bloom=new T.UnrealBloomPass(new T.Vector2(800,450),.7,.45,.92);comp.addPass(bloom);comp.addPass(new T.OutputPass());
 const maxA=r.capabilities.getMaxAnisotropy();
 const tex=(c,rep=[1,1],srgb=true)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=Math.min(8,maxA);if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 const setQ=q=>{Q=q;const pr=Math.min(devicePixelRatio||1,q===2?2:q===1?1.25:.85);r.setPixelRatio(pr);bloom.enabled=q>0;r.shadowMap.enabled=q>0;resize();scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})};
 const resize=()=>{const w=host.clientWidth||800,h=Math.round(w*9/16);r.setSize(w,h,false);comp.setSize(w,h);r.domElement.style.width="100%";r.domElement.style.height="auto";cam.aspect=16/9;cam.updateProjectionMatrix()};
 const ro=new ResizeObserver(resize);ro.observe(host);
 /* réglage automatique : on mesure les images par seconde pendant les premières secondes */
 let fr=0,acc=0,checked=0;const perf=dt=>{if(checked>=2)return;fr++;acc+=dt;if(acc>2.2){const fps=fr/acc;fr=0;acc=0;checked++;if(fps<42&&Q>0)setQ(Q-1)}};
 setQ(Q);
 const render=()=>{if(Q>0)comp.render();else r.render(scene,cam)};
 const dispose=()=>{ro.disconnect();scene.traverse(o=>{o.geometry?.dispose?.();const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(mm=>{Object.values(mm).forEach(v=>v?.isTexture&&v.dispose());mm.dispose()})});comp.dispose?.();pmrem.dispose();r.dispose();r.forceContextLoss?.();r.domElement.remove()};
 return {T,r,scene,cam,tex,render,perf,dispose,get Q(){return Q},mob}};

/* ---------- petit mobilier ---------- */
const kit=(S)=>{const {T,tex,scene}=S;
 const M={wood:new T.MeshStandardMaterial({map:tex(TEX.wood(),[1,1]),roughness:.55}),
  carpet:new T.MeshStandardMaterial({map:tex(TEX.carpet(),[10,10]),roughness:.95}),
  wall:new T.MeshStandardMaterial({map:tex(TEX.wall(),[4,2]),roughness:.9,color:0xd8cfc0}),
  ceiling:new T.MeshStandardMaterial({map:tex(TEX.ceiling(),[8,8]),roughness:.9,color:0x9a968e}),
  metal:new T.MeshStandardMaterial({map:tex(TEX.metal(),[1,1]),roughness:.35,metalness:.6}),
  dark:new T.MeshStandardMaterial({color:0x2a2d31,roughness:.5,metalness:.2}),
  black:new T.MeshStandardMaterial({color:0x141518,roughness:.4}),
  paper:new T.MeshStandardMaterial({map:tex(TEX.paper(),[1,1]),roughness:.85}),
  white:new T.MeshStandardMaterial({color:0xf3f1ea,roughness:.7}),
  leaf:new T.MeshStandardMaterial({color:0x3e7d3a,roughness:.7}),pot:new T.MeshStandardMaterial({color:0xb5643a,roughness:.8})};
 const RB=(w,h,d,r=.02)=>new T.RoundedBoxGeometry(w,h,d,2,r);
 const mesh=(g,m,x=0,y=0,z=0,cast=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;return o};
 const desk=(x,z,rot=0,screenCols=["#2f5f8a","#6ab0d6"],laptop=false)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;
  g.add(mesh(RB(1.6,.05,.8,.015),M.wood,0,.76,0));g.add(mesh(RB(1.5,.62,.04),M.wood,0,.42,-.36));
  g.add(mesh(RB(.05,.74,.76),M.dark,-.76,.37,0));g.add(mesh(RB(.05,.74,.76),M.dark,.76,.37,0));
  const mon=new T.Group();mon.position.set(.5,.78,-.2);if(laptop){mon.position.set(.35,.78,-.05);mon.scale.setScalar(.62);mon.rotation.x=-.25}mon.add(mesh(RB(.56,.36,.04,.01),M.black,0,.3,0));
  const scr=new T.Mesh(new T.PlaneGeometry(.52,.32),new T.MeshStandardMaterial({map:tex(TEX.screen(...screenCols)),emissive:0xffffff,emissiveMap:tex(TEX.screen(...screenCols)),emissiveIntensity:.9,roughness:.3}));scr.position.set(0,.3,.022);mon.add(scr);
  if(laptop){mon.children.forEach(ch=>ch.position.y-=.12);mon.add(mesh(RB(.58,.025,.4,.01),M.black,0,0,.2))}else{mon.add(mesh(RB(.06,.14,.06),M.black,0,.07,0));mon.add(mesh(RB(.22,.02,.16),M.black,0,.01,0))}g.add(mon);
  g.add(mesh(RB(.42,.02,.14,.005),M.dark,-.15,.795,.05));
  for(let k=0;k<3;k++)g.add(mesh(new T.BoxGeometry(.3,.025,.21),M.paper,-.55,.8+k*.026,-.15+Math.random()*.02));
  const mug=mesh(new T.CylinderGeometry(.045,.04,.1,16),new T.MeshStandardMaterial({color:[0xc0262d,0x2b4c9b,0xf2c522,0x3fae5b][Math.floor(Math.random()*4)],roughness:.4}),-.1,.83,.2);g.add(mug);
  scene.add(g);return g};
 const plant=(x,z,s=1)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.add(mesh(new T.CylinderGeometry(.18,.14,.36,16),M.pot,0,.18,0));
  for(let k=0;k<9;k++){const l=mesh(new T.SphereGeometry(.16,8,6),M.leaf,Math.cos(k)*.12,.5+Math.random()*.35,Math.sin(k*1.7)*.12);l.scale.set(1,1.6,.5);l.rotation.set(rnd(-.5,.5),k,rnd(-.4,.4));g.add(l)}scene.add(g);return g};
 const cabinet=(x,z,h=1.3,rot=0)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;g.add(mesh(RB(.5,h,.6,.02),M.metal,0,h/2,0));
  const n=Math.round(h/.42);for(let k=0;k<n;k++){g.add(mesh(RB(.44,h/n-.04,.02,.005),M.metal,0,h/n*(k+.5),.31));g.add(mesh(RB(.14,.03,.03,.01),M.dark,0,h/n*(k+.5)+.08,.33))}scene.add(g);return g};
 const chair=(x,z,rot=0,col=0x2b2f36)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;const m=new T.MeshStandardMaterial({color:col,roughness:.7});
  g.add(mesh(RB(.48,.08,.46,.03),m,0,.48,0));g.add(mesh(RB(.46,.5,.06,.03),m,0,.78,-.22));g.add(mesh(new T.CylinderGeometry(.03,.03,.4,8),M.metal,0,.26,0));
  for(let k=0;k<5;k++){const leg=mesh(RB(.3,.03,.04,.01),M.dark,Math.cos(k*1.256)*.15,.05,Math.sin(k*1.256)*.15);leg.rotation.y=-k*1.256;g.add(leg)}scene.add(g);return g};
 /* guirlande : petites ampoules lumineuses le long d'une courbe */
 const garland=(a,b,n=26,sag=.35)=>{const cols=[0xff4d3d,0xffc93c,0x3fd16b,0x4aa8ff];const g=new T.Group();const geo=new T.SphereGeometry(.035,8,6);
  const pts=[];for(let k=0;k<=40;k++){const t=k/40;pts.push(new T.Vector3(lerp(a[0],b[0],t),lerp(a[1],b[1],t)-Math.sin(t*Math.PI)*sag,lerp(a[2],b[2],t)))}
  g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.006,4),M.leaf));
  const bulbs=[];for(let k=0;k<n;k++){const t=(k+.5)/n,m=new T.MeshStandardMaterial({color:cols[k%4],emissive:cols[k%4],emissiveIntensity:2.2});const s=new T.Mesh(geo,m);s.position.set(lerp(a[0],b[0],t),lerp(a[1],b[1],t)-Math.sin(t*Math.PI)*sag-.03,lerp(a[2],b[2],t));g.add(s);bulbs.push(m)}
  scene.add(g);return bulbs};
 return {M,RB,mesh,desk,plant,cabinet,chair,garland}};

/* ---------- collègues : volumes simples, articulés ---------- */
const colleague=(S,K,o)=>{const {T}=S;const g=new T.Group();
 const skin=new T.MeshStandardMaterial({color:o.skin||0xe9c4a0,roughness:.6}),shirt=new T.MeshStandardMaterial({color:o.shirt,roughness:.75}),hair=new T.MeshStandardMaterial({color:o.hair,roughness:.8});
 const body=K.mesh(new T.CapsuleGeometry(.26,.42,6,14),shirt,0,.62,0);body.scale.set(1,1,.72);g.add(body);
 if(o.tie)g.add(K.mesh(new T.BoxGeometry(.06,.3,.02),new T.MeshStandardMaterial({color:o.tie,roughness:.5}),0,.72,.19));
 const head=new T.Group();head.position.set(0,1.12,0);g.add(head);
 head.add(K.mesh(new T.SphereGeometry(.2,24,18),skin));
 const eyeM=new T.MeshStandardMaterial({color:0x1d1b18,roughness:.3});const eyes=[];[-.07,.07].forEach(x=>{const e=K.mesh(new T.SphereGeometry(.026,10,8),eyeM,x,.03,.18,false);head.add(e);eyes.push(e)});
 const mouth=K.mesh(new T.BoxGeometry(.08,.015,.01),eyeM,0,-.08,.19,false);head.add(mouth);
 const brow=[-.07,.07].map(x=>{const b=K.mesh(new T.BoxGeometry(.07,.016,.01),hair,x,.1,.19,false);head.add(b);return b});
 head.add(K.mesh(new T.SphereGeometry(.035,8,6),skin,0,-.01,.205,false));
 if(o.bald){const h=K.mesh(new T.SphereGeometry(.205,20,12,0,Math.PI*2,Math.PI*.55,Math.PI*.3),hair);head.add(h)}
 else{const h=K.mesh(new T.SphereGeometry(.215,22,14,0,Math.PI*2,0,Math.PI*.5),hair,0,.02,-.01);h.rotation.x=-.25;head.add(h)}
 if(o.long){const b=K.mesh(new T.CapsuleGeometry(.17,.22,4,10),hair,0,-.12,-.1);head.add(b)}
 if(o.bun)head.add(K.mesh(new T.SphereGeometry(.09,12,10),hair,0,.2,-.12));
 if(o.beard){const b=K.mesh(new T.SphereGeometry(.17,16,10,0,Math.PI*2,Math.PI*.55,Math.PI*.45),hair,0,-.02,.03);head.add(b)}
 if(o.glasses){const gm=new T.MeshStandardMaterial({color:0x111111,metalness:.4,roughness:.3});[-.075,.075].forEach(x=>{const r=new T.Mesh(new T.TorusGeometry(.045,.008,6,18),gm);r.position.set(x,.03,.2);head.add(r)});const br=new T.Mesh(new T.BoxGeometry(.06,.01,.01),gm);br.position.set(0,.04,.2);head.add(br)}
 const arm=s=>{const p=new T.Group();p.position.set(s*.3,.9,0);const a=K.mesh(new T.CapsuleGeometry(.07,.36,4,10),shirt,0,-.22,0);p.add(a);const h=K.mesh(new T.SphereGeometry(.075,12,10),skin,0,-.45,0);p.add(h);g.add(p);return {p,h}};
 const L=arm(-1),R=arm(1);L.p.rotation.z=-.15;R.p.rotation.z=.15;
 const ball=K.mesh(new T.IcosahedronGeometry(.08,1),K.M.paper,0,-.52,0);ball.visible=false;R.p.add(ball);
 let shield=null;if(o.boss){shield=new T.Group();shield.add(K.mesh(K.RB(.42,.56,.05,.02),new T.MeshStandardMaterial({color:0x2b4c9b,roughness:.4})));shield.add(K.mesh(new T.BoxGeometry(.3,.05,.01),K.M.white,0,.14,.03,false));shield.position.set(0,1.02,.32);shield.visible=false;g.add(shield)}
 return {g,head,eyes,mouth,brow,L,R,ball,shield,body}};

/* ---------- 1. Bataille de boulettes ---------- */
const boulettes=(host,fin)=>{
 const S=stage(host,{fov:58}),{T,scene,cam}=S,K=kit(S);
 /* lumière du soir */
 scene.background=new T.Color(0x14161c);scene.fog=new T.Fog(0x2b2233,7,19);
 scene.add(new T.HemisphereLight(0xcfd8ff,0x3a2c2a,.32));
 const sun=new T.DirectionalLight(0xff9a55,2.5);sun.position.set(-9,3.2,-1);sun.target.position.set(2,0,-2);scene.add(sun.target);sun.castShadow=true;sun.shadow.mapSize.set(S.mob?1024:2048,S.mob?1024:2048);
 Object.assign(sun.shadow.camera,{left:-9,right:9,top:6,bottom:-4,near:1,far:24});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;scene.add(sun);
 const neon=[];[[-2.2,-1],[2.2,-1],[-2.2,-5],[2.2,-5],[0,2.4]].forEach(([x,z])=>{const l=new T.PointLight(0xfff1dc,1.5,6.5,1.7);l.position.set(x,2.7,z);scene.add(l)});
 /* pièce */
 const R0={w:12,d:16,h:3};
 const floor=K.mesh(new T.PlaneGeometry(R0.w,R0.d),K.M.carpet,0,0,-2);floor.rotation.x=-Math.PI/2;scene.add(floor);
 const ceil=K.mesh(new T.PlaneGeometry(R0.w,R0.d),K.M.ceiling,0,R0.h,-2,false);ceil.rotation.x=Math.PI/2;scene.add(ceil);
 for(const [x,z] of [[-2.2,-1],[2.2,-1],[-2.2,-4.5],[2.2,-4.5],[0,2.4],[-2.2,-7.6],[2.2,-7.6]]){const p=K.mesh(new T.BoxGeometry(1.2,.03,.3),new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff6e8,emissiveIntensity:2.4}),x,R0.h-.02,z,false);scene.add(p)}
 const back=K.mesh(new T.PlaneGeometry(R0.w,R0.h),K.M.wall,0,R0.h/2,-10,false);scene.add(back);
 const right=K.mesh(new T.PlaneGeometry(R0.d,R0.h),K.M.wall,R0.w/2,R0.h/2,-2,false);right.rotation.y=-Math.PI/2;scene.add(right);
 /* mur gauche : grandes fenêtres sur la ville au coucher du soleil */
 const leftWall=new T.Group();scene.add(leftWall);
 const cityT=S.tex(TEX.city(),[1,1]);const cityM=new T.MeshBasicMaterial({map:cityT,toneMapped:false});
 for(let k=0;k<4;k++){const z=1-k*3.4;const win=new T.Mesh(new T.PlaneGeometry(2.6,1.5),cityM);win.position.set(-R0.w/2+.01,1.65,z);win.rotation.y=Math.PI/2;scene.add(win);
  const fr=K.mesh(new T.BoxGeometry(.08,1.62,.08),K.M.dark,-R0.w/2+.05,1.65,z+1.33,false);scene.add(fr)}
 const lw=K.mesh(new T.PlaneGeometry(R0.d,R0.h),K.M.wall,-R0.w/2-.02,R0.h/2,-2,false);lw.rotation.y=Math.PI/2;scene.add(lw);
 /* panneaux et guirlandes */
 const bulbs=[...K.garland([-5.5,2.8,-9.9],[5.5,2.8,-9.9],34,.4),...K.garland([5.9,2.8,3],[5.9,2.8,-9],30,.35),...K.garland([-4,2.9,-3],[4,2.9,-3],26,.5)];
 const sign=new T.Mesh(new T.PlaneGeometry(3.2,.8),new T.MeshStandardMaterial({map:S.tex(TEX.sign("SERVICE DES ACHATS","#2b3a4a","#f3f0e6",1024,256,92)),roughness:.6}));sign.position.set(0,2.35,-9.95);scene.add(sign);
 /* mobilier */
 K.cabinet(-5.4,-9.4,1.3);K.cabinet(-4.8,-9.4,1.3);K.cabinet(5.4,-6,1.3,-Math.PI/2);K.plant(-5.3,2,1.2);K.plant(5.2,-9.2,1.3);K.plant(5.3,1.5,1);
 /* positions des collègues : derrière les bureaux, tournés vers nous */
 const SLOT=[[-2.3,-2.9],[0,-3.1],[2.3,-2.9],[-1.25,-.3],[1.25,-.3]];
 SLOT.forEach(([x,z],k)=>{K.desk(x,z+.55,Math.PI,k%2?["#3e2f5a","#b06ad9"]:["#2f5f8a","#6ab0d6"],true);K.chair(x+.1,z-.15,0,[0x2b2f36,0x3a2f2a,0x23303d][k%3])});
 /* chez le chef : un mur de classeurs */
 const bossZ=-3.1;for(let k=-2;k<=2;k++)K.cabinet(k*.52-.0,-6.2,1.05);
 /* notre bureau, au premier plan */
 const me=new T.Group();scene.add(me);me.position.set(0,0,3.0);
 me.add(K.mesh(K.RB(2.4,.06,.9,.02),K.M.wood,0,.78,0));me.add(K.mesh(K.RB(2.3,.74,.05),K.M.wood,0,.4,-.42));
 me.add(K.mesh(K.RB(.48,.025,.16,.008),K.M.dark,-.2,.805,-.1));
 for(let k=0;k<5;k++){const b=K.mesh(new T.IcosahedronGeometry(.055,1),K.M.paper,.95+(k%3)*.1,.84+Math.floor(k/3)*.07,-.05+(k%2)*.08);b.rotation.set(k,k*2,k);me.add(b)}
 const myMug=K.mesh(new T.CylinderGeometry(.05,.045,.11,16),new T.MeshStandardMaterial({color:0xc0262d,roughness:.4}),-1.0,.845,-.15);me.add(myMug);
 /* bras du joueur, pour le lancer */
 const myArm=new T.Group();cam.add(myArm);scene.add(cam);myArm.position.set(.5,-.48,-.75);
 const sleeve=new T.MeshStandardMaterial({color:0xe9eef5,roughness:.7});const fa=K.mesh(new T.CapsuleGeometry(.05,.3,4,10),sleeve,0,0,0,false);fa.rotation.x=Math.PI/2.4;myArm.add(fa);
 const hand=K.mesh(new T.SphereGeometry(.055,12,10),new T.MeshStandardMaterial({color:0xd9a882,roughness:.6}),0,.08,-.18,false);myArm.add(hand);
 const handBall=K.mesh(new T.IcosahedronGeometry(.05,1),K.M.paper,0,.13,-.21,false);myArm.add(handBall);
 /* poussière dans la lumière */
 const dustN=S.mob?120:320,dg=new T.BufferGeometry(),dp=new Float32Array(dustN*3);for(let k=0;k<dustN;k++){dp[k*3]=rnd(-6,6);dp[k*3+1]=rnd(0,3);dp[k*3+2]=rnd(-10,4)}dg.setAttribute("position",new T.BufferAttribute(dp,3));
 const dust=new T.Points(dg,new T.PointsMaterial({color:0xffe2b8,size:.018,transparent:true,opacity:.55,depthWrite:false}));scene.add(dust);
 /* papier qui vole */
 const bitsG=new T.PlaneGeometry(.06,.045),bitsM=new T.MeshStandardMaterial({map:K.M.paper.map,side:T.DoubleSide,roughness:.8});const bits=[];
 const burst=(p,n,sp=3)=>{for(let k=0;k<n;k++){let b=bits.find(b=>!b.m.visible);if(!b){if(bits.length>220)break;b={m:new T.Mesh(bitsG,bitsM)};scene.add(b.m);bits.push(b)}
  b.m.visible=true;b.m.position.copy(p);b.v=new T.Vector3(rnd(-1,1),rnd(.2,1.4),rnd(-1,1)).multiplyScalar(sp*rnd(.4,1));b.w=new T.Vector3(rnd(-9,9),rnd(-9,9),rnd(-9,9));b.l=rnd(.8,1.6);b.m.scale.setScalar(rnd(.7,1.4))}};
 /* « ! » au-dessus des têtes */
 const bangT=S.tex(TEX.bang());
 /* ---- les collègues ---- */
 const CAST=[{n:"Thierry",shirt:0x6f93bb,hair:0x3a2e25,glasses:true,tie:0x23303d},{n:"Nadia",shirt:0xd98aa0,hair:0x2b1d16,long:true},{n:"Gilles",shirt:0x7fae6e,hair:0x8a8a8a,bald:true,beard:true},
  {n:"Odile",shirt:0xa98fd0,hair:0xa0522d,bun:true,glasses:true},{n:"Yanis",shirt:0xf0a35e,hair:0x1b1410}];
 const BOSS={n:"M. Ferrand",shirt:0x3c4350,tie:0xc0262d,hair:0x5a4a3a,glasses:true,boss:true,skin:0xe2b896};
 const WAVES=[{slots:[0,2],goal:5,wind:.8,gap:[1.3,2.5],up:[1.3,1.9],spd:.95},{slots:[0,1,2,3,4],goal:8,wind:.62,gap:[1,2.1],up:[1,1.5],spd:.85},{slots:[0,2,3,4],goal:0,boss:true,wind:.58,gap:[1.2,2.3],up:[1,1.4],spd:.8}];
 let ops=[];
 const spawn=w=>{ops.forEach(o=>scene.remove(o.c.g));ops=[];
  WAVES[w].slots.forEach((s,k)=>{const who=CAST[(k+w*2)%CAST.length],c=colleague(S,K,who),[x,z]=SLOT[s];c.g.scale.setScalar(1.25);c.g.position.set(x,-.55,z);scene.add(c.g);
   const bang=new T.Sprite(new T.SpriteMaterial({map:bangT,depthTest:false,transparent:true}));bang.scale.setScalar(.32);bang.position.set(0,1.62,0);bang.visible=false;c.g.add(bang);
   ops.push({c,who,x,z,st:"down",tm:.8+k*.55+Math.random(),h:0,throwAt:-9,thrown:false,bang,hit:0,wob:0})});
  if(WAVES[w].boss){const c=colleague(S,K,BOSS);c.g.scale.setScalar(1.45);c.g.position.set(0,-.9,bossZ);scene.add(c.g);
   const bang=new T.Sprite(new T.SpriteMaterial({map:bangT,depthTest:false,transparent:true}));bang.scale.setScalar(.3);bang.position.set(0,1.62,0);bang.visible=false;c.g.add(bang);
   ops.push({c,who:BOSS,x:0,z:bossZ,boss:true,hp:7,st:"down",tm:1.4,h:0,throwAt:-9,thrown:false,bang,hit:0,wob:0,shield:0})}};
 /* ---- état de la partie ---- */
 if(/debug/.test(location.search))window.__b3={get ops(){return ops},get pts(){return pts},cam,get mine(){return mine},get st(){return {t,cd,stun,cover,over}}};
 let wave=0,hits=0,pts=0,t=-2.2,TT=90,over=false,cover=false,camY=1.18,cd=0,stun=0,combo=0,giant=false,shake=0,flash=0,throwAnim=0,running=true;
 const mine=[],theirs=[];
 const aim={x:0,y:0};/* coordonnées écran normalisées */
 const ray=new T.Raycaster();
 /* ---- interface HTML par-dessus le canvas ---- */
 const hud=document.createElement("div");hud.className="hud3d";hud.innerHTML=`<div class="h-top"><span class="h-wave"></span><span class="h-combo"><i></i><i></i><i></i><i></i></span><span class="h-score"></span></div>
  <div class="h-banner"></div><div class="h-pop"></div><div class="h-cross"></div><div class="h-flash"></div>
  <button class="h-cover" type="button">À couvert</button><button class="h-full" type="button" title="Plein écran">⛶</button>`;host.append(hud);
 const $h=s=>hud.querySelector(s);
 const banner=(s,ms=1600)=>{const b=$h(".h-banner");b.textContent=s;b.classList.remove("on");void b.offsetWidth;b.classList.add("on");clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove("on"),ms)};
 const popTxt=(s,cls="")=>{const p=document.createElement("b");p.className="h-txt "+cls;p.textContent=s;$h(".h-pop").append(p);setTimeout(()=>p.remove(),1100)};
 const proj=v=>{const p=v.clone().project(cam);return [(p.x+1)/2*100,(1-p.y)/2*100]};
 const popAt=(v,s,cls)=>{const [x,y]=proj(v);const p=document.createElement("b");p.className="h-txt at "+cls;p.style.left=x+"%";p.style.top=y+"%";p.textContent=s;$h(".h-pop").append(p);setTimeout(()=>p.remove(),1000)};
 /* ---- commandes ---- */
 const keys=new Set();let ptrIn=false;
 const cv=S.r.domElement;
 const setAim=e=>{const r=cv.getBoundingClientRect();aim.x=clamp((e.clientX-r.left)/r.width*2-1,-1,1);aim.y=clamp(-((e.clientY-r.top)/r.height*2-1),-1,1);ptrIn=true};
 const kd=e=>{if([" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"].includes(e.key)){e.preventDefault()}if(e.key==="Enter"&&!keys.has("Enter"))throwBall();keys.add(e.key);if(e.key==="Shift"||e.key===" "||e.key==="s"||e.key==="S")keys.add("cover")};
 const ku=e=>{keys.delete(e.key);if(e.key==="Shift"||e.key===" "||e.key==="s"||e.key==="S")keys.delete("cover")};
 addEventListener("keydown",kd);addEventListener("keyup",ku);
 const pd=e=>{if(e.button===2)return;setAim(e);throwBall()};
 hud.addEventListener("pointermove",setAim);hud.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;pd(e)});
 hud.addEventListener("contextmenu",e=>e.preventDefault());
 hud.addEventListener("pointerdown",e=>{if(e.button===2)keys.add("cover")});hud.addEventListener("pointerup",e=>{if(e.button===2)keys.delete("cover")});
 const cb=$h(".h-cover");cb.addEventListener("pointerdown",e=>{e.preventDefault();keys.add("cover")});["pointerup","pointerleave","pointercancel"].forEach(ev=>cb.addEventListener(ev,()=>keys.delete("cover")));
 $h(".h-full").addEventListener("click",()=>{const el=host;if(document.fullscreenElement)document.exitFullscreen();else(el.requestFullscreen||el.webkitRequestFullscreen)?.call(el)});
 /* ---- lancer ---- */
 const tmpV=new T.Vector3();
 function throwBall(){if(over||t<0||cd>0||stun>0||cover)return;cd=.3;throwAnim=.25;SFX.throw();
  ray.setFromCamera(new T.Vector2(aim.x,aim.y),cam);const targets=ops.filter(o=>o.st!=="out").map(o=>o.c.g);const hit=ray.intersectObjects(targets,true)[0];
  let end,tgt=null;if(hit){end=hit.point.clone();let o=hit.object;while(o&&!ops.find(q=>q.c.g===o))o=o.parent;tgt=ops.find(q=>q.c.g===o)||null}else{let best=.55;for(const o of ops){if(o.st==="out")continue;const hp=new T.Vector3();o.c.head.getWorldPosition(hp);const d=ray.ray.distanceToPoint(hp);if(d<best){best=d;tgt=o;end=ray.ray.closestPointToPoint(hp,new T.Vector3())}}
   if(!end){const d=-(cam.position.z-(-4.6))/ray.ray.direction.z;end=ray.ray.at(clamp(d,2,14),new T.Vector3())}}
  const start=new T.Vector3(.35,-.25,-.5).applyMatrix4(cam.matrixWorld);const dist=start.distanceTo(end);
  const g=giant;giant=false;const m=new T.Mesh(new T.IcosahedronGeometry(g?.24:.075,1),K.M.paper);m.castShadow=true;scene.add(m);
  mine.push({m,start,end,tgt,t:0,d:clamp(dist/16,.28,.55),arc:clamp(dist*.08,.15,.8),g,spin:new T.Vector3(rnd(5,12),rnd(5,12),0)})}
 const enemyThrow=o=>{const n=o.boss?3:1;for(let k=0;k<n;k++){const start=new T.Vector3();o.c.R.h.getWorldPosition(start);
  const end=new T.Vector3(rnd(-.35,.35),1.1+rnd(-.12,.08),cam.position.z-.25);const m=new T.Mesh(new T.IcosahedronGeometry(.085,1),K.M.paper);m.castShadow=true;scene.add(m);
  theirs.push({m,start,end,t:-k*.17,d:WAVES[wave].spd*(o.boss?.9:1),arc:.55,spin:new T.Vector3(rnd(4,9),rnd(4,9),0)})}};
 const finish=why=>{if(over)return;over=true;SFX.win();const sc=clamp(Math.round(pts*9/27),0,9);setTimeout(()=>{if(running)fin(sc,why)},1500)};
 if(/boss/.test(location.search))wave=2;spawn(wave);banner("Préparez vos boulettes…",2000);
 /* ---- boucle ---- */
 let last=performance.now(),raf=0;const clock={e:0};
 const DTMAX=/fast/.test(location.search)?.12:.05;
 const step=now=>{if(!running)return;const dt=Math.min(DTMAX,(now-last)/1000);last=now;clock.e+=dt;S.perf(dt);t+=dt;cd-=dt;stun-=dt;throwAnim-=dt;
  if(t>0&&t-dt<=0){banner("Vague 1",1300);SFX.wave()}
  /* visée au clavier */
  if(keys.has("ArrowLeft"))aim.x-=1.4*dt;if(keys.has("ArrowRight"))aim.x+=1.4*dt;if(keys.has("ArrowUp"))aim.y+=1.4*dt;if(keys.has("ArrowDown"))aim.y-=1.4*dt;aim.x=clamp(aim.x,-1,1);aim.y=clamp(aim.y,-1,1);
  const wantCover=keys.has("cover")&&!over;if(wantCover!==cover){cover=wantCover;SFX.duck()}
  camY=lerp(camY,cover?.6:1.18,1-Math.pow(.0005,dt));
  const w=WAVES[wave];
  if(t>0&&!over){if(t>=TT)finish(`Le temps est écoulé à la vague ${wave+1}. ${pts} points.`);
   for(const o of ops){o.tm-=dt;o.wob+=dt;if(o.shield>0)o.shield-=dt;
    if(o.st==="down"){o.h=Math.max(0,o.h-dt*5);if(o.tm<=0){o.st="up";o.tm=rnd(...w.up)*(o.boss?1.25:1);o.throwAt=Math.random()<(o.boss?.92:.72)?o.tm-w.wind-.12:-9;o.thrown=false;if(o.boss&&Math.random()<.45)o.shield=1.1}}
    else if(o.st==="up"){o.h=Math.min(1,o.h+dt*6);if(!o.thrown&&o.throwAt>-9&&o.tm<=o.throwAt){o.thrown=true;enemyThrow(o)}
     if(!o.thrown&&o.throwAt>-9&&o.tm<o.throwAt+w.wind&&!o.warned){o.warned=true;SFX.warn()}
     if(o.tm<=0){o.st="down";o.tm=rnd(...w.gap);o.warned=false}}
    else if(o.st==="ouch"){o.h=Math.max(0,o.h-dt*2.2);if(o.tm<=0){o.st="down";o.tm=rnd(...w.gap);o.warned=false}}}
  }
  /* nos boulettes */
  for(const b of mine){b.t+=dt;const k=clamp(b.t/b.d,0,1);b.m.position.lerpVectors(b.start,b.end,k);b.m.position.y+=Math.sin(k*Math.PI)*b.arc;b.m.rotation.x+=b.spin.x*dt;b.m.rotation.y+=b.spin.y*dt;
   if(k>=1&&!b.done){b.done=true;let any=false;
    for(const o of ops){if(o.st==="out"||o.h<.55)continue;if(o.st!=="up"&&!b.g)continue;
     const hp=new T.Vector3();o.c.head.getWorldPosition(hp);const bp=new T.Vector3();o.c.body.getWorldPosition(bp);
     const R=b.g?1.2:.42*(o.boss?1.25:1);if(b.tgt!==o&&Math.min(b.end.distanceTo(hp),b.end.distanceTo(bp))>R)continue;
     if(o.boss&&o.shield>0&&!b.g){popAt(hp,"Bloqué !","y");SFX.block();burst(b.end,6,1.5);any=true;continue}
     any=true;o.st="ouch";o.tm=1.3;o.hit=1;o.thrown=true;o.bang.visible=false;SFX.hit();burst(b.end,b.g?40:18,b.g?4.5:3);shake=Math.max(shake,b.g?.5:.16);
     combo++;if(combo>=4&&!giant){giant=true;combo=0;banner("Boulette géante prête !",1300);SFX.ready()}
     if(o.boss){o.hp--;pts++;popAt(hp,o.hp>0?`Chef : ${o.hp}`:"K.-O. !","w");if(o.hp<=0){o.st="out";pts+=5;SFX.big();shake=.7;burst(hp,60,5);banner("Le chef des Achats capitule !",2400);finish(`Le chef des Achats capitule. ${pts} points : le comité de recrutement est conquis.`)}}
     else{hits++;pts++;popAt(hp,["PAF !","Touché !","En plein front !","Boum !","Bien visé !"][hits%5],"w")}}
    if(!any){combo=0;burst(b.end,5,1.2)}
    if(b.g){SFX.big();shake=Math.max(shake,.55);burst(b.end,50,5)}
    scene.remove(b.m);b.m.geometry.dispose()}}
  for(let k=mine.length-1;k>=0;k--)if(mine[k].done)mine.splice(k,1);
  if(!w.boss&&!over&&hits>=w.goal){pts+=2;wave++;for(const b of theirs){scene.remove(b.m)}theirs.length=0;spawn(wave);hits=0;banner(wave===2?"Le chef des Achats arrive":`Vague ${wave+1}`,1800);SFX.wave()}
  /* boulettes reçues */
  for(const b of theirs){b.t+=dt;if(b.t<0){b.m.visible=false;continue}b.m.visible=true;const k=clamp(b.t/b.d,0,1);b.m.position.lerpVectors(b.start,b.end,k);b.m.position.y+=Math.sin(k*Math.PI)*b.arc;b.m.rotation.x+=b.spin.x*dt;b.m.rotation.y+=b.spin.y*dt;
   if(cover&&!b.done&&b.m.position.z>me.position.z-.5&&b.m.position.y<.9){b.done=true;SFX.thud();burst(b.m.position,10,1.6);popTxt("Paré !","g")}
   if(k>=1&&!b.done){b.done=true;if(cover){SFX.thud();popTxt("Paré !","g")}else{SFX.ouch();flash=.45;stun=.7;combo=0;shake=.5;popTxt("Dans la figure !","r")}}}
  for(let k=theirs.length-1;k>=0;k--)if(theirs[k].done){scene.remove(theirs[k].m);theirs[k].m.geometry.dispose();theirs.splice(k,1)}
  /* animation des collègues */
  for(const o of ops){const c=o.c,up=ease(o.h);c.g.position.y=(o.boss?-1.05:-.72)+up*(o.boss?1.0:.8);
   const winding=o.st==="up"&&!o.thrown&&o.throwAt>-9&&o.tm<o.throwAt+w.wind;
   o.bang.visible=winding&&!over;if(winding)o.bang.scale.setScalar(.3+Math.sin(clock.e*20)*.03);
   const wind=winding?clamp(1-(o.tm-o.throwAt)/w.wind,0,1):0;
   c.R.p.rotation.x=lerp(c.R.p.rotation.x,winding?-2.6+wind*.3:(o.thrown&&o.st==="up"?-.4:0),.25);c.R.p.rotation.z=.15;
   c.ball.visible=winding;c.L.p.rotation.x=lerp(c.L.p.rotation.x,winding?-.6:0,.2);
   o.hit=Math.max(0,o.hit-dt*1.6);c.head.rotation.x=-o.hit*.7;c.head.rotation.z=Math.sin(o.hit*20)*o.hit*.4;c.g.rotation.y=Math.sin(o.wob*.9+o.x)*.12;
   c.eyes.forEach(e=>e.scale.y=o.st==="ouch"?.2:(Math.sin(clock.e*1.3+o.x*3)>.985?.1:1));c.mouth.scale.set(o.st==="ouch"?1.4:winding?.7:1,o.st==="ouch"?5:1,1);c.brow.forEach((b,i)=>b.rotation.z=winding?(i?-.35:.35):0);
   if(c.shield){c.shield.visible=o.shield>0&&o.st==="up";}}
  /* bits de papier */
  for(const b of bits){if(!b.m.visible)continue;b.l-=dt;if(b.l<=0||b.m.position.y<0){b.m.visible=false;continue}b.v.y-=4.5*dt;b.v.multiplyScalar(1-1.6*dt);b.m.position.addScaledVector(b.v,dt);b.m.rotation.x+=b.w.x*dt;b.m.rotation.y+=b.w.y*dt}
  /* poussière */
  const pa=dg.attributes.position.array;for(let k=0;k<dustN;k++){pa[k*3+1]+=Math.sin(clock.e*.5+k)*.0006;pa[k*3]+=.0008}if(dustN)dg.attributes.position.needsUpdate=true;
  bulbs.forEach((m,k)=>m.emissiveIntensity=1.6+Math.sin(clock.e*2.2+k*1.7)*.9);
  /* caméra */
  shake=Math.max(0,shake-dt*1.5);const sx=(Math.random()-.5)*shake*.15,sy=(Math.random()-.5)*shake*.15;
  cam.position.set(sx+aim.x*.05,camY+sy,4.05);cam.lookAt(aim.x*.35,.92+(camY-1.18)*.5+aim.y*.12,-4);
  myArm.position.y=lerp(myArm.position.y,cover?-.8:-.48,.2);const ta=clamp(throwAnim/.25,0,1);myArm.rotation.x=-ta*1.4+(1-ta)*0;handBall.visible=cd<=0&&!cover;
  /* interface */
  $h(".h-wave").textContent=w.boss?`Vague 3 · le chef (${ops.find(o=>o.boss)?.hp??0} PV)`:`Vague ${wave+1}/3 · touchés ${hits}/${w.goal}`;
  $h(".h-score").textContent=`${pts} pts · ${Math.max(0,Math.ceil(TT-Math.max(0,t)))} s`;
  hud.querySelectorAll(".h-combo i").forEach((e,i)=>e.classList.toggle("on",giant||i<combo));
  const cr=$h(".h-cross");cr.style.left=(aim.x+1)/2*100+"%";cr.style.top=(1-aim.y)/2*100+"%";cr.classList.toggle("big",giant);cr.classList.toggle("off",cover||stun>0);
  flash=Math.max(0,flash-dt*1.5);$h(".h-flash").style.opacity=flash;hud.classList.toggle("covered",cover);
  S.render();raf=requestAnimationFrame(step)};
 raf=requestAnimationFrame(step);
 return ()=>{running=false;cancelAnimationFrame(raf);removeEventListener("keydown",kd);removeEventListener("keyup",ku);hud.remove();S.dispose()}};

/* lance un jeu dans un conteneur, avec le message si la 3D manque */
const run=(name,host,fin)=>{host.classList.add("g3host");
 if(!webgl()||!window.THREE){host.innerHTML=`<div class="g3none"><p><b>Cette épreuve a besoin de la 3D (WebGL)</b>, et ce navigateur ne la propose pas.</p><p>Essayez avec Chrome, Edge, Firefox ou Safari à jour.</p><button class="btn" type="button">Passer l'épreuve (4 Schrute Bucks)</button></div>`;
  host.querySelector("button").addEventListener("click",()=>fin(4,"Épreuve passée : le comité vous accorde le bénéfice du doute."));return ()=>{}}
 return ({boulettes})[name](host,fin)};
return {run,webgl};
})();
