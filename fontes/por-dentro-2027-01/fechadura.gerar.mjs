// "Trocou a fechadura. Pode?" (18/01/2027) — fechadura por dentro: por que a chave da inquilina entra e não gira, e o que a lei deixa o dono fazer.
// Rita e o dono do imóvel são personagens fictícios. A peça mostra como funciona, nunca como abrir sem chave.
// Base: Lei 8.245/1991, arts. 5º (só ação de despejo), 22, II (uso pacífico) e 62, II (15 dias da citação para pagar e ficar); Código Penal, art. 345; TJMG, 9ª Câmara Cível, 1.0000.20.011772-9/004 (dona que trocou as fechaduras alegando inadimplência terá de indenizar o inquilino).
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'O aluguel atrasou e trocaram a fechadura');
const { ev, T, O, P, M, etq } = B;
const OURO = '#D4AB67', VERM = '#c0261c', AZUL = '#1f5fae', VERDE = '#1f8a55';
const tri = (...ch) => ({ tipo: 'trilho', chaves: ch.map(([t, pos, olha, fov]) => [t, { pos, olha, fov }]), fixo: true, deslocaY: 0 });
const par = (pos, olha, fov = 46) => ({ tipo: 'fixa', fixo: true, deslocaY: 0, pos, olha, fov });
const HALL = (giro = 45, x = {}) => ({ lugar: 'entrance_hall', lugarGiro: giro, luzRosto: 0.6, ...x });     // corredor da casa alugada
const RICA = (giro = 0, x = {}) => ({ lugar: 'combination_room', lugarGiro: giro, luzRosto: 0.55, ...x });   // casa do dono
const FORO = (giro = 90, x = {}) => ({ lugar: 'vestibule', lugarGiro: giro, luzRosto: 0.5, ...x });          // prédio público
const NEG = (x = {}) => ({ lugar: 'entrance_hall', lugarGiro: 45, lugarRaio: 14, sombraArea: 3, ...x });
const MUNDO = (ch = [[0, 1]]) => O('mundo', 'raiox_mundo', [0, 0.8, 0], { params: { raio: 6 }, canais: { raiox: ch } });
const FECH = (canais, params = {}) => O('f', 'fechadura_porta_raiox', [0, 0.8, 0], { params, canais });
const pino = (ancora, ponto, texto, de, ate, dx, dy, x = {}) => ({ tipo: 'pino', seco: true, ancora, ponto, texto, de, ate, dx, dy, ...x });
const cham = (rotulo, linhas, pos, de, ate, x = {}) => ({ tipo: 'chamada', seco: true, rotulo, linhas, pos, de, ate, ...x });
const cart = (rotulo, manchete, cor, pos, de, ate, x = {}) => ({ tipo: 'cartao', rotulo, manchete, cor, pos, de, ate, largura: 0.84, tamanho: 1.22, ...x });
const gente = (id, sexo, ov) => (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P(id, sexo, pos, giro, { ...r, overrides: { ...ov, ...overrides, held: { R: 'none', L: 'none', ...(overrides.held || {}) } } }); };
const RITA = gente('rit', 'mulher', { height: 0.96, top: { type: 'polo', color: '#2f8f7a' }, bottom: { type: 'pants', color: '#2c3140' }, tenis: true, shoes: '#efe9de', hair: { style: 'ondulado', color: '#3a2114' }, skin: '#c18a62', cracha: '#e9b03a' });
const DONO = gente('don', 'homem', { height: 1.0, build: 1.2, top: { type: 'social', color: '#8fb0d6' }, bottom: { type: 'pants', color: '#a78f6c' }, shoes: '#4a2f1d', hair: { style: 'sides', color: '#b9b6b0' }, face: { mustache: true, facialHairColor: '#b9b6b0', glasses: true, brow: '#8f8b85' }, skin: '#e0ac86' });

