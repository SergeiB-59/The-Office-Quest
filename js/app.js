{

/* état */
const $=i=>document.getElementById(i);
let store={};try{store=JSON.parse(localStorage.getItem("office-xmas")||"{}")}catch(e){}
store.best=store.best||{};store.eggs=store.eggs||[];store.bucks=store.bucks||0;
const save=()=>{try{localStorage.setItem("office-xmas",JSON.stringify(store))}catch(e){}};
let g=null; /* {s, i, res:[], done:false} */
let wrongRow=0,days=0;

/* guirlande */
{const cols=["#e23b3b","#f2c522","#3aa0e8","#3fae5b","#f08a2c"];let s='<path d="M0 12 Q62 44 125 12 T250 12 T375 12 T500 12 T625 12 T750 12 T875 12 T1000 12" fill="none" stroke="#1f3b20" stroke-width="3"/>';
 for(let k=0;k<16;k++){const x=31+k*62.5,y=k%2?14:28,d=k===11;s+=`<g class="bulb ${d?"dead":"on"}" ${d?'id="deadbulb"':''} style="animation-delay:${(k%4)*.4}s"><rect x="${x-4}" y="${y}" width="8" height="7" fill="#333"/><ellipse cx="${x}" cy="${y+17}" rx="7" ry="11" fill="${d?"#777":cols[k%5]}"/></g>`}
 $("lights").innerHTML=s}

/* neige */
{let h="";for(let k=0;k<26;k++)h+=`<i style="left:${(k*37)%100}%;--dx:${(k%5-2)*20}px;animation-duration:${9+(k*7)%9}s;animation-delay:-${(k*13)%17}s;width:${3+k%4}px;height:${3+k%4}px"></i>`;$("snow").innerHTML=h}

/* pop-up talking head */
let popT;
const pop=(who,txt,ms=4200)=>{$("popwho").textContent=who;$("poptxt").textContent=txt;$("pop").classList.add("show");clearTimeout(popT);popT=setTimeout(()=>$("pop").classList.remove("show"),ms)};

/* easter eggs */
const EGGS=[
["twss","That's what she said","Tapez la réplique culte de Michael comme réponse."],
["jello","L'agrafeuse dans la gelée","Il y a une agrafeuse sur le bureau…"],
["mug","Le mug de Spencer Gifts","Un mug très sûr de lui."],
["teapot","La carte de la théière","Le cadeau du Yankee swap."],
["tlm","Threat Level Midnight","Un code de jeu vidéo très connu, flèches et lettres."],
["parkour","PARKOUR !","Tapez le cri d'Andy, Dwight et Michael sur le toit."],
["bulb","L'ampoule grillée","Regardez bien la guirlande."],
["chili","Le chili de Kevin","Trois erreurs d'affilée. Ou un clic maladroit."],
["bears","Bears. Beets. Battlestar Galactica.","Jim imitant Dwight : tapez « ours » ou « bears »."],
["forklift","Le chariot élévateur","Quelqu'un a laissé les clés dans l'entrepôt."]
];
const egg=k=>{if(!store.eggs.includes(k)){store.eggs.push(k);save()}drawEggs()};
const drawEggs=()=>{$("eggcount").textContent=store.eggs.length;$("egglist").innerHTML=EGGS.map(([k,n,h])=>store.eggs.includes(k)?`<li class="found">✓ ${n}</li>`:`<li>? ${h}</li>`).join("")};

/* normalisation et tolérance aux fautes */
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/[^a-z0-9 ]/g," ").replace(/\b(le|la|les|l|un|une|des|du|de|d|the|a|an|au|aux|en|sur|dans|il|elle|c est|mr|monsieur)\b/g," ").replace(/\s+/g," ").trim();
const tight=s=>norm(s).replace(/ /g,"");
const lev=(a,b)=>{const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){let c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]};
const match=(input,al)=>{const t=tight(input),w=" "+norm(input)+" ";if(!t)return false;
 return al.some(a=>{const at=tight(a);if(!at)return false;if(t===at)return true;
  const tol=at.length>=12?3:at.length>=8?2:at.length>=5?1:0;if(lev(t,at)<=tol)return true;
  return at.length>=4&&w.includes(" "+norm(a)+" ")})};

/* points */
const bucks=()=>$("bucks").textContent=store.bucks;
/* remise à zéro des points, avec confirmation */
$("zero").addEventListener("click",()=>{$("zero").hidden=true;$("zask").hidden=false;$("zno").focus()});
$("zno").addEventListener("click",()=>{$("zask").hidden=true;$("zero").hidden=false});
$("zyes").addEventListener("click",()=>{store.bucks=0;store.best={};save();bucks();$("zask").hidden=true;$("zero").hidden=false;
 if(g&&g.kind==="run"){g.res=g.res.map(x=>x==null?x:0);g.bonus=0}else if(!g)home();pop("Dwight Schrute","Compteur remis à zéro. J'ai noté l'heure exacte. Pour le dossier.",3200)});
const setDays=reset=>{const s=$("sign");if(reset){days=0;s.classList.remove("reset");void s.offsetWidth;s.classList.add("reset")}else days++;$("days").textContent=days};

/* fichiers à placer à côté de la page (version PC) */
const VIDEO_DATA="", MUSIC_DATA="", VIDEO_FILE="michael-scott.mp4", MUSIC_FILE="generique.mp3";

