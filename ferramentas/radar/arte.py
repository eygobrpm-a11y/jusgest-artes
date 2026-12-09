#!/usr/bin/env python3
"""Gera a arte de uma notícia urgente: feed 1080x1350 e story 1080x1920, no padrão Rp (foto real inteira em cima, sem corte e sem texto por cima; crédito; manchete embaixo).
Uso: arte.py spec.json pasta_saida
spec: {"slug","foto" (caminho local),"credito","cat","titulo" (use <b> para destaque),"sub","rodape" (ex.: "ADI 1234 · 03/12/2026"),"tamanho" (opcional, padrão 68)}
Sem foto real com licença conferida: "foto": "" gera a versão tipográfica (sem imagem)."""
import json, os, subprocess, sys
from PIL import Image
F = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
src = open(F + 'build5.py').read().split('P={}')[0]
src = src.replace("exec(open(os.path.dirname(os.path.abspath(__file__))+'/lib3.py').read())",
                  "exec(open(F+'lib3.py').read().replace(\"os.path.dirname(os.path.abspath(__file__))+'/'\", repr(F)))")
spec, out = json.load(open(sys.argv[1])), sys.argv[2]
ARGS = list(sys.argv); sys.argv = ['x', out]; exec(src)
os.makedirs(out + '/html', exist_ok=True)
if not spec.get('foto') and '--sem-foto' not in ARGS: raise SystemExit('ERRO: notícia sem foto não sai (regra do Gabriel, 04/12). Ache uma foto real do tema.')
s = spec['slug']; sz = spec.get('tamanho', 68); P = {}
if spec.get('foto'):
    w, h = Image.open(spec['foto']).size
    foto = 'file://' + os.path.abspath(spec['foto'])
    # foto ocupa no máximo ~60% da altura; se for muito alta, a arte fica tipográfica
    P[f'feed-{s}'] = (Rp('', w, h, spec['credito'], spec['cat'], spec['titulo'], spec.get('sub', ''), spec['rodape'], 'Fonte na legenda', size=sz, src=foto), 1350)
    P[f'stories-{s}'] = (Rp('', w, h, spec['credito'], spec['cat'], spec['titulo'], spec.get('sub_story', 'Toque no perfil e leia o post completo.'), spec['rodape'], '@jus.gest', size=round(sz * 1.45), H=1920, src=foto), 1920)
else:
    corpo = f"<p>{spec.get('sub','')}</p><div class='art' style='margin-top:50px;font-size:28px'>{spec['rodape']}</div>"
    P[f'feed-{s}'] = (C(spec['cat'], spec['titulo'], corpo, '@jus.gest'), 1350)
    P[f'stories-{s}'] = (C(spec['cat'], spec['titulo'], corpo + "<p class='note' style='font-size:36px'>Leia o post completo no perfil.</p><style>.c h2{font-size:108px}.c p{font-size:52px}.c .art{font-size:36px!important}</style>", '@jus.gest', h=1920), 1920)
jobs = []
for k, (html, hh) in P.items():
    f = f'{out}/html/{k}.html'; open(f, 'w').write(html); jobs.append({'html': f, 'png': f'{out}/{k}.png', 'h': hh})
json.dump(jobs, open(out + '/jobs.json', 'w'))
subprocess.run(['node', F + 'render.js', out + '/jobs.json'], check=True, env={**os.environ, 'NODE_PATH': subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()})
for j in jobs:
    Image.open(j['png']).convert('RGB').save(j['png'][:-4] + '.jpg', quality=90); print(j['png'][:-4] + '.jpg')
