import os,sys,json
OUT=sys.argv[1]
src=open('/home/user/jusgest-artes/ferramentas/build5.py').read()
# reuse definitions only (up to P={})
defs=src.split("P={}")[0].replace("exec(open(os.path.dirname(os.path.abspath(__file__))+'/lib3.py').read())","exec(open('/home/user/jusgest-artes/ferramentas/lib3.py').read().replace(\"os.path.dirname(os.path.abspath(__file__))+'/'\",\"'/home/user/jusgest-artes/ferramentas/'\"))")
exec(defs)
P={}
P['feed-6-pec-seguranca-publica']=Rp('stf-promulgacao-ec142-rosineicoutinho.jpg',1200,801,'Promulgação da EC 142/2026, Senado Federal · Foto: Rosinei Coutinho/STF','Constituição · Penal','PEC da Segurança promulgada: líder de facção cumpre pena em <b>segurança máxima</b>','EC 142/2026 também põe o Susp na Constituição e abre caminho para polícias municipais.','EC 142/2026 · 03/12/2026','Fonte na legenda',size=66)
os.makedirs(OUT+'/html',exist_ok=True);jobs=[]
for k,html in P.items():
    f=OUT+'/html/'+k+'.html';open(f,'w').write(html)
    jobs.append({'html':f,'png':f'{OUT}/{k}.png','h':1350})
json.dump(jobs,open(OUT+'/jobs.json','w'));print(len(jobs))
