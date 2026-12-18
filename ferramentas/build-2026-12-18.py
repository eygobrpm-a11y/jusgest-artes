#!/usr/bin/env python3
"""Pauta de 18/12/2026 (montada às 9h a pedido do coordenador; 9h sem post).
feed-2 (13h): Eproc TJTO, parada técnica seg 21/12 9h-12h, versão 9.24 (TJTO 17/12/2026 20h36), modelo A, foto TJTO (Fórum de Palmas).
feed-3 (16h30): JusGest, prazos voltam a contar em 21/01 (TJTO 17/12/2026 "Judiciário do Tocantins entra em regime de plantão..."), painel da conta de demonstração.
feed-4 (18h): carrossel "Bebeu e vai dirigir nas festas" (CTB arts. 165, 165-A, 276, 277, 291, 302, 303, 306, 310 lidos no Planalto, compilado, 18/12/2026;
leis de 2025-2026 no CTB, 15.153, 15.428 e 15.452, não mexem nesses artigos). Capa: cena do Reel "Manda pra quem" 01 (blitz, personagens fictícios)."""
import os,sys,subprocess,importlib.util
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py');c8=load('c8','build-2026-12-08-carrossel.py')
OUT=os.path.abspath(H+'/../2026-12-18')+'/';os.makedirs(OUT,exist_ok=True);b9.OUT=OUT
W='/tmp/claude-0/w/ph18/'
def feed2():
    b9.make('feed-2-eproc-tjto-parada-21-12.jpg','A',H+'/real/tjto-forum-palmas-fachada.jpg','Foto: TJTO','TJTO · Eproc','Eproc do TJTO fica fora do ar na segunda (21), das 9h ao *meio-dia*',.5,.45)
def feed3():
    b9.make('feed-3-jusgest-prazos-voltam-21-01.jpg','A',W+'painel.jpg','Tela real · Conta de demonstração · dados fictícios','JusGest · Prazos','Recesso começa domingo. Os prazos voltam todos juntos em *21/01*',.5,.5)
CRED='Cena de Reel do @jus.gest · personagens fictícios'
def capa():
    p=b9.prep(W+'capa-src.png','A',CRED,.5,.5)
    subprocess.run(['python3',c8.FM+'feed.py','A',p,' ','Trânsito · passo a passo','Bebeu e vai dirigir nas festas? O que a lei *prevê*',OUT+'feed-4-carrossel-lei-seca-1.jpg'],check=True)
S=[
 ('2/6','Qualquer gole *conta*',[
   ('Tolerância zero','Qualquer concentração de álcool no sangue ou no ar já sujeita o motorista à punição. A margem do aparelho é definida pelo Contran.'),
   ('A punição','Infração gravíssima: multa multiplicada por 10 e suspensão do direito de dirigir por 12 meses.'),
   ('Na hora','A CNH é recolhida e o carro fica retido. Repetiu em 12 meses, a multa dobra.')],'CTB, arts. 165 e 276'),
 ('3/6','Recusar o *bafômetro*',[
   ('Mesma punição','Quem se recusa ao teste leva a mesma multa e a mesma suspensão de 12 meses de quem bebeu.'),
   ('Sem teste também prova','A infração pode ser comprovada por vídeo, imagem ou sinais de alteração da capacidade de dirigir.')],'CTB, arts. 165-A e 277, §§ 2º e 3º'),
 ('4/6','Quando vira *crime*',[
   ('O limite','6 decigramas de álcool por litro de sangue ou 0,3 miligrama por litro de ar, ou sinais de capacidade alterada.'),
   ('A pena','Detenção de 6 meses a 3 anos, multa e suspensão ou proibição de dirigir.'),
   ('A prova','Teste, exame clínico, perícia, vídeo ou testemunha. A contraprova é garantida.')],'CTB, art. 306'),
 ('5/6','Se alguém se *machuca*',[
   ('Morte','Homicídio culposo com álcool: reclusão de 5 a 8 anos.'),
   ('Lesão grave ou gravíssima','Reclusão de 2 a 5 anos.'),
   ('Lesão leve','Com álcool, não tem acordo de Juizado: abre inquérito policial.')],'CTB, arts. 291, §§ 1º e 2º, 302, § 3º, e 303, § 2º'),
 ('6/6','Quem entrega a *chave*',[
   ('Também é crime','Entregar o carro a quem, por embriaguez, não tem condição de dirigir com segurança: detenção de 6 meses a 1 ano, ou multa.'),
   ('Manda pra quem vai pegar estrada','Salva e segue o @jus.gest.')],'CTB, art. 310'),
]
if __name__=='__main__':
    sel=sys.argv[1:] or ['2','3','4']
    if '2' in sel: feed2()
    if '3' in sel: feed3()
    if '4' in sel:
        capa()
        for i,(n,t,it,fo) in enumerate(S,2): c8.interno(n,t,it,fo,OUT+f'feed-4-carrossel-lei-seca-{i}.jpg')
