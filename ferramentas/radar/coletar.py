#!/usr/bin/env python3
"""Radar de notícias urgentes do @jus.gest: coleta as manchetes novas das fontes, pontua e mostra só o que ainda não foi visto.
Uso: coletar.py            -> lista candidatos novos (JSON) e marca como vistos
     coletar.py --base     -> só marca tudo como visto (primeira execução)
     coletar.py --nao-marcar  -> lista sem marcar
Estado: /mnt/project-files/jusgest/radar/vistos.json (links já vistos, guardados por 10 dias)."""
import json, re, sys, html, time, os, urllib.request, email.utils
from concurrent.futures import ThreadPoolExecutor
EST = '/mnt/project-files/jusgest/radar/vistos.json'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36'
# (nome, url, tipo, oficial, filtro) tipo: rss | html:<regex de link> ; filtro=True exige palavra jurídica (jornais gerais)
FONTES = [
 ('STF', 'https://noticias.stf.jus.br/', r'html:https://noticias\.stf\.jus\.br/postsnoticias/[^"]+', 1, 0),
 ('CNJ', 'https://www.cnj.jus.br/feed/', 'rss', 1, 0),
 ('TJTO', 'https://www.tjto.jus.br/comunicacao/noticias', r'html:/comunicacao/noticias/[a-z0-9-]{20,}', 1, 0),
 ('OAB', 'https://www.oab.org.br/noticias', r'html:https?://www\.oab\.org\.br/noticia/\d+/[^"]+', 1, 0),
 ('Senado', 'https://www12.senado.leg.br/noticias/feed/todasnoticias/rss', 'rss', 1, 1),
 ('Câmara', 'https://www.camara.leg.br/noticias/rss/ultimas-noticias', 'rss', 1, 1),
 ('Agência Brasil · Justiça', 'https://agenciabrasil.ebc.com.br/rss/justica/feed.xml', 'rss', 1, 0),
 ('Agência Brasil', 'https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml', 'rss', 1, 1),
 ('G1 · Política', 'https://g1.globo.com/rss/g1/politica/', 'rss', 0, 1),
 ('G1', 'https://g1.globo.com/rss/g1/', 'rss', 0, 1),
 ('G1 · Tocantins', 'https://g1.globo.com/rss/g1/to/tocantins/', 'rss', 0, 1),
 ('Folha · Poder', 'https://feeds.folha.uol.com.br/poder/rss091.xml', 'rss', 0, 1),
 ('Folha · Cotidiano', 'https://feeds.folha.uol.com.br/cotidiano/rss091.xml', 'rss', 0, 1),
]
# palavras que tornam a notícia jurídica (obrigatórias nas fontes com filtro)
JUR = r'\b(stf|stj|tst|tse|trf|tj[a-z]{2}|tjto|cnj|oab|supremo|tribuna(l|is)|ministr[oa] (do|da) (stf|stj|supremo)|juiz|juíza|desembargador|justiça|judicial|julga|julgamento|decide|decisão|liminar|condena|absolv|réu|ré\b|denúncia|denunciad|indiciad|inquérito|prisão|pres[oa]s?\b|preventiva|habeas|stf|plenário|lei\b|leis\b|sanciona|veta|veto|projeto de lei|pec\b|emenda constitucional|medida provisória|código|cpc|cpp|clt|constitucional|inconstitucional|súmula|repercussão geral|recurso|precatório|advogad|ministério público|mpf|mpe|pgr|procurador|polícia federal|pf\b|operação|delação|colaboração premiada|impeachment|cassação|inelegív|aposentadoria|inss|fgts|imposto|tributár|icms|stj)\b'
# pontos extras: urgência e público do perfil
PESO = [
 (r'\b(stf|supremo)\b', 3), (r'\bstj\b', 3), (r'\b(tjto|tocantins|palmas|araguaína|gurupi)\b', 4),
 (r'\b(oab|advogad|advocacia|exame de ordem|prerrogativ)', 3), (r'\b(prazo|prazos|recesso|feriado|expediente|eproc|pje|djen|seeu|intimaç)', 4),
 (r'\b(sanciona|sancionad|promulga|publicad[ao] no diário oficial|nova lei|lei \d)', 3), (r'\b(aprova|aprovad[ao]|derruba|veto)\b', 2),
 (r'\b(prisão|pres[oa]\b|preso preventivamente|operação|denúncia|réu|condenad)', 2), (r'\b(súmula|repercussão geral|tema \d|repetitivo|plenário)', 3),
 (r'\b(inconstitucional|suspende|anula|derruba|mantém|proíbe|autoriza)\b', 2), (r'\b(urgente|agora|ao vivo)\b', 2),
 (r'\b(cnj|corregedoria)\b', 2), (r'\b(inss|aposentadoria|fgts|imposto de renda|consumidor)\b', 1),
]
RUIDO = r'(pauta (do|desta)|agenda|confira a pauta|podcast|webinar|seminário|homenage|visita institucional|solenidade|prestigia|posse d|parabeniza|cerimônia|premia|aniversário|evento|curso|palestra|oficina|campanha de natal|coral|resultado do sorteio|loteria|mega-sena|horóscopo|bbb|futebol|novela)'
def get(url):
    r = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'pt-BR'})
    with urllib.request.urlopen(r, timeout=25) as f:
        b = f.read(); cs = f.headers.get_content_charset() or 'utf-8'
    try: return b.decode(cs)
    except Exception: return b.decode('latin-1')
