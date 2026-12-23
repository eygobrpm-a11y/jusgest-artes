#!/usr/bin/env python3
"""Página de dentro do carrossel na identidade nova. Mesma forma de chamar do slide_interno.py antigo:
slide_interno.py n/total "Título com *trecho grifado*" "Rótulo — texto|Rótulo — texto" saida.jpg ["Fonte: CPP, art. 306"] [série] [cor]"""
import sys
from feed import limpa,gerar
n,tit,it,out=sys.argv[1:5];x=sys.argv[5:]+['']*3;a,_,b=n.partition('/')
gerar([dict(tipo='folha',manchete=limpa(tit),itens=[(l.split(' — ',1)+[''])[:2] for l in it.split('|')],credito=x[0],aba=x[1],cor=x[2] or 'noticia',fls=f'fls. {a}',ultima=a==b,out=out)])