/* médias de la régie, gardés dans ce navigateur */
const idb=(mode,fn)=>new Promise((res,rej)=>{try{const r=indexedDB.open("office-xmas",1);r.onupgradeneeded=()=>r.result.createObjectStore("m");r.onsuccess=()=>{const t=r.result.transaction("m",mode);const q=fn(t.objectStore("m"));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}});
const getVideo=()=>idb("readonly",st=>st.get("video")).catch(()=>null);
$("regie").addEventListener("click",()=>$("vfile").click());
$("vfile").addEventListener("change",async()=>{const f=$("vfile").files[0];if(!f)return;
 try{await idb("readwrite",st=>st.put(f,"video"));pop("Régie","Vidéo « "+f.name+" » chargée. Elle sera dévoilée à la fin du quiz.",4000)}catch(e){vblob=f;pop("Régie","Vidéo chargée pour cette session.",4000)}});
let vblob=null;
$("mfile").addEventListener("change",async()=>{const f=$("mfile").files[0];if(!f)return;mblob=f;
 try{await idb("readwrite",st=>st.put(f,"music"));pop("Régie","Musique « "+f.name+" » chargée. Le générique se calera dessus.",4000)}catch(e){pop("Régie","Musique chargée pour cette session.",4000)}});

/* le générique (plans dans js/generique.js) */
const SC=GENERIQUE.SC;
$("cam").innerHTML=SC.map(([,,mv,svg],k)=>`<div class="scene m-${mv}" data-k="${k}"><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${svg}</svg></div>`).join("");
if(GENERIQUE.grain)$("grain").style.backgroundImage=`url(${GENERIQUE.grain})`;
let introT=null,mblob=null,murl=null;
const getMusic=()=>idb("readonly",st=>st.get("music")).catch(()=>null);
const endIntro=()=>{clearTimeout(introT);cancelAnimationFrame(animRaf);$("intro").classList.add("gone");$("skip").hidden=true;const m=$("music");if(!m.paused){let v=m.volume;const f=setInterval(()=>{v-=.1;if(v<=0){m.pause();clearInterval(f)}else m.volume=v},120)}};
/* la musique : generique.mp3 à côté de la page, sinon celle chargée dans le mode admin */
const musicReady=()=>new Promise(async res=>{const m=$("music");let done=false;const ok=()=>{if(!done){done=true;res(isFinite(m.duration)?m.duration:0)}};
 const tryBlob=async()=>{const b=mblob||await getMusic();if(b){if(murl)URL.revokeObjectURL(murl);murl=URL.createObjectURL(b);m.onerror=()=>{done=true;res(0)};m.src=murl}else{done=true;res(0)}};
 m.onloadedmetadata=ok;m.onerror=tryBlob;m.src=MUSIC_DATA||MUSIC_FILE;setTimeout(()=>{if(!done){done=true;res(0)}},2500)});
/* les personnages bougent pendant leur plan, au rythme de la musique */
let animRaf=0;
const animScene=(k,f)=>{cancelAnimationFrame(animRaf);const S=SC[k];if(!S||!S[4]||!GENERIQUE.rig)return;const el=document.querySelector(`.scene[data-k="${k}"]`);const run=GENERIQUE.rig(el,S[4](S[1]));const t0=performance.now();
 const fr=now=>{const t=Math.min((now-t0)/1000/f,S[1]);run(t);if(t<S[1])animRaf=requestAnimationFrame(fr)};run(0);animRaf=requestAnimationFrame(fr)};
const runIntro=async()=>{$("startintro").disabled=true;const m=$("music");const dur=await musicReady();$("startintro").disabled=false;
 $("intro").classList.add("run");m.volume=1;m.currentTime=0;if(dur)m.play().catch(()=>{});
 const base=SC.reduce((a,x)=>a+x[1],0),f=dur?dur/base:1;
 let k=0;const step=()=>{document.querySelectorAll(".scene").forEach(e=>e.classList.toggle("on",+e.dataset.k===k));animScene(k,f);const c=$("cap");c.classList.remove("on");c.innerHTML=SC[k][0];if(SC[k][0])setTimeout(()=>c.classList.add("on"),120);
  const d=SC[k][1]*f*1000;document.querySelectorAll(".scene").forEach(e=>e.style.setProperty("--d",d+"ms"));k++;introT=setTimeout(k<SC.length?step:endIntro,d)};step()};
$("startintro").addEventListener("click",runIntro);$("skip").addEventListener("click",endIntro);

/* bon de commande */
const PER=2,MINI={0:"basket",1:"swap",3:"dvd",4:"farce",6:"evac",7:"vente"},MAX=PER*9*3+Object.keys(MINI).length*9;
const DIF=[["Niveau Kevin",1,"Questions faciles",.5],["Niveau Jim",2,"Questions moyennes",.55],["Niveau Dwight",3,"Les plus dures",.6]];
let ch={f:store.dif??1};
const goalOf=f=>Math.ceil(MAX*DIF[f][3]);
const order=()=>{
  $("diff").innerHTML=DIF.map(([n,,t],k)=>`<button class="opt" data-k="${k}" aria-pressed="${ch.f===k}"><span class="lvl l${k+1}" style="flex:none">${["K","J","D"][k]}</span><span><b>${n}</b><small>${t}</small></span></button>`).join("");
 $("goaltxt").textContent=`Objectif : ${goalOf(ch.f)} Schrute Bucks sur ${MAX} possibles.`;
 $("break").innerHTML=Object.entries(MJ.G).map(([k,m])=>`<button data-mg="${k}"><b>${m.t}</b><small>${m.ep}</small></button>`).join("")};
$("break").addEventListener("click",e=>{const b=e.target.closest("button");if(b){g={kind:"mg",items:[{mg:b.dataset.mg}],i:0,res:[],phase:"type"};begin()}});
$("diff").addEventListener("click",e=>{const b=e.target.closest(".opt");if(b){ch.f=+b.dataset.k;store.dif=ch.f;save();order()}});
const pickRun=(per,lv)=>{const pref={1:[1,2,3],2:[2,1,3],3:[3,2,1]}[lv],out=[];
 S.forEach((s,si)=>{const got=[];for(const L of pref){const pool=s.q.map((q,qi)=>[q,qi]).filter(([q])=>q[0]===L).sort(()=>Math.random()-.5);for(const [,qi] of pool)if(got.length<per)got.push(qi)}
  got.sort((a,b)=>s.q[a][0]-s.q[b][0]||a-b).forEach(qi=>out.push([si,qi]));if(MINI[si])out.push({mg:MINI[si]})});return out};
$("go").addEventListener("click",()=>{const items=pickRun(PER,DIF[ch.f][1]);g={kind:"run",items,goal:goalOf(ch.f),i:0,res:[],phase:"type",tape:0,nt:items.filter(x=>x.mg).length,act:0};begin()});

/* ---------- fil rouge : la cassette de Michael, en trois actes ---------- */
const ACTS=[["Étape 1","L'entretien préliminaire","Le comité de recrutement de Dunder Mifflin Scranton vous reçoit. Michael a insisté pour être, à lui seul, tout le comité."],
 ["Étape 2","Les tests pratiques","Questions techniques et mises en situation. Dwight évalue. Il a un chronomètre et un dossier à votre nom."],
 ["Étape 3","L'entretien final","Dernière ligne droite avant la décision du directeur régional. La salle de réunion est réservée, et quelqu'un a sorti la télé sur son chariot."]];
const TEASE=[["Dwight Schrute","Premier morceau. J'ai divisé la cassette par souci d'équité : chaque morceau se mérite. Personne ne doit voir la vidéo avant la décision finale. Moi non plus. Surtout moi."],
 ["Pam Beesly","Michael a tourné sa vidéo de recrutement trois fois. Il a accroché des guirlandes partout et il a demandé à Oscar comment on dit « joyeux Noël » en français."],
 ["Jim Halpert","J'ai vu un bout de la vidéo. Je ne dirai rien. Mais ce n'est pas une vidéo de recrutement comme les autres. (regarde la caméra)"],
 ["Kevin Malone","Michael dit que c'est son meilleur film depuis Threat Level Midnight. Il a pleuré en la regardant. Deux fois."],
 ["Angela Martin","Michael m'a demandé de relire le texte de sa vidéo. Il y avait quarante-deux fautes. J'en ai laissé une, par charité."],
 ["Michael Scott","La cassette est complète. Mais je ne la mets pas dans le magnétoscope avant la fin de votre entretien final. Ce qu'il y a dessus, je ne l'ai jamais dit à personne. Même pas à Jan."]];
/* ---------- l'entretien avec ORDI-RH, l'IA recruteuse installée par le siège ---------- */
const IV=[
 {intro:["Bonjour. Je suis ORDI-RH, le logiciel de recrutement installé par le siège pour « fluidifier les embauches ».","M. Scott a tenu à rester dans la pièce. Il dit qu'il est mon « coprésentateur »."],
  q:[["Quelle est votre plus grande qualité ?",[["Je suis perfectionniste.","Réponse détectée dans 94 % des entretiens. Originalité : faible. M. Scott applaudit quand même.",4],
     ["Je fais d'excellentes imitations.","M. Scott réclame une démonstration. Pic d'enthousiasme enregistré. Productivité prévue : en baisse.",9],
     ["Je sais vendre du papier.","Mot-clé reconnu : PAPIER. Compatibilité +12 %. Dwight hoche la tête depuis le couloir.",8]]],
   ["Où vous voyez-vous dans cinq ans ?",[["À votre place.","Je suis un logiciel. Ma place est un serveur dans un placard à balais. Ambition notée.",6],
     ["Directeur régional adjoint.","Dwight demande de préciser : adjoint DU directeur régional, ou directeur régional adjoint ? Il insiste beaucoup.",8],
     ["Ici, près du radiateur.","Réponse réaliste. M. Scott trouve ça « très humain ». Je ne sais pas ce que cela veut dire.",7]]],
   ["Un collègue emballe votre bureau en papier cadeau. Que faites-vous ?",[["Je prépare ma vengeance.","Dwight vous adresse un clin d'œil. C'est la première fois que je le vois cligner des yeux.",8],
     ["Je regarde la caméra.","Quelle caméra ? … Il y a une caméra dans cette pièce ?",9],
     ["J'en parle aux RH.","Toby vous remercie. Personne ne l'avait jamais fait. Il essuie une larme.",5]]]]},
 {intro:["Reprise de l'entretien. M. Scott a apporté des bretzels. Je ne mange pas. Il insiste."],
  q:[["Mise en situation : un client hurle au téléphone.",[["Je lui offre une ramette.","Marge : négative. Sympathie : maximale. M. Scott veut vous faire un câlin.",7],
     ["Je le passe à Stanley.","Stanley fait ses mots croisés. Le client attend toujours.",6],
     ["Je hurle plus fort que lui.","Méthode Schrute détectée. Efficacité : 100 %. Plaintes : 100 %.",8]]],
   ["Savez-vous travailler en équipe ?",[["Oui, si je suis le chef.","M. Scott : « C'est exactement ce que j'aurais répondu. » Ce n'est pas un compliment.",7],
     ["J'ai organisé la fête de Noël.","Le comité des fêtes demande votre numéro. Angela demande votre départ.",8],
     ["Je préfère l'entrepôt, seul.","Darryl approuve. Il vous montre où sont cachés les bons biscuits.",7]]]]},
 {intro:["Dernière partie de l'entretien. M. Scott a mis sa cravate porte-bonheur. Elle a une tache de chili."],
  q:[["Pourquoi Dunder Mifflin ?",[["Pour l'ambiance familiale.","Famille : dysfonctionnelle. Correspondance : parfaite.",8],
     ["Pour la sécurité de l'emploi.","… Je change de sujet.",5],
     ["Pour Michael.","M. Scott quitte la pièce. Il revient. Il a les yeux rouges. « C'est la poussière. »",10]]]],
  outro:["Analyse en cours…","Compatibilité : 103 %. Erreur : valeur impossible.","M. Scott vient de me débrancher. Il veut annoncer le résultat lui-même. Au revoir."]}];
const ORDI=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="6" width="52" height="40" rx="6" fill="#d9d2bf" stroke="#1d1b18" stroke-width="3"/><rect x="12" y="11" width="40" height="29" rx="3" fill="#123a2a"/><rect class="oe" x="21" y="19" width="6" height="7" fill="#6ee08a"/><rect class="oe" x="37" y="19" width="6" height="7" fill="#6ee08a"/><rect class="om" x="25" y="31" width="14" height="3" fill="#6ee08a"/><rect x="24" y="46" width="16" height="6" fill="#bdb5a0" stroke="#1d1b18" stroke-width="3"/><rect x="14" y="52" width="36" height="6" rx="2" fill="#d9d2bf" stroke="#1d1b18" stroke-width="3"/></svg>`;
const interview=(a,cb)=>{const S=IV[a];if(!S)return cb();if(stopMJ){stopMJ();stopMJ=null}g.compat=g.compat||0;g.cn=g.cn||0;
 const m=$("memo");m.innerHTML=`<div class="iv"><div class="ivhead"><span class="ivava">${ORDI}</span><div><b>ORDI-RH</b><small>Logiciel de recrutement · installé par le siège</small></div><div class="ivgauge"><small>Compatibilité</small><span><i></i></span><em>–</em></div></div><div class="ivlog" id="ivlog"></div><div class="ivans" id="ivans"></div></div>`;
 m.classList.remove("drop");void m.offsetWidth;m.classList.add("drop");scrollTo({top:0,behavior:"smooth"});
 const log=$("ivlog"),ans=$("ivans"),gauge=()=>{const v=g.cn?Math.round(g.compat/g.cn*10):0;m.querySelector(".ivgauge i").style.width=Math.min(100,v)+"%";m.querySelector(".ivgauge em").textContent=g.cn?v+" %":"–"};gauge();
 const say=(txt,who="ai")=>new Promise(res=>{const b=document.createElement("p");b.className="ivb "+who;
  if(who==="ai"){b.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';log.append(b);m.querySelector(".ivava").classList.add("talk");setTimeout(()=>{b.textContent=txt;m.querySelector(".ivava").classList.remove("talk");res()},Math.min(1500,500+txt.length*12))}
  else{b.textContent=txt;log.append(b);res()}b.scrollIntoView({block:"nearest",behavior:"smooth"})});
 const ask=([q,opts])=>new Promise(async res=>{await say(q);ans.innerHTML=opts.map(([o],i)=>`<button class="btn" data-i="${i}">${o}</button>`).join("");
  ans.querySelectorAll("button").forEach(bt=>bt.addEventListener("click",async()=>{const [o,r,sc]=opts[+bt.dataset.i];ans.innerHTML="";await say(o,"me");g.compat+=sc;g.cn++;gauge();await say(r);res()}));ans.querySelector("button").focus({preventScroll:true})});
 (async()=>{for(const l of S.intro)await say(l);for(const q of S.q)await ask(q);for(const l of S.outro||[])await say(l);
  ans.innerHTML=`<button class="btn" id="ivgo">${a===0?"Passer aux questions →":"Continuer l'entretien →"}</button>`;$("ivgo").addEventListener("click",cb);$("ivgo").focus({preventScroll:true});snap()})()};
const GIFT=`<svg class="giftsvg" viewBox="0 0 120 120" aria-hidden="true"><rect x="16" y="50" width="88" height="62" rx="4" fill="#c0262d"/><rect x="10" y="36" width="100" height="20" rx="4" fill="#d8323a"/><rect x="53" y="36" width="14" height="76" fill="#f2c522"/><rect x="10" y="42" width="100" height="8" fill="#f2c522" opacity=".0"/><path d="M60 36 C40 10 20 22 34 34 C40 38 52 37 60 36Z M60 36 C80 10 100 22 86 34 C80 38 68 37 60 36Z" fill="#f2c522" stroke="#b8860b" stroke-width="2"/><circle cx="60" cy="36" r="6" fill="#e0b21a"/></svg>`;
const actOf=i=>{const n=g.items.length;return i<n/3?0:i<2*n/3?1:2};
/* cassette en N morceaux : les morceaux gagnés sont pleins, les autres en pointillé */
let tapeId=0;const tapeSVG=(got,N,cls="")=>{N=Math.max(N,1);const w=150/N;let p="";
 for(let k=0;k<N;k++){const x=5+k*w,on=k<got;p+=`<g class="tp${on?" on":""}" style="--k:${k}"><path d="M${x} 6 h${w-1.5} v66 h${-(w-1.5)}z" fill="${on?"#2b2622":"none"}" stroke="${on?"#120f0d":"#8a7f70"}" stroke-width="2" ${on?"":'stroke-dasharray="4 3"'}/></g>`}
 const id="tc"+(++tapeId);return `<svg class="vhs ${cls}" viewBox="0 0 160 78" aria-label="Cassette : ${got} morceau${got>1?"x":""} sur ${N}"><clipPath id="${id}"><rect x="0" y="0" width="${5+got*w}" height="78"/></clipPath>${p}
 <g clip-path="url(#${id})"><rect x="30" y="14" width="100" height="22" rx="3" fill="#efe6cf"/><text x="80" y="29" font-size="10" text-anchor="middle" font-family="Permanent Marker,cursive" fill="#c0262d">POUR TOI — M.S.</text>
 <rect x="42" y="44" width="76" height="20" rx="10" fill="#151210" stroke="#5c534a"/><circle cx="56" cy="54" r="7" fill="#d9d2c4"/><circle cx="104" cy="54" r="7" fill="#d9d2c4"/><circle cx="56" cy="54" r="2.5" fill="#151210"/><circle cx="104" cy="54" r="2.5" fill="#151210"/></g></svg>`};
