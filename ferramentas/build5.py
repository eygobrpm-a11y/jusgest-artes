import os,sys,json
OUT=sys.argv[1]
exec(open(os.path.dirname(os.path.abspath(__file__))+'/lib3.py').read())
EXTRA='''<style>
.c{position:absolute;inset:0;padding:0 72px 150px;display:flex;flex-direction:column;justify-content:center}.c .rule{flex:none}
.c .cat{font-size:24px}
.c h2{font-weight:700;font-size:82px;line-height:1.06;letter-spacing:-.015em;margin-top:22px}
.c h2 b{color:#D4AB67}.paper.c h2 b{color:#8A5D22}
.c .art{font-family:'IBM Plex Mono';font-weight:500;font-size:34px;margin-top:34px;color:#D4AB67}.paper.c .art{color:#8A5D22}
.c p{font-size:42px;line-height:1.4;margin-top:26px;color:#DCE1E8}.paper.c p{color:#26324A}
.c ul{list-style:none;margin-top:26px}.c li{font-size:40px;line-height:1.35;padding:16px 0 16px 46px;position:relative;border-top:1px solid rgba(212,171,103,.35)}
.c li:before{content:'';position:absolute;left:0;top:38px;width:22px;height:8px;background:#D4AB67}
.c .note{font-size:30px;color:#9AA6B4;margin-top:30px}.paper.c .note{color:#4F5869}
.c .ft{position:absolute;left:72px;right:72px;bottom:44px;display:flex;justify-content:space-between;align-items:center;font-family:'IBM Plex Mono';font-size:21px;color:#9AA6B4}
.paper.c .ft{color:#4F5869}
.c .ft .lg{display:flex;align-items:center;gap:10px;font-family:'IBM Plex Sans';font-weight:600;font-size:24px;color:inherit}
.c .ft img{width:34px;background:#000D27;border-radius:6px;padding:3px}.c .ft i{font-style:normal;color:#D4AB67}
</style>'''
def C(cat,title,body,page,tone='navy',h=1350):
    return pg(h,EXTRA+f'''<div class="c {tone}"><div class="rule"></div><div class="cat">{cat}</div><h2>{title}</h2>{body}
<div class="ft"><span class="lg"><img src="{LOGO}"><span>Jus<i>Gest</i></span></span><span>{page}</span></div></div>''')
RL='file://'+I+'real/'
def Rp(photo,w,h,credit,cat,title,sub,foot_l,foot_r,size=64,H=1350,src=None):
    ph=round(1080*h/w)
    src=src or RL+photo
    return pg(H,EXTRA+f'''<img src="{src}" style="position:absolute;top:0;left:0;width:1080px;height:{ph}px;display:block">
<div style="position:absolute;top:{ph}px;left:0;right:0;height:40px;background:#000D27;display:flex;align-items:center;justify-content:flex-end;padding:0 24px;font-family:'IBM Plex Mono';font-size:18px;color:#9AA6B4">{credit}</div>
<div class="band navy" style="top:{ph+40}px;bottom:90px;display:flex;flex-direction:column;justify-content:center"><div style="display:flex;justify-content:space-between;align-items:center"><div><div class="rule" style="margin-bottom:18px"></div><div class="cat">{cat}</div></div><div class="logo" style="position:static;padding:0"><img src="{LOGO}"><span>Jus<i>Gest</i></span></div></div>
<h1 style="font-size:{size}px">{title}</h1>{f'<p class="sub" style="font-size:{round(size*0.48)}px;margin-top:18px">{sub}</p>' if sub else ''}</div>
<div class="foot" style="bottom:34px"><span>{foot_l}</span><span>{foot_r}</span></div>''')
P={}
F='feed/'
P[F+'1-usucapiao-uhe-lajeado']=Rp('lago-lajeado.jpg',1280,720,'Lago da UHE Lajeado (TO) · Foto: Paulo H. Lima de Jesus/Wikimedia Commons (CC BY-SA 4.0)','STJ · Direito civil · Tocantins','Área alagada por hidrelétrica não pode ser <b>usucapida</b>','STJ manteve decisão do TJTO sobre terreno no lago da UHE Lajeado.','REsp 2.230.789 · 02/12/2026','Fonte na legenda',size=78)
P[F+'2-operacao-18-minutos']=Rp('stj-noronha-maxrocha.png',708,472,'Ministro João Otávio de Noronha, relator · Foto: Max Rocha/STJ','STJ · Penal','STJ torna <b>réus</b> 4 desembargadores e 2 juízes do TJMA','Operação 18 Minutos. Receber a denúncia não é condenar.','Inq 1636 · 02/12/2026','@jus.gest',size=72)
# carrossel recesso
R='feed/3-carrossel-recesso/'
P[R+'1-capa']=C('Prazos · Recesso forense','De 20/12 a 20/01 o prazo <b>para</b>. Mas não em todo processo.','<p>Cível, trabalhista e penal: o que diz a lei.</p><div class="art" style="margin-top:60px;font-size:30px">SALVE PARA CONSULTAR · ARRASTE →</div>','1/6')
P[R+'2-civel']=C('Processo civil','O prazo fica <b>suspenso</b> de 20/12 a 20/01.','<div class="art">CPC, art. 220</div><p>"Suspende-se o curso do prazo processual nos dias compreendidos entre 20 de dezembro e 20 de janeiro, inclusive."</p><p class="note">No período não há audiências nem sessões de julgamento (§ 2º).</p>','2/6')
P[R+'3-trabalhista']=C('Processo do trabalho','Na Justiça do Trabalho, <b>a mesma regra</b>.','<div class="art">CLT, art. 775-A</div><p>Suspensão do prazo processual de 20 de dezembro a 20 de janeiro, inclusive. Também sem audiências nem sessões de julgamento.</p><p class="note">Incluído pela Lei 13.545/2017.</p>','3/6',tone='paper')
P[R+'4-penal']=C('Processo penal','No penal também para, <b>com exceções</b>.','<div class="art">CPP, art. 798-A</div><ul><li>Réus presos, nos processos ligados à prisão</li><li>Procedimentos da Lei Maria da Penha</li><li>Medidas urgentes, por despacho fundamentado do juiz</li></ul><p class="note">Nesses casos o prazo corre normalmente. Incluído pela Lei 14.365/2022.</p>','4/6')
P[R+'5-cuidados']=C('Antes de fechar o escritório','Três cuidados que <b>evitam susto</b> em janeiro.','<ul><li><b style="color:#8A5D22">Suspender não é zerar:</b> o prazo volta a correr de onde parou.</li><li><b style="color:#8A5D22">Só prazo processual:</b> prescrição e decadência seguem regras próprias (CPC, art. 219, par. único).</li><li><b style="color:#8A5D22">Cada tribunal publica seu calendário.</b> Confira o do seu.</li></ul>','5/6',tone='paper')
P[R+'6-cta']=C('Salve e compartilhe','Mande para quem cuida dos <b>prazos</b> do escritório.','<p>Notícia jurídica todo dia, com fonte oficial: siga @jus.gest.</p><p class="note">Fontes: Lei 13.105/2015 (CPC), Decreto-Lei 5.452/1943 (CLT) e Decreto-Lei 3.689/1941 (CPP), no site do Planalto. Conteúdo informativo, não é consulta jurídica.</p>','6/6')
# post 4: feriado STJ civel x penal
P[F+'4-feriado-stj-civel-x-penal']=Rp('stj-fachada-maxrocha.jpg',1024,683,'Edifício-sede do STJ · Foto: Max Rocha/STJ (CC BY-ND)','STJ · Prazos','STJ fecha em 7 e 8/12. No cível o prazo <b>para</b>; no penal, <b>corre</b>.','Entenda a diferença na legenda.','Portaria STJ/GDG 1.010/2025','@jus.gest',size=72)
# post 5: JusGest (institucional)
P[F+'5-jusgest-dezembro']=Rp('',1600,1000,'Painel do JusGest · Conta de demonstração · dados fictícios','JusGest · Gestão de prazos','Feriado, recesso, plantão. Em dezembro, <b>todo prazo</b> confunde.','DJEN, Eproc, SEEU, PJe e STJ num só painel, com aviso no WhatsApp.','30 dias grátis · jusgest.com.br','Link na bio',size=74,src='file://'+I+'idv/telas-exemplo/painel-computador-demonstracao.png')
# stories
S='stories/'
P[S+'1-plantao-tjto']=pg(1920,EXTRA+f'''<img src="{RL}tjto-sede-aerea.jpg" style="position:absolute;top:0;left:0;width:1080px;height:720px"><div style="position:absolute;top:720px;left:0;right:0;height:40px;background:#000D27;display:flex;align-items:center;justify-content:flex-end;padding:0 24px;font-family:IBM Plex Mono;font-size:18px;color:#9AA6B4">Sede do TJTO, Palmas · Foto: TJTO</div><div class="c navy" style="top:760px;padding-bottom:140px"><div class="rule"></div><div class="cat">TJTO · Plantão 2º grau</div><h2 style="font-size:68px">De 4/12 (18h) a 11/12 (11h59): <b>Des. Adolfo Amaro Mendes</b></h2><p style="font-size:40px">Portaria nº 3613/2026, publicada no Diário da Justiça nº 6228, de 27/11/2026.</p><p class="note" style="font-size:30px">Fonte: tjto.jus.br · Notícias, 01/12/2026</p><div class="ft"><span class="lg"><img src="{LOGO}"><span>Jus<i>Gest</i></span></span><span>@jus.gest</span></div></div>''')
P[S+'2-enquete']=pg(1920,EXTRA+f'''<div class="c paper" style=""><div class="rule"></div><div class="cat">Enquete</div><h2 style="font-size:90px">O recesso suspende o prazo de <b>réu preso</b>?</h2><p style="font-size:40px">Responda na enquete. A resposta sai no próximo story.</p><div style="margin-top:80px;height:300px;border:3px dashed #8A5D22;border-radius:24px;display:flex;align-items:center;justify-content:center;font-family:'IBM Plex Mono';font-size:28px;color:#8A5D22">[espaço da figurinha de enquete: Sim / Não]</div><div class="ft"><span class="lg"><img src="{LOGO}"><span>Jus<i>Gest</i></span></span><span>@jus.gest</span></div></div>''')
P[S+'3-resposta']=pg(1920,EXTRA+f'''<div class="c navy" style=""><div class="rule"></div><div class="cat">Resposta</div><h2 style="font-size:96px"><b>Não.</b> O prazo corre normalmente.</h2><p style="font-size:42px">O CPP suspende os prazos de 20/12 a 20/01, mas excetua os processos de réus presos ligados à prisão (art. 798-A, I).</p><p style="font-size:40px">Carrossel completo no feed.</p><div class="ft"><span class="lg"><img src="{LOGO}"><span>Jus<i>Gest</i></span></span><span>@jus.gest</span></div></div>''')
P[S+'4-usucapiao']=Rp('lago-lajeado.jpg',1280,720,'Lago da UHE Lajeado · Foto: Paulo H. Lima de Jesus/Wikimedia Commons (CC BY-SA 4.0)','STJ · Tocantins','Lago da UHE Lajeado: área alagada é <b>bem da União</b>','Para o STJ, não cabe usucapião. Toque para ler o post completo.','REsp 2.230.789','@jus.gest',size=104,H=1920)
os.makedirs(OUT+'/html',exist_ok=True);jobs=[]
for k,html in P.items():
    f=OUT+'/html/'+k.replace('/','__')+'.html';open(f,'w').write(html)
    jobs.append({'html':f,'png':f'{OUT}/{k}.png','h':1920 if k.startswith('stories') else 1350})
json.dump(jobs,open(OUT+'/jobs.json','w'));print(len(jobs))
