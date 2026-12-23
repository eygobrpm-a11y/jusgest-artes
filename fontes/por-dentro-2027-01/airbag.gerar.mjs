// "A explosão guardada no seu volante" (22/01/2027) — airbag por dentro, recall e a decisão do STJ sobre quem não atendeu o chamado.
// Marta, o mecânico e o representante da fábrica são personagens fictícios; o carro, a fábrica e o documento não têm marca nem formato real.
// Base: CTB, art. 131, §§ 4º e 5º (recall não atendido em 1 ano vai para o documento; depois disso, só licencia com o conserto); CDC, art. 10, § 1º, e art. 12;
// STJ, REsp 1.010.392/RJ, 3ª Turma, j. 24/03/2008 (não atender ao recall não afasta o dever de indenizar); REsp 2.193.748/RJ, 4ª Turma, j. 17/11/2026 (airbag que não abriu: dever de indenizar mantido, valor reduzido por culpa concorrente; vai só na legenda); NHTSA e Senacon sobre os insufladores que se degradam com tempo, calor e umidade.
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'O airbag por dentro');
const { ev, T, O, P, M, etq } = B;
const OURO = '#D4AB67', VERM = '#c0261c', AZUL = '#1f5fae', VERDE = '#1f8a55';
const tri = (...ch) => ({ tipo: 'trilho', chaves: ch.map(([t, pos, olha, fov]) => [t, { pos, olha, fov }]), fixo: true, deslocaY: 0 });
const L = (nome) => (giro = 0, x = {}) => ({ lugar: nome, lugarGiro: giro, luzRosto: 0.5, ...x });
const CASA = L('kiara_interior'), PATIO = L('mall_parking_lot'), GAR = L('parking_garage'), OFIC = L('auto_service'), ESCR = L('reading_room');
const NEG = (x = {}) => ({ lugar: 'courtyard', lugarGiro: 0, lugarRaio: 14, sombraArea: 3, ...x });
const MUNDO = (ch = [[0, 1]]) => O('mundo', 'raiox_mundo', [0, 0, 0], { params: { raio: 6 }, canais: { raiox: ch } });
const obj = (id, asset, padrao) => (canais = {}, x = {}) => { const { pos = [0, 0, 0], ...r } = x; return O(id, asset, pos, { ...r, canais: { ...padrao, ...canais } }); };
const z0 = [[0, 0]], z1 = [[0, 1]];
const VOL = obj('v', 'volante_airbag', { raiox: z1, sinal: z0, risco: z0, bolsa: z0, explode: z0, rasga: z0 });
const CAP = obj('c', 'insuflador_raiox', { faisca: z0, queima: z0, gas: z0, umido: z0, calor: z0, racha: z0 });
const CAR = obj('k', 'carro_airbag', { raiox: z1, sinal: z0, bolsa: z0, risco: z0 });
const pino = (ancora, ponto, texto, de, ate, dx, dy, x = {}) => ({ tipo: 'pino', seco: true, ancora, ponto, texto, de, ate, dx, dy, ...x });
const cham = (rotulo, linhas, pos, de, ate, x = {}) => ({ tipo: 'chamada', seco: true, rotulo, linhas, pos, de, ate, ...x });
const med = (rotulo, valores, unidade, casas, de, ate, x = {}) => ({ tipo: 'medidor', seco: true, rotulo, valores, unidade, casas, pos: [0.5, 0.15], tamanho: 1.25, de, ate, ...x });
const cart = (rotulo, manchete, cor, pos, de, ate, x = {}) => ({ tipo: 'cartao', rotulo, manchete, cor, pos, de, ate, largura: 0.86, tamanho: 1.12, ...x });
const gente = (id, sexo, ov) => (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P(id, sexo, pos, giro, { ...r, overrides: { ...ov, ...overrides, held: { R: 'none', L: 'none', ...(overrides.held || {}) } } }); };
const MAR = gente('mar', 'mulher', { height: 0.96, top: { type: 'camisa', color: '#e0a72e' }, bottom: { type: 'pants', color: '#2f4a6b' }, tenis: true, shoes: '#efe9de', hair: { style: 'ondulado', color: '#4a2a18' }, skin: '#d9a47c' });
const MEC = gente('mec', 'homem', { height: 1.03, build: 1.12, top: { type: 'camisa', color: '#2f5f8f' }, bottom: { type: 'pants', color: '#27405c' }, shoes: '#1f1712', hair: { style: 'short', color: '#201510' }, hat: { type: 'cap', color: '#b8322a' }, face: { mustache: true, facialHairColor: '#201510' }, skin: '#c89068' });
const FAB = gente('fab', 'homem', { height: 1.02, top: { type: 'terno', color: '#2a3140' }, bottom: { type: 'pants', color: '#2a3140' }, shoes: '#15110e', hair: { style: 'short', color: '#8d8a84' }, face: { glasses: true, brow: '#7d7a74' }, skin: '#e2b08c' });
const giraD = (a, b, v0, v1) => [[a, v0, 'linear'], [b, v1, 'linear']];

