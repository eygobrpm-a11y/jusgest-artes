// "Perdeu a comanda? Essa multa não vale." (07/01/2027) — bar de madrugada, com neon. Bia, gerente e segurança são personagens fictícios.
// Bases: CDC (Lei 8.078/1990), art. 39, V (vantagem manifestamente excessiva), art. 51, IV (cláusula abusiva) e art. 71 (constrangimento na cobrança: detenção de 3 meses a 1 ano e multa).
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'Perdeu a comanda');
const { ev, T, O, P, M, trav, etq } = B;
const OURO = '#D4AB67', VERM = '#c62f2f', VERDE = '#1f9d55', AMAR = '#b7791f', ROSA = '#ff3f9e', CIANO = '#35d6ff';
const cab = (clip, de, ate, x = {}) => ({ clip, de, ate, camada: 1, mascara: ['head', 'face'], ...x });
const fala = (de, ate, x = {}) => ({ clip: 'talk', de, ate, camada: 1, mascara: ['head', 'face'], ...x });
const fixo = (p, o, fov = 46) => ({ ...trav(p, o, p, o, fov), fixo: true });
const cart = (rotulo, manchete, cor, pos, de, ate, x = {}) => ({ tipo: 'cartao', rotulo, manchete, cor, pos, de, ate, largura: 0.8, tamanho: 1.2, ...x });

// ---------- lugar: bar de tijolo, de madrugada, luz rosa de um lado e azul do outro ----------
const BAR = (giro = 90, x = {}) => ({ lugar: 'warm_bar', lugarGiro: giro, luzRosto: 0.6, lugarBrilho: 0.8, lugarTom: { cor: '#ff8fd0', cor2: '#8fc4ff', sat: 0.3 }, ceuForca: 0.4, sol: 0.3, horario: 'noite', ...x });
const NEON = (x = []) => [O('lr', 'luz', [-1.5, 1.7, -1.2], { params: { cor: ROSA, forca: 3.4, alcance: 5 } }), O('la', 'luz', [1.6, 1.6, -1.4], { params: { cor: CIANO, forca: 2.6, alcance: 5 } }), ...x];
const BALCAO = (x = [], led = ROSA) => NEON([O('bal', 'balcao_bar', [0, 0, -1.55], { params: { largura: 4.4, led } }), ...x]);
const PLACA = (pos = [0.55, 2.05, -2.9], params = {}, x = {}) => O('pla', 'placa_neon', pos, { params: { largura: 0.95, altura: 1.0, ...params }, ...x });
const C = (z = 0.5, ly = 1.42, x = 0, fov = 46, y = 1.42) => fixo([x, y, z], [x, ly, -2.2], fov);

const BIA = { height: 0.98, top: { type: 'jaqueta', color: '#3d6ea6' }, bottom: { type: 'pants', color: '#1d1e26' }, tenis: true, shoes: '#f1eee6', hair: { style: 'chanel', color: '#3a1626' }, skin: '#d39a72', batom: '#c2304f', brinco: '#f0c64e' };
const GERENTE = { height: 1.04, barriga: 0.04, top: { type: 'terno', color: '#6e1a30', tie: '#15110f' }, bottom: { type: 'pants', color: '#1b1a20' }, shoes: '#111', hair: { style: 'topete', color: '#15110f' }, face: { mustache: true, facialHairColor: '#15110f' }, skin: '#e0ac86' };
const SEGUR = { height: 1.12, build: 1.24, top: { type: 'terno', color: '#17181d', tie: '#0c0c0f' }, bottom: { type: 'pants', color: '#17181d' }, shoes: '#0c0c0c', hair: { style: 'raspado', color: '#120c08' }, face: { sunglasses: true }, skin: '#5f3d2a' };
const mais = (id, sexo, B0) => (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P(id, sexo, pos, giro, { ...r, overrides: { ...B0, ...overrides } }); };
const bia = mais('bia', 'mulher', BIA), ger = mais('ger', 'homem', GERENTE), seg = mais('seg', 'homem', SEGUR);
const mao = (R, L = 'none') => ({ held: { R, L } });
const MESA = (z = -1.45, x = 0) => M('mesa', 'round_wooden_table_01', [x, 0, z], 0, 0.78);
const LANCHE = (z = -1.4, y = 0.79, t0 = null, x = {}) => [O('r1', 'refrigerante', [-0.24, y, z], { params: { e: 1.25 }, ...(t0 ? { aparece: t0[0] } : {}) }), O('r2', 'refrigerante', [-0.06, y, z + 0.06], { giro: 60, params: { e: 1.25 }, ...(t0 ? { aparece: t0[0] + 0.18 } : {}) }), O('bt', 'porcao_batata', [0.22, y, z], { params: { e: 1.35 }, ...(t0 ? { aparece: t0[1] } : {}) })];

