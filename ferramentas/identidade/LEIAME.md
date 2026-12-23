# Identidade "Grifo nosso" (@jus.gest, desde 23/12/2026)

Todo advogado grifa o que importa e escreve "grifo nosso". É isso que o JusGest faz com a notícia, com a lei e com a intimação. Toda peça tem **um** trecho grifado.

## As cinco peças
1. **Grifo**: marca-texto amarelo #FFDD33, um trecho só, o que muda a vida de quem lê. As pontas têm a inclinação do símbolo.
2. **Folha**: papel #F9F6F0, letra Fraunces encorpada, cor #0C1628. Sem itálico, sem subtítulo.
3. **Aba**: símbolo + nome da série. A cor diz o assunto (tabela abaixo).
4. **fls.**: número do post, como nos autos. `fls: "auto"` lê o perfil e põe o próximo.
5. **Foto ou cena** ocupando a tela. Notícia: sempre foto real com crédito. Capa de Reel: cena do próprio vídeo, sem título nem legenda aparecendo.

| `cor` | aba | uso |
|---|---|---|
| noticia | azul #000D27 | notícia nacional e advocacia (`aba` vazia ou "Advocacia") |
| tocantins | dourado #D4AB67 | tudo do Tocantins |
| oab | vermelho #B5301C | Caiu na OAB |
| penal | vinho #5A1F33 | prisão, júri, crime |
| vida | verde #1F6A50 | Dia a dia: consumidor, família, vizinho, trânsito |
| jusgest | folha azul-marinho | só post do produto |

## Regras de texto na arte
- Manchete de até 9 palavras. O grifo tem de 1 a 5 palavras e, lido sozinho, já dá vontade de saber o resto.
- Fora da arte: subtítulo, rodapé, data, "fonte na legenda", palavra em caixa alta, segundo destaque. Isso vai na legenda.
- Nada inventado: a manchete só diz o que a fonte diz.
- Não repetir foto que já saiu nos últimos 30 posts.

## Como gerar (menos de 2 s por peça; precisa só de node com playwright)
```bash
I=/mnt/project-files/jusgest/identidade
node $I/jg.js post  --foto f.jpg --manchete "Texto [trecho grifado]" --aba Tocantins --cor tocantins --credito "Foto: TJTO" --fls auto --out feed.jpg      # 1080x1440
node $I/jg.js story --foto f.jpg --manchete "..." --aba "" --cor noticia --credito "Foto: ..." --out story.jpg                                           # 1080x1920
node $I/jg.js capa  --foto quadro.jpg --manchete "..." --aba Penal --cor penal --fx .5 --fy .42 --zoom 1.3 --out capa.jpg                              # capa de Reel
node $I/jg.js folha --manchete "Na [delegacia]" --itens "Título -- texto|Título -- texto" --lei "Art. 306. ... [imediatamente] ..." --credito "CPP, art. 306" --aba Penal --cor penal --fls "fls. 2" --out p2.jpg   # página de carrossel
node $I/jg.js lote pedidos.json    # lista de pedidos com os mesmos campos + "tipo"
```
- `fx`, `fy` (0 a 1) = ponto da foto que fica no centro da área livre; `zoom` aproxima. Foto pequena vira "meia" sozinha; `--modo inteira` mostra a foto sem corte e sem nada por cima (usar em foto com licença que não deixa alterar, como as do STJ no Flickr).
- Carrossel: capa = `post`; páginas = `folha`, numeradas fls. 2, fls. 3...; última com `ultima: true`. Todas em 1080x1440. O texto de lei entra em `lei`, com o trecho entre colchetes, e a página escreve "(grifo nosso)" sozinha: copiar da fonte oficial, sem mudar uma vírgula.
- Capa de Reel: o perfil corta em 3:4 (y 240 a 1680). A legenda queimada do vídeo deve ficar escondida atrás da folha: escolher `fy` e `zoom` para isso.
- Quem usava `feed.py`, `slide_interno.py` ou `radar/arte.py`: mesmos comandos, agora nesta pasta.

## Vídeo
- Abertura: `node $I/jg.js animado --manchete "A ponte caiu. [Quem paga?]" --aba Tocantins --cor tocantins --dur 4 --out pasta/` gera a folha entrando, o grifo riscando e a saída (PNGs com transparência). Nos recortes, a pasta vai em `overlay` da spec.
- Símbolo durante o vídeo: `node $I/jg.js selo --cor tocantins --aba "" --out selo.png` (vai em `overlay2`).
- Vídeo já pronto: `python3 $I/vestir.py entrada.mp4 saida.mp4 --manchete "..." --aba Penal --cor penal --fecho "Regra: ... [trecho]" --selo` (uns 30 s de processamento para 28 s de vídeo).
- Som da marca: `som-grifo.wav`, o risco do marca-texto. Entra junto com o grifo.
- Legenda dos recortes: branca, e a palavra-chave ganha o grifo quando é falada (`legendas.py`).

## Voltar ao modelo antigo
Nada foi apagado. No repositório: `ferramentas/modelos-feed/`, `ferramentas/slide_interno.py`, `ferramentas/radar/arte.py`. Nos recortes: `reels/recorte-diario/ferramenta/v2-antes-do-grifo/`. As capas antigas continuam ao lado das novas (as novas terminam em `-capa-jg.jpg`).
