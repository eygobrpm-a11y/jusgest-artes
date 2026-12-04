import sys,os,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
RE='/home/user/jusgest-artes/ferramentas/real/';P3='/tmp/claude-0/w/ph3/';OUT='/home/user/jusgest-artes/2026-12-05/'
FM='/home/user/jusgest-artes/ferramentas/modelos-feed/'
def prep(src,model,cred,fx=.5,fy=.5):
    im=Image.open(src).convert('RGB');W,H=(1080,840) if model=='A' else (952,760)
    s=max(W/im.width,H/im.height);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    x=min(max(int(im.width*fx-W/2),0),im.width-W);y=min(max(int(im.height*fy-H/2),0),im.height-H)
    im=im.crop((x,y,x+W,y+H));im=ImageEnhance.Contrast(im).enhance(1.04)
    if model=='A':
        ov=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(ov);d.rectangle((0,H-44,W,H),fill=(0,13,39,215))
        im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB');d=ImageDraw.Draw(im)
        f=ImageFont.truetype(FM+'fontes/IBMPlexMono-Medium.ttf',19);d.text((W-24-d.textlength(cred,font=f),H-34),cred,font=f,fill=(249,246,240))
    p=f'/tmp/claude-0/w/prep-{os.path.basename(src)}.{model}.jpg';im.save(p,quality=95);return p
def make(out,model,src,cred,label,head,fx=.5,fy=.5):
    p=prep(src,model,cred,fx,fy)
    subprocess.run(['python3',FM+'feed.py',model,p,' ' if model=='A' else cred,label,head,OUT+out],check=True);print('ok',out)
J=[
('feed-1-stf-garotinho-adpf-1362.jpg','A',RE+'stf-plenario-021226-antonioaugusto.jpg','Foto: Antonio Augusto/STF','STF · ADPF 1362','STF julga no virtual o caso dos 274 mil votos anulados de *Garotinho*',.5,.5),
('feed-2-golpe-vale-gas-bancos.jpg','B',P3+'palmas.jpg','Foto: TJTO','TJTO · 1ª Vara Cível de Palmas','Justiça manda bancos indenizarem idosa vítima do golpe do *Vale* Gás',.5,.5),
('feed-3-plenario-virtual-1-capa.jpg','A',RE+'stf-plenario-sophiasantos-031226.jpg','Foto: Sophia Santos/STF','STF · Plenário Virtual','O que o STF julga no Plenário Virtual até 15 de *dezembro*',.5,.5),
('feed-4-feminicidio-politico-pena.jpg','B',P3+'melch.jpg','Foto: Vinicius Loures/Câmara dos Deputados','Câmara · Direito penal','Comissão aprova pena de 25 a 40 anos para feminicídio *político*',.5,.35),
('feed-5-stf-adi-7143-tocantins.jpg','A',RE+'stf-fachada-antonioaugusto-19.jpg','Foto: Antonio Augusto/STF','STF · ADI 7143','STF vai julgar emenda que convalidou atos administrativos do *Tocantins*',.5,.5),
('feed-6-lixao-augustinopolis.jpg','B',P3+'augus.jpg','Foto: TJTO','TJTO · Direito ambiental','Justiça manda fechar o *lixão* de Augustinópolis em até 12 meses',.5,.5),
('feed-7-stf-sem-expediente-7-8-dezembro.jpg','A',RE+'stf-fachada-antonioaugusto-2.jpg','Foto: Antonio Augusto/STF','STF · Prazos','STF não terá *expediente* nos dias 7 e 8 de dezembro',.5,.5),
('feed-8-stf-agrotoxicos-adi-8056.jpg','B',RE+'stf-fachada-antonioaugusto-19.jpg','Foto: Antonio Augusto/STF','STF · ADI 8056','Entidades do agro questionam no STF a competência da Justiça do *Trabalho*',.5,.5),
('feed-9-stf-alienacao-parental-adi-7606.jpg','A',RE+'stf-plenario-sophiasantos-031226.jpg','Foto: Sophia Santos/STF','STF · ADI 7606','Dino adia a audiência pública sobre a Lei de *Alienação* Parental',.2,.5),
('feed-10-cbs-aliquota-tcu-cae.jpg','B',P3+'cae.jpg','Foto: Agência Senado','Senado · CAE','TCU calcula alíquota de referência da *CBS* em 11,3% para 2027',.5,.4),
('feed-11-stf-icms-subvencao-tema-1113.jpg','A',RE+'stf-plenario-021226-antonioaugusto.jpg','Foto: Antonio Augusto/STF','STF · Tema 1.113','Estado de São Paulo pede limite no julgamento do *ICMS* sobre subvenção',.9,.5),
]
if __name__=='__main__':
    sel=sys.argv[1:]
    for j in J:
        if not sel or any(s in j[0] for s in sel): make(*j)
