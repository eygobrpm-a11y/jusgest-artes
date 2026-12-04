#!/usr/bin/env python3
"""Posts de notícia do feed @jus.gest — modelos A e B (aprovados por Gabriel em 03/12/2026, usar revezados).
uso: python3 feed.py A|B foto.jpg "Crédito da foto" "RÓTULO · DATA" "Manchete com *uma palavra* em itálico" saida.png
A = foto em cima + faixa azul-marinho; B = papel editorial (manchete em cima, foto embaixo).
Regras: uma só palavra entre *asteriscos*; sem gradiente; sem caixa alta; manchete curta (até ~70 caracteres)."""
import sys,os,re,subprocess,tempfile,html
H=os.path.dirname(os.path.abspath(__file__))
mod,foto,cred,rot,tit,out=sys.argv[1:7]
foto=os.path.abspath(foto);F=H+'/fontes/';LOGO=os.path.abspath(H+'/../idv/logo/jusgest-simbolo-500.png')
def T(s,cor): return re.sub(r'\*(.+?)\*',lambda m:f'<i style="color:{cor}">{m.group(1)}</i>',html.escape(s))
css=f'''@font-face{{font-family:Fr;src:url(file://{F}Fraunces-Variavel.ttf)}}
@font-face{{font-family:Fr;font-style:italic;src:url(file://{F}Fraunces-Variavel-Italico.ttf)}}
@font-face{{font-family:Px;font-weight:600;src:url(file://{F}IBMPlexSans-SemiBold.ttf)}}
@font-face{{font-family:Mo;src:url(file://{F}IBMPlexMono-Medium.ttf)}}
*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1080px;height:1350px;position:relative;overflow:hidden}}
.ph{{position:absolute;background:url(file://{foto}) center/cover}}
.sq{{width:76px;height:76px;background:#000D27;border-radius:10px;display:flex;align-items:center;justify-content:center}}.sq img{{width:60px}}
.lab{{font-family:Mo;font-size:24px;letter-spacing:.18em;text-transform:uppercase;display:flex;align-items:center;gap:18px}}
.lab:before{{content:'';display:block;width:64px;height:2px;background:currentColor}}
h1{{font-family:Fr;font-weight:500;font-size:{{fs}}px;line-height:1.04;letter-spacing:-.01em;font-variation-settings:'opsz' 60,'wght' 560}}
h1 i{{font-style:italic}}.cr{{font-family:Mo;font-size:18px;letter-spacing:.04em;position:absolute}}'''
n=len(re.sub(r'\*','',tit)); fs=78 if n<=60 else 70 if n<=75 else 62
css=css.replace('{fs}',str(fs))
if mod=='A':
    body=f'''<body style="background:#000D27"><div class="ph" style="left:0;right:0;top:0;height:840px"></div>
<div class="sq" style="position:absolute;left:56px;top:56px"><img src="file://{LOGO}"></div>
<div class="cr" style="right:24px;top:802px;color:rgba(249,246,240,.88)">{html.escape(cred)}</div>
<div style="position:absolute;left:64px;right:64px;top:900px;color:#F9F6F0"><div class="lab" style="color:#D4AB67">{html.escape(rot)}</div>
<h1 style="margin-top:26px">{T(tit,'#D4AB67')}</h1></div></body>'''
else:
    body=f'''<body style="background:#F9F6F0"><div style="position:absolute;left:64px;top:64px;display:flex;align-items:center;gap:14px">
<div class="sq" style="width:60px;height:60px;border-radius:8px"><img style="width:48px" src="file://{LOGO}"></div>
<span style="font-family:Px;font-weight:600;font-size:32px;color:#0C1628">Jus<span style="color:#8A5D22">Gest</span></span></div>
<div class="lab" style="position:absolute;right:64px;top:84px;color:#8A5D22">{html.escape(rot)}</div>
<div style="position:absolute;left:64px;right:64px;top:170px;color:#0C1628"><h1 style="font-size:{fs-4}px">{T(tit,'#8A5D22')}</h1></div>
<div class="ph" style="top:470px;left:64px;right:64px;height:760px;border-radius:4px"></div>
<div class="cr" style="left:64px;top:1250px;color:#4F5869">{html.escape(cred)}</div></body>'''
d=tempfile.mkdtemp();p=d+'/p.html';open(p,'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head>{body}</html>')
js=f'''const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const g=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await g.goto('file://{p}');await g.evaluate(()=>document.fonts.ready);await g.waitForTimeout(300);await g.screenshot({{path:'{os.path.abspath(out)}',type:'{'jpeg' if out.lower().endswith(('jpg','jpeg')) else 'png'}'}});await b.close()}})();'''
open(d+'/r.js','w').write(js)
subprocess.run(['node',d+'/r.js'],check=True,env={**os.environ,'NODE_PATH':subprocess.check_output(['npm','root','-g']).decode().strip()})
print(out)
