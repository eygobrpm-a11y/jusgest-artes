#!/usr/bin/env python3
"""Publica a fila do @jus.gest pela Graph API, sem sessão do Claude. Formato dos itens: agenda/LEIAME.md.
Token: segredo IG_TOKEN (nunca em arquivo). Local: sem IG_TOKEN usa o proxy.
Uso: publicar_fila.py [--verificar] [--seco] [--vigiar]
  --verificar  só checa o token
  --seco       só valida e lista a fila, sem chamar a API
  --vigiar     o GitHub dispara o cron com horas de atraso; por isso a execução fica acordada até o próximo
               item (se ele vencer em até JANELA_H horas), relê a fila da main e publica no horário"""
import glob, hashlib, json, os, re, subprocess, sys, time, datetime as dt, urllib.request, urllib.parse, urllib.error
AQUI = os.path.dirname(os.path.abspath(__file__))
IG = "17841453847288993"; G = "https://graph.facebook.com/v21.0/"
TOKEN = os.environ.get("IG_TOKEN", "x")
RAW = "https://raw.githubusercontent.com/eygobrpm-a11y/jusgest-artes/{sha}/{pasta}/{arq}"
BASE_OAB = "https://github.com/eygobrpm-a11y/jusgest-artes/blob/dd9c136aa3829666887dd011c33b1c2965fa9b69/oab/47-exame/"
def call(path, data=None):
    body = urllib.parse.urlencode(data).encode() if data else None
    req = urllib.request.Request(G + path, data=body, headers={"Authorization": "Bearer " + TOKEN})
    try:
        with urllib.request.urlopen(req, timeout=120) as r: return json.load(r)
    except urllib.error.HTTPError as e:
        return {"erro": e.read().decode()[:400]}
    except (urllib.error.URLError, TimeoutError) as e: return {"erro": f"rede: {e}"}
def passageiro(erro):
    """Limite de chamadas da Meta (códigos 4, 17, 32, 613) ou falha de rede: passa sozinho, não conta como tentativa."""
    return bool(re.search(r'"code":\s*(4|17|32|613)\b|request limit|^rede:', str(erro)))
def carregar(nome, padrao):
    try: return json.load(open(os.path.join(AQUI, nome)))
    except Exception: return padrao
def salvar(nome, d): json.dump(d, open(os.path.join(AQUI, nome), "w"), ensure_ascii=False, indent=1)
def agora(): return dt.datetime.now(dt.timezone.utc)
def t(s): return dt.datetime.strptime(s, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=dt.timezone.utc)
JANELA_H = 11      # maior intervalo visto entre disparos do cron em dez/2026: cerca de 8 h
DURACAO_S = 5.4 * 3600   # o GitHub encerra o job em 6 h
FINAIS = ("publicado", "ja_no_perfil", "desistiu", "expirado")
def norm(s): return " ".join((s or "").split())[:120]

def verificar():
    r = call(f"{IG}?fields=username,followers_count")
    if "erro" in r: print("TOKEN/API COM PROBLEMA:", r["erro"]); sys.exit(1)
    print("Token ok:", r)

def ler_fila():
    """Itens de agenda/fila.json (formato antigo) e de agenda/fila/<id>.json (um arquivo por item)."""
    itens = list(carregar("fila.json", {"itens": []})["itens"])
    for f in sorted(glob.glob(os.path.join(AQUI, "fila", "*.json"))):
        try:
            it = json.load(open(f)); it["id"] = os.path.basename(f)[:-5]; validar(it); itens.append(it)
        except Exception as ex: print("ITEM INVÁLIDO, ignorado:", os.path.basename(f), "|", repr(ex))
    return sorted(itens, key=lambda i: i["quando"])

def validar(it):
    if t(it["expira"]) <= t(it["quando"]): raise ValueError("expira precisa ser depois de quando")
    if not re.fullmatch(r"[0-9a-f]{40}", it["sha"]): raise ValueError("sha precisa ter 40 caracteres")
    tipo = it.get("tipo", "reel")
    if tipo == "reel": it["pasta"], it["video"], it["capa"]
    elif tipo in ("feed", "story"):
        n = len(it["imagens"]); it["pasta"]
        if not 1 <= n <= (10 if tipo == "feed" else 1): raise ValueError("quantidade de imagens")
    else: raise ValueError("tipo desconhecido")
    if tipo != "story" and not legenda(it): raise ValueError("legenda vazia")

def impressao(it):
    """Impressão digital do que vai ao ar. Trocou vídeo, capa, imagem, legenda ou enquete, a aprovação antiga deixa de valer."""
    d = [it.get("tipo", "reel"), it["sha"], it["pasta"], it.get("video"), it.get("capa"), it.get("imagens"), legenda(it), it.get("enquete")]
    return hashlib.sha256(json.dumps(d, ensure_ascii=False).encode()).hexdigest()