/* carton plein écran dans le mémo */
const card=(html,btn,cb,cls="")=>{if(stopMJ){stopMJ();stopMJ=null}const m=$("memo");m.innerHTML=`<div class="actcard ${cls}">${html}<div class="foot" style="justify-content:center"><button class="btn" id="cont">${btn}</button></div></div>`;
 m.classList.remove("drop");void m.offsetWidth;m.classList.add("drop");$("cont").addEventListener("click",cb);$("cont").focus({preventScroll:true});scrollTo({top:0,behavior:"smooth"});snap()};
const setAct=a=>{document.body.classList.remove("act1","act2","act3");if(a!=null)document.body.classList.add("act"+(a+1))};
const actCard=a=>{const [n,t,d]=ACTS[a];setAct(a);
 const intro=a===0?`<p class="mlet">« Bienvenue dans le processus de recrutement de Dunder Mifflin Scranton. C'est Michael. À la fin de l'entretien, je devais vous montrer une cassette, avec un petit quelque chose pour Noël. Mais Dwight l'a divisée en ${g.nt} morceaux, “par souci d'équité envers les autres candidats”. Il n'y a pas d'autres candidats. Chaque épreuve pratique vous en rend un. »</p>`:"";
 card(`<p class="actn">${n}</p><h2 class="actt">${t}</h2>${intro}<p class="actd">${d}</p>${tapeSVG(g.tape,g.nt)}<p class="actd small">${g.tape} morceau${g.tape>1?"x":""} de cassette sur ${g.nt}</p>`,a===0?"Commencer l'entretien →":"Passer à l'étape suivante →",()=>interview(a,()=>{g.act=a+1;draw(true)}),"a"+(a+1))};
