import json, os
D = '/tmp/claude-0/dq/'
F = 'file://' + D
CSS = '''<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;font-family:'IBM Plex Sans',sans-serif;background:#000D27;color:#F2EEE6;position:relative}
.top{position:absolute;top:150px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:16px;font-weight:600;font-size:34px}.brand img{width:58px}.brand i{font-style:normal;color:#D4AB67}
.num{font-family:'IBM Plex Mono';font-size:26px;color:#9AA6B4;letter-spacing:.08em}
.wrap{position:absolute;left:80px;right:80px}
.mid{top:290px;bottom:290px;display:flex;flex-direction:column;justify-content:center}
.list .row{display:flex;align-items:baseline}.list .row .n{flex:0 0 78px}
.wa{background:#EFEAE2;border-radius:28px;padding:30px;box-shadow:0 30px 80px rgba(0,0,0,.45);color:#0C1628}
.wa .hd{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:28px;padding:0 6px 22px}
.wa .hd span{font-family:'IBM Plex Mono';font-weight:500;font-size:20px;letter-spacing:.14em;color:#4F5869}
.wa .dot{display:inline-block;width:14px;height:14px;border-radius:50%;background:#3C9A63;margin-right:12px}
.bub{background:#FDFCF9;border-radius:20px;margin-top:18px;overflow:hidden}
.bub p{font-size:31px;line-height:1.38;padding:24px 26px 6px}
.bub .t{font-family:'IBM Plex Mono';font-size:20px;color:#6B7280;text-align:right;padding:0 22px 14px}
.bub .bt{display:flex;border-top:2px solid #E6E1D8}.bub .bt div{flex:1;text-align:center;padding:18px 0;font-weight:600;font-size:28px;color:#2A4A7A}.bub .bt div+div{border-left:2px solid #E6E1D8}
.rule{height:8px;background:#D4AB67;width:120px;margin-bottom:30px}
.cat{font-family:'IBM Plex Mono';font-weight:500;font-size:28px;letter-spacing:.18em;text-transform:uppercase;color:#D4AB67}
h1{font-family:'Fraunces',serif;font-weight:500;font-size:86px;line-height:1.06;letter-spacing:-.01em;margin-top:26px}
h1 em{color:#D4AB67}
h2{font-weight:700;font-size:64px;line-height:1.1;letter-spacing:-.015em;margin-top:24px}
h2 b{color:#D4AB67}
.sub{font-size:38px;line-height:1.4;color:#C9CFD8;margin-top:30px}
.sub b{color:#F2EEE6;font-weight:600}
.list>div{border-top:2px solid rgba(242,238,230,.14);padding:28px 0;font-size:40px;line-height:1.3;color:#C9CFD8}
.list>div:last-child{border-bottom:2px solid rgba(242,238,230,.14)}
.list b{color:#F2EEE6;font-weight:600}
.list .n{font-family:'IBM Plex Mono';color:#D4AB67;font-size:30px;display:inline-block;width:78px}
.note{font-family:'IBM Plex Mono';font-size:24px;color:#9AA6B4;letter-spacing:.02em}
.foot{position:absolute;left:80px;right:80px;bottom:150px;display:flex;justify-content:space-between;font-family:'IBM Plex Mono';font-size:26px;color:#9AA6B4}
.foot .go{color:#D4AB67}
.shot{border-radius:28px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.shot img{display:block;width:100%}
.price{display:flex;gap:28px;margin-top:44px}
.price>div{flex:1;border:2px solid rgba(212,171,103,.55);border-radius:22px;padding:34px 34px 30px}
.price .q{font-size:32px;font-weight:600}
.price .v{font-family:'Fraunces',serif;font-size:104px;font-weight:500;color:#D4AB67;line-height:1.1;margin-top:8px}
.price .p{font-size:28px;color:#9AA6B4}
.cta{margin-top:54px;background:#D4AB67;color:#000D27;border-radius:18px;padding:34px 40px;font-size:40px;font-weight:700;line-height:1.25}
.cta span{display:block;font-weight:500;font-size:30px;margin-top:8px}
</style>'''
N = 7
def top(i): return f'<div class="top"><div class="brand"><img src="{F}simbolo-branco.png"><span>Jus<i>Gest</i></span></div><span class="num">{i:02d}/{N:02d}</span></div>'
def foot(l, r='Toque para continuar →'): return f'<div class="foot"><span>{l}</span><span class="go">{r}</span></div>'
def pg(body): return '<!doctype html><html><head><meta charset="utf-8">' + CSS + '</head><body>' + body + '</body></html>'

