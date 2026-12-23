// "A manga do vizinho caiu no seu quintal" (03/01/2027) — dois quintais, um muro e uma mangueira. Dona Cida e Seu Osmar são personagens fictícios.
// Bases: Código Civil, arts. 1.283 (galho: cortar até o plano vertical divisório), 1.284 (fruto caído em terreno particular) e 1.232 (frutos são do dono da coisa).
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'De quem é a manga?');
const { ev, T, O, P, M, trav, etq } = B;
const OURO = '#D4AB67', VERM = '#c62f2f', VERDE = '#1f9d55', AMAR = '#b7791f';
const cab = (clip, de, ate, x = {}) => ({ clip, de, ate, camada: 1, mascara: ['head', 'face'], ...x });
const fala = (de, ate, x = {}) => ({ clip: 'talk', de, ate, camada: 1, mascara: ['head', 'face', 'armL', 'armR'], ...x });
const fixo = (p, o, fov = 46) => ({ ...trav(p, o, p, o, fov), fixo: true });
const cart = (rotulo, manchete, cor, pos, de, ate, x = {}) => ({ tipo: 'cartao', rotulo, manchete, cor, pos, de, ate, largura: 0.8, tamanho: 1.2, ...x });

// ---------- lugar: quintal de grama com muro e flores, sol da manhã ----------
const JARDIM = (giro = 0, x = {}) => ({ lugar: 'suburban_garden', lugarGiro: giro, luzRosto: 0.75, ...x });
// de frente: muro amarelo atravessado, mangueira do outro lado, galho carregado por cima
const Z = -2.75;
const FRENTE = (x = [], { galho = true, arvore = true } = {}) => [
  O('mur', 'muro_quintal', [0, 0, Z], { params: { largura: 9, altura: 1.12 } }),
  ...(arvore ? [O('arv', 'mangueira', [1.75, 0, -4.75], { params: { altura: 2.0, copa: 1.5 } })] : []),
  ...(galho ? [O('gal', 'galho_manga', [1.25, 2.3, -4.0], { giro: 226, params: { c: 2.9, mangas: 9, sobe: 0.2 } })] : []), ...x];
const C_F = (z = 0.55, ly = 1.45, x = 0, fov = 46, y = 1.42) => fixo([x, y, z], [x, ly, -2.2], fov);
// de topo: o muro visto pela ponta, um quintal de cada lado (Cida à esquerda, Osmar à direita)
const TOPO = (x = [], { c = 3.0, galho = true } = {}) => [
  O('mur', 'muro_quintal', [0, 0, -4.6], { giro: 90, params: { largura: 4, altura: 1.12, tijolo: false } }),
  O('arv', 'mangueira', [2.15, 0, -5.4], { params: { altura: 2.0, copa: 1.45 } }),
  ...(galho ? [O('gal', 'galho_manga', [1.75, 2.42, -3.9], { giro: 172, params: { c, mangas: 9, sobe: 0.15 } })] : []), ...x];
const C_T = (z = 0.95, ly = 1.42, x = 0, fov = 46) => fixo([x, 1.45, z], [x, ly, -2.6], fov);

const CIDA = { height: 0.97, top: { type: 'vestido', color: '#2f8f86' }, bottom: { type: 'shorts', color: '#256f68' }, hair: { style: 'bun', color: '#b9b4ac' }, face: { glasses: true }, oculosCor: '#7a2f22', skin: '#a56a43', batom: '#b5382f', brinco: '#e8c14e', shoes: '#7a4a2b' };
const OSMAR = { height: 1.0, barriga: 0.05, top: { type: 'camisa', color: '#b8472f', sleeves: 'short' }, bottom: { color: '#5a4a38', type: 'pants' }, shoes: '#3b2a1c', hat: { type: 'palha', color: '#dcb871' }, hair: { style: 'sides', color: '#e6e3dc' }, face: { mustache: true, facialHairColor: '#e9e6df' }, skin: '#c98f63' };
const mais = (id, sexo, B0) => (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P(id, sexo, pos, giro, { ...r, overrides: { ...B0, ...overrides } }); };
const cida = mais('cid', 'mulher', CIDA), osmar = mais('osm', 'homem', OSMAR);
const mao = (R, L = 'none') => ({ held: { R, L } });
// queda livre com um quique
const cai = (id, x, z, y0, t0, y1 = 0.046, par = {}) => { const h = y0 - y1, d = Math.sqrt(2 * h / 9.8), ks = []; for (let i = 0; i <= 6; i++) { const u = i / 6; ks.push([t0 + d * u, [x, y0 - h * u * u, z]]); } const q = 0.11; for (let i = 1; i <= 4; i++) { const u = i / 4; ks.push([t0 + d + 0.3 * u, [x + 0.09 * u, y1 + q * 4 * u * (1 - u), z + 0.05 * u]]); } return O(id, 'manga', [x, y0, z], { anim: { pos: ks, suave: false, giro: [[t0, 0], [t0 + d, 40], [t0 + d + 0.3, 88]], eixo: 'z' }, params: { altura: 0.15, ...par } }); };