// 1 — Tem uma pequena explosão
T(0, (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VOL({ raiox: [[0, 0], [0.25, 0], [b, 1]], explode: [[0, 0.0], [b - 0.5, 0], [b, 0.12]], risco: [[0.5, 0], [b, 0.6]], gira: [[0, 0.5], [0.9, 0]] })],
  camera: tri([0, [-1.8, 1.15, 4.9], [0, 0.76, 0], 38], [b, [-1.7, 1.15, 4.4], [0.05, 0.78, 0.1], 38]),
  elementos: [cham('TEM UMA', ['*EXPLOSÃO', 'NO SEU VOLANTE'], [0.5, 0.115], 0, b, { capa: true, tamanho: 0.76 })],
}));
// 2 — guardada dentro do seu volante.
T('guardada', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VOL({ explode: [[a, 0.12], [b - 0.45, 1]], risco: [[a, 0.6], [b, 1]] })],
  camera: tri([a, [-1.7, 1.15, 4.4], [0.05, 0.78, 0.1], 38], [b, [-2.9, 1.35, 3.55], [0.08, 0.76, 0.35], 38]),
  elementos: [pino('v', 'capsula', 'CÁPSULA DE GÁS', a + 0.7, b, -0.06, -0.2, { tom: 'ruim' })],
}));
// 3 — E ela foi feita pra salvar você.
T('E ela foi', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VOL({ raiox: z0, bolsa: [[a, 0], [a + 0.15, 0.02], [b - 0.35, 1]] })],
  camera: tri([a, [-2.8, 1.25, 4.1], [0.05, 0.74, 0.2], 40], [b, [-3.4, 1.25, 4.6], [0.05, 0.76, 0.25], 40]),
  elementos: [cham('FEITA PARA', ['*SALVAR VOCÊ'], [0.5, 0.13], ev('salvar') - 0.1, b, { tom: 'ok', tamanho: 0.8 })], transicao: 'flash',
}));
// 4 — Na batida,
T('Na batida,', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), { ...CAR({}), anim: { pos: [[a, [0, 0, -3.4], 'linear'], [b - 0.12, [0, 0, -0.62], 'linear'], [b, [0, 0, -0.66]]] } }, M('ba', 'concrete_road_barrier', [0, 0, 1.85], 0, 0.82)],
  camera: tri([a, [6.6, 2.3, 7.4], [0, 0.35, -0.2], 40], [b, [6.0, 2.1, 6.9], [0, 0.4, 0.2], 40]), transicao: 'flash',
}));
// 5 — o sensor manda o sinal.
T('o sensor', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CAR({ sinal: [[a, 0], [ev('manda') - 0.1, 0.02], [b - 0.1, 1, 'linear']] }, { pos: [0, 0, -0.66] }), M('ba', 'concrete_road_barrier', [0, 0, 1.85], 0, 0.82)],
  camera: tri([a, [3.4, 1.9, 4.3], [0.1, 0.4, 0.75], 42], [b, [3.3, 1.9, 2.7], [0.25, 0.55, 0.0], 42]),
  elementos: [pino('k', 'sensor', 'SENSOR', a + 0.05, ev('sinal.') - 0.1, 0.02, -0.2)],
}));
// 6 — Uma carga queima,
T('Uma carga', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CAP({ faisca: [[a, 0], [a + 0.18, 1], [b, 0.5]], queima: [[a + 0.3, 0], [b, 0.45, 'linear']] })],
  camera: tri([a, [-0.35, 1.0, 4.2], [0, 0.42, 0], 38], [b, [-0.15, 0.95, 3.6], [0, 0.46, 0], 38]),
  elementos: [pino('c', 'carga', 'CARGA', a + 0.1, b, 0.02, -0.2)], transicao: 'flash',
}));
// 7 — vira gás,
T('vira gás,', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CAP({ faisca: [[a, 0.5], [b, 0]], queima: [[a, 0.45], [b, 0.95, 'linear']], gas: giraD(a, b, 0.25, 0.95) })],
  camera: tri([a, [-0.15, 0.95, 3.6], [0, 0.46, 0], 38], [b, [0.3, 1.05, 4.4], [0, 0.44, 0], 38]),
  elementos: [cham('', ['*VIRA GÁS'], [0.5, 0.13], a + 0.1, b, { tamanho: 0.8 })],
}));
// 8 — e a bolsa enche num piscar de olhos.
T('e a bolsa', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VOL({ raiox: z0, bolsa: [[a, 0], [a + 0.35, 0.02], [ev('piscar') - 0.1, 1], [ev('piscar') + 0.12, 0.96], [b, 1]] })],
  camera: tri([a, [4.5, 1.15, 3.0], [0, 0.76, 0.25], 40], [b, [4.7, 1.15, 3.5], [0, 0.76, 0.3], 40]),
  elementos: [cham('ENCHE NUM', ['*PISCAR DE OLHOS'], [0.5, 0.13], ev('piscar') - 0.1, b, { tamanho: 0.74 })],
}));
// 9 — Só que milhões de carros
T('Só que milhões', (a, b) => ({
  ambiente: NEG({ lugarRaio: 30, sombraArea: 6 }), objetos: [O('mundo', 'raiox_mundo', [0, 0, -6], { params: { raio: 16 }, canais: { raiox: z1 } }), O('fr', 'frota_raiox', [0, 0, 0], { canais: { acende: [[a + 0.15, 0], [b + 0.1, 1]] } })],
  camera: tri([a, [-0.6, 4.2, 10.5], [0, -0.7, -5], 46], [b, [0.4, 5.0, 11.5], [0, -0.8, -6], 46]), transicao: 'flash',
  elementos: [cham('', ['*MILHÕES', 'DE CARROS'], [0.5, 0.14], ev('milhões') - 0.05, b, { tom: 'ruim', tamanho: 0.84 })], transicao: 'flash',
}));
// 10 — saíram de fábrica com essa peça defeituosa.
T('saíram de', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VOL({ explode: [[a, 0.3], [a + 0.9, 1]], risco: [[a, 0], [ev('peça') - 0.1, 0], [ev('peça') + 0.15, 1], [ev('defeituosa.'), 0.45], [b, 1]] })],
  camera: tri([a, [-2.7, 1.45, 3.7], [0.05, 0.76, 0.35], 38], [b, [-2.4, 1.35, 2.8], [0.05, 0.86, 0.35], 38]),
  elementos: [pino('v', 'capsula', 'PEÇA DEFEITUOSA', ev('peça') - 0.05, b, -0.04, -0.21, { tom: 'ruim' })],
}));
// 11 — Com o tempo, o calor e a umidade,
T('Com o tempo,', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CAP({ umido: [[a, 0], [b, 0.55, 'linear']], calor: [[ev('calor') - 0.2, 0], [ev('calor') + 0.3, 1], [b, 0.4]] })],
  camera: tri([a, [-0.6, 1.0, 4.0], [0, 0.44, 0], 38], [b, [-0.3, 0.95, 3.3], [-0.05, 0.5, 0], 38]),
  elementos: [cham('A CARGA SOFRE COM', ['*TEMPO'], [0.5, 0.13], ev('tempo,') - 0.05, ev('calor') - 0.1, { tamanho: 0.8 }), cham('A CARGA SOFRE COM', ['*CALOR'], [0.5, 0.13], ev('calor') - 0.08, ev('umidade,') - 0.1, { tamanho: 0.8, tom: 'ruim' }), cham('A CARGA SOFRE COM', ['*UMIDADE'], [0.5, 0.13], ev('umidade,') - 0.08, b, { tamanho: 0.8 })], transicao: 'flash',
}));
// 12 — a carga estraga.
T('a carga estraga.', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CAP({ umido: [[a, 0.55], [b, 1, 'linear']], calor: [[0, 0.4]] })],
  camera: tri([a, [-0.75, 0.95, 1.9], [-0.42, 0.58, 0], 38], [b, [-0.6, 0.9, 1.6], [-0.42, 0.6, 0], 38]),
  elementos: [cham('A CARGA', ['*ESTRAGA'], [0.5, 0.13], ev('estraga.') - 0.1, b, { tamanho: 0.8, tom: 'ruim' })],
}));
// 13 — Aí, na batida, o metal estoura,
T('Aí, na batida,', (a, b) => { const k = ev('estoura,'); return ({
  ambiente: NEG(), objetos: [MUNDO(), CAP({ umido: z1, faisca: [[ev('metal') - 0.35, 0], [ev('metal') - 0.1, 1], [k - 0.02, 1], [k, 0]], queima: [[ev('metal') - 0.25, 0], [k - 0.02, 0.5, 'linear']], racha: [[k - 0.02, 0], [k + 0.9, 0.85, 'linear'], [Math.max(b, k + 1), 1, 'linear']] })],
  camera: tri([a, [-0.4, 1.0, 3.8], [0, 0.46, 0], 38], [k, [-0.4, 1.05, 4.3], [0, 0.55, 0], 40], [b, [-0.4, 1.1, 4.7], [0, 0.6, 0], 40]),
  elementos: [cham('O METAL', ['*ESTOURA'], [0.5, 0.13], k - 0.02, b, { tamanho: 0.84, tom: 'ruim' })],
}); });
// 14 — e joga estilhaço em quem está na frente.
T('e joga', (a, b) => { const k = ev('estilhaço'); return ({
  ambiente: NEG(), objetos: [MUNDO(), VOL({ raiox: z0, bolsa: [[0, 0.98]], rasga: [[k - 0.1, 0], [k + 0.4, 1]] }, { pos: [0, 0.48, -0.6], escala: 0.4 }), O('bc', 'banco_motorista', [0, 0, 0.75], { giro: 180 }), O('es', 'estilhacos', [0, 0.92, -0.32], { params: { alcance: 1.3, abertura: 0.24, n: 20, escala: 1.5 }, canais: { voa: [[k - 0.1, 0], [k + 0.55, 1, 'linear']] } })],
  camera: tri([a, [5.9, 1.4, 0.9], [0, 0.72, 0.22], 40], [b, [5.4, 1.45, -0.3], [0, 0.74, 0.24], 40]),
  elementos: [pino('bc', 'cabeca', 'QUEM DIRIGE', k + 0.4, b, 0.0, -0.14, { tom: 'ruim' })],
}); });
// 15 — Por isso existe o recall.
T('Por isso', (a, b) => ({
  ambiente: OFIC(90), objetos: [VOL({ raiox: z0 }, { pos: [0.44, 0.3, -2.4], escala: 0.52, giro: -22, params: { pe: true } })],
  personagens: [MEC([-0.42, -2.25], 24, { acoes: [{ clip: 'oferecer', params: { side: 'L' }, de: a - 0.5, ate: b + 1, expressao: 'forward' }] })],
  camera: tri([a, [0.05, 1.5, 0.95], [0.03, 1.24, -2.2], 50], [b, [0, 1.48, 0.75], [0.03, 1.26, -2.2], 50]),
  elementos: [cham('CONSERTO CHAMADO PELA FÁBRICA', ['*RECALL'], [0.5, 0.13], ev('recall.') - 0.25, b, { tamanho: 0.84 })], transicao: 'flash',
}));
// 16 — A Marta recebeu o aviso,
T('A Marta', (a, b) => ({
  ambiente: CASA(0), objetos: [],
  personagens: [MAR([0.06, -2.25], 4, { overrides: { held: { R: 'aviso:AVISO DE_RECALL:8' } }, acoes: [{ clip: 'pagar', de: a - 0.6, ate: b + 1, expressao: 'surprised' }] })],
  camera: tri([a, [0.2, 1.48, 0.6], [0, 1.28, -2.2], 46], [b, [0.05, 1.45, 0.25], [0, 1.32, -2.2], 46]),
  elementos: [etq('Marta · personagem fictícia', [0.5, 0.115], a + 0.05, b, OURO, 1.0)],
}));
// 17 — e deixou pra depois.
T('e deixou', (a, b) => ({
  ambiente: CASA(270), objetos: [],
  personagens: [MAR([0, -2.25], -6, { acoes: [{ clip: 'shrug', de: a - 0.1, ate: b + 1, expressao: 'happy' }] })],
  camera: tri([a, [-0.12, 1.46, 0.5], [0, 1.3, -2.2], 46], [b, [0, 1.46, 0.15], [0, 1.33, -2.2], 46]),
  elementos: [cham('DEIXOU PARA', ['*DEPOIS'], [0.5, 0.13], ev('depois.') - 0.25, b, { tamanho: 0.84 })],
}));
// 18 — Dois anos depois,
T('Dois anos', (a, b) => ({
  ambiente: GAR(270), objetos: [O('cc', 'carro_hatch_v3', [0.1, 0, -4.4], { giro: 32, params: { cor: '#e4e6e8' } })],
  camera: tri([a, [-0.4, 1.5, 1.2], [0, 0.95, -4.2], 46], [b, [0, 1.45, 0.7], [0, 0.95, -4.2], 46]),
  elementos: [med('DEPOIS DO AVISO', [[a, 1], [a + 0.85, 24]], 'meses', 0, a, b)], transicao: 'flash',
}));
// 19 — foi licenciar o carro. Travou.
T('foi licenciar', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('ce', 'celular_recall', [0, 0.1, 0], { giro: -8, canais: { mostra: [[ev('Travou.') - 0.35, 0], [ev('Travou.') + 0.3, 1]] } })],
  camera: tri([a, [-0.9, 0.95, 4.5], [0, 0.56, 0], 38], [b, [-0.3, 0.95, 4.1], [0, 0.56, 0], 38]),
}));
// 20 — Recall esquecido por mais de um ano entra no documento,
T('Recall esquecido', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('dv', 'doc_veiculo', [0, 0.3, 0], { giro: 8, canais: { anota: [[ev('entra') - 0.1, 0], [ev('documento,'), 1]], ok: z0 } })],
  camera: tri([a, [0.9, 1.15, 5.0], [0, 0.6, 0], 38], [b, [0.2, 1.1, 4.6], [0, 0.62, 0], 38]), transicao: 'flash',
  elementos: [cart('CTB · ART. 131, § 4º', 'Recall ignorado vai para o documento', VERM, [0.5, 0.125], ev('mais') - 0.1, b)], transicao: 'flash',
}));
// 21 — e o licenciamento só sai com o conserto feito.
T('e o licenciamento', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), VOL({ explode: [[a, 1], [ev('conserto') - 0.1, 1], [b - 0.3, 0]], risco: [[a, 1], [ev('só') - 0.1, 1], [ev('sai') + 0.2, 0]], raiox: [[a, 1], [b - 0.6, 1], [b, 0]] })],
  camera: tri([a, [-3.3, 1.35, 4.2], [0.08, 0.86, 0.35], 38], [b, [-1.9, 1.15, 5.0], [0, 0.84, 0], 38]),
  elementos: [cart('CTB · ART. 131, § 5º', 'Só licencia com o recall feito', AZUL, [0.5, 0.125], a + 0.15, b)],
}));
// 22 — Que é de graça.
T('Que é de', (a, b) => ({
  ambiente: OFIC(90), objetos: [],
  personagens: [MEC([-0.44, -2.3], 40, { acoes: [{ clip: 'talk', de: a - 0.4, ate: b + 1, expressao: 'happy' }] }), MAR([0.44, -2.3], -36, { acoes: [{ clip: 'cheer', de: ev('graça.') - 0.25, ate: b + 1, expressao: 'happy' }] })],
  camera: tri([a, [0, 1.48, 0.95], [0.03, 1.26, -2.3], 50], [b, [0, 1.46, 0.8], [0.03, 1.28, -2.3], 50]),
  elementos: [cham('O CONSERTO É', ['*DE GRAÇA'], [0.5, 0.13], ev('graça.') - 0.3, b, { tamanho: 0.84, tom: 'ok' })],
}));
// 23 — E se o airbag tivesse estourado antes?
T('E se o', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CAR({ risco: [[a, 0], [a + 0.4, 1], [a + 0.7, 0.25], [a + 1.0, 1], [a + 1.3, 0.25], [a + 1.6, 1], [b, 0.4]] })],
  camera: tri([a, [3.6, 1.9, 2.6], [0.2, 0.5, 0.2], 42], [b, [2.3, 1.6, 2.0], [0.3, 0.6, 0.3], 42]), transicao: 'flash',
  elementos: [cham('E SE TIVESSE', ['*ESTOURADO ANTES?'], [0.5, 0.13], ev('estourado') - 0.2, b, { tamanho: 0.74, tom: 'ruim' })], transicao: 'flash',
}));
// 24 — A fábrica ia dizer: eu avisei.
T('A fábrica ia', (a, b) => ({
  ambiente: ESCR(0), objetos: [],
  personagens: [FAB([0, -2.25], 4, { acoes: [{ clip: 'talk', de: a - 0.3, ate: ev('avisei.') - 0.4, expressao: 'forward' }, { clip: 'dedo_em_riste', de: ev('avisei.') - 0.4, ate: b + 1, expressao: 'forward' }] })],
  camera: tri([a, [0.15, 1.46, 0.5], [0, 1.32, -2.2], 46], [b, [0, 1.46, 0.15], [0, 1.34, -2.2], 46]),
  elementos: [etq('A fábrica · personagem fictício', [0.5, 0.115], a + 0.05, ev('avisei.') - 0.35, OURO, 1.0), cham('', ['“EU *AVISEI”'].map((x) => x.replace('*', '')), [0.5, 0.13], ev('avisei.') - 0.3, b, { tamanho: 0.84 })],
}));
// 25 — Só que o STJ já decidiu:
T('Só que o STJ', (a, b) => ({
  ambiente: ESCR(90, { luzRosto: 0.12 }), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.8], 0, 0.74), O('mar2', 'martelo_juiz', [0, 0.76, -1.8], { giro: 30, params: { escala: 2.6 }, etapa: [[a, 0], [ev('decidiu:') + 0.12, 1]] })],
  camera: tri([a, [-0.45, 1.4, 0.35], [0, 0.98, -1.8], 44], [b, [-0.2, 1.35, 0.05], [0, 0.98, -1.8], 44]),
  elementos: [cart('STJ · REsp 1.010.392/RJ', 'Recall não atendido', AZUL, [0.5, 0.125], ev('STJ') - 0.05, b)], transicao: 'flash',
}));
// 26 — não levar o carro no recall
T('não levar', (a, b) => ({
  ambiente: PATIO(0), objetos: [O('cc', 'carro_hatch_v3', [0.75, 0, -4.3], { giro: 24, params: { cor: '#e4e6e8' } })],
  personagens: [MAR([-0.27, -2.3], 12, { overrides: { held: { R: 'aviso:AVISO DE_RECALL:-6' } }, acoes: [{ clip: 'pagar', de: a - 0.6, ate: b + 1, expressao: 'worried' }, { clip: 'shake_head', de: a - 0.2, ate: b + 1, camada: 1, mascara: ['head'] }] })],
  camera: tri([a, [0.1, 1.5, 0.7], [0.0, 1.22, -2.4], 48], [b, [0, 1.48, 0.45], [0.0, 1.24, -2.4], 48]),
  elementos: [cham('E SE O DONO', ['*NÃO LEVAR?'], [0.5, 0.13], a + 0.05, b, { tamanho: 0.8 })],
}));
// 27 — não livra a fábrica de indenizar.
T('não livra', (a, b) => ({
  ambiente: ESCR(0), objetos: [],
  personagens: [FAB([0, -2.3], 0, { acoes: [{ clip: 'mao_no_rosto', de: a - 0.1, ate: b + 1, expressao: 'worried' }] })],
  camera: tri([a, [-0.12, 1.46, 0.5], [0, 1.3, -2.2], 46], [b, [0, 1.46, 0.15], [0, 1.33, -2.2], 46]),
  elementos: [cart('STJ · 3ª TURMA · 2008', 'Faltar ao recall não livra a fábrica', AZUL, [0.5, 0.125], a + 0.05, b)],
}));
// 28 — Você já consultou a placa do seu?
T('Você já', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('ce', 'celular_recall', [0, 0.1, 0], { giro: 8, params: { modo: 'consulta' }, canais: { mostra: [[a, 0], [a + 0.6, 0.55, 'linear'], [a + 1.0, 1, 'linear']] } })],
  camera: tri([a, [0.8, 0.95, 4.5], [0, 0.56, 0], 38], [b, [0.3, 0.95, 4.1], [0, 0.56, 0], 38]), transicao: 'flash',
}));
// 29 — Manda pra quem tem carro.
T('Manda pra', (a, b) => ({
  ambiente: PATIO(270), objetos: [O('cc', 'carro_hatch_v3', [0.98, 0, -4.5], { giro: 24, params: { cor: '#e4e6e8' } })],
  personagens: [MAR([-0.16, -2.3], 6, { overrides: { held: { R: 'celular' } }, acoes: [{ clip: 'olhar_celular', de: a - 0.5, ate: b + 1, expressao: 'happy' }, { clip: 'idle', de: ev('tem') - 0.1, ate: b + 1, camada: 1, mascara: ['head'], expressao: 'happy' }] })],
  camera: tri([a, [0.1, 1.48, 0.7], [0.02, 1.26, -2.4], 48], [b, [0, 1.46, 0.4], [0.0, 1.28, -2.4], 48]),
  elementos: [cham('MANDA PARA', ['*QUEM TEM CARRO'], [0.5, 0.13], a + 0.1, b, { tamanho: 0.76 })],
}));
B.montar();
