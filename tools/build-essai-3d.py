import sys
R='/home/user/The-Office-Quest/'
three=open(R+'js/vendor/three-bundle.js').read();j3=open(R+'js/jeux3d.js').read();css=open(R+'css/jeux3d.css').read()
html=f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Essai 3D · Bataille de boulettes</title>
<style>
body{{margin:0;background:#1d1b18;color:#f3f0e6;font:16px/1.5 "Work Sans",Arial,sans-serif}}
main{{max-width:1100px;margin:0 auto;padding:18px}}
h1{{font:900 28px "Work Sans",Arial,sans-serif;margin:0 0 4px}} p.how{{margin:0 0 12px;color:#c9c2b0}}
.btn{{font:800 16px "Work Sans",Arial,sans-serif;padding:12px 22px;border-radius:8px;border:0;background:#ffc93c;color:#1d1b18;cursor:pointer}}
#start{{position:absolute;inset:0;display:grid;place-content:center;gap:12px;background:radial-gradient(circle,rgba(20,22,28,.6),rgba(20,22,28,.92));z-index:5;text-align:center}}
#start h2{{font:900 clamp(26px,5vw,52px) "Work Sans",Arial,sans-serif;margin:0;color:#ffc93c}}
#res{{margin-top:12px;font-size:18px}} #wrap{{position:relative}}
{css}
</style></head><body><main>
<h1>Essai 3D · Bataille de boulettes</h1>
<p class="how">Visez avec la souris ou le doigt, cliquez pour lancer. Quand un « ! » rouge apparaît, mettez-vous à couvert : Espace, clic droit, ou le bouton « À couvert ». Trois vagues, puis le chef des Achats.</p>
<div id="wrap"><div id="game"></div><div id="start"><h2>Bataille de boulettes</h2><p>Épreuve 1 · esprit d'équipe</p><div><button class="btn" id="go">▶ Jouer</button></div></div></div>
<p id="res"></p>
</main>
<script>{three}</script>
<script>{j3}</script>
<script>
let stop=null;const go=()=>{{document.getElementById("start").style.display="none";document.getElementById("res").textContent="";if(stop)stop();const g=document.getElementById("game");g.innerHTML="";
 stop=JEUX3D.run("boulettes",g,(sc,msg)=>{{document.getElementById("res").innerHTML="<b>+"+sc+" Schrute Bucks.</b> "+msg+' <button class="btn" id="again">Rejouer</button>';document.getElementById("again").onclick=go}})}};
document.getElementById("go").onclick=go;
</script></body></html>'''
open(sys.argv[1],'w').write(html);print(len(html))
