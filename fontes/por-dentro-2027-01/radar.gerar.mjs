// "O radar está debaixo do seu pneu" (14/01/2027) — radar fixo por dentro do asfalto e as quatro conferências da multa. Davi é personagem fictício.
// Base: Resolução Contran 798/2020 (arts. 4º, I, c; 8º; 9º; 10; 11) e Portaria Inmetro 158/2022 (margem de 7 km/h até 100 km/h; verificação a cada 12 meses); CTB, art. 281, § 1º, II (30 dias para expedir a notificação) e art. 218.
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'O radar por dentro do asfalto');
const { ev, T, O, P, M, etq } = B;
const OURO = '#D4AB67';
const tri = (...ch) => ({ tipo: 'trilho', chaves: ch.map(([t, pos, olha, fov]) => [t, { pos, olha, fov }]), fixo: true, deslocaY: 0 });
const par = (pos, olha, fov = 34) => ({ tipo: 'fixa', fixo: true, deslocaY: 0, pos, olha, fov });
const RUA = (x = {}) => ({ lugar: 'wide_street_01', lugarGiro: 0, luzRosto: 0.5, ...x });
const NEG = (x = {}) => ({ lugar: 'wide_street_01', lugarRaio: 14, sombraArea: 3, ...x });
const CASA = (x = {}) => ({ lugar: 'reading_room', lugarGiro: 0, luzRosto: 0.55, ...x });
const MUNDO = (ch = [[0, 1]]) => O('mundo', 'raiox_mundo', [0, 0, 0], { params: { raio: 6 }, canais: { raiox: ch } });
const CORTE = (canais, params = {}) => O('r', 'radar_corte', [0, 0.25, 0], { params, canais });
const pino = (ancora, ponto, texto, de, ate, dx, dy, x = {}) => ({ tipo: 'pino', seco: true, ancora, ponto, texto, de, ate, dx, dy, ...x });
const cham = (rotulo, linhas, pos, de, ate, x = {}) => ({ tipo: 'chamada', seco: true, rotulo, linhas, pos, de, ate, ...x });
const med = (rotulo, valores, unidade, casas, de, ate, x = {}) => ({ tipo: 'medidor', seco: true, rotulo, valores, unidade, casas, pos: [0.5, 0.17], tamanho: 1.35, de, ate, ...x });
const passo = (n, texto, de, ate) => ({ tipo: 'etapas', seco: true, rotulo: 'CONFIRA', n, total: 4, texto, pos: [0.5, 0.165], de, ate });
const DAVI = (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P('dav', 'homem', pos, giro, { ...r, overrides: { height: 1.02, top: { type: 'camisa', color: '#e9b03a' }, bottom: { type: 'pants', color: '#33496b' }, tenis: true, shoes: '#e8e6df', hair: { style: 'curly', color: '#1b110c' }, face: { beard: false, glasses: false }, skin: '#b9794f', held: { R: 'none', L: 'none' }, ...overrides } }); };

