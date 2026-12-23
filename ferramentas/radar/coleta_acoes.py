#!/usr/bin/env python3
"""Coleta leve do radar do @jus.gest, feita para rodar no GitHub Actions a cada 10 min (sem gastar Claude).

Lê muitas fontes, junta o mesmo fato vindo de veículos diferentes, guarda a hora em que cada fato apareceu
pela primeira vez e deixa uma lista ordenada para a ronda do radar.

Uso:
  coleta_acoes.py coletar <pasta>   -> lê as fontes e grava <pasta>/lista.json e <pasta>/estado.json (Actions)
  coleta_acoes.py ler [--desde-horas N] [--todos]
                                    -> na ronda: baixa a lista do branch radar-coleta e mostra os fatos
                                       que o radar ainda não viu (marca em /mnt/project-files/jusgest/radar/vistos-coleta.json)
"""
import json, re, sys, html, time, os, urllib.request, email.utils, datetime
from concurrent.futures import ThreadPoolExecutor

UA = 'jusgest-radar/1.0 (+https://github.com/eygobrpm-a11y/jusgest-artes)'
GN = 'https://news.google.com/rss/search?hl=pt-BR&gl=BR&ceid=BR:pt-419&q='
# (nome, url, tipo, oficial, filtro jurídico obrigatório)
FONTES = [
 # tribunais e órgãos
 ('STJ', 'https://res.stj.jus.br/hrestp-c-portalp/RSS.xml', 'rss', 1, 0),
 ('STF', 'https://noticias.stf.jus.br/', r'html:https://noticias\.stf\.jus\.br/postsnoticias/[^"]+', 1, 0),
 ('TJTO', 'https://www.tjto.jus.br/comunicacao/noticias', r'html:/comunicacao/noticias/[a-z0-9-]{20,}', 1, 0),
 ('OAB', 'https://www.oab.org.br/noticias', r'html:https?://www\.oab\.org\.br/noticia/\d+/[^"]+', 1, 0),
 ('Senado', 'https://www12.senado.leg.br/noticias/feed/todasnoticias/rss', 'rss', 1, 1),
 ('Câmara', 'https://www.camara.leg.br/noticias/rss/ultimas-noticias', 'rss', 1, 1),
 ('Câmara · Direito e Justiça', 'https://www.camara.leg.br/noticias/rss/dinamico/DIREITO-E-JUSTICA', 'rss', 1, 0),
 ('Agência Brasil · Justiça', 'https://agenciabrasil.ebc.com.br/rss/justica/feed.xml', 'rss', 1, 0),
 ('Agência Brasil', 'https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml', 'rss', 1, 1),
 # imprensa jurídica
 ('Migalhas', 'https://www.migalhas.com.br/quentes', r'html:https://www\.migalhas\.com\.br/quentes/\d+/[^"]+', 0, 0),
 ('Conjur', 'https://www.conjur.com.br/feed/', 'rss', 0, 0),
 ('JOTA', 'https://www.jota.info/feed', 'rss', 0, 1),
 # imprensa geral
 ('G1', 'https://g1.globo.com/rss/g1/', 'rss', 0, 1),
 ('G1 · Política', 'https://g1.globo.com/rss/g1/politica/', 'rss', 0, 1),
 ('G1 · Economia', 'https://g1.globo.com/rss/g1/economia/', 'rss', 0, 1),
 ('Folha · Poder', 'https://feeds.folha.uol.com.br/poder/rss091.xml', 'rss', 0, 1),
 ('Folha · Cotidiano', 'https://feeds.folha.uol.com.br/cotidiano/rss091.xml', 'rss', 0, 1),
 ('Estadão · Política', 'https://www.estadao.com.br/arc/outboundfeeds/feeds/rss/sections/politica/', 'rss', 0, 1),
 ('Poder360', 'https://www.poder360.com.br/feed/', 'rss', 0, 1),
 ('Metrópoles', 'https://www.metropoles.com/feed', 'rss', 0, 1),
 ('CNN Brasil', 'https://www.cnnbrasil.com.br/feed/', 'rss', 0, 1),
 ('Jovem Pan', 'https://jovempan.com.br/feed', 'rss', 0, 1),
 # Tocantins
 ('G1 · Tocantins', 'https://g1.globo.com/rss/g1/to/', 'rss', 0, 1),
 ('Conexão Tocantins', 'https://conexaoto.com.br/feed', 'rss', 0, 1),
 ('Gazeta do Cerrado', 'https://www.gazetadocerrado.com.br/feed/', 'rss', 0, 1),
 ('Atitude Tocantins', 'https://www.atitudeto.com.br/feed/', 'rss', 0, 1),
 # buscas do Google Notícias (pegam o primeiro veículo que publicou, qualquer que seja)
 ('Google Notícias · STJ', GN + 'STJ+when:1d', 'gn', 0, 0),
 ('Google Notícias · cível', GN + '(justi%C3%A7a+OR+juiz+OR+TJ+OR+STJ)+(consumidor+OR+%22plano+de+sa%C3%BAde%22+OR+banco+OR+aluguel+OR+condom%C3%ADnio+OR+pens%C3%A3o+OR+heran%C3%A7a+OR+INSS+OR+indeniza%C3%A7%C3%A3o)+when:1d', 'gn', 0, 1),
 ('Google Notícias · Tocantins', GN + 'Tocantins+(TJTO+OR+justi%C3%A7a+OR+OAB+OR+tribunal+OR+juiz)+when:1d', 'gn', 0, 1),
]
JUR = r'\b(stf|stj|tst|tse|trf\d?|tj[a-z]{2}|cnj|oab|supremo|tribuna(l|is)|juiz|juíza|desembargador|justiça|judicial|julga|julgamento|decide|decisão|liminar|condena|absolv|réu|ré\b|denúncia|denunciad|indiciad|inquérito|prisão|pres[oa]s?\b|preventiva|habeas|plenário|lei\b|leis\b|sanciona|veta|veto|projeto de lei|pec\b|emenda constitucional|medida provisória|código|cpc|cpp|clt|constitucional|inconstitucional|súmula|repercussão geral|recurso|precatório|advogad|ministério público|mpf|mpe|pgr|procurador|defensoria|polícia federal|pf\b|operação|delação|cassação|inelegív|indeniza|dano moral|processo|ação judicial)\b'
# área do fato (para a ronda variar e não emendar dois posts da mesma área)
AREAS = [
 ('tocantins', r'\b(tjto|tocantins|palmas|araguaína|gurupi|porto nacional|paraíso do tocantins|oab-to)\b'),
 ('stj', r'\b(stj|superior tribunal de justiça)\b'),
 ('civel', r'\b(consumidor|plano de saúde|planos de saúde|banco|bancos|contrato|aluguel|inquilino|condomínio|pensão alimentícia|alimentos|divórcio|guarda|herança|inventário|testamento|inss|aposentadoria|benefício|indeniza\w*|dano moral|juros|pix|negativ\w*|serasa|companhia aérea|voo|cobrança|dívida|superendivid\w*|imóvel|usucapião|despejo|trabalhista|fgts|demissão|escola|mensalidade|telefonia|internet|energia|conta de luz)\b'),
 ('stf', r'\b(stf|supremo|ministro \w+ (mendes|moraes|dino|fux|zanin|fachin|toffoli|mendonça|nunes marques|cármen)|moraes|gilmar|zanin|fachin|toffoli|mendonça|flávio dino)\b'),
 ('congresso', r'\b(câmara|senado|congresso|deputad\w*|senador\w*|projeto de lei|pec|sanciona\w*|veto)\b'),
 ('penal', r'\b(prisão|pres[oa]s?|preso preventivamente|operação|denúncia|réu|condenad\w*|homicídio|tráfico|estupro|polícia|pf|furto|roubo|golpe|crime)\b'),
]
PESO = {'tocantins': 5, 'stj': 3, 'stf': 3, 'civel': 3, 'penal': 3, 'congresso': 2}  # Gabriel 23/12: penal e cível com o mesmo peso; STJ e STF também
EXTRA = [(r'\b(oab|advogad|advocacia|exame de ordem|prerrogativ)', 3), (r'\b(prazo|prazos|recesso|feriado|expediente|eproc|pje|djen|seeu|intimaç|plantão)', 4),
 (r'\b(sanciona|sancionad|promulga|diário oficial|nova lei|lei \d)', 3), (r'\b(súmula|repercussão geral|tema \d|repetitivo|plenário|tese)', 3),
 (r'\b(inconstitucional|suspende|anula|derruba|proíbe|autoriza|obriga|garante|tem direito|pode|não pode)\b', 2)]
