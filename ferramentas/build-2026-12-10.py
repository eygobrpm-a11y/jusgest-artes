#!/usr/bin/env python3
"""Pauta de 10/12/2026. feed-1 (9h): plantão do 2º grau do TJTO 11-17/12 (Portaria 3707/2026), modelo B.
feed-4 (18h): carrossel "No processo penal, o fim de semana conta no prazo" (CPP 798 e 798-A, CPC 219 lidos no Planalto em 10/12;
PL 1.034/2025 conferido no Senado em 10/12: aguardando designação de relator desde 24/02/2026)."""
import os,sys,subprocess,importlib.util
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py');c8=load('c8','build-2026-12-08-carrossel.py')
OUT=os.path.abspath(H+'/../2026-12-10')+'/'
def feed1():
    p=b9.prep(H+'/real/tjto-sede-aerea.jpg','B','Foto: TJTO')
    subprocess.run(['python3',b9.FM+'feed.py','B',p,'Foto: TJTO','TJTO · Plantão do 2º grau','De sexta (11) a quinta (17), o plantão do 2º grau do TJTO é da *desembargadora* Ângela Issa Haonat',OUT+'feed-1-tjto-plantao-2grau-11-a-17.jpg'],check=True)
CRED='Cena de Reel do @jus.gest · personagem fictício'
def capa():
    im=Image.open(H+'/real/reel-depois-custodia-vara-criminal.jpg').convert('RGB')
    ov=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(ov);d.rectangle((0,796,1080,840),fill=(0,13,39,215))
    im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB');d=ImageDraw.Draw(im)
    f=ImageFont.truetype(c8.F+'IBMPlexMono-Medium.ttf',19);d.text((1080-24-d.textlength(CRED,font=f),806),CRED,font=f,fill=(249,246,240))
    p='/tmp/claude-0/w/capa-prep-10.jpg';im.save(p,quality=95)
    subprocess.run(['python3',c8.FM+'feed.py','A',p,' ','Processo penal · prazos','No processo penal, o fim de semana *conta* no prazo',OUT+'feed-4-carrossel-prazo-penal-1.jpg'],check=True)
S=[
 ('2/6','Dias *corridos*',[
   ('A regra do CPP','Os prazos são contínuos e peremptórios: não param por férias, domingo ou feriado.'),
   ('No cível é outra conta','O CPC manda contar só os dias úteis. Quem atua nas duas áreas precisa trocar a chave.'),
   ('Vai mudar?','O PL 1.034/2025, que leva o penal para dias úteis, passou na Câmara e espera relator no Senado. Por enquanto, vale o CPP.')],'CPP, art. 798 · CPC, art. 219 · Senado, PL 1.034/2025'),
 ('3/6','Como *contar*',[
   ('O dia do começo','Não entra na conta. O dia do vencimento entra.'),
   ('Exemplo','Prazo de 5 dias que começa a correr numa terça: a terça não conta, quarta é o 1º dia e domingo é o 5º.'),
   ('De quando corre','Em regra, da intimação; da audiência em que a decisão saiu, se a parte estava lá; ou do dia em que ela mostrou nos autos que já sabia.')],'CPP, art. 798, §§ 1º e 5º'),
 ('4/6','Venceu no *domingo*?',[
   ('Passa para o dia útil','O prazo que termina em domingo ou feriado fica prorrogado até o dia útil seguinte.'),
   ('No exemplo','O prazo que cairia no domingo vence na segunda, se for dia útil.'),
   ('Quando não corre','Se houver impedimento do juiz, força maior ou obstáculo criado pela parte contrária.')],'CPP, art. 798, §§ 3º e 4º'),
 ('5/6','E o *recesso*?',[
   ('20/12 a 20/1','O curso do prazo fica suspenso de 20 de dezembro a 20 de janeiro, inclusive.'),
   ('Continua correndo','Processos de réu preso ligados à prisão, casos da Lei Maria da Penha e medidas urgentes com despacho fundamentado do juiz.'),
   ('Audiências','No período não há audiência nem sessão de julgamento, salvo nessas mesmas exceções.')],'CPP, art. 798-A (Lei 14.365/2022)'),
 ('6/6','Resumo para *salvar*',[
   ('Penal','Dias corridos. Não conta o dia do começo. Venceu em domingo ou feriado, vai para o dia útil seguinte.'),
   ('Recesso','De 20/12 a 20/1 o prazo para, com exceções.'),
   ('Manda pra quem estuda ou advoga no crime','Salva para consultar e segue o @jus.gest.')],'CPP, arts. 798 e 798-A'),
]
if __name__=='__main__':
    feed1();capa()
    for i,(n,t,it,fo) in enumerate(S,2): c8.interno(n,t,it,fo,OUT+f'feed-4-carrossel-prazo-penal-{i}.jpg')
