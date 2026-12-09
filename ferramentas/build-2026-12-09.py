import sys,os,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
P3='/tmp/claude-0/w/ph9/';OUT='/home/user/jusgest-artes/2026-12-09/'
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
('feed-1-gurupi-refis-ate-sexta.jpg','B',P3+'refis.jpeg','Foto: TJTO','TJTO · Gurupi','Refis de Gurupi: até 100% de desconto em juros e multas só até *sexta*',.5,.5),
('feed-2-jusgest-18-12-feriado-recesso.jpg','A',P3+'painel-celular.jpg','Painel do JusGest · Conta de demonstração · dados fictícios','TJTO · Prazos','Sexta, 18/12, é feriado no TJTO. E dia 20 começa o *recesso*',.5,.5),
]
if __name__=='__main__':
    sel=sys.argv[1:]
    for j in J:
        if not sel or any(s in j[0] for s in sel): make(*j)
