// "Podem cortar a sua luz?" (20/01/2027) — medidor de energia por dentro e as três regras do STJ para o corte por fraude.
// Célia e o técnico são personagens fictícios. A "garra vermelha" é símbolo de adulteração: o vídeo não ensina como se frauda.
// Base: STJ, Tema 699 (REsp 1.412.433/RS, 1ª Seção, rel. min. Herman Benjamin, j. 25/04/2018): corte por fraude só com contraditório e ampla defesa, aviso prévio, consumo dos 90 dias anteriores à constatação e corte em até 90 dias do vencimento.
// ANEEL, Resolução 1.000/2021, art. 591 (15 dias do termo para pedir perícia); STJ, Informativo 907 (medidor adulterado: estelionato).
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'O medidor de luz por dentro');
const { ev, T, O, P, M, etq } = B;
const OURO = '#D4AB67', VERM = '#c0261c', AZUL = '#1f5fae', VERDE = '#1f8a55';
const tri = (...ch) => ({ tipo: 'trilho', chaves: ch.map(([t, pos, olha, fov]) => [t, { pos, olha, fov }]), fixo: true, deslocaY: 0 });
const par = (pos, olha, fov = 46) => ({ tipo: 'fixa', fixo: true, deslocaY: 0, pos, olha, fov });
const QUINTAL = (giro = 315, x = {}) => ({ lugar: 'courtyard', lugarGiro: giro, luzRosto: 0.5, ...x });
const SALA = (giro = 0, x = {}) => ({ lugar: 'wooden_lounge', lugarGiro: giro, luzRosto: 0.5, ...x });
const OFIC = (giro = 0, x = {}) => ({ lugar: 'workshop', lugarGiro: giro, luzRosto: 0.4, ...x });
// const FORO = (giro = 90, x = {}) => ({ lugar: 'vestibule', lugarGiro: giro, luzRosto: 0.5, ...x });
const NEG = (x = {}) => ({ lugar: 'courtyard', lugarGiro: 0, lugarRaio: 14, sombraArea: 3, ...x });
const MUNDO = (ch = [[0, 1]]) => O('mundo', 'raiox_mundo', [0, 0, 0], { params: { raio: 6 }, canais: { raiox: ch } });
const MED = (canais, x = {}) => O('m', 'medidor_raiox', [0, 0, 0], { canais: { raiox: [[0, 1]], lacre: [[0, 0]], tampa: [[0, 0]], freio: [[0, 0]], campo: [[0, 0]], corrente: [[0, 0]], ...canais }, ...x });
const POSTE = (pos, canais, x = {}) => O('mp', 'medidor_raiox', pos, { escala: 0.5, params: { poste: true }, canais: { raiox: [[0, 0]], lacre: [[0, 0]], tampa: [[0, 0]], freio: [[0, 0]], campo: [[0, 0]], corrente: [[0, 0]], ...canais }, ...x });
const FIO = (canais, x = {}) => O('f', 'fio_luz', [0, 0, 0], { canais: { luz: [[0, 1]], alicate: [[0, 0]], fecha: [[0, 0]], corta: [[0, 0]], r1: [[0, 0]], r2: [[0, 0]], r3: [[0, 0]], ...canais }, ...x });
const pino = (ancora, ponto, texto, de, ate, dx, dy, x = {}) => ({ tipo: 'pino', seco: true, ancora, ponto, texto, de, ate, dx, dy, ...x });
const cham = (rotulo, linhas, pos, de, ate, x = {}) => ({ tipo: 'chamada', seco: true, rotulo, linhas, pos, de, ate, ...x });
const med = (rotulo, valores, unidade, casas, de, ate, x = {}) => ({ tipo: 'medidor', seco: true, rotulo, valores, unidade, casas, pos: [0.5, 0.165], tamanho: 1.3, de, ate, ...x });
const passo = (n, texto, de, ate) => ({ tipo: 'etapas', seco: true, rotulo: 'REGRA', n, total: 3, texto, pos: [0.5, 0.165], de, ate });
const cart = (rotulo, manchete, cor, pos, de, ate, x = {}) => ({ tipo: 'cartao', rotulo, manchete, cor, pos, de, ate, largura: 0.86, tamanho: 1.12, ...x });
const gente = (id, sexo, ov) => (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P(id, sexo, pos, giro, { ...r, overrides: { ...ov, ...overrides, held: { R: 'none', L: 'none', ...(overrides.held || {}) } } }); };
const CEL = gente('cel', 'mulher', { height: 0.93, build: 1.1, top: { type: 'social', color: '#c9574a' }, bottom: { type: 'pants', color: '#34435a' }, shoes: '#5a3a28', hair: { style: 'bun', color: '#9a948c' }, face: { glasses: true, brow: '#7d776f' }, skin: '#b07a52' });
const TEC = gente('tec', 'homem', { height: 1.03, top: { type: 'camisa', color: '#5f7488' }, bottom: { type: 'pants', color: '#2d3642' }, shoes: '#2a1d14', hair: { style: 'short', color: '#2a1c13' }, hat: { type: 'hardhat', color: '#e9e6dc' }, refletivo: '#d9df62', skin: '#d6a27c' });
const giraD = (a, b, v0, v1) => [[a, v0, 'linear'], [b, v1, 'linear']];