S = {}
S['1-o-que-e'] = pg(f'''{top(1)}
<div class="wrap" style="top:430px">
<img src="{F}simbolo-ouro.png" style="width:230px;margin-bottom:70px">
<div class="rule"></div><div class="cat">O que é o JusGest</div>
<h1>Nenhum prazo passa sem que alguém do escritório <em>veja</em>.</h1>
<p class="sub" style="margin-top:44px">O JusGest lê os tribunais por você, várias vezes ao dia, organiza os prazos num painel só e <b>avisa a equipe no WhatsApp</b>.</p>
<p class="sub" style="margin-top:30px">Em 7 telas, você entende como.</p>
</div>{foot('jusgest.com.br')}''')

S['2-tribunais'] = pg(f'''{top(2)}
<div class="wrap mid">
<div class="rule"></div><div class="cat">O que ele lê hoje</div>
<h2>Os sistemas que o escritório abre todo dia, <b>num lugar só</b>.</h2>
<div class="list" style="margin-top:50px">
<div><b>DJEN</b>, todo o Brasil, pela OAB do advogado. Sem senha de tribunal.</div>
<div><b>Eproc TJTO</b>, 1º e 2º grau</div>
<div><b>SEEU</b>, execução penal</div>
<div><b>PJe</b> do TRF1 e do TRT10</div>
<div><b>STJ</b>, Central do Processo Eletrônico</div>
</div>
<p class="sub" style="font-size:32px;margin-top:34px">Leitura várias vezes ao dia, em dias úteis.<br><span style="color:#D4AB67">Em breve:</span> PJe e Eproc de outros tribunais.</p>
</div>{foot('Fonte: jusgest.com.br')}''')

S['3-painel'] = pg(f'''{top(3)}
<div class="wrap" style="top:330px">
<div class="rule"></div><div class="cat">Lê, organiza e avisa</div>
<h2>Cada intimação vira uma linha: <b>vence hoje, amanhã, atrasado</b> ou triagem.</h2>
</div>
<div style="position:absolute;top:800px;left:230px;width:620px;height:900px;border-radius:40px;overflow:hidden;border:10px solid #1B2740;box-shadow:0 30px 90px rgba(0,0,0,.5)">
<img src="{F}painel-celular-demonstracao.png" style="width:100%;display:block"></div>
<div class="note" style="position:absolute;top:1712px;left:0;right:0;text-align:center">Tela real · conta de demonstração · dados fictícios</div>
''')

S['4-whatsapp'] = pg(f'''{top(4)}
<div class="wrap mid">
<div class="rule"></div><div class="cat">Avisos no WhatsApp</div>
<h2>Às 8h, o resumo do dia chega <b>no WhatsApp</b> de cada pessoa.</h2>
<p class="sub">E o lembrete de cada prazo <b>7, 3 e 1 dia antes</b> e no dia, para quem está com ele.</p>
<div class="wa" style="margin-top:46px"><div class="hd"><div><i class="dot"></i>JusGest no WhatsApp</div><span>AVISOS DE PRAZO</span></div>
<div class="bub"><p>Bom dia, Ana. Seus prazos no JusGest em 20/11: 2 vencem hoje, 5 vencem nos próximos 7 dias e 1 está atrasado.</p><div class="t">08:00</div><div class="bt"><div>Ver prazos</div></div></div>
<div class="bub"><p>Lembrete do seu prazo cadastrado no JusGest: Réplica, vencimento em 27/11 (data do tribunal), daqui a 7 dias.</p><div class="t">08:01</div><div class="bt"><div>Vou fazer</div><div>Delegar</div><div>Cumprido</div></div></div></div>
<div class="note" style="margin-top:18px">Exemplo ilustrativo · nome e datas fictícios</div>
<p class="sub" style="font-size:32px;margin-top:40px">Vou fazer, Delegar ou Cumprido: a resposta fica no histórico do prazo.</p>
</div>''')

