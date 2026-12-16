#!/usr/bin/env python3
"""Pauta de quarta, 16/12/2026 (montada ao meio-dia; o post das 9h não saiu).
feed-2 (13h): Senado aprova Alerta Pri (PL 3.543/2025), vai à sanção; Agência Senado 15/12, modelo A, foto Carlos Moura/Agência Senado.
feed-3 (16h30): JusGest, lembrete no WhatsApp com Vou fazer / Delegar / Cumprido (destaque "O que é", cartão 4), modelo B.
feed-4 (18h): Justiça anula desapropriação para aeroporto em Peixe (TJTO 15/12), modelo A, foto TJTO."""
import os,sys,importlib.util
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py')
OUT=os.path.abspath(H+'/../2026-12-16')+'/';b9.OUT=OUT
J={
'2':('feed-2-alerta-pri-desaparecidos.jpg','A',H+'/real/senado-plenario-151226-carlosmoura.jpg','Foto: Carlos Moura/Agência Senado','Senado · Vai à sanção','Senado aprova *alerta* no celular quando uma criança desaparecer',.5,.5),
'3':('feed-3-jusgest-delegar-prazo.jpg','B','/tmp/claude-0/w/ph14/whats-delegar.jpg','Exemplo ilustrativo · nome e datas fictícios','JusGest · Equipe','Quem ficou com a réplica? No JusGest, a resposta fica no *histórico*',.5,.5),
'4':('feed-4-peixe-aeroporto-desapropriacao.jpg','A',H+'/real/tjto-forum-peixe.jpg','Foto: TJTO','TJTO · Peixe','Justiça anula desapropriação de fazenda para *aeroporto* em Peixe',.5,.5),
}
if __name__=='__main__':
    for k in (sys.argv[1:] or J): b9.make(*J[k])
