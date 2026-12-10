#!/usr/bin/env python3
"""Carrossel "Intimado como testemunha: o que a lei manda" (feed 18h de 09/12/2026, formato de guardar e mandar).
Capa no modelo A com cena do Reel "Você é o jurado" ep. 1 (personagem fictício); cartões em papel com a fonte no rodapé.
Texto conferido em 09/12/2026 no Planalto: CPP arts. 202, 203, 204, 206, 207, 208, 213, 217, 218, 219, 220; CP art. 342 e § 2º."""
import os,sys,subprocess
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import importlib.util
spec=importlib.util.spec_from_file_location('c8',os.path.dirname(os.path.abspath(__file__))+'/build-2026-12-08-carrossel.py');c8=importlib.util.module_from_spec(spec);spec.loader.exec_module(c8)
from PIL import Image,ImageDraw,ImageFont
OUT=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../2026-12-09')+'/'
CRED='Cena do Reel "Você é o jurado" do @jus.gest · personagem fictício'
def capa():
    im=Image.open('/tmp/claude-0/w/ph9/capa-juiz.jpg').convert('RGB')
    ov=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(ov);d.rectangle((0,796,1080,840),fill=(0,13,39,215))
    im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB');d=ImageDraw.Draw(im)
    f=ImageFont.truetype(c8.F+'IBMPlexMono-Medium.ttf',19);d.text((1080-24-d.textlength(CRED,font=f),806),CRED,font=f,fill=(249,246,240))
    p='/tmp/capa-prep-09.jpg';im.save(p,quality=95)
    subprocess.run(['python3',c8.FM+'feed.py','A',p,' ','Processo penal · passo a passo','Intimado como testemunha? O que a lei *manda*',OUT+'feed-4-carrossel-testemunha-1.jpg'],check=True)
S=[
 ('2/6','Chamado para *depor*',[
   ('Quem pode','Toda pessoa pode ser testemunha.'),
   ('O compromisso','A testemunha promete dizer a verdade do que souber e do que for perguntado.'),
   ('De memória','O depoimento é falado. Não pode levar pronto por escrito, mas pode consultar breves anotações.')],'CPP, arts. 202, 203 e 204'),
 ('3/6','Faltar tem *consequência*',[
   ('Condução','Intimada e sem motivo justificado, a testemunha pode ser levada ao fórum pela polícia ou pelo oficial de justiça.'),
   ('Multa e custas','O juiz pode aplicar multa e cobrar as custas da diligência, sem prejuízo do processo por desobediência.'),
   ('Doença ou idade','Quem não pode ir por doença ou velhice é ouvido onde estiver.')],'CPP, arts. 218, 219 e 220'),
 ('4/6','Quem pode se *recusar*',[
   ('Família do acusado','Pais, filhos, cônjuge, irmãos e outros parentes próximos podem recusar, salvo se não houver outro jeito de provar o fato.'),
   ('Sem compromisso','Esses parentes, e menores de 14 anos, depõem sem o compromisso de dizer a verdade.'),
   ('Segredo profissional','Quem deve guardar segredo pela profissão não depõe, salvo se liberado pela parte e quiser.')],'CPP, arts. 206, 207 e 208'),
 ('5/6','Mentir é *crime*',[
   ('Falso testemunho','Mentir, negar ou calar a verdade como testemunha: reclusão de 2 a 4 anos e multa.'),
   ('Não é só no fórum','Vale também no inquérito policial e no processo administrativo.'),
   ('Voltar atrás','Deixa de ser punível se a pessoa se retratar ou disser a verdade antes da sentença.')],'Código Penal, art. 342, caput e § 2º'),
 ('6/6','Com medo do *réu*?',[
   ('Por vídeo','Se a presença do réu causar humilhação, temor ou sério constrangimento, o juiz ouve por videoconferência.'),
   ('Só os fatos','A testemunha conta o que viu. Opinião pessoal só quando não dá para separar do relato.'),
   ('Manda pra quem foi intimado','Salva para consultar e segue o @jus.gest.')],'CPP, arts. 213 e 217'),
]
if __name__=='__main__':
    capa()
    for i,(n,t,it,fo) in enumerate(S,2): c8.interno(n,t,it,fo,OUT+f'feed-4-carrossel-testemunha-{i}.jpg')