const pieceCard=()=>{const k=g.tape-1,[who,txt]=TEASE[Math.min(k,TEASE.length-1)],N=g.nt;
 card(`<p class="actn">Morceau ${g.tape} sur ${N} récupéré</p>${tapeSVG(g.tape,N,"pulse")}<blockquote class="tease"><b>${who}</b>${txt}</blockquote>`,g.tape>=N?(g.i>=g.items.length?"Recevoir la décision de Michael →":"Plus que quelques questions →"):"Continuer →",()=>draw(true))};


/* écran d'accueil */
const home=()=>{if(stopMJ){stopMJ();stopMJ=null}setAct(null);document.body.classList.remove("playing");g=null;order();
 $("drawer").innerHTML=S.map((s,k)=>{const b=store.best[k];return `<div class="bay"><button class="folder" data-s="${k}" style="--w:${W[k]}" aria-label="Saison ${k+1} : ${s.t}"><span class="top"></span><span class="edge"></span><span class="sheet"></span><span class="face"><span class="brand">Dunder Mifflin</span><span class="lab"><span class="n">Saison ${k+1}</span><span class="t">${s.t}</span></span><span class="cnt">8 feuilles</span>${b!=null?`<span class="best">${b}/24</span>`:""}</span></button><span class="pallet"></span><span class="beam"></span></div>`}).join("");snap()};
$("drawer").addEventListener("click",e=>{const f=e.target.closest(".folder");if(f)start(+f.dataset.s)});

const start=s=>{g={kind:"season",s,items:S[s].q.map((_,qi)=>[s,qi]),i:0,res:[],phase:"type"};begin()};
const begin=()=>{document.body.classList.add("playing");draw(true);scrollTo({top:0,behavior:"smooth"})};
const total=()=>g.res.reduce((a,b)=>a+(b||0),0)+(g.bonus||0);