// 1 — Perdeu a comanda?
T(0, (a, b) => ({
  ambiente: BAR(90), objetos: NEON([PLACA([0.0, 2.2, -2.3], { largura: 1.25, altura: 0.72, valor: '' })]),
  personagens: [bia([0, -1.75], 0, { acoes: [{ clip: 'maos_na_cabeca', de: -1, ate: b + 1, expressao: 'surprised' }] })],
  camera: C(0.8, 1.52, 0, 48),
}));
// 2 — Essa multa de trezentos reais não vale.
T('Essa multa', (a, b) => ({
  ambiente: BAR(90), objetos: BALCAO([PLACA([0, 1.86, -1.75], { largura: 1.0, altura: 1.08, carimbo: 'NÃO VALE', pisca: false }, { etapa: [[ev('não') - 0.05, 0], [ev('não') + 0.3, 1]] }), O('pil', 'pilha_comandas', [-0.42, 1.06, -1.35]), O('rf', 'refrigerante', [0.4, 1.06, -1.35])]),
  camera: C(0.75, 1.5),
  transicao: 'flash',
}));
// 3 — Uma da manhã.
T('Uma da', (a, b) => ({
  ambiente: BAR(45), objetos: NEON([O('rel', 'relogio_bar', [0, 1.72, -2.2], { etapa: [[a, 0], [ev('manhã.') + 0.1, 1]], params: { de: 0.9, ate: 1.0 } }), MESA(-1.35), ...LANCHE(-1.3)]),
  camera: C(0.45, 1.32),
}));
// 4 — A Bia procura no bolso,
T('A Bia procura', (a, b) => ({
  ambiente: BAR(90), objetos: NEON(),
  personagens: [bia([0, -1.95], 0, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'worried' }, { clip: 'mao_na_cintura', de: a + 0.1, ate: b + 1, camada: 1, mascara: ['armL', 'armR'] }, cab('look_around', a, b + 1, { expressao: 'worried' })] })],
  camera: C(0.4, 1.4),
  elementos: [etq('Bia · personagem fictícia', [0.5, 0.12], ev('Bia') - 0.05, b, OURO, 1.0)],
}));
// 5 — na bolsa,
T('na bolsa,', (a, b) => ({
  ambiente: BAR(90), objetos: NEON([MESA(-1.4), O('bol', 'bolsa_vazando', [0, 0.784, -1.2], { etapa: [[a, 0.12], [b, 1]] })]),
  personagens: [bia([0, -2.15], 0, { acoes: [{ clip: 'mao_no_rosto', de: a - 0.4, ate: b + 1, expressao: 'worried' }] })],
  camera: C(0.35, 1.12, 0, 46, 1.5),
}));
// 6 — debaixo da mesa.
T('debaixo da', (a, b) => ({
  ambiente: BAR(90), objetos: NEON([M('mesa', 'round_wooden_table_01', [0, 0, -1.72], 0, 0.86), O('lb', 'luz', [0, 0.6, -0.9], { params: { cor: '#ffd9b0', forca: 0.9, alcance: 2.4 } })]),
  personagens: [bia([0.3, -2.58], -8, { anim: { pos: [[a, [0.3, 0.06, -2.58]], [a + 0.4, [0.3, -0.4, -2.58]]], suave: true }, acoes: [{ clip: 'crouch', de: a - 2, ate: b + 2, passaDoFim: true, expressao: 'worried' }, cab('look_around', a + 0.3, b + 2, { expressao: 'worried' })] })],
  camera: fixo([0, 0.62, 0.45], [0, 0.72, -2.2], 41),
}));
// 7 — Sumiu.
T('Sumiu.', (a, b) => ({
  ambiente: BAR(225), objetos: NEON(),
  personagens: [bia([0, -1.7], 0, { acoes: [{ clip: 'shrug', de: a, ate: b + 1, expressao: 'surprised' }] })],
  camera: C(0.2, 1.46),
}));
// 8 — No caixa, a placa:
T('No caixa,', (a, b) => ({
  ambiente: BAR(225), objetos: BALCAO([PLACA([0.43, 2.1, -2.95], { largura: 0.8, altura: 0.58, valor: '' }), O('pil', 'pilha_comandas', [-0.62, 1.06, -1.5])]),
  personagens: [ger([-0.36, -2.15], 8, { acoes: [{ clip: 'point', de: ev('placa:') - 0.35, ate: b + 1, params: { side: 'L', dir: 'up' }, expressao: 'neutral' }] })],
  camera: C(0.65, 1.55),
}));
// 9 — perdeu a comanda, paga trezentos reais.
T('perdeu a comanda,', (a, b) => ({
  ambiente: BAR(225), objetos: BALCAO([PLACA([0, 1.86, -1.75], { largura: 1.0, altura: 1.08 }, { etapa: [[a - 0.5, 0], [ev('trezentos') + 0.25, 1]] }), O('pil', 'pilha_comandas', [-0.42, 1.06, -1.35]), O('rf', 'refrigerante', [0.4, 1.06, -1.35])]),
  camera: C(0.75, 1.5),
}));
// 10 — Ela tomou dois refrigerantes e comeu uma batata.
T('Ela tomou', (a, b) => ({
  ambiente: BAR(90), objetos: NEON([MESA(-1.35), ...LANCHE(-1.3, 0.79, [ev('dois') - 0.1, ev('comeu')])]),
  personagens: [bia([0, -2.1], 0, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'happy' }, { clip: 'dancar', de: a - 0.6, ate: b + 1, expressao: 'happy' }] })],
  camera: C(0.45, 1.28),
  elementos: [etq('2 refrigerantes + 1 batata', [0.5, 0.12], ev('batata.') - 0.1, b, VERDE, 1.1)],
}));
// 11 — E o gerente avisa:
T('E o gerente', (a, b) => ({
  ambiente: BAR(0), objetos: NEON(),
  personagens: [ger([0, -2.0], 0, { acoes: [{ clip: 'bracos_cruzados', de: a - 1, ate: b + 1, expressao: 'angry' }] })],
  camera: C(0.35, 1.48),
  elementos: [etq('gerente · personagem fictício', [0.5, 0.115], a + 0.1, b, OURO, 1.0)],
  transicao: 'flash',
}));
// 12 — "Sem pagar, daqui ninguém sai."
T('"Sem pagar,', (a, b) => ({
  ambiente: BAR(0), objetos: NEON(),
  personagens: [seg([0.36, -3.0], -6, { acoes: [{ clip: 'bracos_cruzados', de: a - 1, ate: b + 1 }] }), ger([-0.22, -1.95], 8, { acoes: [{ clip: 'dedo_em_riste', de: a - 0.3, ate: b + 1, expressao: 'angry' }, fala(a, b, { expressao: 'angry' })] })],
  camera: C(0.4, 1.5),
}));
// 13 — Quem tá errado nessa história?
T('Quem tá', (a, b) => ({
  ambiente: BAR(45), objetos: NEON(),
  personagens: [bia([-0.38, -2.35], 34, { acoes: [{ clip: 'mao_na_cintura', de: a - 1, ate: b + 1, expressao: 'worried' }] }), ger([0.4, -2.35], -34, { acoes: [{ clip: 'bracos_cruzados', de: a - 1, ate: b + 1, expressao: 'angry' }] })],
  camera: C(0.6, 1.52),
  elementos: [cart('A', 'A BIA', VERM, [0.27, 0.13], a + 0.1, b, { largura: 0.42, tamanho: 1.3 }), cart('B', 'O BAR', AMAR, [0.73, 0.13], a + 0.4, b, { largura: 0.42, tamanho: 1.3 })],
}));
// 14 — Primeiro, a placa.
T('Primeiro,', (a, b) => ({
  ambiente: BAR(225), objetos: NEON([PLACA([0.42, 1.86, -2.75], { largura: 0.86, altura: 0.94, numero: '1' })]),
  personagens: [bia([-0.4, -1.95], 10, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'surprised' }, { clip: 'point', de: a - 0.1, ate: b + 1, params: { side: 'L', dir: 'up' }, expressao: 'surprised' }] })],
  camera: C(0.75, 1.4),
  transicao: 'flash',
}));
// 15 — Quem tem que controlar o consumo é o bar, não você.
T('Quem tem que', (a, b) => ({
  ambiente: BAR(180), objetos: BALCAO([O('pil', 'pilha_comandas', [-0.32, 1.06, -1.5], { params: { n: 22 } }), O('cmd', 'comanda', [0.3, 1.2, -1.45], { giro: -14, params: { largura: 0.17, itens: ['2 refri', '1 batata'] } })]),
  personagens: [ger([0, -2.15], 0, { acoes: [{ clip: 'escrever', de: a - 1, ate: b + 1 }, cab('nod', ev('bar,') - 0.2, b + 1, { expressao: 'surprised' })] })],
  camera: C(0.35, 1.5),
  elementos: [cart('QUEM CONTROLA', 'O bar, não o cliente', AMAR, [0.5, 0.13], ev('é o bar') - 0.05, b, { largura: 0.78, tamanho: 1.2 })],
}));
// 16 — Cobrar multa por isso é prática abusiva,
T('Cobrar multa', (a, b) => ({
  ambiente: BAR(225), objetos: BALCAO([O('liv', 'livro_lei', [0, 1.06, -1.42], { giro: 0, anim: { pos: [[a, [0, 3.0, -1.42]], [a + 0.12, [0, 2.6, -1.42]], [a + 0.3, [0, 1.06, -1.42]], [a + 0.36, [0, 1.1, -1.42]], [a + 0.42, [0, 1.06, -1.42]]], suave: false }, params: { emPe: true, escala: 2.9, titulo: 'CÓDIGO DE\nDEFESA DO\nCONSUMIDOR', lombada: 'CDC', cor: '#1d4f7a' } })], CIANO),
  camera: C(0.55, 1.5),
  elementos: [cart('CDC · ARTS. 39, V, E 51, IV', 'Multa por comanda perdida é abusiva', VERM, [0.5, 0.13], ev('prática') - 0.1, b, { largura: 0.88, tamanho: 1.1 })],
}));
// 17 — e placa na parede não vira lei.
T('e placa na', (a, b) => { const q = ev('não vira') + 0.05; return ({
  ambiente: BAR(225), objetos: NEON([PLACA([0.16, 1.85, -2.4], { largura: 0.86, altura: 0.82, correntes: 0, pisca: false }, { anim: { pos: [[q, [0.16, 1.85, -2.4]], [q + 0.16, [0.15, 1.72, -2.4]], [q + 0.32, [0.17, 1.25, -2.3]], [q + 0.46, [0.24, 0.57, -2.2]], [q + 0.62, [0.26, 0.445, -2.17]], [q + 0.7, [0.26, 0.475, -2.17]], [q + 0.78, [0.26, 0.445, -2.17]]], giro: [[q - 0.3, 0], [q - 0.18, 9], [q, 13], [q + 0.46, 20], [q + 0.62, 0], [q + 0.7, -3], [q + 0.78, 0]], eixo: 'z', suave: false } })]),
  personagens: [bia([-0.5, -1.75], 22, { acoes: [cab('nod', a, b + 1, { expressao: 'happy' })] })],
  camera: C(0.95, 1.35, -0.08, 50),
}); });
// 18 — Segundo, a porta.
T('Segundo,', (a, b) => ({
  ambiente: BAR(0), objetos: NEON([O('n2', 'neon', [0, 2.35, -3.4], { params: { texto: 'SAÍDA', cor: '#4dff9a', largura: 1.2, altura: 0.42 } })]),
  personagens: [seg([0, -2.7], 0, { acoes: [{ clip: 'bracos_cruzados', de: a - 1, ate: b + 1 }] })],
  camera: C(0.6, 1.68),
  elementos: [etq('2 · a porta', [0.5, 0.115], a + 0.1, b, AMAR, 1.2)],
  transicao: 'flash',
}));
// 19 — Ameaçar ou segurar cliente pra cobrar pode ser crime:
T('Ameaçar ou', (a, b) => ({
  ambiente: BAR(0), objetos: NEON([O('n2', 'neon', [0, 2.35, -3.6], { params: { texto: 'SAÍDA', cor: '#4dff9a', largura: 1.2, altura: 0.42, luz: 0.6 } })]),
  personagens: [seg([0.47, -2.7], -34, { acoes: [{ clip: 'point', de: a - 0.2, ate: b + 1, params: { side: 'R', dir: 'front' } }] }), bia([-0.46, -2.3], 40, { acoes: [{ clip: 'maos_para_cima', de: a - 0.2, ate: b + 1, expressao: 'worried' }] })],
  camera: C(0.65, 1.55),
}));
// 20 — está no Código do Consumidor.
T('está no Código', (a, b) => ({
  ambiente: BAR(180), objetos: BALCAO([O('liv', 'livro_lei', [-0.2, 1.06, -1.42], { giro: 14, params: { emPe: true, escala: 2.3, titulo: 'CÓDIGO DE\nDEFESA DO\nCONSUMIDOR', lombada: 'CDC', cor: '#1d4f7a' } }), O('alg', 'algemas', [0.42, 1.07, -1.35], { giro: 20, params: { escala: 2.2 } })], CIANO),
  camera: C(0.45, 1.45),
  elementos: [cart('CDC · ART. 71', 'Detenção de 3 meses a 1 ano e multa', VERM, [0.5, 0.13], a + 0.1, b, { largura: 0.88, tamanho: 1.1 })],
}));
// 21 — Mas calma, que a Bia também não sai de graça.
T('Mas calma,', (a, b) => ({
  ambiente: BAR(45), objetos: NEON(),
  personagens: [bia([-0.55, -2.2], 70, { anim: { pos: [[a, [-0.55, 0, -2.2]], [ev('não sai'), [0.1, 0, -2.2]]], giro: [[ev('não sai') - 0.1, 0], [ev('não sai') + 0.25, -70]], suave: true }, acoes: [{ clip: 'espreitar', de: a - 0.5, ate: ev('não sai') + 0.1, expressao: 'worried' }, { clip: 'surprised', de: ev('não sai') + 0.1, ate: b + 1, expressao: 'surprised' }] })],
  camera: C(0.55, 1.36),
  transicao: 'flash',
}));
// 22 — O que ela consumiu, ela paga.
T('O que ela', (a, b) => ({
  ambiente: BAR(225), objetos: NEON(),
  personagens: [bia([-0.42, -2.15], 58, { overrides: mao('dinheiro'), acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'happy' }, { clip: 'entregar', de: ev('ela paga') - 0.5, ate: b + 1, expressao: 'happy' }] }), ger([0.44, -2.2], -52, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'happy' }, cab('nod', ev('ela paga'), b + 1, { expressao: 'happy' })] })],
  camera: C(0.6, 1.45),
  elementos: [etq('consumiu, pagou', [0.5, 0.12], ev('ela paga'), b, VERDE, 1.15)],
}));
// 23 — Dois refrigerantes e uma batata.
T('Dois refrigerantes', (a, b) => ({
  ambiente: BAR(90), objetos: NEON([MESA(-1.2), ...LANCHE(-1.15), O('cn', 'conta_bar', [0.0, 1.4, -1.55], { giro: -3, etapa: [[ev('Dois') + 0.1, 0], [ev('e uma'), 0.33], [ev('batata.') + 0.25, 0.66]], params: { altura: 0.62 } })]),
  camera: C(0.35, 1.22),
}));
// 24 — Nem um centavo a mais.
T('Nem um', (a, b) => ({
  ambiente: BAR(90), objetos: NEON([MESA(-1.2), ...LANCHE(-1.15), O('cn', 'conta_bar', [0.0, 1.5, -1.45], { giro: 3, etapa: [[a, 0.66], [ev('centavo'), 0.68], [ev('a mais') + 0.2, 1]], params: { altura: 0.74 } })]),
  camera: C(0.35, 1.24),
}));
// 25 — Já fizeram isso com você? Conta aqui.
T('Já fizeram', (a, b) => ({
  ambiente: BAR(45), objetos: NEON(),
  personagens: [bia([0, -1.85], 0, { acoes: [{ clip: 'point', de: a - 0.2, ate: ev('Conta') - 0.05, params: { side: 'R', dir: 'front' }, expressao: 'happy' }, { clip: 'mao_na_cintura', de: ev('Conta') - 0.05, ate: b + 1, expressao: 'happy' }] })],
  camera: C(0.35, 1.48),
  elementos: [etq('conta nos comentários', [0.5, 0.12], ev('Conta') - 0.05, b, ROSA, 1.1)],
}));
// 26 — E manda pro grupo do rolê.
T('E manda', (a, b) => ({
  ambiente: BAR(90), objetos: NEON([O('n1', 'neon', [0, 2.42, -3.3], { params: { texto: 'ROLÊ', cor: ROSA, largura: 1.6, altura: 0.6 } })]),
  personagens: [bia([0, -1.95], 0, { acoes: [{ clip: 'dancar', de: a - 1, ate: b + 1, expressao: 'laugh' }] }),
    P('am1', 'homem', [-0.62, -2.6], 14, { overrides: { height: 1.02, top: { type: 'camisa', color: '#e8b23a' }, bottom: { type: 'pants', color: '#26324a' }, hair: { style: 'afro', color: '#1a120d' }, skin: '#7a4c31' }, acoes: [{ clip: 'dancar', de: a - 1.4, ate: b + 1, expressao: 'happy' }] }),
    P('am2', 'mulher', [0.62, -2.6], -14, { overrides: { height: 0.96, top: { type: 'regata', color: '#2ca58d' }, bottom: { type: 'pants', color: '#3a2a52' }, hair: { style: 'long', color: '#b5762f' }, skin: '#efc3a0' }, acoes: [{ clip: 'dancar', de: a - 1.8, ate: b + 1, expressao: 'happy' }] })],
  camera: C(0.6, 1.5),
}));
B.montar();
