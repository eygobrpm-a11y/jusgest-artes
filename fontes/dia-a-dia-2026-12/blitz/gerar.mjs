// "Recusou o bafômetro?" (30/12/2026) — tudo pelos olhos do motorista. Agente, cunhado e motorista de aplicativo são personagens fictícios.
// Bases: CTB, arts. 165, 165-A, 277, 306 e 258, I; STF, Tema 1.079 (RE 1.224.374, 19/05/2022); Resolução Contran 1.031/2026.
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'Recusou o bafômetro');
const { ev, T, O, P, M, trav, etq, ico } = B;
const OURO = '#D4AB67', VERM = '#c62f2f', AZUL = '#2f6fd6', VERDE = '#1f9d55', AMAR = '#b7791f';
const cab = (clip, de, ate, x = {}) => ({ clip, de, ate, camada: 1, mascara: ['head', 'face'], ...x });
const fala = (de, ate, x = {}) => ({ clip: 'talk', de, ate, camada: 1, mascara: ['head', 'face', 'armL', 'armR'], ...x });
const fixo = (p, o, fov = 52) => ({ ...trav(p, o, p, o, fov), fixo: true });
const cart = (rotulo, manchete, cor, pos, de, ate, x = {}) => ({ tipo: 'cartao', rotulo, manchete, cor, pos, de, ate, largura: 0.8, tamanho: 1.2, ...x });

// ---------- dentro do carro, rua de bairro à noite ----------
const RUA_N = (giro = 45, x = {}) => ({ lugar: 'street_lamp', lugarGiro: giro, luzRosto: 0.9, sol: 0.45, ...x });
const FRENTE = (x = [], par = {}) => [O('car', 'carro', [0, 0, 0], { params: { vista: 'frente', ...par } }), O('lzp', 'luz', [0.1, 1.45, 0.25], { params: { cor: '#b9ccff', forca: 1.3, alcance: 2.6 } }), ...x];
const JANELA = (x = [], par = {}) => [O('car', 'carro', [0, 0, 0], { params: { vista: 'janela', ...par } }), O('gir', 'giroflex', [0, 1.5, -2.6], { params: { semBarra: true, separa: 3.2, forca: 9, alcance: 7 } }), O('lzp', 'luz', [0.1, 1.5, 0.3], { params: { cor: '#ffdcb0', forca: 1.5, alcance: 3 } }), O('lzq', 'luz', [0.1, 1.0, 0.1], { params: { cor: '#ffd9b0', forca: 0.5, alcance: 1.4 } }), ...x];
const C_JAN = (z = 0.42, y = 1.32, ly = 1.47, x = 0, fov = 62) => fixo([x, y, z], [x, ly, -1.2], fov);
const AGENTE = { height: 1.02, top: { type: 'colete', color: '#23324f', vest: '#c9d420', texto: 'TRÂNSITO', textoCor: '#1b2230', sleeves: 'short' }, bottom: { color: '#1d2738', type: 'pants' }, shoes: '#111', hat: { type: 'cap', color: '#1d2a44' }, hair: { style: 'short', color: '#17100c' }, skin: '#9a6340' };
const agente = (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P('ag', 'homem', pos, giro, { ...r, overrides: { ...AGENTE, ...overrides } }); };
const BAFO = (t = 'SOPRE') => ({ held: { R: 'bafometro:' + t, L: 'none' } });

// ---------- festa no quintal ----------
const FESTA = { lugar: 'courtyard_night', lugarGiro: 270, luzRosto: 0.8, sol: 0.35 };
const QUINTAL = (x = []) => [M('mesa', 'round_wooden_table_02', [0, 0, -1.55], 0, 1), O('v1', 'varal_luzes', [0, 2.55, -2.7], { params: { largura: 5, n: 13, queda: 0.32, forca: 5 } }), O('v2', 'varal_luzes', [0.2, 2.75, -3.3], { params: { largura: 6, n: 15, queda: 0.4, forca: 0 } }), ...x];
const CUNHADO = { height: 1.03, barriga: 0.07, top: { color: '#e06a2b', type: 'polo', sleeves: 'short', stripe: '#f6e3bd' }, bottom: { color: '#3b4a5c', type: 'shorts' }, shoes: '#e9e6df', hair: { style: 'sides', color: '#2b1c13' }, face: { mustache: true, facialHairColor: '#2b1c13' }, skin: '#e8b892' };
const cunhado = (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P('cun', 'homem', pos, giro, { ...r, overrides: { ...CUNHADO, ...overrides } }); };
const C_FESTA = (z = 0.1, ly = 1.38, x = 0, fov = 46) => fixo([x, 1.45, z], [x, ly, -2.2], fov);

