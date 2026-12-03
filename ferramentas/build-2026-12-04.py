import os,sys,json
OUT=sys.argv[1]
FER='/home/user/jusgest-artes/ferramentas/'
src=open(FER+'build5.py').read()
defs=src.split("P={}")[0].replace("exec(open(os.path.dirname(os.path.abspath(__file__))+'/lib3.py').read())","exec(open(FER+'lib3.py').read().replace(\"os.path.dirname(os.path.abspath(__file__))+'/'\",\"FER\"))")
exec(defs)
P={}
P['feed-2-mes-do-juri-tocantins']=Rp('tjto-sede-aerea.jpg',*__import__('PIL.Image',fromlist=['x']).open(FER+'real/tjto-sede-aerea.jpg').size,'Sede do TJTO, Palmas · Foto: TJTO','TJTO · Tribunal do Júri','Mês do Júri no Tocantins: <b>82 julgamentos</b> em 25 comarcas','62 sessões com condenação e 21 com absolvição. Palmas cumpriu 100% da pauta.','TJTO · 03/12/2026','Fonte na legenda',size=70)
P['feed-3-stf-liberdade-economica']=Rp('stf-plenario-021226-antonioaugusto.jpg',800,534,'Sessão plenária do STF, 02/12/2026 · Foto: Antonio Augusto/STF','STF · Direito econômico','STF valida regras da <b>Lei de Liberdade Econômica</b> para atividades de baixo risco','Dispensa de autorização não acaba com a fiscalização nem vale para licença ambiental.','ADI 6528 · 02/12/2026','Fonte na legenda',size=68)
P['feed-5-stf-provas-spoofing']=C('STF · Processo penal','Provas da <b>Operação Spoofing</b> não podem ser destruídas.','<div class="art">ADPF 605 · decisão unânime</div><p>O STF tornou definitiva a liminar de 2019. Para o relator, ministro Dias Toffoli, cabe ao Judiciário decidir sobre a inutilização de provas, e destruí-las violaria a ampla defesa.</p><p class="note">Sessão virtual encerrada em 23/11/2026 · Fonte: STF, 02/12/2026</p>','@jus.gest')
M='feed-4-metas-cnj-2027-'
P[M+'1-capa']=C('CNJ · Metas Nacionais 2027','As <b>10 metas</b> da Justiça para 2027.','<p>O que os tribunais se comprometeram a priorizar no ano que vem.</p><div class="art" style="margin-top:60px;font-size:30px">SALVE PARA CONSULTAR · ARRASTE →</div>','1/4')
P[M+'2-metas-1-5']=C('Metas 1 a 5','Fila, conciliação e <b>corrupção</b>.','<ul><li><b style="color:#8A5D22">1.</b> Julgar mais processos do que os distribuídos</li><li><b style="color:#8A5D22">2.</b> Julgar os processos mais antigos</li><li><b style="color:#8A5D22">3.</b> Estimular a conciliação</li><li><b style="color:#8A5D22">4.</b> Priorizar crimes contra a Administração Pública, improbidade e ilícitos eleitorais</li><li><b style="color:#8A5D22">5.</b> Reduzir a taxa de congestionamento</li></ul>','2/4',tone='paper')
P[M+'3-metas-6-10']=C('Metas 6 a 10','Temas que <b>entram na frente</b>.','<ul><li><b style="color:#D4AB67">6.</b> Ações ambientais</li><li><b style="color:#D4AB67">7.</b> Indígenas, quilombolas, racismo e injúria racial</li><li><b style="color:#D4AB67">8.</b> Feminicídio e violência doméstica contra a mulher</li><li><b style="color:#D4AB67">9.</b> Inovação no Judiciário</li><li><b style="color:#D4AB67">10.</b> Crianças e adolescentes</li></ul><p class="note">Cada meta vale para ramos específicos da Justiça. Detalhes na legenda.</p>','3/4')
P[M+'4-cta']=C('Salve e compartilhe','Atua em algum desses <b>temas</b>?','<p>São os processos que os tribunais se comprometeram a priorizar em 2027. Mande para quem trabalha com você.</p><p>Notícia jurídica todo dia, com fonte oficial: siga @jus.gest.</p><p class="note">Fonte: CNJ, via TJTO (02/12/2026) · 20º Encontro Nacional do Poder Judiciário.</p>','4/4',tone='paper')
# stories
P['stories-1-mes-do-juri']=Rp('tjto-sede-aerea.jpg',*__import__('PIL.Image',fromlist=['x']).open(FER+'real/tjto-sede-aerea.jpg').size,'Sede do TJTO, Palmas · Foto: TJTO','TJTO · Tribunal do Júri','<b>82</b> júris em novembro no Tocantins','7 condenações por feminicídio. Veja os números no post de hoje.','TJTO · 03/12/2026','@jus.gest',size=104,H=1920)
P['stories-2-liberdade-economica']=Rp('stf-plenario-021226-antonioaugusto.jpg',800,534,'Sessão plenária do STF · Foto: Antonio Augusto/STF','STF · ADI 6528','Baixo risco, <b>sem autorização prévia</b>: STF valida regras','Mas a fiscalização continua. Entenda no post do feed.','ADI 6528','@jus.gest',size=96,H=1920)
os.makedirs(OUT+'/html',exist_ok=True);jobs=[]
for k,html in P.items():
    f=OUT+'/html/'+k+'.html';open(f,'w').write(html)
    jobs.append({'html':f,'png':f'{OUT}/{k}.png','h':1920 if k.startswith('stories') else 1350})
json.dump(jobs,open(OUT+'/jobs.json','w'));print(len(jobs))
