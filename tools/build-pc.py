#!/usr/bin/env python3
"""Assemble le quiz en un seul fichier HTML, à ouvrir d'un double-clic sur PC.

Usage : python3 tools/build-pc.py sortie.html [video.mp4]
La vidéo, si elle est donnée, est intégrée dans le fichier pour la révélation finale.
"""
import base64, pathlib, re, sys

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
    return "<script>\n" + code + "</script>"

html = re.sub(r'<script src="(js/[a-z]+\.js)"></script>', script, html)
out.write_text(html, encoding="utf-8")
print(out, out.stat().st_size, "octets")