// 1 — Disseram que você mexeu no medidor.
T(0, (a, b) => ({
  ambiente: QUINTAL(315), objetos: [POSTE([0, 0.7, -1.8], { corrente: giraD(0, b, 0.01, 0.3), disco: giraD(0, b, 0, 1.1), leitura: giraD(0, b, 0, 0.8) })],
  camera: tri([0, [-0.75, 1.65, 0.35], [0, 1.52, -1.8], 44], [b, [-0.4, 1.55, 0.0], [0, 1.5, -1.8], 44]),
  elementos: [cham('DISSERAM QUE VOCÊ', ['MEXEU NO', '*MEDIDOR'], [0.5, 0.17], 0, b, { capa: true })],
}));
// 2 — Podem cortar a sua luz?
T('Podem cortar', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), FIO({ luz: [[a, 1], [b - 0.45, 1], [b - 0.38, 0.25], [b - 0.3, 1], [b - 0.2, 0.35], [b - 0.1, 0.9]], pulso: giraD(a, b, 0.01, 0.5), alicate: [[a, 0.15], [a + 0.5, 1]], fecha: [[a + 0.5, 0], [b, 0.8]] })],
  camera: tri([a, [-0.4, 1.5, 5.6], [0.05, 1.22, 0], 36], [b, [0, 1.4, 5.0], [0.05, 1.27, 0], 36]),
  elementos: [cham('', ['*PODEM CORTAR?'], [0.5, 0.1], a + 0.15, b, { tamanho: 0.72 })],
}));
// 3 — Primeiro, olha por dentro.
T('Primeiro,', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO([[a, 0], [a + 0.7, 1]]), MED({ raiox: [[a + 0.25, 0], [b - 0.15, 1]], corrente: giraD(a, b, 0.01, 0.25), disco: giraD(a, b, 0, 0.9) })],
  camera: tri([a, [-1.1, 1.9, 3.7], [0, 1.22, 0], 36], [b, [-0.75, 1.85, 3.1], [0, 1.25, 0], 36]), transicao: 'flash',
}));
// 4 — A corrente passa pela bobina,
T('A corrente', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), MED({ corrente: giraD(a, b, 0.05, 0.6) })],
  camera: tri([a, [-1.1, 1.35, 2.2], [-0.05, 0.98, 0], 36], [b, [-0.6, 1.5, 1.8], [-0.03, 1.16, 0], 36]),
  elementos: [pino('m', 'fio', 'CORRENTE', a + 0.15, ev('pela') - 0.1, 0.0, -0.3), pino('m', 'bobina2', 'BOBINA', ev('pela'), b, -0.05, -0.24)],
}));
// 5 — cria um campo magnético,
T('cria um', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), MED({ corrente: giraD(a, b, 0.6, 0.85), campo: [[a, 0], [a + 0.6, 1]] })],
  camera: tri([a, [-0.6, 1.5, 1.8], [-0.03, 1.3, 0], 36], [b, [-0.35, 1.55, 1.75], [0, 1.32, 0], 36]),
  elementos: [pino('m', 'campo', 'CAMPO MAGNÉTICO', ev('campo') - 0.15, b, 0.03, -0.14)],
}));
// 6 — e faz este disco girar.
T('e faz este', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), MED({ corrente: giraD(a, b, 0.85, 1.2), campo: [[0, 1]], disco: [[a, 0], [a + 0.35, 0], [b, 1.15, 'linear']] })],
  camera: tri([a, [-0.2, 1.95, 1.75], [0, 1.27, 0], 36], [b, [0.25, 1.95, 1.5], [0, 1.27, 0], 36]),
  elementos: [pino('m', 'disco', 'DISCO', ev('disco') - 0.15, b, -0.12, -0.2)],
}));
// 7 — Cada volta empurra os números da sua conta.
T('Cada volta', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), MED({ corrente: giraD(a, b, 0.2, 0.7), campo: [[0, 0.6]], disco: giraD(a, b, 0.15, 3.2), leitura: giraD(a, b, 2.0, 6.0) })],
  camera: tri([a, [0.5, 1.85, 1.75], [0, 1.5, 0], 36], [b, [0.1, 1.8, 1.45], [0, 1.6, 0], 36]),
  elementos: [cham('CADA VOLTA', ['VAI PARA A *CONTA'].map((x) => x.replace('*', '')), [0.5, 0.115], ev('conta.') - 0.2, b, { tamanho: 0.8 })],
}));
// 8 — Quem freia o disco paga menos do que gasta.
T('Quem freia', (a, b) => { const f = ev('disco', 1) || a + 0.6; void f; const k = a + 0.75; return ({
  ambiente: NEG(), objetos: [MUNDO(), MED({ corrente: giraD(a, b, 0.2, 0.8), campo: [[0, 0.6]], freio: [[a + 0.1, 0], [k, 1]], disco: [[a, 0], [k - 0.1, 0.8, 'linear'], [k + 0.5, 1.0], [b, 1.12, 'linear']], leitura: [[a, 6], [k, 6.9, 'linear'], [b, 7.0, 'linear']] })],
  camera: tri([a, [-0.55, 1.9, 2.1], [-0.05, 1.38, 0], 36], [b, [-0.35, 1.85, 1.85], [-0.03, 1.4, 0], 36]),
  elementos: [pino('m', 'freio', 'DISCO FREADO', k, b, 0.1, -0.17, { tom: 'ruim' })],
}); });
// 9 — Isso é fraude.
T('Isso é', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), MED({ corrente: giraD(a, b, 0.8, 1.05), campo: [[0, 0.6]], freio: [[0, 1]], disco: giraD(a, b, 0.12, 0.16), leitura: [[0, 7]] })],
  camera: tri([a, [-0.75, 1.75, 1.45], [-0.16, 1.2, 0.05], 36], [b, [-0.6, 1.7, 1.2], [-0.14, 1.2, 0.05], 36]),
  elementos: [cham('ISSO É', ['*FRAUDE'], [0.5, 0.155], a + 0.05, b, { tom: 'ruim' })],
}));
// 10 — Na casa da Célia, o técnico abriu a tampa e anotou:
T('Na casa', (a, b) => ({
  ambiente: QUINTAL(315), objetos: [POSTE([0.36, 0.55, -2.2], { tampa: [[ev('abriu') - 0.2, 0], [ev('tampa') + 0.4, 1]], disco: giraD(a, b, 0, 1.0), lacre: [[0, 0.62]] })],
  personagens: [TEC([-0.42, -2.0], 28, { overrides: { held: { L: 'clipboard', R: 'caneta' } }, acoes: [{ clip: 'read_clipboard', de: a - 0.5, ate: b + 1 }] })],
  camera: tri([a, [0, 1.5, 0.75], [0, 1.24, -2.1], 48], [b, [0.05, 1.5, 0.5], [0, 1.26, -2.1], 48]),
  elementos: [etq('O técnico · personagem fictício', [0.5, 0.115], a + 0.1, b, OURO, 1.0)], transicao: 'flash',
}));
// 11 — lacre rompido.
T('lacre rompido.', (a, b) => ({
  ambiente: QUINTAL(315), objetos: [POSTE([0, 0.55, -1.6], { lacre: [[a, 0.52], [b, 0.8]], tampa: [[0, 1]] })],
  camera: tri([a, [0.3, 1.2, -0.75], [0.12, 1.08, -1.55], 38], [b, [0.24, 1.15, -0.9], [0.13, 1.06, -1.55], 38]),
  elementos: [cham('TERMO DE INSPEÇÃO', ['*LACRE ROMPIDO'], [0.5, 0.155], a + 0.05, b, { tom: 'ruim', tamanho: 0.9 })],
}));
// 12 — Semanas depois, chegou uma conta de seis mil reais,
T('Semanas depois,', (a, b) => ({
  ambiente: SALA(0), objetos: [],
  personagens: [CEL([0, -2.2], 6, { overrides: { held: { L: 'papel' } }, acoes: [{ clip: 'ler_prancheta', de: a - 0.6, ate: b + 1, expressao: 'surprised' }] })],
  camera: tri([a, [0.2, 1.48, 0.6], [0, 1.28, -2.2], 46], [b, [0.05, 1.45, 0.15], [0, 1.32, -2.2], 46]),
  elementos: [etq('Célia · personagem fictícia', [0.5, 0.115], a + 0.1, ev('uma', 1) - 0.25, OURO, 1.0), med('CONTA COBRADA', [[ev('uma', 1) - 0.15, 0], [ev('seis') + 0.1, 6000]], 'reais', 0, ev('uma', 1) - 0.2, b)], transicao: 'flash',
}));
// 13 — e a ameaça de corte.
T('e a ameaça', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), FIO({ luz: [[a, 1], [b - 0.5, 1], [b - 0.42, 0.3], [b - 0.34, 1], [b - 0.2, 0.4], [b, 0.8]], pulso: giraD(a, b, 0.01, 0.8), alicate: [[a, 0], [a + 0.7, 1]], fecha: [[a + 0.7, 0], [b, 0.75]] })],
  camera: tri([a, [0.7, 1.35, 5.2], [0.08, 1.25, 0], 36], [b, [0.35, 1.3, 4.7], [0.05, 1.3, 0], 36]),
  elementos: [cham('AVISO DE', ['*CORTE'], [0.5, 0.1], ev('corte.') - 0.15, b, { tom: 'ruim', tamanho: 0.8 })],
}));
// 14 — Ela jura que não mexeu. E agora?
T('Ela jura', (a, b) => ({
  ambiente: SALA(180), objetos: [],
  personagens: [CEL([0, -2.2], 0, { acoes: [{ clip: 'shake_head', de: a - 0.3, ate: ev('E agora?', 0) || b - 0.7, expressao: 'worried' }, { clip: 'shrug', de: b - 0.75, ate: b + 1, expressao: 'worried' }] })],
  camera: tri([a, [-0.12, 1.46, 0.5], [0, 1.32, -2.2], 46], [b, [0, 1.46, 0.1], [0, 1.34, -2.2], 46]),
}));
// 15 — O STJ já decidiu:
T('O STJ', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('mar', 'martelo_juiz', [0, 0.7, 0], { giro: 24, params: { escala: 7 }, etapa: [[a, 0], [ev('decidiu:') + 0.15, 1]] })],
  camera: tri([a, [-0.9, 1.5, 4.6], [0, 1.2, 0], 40], [b, [-0.5, 1.4, 4.0], [0, 1.22, 0], 40]),
  elementos: [cart('STJ · TEMA 699', 'Corte de luz por fraude no medidor', AZUL, [0.5, 0.135], ev('STJ') - 0.05, b)], transicao: 'flash',
}));
// 16 — por fraude no medidor, a companhia só pode cortar se cumprir três regras.
T('por fraude', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), FIO({ pulso: giraD(a, b, 0.01, 1.6), alicate: [[a, 0], [ev('companhia') + 0.4, 1], [ev('três') - 0.1, 1], [ev('três') + 0.3, 0.9]], fecha: [[ev('companhia') + 0.4, 0], [ev('cortar', 1) || a + 2.4, 0.4], [ev('três'), 0]], r1: [[ev('três') - 0.25, 0], [ev('três') + 0.1, 1]], r2: [[ev('três') + 0.05, 0], [ev('três') + 0.4, 1]], r3: [[ev('regras.') - 0.05, 0], [ev('regras.') + 0.3, 1]] })],
  camera: tri([a, [-0.6, 1.5, 5.6], [0.05, 1.18, 0], 36], [b, [0, 1.35, 5.0], [0.03, 1.17, 0], 36]),
  elementos: [cham('PARA CORTAR,', ['*TRÊS REGRAS'], [0.5, 0.085], ev('três') - 0.1, b, { tamanho: 0.68 })],
}));
// 17 — Um: defesa.
T('Um:', (a, b) => ({
  ambiente: SALA(0), objetos: [],
  personagens: [CEL([0, -2.2], 0, { acoes: [{ clip: 'dedo_em_riste', de: a - 0.2, ate: b + 1, expressao: 'forward' }] })],
  camera: tri([a, [0.12, 1.46, 0.5], [0, 1.32, -2.2], 46], [b, [0.04, 1.46, 0.2], [0, 1.34, -2.2], 46]),
  elementos: [passo(1, 'Direito de defesa', a + 0.1, b)], transicao: 'flash',
}));
// 18 — A Célia tem quinze dias, depois do termo de inspeção,
T('A Célia tem', (a, b) => ({
  ambiente: QUINTAL(135, { luzRosto: 0.12 }), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74), O('fo', 'folha', [0, 0.77, -1.75], { params: { tipo: 'checklist', titulo: 'TERMO DE INSPEÇÃO', itens: ['Lacre rompido', 'Data', 'Assinatura'], altura: 0.62, prancheta: true }, etapa: [[a + 0.2, 0], [ev('termo') + 0.3, 1]] })],
  camera: tri([a, [0.35, 1.4, 0.6], [0, 0.88, -1.75], 46], [b, [0.1, 1.36, 0.45], [0, 0.88, -1.75], 46]),
  elementos: [med('ANEEL · RESOLUÇÃO 1.000/2021', [[ev('quinze') - 0.25, 0], [ev('dias,') + 0.15, 15]], 'dias', 0, ev('quinze') - 0.35, b, { pos: [0.5, 0.14], tamanho: 1.15 })],
}));
// 19 — pra pedir perícia no medidor.
T('pra pedir', (a, b) => ({
  ambiente: OFIC(0), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74), O('mp', 'medidor_raiox', [0, 0.56, -1.75], { escala: 0.4, params: { fios: false }, giro: -14, canais: { raiox: [[a + 0.2, 0], [b - 0.1, 1]], lacre: [[0, 0.62]], tampa: [[0, 0]], freio: [[0, 0]], campo: [[0, 0]], corrente: [[0, 0]], disco: giraD(a, b, 0, 0.6) } })],
  camera: tri([a, [-0.35, 1.45, 0.3], [0, 0.97, -1.75], 42], [b, [0.1, 1.4, 0.1], [0, 0.98, -1.75], 42]),
  elementos: [cham('ELA PODE PEDIR', ['*PERÍCIA'], [0.5, 0.155], ev('perícia') - 0.15, b)],
}));
// 20 — Dois: aviso antes.
T('Dois:', (a, b) => ({
  ambiente: QUINTAL(135), objetos: [],
  personagens: [TEC([-0.56, -2.35], 62, { overrides: { held: { R: 'aviso:AVISO_DE CORTE:-60' } }, acoes: [{ clip: 'pagar', de: a - 0.3, ate: b + 1 }] }), CEL([0.54, -2.5], -38, { acoes: [{ clip: 'surprised', de: ev('aviso') - 0.2, ate: b + 1, expressao: 'surprised' }] })],
  camera: par([0, 1.46, 0.6], [0, 1.26, -2.3], 52),
  elementos: [passo(2, 'Aviso antes do corte', a + 0.1, b)], transicao: 'flash',
}));
// 21 — E o corte só vale pelo consumo dos noventa dias anteriores à descoberta.
T('E o corte', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('ba', 'barras_consumo', [0, 0.64, 0], { canais: { cresce: [[a, 0], [ev('consumo') + 0.1, 1]], foco: [[ev('noventa') - 0.2, 0], [ev('dias', 2) || ev('noventa') + 0.5, 1]] } })],
  camera: tri([a, [-0.9, 1.5, 4.4], [0, 0.72, 0], 38], [ev('noventa'), [-0.4, 1.45, 4.2], [0, 0.72, 0], 38], [b, [0.25, 1.4, 3.6], [0.12, 0.76, 0], 38]),
  elementos: [passo(2, 'Só 90 dias de consumo', a + 0.1, b)],
}));
// 22 — Três: prazo.
T('Três:', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('am', 'ampulheta', [0, 0.5, 0], { canais: { areia: [[a, 0], [b, 0.12, 'linear']] } })],
  camera: tri([a, [-0.8, 1.45, 5.0], [0, 0.84, 0], 38], [b, [-0.4, 1.4, 4.8], [0, 0.84, 0], 38]),
  elementos: [passo(3, 'Prazo para cortar', a + 0.1, b)], transicao: 'flash',
}));
// 23 — Passou noventa dias do vencimento e não cortou?
T('Passou noventa', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('am', 'ampulheta', [0, 0.5, 0], { canais: { areia: [[a, 0.12], [b - 0.35, 1, 'linear']] } })],
  camera: tri([a, [-0.4, 1.4, 4.8], [0, 0.84, 0], 38], [b, [0.4, 1.35, 4.7], [0, 0.84, 0], 38]),
  elementos: [med('DESDE O VENCIMENTO', [[a, 0], [ev('vencimento') + 0.5, 90]], 'dias', 0, a, b, { pos: [0.5, 0.14], tamanho: 1.2 })],
}));
// 24 — Não corta mais por essa dívida.
T('Não corta', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), FIO({ pulso: giraD(a, b, 0.01, 0.9), alicate: [[a, 1], [a + 0.3, 1], [a + 1.2, 0]], fecha: [[a, 0.5], [a + 0.3, 0]] })],
  camera: tri([a, [0.25, 1.35, 4.8], [0.05, 1.28, 0], 36], [b, [-0.1, 1.4, 5.2], [0, 1.26, 0], 36]),
  elementos: [cham('POR ESSA DÍVIDA', ['*NÃO CORTA MAIS'], [0.5, 0.1], ev('mais') - 0.15, b, { tamanho: 0.8, tom: 'ok' })],
}));
// 25 — O resto, a companhia cobra na Justiça.
T('O resto,', (a, b) => ({
  ambiente: SALA(0, { luzRosto: 0.12 }), objetos: [M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74), O('fo', 'folha', [0, 0.77, -1.75], { params: { tipo: 'checklist', titulo: 'AÇÃO DE COBRANÇA', itens: ['Dívida antiga', 'Defesa', 'Sentença'], altura: 0.62, prancheta: true }, etapa: [[a + 0.1, 0], [ev('Justiça.') + 0.2, 1]] })],
  camera: tri([a, [-0.35, 1.4, 0.6], [0, 0.88, -1.75], 46], [b, [-0.05, 1.36, 0.45], [0, 0.88, -1.75], 46]),
  elementos: [cham('O RESTO', ['VAI PARA A *JUSTIÇA'].map((x) => x.replace('*', '')), [0.5, 0.14], ev('cobra'), b, { tamanho: 0.8 })],
}));
// 26 — Com a luz acesa.
T('Com a luz', (a, b) => ({
  ambiente: SALA(180), objetos: [O('pe', 'pendente', [0.62, 3.7, -2.7], { params: { fio: 1.75, forca: 2.6 } })],
  personagens: [CEL([-0.14, -2.2], 6, { acoes: [{ clip: 'cheer', de: a - 0.2, ate: b + 1, expressao: 'happy' }] })],
  camera: tri([a, [0.05, 1.46, 0.75], [0.05, 1.36, -2.2], 46], [b, [0.05, 1.46, 0.45], [0.05, 1.38, -2.2], 46]),
}));
// 27 — Agora, se a fraude foi dela, a conta é dela.
T('Agora, se', (a, b) => ({
  ambiente: QUINTAL(315), objetos: [POSTE([0.42, 0.55, -2.35], { disco: giraD(a, b, 0, 0.8), lacre: [[0, 0.62]] })],
  personagens: [CEL([-0.36, -2.0], 16, { acoes: [{ clip: 'mao_no_rosto', de: a - 0.4, ate: ev('conta', 3) || b - 1.2, expressao: 'worried' }, { clip: 'shrug', de: b - 1.3, ate: b + 1, expressao: 'worried' }] })],
  camera: tri([a, [0, 1.5, 0.8], [0, 1.24, -2.1], 48], [b, [0, 1.48, 0.5], [0, 1.26, -2.1], 48]),
  elementos: [cham('FRAUDE COMPROVADA', ['*A CONTA É DELA'], [0.5, 0.14], b - 1.35, b, { tamanho: 0.85, tom: 'ruim' })],
}));
// 28 — E ainda é crime.
T('E ainda', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('al', 'algema_raiox', [0, 0.6, 0], { canais: { raiox: [[a, 0], [b, 0.0]] } })],
  camera: tri([a, [-0.8, 1.7, 5.6], [0, 1.3, 0], 40], [b, [-0.4, 1.6, 5.2], [0, 1.3, 0], 40]),
  elementos: [cart('STJ · INFORMATIVO 907', 'Adulterar medidor é estelionato', VERM, [0.5, 0.135], a + 0.1, b)],
}));
// 29 — Já tentaram cortar a sua luz? Conta aqui.
T('Já tentaram', (a, b) => ({
  ambiente: SALA(0), objetos: [],
  personagens: [CEL([0, -2.2], 0, { acoes: [{ clip: 'talk', de: a - 0.3, ate: b - 0.75, expressao: 'happy' }, { clip: 'point', de: b - 0.75, ate: b + 1, expressao: 'happy' }] })],
  camera: tri([a, [0.1, 1.46, 0.6], [0, 1.3, -2.2], 46], [b, [0, 1.46, 0.15], [0, 1.34, -2.2], 46]),
  elementos: [cham('JÁ TENTARAM', ['*CORTAR SUA LUZ?'], [0.5, 0.14], a + 0.15, b, { tamanho: 0.72 })],
}));
B.montar();
