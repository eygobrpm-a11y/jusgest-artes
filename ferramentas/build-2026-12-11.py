#!/usr/bin/env python3
"""Pauta de 11/12/2026.
feed-1 (9h): Fórum de Palmas reformado, entrega na segunda 14/12 (TJTO, notícia de 10/12/2026 17h54), modelo A, foto TJTO.
feed-2 (13h): JusGest, resumo dos prazos às 8h no WhatsApp (tela ilustrativa do destaque "O que é", nome e datas fictícios), modelo A.
feed-4 (18h): carrossel "Pagou fiança: o que muda" (CPP arts. 322-350 lidos no Planalto, compilado, em 11/12/2026; sem alteração desde a Lei 12.403/2011)."""
import os,sys,subprocess,importlib.util
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py');c8=load('c8','build-2026-12-08-carrossel.py')
OUT=os.path.abspath(H+'/../2026-12-11')+'/';b9.OUT=OUT
W='/tmp/claude-0/w/ph11/'
def feed1():
    b9.make('feed-1-forum-palmas-reformado.jpg','A',H+'/real/tjto-forum-palmas-fachada.jpg','Foto: TJTO','TJTO · Palmas','Fórum de Palmas reformado: o que muda para quem chega a partir de *segunda*',.5,.45)
def feed2():
    b9.make('feed-2-jusgest-resumo-whatsapp.jpg','A',W+'whats.jpg','Exemplo ilustrativo · nome e datas fictícios','JusGest · Avisos','Segunda, 8h: os prazos da semana chegam no seu *WhatsApp*',.5,.5)
CRED='Cena de Reel do @jus.gest · personagens fictícios'
def capa():
    p=b9.prep(W+'capa-src.png','A',CRED,.5,.5)
    subprocess.run(['python3',c8.FM+'feed.py','A',p,' ','Processo penal · passo a passo','Pagou fiança e saiu. O que você *não pode* fazer agora',OUT+'feed-4-carrossel-fianca-1.jpg'],check=True)
S=[
 ('2/6','Quem *arbitra*',[
   ('Na delegacia','O delegado só pode conceder fiança se a pena máxima do crime não passar de 4 anos.'),
   ('Acima de 4 anos','O pedido vai ao juiz, que decide em 48 horas.'),
   ('Se o delegado negar ou demorar','O preso, ou alguém por ele, pede ao juiz por simples petição. Decisão em 48 horas.')],'CPP, arts. 322 e 335'),
 ('3/6','Quanto *custa*',[
   ('Pena máxima até 4 anos','De 1 a 100 salários mínimos.'),
   ('Pena máxima acima de 4 anos','De 10 a 200 salários mínimos.'),
   ('Depende do bolso','Pode ser reduzida até 2/3, aumentada até mil vezes ou dispensada. Sem condição de pagar, o juiz pode soltar sem fiança, com as obrigações do cartão 5.')],'CPP, arts. 325, 326 e 350'),
 ('4/6','Quando *não cabe*',[
   ('Pelo crime','Racismo, tortura, tráfico de drogas, terrorismo, crimes hediondos e ação de grupos armados contra a ordem constitucional.'),
   ('Pela situação','Quem já quebrou fiança no mesmo processo, prisão civil ou militar, ou quando há motivo para prisão preventiva.')],'CPP, arts. 323 e 324'),
 ('5/6','As *obrigações*',[
   ('Comparecer','Sempre que for intimado, no inquérito, na instrução e no julgamento.'),
   ('Mudar de casa','Só com permissão prévia do juiz do processo.'),
   ('Viajar','Ficar mais de 8 dias fora de casa só avisando onde vai estar.')],'CPP, arts. 327 e 328'),
 ('6/6','Se *descumprir*',[
   ('Quebra da fiança','Faltar sem motivo, atrapalhar o processo, descumprir cautelar ou cometer novo crime doloso: perde metade do valor e pode voltar preso.'),
   ('No fim do processo','Absolvido, recebe tudo de volta, corrigido. Condenado que não se apresenta para cumprir a pena perde tudo.'),
   ('Manda pra quem precisa saber','Salva e segue o @jus.gest.')],'CPP, arts. 337, 341, 343 e 344'),
]
if __name__=='__main__':
    sel=sys.argv[1:] or ['1','2','4']
    if '1' in sel: feed1()
    if '2' in sel: feed2()
    if '4' in sel:
        capa()
        for i,(n,t,it,fo) in enumerate(S,2): c8.interno(n,t,it,fo,OUT+f'feed-4-carrossel-fianca-{i}.jpg')
