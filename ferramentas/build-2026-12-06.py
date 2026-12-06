import sys,os,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
RE='/home/user/jusgest-artes/ferramentas/real/';P3='/tmp/claude-0/w/ph6/';OUT='/home/user/jusgest-artes/2026-12-06/'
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
('feed-1-8-dezembro-feriado-justica-federal.jpg','A',RE+'stf-fachada-antonioaugusto-19.jpg','Foto: Antonio Augusto/STF','Prazos · Dia da Justiça','Terça, 8 de dezembro, é feriado na Justiça *Federal*',.5,.5),
('feed-2-dosimetria-5-a-0.jpg','B',P3+'stfab.jpg','Foto: Fabio Rodrigues-Pozzebom/Agência Brasil','STF · ADIs 7966 a 7969','Lei da Dosimetria chega a 5\u00a0a\u00a00 no *Supremo*',.5,.75),
('feed-3-escolas-civico-militares-vista.jpg','A',P3+'civico.jpg','Foto: Marcelo Camargo/Agência Brasil','STF · ADI 7662','Moraes pede *vista* e trava julgamento das escolas cívico\u2011militares',.5,.5),
('feed-4-natal-sp-fiscais-afastados.jpg','B',P3+'natal.jpg','Foto: Paulo Pinto/Agência Brasil','São Paulo · Contratos públicos','São Paulo afasta fiscais dos contratos da *decoração* de Natal',.65,.4),
]
if __name__=='__main__':
    sel=sys.argv[1:]
    for j in J:
        if not sel or any(s in j[0] for s in sel): make(*j)
