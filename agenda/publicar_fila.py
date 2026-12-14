#!/usr/bin/env python3
"""Publica os Reels da fila (agenda/fila.json) no @jus.gest pela Graph API, sem sessão do Claude.
Roda pelo GitHub Actions a cada 5 min. Token: segredo IG_TOKEN (nunca em arquivo). Local: sem IG_TOKEN usa o proxy.
Uso: publicar_fila.py [--verificar] [--seco]   (--verificar só checa o token; --seco só lista o que venceu)"""
import json, os, re, sys, time, datetime as dt, urllib.request, urllib.parse, urllib.error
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
def carregar(nome, padrao):
    try: return json.load(open(os.path.join(AQUI, nome)))
    except Exception: return padrao
def salvar(nome, d): json.dump(d, open(os.path.join(AQUI, nome), "w"), ensure_ascii=False, indent=1)
def agora(): return dt.datetime.now(dt.timezone.utc)
def t(s): return dt.datetime.strptime(s, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=dt.timezone.utc)
def norm(s): return " ".join((s or "").split())[:120]

def verificar():
    r = call(f"{IG}?fields=username,followers_count")
    if "erro" in r: print("TOKEN/API COM PROBLEMA:", r["erro"]); sys.exit(1)
    print("Token ok:", r)

def aguardar(cid):
    for _ in range(120):
        s = call(f"{cid}?fields=status_code,status")
        if s.get("status_code") == "FINISHED": return True
        if s.get("status_code") in ("ERROR", "EXPIRED") or "erro" in s: print("contêiner com erro:", s); return False
        time.sleep(5)
    return False

def publicar(it, estado):
    e = estado.setdefault(it["id"], {})
    leg = open(os.path.join(AQUI, it["legenda"])).read().strip()
    # trava 1: a mesma legenda já está entre os últimos 30 posts do perfil (inclui publicação feita por outra rotina)
    recentes = call(f"{IG}/media?fields=caption,permalink,timestamp&limit=30")
    if "erro" in recentes: print("não consegui listar o perfil, não publico por segurança:", recentes["erro"]); return
    for p in recentes.get("data", []):
        if norm(p.get("caption")) == norm(leg):
            e.update({"status": "ja_no_perfil", "permalink": p.get("permalink"), "timestamp": p.get("timestamp")})
            print("JÁ ESTÁ NO PERFIL, não publico:", it["id"], p.get("permalink")); return
    e["tentativas"] = e.get("tentativas", 0) + 1
    if e["tentativas"] > 12: e["status"] = "desistiu"; print("muitas tentativas, desisto:", it["id"]); return
    if not e.get("container"):
        v = RAW.format(sha=it["sha"], pasta=it["pasta"], arq=it["video"]); c = RAW.format(sha=it["sha"], pasta=it["pasta"], arq=it["capa"])
        r = call(f"{IG}/media", {"media_type": "REELS", "video_url": v, "cover_url": c, "caption": leg, "share_to_feed": "false"})
        if "erro" in r: print("erro ao criar contêiner:", r["erro"]); e["ultimo_erro"] = r["erro"]; return
        e["container"] = r["id"]; salvar("estado.json", estado); print("contêiner", r["id"], flush=True)
    if not aguardar(e["container"]):
        if "ERROR" in json.dumps(call(f"{e['container']}?fields=status_code")): e.pop("container", None)
        return
    r = call(f"{IG}/media_publish", {"creation_id": e["container"]})
    if "erro" in r: print("erro ao publicar (o mesmo contêiner será reaproveitado):", r["erro"]); e["ultimo_erro"] = r["erro"]; return
    info = call(f"{r['id']}?fields=permalink,timestamp")
    e.update({"status": "publicado", "media": r["id"], "permalink": info.get("permalink"), "timestamp": info.get("timestamp")})
    print("PUBLICADO", it["id"], info.get("permalink"))

def responder_oab(it, estado):
    """Quem comenta OAB recebe os links oficiais (resposta no comentário; DM segue bloqueada)."""
    e = estado.get(it["id"], {})
    if e.get("status") not in ("publicado", "ja_no_perfil"): return
    if not e.get("media"):
        for p in call(f"{IG}/media?fields=caption,id&limit=30").get("data", []):
            if norm(p.get("caption")) == norm(open(os.path.join(AQUI, it["legenda"])).read().strip()): e["media"] = p["id"]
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

def main():
    if "--verificar" in sys.argv: verificar(); return
    fila = carregar("fila.json", {"itens": []})["itens"]; estado = carregar("estado.json", {}); n = agora()
    ultimo = None
    for it in sorted(fila, key=lambda i: i["quando"]):
        st = estado.get(it["id"], {}).get("status")
        if st in ("publicado", "ja_no_perfil", "desistiu", "expirado"): 
            if it.get("oab_questao") and "--seco" not in sys.argv: responder_oab(it, estado)
            continue
        if n < t(it["quando"]): continue
        if n > t(it["expira"]): estado.setdefault(it["id"], {})["status"] = "expirado"; print("EXPIRADO, não publico:", it["id"]); continue
        print("vencido:", it["id"])
        if "--seco" in sys.argv: continue
        if ultimo and time.time() - ultimo < 1200: print("espera 20 min entre posts; fica para a próxima rodada"); break
        publicar(it, estado); ultimo = time.time(); salvar("estado.json", estado)
    salvar("estado.json", estado)
main()
