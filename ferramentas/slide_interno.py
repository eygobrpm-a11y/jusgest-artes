#!/usr/bin/env python3
"""Slide interno de carrossel (papel editorial, 1080x1350), combina com o modelo B.
uso: python3 slide_interno.py n/total "Título com *palavra*" "linha1|linha2|..." saida.jpg   (linhas: 'Rótulo — texto')"""
import sys,os,re,html,tempfile
H=os.path.dirname(os.path.abspath(__file__))+'/modelos-feed/';F=H+'fontes/';LOGO=os.path.abspath(H+'../idv/logo/jusgest-simbolo-500.png')
n,tit,itens,out=sys.argv[1:5]
def T(s): return re.sub(r'\*(.+?)\*',lambda m:f'<i style="color:#8A5D22">{m.group(1)}</i>',html.escape(s))
li=''
for it in itens.split('|'):
    a,_,b=it.partition(' — ')
    li+=f'<div class="it"><div class="a">{html.escape(a)}</div><div class="b">{html.escape(b)}</div></div>'
css=f'''@font-face{{font-family:Fr;src:url(file://{F}Fraunces-Variavel.ttf)}}
@font-face{{font-family:Fr;font-style:italic;src:url(file://{F}Fraunces-Variavel-Italico.ttf)}}
@font-face{{font-family:Px;font-weight:400;src:url(file://{F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Px;font-weight:600;src:url(file://{F}IBMPlexSans-SemiBold.ttf)}}
@font-face{{font-family:Mo;src:url(file://{F}IBMPlexMono-Medium.ttf)}}
*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1080px;height:1350px;background:#F9F6F0;position:relative;overflow:hidden;color:#0C1628}}
.sq{{position:absolute;left:64px;top:64px;width:60px;height:60px;background:#000D27;border-radius:8px;display:flex;align-items:center;justify-content:center}}.sq img{{width:48px}}
.n{{position:absolute;right:64px;top:84px;font-family:Mo;font-size:24px;letter-spacing:.18em;color:#8A5D22}}
h1{{position:absolute;left:64px;right:64px;top:170px;font-family:Fr;font-weight:500;font-size:74px;line-height:1.05;font-variation-settings:'opsz' 60,'wght' 560}}
.l{{position:absolute;left:64px;right:64px;top:420px}}
.it{{border-top:2px solid #D9D2C3;padding:26px 0}}.a{{font-family:Mo;font-size:25px;letter-spacing:.06em;color:#8A5D22;margin-bottom:10px}}.b{{font-family:Px;font-size:40px;line-height:1.3}}
.f{{position:absolute;left:64px;bottom:56px;font-family:Mo;font-size:21px;color:#4F5869;letter-spacing:.04em}}'''
body=f'<body><div class="sq"><img src="file://{LOGO}"></div><div class="n">{n}</div><h1>{T(tit)}</h1><div class="l">{li}</div></body>'
d=tempfile.mkdtemp();p=d+'/p.html';open(p,'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head>{body}</html>')
js=f'''const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const g=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await g.goto('file://{p}');await g.evaluate(()=>document.fonts.ready);await g.waitForTimeout(300);await g.screenshot({{path:'{os.path.abspath(out)}',type:'jpeg',quality:93}});await b.close()}})();'''
open(d+'/s.js','w').write(js)
import subprocess;subprocess.run(['node',d+'/s.js'],check=True,env={**os.environ,'NODE_PATH':subprocess.run(['npm','root','-g'],capture_output=True,text=True).stdout.strip()})
