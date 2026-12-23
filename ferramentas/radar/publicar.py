#!/usr/bin/env python3
"""Publica uma notícia do radar no @jus.gest (Graph API; o token entra pelo segredo do ambiente).
As imagens precisam estar no GitHub (repo público jusgest-artes) no caminho radar/AAAA-MM-DD/<arquivo>, na branch indicada.
Uso: publicar.py feed  <AAAA-MM-DD> <arquivo.jpg> <legenda.txt> [--branch X] [--teste]
     publicar.py story <AAAA-MM-DD> <arquivo.jpg> [--branch X] [--teste]"""
import json, sys, time, urllib.request, urllib.parse
IG = '17841453847288993'; G = 'https://graph.facebook.com/v21.0/'
a = sys.argv[1:]; teste = '--teste' in a
br = a[a.index('--branch') + 1] if '--branch' in a else 'main'
URL = f'https://raw.githubusercontent.com/eygobrpm-a11y/jusgest-artes/{br}/radar/{a[1]}/{a[2]}'
def call(path, data=None):
    req = urllib.request.Request(G + path, data=urllib.parse.urlencode(data).encode() if data else None, headers={'Authorization': 'Bearer x'})
    try:
        with urllib.request.urlopen(req, timeout=120) as r: return json.load(r)
    except urllib.error.HTTPError as e: raise SystemExit(f'ERRO {path}: {e.read().decode()}')
with urllib.request.urlopen(URL, timeout=30) as r: assert r.status == 200, URL
d = {'image_url': URL}
if a[0] == 'story': d['media_type'] = 'STORIES'
else: d['caption'] = open(a[3]).read().strip()
if not teste:  # revisor independente (publicacao/revisor.md), obrigatório desde 23/12 6h
    sys.path.insert(0, '/mnt/project-files/jusgest/publicacao'); import trava_revisao
    trava_revisao.exigir([URL], d.get('caption', ''))
c = call(f'{IG}/media', d)['id']
for _ in range(60):
    st = call(f'{c}?fields=status_code').get('status_code')
    if st == 'FINISHED': break
    if st in ('ERROR', 'EXPIRED'): raise SystemExit(f'ERRO contêiner {c}: {st}')
    time.sleep(5)
if teste: print('TESTE OK, contêiner', c); sys.exit()
m = call(f'{IG}/media_publish', {'creation_id': c})['id']
print('PUBLICADO', a[0], m, call(f'{m}?fields=permalink').get('permalink', ''))
