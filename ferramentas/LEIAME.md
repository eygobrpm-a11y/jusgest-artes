# Ferramentas das artes

- `lib3.py`: CSS e blocos da identidade (azul #000D27, dourado #D4AB67, IBM Plex).
- `build5.py`: exemplo da pauta de 03/12. `Rp(...)` = foto real inteira em cima (sem corte, sem texto por cima), faixa de crédito e manchete embaixo. `C(...)` = slide tipográfico.
- `render.js`: `node render.js jobs.json` (lista de {html, png, h}) gera os PNG 1080 px com o Playwright.
- `stitch.py`: junta recortes de imagem capturados em partes.
- `real/`: fotos reais já usadas, com licença conferida (STJ Flickr CC BY-ND: crédito Max Rocha/STJ; Wikimedia CC BY-SA; TJTO: "Foto: TJTO").

## Radar de notícias urgentes (`radar/`)
- `coletar.py`: lê STF, CNJ, TJTO, OAB, Senado, Câmara, Agência Brasil, G1 e Folha; pontua e lista só o que é novo (estado em /mnt/project-files/jusgest/radar/vistos.json). STJ, TST e TRF1 bloqueiam robô: conferir pela busca na web.
- `arte.py spec.json saida/`: gera feed (1350) e story (1920) no padrão Rp, ou tipográfico sem foto.
- `publicar.py feed|story AAAA-MM-DD arquivo.jpg [legenda.txt] --branch X`: publica a partir de radar/AAAA-MM-DD/ no repo.