// 1 — A manga do vizinho caiu no seu quintal.
T(0, (a, b) => ({
  ambiente: JARDIM(0), objetos: FRENTE([cai('m1', 0.42, -1.75, 2.3, ev('caiu') - 0.35)]),
  personagens: [cida([-0.12, -1.95], 8, { acoes: [{ clip: 'idle', de: -1, ate: b + 1 }, { clip: 'surprised', de: ev('caiu') - 0.1, ate: b + 1, expressao: 'surprised' }] })],
  camera: C_F(0.95, 1.34, 0, 54),
  textos: [{ texto: 'DE QUEM É\nA MANGA?', de: 0, ate: b, estilo: 'titulo', tamanho: 1.4 }],
}));
// 2 — É sua ou é dele?
T('É sua', (a, b) => ({
  ambiente: JARDIM(135), objetos: [O('m', 'manga', [0, 0.0, -0.62], { giro: 20, params: { altura: 0.26, deitada: true } }), O('m2', 'manga', [0.36, 0, -1.25], { giro: 150, params: { altura: 0.17, deitada: true, folha: false } }), O('m3', 'manga', [-0.42, 0, -1.5], { giro: 60, params: { altura: 0.17, deitada: true } })],
  camera: fixo([0, 0.34, 0.12], [0, 0.17, -0.8], 40),
  elementos: [cart('A', 'É SUA', VERDE, [0.28, 0.16], ev('sua') - 0.05, b, { largura: 0.4, tamanho: 1.3 }), cart('B', 'É DELE', VERM, [0.72, 0.16], ev('dele?') - 0.05, b, { largura: 0.4, tamanho: 1.3 })],
}));
// 3 — O pé é do Seu Osmar.
T('O pé é', (a, b) => ({
  ambiente: JARDIM(0), objetos: [O('arv', 'mangueira', [0.75, 0, -3.6], { params: { altura: 1.95, copa: 1.5, semente: 8 } })],
  personagens: [osmar([-0.22, -2.35], 10, { acoes: [{ clip: 'point', de: a, ate: b + 1, params: { side: 'L', dir: 'side' }, expressao: 'happy' }] })],
  camera: C_F(0.6, 1.5),
  elementos: [etq('Seu Osmar · personagem fictício', [0.5, 0.12], ev('Seu') - 0.1, b, OURO, 1.0)],
  transicao: 'flash',
}));
// 4 — Mas o galho passou por cima do muro,
T('Mas o galho', (a, b) => ({
  ambiente: JARDIM(0), objetos: TOPO([O('lin', 'linha_divisa', [0, 1.17, -2.62], { etapa: [[ev('passou'), 0], [ev('muro,'), 1]], params: { altura: 2.1, fundo: 1.9, cor: '#f0b429' } })]),
  camera: fixo([0, 1.5, 0.6], [0, 1.72, -2.8], 46),
  elementos: [etq('lado dela', [0.25, 0.12], ev('por'), b, VERDE, 1.1), etq('lado dele', [0.75, 0.12], ev('por'), b, VERM, 1.1)],
}));
// 5 — e todo dia chove manga na casa da Dona Cida.
T('e todo dia', (a, b) => ({
  ambiente: JARDIM(45), objetos: [O('gal', 'galho_manga', [1.5, 2.62, -3.0], { giro: 200, params: { c: 3.0, mangas: 10 } }),
    ...[[-0.55, -1.75, 0], [0.62, -1.6, 0.35], [0.3, -2.7, 0.75], [-0.66, -2.35, 1.05], [0.55, -2.2, 1.45], [-0.36, -1.35, 1.8], [0.68, -1.85, 2.15]].map(([x, z, d], i) => cai('m' + i, x, z, 2.7, a - 0.25 + d))],
  personagens: [cida([0, -2.0], 0, { overrides: mao('guarda_chuva'), acoes: [{ clip: 'point', de: a - 1, ate: b + 2, params: { side: 'R', dir: 'front' }, passaDoFim: true }, cab('look_around', a, b + 1, { expressao: 'worried' })] })],
  camera: C_F(0.6, 1.3),
  elementos: [etq('Dona Cida · personagem fictícia', [0.5, 0.12], ev('Dona') - 0.1, b, OURO, 1.0)],
}));
// 6 — Ela junta, faz suco e ainda avisa:
T('Ela junta', (a, b) => ({
  ambiente: JARDIM(180), objetos: [M('mesa', 'wooden_table_02', [0, 0, -1.55], 0, 1), O('ces', 'monte_manga', [-0.27, 0.8, -1.5], { params: { n: 12, raio: 0.16 } }), O('jar', 'jarra_suco', [0.24, 0.8, -1.5], { giro: -25, aparece: ev('suco') - 0.1 }), O('cp', 'copo_suco', [0.42, 0.8, -1.4], { aparece: ev('suco') + 0.1 })],
  personagens: [cida([0, -2.25], 0, { overrides: mao('suco'), acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'happy' }, { clip: 'beber', de: ev('suco') - 0.1, ate: b + 1, expressao: 'happy' }] })],
  camera: C_F(0.7, 1.32),
}));
// 7 — "Vou cortar esse galho!"
T('"Vou cortar', (a, b) => ({
  ambiente: JARDIM(0), objetos: FRENTE(),
  personagens: [cida([-0.05, -1.75], 6, { overrides: mao('serrote:lado'), acoes: [{ clip: 'point', de: a - 0.4, ate: b + 1, params: { side: 'R', dir: 'up' }, expressao: 'angry' }, fala(a, b, { mascara: ['head', 'face'], expressao: 'angry' })] })],
  camera: C_F(0.35, 1.5),
}));
// 8 — Seu Osmar aparece no muro:
T('Seu Osmar aparece', (a, b) => ({
  ambiente: JARDIM(0), objetos: FRENTE([], { galho: false }),
  personagens: [osmar([-0.1, -3.2], 4, { anim: { pos: [[a + 0.35, [-0.1, -0.75, -3.2]], [a + 0.75, [-0.1, 0.24, -3.2]]] }, acoes: [cab('idle', a, b + 1, { expressao: 'angry' })] })],
  camera: C_F(-0.35, 1.62),
  transicao: 'flash',
}));
// 9 — "A árvore é minha, a manga é minha,
T('"A árvore', (a, b) => ({
  ambiente: JARDIM(0), objetos: FRENTE([], { galho: false }),
  personagens: [osmar([-0.05, 0.24, -3.2], 4, { acoes: [{ clip: 'dedo_em_riste', de: a - 0.3, ate: b + 1, expressao: 'angry' }, fala(a, b, { mascara: ['head', 'face'], expressao: 'angry' })] })],
  camera: C_F(-0.65, 1.66),
}));
// 10 — e ninguém encosta!"
T('e ninguém', (a, b) => ({
  ambiente: JARDIM(0), objetos: TOPO(),
  personagens: [cida([-0.52, -2.75], 62, { overrides: mao('serrote'), acoes: [cab('idle', a, b + 1, { expressao: 'surprised' })] }), osmar([0.48, -2.75], -62, { acoes: [{ clip: 'shake_head', de: a, ate: b + 1, expressao: 'angry' }, fala(a, b, { expressao: 'angry' })] })],
  camera: C_T(0.85, 1.42),
}));
// 11 — Quem tá certo? Comenta antes da resposta.
T('Quem tá', (a, b) => ({
  ambiente: JARDIM(0), objetos: TOPO(),
  personagens: [cida([-0.5, -2.7], 12, { overrides: mao('serrote'), acoes: [cab('nod', a, b + 1, { expressao: 'happy' })] }), osmar([0.5, -2.7], -12, { acoes: [cab('shake_head', a, b + 1, { expressao: 'angry' })] })],
  camera: C_T(0.85, 1.55),
  elementos: [cart('A', 'DONA CIDA', VERDE, [0.27, 0.13], a + 0.1, b, { largura: 0.43, tamanho: 1.15 }), cart('B', 'SEU OSMAR', VERM, [0.73, 0.13], a + 0.35, b, { largura: 0.43, tamanho: 1.15 })],
}));
// 12 — Pela lei, a Dona Cida.
T('Pela lei', (a, b) => ({
  ambiente: JARDIM(180), objetos: [],
  personagens: [cida([0, -1.9], 0, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1 }, { clip: 'cheer', de: ev('Dona') - 0.15, ate: b + 1, expressao: 'laugh' }] })],
  camera: C_F(0.5, 1.42),
  transicao: 'flash',
}));
// 13 — Duas vezes.
T('Duas vezes', (a, b) => ({
  ambiente: JARDIM(135), objetos: [O('pla', 'placar_duelo', [0, 1.52, -1.7], { giro: -5, etapa: [[a, 0], [a + 0.18, 0.5], [ev('vezes.') + 0.05, 0.5], [ev('vezes.') + 0.1, 1]], params: { largura: 0.96 } })],
  camera: C_F(0.72, 1.36, 0.03),
}));
// 14 — A fruta que caiu no terreno dela é dela.
T('A fruta que', (a, b) => ({
  ambiente: JARDIM(90), objetos: [M('mesa', 'wooden_table_02', [0, 0, -1.55], 0, 1), M('ces', 'wicker_basket_01', [0, 0.8, -1.5], 0, 0.8), O('mon', 'monte_manga', [0, 0.96, -1.5], { params: { n: 14, raio: 0.17 } })],
  personagens: [cida([0, -2.3], 0, { acoes: [{ clip: 'mao_na_cintura', de: a - 1, ate: b + 1, expressao: 'happy' }, cab('nod', ev('dela é') - 0.2, b + 1, { expressao: 'happy' })] })],
  camera: C_F(0.35, 1.44),
  elementos: [cart('CÓDIGO CIVIL · ART. 1.284', 'Caiu no terreno dela, é dela', VERDE, [0.5, 0.14], ev('caiu') - 0.1, b, { largura: 0.86, tamanho: 1.15 })],
}));
// 15 — E o galho que invadiu, ela pode cortar.
T('E o galho que', (a, b) => ({
  ambiente: JARDIM(0), objetos: TOPO([M('ban', 'wooden_stool_01', [-0.42, 0, -2.75], 28, 1), O('ger', 'galho_manga', [0.0, 2.45, -3.65], { giro: 172, anim: { pos: [[ev('cortar.') - 0.1, [0.0, 2.45, -3.65]], [ev('cortar.') + 0.1, [-0.02, 2.2, -3.6]], [ev('cortar.') + 0.32, [-0.05, 1.2, -3.55]], [ev('cortar.') + 0.45, [-0.08, 0.35, -3.5]]], suave: false }, params: { c: 1.5, mangas: 5, semente: 12, r: 0.045, corte: true } })], { c: 1.75 }),
  personagens: [cida([-0.42, 0.46, -2.75], 28, { overrides: mao('serrote:lado'), acoes: [{ clip: 'point', de: a - 1, ate: b + 1, params: { side: 'R', dir: 'up' }, expressao: 'happy' }] })],
  camera: C_T(1.0, 1.72),
  elementos: [cart('CÓDIGO CIVIL · ART. 1.283', 'Galho que invadiu pode ser cortado', VERDE, [0.5, 0.13], ev('invadiu,') - 0.1, b, { largura: 0.88, tamanho: 1.1 })],
}));
// 16 — Mas só até a linha do muro.
T('Mas só até', (a, b) => ({
  ambiente: JARDIM(0), objetos: TOPO([O('lin', 'linha_divisa', [0, 1.17, -2.62], { etapa: [[ev('linha') - 0.2, 0], [ev('muro.') + 0.1, 1]], params: { altura: 2.1, fundo: 1.9 } })], { c: 1.8 }),
  personagens: [cida([-0.55, -2.95], 36, { overrides: mao('serrote'), acoes: [cab('look_around', a, b + 1, { expressao: 'thinking' })] })],
  camera: fixo([0, 1.5, 0.55], [0, 1.62, -2.8], 46),
  elementos: [etq('só até aqui', [0.5, 0.12], ev('linha'), b, VERM, 1.2)],
}));
// 17 — Passou da linha, quem perde a razão é ela.
T('Passou da linha', (a, b) => ({
  ambiente: JARDIM(0), objetos: TOPO([O('lin', 'linha_divisa', [0, 1.17, -2.62], { params: { altura: 2.1, fundo: 1.9 } })], { c: 1.8 }),
  personagens: [cida([-0.55, -2.42], 72, { overrides: mao('serrote:ponta'), acoes: [{ clip: 'point', de: a - 0.2, ate: b + 1, params: { side: 'R', dir: 'front' }, expressao: 'worried' }] }), osmar([0.6, -3.15], -30, { acoes: [{ clip: 'maos_na_cabeca', de: ev('quem') - 0.3, ate: b + 1, expressao: 'angry' }] })],
  camera: C_T(0.7, 1.5),
  elementos: [cart('PASSOU DO MURO', 'Quem perde a razão é ela', VERM, [0.5, 0.13], ev('perde') - 0.1, b, { largura: 0.8, tamanho: 1.15 })],
}));
// 18 — E tem pegadinha.
T('E tem pegadinha', (a, b) => ({
  ambiente: JARDIM(0), objetos: FRENTE([], { galho: false }),
  personagens: [osmar([0, 0.24, -3.2], 0, { overrides: mao('manga'), acoes: [{ clip: 'point', de: a - 0.5, ate: b + 1, params: { side: 'L', dir: 'up' }, expressao: 'happy' }] })],
  camera: C_F(-0.6, 1.66),
  transicao: 'flash',
}));
// 19 — Se ela esticar o braço e colher a manga no pé,
T('Se ela esticar', (a, b) => ({
  ambiente: JARDIM(45), objetos: [O('gal', 'galho_manga', [1.35, 2.19, -2.12], { giro: 183, params: { c: 2.5, mangas: 10, semente: 6 } })],
  personagens: [cida([-0.12, -2.0], 10, { acoes: [{ clip: 'point', de: ev('esticar') - 0.2, ate: b + 1, params: { side: 'R', dir: 'up' }, expressao: 'happy' }] })],
  camera: C_F(0.4, 1.55),
}));
// 20 — aí a manga é dele.
T('aí a manga', (a, b) => ({
  ambiente: JARDIM(0), objetos: FRENTE(),
  personagens: [osmar([-0.1, 0.24, -3.2], 6, { overrides: mao('manga'), acoes: [{ clip: 'point', de: a - 0.4, ate: b + 1, params: { side: 'R', dir: 'up' }, expressao: 'happy' }] })],
  camera: C_F(-0.4, 1.76),
  elementos: [cart('CÓDIGO CIVIL · ART. 1.232', 'Fruta no pé é do dono da árvore', VERM, [0.5, 0.13], a + 0.1, b, { largura: 0.86, tamanho: 1.12 })],
}));
// 21 — E se cair na calçada? Também é dele.
T('E se cair', (a, b) => ({
  ambiente: { lugar: 'suburban_parking_area', lugarGiro: 135, luzRosto: 0.8 }, objetos: [O('cal', 'calcada_rua', [0, 0, -2.6], { params: { largura: 9, fundo: 2.2 } }), O('gal', 'galho_manga', [1.5, 2.75, -3.2], { giro: 200, params: { c: 2.8, mangas: 8 } }), cai('m1', -0.2, -1.95, 2.6, ev('cair') - 0.2, 0.19), O('m2', 'manga', [-0.5, 0.14, -2.5], { giro: 70, params: { altura: 0.15, deitada: true } }), O('m3', 'manga', [0.58, 0.14, -2.1], { giro: 190, params: { altura: 0.15, deitada: true } })],
  personagens: [osmar([0.2, 0.14, -2.75], -6, { acoes: [{ clip: 'point', de: ev('Também') - 0.25, ate: b + 1, params: { side: 'R', dir: 'front' }, expressao: 'happy' }] })],
  camera: C_F(0.95, 1.36, 0, 52),
  elementos: [cart('CALÇADA É RUA', 'A regra da fruta caída não vale', AMAR, [0.5, 0.13], ev('calçada?'), b, { largura: 0.84, tamanho: 1.12 })],
}));
// 22 — Manda esse vídeo pro seu vizinho.
T('Manda esse', (a, b) => ({
  ambiente: JARDIM(0), objetos: TOPO(),
  personagens: [cida([-0.52, -2.75], 58, { overrides: mao('suco'), acoes: [{ clip: 'point', de: a - 0.3, ate: b + 1, params: { side: 'R', dir: 'front' }, expressao: 'happy' }] }), osmar([0.56, -2.75], -58, { acoes: [{ clip: 'nod', de: a, ate: b + 1, expressao: 'happy' }] })],
  camera: C_T(0.95, 1.5),
  textos: [{ texto: 'MANDA PRO\nVIZINHO', de: a + 0.1, ate: b, estilo: 'titulo', tamanho: 1.3 }],
}));
// 23 — Com jeitinho.
T('Com jeitinho', (a, b) => ({
  ambiente: JARDIM(0), objetos: TOPO(),
  personagens: [cida([-0.5, -2.55], 14, { overrides: mao('suco'), acoes: [{ clip: 'beber', de: a - 0.7, ate: b + 1, expressao: 'happy' }] }), osmar([0.5, -2.55], -14, { overrides: mao('suco'), acoes: [{ clip: 'beber', de: a - 0.5, ate: b + 1, expressao: 'happy' }] })],
  camera: C_T(0.8, 1.5),
}));
B.montar();
