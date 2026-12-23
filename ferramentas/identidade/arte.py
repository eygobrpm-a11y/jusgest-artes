#!/usr/bin/env python3
"""Notícia do radar na identidade nova: feed 1080x1440 e story 1080x1920. Mesma spec do ferramentas/radar/arte.py antigo.
uso: arte.py spec.json pasta_saida
spec: {"slug","foto","credito","cat","titulo" (<b>trecho</b> ou [trecho] = grifo),"fx","fy","zoom","modo"}; sub e rodape não vão mais na arte (vão na legenda)."""
import json,os,sys
from feed import aba,limpa,gerar
s=json.load(open(sys.argv[1]));o=sys.argv[2]
if not s.get('foto'): raise SystemExit('ERRO: notícia sem foto não sai (regra do Gabriel, 04/12). Ache uma foto real do tema.')
a,c=aba(s.get('cat','')+' '+s.get('rodape',''));b=dict(foto=os.path.abspath(s['foto']),credito=s['credito'],manchete=limpa(s['titulo']),aba=s.get('aba',a),cor=s.get('cor',c),**{k:s[k] for k in('fx','fy','zoom','modo') if k in s})
gerar([dict(b,tipo='post',fls='auto',out=f"{o}/feed-{s['slug']}.jpg"),dict({k:v for k,v in b.items() if k!='modo'},tipo='story',out=f"{o}/stories-{s['slug']}.jpg")])