// ================= TOMADAS =================
// 1 — Recusou o bafômetro?
T(0, (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.13, -1.05], 14, { overrides: BAFO(), acoes: [{ clip: 'point', de: -1, ate: b + 1, params: { side: 'R', dir: 'front' }, expressao: 'neutral' }] })],
  camera: C_JAN(),
  textos: [{ texto: 'RECUSOU O\nBAFÔMETRO?', de: 0, ate: b, estilo: 'titulo', tamanho: 1.4 }],
}));
// 2 — A multa já é sua.
T('A multa já', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA([O('mul', 'folha', [0.02, 1.02, -0.3], { giro: -4, etapa: [[a, 0], [ev('sua.'), 1]], params: { tipo: 'multa', titulo: 'MULTA', valor: '2.934,70', altura: 0.36 } })]),
  personagens: [agente([0.0, -1.15], 0, { acoes: [cab('nod', a, b + 1, { expressao: 'neutral' })] })],
  camera: C_JAN(),
  transicao: 'flash',
}));
// 3 — Você tomou duas cervejas na festa
T('Você tomou', (a, b) => ({
  ambiente: FESTA, objetos: QUINTAL([O('c1', 'copo_cerveja', [-0.2, 0.76, -1.3], { params: { altura: 0.16 } }), O('c2', 'copo_cerveja', [0.02, 0.76, -1.25], { params: { altura: 0.16 } }), O('g1', 'garrafa', [0.25, 0.76, -1.45]), O('g2', 'garrafa', [0.36, 0.76, -1.36])]),
  personagens: [cunhado([0.05, -2.42], 0, { overrides: { held: { R: 'cerveja:alto', L: 'none' } }, acoes: [{ clip: 'cheer', de: a, ate: b + 1, expressao: 'happy' }] })],
  camera: C_FESTA(0.12, 1.36),
  elementos: [etq('2 cervejas na festa', [0.5, 0.115], ev('duas'), b, AMAR, 1.15)],
}));
// 4 — e, na volta, dá de cara com a blitz.
T('e, na volta', (a, b) => ({
  ambiente: RUA_N(45), objetos: FRENTE([O('led', 'painel_led', [1.15, 0, -6.5], { giro: -8, params: { linhas: ['BLITZ', 'PARE'] } }), O('viat', 'modelo', [-1.6, 0, -9], { params: { arquivo: 'police_car' } }), O('gir', 'giroflex', [-1.6, 1.62, -8.6], { params: { semBarra: true, forca: 40, alcance: 16 } }),
    ...[[-0.9, -4.2], [-0.35, -5.4], [0.25, -6.4], [0.8, -4.6]].map(([x, z], i) => O('co' + i, 'cone', [x, 0, z])), O('gi2', 'giroflex', [0, 1.4, -1.6], { params: { semBarra: true, forca: 2.2, alcance: 3, separa: 1.6 } })], { velocidade: 38 }),
  personagens: [agente([-0.25, -5.0], 0, { acoes: [{ clip: 'wave', de: a, ate: b + 1, expressao: 'neutral' }] })],
  camera: fixo([0, 1.27, 0.25], [0.02, 1.13, -1], 58),
}));
// 5 — O agente encosta na janela:
T('O agente encosta', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.05, -1.3], 0, { acoes: [cab('look_around', a - 0.4, b + 1, { expressao: 'neutral' })] })],
  camera: C_JAN(),
  elementos: [etq('agente · personagem fictício', [0.5, 0.13], a + 0.1, b, OURO, 1.0)],
}));
// 6 — "Boa noite. Pode soprar aqui?"
T('"Boa noite.', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.13, -1.0], 14, { overrides: BAFO(), acoes: [{ clip: 'point', de: ev('Pode') - 0.35, ate: b + 1, params: { side: 'R', dir: 'front' }, expressao: 'happy' }, fala(a, b, { mascara: ['head', 'face'], expressao: 'happy' })] })],
  camera: C_JAN(),
}));
// 7 — Aí você lembra do seu cunhado:
T('Aí você lembra', (a, b) => ({
  ambiente: FESTA, objetos: QUINTAL([O('g1', 'garrafa', [0.3, 0.76, -1.45])]),
  personagens: [cunhado([0, -2.42], 0, { overrides: { held: { R: 'cerveja', L: 'none' } }, acoes: [cab('nod', a, b + 1, { expressao: 'happy' })] })],
  camera: C_FESTA(-0.52, 1.42),
  elementos: [etq('seu cunhado · personagem fictício', [0.5, 0.12], a + 0.1, b, OURO, 1.0)],
  transicao: 'flash',
}));
// 8 — "É só recusar.
T('"É só', (a, b) => ({
  ambiente: FESTA, objetos: QUINTAL(),
  personagens: [cunhado([0, -2.42], 0, { overrides: { held: { R: 'cerveja', L: 'none' } }, acoes: [fala(a, b, { expressao: 'happy' })] })],
  camera: C_FESTA(-0.72, 1.46),
}));
// 9 — Ninguém é obrigado a produzir prova contra si."
T('Ninguém é', (a, b) => ({
  ambiente: { ...FESTA, lugarGiro: 45 }, objetos: QUINTAL([O('g1', 'garrafa', [0.3, 0.76, -1.45]), O('c1', 'copo_cerveja', [-0.25, 0.76, -1.35], { params: { nivel: 0.4 } })]),
  personagens: [cunhado([0, -2.42], 6, { acoes: [{ clip: 'point', de: a - 0.2, ate: b + 1, params: { side: 'L', dir: 'up' } }, fala(a, b, { mascara: ['head', 'face', 'armR'], expressao: 'happy' })] })],
  camera: C_FESTA(-0.42, 1.38),
}));
// 10 — Ele acertou metade.
T('Ele acertou', (a, b) => ({
  ambiente: FESTA, objetos: QUINTAL(),
  personagens: [cunhado([0, -2.42], 0, { acoes: [{ clip: 'shrug', de: a, ate: b + 1, expressao: 'surprised' }] })],
  camera: C_FESTA(-0.27, 1.52),
  elementos: [cart('CERTO', 'Ninguém te força a soprar', VERDE, [0.5, 0.105], a + 0.05, b, { largura: 0.84, tamanho: 1.05 }), cart('ERRADO', 'Recusar não dá em nada', VERM, [0.5, 0.2], ev('metade.') - 0.1, b, { largura: 0.84, tamanho: 1.05 })],
}));
// 11 — Ninguém te força a soprar.
T('Ninguém te', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.02, -1.1], 0, { overrides: BAFO(''), acoes: [{ clip: 'shrug', de: a, ate: b + 1, expressao: 'neutral' }] })],
  camera: C_JAN(),
}));
// 12 — Mas a recusa, sozinha, já é infração.
T('Mas a recusa,', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.02, -1.1], 0, { overrides: { held: { L: 'clipboard', R: 'none' } }, acoes: [{ clip: 'read_clipboard', de: a - 1, ate: b + 1 }, cab('idle', a - 1, b + 1, { expressao: 'neutral' })] })],
  camera: C_JAN(),
  elementos: [cart('CTB · ART. 165-A', 'Recusar o teste é infração gravíssima', VERM, [0.5, 0.15], ev('sozinha,'), b, { largura: 0.84, tamanho: 1.12 })],
}));
// 13 — Dois mil, novecentos e trinta e quatro reais.
T('Dois mil,', (a, b) => ({
  ambiente: RUA_N(45), objetos: FRENTE([O('mul', 'folha', [0.0, 0.99, -0.4], { giro: 0, etapa: [[a, 0], [ev('quatro') + 0.1, 1]], params: { tipo: 'multa', titulo: 'MULTA', valor: '2.934,70', altura: 0.42 } })]),
  personagens: [], camera: fixo([0, 1.27, 0.35], [0.0, 1.13, -1], 52),
  fluxos: [{ material: 'dinheiro', origem: [0, 1.36, -0.36], destino: [0.1, 1.9, -0.1], taxa: 12, tamanho: 0.045, arco: 0.12, dispersao: 0.2, espalha: 0.2, de: a, ate: b }],
  transicao: 'flash',
}));
// 14 — E um ano sem dirigir.
T('E um ano', (a, b) => ({
  ambiente: RUA_N(45), objetos: FRENTE([O('cnh', 'folha', [0.0, 1.1, -0.42], { giro: 2, etapa: [[a, 0], [ev('ano') - 0.05, 0.28], [ev('ano') + 0.3, 0.5], [b, 1]], params: { tipo: 'cnh', carimbo: 'SUSPENSA\n12 MESES', altura: 0.25 } })]),
  personagens: [], camera: fixo([0, 1.27, 0.35], [0.0, 1.13, -1], 52),
}));
// 15 — É a mesma punição de quem soprou e deu positivo.
T('É a mesma', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA([O('b1', 'bafometro', [-0.1, 1.17, -0.28], { giro: 8, params: { texto: 'DEU\nPOSITIVO', visor: '#ff8d7a', corTexto: '#3a0703', altura: 0.27 } }), O('b2', 'bafometro', [0.1, 1.17, -0.28], { giro: -8, params: { texto: 'RECUSA', visor: '#ffd46b', corTexto: '#3a2503', altura: 0.27 } })]),
  personagens: [], camera: C_JAN(),
  elementos: [cart('SOPROU', 'Multa + 12 meses', VERM, [0.275, 0.15], ev('soprou') - 0.3, b, { largura: 0.43, tamanho: 1.05 }), cart('RECUSOU', 'Multa + 12 meses', AMAR, [0.725, 0.15], a + 0.15, b, { largura: 0.43, tamanho: 1.05 })],
}));
// 16 — E o Supremo já decidiu: essa multa vale.
T('E o Supremo', (a, b) => ({
  ambiente: RUA_N(45), objetos: FRENTE([], { tela: { canto: 'NOTÍCIAS', rotulo: 'STF · TEMA 1.079', texto: 'ESSA MULTA\nVALE', sub: 'Decisão de 19 de maio de 2022', tam: 0.2, y: 0.54 } }).map((o) => (o.id === 'car' ? { ...o, etapa: [[a, 0], [ev('Supremo'), 0.15], [ev('decidiu:'), 1]] } : o)),
  personagens: [], camera: fixo([0.39, 1.24, 0.12], [0.4, 1.03, -0.55], 46),
}));
// 17 — Tem mais.
T('Tem mais.', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.03, -0.95], 0, { acoes: [cab('look_around', a - 0.2, b + 1, { expressao: 'thinking' })] })],
  camera: C_JAN(),
  transicao: 'flash',
}));
// 18 — Se o agente anotar dois sinais de embriaguez,
T('Se o agente', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.02, -1.1], 0, { overrides: { held: { L: 'clipboard', R: 'none' } }, acoes: [{ clip: 'read_clipboard', de: a - 1, ate: b + 1 }, cab('look_around', a, b + 1, { expressao: 'thinking' })] })],
  camera: C_JAN(),
  elementos: [cart('O AGENTE ANOTA', '2 sinais de embriaguez', AMAR, [0.5, 0.14], ev('dois') - 0.05, b, { largura: 0.78, tamanho: 1.2 })],
}));
// 19 — como fala enrolada e cheiro de álcool,
T('como fala', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA([O('chk', 'folha', [0, 1.11, -0.3], { giro: -3, etapa: [[a, 0], [ev('fala'), 0.02], [ev('enrolada') + 0.3, 0.48], [ev('cheiro'), 0.52], [ev('álcool,') + 0.1, 1]], params: { tipo: 'checklist', titulo: 'SINAIS OBSERVADOS', itens: ['Fala alterada', 'Odor de álcool'], altura: 0.42, prancheta: true } })]),
  personagens: [], camera: C_JAN(),
}));
// 20 — a recusa não te salva:
T('a recusa não', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.13, -1.05], 14, { overrides: BAFO('RECUSA'), acoes: [{ clip: 'point', de: a - 0.6, ate: b + 1, params: { side: 'R', dir: 'front' } }, cab('shake_head', a, b + 1, { expressao: 'neutral' })] })],
  camera: C_JAN(),
}));
// 21 — você ainda pode responder por crime.
T('você ainda', (a, b) => ({
  ambiente: RUA_N(45, { luzRosto: 0.3 }), objetos: FRENTE([O('viat', 'modelo', [0.35, 0, -5.4], { params: { arquivo: 'police_car' } }), O('gir', 'giroflex', [0.35, 1.7, -5.0], { params: { semBarra: true, forca: 30, alcance: 14 } }), O('gi2', 'giroflex', [0.2, 1.5, -1.2], { params: { semBarra: true, forca: 4, alcance: 3.4, separa: 1.6, hz: 1.6 } })]),
  personagens: [], camera: fixo([0, 1.27, 0.25], [0.02, 1.15, -1], 58),
  elementos: [cart('CTB · ART. 306', 'Embriaguez ao volante é crime', VERM, [0.5, 0.145], ev('responder') - 0.1, b, { largura: 0.84, tamanho: 1.15 })],
}));
// 22 — O único jeito de ganhar da blitz é este:
const MOTORA = { top: { color: '#2c7f86', type: 'polo', sleeves: 'short' }, bottom: { color: '#23262d', type: 'pants' }, hair: { style: 'chanel', color: '#5a2f1c' }, skin: '#e0ac84', batom: '#b8434a', brinco: '#e8b64c' };
const CABINE = (x = [], par = {}) => [O('car', 'carro', [0, 0, 0], { params: { vista: 'cabine', ...par } }), O('l1', 'luz', [0, 1.5, -0.9], { params: { cor: '#ffdcae', forca: 1.5, alcance: 3.4 } }), ...x];
const SENTA = (a, b, arms, h = 0.55) => ({ clip: 'sit', de: a - 2, ate: b + 2, params: { seatHeight: h, arms }, passaDoFim: true });
T('O único jeito', (a, b) => ({
  ambiente: RUA_N(45), objetos: CABINE(),
  personagens: [P('mot', 'mulher', [0.4, -1.2], -6, { overrides: MOTORA, acoes: [SENTA(a, b, 'wheel'), cab('nod', a, b + 1, { expressao: 'happy' })] })],
  camera: fixo([0.2, 1.34, 0.5], [0.36, 1.3, -1.2], 48),
  elementos: [etq('motorista de aplicativo', [0.5, 0.13], ev('ganhar'), b, VERDE, 1.05)],
  transicao: 'flash',
}));
// 23 — quem bebeu, volta no banco de trás.
T('quem bebeu,', (a, b) => ({
  ambiente: RUA_N(45), objetos: CABINE([], { passageiro: false }),
  personagens: [P('mot', 'mulher', [0.4, -1.2], -4, { overrides: MOTORA, acoes: [SENTA(a, b, 'wheel'), cab('idle', a - 1, b + 1, { expressao: 'happy' })] }), cunhado([-0.12, -2.15], 4, { overrides: { height: 0.93 }, acoes: [SENTA(a, b, 'lap', 0.53), cab('look_around', a, b + 1, { expressao: 'happy' })] })],
  camera: fixo([0.08, 1.38, 0.95], [0.12, 1.27, -1.6], 48),
  elementos: [cart('ÚNICO JEITO', 'Quem bebeu não dirige', VERDE, [0.5, 0.14], ev('banco') - 0.1, b, { largura: 0.78, tamanho: 1.15 })],
}));
// 24 — E você? Sopra ou recusa?
T('E você?', (a, b) => ({
  ambiente: RUA_N(0), objetos: JANELA(),
  personagens: [agente([0.13, -1.05], 14, { overrides: BAFO('E AÍ?'), acoes: [{ clip: 'point', de: a - 0.6, ate: b + 1, params: { side: 'R', dir: 'front' }, expressao: 'happy' }] })],
  camera: C_JAN(),
  elementos: [cart('A', 'SOPRA', VERDE, [0.28, 0.14], ev('Sopra') - 0.05, b, { largura: 0.4, tamanho: 1.3 }), cart('B', 'RECUSA', VERM, [0.72, 0.14], ev('recusa?') - 0.05, b, { largura: 0.4, tamanho: 1.3 })],
}));
// 25 — Comenta. E manda pro cunhado.
T('Comenta.', (a, b) => ({
  ambiente: FESTA, objetos: QUINTAL([O('g1', 'garrafa', [0.3, 0.76, -1.45])]),
  personagens: [cunhado([0, -2.42], 0, { overrides: { held: { R: 'celular', L: 'none' } }, acoes: [{ clip: 'surprised', de: ev('manda'), ate: b + 1, expressao: 'surprised' }] })],
  camera: C_FESTA(-0.2, 1.58),
  textos: [{ texto: 'MANDA PRO\nCUNHADO', de: ev('manda') - 0.1, ate: b, estilo: 'titulo', tamanho: 1.35 }],
}));

B.montar();