/* une question */
let shuffled=[],stopMJ=null;
const draw=anim=>{const m=$("memo"),n=g.items.length;if(stopMJ){stopMJ();stopMJ=null}
 if(g.i>=n){setAct(null);return g.kind==="run"?recruit():g.kind==="mg"?home():verdict()}
 if(g.kind==="run"&&g.act===0&&!g.gift1)return card(`<p class="actn">Avant de commencer</p>${GIFT}<h2 class="actt">Un cadeau de bienvenue</h2><p class="actd">Pour vous remercier d'avoir accepté cet entretien, Dunder Mifflin Scranton vous offre un cadeau de bienvenue. Il va vous être remis maintenant.</p><p class="actd small">Ouvrez-le, puis cliquez pour commencer.</p>`,"J'ai mon cadeau, on commence →",()=>{g.gift1=true;draw(true)},"gift");
 if(g.kind==="run"&&g.act!=null&&actOf(g.i)>=g.act)return actCard(actOf(g.i));
 const dots=`<div class="dots">${g.items.map((it,k)=>`<i class="${it.mg?"mg ":""}${g.res[k]==null?"":it.mg?(g.res[k]>=6?"ok":g.res[k]>=3?"half":"ko"):g.res[k]===3?"ok":g.res[k]===1?"half":"ko"}${k===g.i?" cur":""}"></i>`).join("")}</div>`;
 const gb=g.kind==="run"?`<span>But :</span><span>${total()} / ${g.goal} Schrute Bucks<span class="goalbar"><i style="width:${Math.min(100,total()/g.goal*100)}%"></i></span></span><span>Cassette :</span><span class="tapemini">${tapeSVG(g.tape,g.nt)}</span>`:"";
 if(g.items[g.i].mg){m.innerHTML=`<div class="memohead"><span>Objet :</span><span>Mini-jeu${g.kind==="run"?` · étape ${g.i+1} sur ${n}`:""}</span>${gb}</div><div id="mjzone"></div><div class="foot">${g.kind==="run"?dots:""}</div>`;
  if(anim){m.classList.remove("drop");void m.offsetWidth;m.classList.add("drop")}
  stopMJ=MJ.mount($("mjzone"),g.items[g.i].mg,sc=>{g.res[g.i]=sc;store.bucks+=sc;save();bucks();if(sc>=6)confetti();if(g.kind==="run"&&total()>=g.goal&&total()-sc<g.goal)pop("Dwight Schrute","Objectif atteint. Je le note dans votre dossier. Au crayon. Pour l'instant.",3800);g.i++;g.phase="type";if(g.kind==="run"&&g.nt){g.tape++;setTimeout(pieceCard,900)}else{draw(true);scrollTo({top:0,behavior:"smooth"})}snap()});snap();return}
 const [si]=g.items[g.i];const [lv,q,ans,al,wrong,fact]=cur();
 shuffled=[ans,...wrong].map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 m.innerHTML=`<div class="memohead"><span>À :</span><span>Vous</span><span>De :</span><span>Comité des fêtes</span><span>Objet :</span><span>Saison ${si+1} · question ${g.i+1} sur ${n} · <span class="lvl l${lv}">niveau ${LV[lv]}</span></span>${gb}</div>
 <div class="stamp" id="stamp"></div>
 <p class="q">${q}</p>
 <form class="answer" id="form" autocomplete="off"><label class="hint" id="hintl" for="ans" style="flex-basis:100%;margin:0">Votre réponse (3 Schrute Bucks)</label><input id="ans" name="ans" placeholder="Tapez ici…" autocomplete="off"><button class="btn" id="ok">Valider</button></form>
 <button class="btn alt" id="help" style="margin-top:12px">Je sèche : 4 propositions (1 Schrute Buck)</button>
 <div class="choices" id="choices">${shuffled.map((v,k)=>`<button data-k="${k}">${v}</button>`).join("")}</div>
 <div class="fact" id="fact"></div>
 <div class="foot">${dots}<button class="btn" id="next" style="display:none">Question suivante →</button></div>`;
 if(anim){m.classList.remove("drop");void m.offsetWidth;m.classList.add("drop")}
 $("form").addEventListener("submit",e=>{e.preventDefault();typed()});
 $("help").addEventListener("click",help);
 $("choices").addEventListener("click",e=>{const b=e.target.closest("button");if(b&&!b.disabled)picked(+b.dataset.k)});
 $("next").addEventListener("click",()=>{g.i++;g.phase="type";draw(true);snap()});
 if(g.phase==="choices")help();
 setTimeout(()=>$("ans")&&g.phase==="type"&&$("ans").focus({preventScroll:true}),50);snap()};

const cur=()=>{const [si,qi]=g.items[g.i];return S[si].q[qi]};
const typed=()=>{const v=$("ans").value;if(!v.trim())return;
 const n=norm(v),t=tight(v);
 if(/that s what she said|thats what she said|c est ce qu elle a dit|cest ce quelle a dit/.test(v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z ]/g," ").replace(/\s+/g," ")+" "+n)||t==="twss"){egg("twss");pop("Michael Scott","That's what she said ! … Bon, ça ne compte pas comme réponse. Réessayez.");$("ans").value="";return}
 if(/^(bears?|ours|bears beets battlestar galactica)$/.test(n)){egg("bears");pop("Jim (habillé en Dwight)","Question : quel est le meilleur ours ? Faux. L'ours noir. Bears. Beets. Battlestar Galactica.");$("ans").value="";return}
 if(t==="parkour"){parkour();$("ans").value="";return}
 if(match(v,cur()[3]))finish(3);else{const i=$("ans");i.classList.remove("nope");void i.offsetWidth;i.classList.add("nope");$("hintl").textContent="Ce n'est pas « "+v.trim()+" ». Dernière chance : choisissez parmi les 4 propositions.";help()}};
const help=()=>{g.phase="choices";$("choices").classList.add("show");$("help").disabled=true;$("ok").disabled=true;$("ans").disabled=true;$("choices").querySelector("button")?.focus({preventScroll:true});snap()};
const picked=k=>{const good=shuffled[k]===cur()[2];
 [...$("choices").children].forEach((b,j)=>{b.disabled=true;if(shuffled[j]===cur()[2])b.classList.add("good");else if(j===k)b.classList.add("bad")});
 finish(good?1:0)};

const finish=(pts,typedWrong)=>{const [lv,,ans,,,fact]=cur();
 g.res[g.i]=pts;store.bucks+=pts;save();bucks();
 ["ok","help"].forEach(i=>$(i).disabled=true);$("ans").disabled=true;
 const st=$("stamp");st.className="stamp "+(pts?"ok":"ko");st.textContent=pts===3?"APPROUVÉ":pts?"VALIDÉ":"REFUSÉ";void st.offsetWidth;st.classList.add("go");
 const f=$("fact");f.innerHTML=`<b>${pts?"+"+pts+" Schrute Buck"+(pts>1?"s":""):"Réponse :"}</b> ${pts?"":ans+". "}${fact}`;f.classList.add("show");
 if(pts&&g.phase==="choices")f.innerHTML=`<b>+1 Schrute Buck.</b> ${fact}`;
 if(!pts&&g.phase==="choices")f.innerHTML=`<b>Réponse : ${ans}.</b> ${fact}`;
 if(pts){wrongRow=0;setDays(false);if(pts===3&&lv===3)pop("Dwight Schrute","Question niveau Dwight, réponse tapée sans aide. Je n'aime pas ça. Mais c'est correct.",3600);else if(pts===3&&Math.random()<.3)pop("Jim Halpert","*regarde la caméra*",2400);punch()}
 else{wrongRow++;setDays(true);if(wrongRow>=3){wrongRow=0;chili()}}
 const nx=$("next");nx.style.display="";nx.textContent=g.i===g.items.length-1?(g.kind==="run"?"Aller voir Michael dans son bureau →":"Voir le verdict du Belsnickel →"):g.items[g.i+1].mg?"Place au mini-jeu →":"Question suivante →";if(g.kind==="run"){const bar=document.querySelector(".goalbar i");if(bar)bar.style.width=Math.min(100,total()/g.goal*100)+"%";const sp=bar?.parentElement?.previousSibling;if(sp)sp.textContent=total()+" / "+g.goal+" Schrute Bucks";if(total()>=g.goal&&total()-pts<g.goal)pop("Dwight Schrute","Objectif atteint. Je le note dans votre dossier. Au crayon. Pour l'instant.",3800)};nx.focus({preventScroll:true});g.phase="done";snap()};

