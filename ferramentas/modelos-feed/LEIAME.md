# Modelos de post de notícia (feed)

Aprovados pelo Gabriel em 03/12/2026: usar **A e B revezados** (post a post, para a grade alternar azul e papel).

    python3 feed.py A foto.jpg "Foto: Nome/Órgão" "STF · 3/12/2026" "Manchete com *uma palavra* em itálico" saida.jpg

- A: foto em cima + faixa azul-marinho. B: papel editorial (manchete em cima, foto embaixo).
- Fontes do pacote oficial da marca (OFL) em `fontes/`: Fraunces (títulos), IBM Plex Sans, IBM Plex Mono (rótulo e crédito).
- Uma só palavra em itálico dourado. Sem gradiente, sem caixa alta, sem texto além de rótulo, manchete e crédito. O contexto vai na legenda.
- Foto real do fato, com crédito; licença conferida (ver ../real/).
