# Fila de publicação do @jus.gest (GitHub Actions)

Um arquivo por publicação em `agenda/fila/<id>.json`, na `main`. O nome do arquivo é o id (ex.: `oab-08.json`).

```json
{"tipo": "reel", "quando": "2026-12-25T21:30:00Z", "expira": "2026-12-26T01:00:00Z",
 "sha": "<commit com 40 caracteres>", "pasta": "2026-12-25/reels",
 "video": "reel-oab-08.mp4", "capa": "reel-oab-08-capa.jpg",
 "texto": "legenda completa", "oab_questao": "61"}
```

- Horários em UTC (Araguaína + 3 h). Depois de `expira` o item não sai mais.
- `tipo`: `reel` (padrão), `feed` ou `story`. Em `feed` e `story`, no lugar de `video` e `capa`, use `"imagens": ["a.jpg"]` (feed aceita até 10, vira carrossel). Story não tem `texto`.
- Opcionais: `"enquete": ["Sim", "Não"]` (reel, 2 a 4 opções); `"oab_questao"` (responde quem comenta OAB, por 4 dias); `"segurar": "motivo"` (não publica até a linha sair).
- Reel aparece também na grade do perfil (decisão do Gabriel, 23/12/2026: só os novos, com capa da identidade "Grifo nosso"). Para deixar um só na aba Reels: `"grade": false`.
- Para tirar algo da fila, inclua `segurar` ou apague o arquivo antes do horário.
- `estado.json` é escrito pela própria fila: `publicado`, `ja_no_perfil`, `expirado`, `desistiu`. Não editar.
- Antes de cada publicação a fila compara a legenda com os 30 últimos posts do perfil, para nunca sair em dobro. Story não tem essa trava.
- Conferir a fila sem publicar: `python3 agenda/publicar_fila.py --seco`.

## Aprovação do revisor

`aprovacao.json` guarda quem aprovou cada item e a impressão digital do que foi aprovado (sha, vídeo, capa, imagens, legenda e enquete). Com `"exigir": true`, a fila só publica item aprovado e idêntico ao aprovado: qualquer troca pede nova revisão. Item sem aprovação espera até `expira`; se a aprovação chegar antes, ele sai em até 5 minutos.