def sem_aprovacao(it):
    """Motivo para não publicar, ou None. A trava liga com "exigir": true em agenda/aprovacao.json."""
    with open(os.path.join(AQUI, "aprovacao.json")) as f: a = json.load(f)   # arquivo ausente ou quebrado para tudo, de propósito
    if not a["exigir"]: return None
    reg = a["aprovados"].get(it["id"])
    if not reg: return "sem aprovação do revisor"
    return None if reg["impressao"] == impressao(it) else "mudou depois da aprovação"

def legenda(it):
    if "texto" in it: return it["texto"].strip()
    if "legenda" in it: return open(os.path.join(AQUI, it["legenda"])).read().strip()
    return ""

def criar_conteiner(it, leg):
    url = lambda arq: RAW.format(sha=it["sha"], pasta=it["pasta"], arq=arq)
    tipo = it.get("tipo", "reel")
    if tipo == "reel":
        d = {"media_type": "REELS", "video_url": url(it["video"]), "cover_url": url(it["capa"]), "caption": leg,
             "share_to_feed": "false" if it.get("grade") is False else "true"}   # na grade do perfil desde 23/12/2026 (decisão do Gabriel)
        if it.get("enquete"): d["poll_attachment"] = json.dumps({f"option_{k}": o[:25] for k, o in zip("abcd", it["enquete"])}, ensure_ascii=False)
        return call(f"{IG}/media", d)
    if tipo == "story": return call(f"{IG}/media", {"media_type": "STORIES", "image_url": url(it["imagens"][0])})
    if len(it["imagens"]) == 1: return call(f"{IG}/media", {"image_url": url(it["imagens"][0]), "caption": leg})
    filhos = []
    for arq in it["imagens"]:
        r = call(f"{IG}/media", {"image_url": url(arq), "is_carousel_item": "true"})
        if "erro" in r: return r
        if not aguardar(r["id"]): return {"erro": f"imagem do carrossel não processou: {arq}"}
        filhos.append(r["id"])
    return call(f"{IG}/media", {"media_type": "CAROUSEL", "children": ",".join(filhos), "caption": leg})

def aguardar(cid):
    """True quando o contêiner está pronto. Consulta a cada 15 s para não gastar o limite de chamadas."""
    for _ in range(40):
        s = call(f"{cid}?fields=status_code,status")
        if s.get("status_code") == "FINISHED": return True
        if s.get("status_code") in ("ERROR", "EXPIRED") or "erro" in s: print("contêiner não ficou pronto:", s); return False
        time.sleep(15)
    return False

def publicar(it, estado):
    e = estado.setdefault(it["id"], {})
    leg = legenda(it)
    # trava 1: a mesma legenda já está entre os últimos 30 posts do perfil (inclui publicação feita por outra rotina)
    recentes = call(f"{IG}/media?fields=caption,permalink,timestamp&limit=30")
    if "erro" in recentes: print("não consegui listar o perfil, não publico por segurança:", recentes["erro"]); return
    for p in recentes.get("data", []):
        if leg and norm(p.get("caption")) == norm(leg):
            e.update({"status": "ja_no_perfil", "permalink": p.get("permalink"), "timestamp": p.get("timestamp")})
            print("JÁ ESTÁ NO PERFIL, não publico:", it["id"], p.get("permalink")); return
    if e.get("tentativas", 0) >= 12: e["status"] = "desistiu"; print("muitas tentativas, desisto:", it["id"]); return
    def falhou(oque, erro):
        e["ultimo_erro"] = str(erro)[:400]
        if passageiro(erro): print(oque, "| erro passageiro, tento de novo em 5 min:", erro); return
        e["tentativas"] = e.get("tentativas", 0) + 1; print(oque, "|", erro)
    if not e.get("container"):
        r = criar_conteiner(it, leg)
        if "erro" in r: falhou("erro ao criar contêiner", r["erro"]); return
        e["container"] = r["id"]; salvar("estado.json", estado); print("contêiner", r["id"], flush=True)
    if not aguardar(e["container"]):
        s = call(f"{e['container']}?fields=status_code")
        if s.get("status_code") in ("ERROR", "EXPIRED"): e.pop("container", None)
        falhou("contêiner não ficou pronto", s.get("erro") or s); return
    r = call(f"{IG}/media_publish", {"creation_id": e["container"]})
    if "erro" in r: falhou("erro ao publicar (o mesmo contêiner será reaproveitado)", r["erro"]); return
    info = call(f"{r['id']}?fields=permalink,timestamp")
    e.update({"status": "publicado", "media": r["id"], "permalink": info.get("permalink"), "timestamp": info.get("timestamp")})
    print("PUBLICADO", it["id"], info.get("permalink"))

