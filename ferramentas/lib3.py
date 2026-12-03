import os,sys,json
I=os.path.dirname(os.path.abspath(__file__))+'/'
LOGO='file://'+I+'idv/logo/jusgest-simbolo-500.png'
HF='file://'+I+'hf/'
CSS='''<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:%dpx;overflow:hidden;font-family:'IBM Plex Sans',sans-serif;background:#000D27;color:#F2EEE6;position:relative}
.ph{position:absolute;left:0;right:0;background-size:cover;background-position:center}
.cred{position:absolute;right:20px;font-family:'IBM Plex Mono';font-size:17px;color:rgba(242,238,230,.8)}
.logo{position:absolute;display:flex;align-items:center;gap:12px;background:#000D27;padding:10px 18px 10px 10px;border-radius:10px}
.logo img{width:40px;background:#000D27}
.logo span{font-weight:600;font-size:28px;color:#F2EEE6}.logo i{font-style:normal;color:#D4AB67}
.band{position:absolute;left:0;right:0;padding:0 64px}
.navy{background:#000D27;color:#F2EEE6}.paper{background:#F9F6F0;color:#0C1628}
.rule{height:8px;background:#D4AB67;width:120px;margin-bottom:26px}
.cat{font-family:'IBM Plex Mono';font-weight:500;font-size:24px;letter-spacing:.16em;text-transform:uppercase;color:#D4AB67}
.paper .cat{color:#8A5D22}
h1{font-weight:700;letter-spacing:-.015em;line-height:1.08;margin-top:16px}
h1 b{color:#D4AB67;font-weight:700}.paper h1 b{color:#8A5D22}
.sub{font-size:31px;line-height:1.35;margin-top:20px;color:#C9CFD8}.paper .sub{color:#4F5869}
.foot{position:absolute;left:64px;right:64px;font-family:'IBM Plex Mono';font-size:21px;display:flex;justify-content:space-between;color:#9AA6B4}
.paper .foot,.foot.dk{color:#4F5869}
</style>'''
def logo(pos): return f'<div class="logo" style="{pos}"><img src="{LOGO}"><span>Jus<i>Gest</i></span></div>'
def pg(h,html): return '<!doctype html><html><head><meta charset="utf-8">'+CSS%h+'</head><body>'+html+'</body></html>'
P={}
# A: foto em cima, faixa azul embaixo (manchete)
def A(photo,pos,cat,title,sub,foot_l,foot_r,cut=780,size=70,h=1350):
    return pg(h,f'''<div class="ph" style="top:0;height:{cut}px;background-image:url({HF}{photo});background-position:{pos}"><span class="cred" style="bottom:14px">Imagem ilustrativa</span></div>
{logo('top:40px;left:40px')}
<div class="band navy" style="top:{cut}px;bottom:0;padding-top:46px"><div class="rule"></div><div class="cat">{cat}</div><h1 style="font-size:{size}px">{title}</h1>{f'<p class="sub">{sub}</p>' if sub else ''}</div>
<div class="foot" style="bottom:40px"><span>{foot_l}</span><span>{foot_r}</span></div>''')
# B: faixa papel em cima com manchete, foto embaixo
def B(photo,pos,cat,title,sub,foot_l,foot_r,cut=440,size=64):
    return pg(1350,f'''<div class="band paper" style="top:0;height:{cut}px;padding-top:44px">
<div style="display:flex;justify-content:space-between;align-items:center"><div class="logo" style="position:static;padding:8px 16px 8px 8px"><img src="{LOGO}"><span>Jus<i>Gest</i></span></div><span class="cat">{cat}</span></div>
<h1 style="font-size:{size}px;margin-top:34px">{title}</h1>{f'<p class="sub">{sub}</p>' if sub else ''}</div>
<div class="ph" style="top:{cut}px;bottom:0;background-image:url({HF}{photo});background-position:{pos}"><span class="cred" style="bottom:70px">Imagem ilustrativa</span></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:56px;background:#000D27"></div>
<div class="foot" style="bottom:16px"><span>{foot_l}</span><span>{foot_r}</span></div>''')
