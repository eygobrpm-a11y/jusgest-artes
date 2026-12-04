import os,sys,json
OUT=sys.argv[1]
FER='/home/user/jusgest-artes/ferramentas/'
src=open(FER+'build5.py').read()
defs=src.split("P={}")[0].replace("exec(open(os.path.dirname(os.path.abspath(__file__))+'/lib3.py').read())","exec(open(FER+'lib3.py').read().replace(\"os.path.dirname(os.path.abspath(__file__))+'/'\",\"FER\"))")
exec(defs)
from PIL import Image
def sz(f): return Image.open(FER+'real/'+f).size
P={}
def R(key,photo,credit,cat,title,sub,fl,fr,size=68):
    w,h=sz(photo);P[key]=Rp(photo,w,h,credit,cat,title,sub,fl,fr,size=size)
FT='Fonte na legenda'
A='@jus.gest'
P['feed-7-ministerio-seguranca-publica']=C('Governo · Segurança pública','Lula cria o <b>Ministério da Segurança Pública</b> por medida provisória','<div class="art">MP assinada em 3/12, logo após a promulgação da EC 142</div><p>PF, PRF e Polícia Penal Federal saem do Ministério da Justiça e passam à nova pasta. O vice-presidente Geraldo Alckmin foi indicado para comandá-la.</p><p class="note">Fonte: Agência Brasil, 03/12/2026</p>',A)
P['feed-8-mercados-digitais-cade']=C('Câmara · Direito concorrencial','Câmara aprova projeto que cria no <b>Cade</b> uma superintendência para mercados digitais','<div class="art">PL 4675/25 · segue para o Senado</div><p>A nova área vai analisar casos e reunir elementos para impor obrigações especiais a plataformas. A decisão final continua com o tribunal do Cade.</p><p class="note">Fonte: Agência Câmara de Notícias</p>',A,tone='paper')
M='feed-9-maioridade-penal-'
P[M+'1-capa']=C('Câmara · Direito penal','Maioridade penal aos <b>16 anos</b>: o que propõe o relator','<p>Parecer da comissão especial vale para qualquer crime. A votação foi adiada para terça-feira (8).</p><div class="art">PEC 32/15 · Mendonça Filho (PL-PE)</div><p class="note">Arraste para o lado →</p>',A)
P[M+'2-proposta']=C('O que diz o parecer','Para <b>qualquer crime</b>, não só os hediondos','<ul><li>Responsabilização penal de jovens de <b>16 e 17 anos</b>.</li><li>Cumprimento da pena em estabelecimentos <b>separados dos adultos</b>.</li><li>Penas podem ser <b>menores</b>; reincidência e prescrição seguem as regras dos adultos.</li><li>O texto só valeria depois de lei que regulamente a mudança.</li></ul>',A,tone='paper')
P[M+'3-proximos-passos']=C('Próximos passos','O que vem <b>agora</b>','<ul><li>Pedido de vista adiou a votação na comissão especial para <b>terça-feira (8)</b>.</li><li>Segundo o presidente da comissão, Hugo Motta indicou que a PEC pode ir ao Plenário no mesmo dia da aprovação.</li><li>Lei para detalhar as regras em até <b>6 meses</b> após a promulgação.</li><li>A regra mais severa não retroage a atos anteriores.</li></ul><p class="note">Fonte: Agência Câmara de Notícias</p>',A)
P['feed-11-quarentena-estatais-senado']=C('Senado · Direito administrativo','Senado adia de novo a votação da <b>"quarentena"</b> para cargos em estatais e agências','<div class="art">PL 2.896/2022 · sessão de 3/12 cancelada</div><p>Hoje o prazo é de 36 meses. O texto da Câmara reduz para 30 dias. Davi Alcolumbre diz que, sem consenso, defende votar a versão da Câmara.</p><p class="note">Fonte: Agência Senado, 03/12/2026</p>',A,tone='paper')
P['feed-14-imposto-seletivo-mp-1399']=C('Congresso · Direito tributário','Comissão mista começa a analisar o <b>Imposto Seletivo</b> de 2027','<div class="art">MP 1399/26 · prazo: 31 de dezembro</div><p>O tributo incide sobre produtos prejudiciais à saúde ou ao meio ambiente, como cigarros, bebidas alcoólicas e veículos. Para valer em 2027, Câmara e Senado precisam votar até 31/12.</p><p class="note">Fonte: Agência Câmara de Notícias</p>',A)
P['feed-15-pl-antifaccao-servico-publico']=C('Governo · Administrativo e penal','Lula envia ao Congresso projeto que barra empresas ligadas a <b>facções</b> na administração pública','<div class="art">Processo Administrativo Antifacção no Serviço Público</div><p>Empresas financiadas por facções, ou com sócios, controladores ou funcionários atuando nelas, ficariam proibidas de se relacionar com o Poder Público.</p><p class="note">Fonte: Agência Brasil, 02/12/2026</p>',A,tone='paper')
P['feed-16-abandono-afetivo-filiacao']=C('Câmara · Direito civil e família','Câmara aprova projeto que permite pedir a <b>extinção do vínculo de filiação</b>','<div class="art">PL 4909/26 · muda o Código Civil · segue para o Senado</div><p>Vale para abandono afetivo grave, violência doméstica ou familiar, abuso e exploração sexual. Também encerra a obrigação de pensão alimentícia entre as partes.</p><p class="note">Fonte: Agência Câmara de Notícias</p>',A)
P['feed-17-disparo-em-massa-crime']=C('Câmara · Consumidor e penal','Comissão aprova projeto que torna crime o <b>disparo em massa</b> de ligações e mensagens comerciais','<div class="art">PL 1938/25 · reclusão de 1 a 3 anos e multa</div><p>Sem consentimento prévio do consumidor, a oferta por telefone ou mensagem seria proibida. O projeto ainda passa por outras comissões.</p><p class="note">Fonte: Agência Câmara de Notícias</p>',A,tone='paper')
P['feed-18-drones-crime-aeronave-embarcacao']=C('Câmara · Direito penal','Câmara aprova pena de <b>4 a 6 anos</b> para uso de drones que ameacem aeronaves ou embarcações','<div class="art">PL 2829/24 · segue para o Senado</div><p>Hoje o crime existe com pena de 2 a 5 anos, sem citar drones. A pena sobe em um terço se houver arma de fogo ou artefato explosivo.</p><p class="note">Fonte: Agência Câmara de Notícias</p>',A)
os.makedirs(OUT+'/html',exist_ok=True);jobs=[]
for k,html in P.items():
    f=OUT+'/html/'+k+'.html';open(f,'w').write(html)
    jobs.append({'html':f,'png':f'{OUT}/{k}.png','h':1350})
json.dump(jobs,open(OUT+'/jobs.json','w'));print(len(jobs))