// 1 — O radar não está só no poste.
T(0, (a, b) => ({
  ambiente: RUA(), objetos: [O('po', 'poste_radar', [0.1, 0, -3], { params: { y: 2.7, escala: 0.8 }, canais: { flash: [[1.3, 0], [1.38, 1], [1.7, 0]] } })],
  camera: tri([0, [-0.5, 1.7, 0.6], [0.08, 2.35, -3], 46], [b, [-0.3, 1.5, 0.35], [0.08, 2.44, -3], 46]),
  elementos: [cham('', ['O RADAR NÃO ESTÁ', '*SÓ NO POSTE'], [0.5, 0.17], 0, b, { capa: true })],
}));
// 2 — Ele está debaixo do seu pneu.
T('Ele está', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO([[a + 0.35, 0], [a + 1.25, 1]]), CORTE({ raiox: [[a + 0.35, 0], [a + 1.5, 1]], carro: [[a - 0.3, 0.2], [b + 0.3, 0.4]], campo: [[a + 1.2, 0], [b, 0.7]] })],
  camera: tri([a, [-1.9, 1.35, 3.6], [-0.55, 1.0, 0], 34], [b, [-1.0, 1.75, 2.9], [-0.42, 0.85, 0], 34]),
  elementos: [cham('', ['*DEBAIXO DO PNEU'], [0.5, 0.16], ev('debaixo') - 0.1, b, { tamanho: 0.72 })],
}));
// 3 — Em muitos radares fixos, tem fio enterrado no asfalto,
T('Em muitos', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CORTE({ raiox: [[0, 1]], campo: [[0, 0]], carro: [[0, 0]] })],
  camera: tri([a, [1.9, 2.5, 4.6], [0.35, 1.2, -0.1], 34], [b, [0.2, 1.95, 3.0], [0.05, 0.85, 0], 34]),
  elementos: [pino('r', 'laco2', 'FIO ENTERRADO', ev('fio'), b, -0.22, 0.13)],
}));
// 4 — enrolado em forma de laço.
T('enrolado em', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CORTE({ raiox: [[0, 1]], campo: [[a + 0.5, 0], [b, 1]], carro: [[0, 0]] })],
  camera: tri([a, [-1.35, 1.35, 1.7], [-0.5, 0.86, 0.05], 34], [b, [-0.55, 1.6, 1.75], [-0.5, 0.9, 0], 34]),
}));
// 5 — O carro passa pelo primeiro e mexe no campo magnético.
T('O carro', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CORTE({ raiox: [[0, 1]], campo: [[0, 1]], carro: [[a, 0.12], [ev('mexe'), 0.36], [b, 0.42]], sinal1: [[ev('mexe') + 0.2, 0], [b + 0.2, 0.7, 'linear']] })],
  camera: tri([a, [-1.5, 1.75, 3.1], [-0.75, 1.0, 0], 34], [b, [-0.7, 1.7, 2.6], [-0.4, 0.98, 0], 34]),
  elementos: [pino('r', 'campo1', 'CAMPO MAGNÉTICO', ev('campo') - 0.3, b, 0.24, -0.3)],
}));
// 6 — Passa pelo segundo.
T('Passa pelo segundo.', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CORTE({ raiox: [[0, 1]], campo: [[0, 1]], carro: [[a, 0.42], [b, 0.56]], sinal2: [[a + 0.7, 0], [b + 0.5, 0.8, 'linear']] })],
  camera: tri([a, [0.9, 1.75, 2.9], [0.1, 1.0, 0], 34], [b, [0.6, 1.7, 2.6], [0.3, 0.98, 0], 34]),
}));
// 7 — O aparelho mede o tempo entre os dois
T('O aparelho', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), CORTE({ raiox: [[0, 1]], campo: [[0, 0.6]], carro: [[a, 0.66], [b, 0.84]], sinal1: [[a - 0.2, 0.3], [a + 0.9, 1, 'linear']], sinal2: [[a + 0.3, 0.3], [a + 1.5, 1, 'linear']] })],
  camera: tri([a, [0.2, 2.0, 2.8], [1.0, 1.72, -0.35], 34], [b, [0.4, 2.1, 1.3], [1.22, 2.06, -0.4], 34]),
  elementos: [med('TEMPO ENTRE OS LAÇOS', [[a + 0.5, 0], [b - 0.1, 0.22, 'linear']], 's', 2, a + 0.35, b)],
}));
// 8 — e calcula a velocidade.
T('e calcula', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('v', 'radar_verificado', [0, 0.2, 0], { params: { anel: false }, canais: { raiox: [[0, 1]], anda: [[0, 0]], selo: [[0, 0]] } })],
  camera: tri([a, [-0.9, 1.35, 2.7], [0, 1.2, 0], 34], [b, [-0.35, 1.3, 2.2], [0, 1.22, 0], 34]),
  elementos: [med('VELOCIDADE', [[a, 0], [ev('velocidade.') + 0.35, 66]], 'km/h', 0, a, b)],
}));
// 9 — Passou do limite,
T('Passou do', (a, b) => ({
  ambiente: RUA(), objetos: [O('pl', 'placa_60', [-0.42, 0, -2.6], { params: { y: 1.75 }, canais: { pisca: [[0, 0]] } }), O('car', 'carro_hatch_v3', [2.4, 0, -5.6], { giro: -90, params: { cor: '#c62f2f' }, anim: { pos: [[a, [2.6, 0, -5.6]], [b + 0.1, [-0.6, 0, -5.6], 'linear']] } })],
  camera: par([0, 1.4, 0.8], [0, 1.6, -2.6], 46),
  elementos: [med('MEDIDA', [[0, 66]], 'km/h', 0, a, b, { tom: 'alerta' })],
}));
// 10 — a câmera fotografa a placa.
T('a câmera', (a, b) => { const f = ev('fotografa') + 0.12; return ({
  ambiente: RUA({ lugarGiro: 20 }), objetos: [O('car', 'carro_hatch_v3', [0, 0, -4.1], { giro: 180, params: { cor: '#c62f2f' } }), O('po', 'poste_radar', [-2.6, 0, -1.2], { canais: { flash: [[f - 0.05, 0], [f, 1], [f + 0.35, 0]] } })],
  camera: tri([a, [-0.75, 1.7, 0.6], [0, 0.95, -3.4], 40], [f, [-0.5, 1.45, 0.1], [0, 0.9, -3.4], 40], [b, [0, 1.05, -0.9], [0, 0.78, -3.2], 34]),
  efeitos: [{ tipo: 'flash', de: f, ate: f + 0.35 }],
}); });
// 11 — O Davi recebeu uma multa dessas.
T('O Davi', (a, b) => ({
  ambiente: CASA(), objetos: [],
  personagens: [DAVI([0, -2.2], 4, { overrides: { held: { R: 'papel', L: 'none' } }, acoes: [{ clip: 'ler_prancheta', de: a - 0.8, ate: b + 1, expressao: 'surprised' }] })],
  camera: tri([a, [0.15, 1.5, 0.5], [0, 1.36, -2.2], 46], [b, [0.08, 1.48, 0.15], [0, 1.38, -2.2], 46]),
  elementos: [etq('Davi · personagem fictício', [0.5, 0.115], a + 0.1, b, OURO, 1.0)], transicao: 'flash',
}));
// 12 — Antes de pagar, ele conferiu quatro coisas.
T('Antes de', (a, b) => ({
  ambiente: CASA({ lugarGiro: 60 }), objetos: [O('fo', 'folha', [0.24, 1.26, -1.75], { giro: -8, params: { tipo: 'checklist', titulo: 'ANTES DE PAGAR', itens: ['Margem', 'Inmetro', 'Placa', 'Prazo'], altura: 0.8, prancheta: true }, etapa: [[ev('conferiu') - 0.2, 0], [b - 0.1, 1]] })],
  personagens: [DAVI([-0.47, -2.3], 20, { acoes: [{ clip: 'think', de: a - 0.8, ate: b + 1, expressao: 'thinking' }] })],
  camera: par([0, 1.48, 0.55], [0, 1.4, -2.2], 46),
}));
// 13 — Um: a margem.
T('Um:', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('v', 'radar_verificado', [0, 0.35, 0], { params: { anel: false }, canais: { raiox: [[a, 0], [a + 1.1, 1]], anda: [[0, 0]], selo: [[0, 0]] } })],
  camera: tri([a, [0.8, 1.55, 3.9], [0, 1.3, 0], 34], [b, [0.3, 1.45, 3.0], [0, 1.33, 0], 34]),
  elementos: [passo(1, 'A margem de erro', a + 0.1, b)], transicao: 'flash',
}));
// 14 — Até cem por hora, o radar pode errar sete.
T('Até cem', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('m', 'margem', [0, 0.35, 0], { canais: { abre: [[ev('pode') - 0.1, 0], [ev('sete.') + 0.25, 1]] } })],
  camera: tri([a, [-0.5, 1.3, 6.0], [0, 0.67, 0], 50], [b, [0, 1.2, 5.75], [0, 0.67, 0], 50]),
  elementos: [cham('ATÉ 100 KM/H, A MARGEM É DE', ['*7 KM/H'], [0.5, 0.15], ev('sete.') - 0.15, b, { tamanho: 0.8 })],
}));
// 15 — Numa via de sessenta, quem foi medido a sessenta e seis vale cinquenta e nove.
T('Numa via', (a, b) => ({
  ambiente: RUA(), objetos: [O('pl', 'placa_60', [0, 0, -2.4], { params: { y: 1.98, raio: 0.42 }, canais: { pisca: [[0, 0]] } })],
  camera: tri([a, [0.25, 1.5, 0.9], [0, 1.6, -2.4], 40], [b, [0.1, 1.5, 0.4], [0, 1.62, -2.4], 40]),
}));
T('quem foi', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('n1', 'numero_blocos', [-0.3, 1.7, 0], { params: { texto: '66', cor: '#7a1f1f', corTexto: '#ffd9cf', tamanho: 0.34 }, etapa: [[a, 0], [ev('seis') + 0.25, 1]] }), O('n2', 'numero_blocos', [0.4, 1.7, 0], { params: { texto: '-7', cor: '#22354f', corTexto: '#ffd27a', tamanho: 0.29 }, aparece: ev('vale') - 0.2, etapa: [[ev('vale') - 0.2, 0], [ev('vale') + 0.2, 1]] }), O('n3', 'numero_blocos', [0, 1.06, 0], { params: { texto: '59', cor: '#1c6b45', corTexto: '#e6ffe9', tamanho: 0.5 }, aparece: ev('cinquenta') - 0.1, etapa: [[ev('cinquenta') - 0.1, 0], [ev('nove.') + 0.2, 1]] })],
  camera: tri([a, [0.6, 1.4, 4.6], [0.04, 1.15, 0], 34], [b, [0.2, 1.35, 4.5], [0.03, 1.15, 0], 34]),
}));
// 16 — Sem multa.
T('Sem multa.', (a, b) => ({
  ambiente: CASA(), personagens: [DAVI([0, -2.2], 0, { overrides: { held: { R: 'papel', L: 'none' } }, acoes: [{ clip: 'cheer', de: a - 0.1, ate: b + 1, expressao: 'laugh' }] })], objetos: [],
  camera: par([0, 1.48, 0.5], [0, 1.42, -2.2], 46),
  elementos: [cham('59 NUMA VIA DE 60', ['*SEM MULTA'], [0.5, 0.15], a + 0.05, b, { tom: 'ok' })],
}));
// 17 — Dois: a verificação do Inmetro.
const ANEL = (canais) => O('v', 'radar_verificado', [0, 0.2, 0], { canais });
T('Dois:', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), ANEL({ raiox: [[a + 0.6, 0], [a + 1.7, 1]], anda: [[0, 0]], selo: [[0, 0]] })],
  camera: tri([a, [0.8, 1.55, 5.7], [0, 1.2, 0], 34], [b, [0.2, 1.4, 6.0], [0, 1.2, 0], 34]),
  elementos: [passo(2, 'A verificação do Inmetro', a + 0.1, b)], transicao: 'flash',
}));
// 18 — Tem que ser refeita a cada doze meses.
T('Tem que ser', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), ANEL({ raiox: [[0, 1]], anda: [[a + 0.1, 0], [b - 0.75, 1, 'linear']], selo: [[b - 0.8, 0], [b - 0.45, 1]] })],
  camera: tri([a, [0.2, 1.4, 6.0], [0, 1.2, 0], 34], [b, [-0.2, 1.35, 6.0], [0, 1.2, 0], 34]),
  elementos: [passo(2, 'A cada 12 meses', a, b)],
}));
// 19 — Três: a placa de velocidade.
T('Três:', (a, b) => ({
  ambiente: RUA(), objetos: [O('pl', 'placa_60', [0, 0, -2.6], { params: { y: 1.9, raio: 0.37 }, canais: { pisca: [[a + 0.9, 0], [a + 1.4, 1]] } })],
  camera: tri([a, [-0.6, 1.4, 0.6], [0, 1.6, -2.6], 44], [b, [-0.3, 1.4, 0.2], [0, 1.62, -2.6], 44]),
  elementos: [passo(3, 'A placa de velocidade', a + 0.1, b)], transicao: 'flash',
}));
// 20 — Tem que ter uma junto do radar.
T('Tem que ter', (a, b) => ({
  ambiente: RUA(), objetos: [O('pl', 'placa_60', [-0.42, 0, -2.9], { params: { y: 1.82, raio: 0.33 }, canais: { pisca: [[0, 1]] } }), O('po', 'poste_radar', [0.4, 0, -3.1], { params: { y: 2.2, escala: 0.58 } })],
  camera: tri([a, [0.2, 1.4, 0.8], [0, 1.6, -3], 46], [b, [0, 1.4, 0.6], [0, 1.6, -3], 46]),
  elementos: [passo(3, 'Junto do radar', a, b)],
}));
// 21 — Quatro: o prazo.
const MESA = M('mesa', 'round_wooden_table_01', [0, 0, -1.75], 0, 0.74);
const CAL = (a, b, k0, k1) => O('cal', 'calendario', [0, 0.77, -1.75], { params: { titulo: '30 DIAS', dias: 30, comeca: 1, de: 1, ate: 30, modo: 'risca', largura: 0.58 }, etapa: [[a, k0], [b, k1]] });
T('Quatro:', (a, b) => ({
  ambiente: CASA({ lugarGiro: 60 }), objetos: [MESA, CAL(a, b, 0, 0)],
  camera: tri([a, [0.45, 1.4, 0.7], [0, 0.86, -1.75], 46], [b, [0.2, 1.36, 0.6], [0, 0.86, -1.75], 46]),
  elementos: [passo(4, 'O prazo', a + 0.1, b)], transicao: 'flash',
}));
// 22 — A notificação tem que sair em até trinta dias.
T('A notificação', (a, b) => ({
  ambiente: CASA({ lugarGiro: 60 }), objetos: [MESA, CAL(a + 0.3, ev('dias.') + 0.3, 0, 1)],
  camera: tri([a, [0.2, 1.36, 0.6], [0, 0.86, -1.75], 46], [b, [-0.1, 1.36, 0.6], [0, 0.86, -1.75], 46]),
  elementos: [passo(4, 'Expedida em até 30 dias', a, b)],
}));
// 23 — Falhou uma delas?
T('Falhou uma', (a, b) => ({
  ambiente: CASA({ luzRosto: 0.12 }), objetos: [O('fo', 'folha', [0, 1.17, -1.75], { params: { tipo: 'checklist', titulo: 'FALHOU UMA?', itens: ['Margem', 'Inmetro', 'Placa', 'Prazo'], xis: [2], altura: 0.92, prancheta: true }, etapa: [[a + 0.1, 0], [b - 0.45, 1]] })],
  camera: tri([a, [0.3, 1.5, 0.75], [0, 1.42, -1.75], 40], [b, [0.1, 1.48, 0.5], [0, 1.42, -1.75], 40]),
}));
// 24 — Dá pra se defender.
T('Dá pra', (a, b) => ({
  ambiente: CASA(), objetos: [],
  personagens: [DAVI([0, -2.2], 0, { overrides: { held: { R: 'papel', L: 'none' } }, acoes: [{ clip: 'dedo_em_riste', de: a - 0.6, ate: b + 1, expressao: 'happy' }] })],
  camera: par([0, 1.48, 0.45], [0, 1.4, -2.2], 46),
  elementos: [cham('CABE', ['*DEFESA'], [0.5, 0.15], a + 0.15, b, { tom: 'ok' })],
}));
// 25 — Tudo certo? Paga, e tira o pé.
T('Tudo certo?', (a, b) => ({
  ambiente: NEG({ lugarRaio: 9 }), objetos: [MUNDO(), O('pe', 'pedais', [0, 0.35, 0], { canais: { solta: [[ev('tira') - 0.05, 0], [ev('pé.') + 0.25, 1]] } })],
  camera: tri([a, [-0.8, 1.9, 3.6], [0.2, 0.95, 0], 34], [b, [-0.5, 1.8, 3.4], [0.28, 0.98, 0], 34]),
}));
// 26 — Você confere a multa, ou paga direto?
T('Você confere', (a, b) => ({
  ambiente: CASA(), objetos: [],
  personagens: [DAVI([0, -2.2], 0, { overrides: { held: { R: 'papel', L: 'none' } }, acoes: [{ clip: 'shrug', de: a - 0.2, ate: b + 1, expressao: 'happy' }, { clip: 'talk', de: a, ate: b, camada: 1, mascara: ['head'] }] })],
  camera: tri([a, [0.1, 1.5, 0.6], [0, 1.4, -2.2], 46], [b, [0, 1.48, 0.25], [0, 1.4, -2.2], 46]),
  elementos: [cham('VOCÊ', ['CONFERE A MULTA', '*OU PAGA DIRETO?'], [0.5, 0.155], a + 0.1, b, { tamanho: 0.78 })],
}));
B.montar();
