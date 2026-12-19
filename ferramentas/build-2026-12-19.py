#!/usr/bin/env python3
"""Pauta de 19/12/2026 (sábado, véspera do recesso). Só o carrossel das 18h; 9h, 13h e 16h30 sem assunto que passasse no critério.
feed-4 (18h): carrossel penal "Briga na confraternização: quando vira caso de polícia" (CP 129 caput, §1º, §9º; 140; 147 caput, §§1º-2º;
LCP art. 21 e §2º; Lei 9.099 arts. 61, 69 pú, 88; Lei 11.340 art. 41; tudo lido no Planalto em 19/12/2026, compilado; CP 129 §9º com redação da Lei 15.455/2026).
Capa: quadro do Reel da custódia (delegacia, 9,8 s), personagens fictícios."""
import os,sys,subprocess,importlib.util
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py');c8=load('c8','build-2026-12-08-carrossel.py')
OUT=os.path.abspath(H+'/../2026-12-19')+'/';os.makedirs(OUT,exist_ok=True);b9.OUT=OUT
W='/tmp/claude-0/w/ph19/'
CRED='Cena de Reel do @jus.gest · personagens fictícios'
def capa():
    p=b9.prep(W+'capa-src.png','A',CRED,.5,.5)
    subprocess.run(['python3',c8.FM+'feed.py','A',p,' ','Processo penal · passo a passo','Briga na confraternização: quando vira *caso de polícia*',OUT+'feed-4-carrossel-briga-festa-1.jpg'],check=True)
S=[
 ('2/6','Empurrão e *tapa*',[
   ('Vias de fato','Empurrar, dar tapa ou puxar sem deixar lesão é contravenção: prisão simples de 15 dias a 3 meses, ou multa.'),
   ('Lesão corporal','Se machucou, é crime: detenção de 3 meses a 1 ano.')],'Lei das Contravenções Penais, art. 21 · Código Penal, art. 129'),
 ('3/6','Ameaça e *xingamento*',[
   ('Ameaça','Prometer mal injusto e grave, por palavra, gesto ou mensagem: detenção de 1 a 6 meses, ou multa.'),
   ('Depende da vítima','Na ameaça comum, o processo só anda se a vítima pedir (representação).'),
   ('Injúria','Ofender a dignidade ou o decoro de alguém: detenção de 1 a 6 meses, ou multa.')],'Código Penal, arts. 140 e 147, caput e § 2º'),
 ('4/6','Vai para o *Juizado*',[
   ('Menor potencial ofensivo','Contravenções e crimes com pena máxima de até 2 anos.'),
   ('Na delegacia','Em vez de auto de prisão, faz-se o termo circunstanciado. Quem vai ao Juizado ou se compromete a ir não fica preso em flagrante nem paga fiança.'),
   ('Lesão leve','Também depende da representação da vítima.')],'Lei 9.099/1995, arts. 61, 69, parágrafo único, e 88'),
 ('5/6','Quando *pesa* mais',[
   ('Lesão grave','Deixou a vítima mais de 30 dias sem conseguir fazer as atividades habituais ou pôs a vida em perigo: reclusão de 1 a 5 anos.'),
   ('Dentro da família','Contra pais, filhos, irmãos, cônjuge, companheiro ou quem mora junto: reclusão de 2 a 5 anos.'),
   ('Contra a mulher','Por razões da condição do sexo feminino: ameaça com pena em dobro, vias de fato em triplo.')],'CP, arts. 129, §§ 1º e 9º, e 147, § 1º · LCP, art. 21, § 2º'),
 ('6/6','Violência *doméstica*',[
   ('Sem Juizado','Nos crimes de violência doméstica e familiar contra a mulher, a Lei dos Juizados não se aplica, qualquer que seja a pena.'),
   ('Manda pra quem vai na confraternização','Salva e segue o @jus.gest.')],'Lei Maria da Penha (Lei 11.340/2006), art. 41'),
]
if __name__=='__main__':
    capa()
    for i,(n,t,it,fo) in enumerate(S,2): c8.interno(n,t,it,fo,OUT+f'feed-4-carrossel-briga-festa-{i}.jpg')