RUIDO = r'(pauta (do|desta)|agenda|confira a pauta|podcast|webinar|seminário|homenage|visita institucional|solenidade|prestigia|posse d|parabeniza|cerimônia|premia|aniversário|evento|curso|palestra|oficina|coral|sorteio|loteria|mega-sena|quina|lotofácil|dia de sorte|horóscopo|bbb|futebol|novela|vídeos?:|resumão|ao vivo:|assista)'
MES = {m: i + 1 for i, m in enumerate('jan fev mar abr mai jun jul ago set out nov dez'.split())}

def get(url):
    r = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'pt-BR'})
    with urllib.request.urlopen(r, timeout=25) as f:
        b = f.read(); cs = f.headers.get_content_charset() or 'utf-8'
    try: return b.decode(cs)
    except Exception: return b.decode('latin-1')
def limpa(t): return ' '.join(html.unescape(re.sub(r'<[^>]+>|<!\[CDATA\[|\]\]>', ' ', t or '')).split())
def data(d):
    d = limpa(d)
    if not d: return None
    try: return email.utils.parsedate_to_datetime(d).timestamp()
    except Exception: pass
    m = re.match(r'\w{3}, (\w{3}) (\d+) (\d{4}) (\d+):(\d+)', d)  # STJ: "Ter, dez 22 2026 07:05:00" (hora de Brasília)
    if m and m.group(1).lower() in MES:
        dt = datetime.datetime(int(m.group(3)), MES[m.group(1).lower()], int(m.group(2)), int(m.group(4)), int(m.group(5)), tzinfo=datetime.timezone(datetime.timedelta(hours=-3)))
        return dt.timestamp()
    try: return datetime.datetime.fromisoformat(d.replace('Z', '+00:00')).timestamp()
    except Exception: return None