S['5-escritorio'] = pg(f'''{top(5)}
<div class="wrap mid">
<div class="rule"></div><div class="cat">Além dos prazos</div>
<h2>O escritório inteiro <b>no mesmo lugar</b>.</h2>
<div class="list" style="margin-top:46px">
<div class="row"><span class="n">01</span><span><b>Agenda e audiências</b>, com as do Eproc</span></div>
<div class="row"><span class="n">02</span><span><b>Equipe e delegação</b>, com histórico</span></div>
<div class="row"><span class="n">03</span><span><b>Demandas</b>, do contrato ao protocolo</span></div>
<div class="row"><span class="n">04</span><span><b>Financeiro</b>: honorários, cobranças e comissões</span></div>
<div class="row"><span class="n">05</span><span><b>Contrato e procuração</b> prontos em Word e PDF</span></div>
<div class="row"><span class="n">06</span><span><b>Extensão do Chrome</b> para o Eproc</span></div>
<div class="row"><span class="n">07</span><span><b>No computador e no celular</b>, sem instalar nada</span></div>
</div></div>''')

S['6-regras'] = pg(f'''{top(6)}
<div class="wrap mid">
<div class="rule"></div><div class="cat">Regras que não mudam</div>
<h1 style="font-size:80px">Feito para quem não pode errar <em>um prazo</em>.</h1>
<div class="list" style="margin-top:50px">
<div><b>Só leitura.</b> Não toma ciência, não abre prazo, não protocola.</div>
<div><b>A data do tribunal vale.</b> Cálculo próprio aparece só como apoio.</div>
<div><b>Nada inventado.</b> Na dúvida, a intimação vai para a triagem.</div>
<div><b>Senhas protegidas</b> no cofre cifrado do escritório.</div>
</div>
<p class="sub" style="font-size:32px;margin-top:36px">A decisão e a conferência final continuam com o advogado.</p>
</div>''')

S['7-teste'] = pg(f'''{top(7)}
<div class="wrap mid">
<div class="rule"></div><div class="cat">Teste grátis</div>
<h1 style="font-size:80px">30 dias para ver o painel com <em>os seus processos</em>.</h1>
<div class="price">
<div><div class="q">Até 3 advogados</div><div class="v">R$ 65</div><div class="p">por mês, por escritório</div></div>
<div><div class="q">Até 10 advogados</div><div class="v">R$ 95</div><div class="p">por mês, por escritório</div></div>
</div>
<p class="sub" style="font-size:30px;margin-top:26px">Estagiários e equipe administrativa não contam como advogado. Sem cartão de crédito no teste.</p>
<div class="cta">Peça o teste pelo link na bio<span>ou escreva para contato@jusgest.com.br</span></div>
</div>{foot('jusgest.com.br', '@jus.gest')}''')

CAPA = pg(f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
<img src="{F}simbolo-ouro.png" style="width:230px;margin-top:20px">
<div style="font-size:64px;margin-top:44px;letter-spacing:.01em">o que é</div></div>''')

jobs = []
for k, h in S.items():
    p = D + 'html/' + k + '.html'; os.makedirs(D + 'html', exist_ok=True); open(p, 'w').write(h)
    jobs.append({'html': p, 'png': D + 'out/' + k + '.png', 'h': 1920})
p = D + 'html/capa.html'; open(p, 'w').write(CAPA); jobs.append({'html': p, 'png': D + 'out/capa-o-que-e.png', 'h': 1920})
json.dump(jobs, open(D + 'jobs.json', 'w'))