def limpa(t): return ' '.join(html.unescape(re.sub(r'<[^>]+>|<!\[CDATA\[|\]\]>', ' ', t or '')).split())
def rss(s):
    out = []
    for it in re.findall(r'<item[ >].*?</item>', s, re.S):
        g = lambda tag: (re.search(rf'<{tag}[^>]*>(.*?)</{tag}>', it, re.S) or [None, ''])[1]
        d = g('pubDate') or g('dc:date'); ts = None
        try: ts = email.utils.parsedate_to_datetime(d).timestamp()
        except Exception: pass
        out.append({'titulo': limpa(g('title')), 'link': limpa(g('link')), 'resumo': limpa(g('description'))[:300], 'ts': ts})
    return out
def pagina(s, pat, base):
    out, vist = [], set()
    for m in re.finditer(rf'<a[^>]+href="({pat})"[^>]*>(.*?)</a>', s, re.S):
        h, t = m.group(1), limpa(m.group(2))
        if len(t) < 35 or h in vist: continue
        vist.add(h); out.append({'titulo': t, 'link': h if h.startswith('http') else base + h, 'resumo': '', 'ts': None})
    return out
def coleta(f):
    nome, url, tipo, oficial, filtro = f
    try:
        s = get(url)
        itens = rss(s) if tipo == 'rss' else pagina(s, tipo[5:], re.match(r'https?://[^/]+', url).group(0))
        for i in itens: i.update(fonte=nome, oficial=bool(oficial), filtro=bool(filtro))
        return itens, None
    except Exception as e:
        return [], f'{nome}: {str(e)[:80]}'
def pontua(i):
    t = (i['titulo'] + ' ' + i['resumo']).lower()
    if re.search(RUIDO, i['titulo'].lower()): return -1
    jur = bool(re.search(JUR, t))
    if i['filtro'] and not jur: return -1
    p = sum(w for rx, w in PESO if re.search(rx, t)) + (2 if i['oficial'] else 0) + (1 if jur else 0)
    if i['ts']:
        h = (time.time() - i['ts']) / 3600
        if h > 36: return -1
        p += 3 if h <= 2 else 2 if h <= 6 else 0
    return p
def main():
    os.makedirs(os.path.dirname(EST), exist_ok=True)
    try: vistos = json.load(open(EST))
    except Exception: vistos = {}
    agora = time.time(); vistos = {k: v for k, v in vistos.items() if agora - v < 10 * 86400}
    with ThreadPoolExecutor(8) as ex: res = list(ex.map(coleta, FONTES))
    erros = [e for _, e in res if e]; novos = []; ja = set()
    for itens, _ in res:
        for i in itens:
            if not i['link'] or i['link'] in ja: continue
            ja.add(i['link'])
            # mantém na lista por 6 h desde a 1ª vez que apareceu (rodada que adia um fato não o perde)
            if i['link'] in vistos and agora - vistos[i['link']] > 6 * 3600: continue
            i['novo'] = i['link'] not in vistos
            vistos.setdefault(i['link'], agora)
            i['visto_ha_min'] = round((agora - vistos[i['link']]) / 60)
            i['pontos'] = pontua(i)
            if i['pontos'] >= 0: novos.append(i)
    # junta o mesmo fato em fontes diferentes (títulos parecidos) e dá bônus
    for i in novos:
        pal = set(re.findall(r'\w{5,}', i['titulo'].lower()))
        i['outras_fontes'] = sorted({j['fonte'] for j in novos if j is not i and j['fonte'] != i['fonte'] and len(pal & set(re.findall(r'\w{5,}', j['titulo'].lower()))) >= 3})
        i['pontos'] += 2 * min(len(i['outras_fontes']), 3)
    novos.sort(key=lambda i: -i['pontos'])
    if '--nao-marcar' not in sys.argv: json.dump(vistos, open(EST, 'w'))
    # fila do dia para a grade fixa: fatos de hoje, bem pontuados, ainda não publicados pelo radar
    try:
        hoje = time.strftime('%Y-%m-%d', time.gmtime(agora - 3 * 3600))
        pub = open(os.path.dirname(EST) + '/publicados.md').read()
        fila = [{k: i[k] for k in ('titulo', 'link', 'fonte', 'oficial', 'pontos', 'outras_fontes')} for i in novos
                if i['pontos'] >= 8 and i['link'] not in pub and (not i['ts'] or agora - i['ts'] < 18 * 3600)][:12]
        json.dump({'atualizado': time.strftime('%d/%m %H:%M', time.gmtime(agora - 3 * 3600)), 'itens': fila},
                  open(os.path.dirname(EST) + f'/fila-{hoje}.json', 'w'), ensure_ascii=False, indent=1)
    except Exception as e: print('fila:', e, file=sys.stderr)
    if '--base' in sys.argv: print(f'base marcada: {len(vistos)} links'); return
    for i in novos: i.pop('filtro', None); i['ts'] = time.strftime('%d/%m %H:%M', time.localtime(i['ts'] - 3 * 3600)) if i['ts'] else None
    print(json.dumps({'erros': erros, 'candidatos': novos[:25]}, ensure_ascii=False, indent=1))
main()