def rss(s, gn=False):
    out = []
    for it in re.findall(r'<item[ >].*?</item>', s, re.S):
        g = lambda tag: (re.search(rf'<{tag}[^>]*>(.*?)</{tag}>', it, re.S) or [None, ''])[1]
        t, veic = limpa(g('title')), ''
        if gn:  # "Título - Veículo"
            veic = limpa(g('source')) or (t.rsplit(' - ', 1)[1] if ' - ' in t else '')
            if ' - ' in t: t = t.rsplit(' - ', 1)[0]
        out.append({'titulo': t, 'link': limpa(g('link')), 'resumo': limpa(g('description'))[:300] if not gn else '', 'ts': data(g('pubDate') or g('dc:date')), 'veiculo': veic})
    return out
def pagina(s, pat, base):
    out, vist = [], set()
    for m in re.finditer(rf'<a[^>]+href="({pat})"[^>]*>(.*?)</a>', s, re.S):
        h, t = m.group(1), limpa(m.group(2))
        if len(t) < 35 or h in vist: continue
        vist.add(h); out.append({'titulo': t, 'link': h if h.startswith('http') else base + h, 'resumo': '', 'ts': None, 'veiculo': ''})
    return out
def coleta(f):
    nome, url, tipo, oficial, filtro = f
    try:
        s = get(url)
        itens = rss(s, tipo == 'gn') if tipo in ('rss', 'gn') else pagina(s, tipo[5:], re.match(r'https?://[^/]+', url).group(0))
        for i in itens: i.update(fonte=nome + (f' ({i["veiculo"]})' if i.get('veiculo') else ''), oficial=bool(oficial), filtro=bool(filtro))
        return nome, itens, None
    except Exception as e:
        return nome, [], f'{nome}: {str(e)[:80]}'
