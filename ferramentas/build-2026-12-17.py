#!/usr/bin/env python3
"""Pauta de quinta, 17/12/2026 (Tocantins primeiro).
feed-1 (9h): TJTO, plantão do recesso começa hoje às 18h (Portarias 3.812 e 3.840; notícia TJTO 16/12), modelo B, foto TJTO.
feed-2 (13h): Colinas/Palmeirante, Município condenado a liberar terreno da ETE e pagar R$ 100 mil (TJTO 16/12), modelo A, foto TJTO.
feed-4 (18h): Palmas, liminar suspende vendas e obras no loteamento Nossa Senhora (G1 Tocantins 17/12, pedido do MPTO), modelo A, foto MPTO/Divulgacao."""
import os,sys,importlib.util
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py')
OUT=os.path.abspath(H+'/../2026-12-17')+'/';b9.OUT=OUT
J={
'1':('feed-1-tjto-plantao-recesso.jpg','B',H+'/real/tjto-sede-aerea.jpg','Foto: TJTO','TJTO · Plantão do recesso','TJTO: plantão do recesso começa *hoje*, às 18h',.5,.5),
'2':('feed-2-palmeirante-esgoto-condenacao.jpg','A',H+'/real/tjto-forum-colinas.jpg','Foto: TJTO','Colinas do Tocantins · Palmeirante','Palmeirante (TO) é condenada por travar obra de *esgoto* há quase dez anos',.5,.5),
'4':('feed-4-palmas-loteamento-suspenso.jpg','A',H+'/real/mpto-loteamento-nossa-senhora-palmas.jpg','Foto: MPTO/Divulgação','Palmas · Loteamento irregular','Palmas: Justiça manda parar venda de lotes e *obras* em loteamento clandestino',.5,.5),
}
if __name__=='__main__':
    for k in (sys.argv[1:] or J): b9.make(*J[k])