/* verdict de fin de saison */
const verdict=()=>{const s=g.s,tot=total(),max=S[s].q.length*3,ok=tot/max>=.5;
 if(store.best[s]==null||tot>store.best[s])store.best[s]=tot;save();
 const dundies=[[22,"Dundie du « meilleur employé, et de loin »"],[18,"Dundie de la « tête de Big Tuna »"],[12,"Dundie du « plus beau potentiel »"],[6,"Dundie des « chaussures les plus blanches »"],[0,"Dundie du « pied le plus brûlé »"]];
 const d=dundies.find(([m])=>tot>=m)[1];
 $("memo").innerHTML=`<div class="verdict"><div class="memohead" style="text-align:left"><span>Objet :</span><span>Saison ${s+1} terminée</span></div>
 <svg id="belsnickel" viewBox="0 0 150 170" aria-hidden="true"><path d="M20 170 Q30 90 75 86 Q120 90 130 170Z" fill="#5a3a22"/><path d="M40 60 Q40 20 75 18 Q110 20 110 60 Q120 110 75 120 Q30 110 40 60Z" fill="#7a5a3a"/><ellipse cx="75" cy="62" rx="24" ry="26" fill="#e8c6a2"/><path d="M50 72 Q75 130 100 72 Q90 92 75 92 Q60 92 50 72Z" fill="#ddd"/><circle cx="66" cy="58" r="3" fill="#111"/><circle cx="84" cy="58" r="3" fill="#111"/><path d="M58 50 l14 4 M92 50 l-14 4" stroke="#333" stroke-width="3"/><path d="M60 20 Q40 0 30 10 M90 20 Q110 0 120 10" stroke="#3a2a1a" stroke-width="5" fill="none"/><path d="M118 100 L146 40" stroke="#6b4b2a" stroke-width="5"/></svg>
 <p style="margin:0;font-weight:800">Le Belsnickel vous a jugé. Vous êtes…</p>
 <div class="big ${ok?"adm":"imp"}">${ok?"Admirable !":"Vilain !"}</div>
 <p>${tot} Schrute Bucks sur ${max}. ${ok?"Le Belsnickel vous accorde un cadeau : du papier, en quantité raisonnable.":"Le Belsnickel vous accorde… un coup de baguette. Et un morceau de charbon."}</p>
 <div class="dundie">${d}</div>
 <div class="foot" style="justify-content:center"><button class="btn" id="again">Rejouer la saison</button>${s<8?`<button class="btn alt" id="nexts">Saison ${s+2} →</button>`:""}</div></div>`;
 $("again").addEventListener("click",()=>start(s));$("nexts")?.addEventListener("click",()=>start(s+1));
 if(ok)confetti();$("memo").scrollIntoView({behavior:"smooth",block:"start"});snap()};


/* fin de partie : Michael recrute */
const MICHAEL=`<svg viewBox="0 0 180 220" aria-hidden="true"><rect x="0" y="170" width="180" height="50" fill="#6b4f35"/><path d="M30 175 Q34 120 90 112 Q146 120 150 175Z" fill="#4a4f57"/><path d="M78 114 L90 175 L102 114Z" fill="#fff"/><path d="M86 118 L94 118 L97 160 L90 170 L83 160Z" fill="#c0262d"/><ellipse cx="90" cy="78" rx="30" ry="36" fill="#e9c4a0"/><path d="M58 70 Q58 36 92 36 Q122 38 121 68 Q112 52 96 50 Q76 50 66 62Z" fill="#2b241f"/><circle cx="79" cy="78" r="3.5" fill="#222"/><circle cx="101" cy="78" r="3.5" fill="#222"/><path d="M73 69 l10 -2 M97 67 l10 2" stroke="#2b241f" stroke-width="3"/><path d="M76 96 Q90 108 104 96" stroke="#7a3d2e" stroke-width="4" fill="#fff"/><rect x="128" y="146" width="28" height="34" rx="4" fill="#fafafa"/><path d="M156 154 q10 0 10 9 t-10 9" fill="none" stroke="#eee" stroke-width="4"/></svg>`;
const recruit=()=>{const tot=total(),ok=tot>=g.goal,max=MAX;
 $("memo").innerHTML=`<div class="memohead"><span>À :</span><span>Vous</span><span>De :</span><span>Michael Scott, directeur régional</span><span>Objet :</span><span>Votre embauche</span></div>
 <div class="recruit">${MICHAEL}<div>
 <h3 style="color:${ok?"var(--green)":"var(--red)"}">${ok?"Objectif atteint !":"Objectif raté…"}</h3>
 <p><b>${tot} Schrute Buck${tot>1?"s":""}</b> sur ${max} possibles. Il en fallait ${g.goal}.</p>
 <p>${ok?"Je ne vais pas tourner autour du pot : vous êtes la meilleure recrue que cette agence ait vue depuis… moi. Bienvenue chez Dunder Mifflin Scranton. Votre poste : assistant du directeur régional. Ne le dites pas à Dwight.":"Techniquement, c'est raté. Mais ici, on ne regarde pas les chiffres, on regarde le cœur. Et puis Toby est toujours là, alors j'ai besoin d'alliés. Vous êtes embauché quand même. Votre poste : stagiaire au comité des fêtes."}</p>
 <p class="sig">Michael Scott</p></div></div>
 <div class="giftend" id="giftend"><p class="actn">Avant le message de Michael</p>${GIFT}<h3 class="actt">Un dernier cadeau</h3><p class="actd">Pour vous remercier, et vous souhaiter la bienvenue dans l'équipe, un dernier cadeau va vous être remis.</p><button class="btn" id="giftok">J'ai reçu mon cadeau →</button></div>
 <div class="confroom" id="confroom" hidden><p class="actn">Salle de réunion</p><p class="actd">Michael vous a laissé sa vidéo de recrutement. La cassette est recollée. À vous de la mettre dans le magnétoscope.</p>
 <div id="tvzone"><div class="tv"><div class="crt" id="screen"><span class="av">AV 1</span></div><span class="tvbrand">Sanyo</span></div>
 <div class="vcr"><span class="slot"></span><span class="led" id="led"></span><span class="clock">--:--</span></div><div class="tvcart"><i></i><i></i></div></div>
 <button class="cass" id="reveal" aria-label="Insérer la cassette dans le magnétoscope">${tapeSVG(g.nt||5,g.nt||5,"join")}<span>Cliquez pour insérer la cassette</span></button></div>
 <div class="foot" style="justify-content:center"><button class="btn" id="again">Nouvelle partie</button></div>`;
 $("again").addEventListener("click",home);$("reveal").addEventListener("click",insert);$("giftok").addEventListener("click",()=>{$("giftend").hidden=true;$("confroom").hidden=false;$("confroom").scrollIntoView({behavior:"smooth",block:"start"})});
 if(ok)confetti();pop("Michael Scott",ok?"Vous êtes embauché ! Et pas comme Ryan, l'intérimaire. Pour de vrai.":"Je vous embauche quand même. Ne dites rien à Jan.",4200);
 $("memo").scrollIntoView({behavior:"smooth",block:"start"});snap()};
