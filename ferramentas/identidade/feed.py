#!/usr/bin/env python3
"""Post de notícia do feed na identidade nova. Mesma forma de chamar do modelos-feed/feed.py antigo:
feed.py A|B foto.jpg "Foto: Crédito" "RÓTULO · DATA" "Manchete com *trecho grifado*" saida.jpg [fx fy zoom]
A|B não muda mais nada. O rótulo só escolhe a aba: Tocantins/TJTO, Penal, OAB; senão, sai só o símbolo."""
import sys,os,re,json,subprocess,tempfile
H=os.path.dirname(os.path.abspath(__file__))
def aba(r):
    r=r.lower()
    if re.search(r'tocantins|tjto|araguaína|palmas|\bto\b',r): return 'Tocantins','tocantins'
    if re.search(r'penal|criminal|júri',r): return 'Penal','penal'
    if re.search(r'\boab\b|exame',r): return 'OAB','oab'
    return '','noticia'
def limpa(t): return re.sub(r'<b>(.+?)</b>|\*(.+?)\*',lambda m:'['+(m.group(1) or m.group(2))+']',re.sub(r'<br ?/?>',' ',t)).replace('&nbsp;',' ')
def gerar(jobs):
    p=tempfile.mktemp(suffix='.json');json.dump(jobs,open(p,'w'));subprocess.run(['node',H+'/jg.js','lote',p],check=True);os.remove(p)
if __name__=='__main__':
    _,foto,cred,rot,tit,out=sys.argv[1:7];a,c=aba(rot);x=sys.argv[7:]
    j=dict(tipo='post',foto=foto,credito=cred.strip(),manchete=limpa(tit),aba=a,cor=c,fls='auto',out=out)
    for k,v in zip(('fx','fy','zoom'),x): j[k]=float(v)
    gerar([j])