// 1 — O aluguel atrasou três meses.
T(0, (a, b) => ({
  ambiente: NEG({ lugarRaio: undefined }), objetos: [O('mesa', 'mesa_macro', [0, 0.8, 0]), FECH({ raiox: [[0, 0]] })],
  camera: tri([0, [-3.0, 2.35, 3.0], [-0.1, 1.95, 0], 38], [b, [-2.5, 2.2, 2.6], [-0.15, 1.95, 0.05], 38]),
  elementos: [cham('ALUGUEL ATRASADO', ['TROCOU A FECHADURA.', '*PODE?'], [0.5, 0.17], 0, b, { capa: true })],
}));
// 2 — O dono trocou a fechadura.
T('O dono trocou a', (a, b) => ({
  ambiente: HALL(315, { luzRosto: 0.15, lugarBrilho: 0.8 }), objetos: [M('cxf', 'metal_toolbox', [0.5, 0, -2.0], -25, 1.0)],
  personagens: [DONO([-0.12, -2.2], 14, { overrides: { held: { R: 'chave_fenda' } }, acoes: [{ clip: 'entregar', de: a - 0.5, ate: b + 1, expressao: 'smug' }] })],
  camera: par([0.05, 1.45, 0.45], [0, 1.28, -2.2]),
  elementos: [etq('O dono · personagem fictício', [0.5, 0.115], a, b, OURO, 1.0)],
}));
// 3 — Pode?
T('Pode?', (a, b) => ({
  ambiente: HALL(315, { luzRosto: 0.15, lugarBrilho: 0.8 }), personagens: [DONO([-0.43, -2.35], 40, { acoes: [{ clip: 'mao_na_cintura', de: a - 1, ate: b + 1, expressao: 'smug' }] }), RITA([0.42, -2.35], -40, { acoes: [{ clip: 'maos_na_cabeca', de: a - 0.6, ate: b + 1, expressao: 'shocked' }] })], objetos: [],
  camera: par([0, 1.45, 0.55], [0, 1.26, -2.3], 52),
  elementos: [cham('', ['*PODE?'], [0.5, 0.155], a, b)],
}));
// 4 — A Rita chega do trabalho,
T('A Rita chega', (a, b) => ({
  ambiente: HALL(135), objetos: [],
  personagens: [RITA([-0.25, -3.2], 8, { overrides: { held: { R: 'none', L: 'pasta' } }, movimentos: [{ tipo: 'andar', de: a, ate: b, para: [0.02, -2.0] }], acoes: [{ clip: 'walk', de: a - 0.5, ate: b + 1, expressao: 'happy' }] })],
  camera: par([0, 1.45, 0.5], [0, 1.25, -2.4]),
  elementos: [etq('Rita · personagem fictícia', [0.5, 0.115], a + 0.1, b, OURO, 1.0)], transicao: 'flash',
}));
// 5 — põe a chave, e a porta não abre.
T('põe a chave,', (a, b) => ({
  ambiente: HALL(45), objetos: [],
  personagens: [RITA([0, -2.25], 0, { overrides: { held: { R: 'chave' } }, acoes: [{ clip: 'pagar', de: a - 0.4, ate: ev('não abre') }, { clip: 'shrug', de: ev('não abre'), ate: b + 1, expressao: 'worried' }] })],
  camera: tri([a, [0.12, 1.45, 0.55], [0, 1.28, -2.25], 46], [b, [0.05, 1.45, 0.3], [0, 1.3, -2.25], 46]),
}));
// 6 — Olha por dentro.
T('Olha por', (a, b) => ({
  ambiente: NEG(), objetos: [O('mesa', 'mesa_macro', [0, 0.8, 0]), MUNDO([[a, 0], [b - 0.1, 1]]), FECH({ raiox: [[a, 0], [b, 1]], gira: [[0, 1]] })],
  camera: tri([a, [-3.0, 2.3, 2.9], [0, 1.85, 0], 38], [b, [-2.4, 2.2, 2.7], [0, 1.75, 0.15], 38]), transicao: 'flash',
}));
// 7 — A chave certa empurra cada pino até a mesma linha,
T('A chave certa', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), FECH({ raiox: [[0, 1]], chave: [[a + 0.3, 0], [b - 0.7, 1]], gira: [[0, 1]] })],
  camera: tri([a, [-1.35, 1.8, 2.5], [-0.35, 1.36, 0], 36], [b, [-0.75, 1.68, 1.8], [-0.34, 1.4, 0], 36]),
  elementos: [pino('f', 'pinos', 'PINOS', ev('pino') - 0.2, b, -0.1, -0.24), cham('CHAVE CERTA', ['PINOS NA *LINHA'].map((x) => x.replace('*', '')), [0.5, 0.155], ev('mesma'), b, { tamanho: 0.8, tom: 'ok' })],
}));
// 8 — e o miolo gira.
T('e o miolo', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), FECH({ raiox: [[0, 1]], chave: [[0, 1]], gira: [[a, 1], [b - 0.1, 0]] })],
  camera: tri([a, [-1.5, 1.85, 2.6], [0, 1.46, 0.1], 36], [b, [-1.2, 1.85, 2.6], [0.06, 1.5, 0.15], 36]),
  elementos: [pino('f', 'lingueta', 'A TRANCA RECOLHE', ev('gira') - 0.1, b, 0.0, -0.2, { tom: 'ok' })],
}));
// 9 — O dono trocou o miolo.
T('O dono trocou o', (a, b) => ({
  ambiente: RICA(45), objetos: [O('mio', 'miolo_solto', [0.27, 1.0, -1.75], { escala: 0.52, anim: { pos: [[a, [0.27, 1.9, -1.75]], [a + 0.28, [0.27, 1.0, -1.75]], [a + 0.36, [0.27, 1.06, -1.75]], [a + 0.46, [0.27, 1.0, -1.75]]] }, giro: -32, canais: { gira: [[a + 0.5, 0], [b, 0.5]] } })],
  personagens: [DONO([-0.36, -2.4], 18, { overrides: { held: { R: 'chave_fenda' } }, acoes: [{ clip: 'oferecer', de: a - 0.5, ate: b + 1, expressao: 'smug' }] })],
  camera: par([0, 1.45, 0.4], [0, 1.28, -2.2], 46),
  elementos: [cham('MIOLO', ['*NOVO'], [0.5, 0.155], a + 0.15, b)],
}));
// 10 — A chave dela entra,
const VELHA = (ch) => FECH({ raiox: [[0, 1]], errada: [[0, 1]], ...ch }, { trancada: true });
T('A chave dela', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VELHA({ chave: [[a, 0], [b, 1]] })],
  camera: tri([a, [-1.7, 1.85, 2.4], [-0.5, 1.36, 0], 36], [b, [-1.25, 1.76, 2.1], [-0.42, 1.38, 0], 36]),
  elementos: [pino('f', 'chave', 'CHAVE DA RITA', a + 0.25, b, 0.12, -0.16)], transicao: 'flash',
}));
// 11 — mas os pinos param no lugar errado.
T('mas os pinos', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VELHA({ chave: [[0, 1]] })],
  camera: tri([a, [-1.0, 1.7, 1.9], [-0.36, 1.38, 0], 36], [b, [-0.6, 1.62, 1.35], [-0.34, 1.42, 0], 36]),
  elementos: [pino('f', 'pinos', 'FORA DA LINHA', ev('errado') - 0.5, b, -0.02, -0.24, { tom: 'alerta' })],
}));
// 12 — Travou.
T('Travou.', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VELHA({ chave: [[0, 1]], gira: [[a, 0], [a + 0.14, 0.07], [a + 0.3, 0], [a + 0.44, 0.07], [a + 0.6, 0]] })],
  camera: par([-1.25, 1.8, 2.3], [-0.22, 1.4, 0.05], 36),
  elementos: [cham('A CHAVE NÃO GIRA', ['*TRAVOU'], [0.5, 0.155], a, b, { tom: 'alerta' })],
}));
// 13 — Ele diz: a casa é minha, e ela não paga.
T('Ele diz:', (a, b) => ({
  ambiente: RICA(0), objetos: [],
  personagens: [DONO([0, -2.3], 0, { acoes: [{ clip: 'dedo_em_riste', de: a - 0.6, ate: b + 1, expressao: 'angry' }, { clip: 'talk', de: a, ate: b, camada: 1, mascara: ['head'] }] })],
  camera: tri([a, [0.12, 1.48, 0.5], [0, 1.36, -2.3], 46], [b, [0.04, 1.47, 0.2], [0, 1.38, -2.3], 46]),
}));
// 14 — Na dívida, ele tem razão.
T('Na dívida,', (a, b) => ({
  ambiente: RICA(0), objetos: [O('fo', 'folha', [0, 1.13, -1.75], { params: { tipo: 'checklist', titulo: 'ELE TEM RAZÃO?', itens: ['Na dívida', 'Na fechadura'], xis: [1], altura: 0.95, prancheta: true }, etapa: [[ev('tem razão') - 0.1, 0], [ev('tem razão') + 0.45, 0.5], [ev('não.') - 0.15, 0.5], [ev('não.') + 0.3, 1]] })],
  camera: tri([a, [0.3, 1.5, 0.75], [0, 1.4, -1.75], 40], [b, [0.08, 1.48, 0.4], [0, 1.42, -1.75], 40]),
}));
// 15 — Pra tirar inquilino, a lei só dá um caminho:
T('Pra tirar', (a, b) => ({
  ambiente: FORO(135), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74), O('liv', 'livro_lei', [0, 0.75, -1.7], { giro: -6, params: { emPe: true, escala: 3.1, titulo: 'LEI DO\nINQUILINATO', lombada: 'LEI 8.245', cor: '#1f4a63' }, anim: { pos: [[a, [0, 2.4, -1.7]], [a + 0.2, [0, 0.75, -1.7]], [a + 0.27, [0, 0.79, -1.7]], [a + 0.35, [0, 0.75, -1.7]]] } })],
  camera: tri([a, [0.25, 1.45, 0.75], [0, 1.03, -1.7], 42], [b, [0.05, 1.42, 0.5], [0, 1.03, -1.7], 42]),
  elementos: [cart('LEI 8.245/1991 · ART. 5º', 'Só um caminho', AZUL, [0.5, 0.13], ev('só dá') - 0.1, b)], transicao: 'flash',
}));
// 16 — a ação de despejo.
T('a ação', (a, b) => ({
  ambiente: FORO(90), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74), O('mar', 'martelo_juiz', [0, 0.75, -1.7], { giro: 20, params: { escala: 3 }, etapa: [[a, 0], [ev('despejo.') + 0.1, 1]] })],
  camera: tri([a, [0.3, 1.6, 0.6], [0, 1.12, -1.7], 42], [b, [0.1, 1.55, 0.35], [0, 1.14, -1.7], 42]),
  elementos: [cham('AÇÃO DE', ['*DESPEJO'], [0.5, 0.155], a + 0.1, b)],
}));
// 17 — Trocar a fechadura na marra
T('Trocar a', (a, b) => ({
  ambiente: HALL(315, { luzRosto: 0.15, lugarBrilho: 0.8 }), objetos: [M('cxf', 'metal_toolbox', [-0.52, 0, -2.0], 25, 1.0)],
  personagens: [DONO([0.24, -2.25], -14, { overrides: { held: { R: 'hammer' } }, acoes: [{ clip: 'martelar', de: a - 0.3, ate: b + 1, expressao: 'angry' }] })],
  camera: par([0, 1.45, 0.55], [0, 1.27, -2.2], 48),
  elementos: [cham('', ['NA *MARRA'].map((x) => x.replace('*', '')), [0.5, 0.155], ev('marra') - 0.1, b, { tom: 'alerta' })],
}));
// 18 — é fazer justiça com as próprias mãos.
T('é fazer', (a, b) => ({
  ambiente: HALL(315, { luzRosto: 0.15, lugarBrilho: 0.8 }), objetos: [],
  personagens: [DONO([0, -2.2], 0, { acoes: [{ clip: 'mao_na_cintura', de: a - 0.6, ate: b + 1, expressao: 'angry' }] })],
  camera: tri([a, [0, 1.45, 0.3], [0, 1.36, -2.2], 46], [b, [0, 1.46, 0.0], [0, 1.4, -2.2], 46]),
  elementos: [cham('JUSTIÇA COM AS', ['*PRÓPRIAS MÃOS'], [0.5, 0.155], ev('justiça') - 0.1, b, { tamanho: 0.8 })],
}));
// 19 — Está no Código Penal, é crime,
T('Está no', (a, b) => ({
  ambiente: FORO(180), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74), O('liv', 'livro_lei', [0, 0.75, -1.7], { giro: 6, params: { emPe: true, escala: 3.1, titulo: 'CÓDIGO\nPENAL', lombada: 'CÓDIGO PENAL', cor: '#7a1f24' }, anim: { pos: [[a, [0, 2.4, -1.7]], [a + 0.2, [0, 0.75, -1.7]], [a + 0.27, [0, 0.79, -1.7]], [a + 0.35, [0, 0.75, -1.7]]] } })],
  camera: tri([a, [-0.25, 1.45, 0.75], [0, 1.0, -1.7], 42], [b, [-0.05, 1.42, 0.5], [0, 1.0, -1.7], 42]),
  elementos: [cart('CÓDIGO PENAL · ART. 345', 'Exercício arbitrário das próprias razões', VERM, [0.5, 0.135], ev('Código') - 0.1, b, { largura: 0.88, tamanho: 1.1 })], transicao: 'flash',
}));
// 20 — e ainda pode virar indenização.
T('e ainda', (a, b) => ({
  ambiente: FORO(180), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74), O('din', 'pilha_dinheiro', [0, 0.75, -1.7], { giro: 24, params: { colunas: 1, fileiras: 2, camadas: 2 }, etapa: [[a, 0], [ev('indenização.') + 0.2, 1]] })],
  camera: tri([a, [0.25, 1.6, 0.4], [0, 1.14, -1.7], 42], [b, [0.05, 1.55, 0.15], [0, 1.16, -1.7], 42]),
  elementos: [cart('TJMG · 9ª CÂMARA CÍVEL', 'Trocou a fechadura e terá de indenizar', AZUL, [0.5, 0.135], a + 0.2, b, { largura: 0.88, tamanho: 1.1 })],
}));
// 21 — E a Rita? Continua devendo.
T('E a Rita?', (a, b) => ({
  ambiente: HALL(45), objetos: [],
  personagens: [RITA([0, -2.2], 0, { overrides: { held: { R: 'papel' } }, acoes: [{ clip: 'shrug', de: a - 0.2, ate: ev('Continua') }, { clip: 'ler_prancheta', de: ev('Continua') - 0.1, ate: b + 1, expressao: 'worried' }] })],
  camera: tri([a, [0.1, 1.46, 0.5], [0, 1.32, -2.2], 46], [b, [0.03, 1.46, 0.2], [0, 1.34, -2.2], 46]),
  elementos: [cham('', ['CONTINUA', '*DEVENDO'], [0.5, 0.155], ev('Continua') - 0.05, b)], transicao: 'flash',
}));
// 22 — No despejo por falta de pagamento, ela tem quinze dias,
T('No despejo', (a, b) => ({
  ambiente: HALL(135), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74), O('cal', 'calendario', [0, 0.77, -1.75], { params: { titulo: '15 DIAS', dias: 30, comeca: 1, de: 1, ate: 15, modo: 'pinta', cor: '#1f8a55', largura: 0.62 }, etapa: [[ev('ela tem') - 0.1, 0], [ev('dias,') + 0.35, 1]] })],
  camera: tri([a, [0.35, 1.4, 0.7], [0, 0.88, -1.75], 46], [b, [0.05, 1.36, 0.6], [0, 0.88, -1.75], 46]),
  elementos: [cart('LEI 8.245/1991 · ART. 62, II', '15 dias depois da citação', AZUL, [0.5, 0.125], ev('quinze') - 0.15, b)],
}));
// 23 — depois de citada, pra pagar tudo e ficar.
T('depois de', (a, b) => ({
  ambiente: HALL(45), objetos: [],
  personagens: [RITA([0, -2.2], 0, { overrides: { held: { R: 'dinheiro' } }, acoes: [{ clip: 'idle', de: a - 0.5, ate: ev('pagar') - 0.2, expressao: 'happy' }, { clip: 'pagar', de: ev('pagar') - 0.2, ate: b + 1, expressao: 'laugh' }] })],
  camera: tri([a, [0.1, 1.46, 0.55], [0, 1.3, -2.2], 46], [b, [0.03, 1.46, 0.3], [0, 1.32, -2.2], 46]),
  elementos: [cham('PAGA TUDO', ['*E FICA'], [0.5, 0.155], ev('pagar') - 0.05, b, { tom: 'ok' })],
}));
// 24 — Quem tá mais errado: quem não paga, ou quem troca a fechadura?
T('Quem tá', (a, b) => ({
  ambiente: HALL(315, { luzRosto: 0.15, lugarBrilho: 0.8 }), objetos: [],
  personagens: [RITA([-0.42, -2.35], 20, { acoes: [{ clip: 'bracos_cruzados', de: a - 1, ate: b + 1, expressao: 'worried' }] }), DONO([0.42, -2.4], -20, { acoes: [{ clip: 'mao_na_cintura', de: a - 1, ate: b + 1, expressao: 'angry' }] })],
  camera: par([0, 1.46, 0.55], [0, 1.24, -2.35], 52),
  elementos: [cart('A', 'Quem não paga', AZUL, [0.265, 0.135], ev('quem não') - 0.05, b, { largura: 0.45, tamanho: 1.0 }), cart('B', 'Quem trocou', VERM, [0.735, 0.135], ev('quem troca') - 0.05, b, { largura: 0.45, tamanho: 1.0 })], transicao: 'flash',
}));
B.montar();