/* la cassette glisse dans le magnétoscope, la télé s'allume */
const insert=()=>{const c=$("reveal");if(!c||c.disabled)return;c.disabled=true;
 const v=document.createElement("video");v.id="vid";v.controls=true;v.setAttribute("playsinline","");v.preload="auto";v.src=VIDEO_DATA||VIDEO_FILE;v.style.display="none";$("screen").append(v);const pp=v.play();if(pp)pp.then(()=>{if(vPending===v)v.pause()}).catch(()=>{});vPending=v;
 const s=c.getBoundingClientRect(),t=document.querySelector(".vcr .slot").getBoundingClientRect();
 c.style.setProperty("--dx",(t.left+t.width/2-(s.left+s.width/2))+"px");c.style.setProperty("--dy",(t.top+t.height/2-(s.top+s.height/2))+"px");c.classList.add("in");
 const au=crackle();
 setTimeout(()=>{$("led").classList.add("on");document.querySelector(".vcr .clock").textContent="PLAY";$("screen").classList.add("static");au.start()},950);
 setTimeout(()=>{au.stop();const sc=$("screen");sc.classList.remove("static");sc.classList.add("off")},2500);
 setTimeout(reveal,3100)};
/* grésillement de télé, synthétisé (bruit blanc filtré) */
const crackle=()=>{let ctx,src,gn;try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return{start(){},stop(){}}}
 return{start(){try{const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let k=0;k<n;k++)d[k]=(Math.random()*2-1)*(Math.random()<.04?1:.35);
  src=ctx.createBufferSource();src.buffer=b;src.loop=true;const f=ctx.createBiquadFilter();f.type="bandpass";f.frequency.value=2600;f.Q.value=.6;gn=ctx.createGain();gn.gain.value=.22;src.connect(f).connect(gn).connect(ctx.destination);src.start()}catch(e){}},
  stop(){try{gn.gain.setTargetAtTime(0,ctx.currentTime,.05);setTimeout(()=>{src.stop();ctx.close()},400)}catch(e){}}}};
/* la vidéo en plein écran ; à la fin (ou avec ✕) elle revient dans la télé */
const fullOn=v=>{let o=$("vfull");if(!o){o=document.createElement("div");o.id="vfull";o.innerHTML=`<button id="vclose" aria-label="Fermer la vidéo">✕</button>`;document.body.append(o);$("vclose").addEventListener("click",()=>fullOff(v))}
 o.prepend(v);o.hidden=false;document.body.classList.add("vfull");const r=o.requestFullscreen||o.webkitRequestFullscreen;if(r)try{const q=r.call(o);if(q&&q.catch)q.catch(()=>{})}catch(e){}
 v.onended=()=>fullOff(v)};
const fullOff=v=>{const o=$("vfull");if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document).catch?.(()=>{});
 const sc=$("screen");if(sc){sc.classList.remove("off");sc.append(v)}if(o)o.hidden=true;document.body.classList.remove("vfull")};
document.addEventListener("fullscreenchange",()=>{const o=$("vfull");if(o&&!o.hidden&&!document.fullscreenElement){const v=$("vid");if(v)fullOff(v)}});
let vPending=null;
const reveal=async()=>{const z=$("tvzone");if($("confroom"))$("confroom").hidden=false;if($("giftend"))$("giftend").hidden=true;if($("reveal"))$("reveal").disabled=true;
 if(!$("screen"))z.innerHTML=`<div class="tv"><div class="crt" id="screen"></div><span class="tvbrand">Sanyo</span></div><div class="vcr"><span class="slot"></span><span class="led on" id="led"></span><span class="clock">PLAY</span></div><div class="tvcart"><i></i><i></i></div>`;
 const sc=$("screen");sc.classList.remove("static");[...sc.children].forEach(e=>{if(e!==vPending)e.remove()});const vv=vPending||Object.assign(document.createElement("video"),{id:"vid",controls:true});vv.setAttribute("playsinline","");vPending=null;vv.style.display="";vv.currentTime=0;sc.append(vv);
 const v=$("vid");const fallback=async()=>{const b=vblob||await getVideo();if(b){v.onerror=null;v.src=URL.createObjectURL(b);v.play().catch(()=>{})}else sc.innerHTML=`<div class="ph">La cassette est vide.<br>Placez « ${VIDEO_FILE} » à côté de la page, ou chargez-la avec le bouton Admin en bas à droite.</div>`};
 v.onerror=fallback;if(!v.src)v.src=VIDEO_DATA||VIDEO_FILE;if(v.error)fallback();fullOn(v);v.play().catch(()=>{})};

/* animations */
const punch=()=>{const r=$("stamp").getBoundingClientRect();for(let k=0;k<10;k++){const p=document.createElement("i");p.className="hp";p.style.left=r.left+r.width/2+"px";p.style.top=r.top+r.height/2+"px";p.style.setProperty("--x",(Math.random()*240-120)+"px");p.style.setProperty("--y",(Math.random()*-160-20)+"px");document.body.append(p);setTimeout(()=>p.remove(),1700)}};
const confetti=()=>{for(let k=0;k<40;k++){const p=document.createElement("i");p.className="hp";p.style.left=Math.random()*innerWidth+"px";p.style.top="-10px";p.style.background=["#fff","#f2c522","#e23b3b","#3fae5b"][k%4];p.style.setProperty("--x",(Math.random()*120-60)+"px");p.style.setProperty("--y",(innerHeight*.9)+"px");p.style.animationDuration=(1.6+Math.random()*1.5)+"s";document.body.append(p);setTimeout(()=>p.remove(),3300)}};
const chili=()=>{egg("chili");$("chili").classList.add("spill");pop("Kevin Malone","Le chili, c'est probablement ce que je fais de mieux. Et je viens de tout renverser sur la moquette.",4500);setTimeout(()=>$("chili").classList.remove("spill"),3400)};
const parkour=()=>{egg("parkour");document.body.classList.remove("parkour");void document.body.offsetWidth;document.body.classList.add("parkour");pop("Andy, Dwight et Michael","PARKOUR ! … HARDCORE PARKOUR !",3000);setTimeout(()=>document.body.classList.remove("parkour"),1600)};

/* objets du bureau */
$("stapler").addEventListener("click",()=>{const on=$("stapler").classList.toggle("injello");if(on){egg("jello");pop("Dwight Schrute","JIM ! Mon agrafeuse est encore dans la gelée !")}});
let mugN=0;$("mug").addEventListener("click",()=>{if(++mugN>=3){mugN=0;egg("mug");pop("Michael Scott","Le mug « meilleur boss du monde » ? Je l'ai acheté moi-même. Chez Spencer Gifts.")}});
$("teapot").addEventListener("click",()=>{egg("teapot");pop("Carte pliée, dans la théière","Pam, … (Jim l'a reprise avant que vous puissiez lire la suite.)",3800)});
$("pot").addEventListener("click",chili);
document.addEventListener("click",e=>{if(e.target.closest("#deadbulb")){egg("bulb");pop("Michael Scott","Une ampoule est grillée. Qui est responsable ? … Toby. C'est sûrement Toby.")}});
$("back").addEventListener("click",home);
$("forklift").addEventListener("click",()=>{const f=$("forklift");f.classList.remove("drive");void f.offsetWidth;f.classList.add("drive");egg("forklift");pop("Darryl Philbin","Michael ! Vous n'avez pas le droit de conduire le chariot élévateur. On en a parlé à la formation sécurité.")});
$("tlmclose").addEventListener("click",()=>$("tlm").classList.remove("show"));

