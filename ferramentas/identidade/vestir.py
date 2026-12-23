#!/usr/bin/env python3
"""Veste um vídeo pronto (1080x1920) com a abertura e o fecho do JusGest. Uma passada de ffmpeg.
uso: vestir.py entrada.mp4 saida.mp4 --manchete "Levou choque no banho. [Quem paga?]" --aba Tocantins --cor tocantins --dur 3.6
     [--fecho "Regra: quem sabe do risco e não age [pode ter que indenizar]" --fecho-dur 3.2] [--selo]
Abertura: a folha entra da esquerda, o marca-texto risca o trecho entre colchetes (com som) e a folha sai.
Fecho: mesma folha nos últimos segundos. --selo: aba com o símbolo no alto, à esquerda, entre uma e outra."""
import argparse,subprocess,tempfile,os,json,shutil
H=os.path.dirname(os.path.abspath(__file__));ap=argparse.ArgumentParser();ap.add_argument('ent');ap.add_argument('sai')
for a,d in(('--manchete',''),('--aba',''),('--cor','noticia'),('--fecho','')): ap.add_argument(a,default=d)
ap.add_argument('--dur',type=float,default=3.6);ap.add_argument('--fecho-dur',type=float,default=3.2);ap.add_argument('--base',type=int,default=1248);ap.add_argument('--selo',action='store_true')
A=ap.parse_args();D=tempfile.mkdtemp();J=[]
T=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',A.ent],capture_output=True,text=True,check=True).stdout)
if A.manchete:J.append(dict(tipo='animado',manchete=A.manchete,aba=A.aba,cor=A.cor,base=A.base,dur=A.dur,out=D+'/a'))
if A.fecho:J.append(dict(tipo='animado',manchete=A.fecho,aba=A.aba,cor=A.cor,base=A.base,dur=A.fecho_dur,fim=99,max=78,linhas=4,altura=360,out=D+'/f'))
if A.selo:J.append(dict(tipo='selo',aba='',cor=A.cor,out=D+'/s.png'))
json.dump(J,open(D+'/j.json','w'));subprocess.run(['node',H+'/jg.js','lote',D+'/j.json'],check=True,stdout=subprocess.DEVNULL)
ent=['-i',A.ent];f=[];v='0:v';n=1;sons=[]
def camada(arg,exp,pre=''):
    global v,n,ent
    ent+=arg;f.append(f"[{n}:v]{pre}format=rgba[c{n}];[{v}][c{n}]overlay=0:0:eof_action=pass{exp}[v{n}]");v=f'v{n}';n+=1
if A.selo:camada(['-loop','1','-t',str(T),'-i',D+'/s.png'],f":enable='between(t,{A.dur if A.manchete else 0},{T-A.fecho_dur if A.fecho else T})'")
if A.manchete:camada(['-framerate','30','-i',D+'/a/%04d.png'],'');sons.append(.36)
if A.fecho:camada(['-framerate','30','-i',D+'/f/%04d.png'],'',f'setpts=PTS+{T-A.fecho_dur}/TB,');sons.append(T-A.fecho_dur+.36)
a='0:a'
if sons:
    ent+=['-i',H+'/som-grifo.wav'];f.append(f"[{n}:a]volume=.55,asplit={len(sons)}"+''.join(f'[q{i}]' for i in range(len(sons))))
    for i,s in enumerate(sons):f.append(f'[q{i}]adelay={int(s*1000)}|{int(s*1000)}[k{i}]')
    f.append('[0:a]aresample=48000[ba];[ba]'+''.join(f'[k{i}]' for i in range(len(sons)))+f'amix={len(sons)+1}:normalize=0:duration=first,alimiter=limit=.95[ao]');a='[ao]'
f.append(f'[{v}]format=yuv420p[vo]')
subprocess.run(['ffmpeg','-v','error','-y',*ent,'-filter_complex',';'.join(f),'-map','[vo]','-map',a,'-t',str(T),'-c:v','libx264','-preset','fast','-crf','19','-profile:v','high','-level','4.2','-r','30','-c:a','aac','-b:a','160k','-ar','48000','-movflags','+faststart',A.sai],check=True)
shutil.rmtree(D)