def palavras(t): return set(re.findall(r'\w{5,}', t.lower()))
def classifica(i):
    t = (i['titulo'] + ' ' + i['resumo']).lower()
    if re.search(RUIDO, i['titulo'].lower()): return None
    jur = bool(re.search(JUR, t))
    if i['filtro'] and not jur: return None
    areas = [a for a, rx in AREAS if re.search(rx, t)]
    p = max([PESO[a] for a in areas] or [0]) + sum(w for rx, w in EXTRA if re.search(rx, t)) + (2 if i['oficial'] else 0) + (1 if jur else 0)
    return areas, p

def coletar(pasta):
    os.makedirs(pasta, exist_ok=True)
    agora = time.time()
    try: est = json.load(open(f'{pasta}/estado.json'))
    except Exception: est = {}
    base = not est  # 1ª execução: página sem data não conta como fato novo
    fatos = [f for f in est.get('fatos', []) if agora - f['primeiro'] < 36 * 3600]
    lider = est.get('lider', {})  # fonte que trouxe o fato primeiro (só fatos vistos em 2+ fontes)
    # Google Notícias devolve 429 se o GitHub perguntar a cada 10 min: só a cada 30 min (o que já veio fica no estado)
    fontes = [f for f in FONTES if f[2] != 'gn' or base or int(agora // 600) % 3 == 0]
    with ThreadPoolExecutor(10) as ex: res = list(ex.map(coleta, fontes))
    erros = [e for _, _, e in res if e]
    saude = {n: len(it) for n, it, _ in res}
    for _, itens, _ in res:
        for i in itens:
            if not i['titulo'] or not i['link']: continue
            if i['ts'] and agora - i['ts'] > 36 * 3600: continue
            c = classifica(i)
            if not c: continue
            areas, p = c
            pal = palavras(i['titulo'])
            f = next((f for f in fatos if i['link'] in f['links'] or len(pal & set(f['pal'])) >= max(3, min(len(pal), len(f['pal'])) // 2)), None)
            quando = min(agora, i['ts']) if i['ts'] else (agora - 13 * 3600 if base else agora)  # publicado (quando a fonte informa) ou visto agora
            if not f:
                f = {'titulo': i['titulo'], 'link': i['link'], 'fonte': i['fonte'], 'oficial': i['oficial'], 'pal': sorted(pal), 'links': [i['link']],
                     'fontes': {i['fonte']: quando}, 'primeiro': quando, 'visto': agora, 'areas': areas, 'pontos': p}
                fatos.append(f); continue
            if i['link'] not in f['links']: f['links'].append(i['link'])
            if i['fonte'] not in f['fontes']:
                f['fontes'][i['fonte']] = quando
            f['primeiro'] = min(f['primeiro'], quando)
            f['areas'] = sorted(set(f['areas']) | set(areas), key=[a for a, _ in AREAS].index)
            f['pontos'] = max(f['pontos'], p)
            if i['oficial'] and not f['oficial']:  # prefere o link oficial como principal
                f.update(titulo=i['titulo'], link=i['link'], fonte=i['fonte'], oficial=True)
    for f in fatos:
        if len(f['fontes']) >= 2 and not f.get('lider_contado'):
            l = min(f['fontes'], key=f['fontes'].get).split(' (')[0]
            lider[l] = lider.get(l, 0) + 1; f['lider_contado'] = True
    def nota(f):
        h = (agora - f['primeiro']) / 3600
        return f['pontos'] + 2 * min(len(f['fontes']) - 1, 3) + (3 if h <= 1 else 2 if h <= 3 else 0 if h <= 12 else -3)
    for f in fatos: f['nota'] = nota(f)
    fatos.sort(key=lambda f: -f['nota'])
    br = lambda t: time.strftime('%d/%m %H:%M', time.gmtime(t - 3 * 3600))
    lista = [{'titulo': f['titulo'], 'link': f['link'], 'fonte': f['fonte'], 'oficial': f['oficial'], 'areas': f['areas'], 'nota': f['nota'],
              'primeiro': br(f['primeiro']), 'primeiro_ts': f['primeiro'], 'visto_coleta': br(f['visto']),
              'fontes': {k: br(v) for k, v in sorted(f['fontes'].items(), key=lambda x: x[1])}, 'links': f['links'][:6]} for f in fatos if f['nota'] >= 4][:80]
    json.dump({'atualizado': br(agora), 'atualizado_ts': agora, 'erros': erros, 'itens_por_fonte': saude, 'fatos': lista},
              open(f'{pasta}/lista.json', 'w'), ensure_ascii=False, indent=1)
    json.dump({'fatos': fatos, 'lider': lider}, open(f'{pasta}/estado.json', 'w'), ensure_ascii=False)
    print(f'{len(lista)} fatos na lista, {len(erros)} erros', file=sys.stderr)

def ler():
    a = sys.argv
    horas = float(a[a.index('--desde-horas') + 1]) if '--desde-horas' in a else 18
    url = 'https://raw.githubusercontent.com/eygobrpm-a11y/jusgest-artes/radar-coleta/lista.json'
    try:
        if '--local' in a: raise RuntimeError('local')
        r = urllib.request.Request('https://api.github.com/repos/eygobrpm-a11y/jusgest-artes/contents/lista.json?ref=radar-coleta',
                                   headers={'User-Agent': UA, 'Accept': 'application/vnd.github.raw'})  # a API não tem o cache de 5 min do raw
        with urllib.request.urlopen(r, timeout=25) as f: d = json.loads(f.read().decode())
    except Exception:  # sem a coleta do Actions: coleta aqui mesmo (mesmas fontes), guardando o estado na pasta do projeto
        loc = '/mnt/project-files/jusgest/radar/coleta-local'
        coletar(loc); d = json.load(open(f'{loc}/lista.json'))
    vp = '/mnt/project-files/jusgest/radar/vistos-coleta.json'
    try: vistos = json.load(open(vp))
    except Exception: vistos = {}
    agora = time.time(); vistos = {k: v for k, v in vistos.items() if agora - v < 3 * 86400}
    try: pub = open('/mnt/project-files/jusgest/radar/publicados.md').read()
    except Exception: pub = ''
    out = []
    # fontes que bloqueiam o GitHub (TJTO dá 403 lá): lê aqui mesmo e põe na frente o que a ronda ainda não viu
    for fonte in [f for f in FONTES if any(e.startswith(f[0] + ':') for e in d.get('erros', []))]:
        nome, itens, erro = coleta(fonte)
        for i in itens:
            if i['link'] in vistos or not classifica(i) or (i['ts'] and agora - i['ts'] > horas * 3600): continue
            areas, p = classifica(i)
            out.append({'titulo': i['titulo'], 'link': i['link'], 'fonte': nome + ' (lido na ronda)', 'oficial': i['oficial'], 'areas': areas, 'nota': p,
                        'primeiro': time.strftime('%d/%m %H:%M', time.gmtime(i['ts'] - 3 * 3600)) if i['ts'] else '? (página sem data: confira na matéria)', 'fontes': {nome: '?'}, 'links': [i['link']], 'novo': True, 'ja_publicado': i['link'] in pub})
            vistos.setdefault(i['link'], agora)
    for f in d['fatos']:
        if agora - f['primeiro_ts'] > horas * 3600: continue
        f['novo'] = not any(l in vistos for l in f['links'])
        f['ja_publicado'] = any(l in pub for l in f['links'])
        if f['novo'] or '--todos' in a: out.append(f)
        for l in f['links']: vistos.setdefault(l, agora)
    if '--nao-marcar' not in a: json.dump(vistos, open(vp, 'w'))
    idade = round((agora - d['atualizado_ts']) / 60)
    print(json.dumps({'coleta_atualizada': d['atualizado'], 'minutos_desde_a_coleta': idade, 'erros': d['erros'], 'fatos': out[:30]}, ensure_ascii=False, indent=1))

if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[1] == 'coletar': coletar(sys.argv[2])
    elif len(sys.argv) > 1 and sys.argv[1] == 'ler': ler()
    else: print(__doc__)