/* clavier : Konami et parkour hors champ */
const K=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];let kp=0,buf="";
document.addEventListener("keydown",e=>{
 kp=(e.key===K[kp]||e.key.toLowerCase()===K[kp])?kp+1:(e.key===K[0]?1:0);
 if(kp===K.length){kp=0;egg("tlm");$("tlm").classList.add("show");$("tlmclose").focus()}
 if(e.key==="Escape")$("tlm").classList.remove("show");
 if(e.target.tagName!=="INPUT"&&e.key.length===1){buf=(buf+e.key.toLowerCase()).slice(-7);if(buf==="parkour"){buf="";parkour()}}});


/* mode admin (animateur) : bouton en bas à droite */
const hash=t=>{let h=2166136261;for(const ch of t)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h};
const ADMIN_HASH=hash("michaelscott");
let isAdmin=false;try{isAdmin=sessionStorage.getItem("office-admin")==="1"}catch(e){}
const adm=$("admin");
const admDraw=()=>{const run=g&&g.kind==="run",it=g&&g.items[g.i],q=it&&!it.mg&&g.i<g.items.length?cur():null;
 $("admbody").innerHTML=!isAdmin?`<form id="admlogin"><label for="admpw">Mot de passe</label><input id="admpw" type="password" autocomplete="off"><button class="btn">Entrer</button><p id="admerr" class="admerr"></p></form>`:
 `<p class="admsec">Aller à</p><div class="admrow"><button data-a="intro">Générique</button><button data-a="menu">Entrepôt</button><button data-a="endok">Fin, objectif atteint</button><button data-a="endko">Fin, objectif raté</button><button data-a="video">Vidéo de Michael</button></div>
 <p class="admsec">Mini-jeux</p><div class="admrow">${Object.entries(MJ.G).map(([k,m])=>`<button data-mg="${k}">${m.t}</button>`).join("")}</div>
 ${g&&g.i<g.items.length?`<p class="admsec">Partie en cours · étape ${g.i+1} sur ${g.items.length}${run?` · ${total()} / ${g.goal} Schrute Bucks`:""}</p>
 ${q?`<p class="admans">Réponse : <b>${q[2]}</b></p>`:""}
 <div class="admrow"><button data-a="skip">Passer l'étape</button>${q?`<button data-a="good">Compter juste (+3)</button>`:""}<button data-a="p1">+1 Schrute Buck</button><button data-a="p5">+5</button><button data-a="m1">−1</button><button data-a="m5">−5</button></div>`:""}
 <p class="admsec">Soirée</p><div class="admrow"><button data-a="regie">Charger la vidéo</button><button data-a="music">Charger la musique du générique</button><button data-a="reset">Remettre le solde à zéro</button><button data-a="logout">Quitter le mode admin</button></div>`;
 $("admlogin")?.addEventListener("submit",e=>{e.preventDefault();if(hash(norm($("admpw").value).replace(/ /g,""))===ADMIN_HASH){isAdmin=true;try{sessionStorage.setItem("office-admin","1")}catch(x){}admDraw();pop("Michael Scott","Bienvenue dans le bureau du directeur régional.",2600)}else{$("admerr").textContent="Ce n'est pas le bon mot de passe. Dwight a été prévenu.";$("admpw").select()}});
 setTimeout(()=>$("admpw")?.focus(),30)};
const adjust=d=>{if(!g)return;g.bonus=(g.bonus||0)+d;store.bucks=Math.max(0,store.bucks+d);save();bucks();
 const bar=document.querySelector(".goalbar i");if(bar&&g.goal){bar.style.width=Math.min(100,total()/g.goal*100)+"%";const sp=bar.parentElement.previousSibling;if(sp)sp.textContent=total()+" / "+g.goal+" Schrute Bucks"}snap()};
const fakeRun=ok=>{const goal=goalOf(ch.f);g={kind:"run",items:[],i:0,res:[],goal,bonus:ok?goal:Math.floor(goal/2)}};
$("admbtn").addEventListener("click",()=>{adm.hidden=false;admDraw()});
$("admclose").addEventListener("click",()=>adm.hidden=true);
adm.addEventListener("click",e=>{if(e.target===adm){adm.hidden=true;return}const b=e.target.closest("button[data-a],button[data-mg]");if(!b)return;const a=b.dataset.a;
 if(b.dataset.mg){if(stopMJ){stopMJ();stopMJ=null}g={kind:"mg",items:[{mg:b.dataset.mg}],i:0,res:[],phase:"type"};adm.hidden=true;endIntro();begin();return}
 if(a==="intro"){adm.hidden=true;home();$("intro").className="";$("skip").hidden=false;runIntro()}
 if(a==="menu"){adm.hidden=true;endIntro();home()}
 if(a==="endok"||a==="endko"){adm.hidden=true;endIntro();if(stopMJ){stopMJ();stopMJ=null}fakeRun(a==="endok");document.body.classList.add("playing");recruit()}
 if(a==="video"){adm.hidden=true;endIntro();if(stopMJ){stopMJ();stopMJ=null}if(!$("reveal")){fakeRun(true);document.body.classList.add("playing");recruit()}reveal()}
 if(a==="skip"&&g){adm.hidden=true;if(g.res[g.i]==null)g.res[g.i]=0;g.i++;g.phase="type";draw(true)}
 if(a==="good"&&g){adm.hidden=true;if(g.phase==="done")return;finish(3)}
 if(a==="p1")adjust(1);if(a==="p5")adjust(5);if(a==="m1")adjust(-1);if(a==="m5")adjust(-5);
 if(a==="regie"){adm.hidden=true;$("vfile").click()}
 if(a==="music"){adm.hidden=true;$("mfile").click()}
 if(a==="reset"){store.bucks=0;save();bucks();pop("Régie","Solde remis à zéro.",2000)}
 if(a==="logout"){isAdmin=false;try{sessionStorage.removeItem("office-admin")}catch(x){}adm.hidden=true}
 if(!adm.hidden)admDraw()});
addEventListener("keydown",e=>{if(e.key==="Escape")adm.hidden=true});

/* rechargement à chaud : on garde la partie en cours */
function snap(){window.claude?.hot?.snapshot?.(()=>({g,bucks:store.bucks}))}
const boot=d=>{if(d&&d.g)endIntro();bucks();setDays(false);days=0;$("days").textContent=0;drawEggs();home();
 if(d&&d.g&&d.g.items){g=d.g;if(g.phase==="done"){g.i++;g.phase="type"}document.body.classList.add("playing");draw(false)}};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
}