def responder_oab(it, estado):
    """Quem comenta OAB recebe os links oficiais (resposta no comentário; DM segue bloqueada)."""
    e = estado.get(it["id"], {})
    if e.get("status") not in ("publicado", "ja_no_perfil"): return
    if not e.get("media"):
        for p in call(f"{IG}/media?fields=caption,id&limit=30").get("data", []):
            if norm(p.get("caption")) == norm(legenda(it)): e["media"] = p["id"]
        if not e.get("media"): return
    ini = t(e["timestamp"].replace("+0000", "Z").replace("T", "T")[:19] + "Z") if e.get("timestamp") else agora()
    if agora() - ini > dt.timedelta(days=4): return
    reg = carregar("oab_enviados.json", {}); q = it["oab_questao"]
    prova, gab = BASE_OAB + "prova-caderno-tipo-1.pdf", BASE_OAB + "gabarito-definitivo.pdf"
    r = call(f"{e['media']}/comments?fields=id,text,username&limit=100")
    n = 0
    for c in r.get("data", []):
        if c.get("username") == "jus.gest" or c["id"] in reg or not re.search(r"\boab\b", c.get("text", ""), re.I): continue
        if n >= 8: break
        rr = call(f"{c['id']}/replies", {"message": f"@{c['username']} Prova e gabarito oficiais do 47º Exame (OAB/FGV), questão {q} do caderno tipo 1. Prova: {prova} Gabarito: {gab}"})
        if "erro" in rr: print("resposta OAB falhou:", rr["erro"][:150]); break
        reg[c["id"]] = {"modo": "resposta", "media": e["media"], "quando": agora().strftime("%Y-%m-%dT%H:%M:%SZ")}
        salvar("oab_enviados.json", reg); n += 1; time.sleep(20)
    if n: print("OAB: respondidos", n, "em", it["id"])

def rodada(ultimo):
    """Publica o que venceu. Devolve a hora da última publicação (para manter 20 min entre posts)."""
    seco = "--seco" in sys.argv; estado = carregar("estado.json", {}); n = agora()
    for it in ler_fila():
        st = estado.get(it["id"], {}).get("status")
        if st in FINAIS:
            if it.get("oab_questao") and not seco: responder_oab(it, estado)
            continue
        if seco: print(it["quando"], it["id"], it.get("tipo", "reel"), "SEGURADO" if it.get("segurar") else "", sem_aprovacao(it) or ""); continue
        if n < t(it["quando"]): continue
        if n > t(it["expira"]): estado.setdefault(it["id"], {})["status"] = "expirado"; print("EXPIRADO, não publico:", it["id"]); continue
        if it.get("segurar"): print("SEGURADO, não publico:", it["id"], "|", it["segurar"]); continue
        falta = sem_aprovacao(it)
        if falta: print("NÃO APROVADO, não publico:", it["id"], "|", falta); continue
        story = it.get("tipo") == "story"
        if not story and ultimo and time.time() - ultimo < 1200: print("espera 20 min entre posts:", it["id"]); continue
        print("vencido:", it["id"], flush=True); publicar(it, estado); salvar("estado.json", estado)
        if not story and estado[it["id"]].get("status") == "publicado": ultimo = time.time()
    if not seco: salvar("estado.json", estado)
    return ultimo

def proximo():
    """Horário do próximo item ainda não resolvido, ou None."""
    estado = carregar("estado.json", {})
    qs = [t(i["quando"]) for i in ler_fila() if not i.get("segurar") and estado.get(i["id"], {}).get("status") not in FINAIS and t(i["expira"]) > agora()]
    return min(qs, default=None)

def git(*a): return subprocess.run(["git", *a], cwd=os.path.dirname(AQUI), capture_output=True, text=True)
def sincronizar():
    """Grava o estado na main e traz a fila atual (alguém pode ter segurado ou incluído um item)."""
    git("add", "agenda/estado.json", "agenda/oab_enviados.json")
    if git("diff", "--cached", "--quiet").returncode: git("commit", "-m", "estado da fila")
    for _ in range(3):
        p = git("pull", "--rebase", "-q", "origin", "main")
        if p.returncode: git("rebase", "--abort"); print("pull falhou:", p.stderr[:200]); time.sleep(5); continue
        if git("push", "-q", "origin", "HEAD:main").returncode == 0: return
        time.sleep(5)
    print("AVISO: não consegui sincronizar com a main; sigo com a cópia local")

def vigiar():
    fim = time.time() + DURACAO_S; ultimo = None
    while True:
        sincronizar(); ultimo = rodada(ultimo); sincronizar()
        p = proximo(); falta = (p - agora()).total_seconds() if p else None
        if falta is None or falta > JANELA_H * 3600: print("nada para as próximas", JANELA_H, "h"); return
        # item vencido que ainda não saiu (erro ou espera de 20 min): tenta de novo em 5 min
        dorme = min(max(falta, 0) or 300, 1200)
        if time.time() + dorme > fim:
            print("tempo do job acabando; passo para uma nova execução")
            if os.environ.get("GITHUB_OUTPUT"): open(os.environ["GITHUB_OUTPUT"], "a").write("continuar=sim\n")
            return
        print(f"{agora():%H:%M}Z próximo às {p:%d/%m %H:%M}Z; durmo {int(dorme)} s", flush=True); time.sleep(dorme + 1)

if __name__ == "__main__":
    if "--verificar" in sys.argv: verificar()
    elif "--vigiar" in sys.argv: vigiar()
    else: rodada(None)
