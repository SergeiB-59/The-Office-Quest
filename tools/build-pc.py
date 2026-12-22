#!/usr/bin/env python3
"""Assemble le quiz en un seul fichier HTML, à ouvrir d'un double-clic sur PC.

Usage : python3 tools/build-pc.py sortie.html [video.mp4] [musique.mp3] [plan=photo.jpg ...]
La vidéo et la musique du générique, si elles sont données, sont intégrées dans le fichier.
plan=photo.jpg remplace le dessin du plan numéro « plan » du générique par la photo (fichier PC uniquement).
"""
import base64, json, pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1])
html = (root / "index.html").read_text(encoding="utf-8")
css = (root / "css/style.css").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="css/style.css">', "<style>\n" + css + "</style>")

def script(m):
    code = (root / m.group(1)).read_text(encoding="utf-8")
    if m.group(1) == "js/app.js" and len(sys.argv) > 2:
        data = base64.b64encode(pathlib.Path(sys.argv[2]).read_bytes()).decode()
        code = code.replace('const VIDEO_DATA=""', 'const VIDEO_DATA="data:video/mp4;base64,' + data + '"', 1)
    if m.group(1) == "js/app.js" and len(sys.argv) > 3:
        data = base64.b64encode(pathlib.Path(sys.argv[3]).read_bytes()).decode()
        code = code.replace('MUSIC_DATA=""', 'MUSIC_DATA="data:audio/mpeg;base64,' + data + '"', 1)
    if m.group(1) == "js/generique.js" and len(sys.argv) > 4:
        ph = {}
        for a in sys.argv[4:]:
            k, f = a.split("=", 1)
            ph[k] = "data:image/jpeg;base64," + base64.b64encode(pathlib.Path(f).read_bytes()).decode()
        code = code.replace("const PHOTOS={};", "const PHOTOS=" + json.dumps(ph) + ";", 1)
    return "<script>\n" + code + "</script>"

html = re.sub(r'<script src="(js/[a-z]+\.js)"></script>', script, html)
out.write_text(html, encoding="utf-8")
print(out, out.stat().st_size, "octets")
