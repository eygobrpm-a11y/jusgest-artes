# Reels animados 3D (grátis)

Exemplo: "O que foi a Lava Jato" (fonte: MPF, mpf.mp.br, página da Operação Lava Jato).

1. Voz: Kokoro (github.com/thewh1teagle/kokoro-onnx), voz `pm_alex` ou `pf_dora`, `lang="pt-br"`.
   `pip install kokoro-onnx soundfile` e baixe `kokoro-v1.0.int8.onnx` e `voices-v1.0.bin` de
   https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 para `models/`.
   Uma frase por cena em `lines.json`; o script do LEIAME gera `voz.wav` e `dur.json` (duração de cada cena).
2. Cenas: `scene.html` (Three.js 0.170, `npm i three@0.170.0`). Cada cena fica numa "zona" do mapa 3D;
   a câmera viaja entre elas no tempo de cada frase. Textos em HTML por cima (ids c0..cN).
3. Quadros: `python3 -m http.server 8765` nesta pasta e `node rec.js video 30` (ou `stills 1,5,12` para conferir).
4. Vídeo: `ffmpeg -framerate 30 -i frames/f%05d.jpg -i voz.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -af loudnorm=I=-14:TP=-1.5 -shortest saida.mp4`

Regras: todo fato do roteiro com fonte oficial conferida; IA só em cena explicativa, nunca simulando fato real.
