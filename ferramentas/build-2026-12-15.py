#!/usr/bin/env python3
"""Pauta de terça, 15/12/2026.
feed-1 (9h): Lei da Dosimetria, julgamento no STF termina hoje (G1 15/12/2026), modelo B, foto Antonio Augusto/STF.
feed-2 (13h): TJTO conhece a DosimetrIA Penal do TJMSP (notícia TJTO 11/12, modificada 14/12), modelo A, foto Imprensa TJMSP.
feed-3 (16h30): CSP aprova PL 321/2023 (garantias na custódia por vídeo), Agência Senado 15/12, modelo B.
feed-4 (18h): escala 5x2 começa 16/12, STF 5x0 (G1 15/12), modelo A."""
import os,sys,importlib.util
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py')
OUT=os.path.abspath(H+'/../2026-12-15')+'/';b9.OUT=OUT
J={
'1':('feed-1-dosimetria-termina-hoje.jpg','B',H+'/real/stf-moraes-antonioaugusto-g1.jpg','Foto: Antonio Augusto/STF','STF · Lei da Dosimetria','Lei da Dosimetria: o julgamento termina *hoje*. E depois?',.5,.45),
'2':('feed-2-tjto-ia-dosimetria-penal.jpg','A',H+'/real/tjmsp-visita-tjto-dosimetria.jpg','Foto: Imprensa TJMSP','TJTO · Inteligência artificial','A IA que ajuda o juiz a calcular a *pena* chegou ao radar do TJTO',.5,.4),
'3':('feed-3-custodia-video-garantias.jpg','B',H+'/real/senado-csp-151226-carolinacuri.jpg','Foto: Carolina Curi/Agência Senado','Senado · Audiência de custódia','Custódia por vídeo: projeto exige corpo de delito antes e *câmeras* na sala',.5,.5),
'4':('feed-4-escala-5x2-amanha.jpg','A',H+'/real/stf-fachada-fellipesampaio.jpg','Foto: Fellipe Sampaio/STF','STF · Escala 5x2','A escala 5x2 começa *amanhã*. O que muda no seu trabalho',.5,.5),
}
if __name__=='__main__':
    for k in (sys.argv[1:] or J): b9.make(*J[k])
