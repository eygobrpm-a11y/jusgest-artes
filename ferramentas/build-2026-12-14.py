#!/usr/bin/env python3
"""Pauta de segunda, 14/12/2026.
feed-1 (9h): TJTO padroniza sustentação oral por videoconferência (Resolução nº 32/2026; notícia TJTO de 11/12/2026), modelo A, foto TJTO.
feed-2 (13h): OAB vai ao STF contra a EC 143/2026 (precatórios e benefícios); OAB 12/12 e Agência Senado 11/12, modelo B, foto Waldemir Barreto/Agência Senado.
feed-3 (16h30): JusGest, tela de Prazos da conta de demonstração (destaque "O que é", cartão 3), modelo B.
feed-4 (18h): STF 3x0 para manter a escala 5x2 a partir de 16/12 (G1 14/12), modelo A, foto Antonio Augusto/STF."""
import os,sys,importlib.util
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py')
OUT=os.path.abspath(H+'/../2026-12-14')+'/';b9.OUT=OUT
J={
'1':('feed-1-tjto-sustentacao-oral-video.jpg','A',H+'/real/tjto-fachada-palacio.jpg','Foto: TJTO','TJTO · Sustentação oral','Advogado de fora de Palmas pode sustentar por *vídeo* no TJTO',.5,.5),
'2':('feed-2-oab-stf-ec143-precatorios.jpg','B',H+'/real/senado-promulgacao-ec143-waldemirbarreto.jpg','Foto: Waldemir Barreto/Agência Senado','STF · Emenda 143/2026','OAB vai ao STF contra as novas regras de *precatórios* e benefícios',.5,.5),
'3':('feed-3-jusgest-segunda-intimacoes.jpg','B','/tmp/claude-0/w/ph14/painel-demo.jpg','Tela real · conta de demonstração · dados fictícios','JusGest · Prazos','Saiu intimação no fim de semana? Na segunda, ela já está *na lista*',.5,.5),
'4':('feed-4-escala-5x2-quarta.jpg','A',H+'/real/stf-dino-antonioaugusto.jpg','Foto: Antonio Augusto/STF','STF · Escala 5x2','STF caminha para manter o início da escala 5x2 na *quarta*',.55,.4),
}
if __name__=='__main__':
    for k in (sys.argv[1:] or J): b9.make(*J[k])
