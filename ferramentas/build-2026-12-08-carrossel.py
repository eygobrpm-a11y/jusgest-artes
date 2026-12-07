#!/usr/bin/env python3
"""Carrossel "Preso em flagrante: as próximas 24 horas" (teste de feed para envio/salvamento, aprovado por Gabriel em 07/12/2026).
Capa no modelo A com cena do nosso Reel da custódia (personagem fictício); cartões internos em papel, com a fonte legal no rodapé.
Texto conferido no CPP compilado do Planalto em 07/12/2026 (arts. 304, 306, 310, 319 e 321)."""
import os,re,html,subprocess,tempfile
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__));FM=H+'/modelos-feed/';F=FM+'fontes/'
LOGO=os.path.abspath(H+'/idv/logo/jusgest-simbolo-500.png');OUT=os.path.abspath(H+'/../2026-12-08')+'/'
CRED='Cena do Reel da custódia do @jus.gest · personagem fictício'
def capa():
    im=Image.open(H+'/real/reel-custodia-prisao-caio.jpg').convert('RGB').crop((0,190,1080,1030)).resize((1080,840),Image.LANCZOS)
    ov=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(ov);d.rectangle((0,796,1080,840),fill=(0,13,39,215))
    im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB');d=ImageDraw.Draw(im)
    f=ImageFont.truetype(F+'IBMPlexMono-Medium.ttf',19);d.text((1080-24-d.textlength(CRED,font=f),806),CRED,font=f,fill=(249,246,240))
    p='/tmp/capa-prep.jpg';im.save(p,quality=95)
    subprocess.run(['python3',FM+'feed.py','A',p,' ','Direito penal · passo a passo','Preso em flagrante: o que acontece nas próximas *24 horas*',OUT+'feed-4-carrossel-preso-24h-1.jpg'],check=True)
def T(s): return re.sub(r'\*(.+?)\*',lambda m:f'<i style="color:#8A5D22">{m.group(1)}</i>',html.escape(s))
def interno(n,tit,itens,fonte,out):
    li=''.join(f'<div class="it"><div class="a">{html.escape(a)}</div><div class="b">{html.escape(b)}</div></div>' for a,b in itens)
    css=f'''@font-face{{font-family:Fr;src:url(file://{F}Fraunces-Variavel.ttf)}}
@font-face{{font-family:Fr;font-style:italic;src:url(file://{F}Fraunces-Variavel-Italico.ttf)}}
@font-face{{font-family:Px;font-weight:400;src:url(file://{F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Mo;src:url(file://{F}IBMPlexMono-Medium.ttf)}}
*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1080px;height:1350px;background:#F9F6F0;position:relative;overflow:hidden;color:#0C1628;display:flow-root}}
.sq{{position:absolute;left:64px;top:64px;width:60px;height:60px;background:#000D27;border-radius:8px;display:flex;align-items:center;justify-content:center}}.sq img{{width:48px}}
.n{{position:absolute;right:64px;top:84px;font-family:Mo;font-size:24px;letter-spacing:.18em;color:#8A5D22}}
h1{{margin:168px 64px 0;font-family:Fr;font-weight:500;font-size:84px;line-height:1.04;font-variation-settings:'opsz' 60,'wght' 560}}
.l{{margin:64px 64px 0}}
.it{{border-top:2px solid #D9D2C3;padding:34px 0}}.a{{font-family:Mo;font-size:27px;letter-spacing:.06em;color:#8A5D22;margin-bottom:12px}}.b{{font-family:Px;font-size:44px;line-height:1.28}}
.f{{position:absolute;left:64px;right:64px;bottom:56px;font-family:Mo;font-size:21px;color:#4F5869;letter-spacing:.04em;border-top:2px solid #D9D2C3;padding-top:18px}}'''
    body=f'<body><div class="sq"><img src="file://{LOGO}"></div><div class="n">{n}</div><h1>{T(tit)}</h1><div class="l">{li}</div><div class="f">{html.escape(fonte)}</div></body>'
    d=tempfile.mkdtemp();p=d+'/p.html';open(p,'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head>{body}</html>')
    js=f'''const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const g=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await g.goto('file://{p}');await g.evaluate(()=>document.fonts.ready);await g.waitForTimeout(300);
const o=await g.evaluate(()=>{{const l=document.querySelector('.l').getBoundingClientRect(),f=document.querySelector('.f').getBoundingClientRect(),h=document.querySelector('h1').getBoundingClientRect();return [Math.round(h.bottom),Math.round(l.top),Math.round(l.bottom),Math.round(f.top)]}});console.log('{os.path.basename(out)}',o);
await g.screenshot({{path:'{out}',type:'jpeg',quality:93}});await b.close()}})();'''
    open(d+'/s.js','w').write(js)
    subprocess.run(['node',d+'/s.js'],check=True,env={**os.environ,'NODE_PATH':subprocess.run(['npm','root','-g'],capture_output=True,text=True).stdout.strip()})
S=[
 ('2/6','Na *delegacia*',[
   ('Quem prendeu','O delegado ouve o condutor, que assina e recebe o recibo de entrega do preso.'),
   ('Testemunhas e preso','Depois ouve as testemunhas e interroga o preso sobre a acusação.'),
   ('O auto','No fim, tudo é registrado no auto de prisão em flagrante.')],'CPP, art. 304'),
 ('3/6','A prisão é *avisada* na hora',[
   ('Imediatamente','O juiz, o Ministério Público e a família do preso, ou quem ele indicar, são avisados da prisão e do local.'),
   ('Em até 24 horas','O auto vai ao juiz. Se o preso não informar um advogado, uma cópia vai à Defensoria Pública.'),
   ('Nota de culpa','No mesmo prazo, o preso recebe o motivo da prisão e os nomes do condutor e das testemunhas.')],'CPP, art. 306, caput, §§ 1º e 2º'),
 ('4/6','A audiência de *custódia*',[
   ('Prazo','Em até 24 horas da prisão, o preso é ouvido por um juiz, com a defesa e o Ministério Público.'),
   ('Por vídeo','Desde a Lei 15.358/2026, a lei manda fazer por videoconferência em tempo real. Presencial só em força maior.'),
   ('Defesa','Antes, conversa reservada com o defensor. Na oitiva, o preso fica sozinho na sala, salvo o defensor.')],'CPP, art. 310, caput e §§ 9º, 10 e 13 (Lei 15.358/2026)'),
 ('5/6','O juiz escolhe um de *três* caminhos',[
   ('1 · Relaxar','A prisão foi ilegal e é desfeita.'),
   ('2 · Liberdade provisória','Com ou sem fiança. Pode vir com medidas, como a tornozeleira.'),
   ('3 · Preventiva','Se houver os requisitos do art. 312 e as outras medidas não bastarem.')],'CPP, art. 310, I a III; arts. 319, IX, e 321'),
 ('6/6','Solto não é *absolvido*',[
   ('O processo continua','A custódia analisa a prisão. A culpa é decidida depois, no processo.'),
   ('No STF','A custódia por vídeo é questionada nas ADIs 7952, 7956, 7957 e 7958, ainda sem julgamento.'),
   ('Manda pra quem precisa saber','Salva para consultar quando precisar e segue o @jus.gest.')],'STF, andamento das ADIs conferido em 7/12/2026'),
]
if __name__=='__main__':
    capa()
    for i,(n,t,it,fo) in enumerate(S,2): interno(n,t,it,fo,OUT+f'feed-4-carrossel-preso-24h-{i}.jpg')
