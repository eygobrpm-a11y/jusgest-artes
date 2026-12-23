// "Ele saiu de casa e sumiu" (11/01/2027) — usucapião familiar contada com uma casinha dividida ao meio. Marcos, Lia e as crianças são personagens fictícios.
// Base: Código Civil, art. 1.240-A (incluído pela Lei 12.424/2011): 2 anos ininterruptos e sem oposição, posse direta e exclusiva, imóvel urbano de até 250 m²,
// ex-cônjuge ou ex-companheiro que abandonou o lar, moradia própria ou da família, sem outro imóvel urbano ou rural.
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'A casa do casal');
const { ev, T, O, P, M, trav, etq } = B;
const OURO = '#D4AB67', VERM = '#c62f2f', VERDE = '#1f9d55', AMAR = '#b7791f', AZUL = '#2f74c9', LAR = '#ef8a34';
const cab = (clip, de, ate, x = {}) => ({ clip, de, ate, camada: 1, mascara: ['head', 'face'], ...x });
const fala = (de, ate, x = {}) => ({ clip: 'talk', de, ate, camada: 1, mascara: ['head', 'face'], ...x });
const fixo = (p, o, fov = 46) => ({ ...trav(p, o, p, o, fov), fixo: true });
const cart = (rotulo, manchete, cor, pos, de, ate, x = {}) => ({ tipo: 'cartao', rotulo, manchete, cor, pos, de, ate, largura: 0.8, tamanho: 1.2, ...x });
const C = (z = 0.5, ly = 1.42, x = 0, fov = 46, y = 1.42) => fixo([x, y, z], [x, ly, -2.2], fov);

// ---------- lugares ----------
const CASA = (giro = 90, x = {}) => ({ lugar: 'small_empty_house', lugarGiro: giro, luzRosto: 0.5, ...x });   // casa logo depois da compra, quase vazia
const LAR_ = (giro = 270, x = {}) => ({ lugar: 'anniversary_lounge', lugarGiro: giro, luzRosto: 0.5, ...x });    // a casa vivida, dois anos depois
const RUA = (giro = 0, x = {}) => ({ lugar: 'suburban_parking_area', lugarGiro: giro, luzRosto: 0.5, ...x });
const JARDIM = (x = {}) => ({ lugar: 'residential_garden', luzRosto: 0.5, ...x });

// ---------- gente ----------
const MARCOS = { height: 1.03, top: { type: 'polo', color: '#2f74c9' }, bottom: { type: 'pants', color: '#3a3f4a' }, shoes: '#4a3020', hair: { style: 'short', color: '#2a1a10' }, face: { beard: true, facialHairColor: '#2a1a10' }, skin: '#d8a27c' };
const MARCOS2 = { ...MARCOS, top: { type: 'social', color: '#38b6c9' }, bottom: { type: 'shorts', color: '#f0e6cf' }, shoes: '#c08a52', face: { beard: true, facialHairColor: '#2a1a10', sunglasses: true }, hat: { type: 'palha', color: '#e0c47c' } };
const LIA = { height: 0.97, top: { type: 'camisa', color: '#ef8a34' }, bottom: { type: 'pants', color: '#3b5270' }, tenis: true, shoes: '#f3efe6', hair: { style: 'cacheado_longo', color: '#1b110c' }, skin: '#8a5638', batom: '#a8403c' };
const mais = (id, sexo, B0) => (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P(id, sexo, pos, giro, { ...r, overrides: { ...B0, ...overrides } }); };
const marcos = mais('mar', 'homem', MARCOS), volta = mais('mar', 'homem', MARCOS2), lia = mais('lia', 'mulher', LIA);
const K1 = { top: { type: 'camisa', color: '#4cae6b', sleeves: 'short' }, bottom: { type: 'shorts', color: '#36506e' }, hair: { style: 'curly', color: '#1b110c' }, skin: '#a06a48', hat: { type: null } }, K2 = { top: { type: 'camisa', color: '#e2557c', sleeves: 'short' }, bottom: { type: 'pants', color: '#5b4a86' }, hair: { style: 'tranca', color: '#1b110c' }, skin: '#9a6242', hat: { type: null } };
const kid1 = mais('k1', 'crianca', K1), kid2 = mais('k2', 'menina', K2);
const mao = (R, L = 'none') => ({ held: { R, L } });
const MALA = (x, z, g = 0, e = 1, par = {}) => O('mala', 'movel', [x, 0, z], { giro: g, params: { arquivo: 'vintage_suitcase', escala: e }, ...par });
const MESA = (z = -1.75, x = 0, e = 0.74) => M('mesa', 'round_wooden_table_01', [x, 0, z], 0, e);
const CASINHA = (params = {}, x = {}, z = -1.75, y = 0.78) => [MESA(z, 0, 0.74), O('cas', 'casinha', [0, y, z], { params: { e: 0.74, ...params }, ...x })];

// 1 — Ele saiu de casa e sumiu.
T(0, (a, b) => { const s = ev('sumiu.'); return ({
  ambiente: RUA(45), objetos: [MALA(0.86, -2.15, 0, 0.8)],
  personagens: [marcos([-0.05, -2.2], 0, { anim: { escala: [[s - 0.05, 1], [s + 0.06, 1.12], [s + 0.22, 0.001]] }, acoes: [{ clip: 'wave', de: -0.5, ate: b + 1, expressao: 'happy' }] })],
  camera: C(0.5, 1.4),
  textos: [{ texto: 'E SUMIU', de: s + 0.24, ate: b, estilo: 'titulo', tamanho: 1.7 }],
}); });
// 2 — Dois anos depois, a casa pode não ser mais dele.
T('Dois anos', (a, b) => ({
  ambiente: LAR_(90), objetos: CASINHA({ modo: 'toma', abre: 0.05 }, { etapa: [[ev('não ser') - 0.1, 0], [ev('dele.') + 0.2, 1]] }),
  camera: C(0.45, 0.94, 0, 46, 1.4),
  elementos: [etq('2 anos depois', [0.5, 0.085], a + 0.1, b, OURO, 1.25)],
  transicao: 'flash',
}));
// 3 — O Marcos e a Lia compraram essa casa juntos:
T('O Marcos', (a, b) => ({
  ambiente: RUA(0), 
  personagens: [marcos([-0.34, -2.2], 14, { overrides: mao('none', 'chave'), acoes: [{ clip: 'cheer', de: ev('compraram') - 0.2, ate: b + 1, expressao: 'laugh' }, { clip: 'idle', de: a - 1, ate: ev('compraram') - 0.2, expressao: 'happy' }] }), lia([0.36, -2.15], -14, { acoes: [{ clip: 'idle', de: a - 1, ate: ev('essa casa'), expressao: 'happy' }, { clip: 'cheer', de: ev('essa casa'), ate: b + 1, expressao: 'laugh' }] })],
  camera: C(0.55, 1.5),
  elementos: [etq('Marcos e Lia · personagens fictícios', [0.5, 0.115], a + 0.1, b, OURO, 1.0)],
}));
// 4 — metade dele, metade dela.
T('metade dele,', (a, b) => ({
  ambiente: CASA(135), objetos: CASINHA({ modo: 'separa', folga: 0.17 }, { etapa: [[ev('dele,') - 0.1, 0], [ev('dela.') + 0.1, 1]] }),
  camera: C(0.45, 0.94, 0, 46, 1.4),
  elementos: [etq('metade de cada um', [0.5, 0.12], ev('dela.') - 0.05, b, OURO, 1.15)],
}));
// 5 — Um dia, ele pega a mala
T('Um dia,', (a, b) => ({
  ambiente: CASA(90), objetos: [MALA(0.84, -2.05, 0, 0.8)],
  personagens: [marcos([-0.1, -2.1], 8, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'sad' }, cab('look_around', a, b + 1, { expressao: 'worried' })] })],
  camera: C(0.5, 1.38),
  transicao: 'flash',
}));
// 6 — e vai embora.
T('e vai', (a, b) => ({
  ambiente: RUA(90), 
  personagens: [marcos([0, -2.6], 180, { overrides: mao('mala'), movimentos: [{ de: a - 0.02, ate: b + 0.02, para: [0, -5.2] }], acoes: [{ clip: 'walk', de: a - 1, ate: b + 1 }] })],
  camera: C(0.4, 1.3),
}));
// 7 — Não paga uma conta,
T('Não paga', (a, b) => ({
  ambiente: CASA(315), objetos: [MESA(-1.45, 0, 0.78), O('ct', 'contas_vencidas', [0, 0.785, -1.35], { params: { n: 10, e: 1.75 }, etapa: [[a - 0.05, 0.05], [b - 0.15, 1]] })],
  personagens: [lia([0, -2.3], 0, { acoes: [{ clip: 'maos_na_cabeca', de: a - 0.6, ate: b + 1, expressao: 'worried' }] })],
  camera: C(0.45, 1.24, 0, 46, 1.56),
}));
// 8 — não visita,
T('não visita,', (a, b) => ({
  ambiente: CASA(90),
  personagens: [kid1([-0.27, -1.95], 10, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'sad' }, cab('look_around', a, b + 1, { expressao: 'sad' })] }), kid2([0.27, -1.95], -10, { acoes: [{ clip: 'idle', de: a - 1.6, ate: b + 1, expressao: 'sad' }] })],
  camera: C(0.35, 1.0, 0, 46, 1.15),
}));
// 9 — não dá notícia.
T('não dá', (a, b) => ({
  ambiente: LAR_(90), objetos: [O('cel', 'celular_tela', [0, 0.72, -1.75], { params: { tela: 'silencio', altura: 1.15, inclina: 3 }, etapa: [[a, 0], [b, 1]] }), MESA(-1.8, 0, 0.72)],
  camera: C(0.4, 1.2),
}));
// 10 — A Lia fica.
T('A Lia fica.', (a, b) => ({
  ambiente: CASA(135),
  personagens: [lia([0, -1.95], 0, { acoes: [{ clip: 'idle', de: a - 1, ate: a + 0.05 }, { clip: 'mao_na_cintura', de: a + 0.05, ate: b + 1, expressao: 'neutral' }] })],
  camera: C(0.35, 1.42),
  transicao: 'flash',
}));
// 11 — Conserta o telhado,
T('Conserta', (a, b) => ({
  ambiente: RUA(90), objetos: [O('tel', 'telhado_obra', [0, 0.95, -1.95], { params: { largura: 2.8, agua: 1.3, angulo: 36 } })],
  personagens: [lia([0.05, -2.3], 24, { overrides: mao('hammer'), anim: { pos: [[a, [0.05, 0.27, -2.3]], [b, [0.05, 0.27, -2.3]]] }, acoes: [{ clip: 'hammer', de: a - 0.4, ate: b + 1, expressao: 'happy' }] })],
  camera: C(0.6, 1.5),
}));
// 12 — paga o IPTU,
T('paga o IPTU,', (a, b) => ({
  ambiente: LAR_(270), objetos: [MESA(-1.7, 0, 0.74), O('iptu', 'carne_iptu', [0, 1.2, -1.6], { giro: -4, params: { largura: 0.74 }, etapa: [[ev('IPTU,') - 0.05, 0], [ev('IPTU,') + 0.28, 1]] })],
  camera: C(0.3, 1.22),
}));
// 13 — cria as crianças.
T('cria as', (a, b) => ({
  ambiente: LAR_(45),
  personagens: [lia([0, -2.3], 0, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'laugh' }] }), kid1([-0.42, -1.95], 18, { acoes: [{ clip: 'cheer', de: a - 0.7, ate: b + 1, expressao: 'laugh' }] }), kid2([0.42, -1.95], -18, { acoes: [{ clip: 'cheer', de: a - 0.2, ate: b + 1, expressao: 'laugh' }] })],
  camera: C(0.6, 1.28),
}));
// 14 — Passa um ano. Passam dois.
T('Passa um', (a, b) => { const q1 = ev('ano.'), q2 = ev('dois.'); return ({
  ambiente: LAR_(90), objetos: [O('reg', 'regua_altura', [0.34, 0, -2.3], { params: { altura: 1.75, largura: 0.42, marcas: [[0.98, 'saiu'], [1.14, '1 ano'], [1.3, '2 anos']] }, etapa: [[a, 0.3], [q1 - 0.1, 0.34], [q1 + 0.25, 0.66], [q2 - 0.1, 0.67], [q2 + 0.25, 1]] })],
  personagens: [kid1([-0.2, -2.1], 12, { anim: { escala: [[q1 - 0.25, 0.78], [q1 + 0.1, 0.9], [q2 - 0.25, 0.9], [q2 + 0.1, 1.02]] }, acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'happy' }] })],
  camera: C(0.35, 0.98, 0.06, 46, 1.15),
  elementos: [etq('1 ano', [0.29, 0.13], q1 - 0.1, q2 - 0.15, AMAR, 1.35), etq('2 anos', [0.29, 0.13], q2 - 0.1, b, VERM, 1.35)],
}); });
// 15 — Aí ele volta e diz:
T('Aí ele', (a, b) => ({
  ambiente: RUA(45), objetos: [MALA(0.88, -2.05, 0, 0.8)],
  personagens: [volta([-0.06, -2.1], 0, { acoes: [{ clip: 'wave', de: a - 0.3, ate: b + 1, expressao: 'laugh' }] })],
  camera: C(0.5, 1.45),
  elementos: [etq('2 anos sumido', [0.5, 0.115], ev('volta'), b, VERM, 1.15)],
  transicao: 'flash',
}));
// 16 — "Vim buscar a minha metade."
T('"Vim buscar', (a, b) => ({
  ambiente: RUA(45),
  personagens: [volta([0, -1.75], 0, { acoes: [{ clip: 'mao_na_cintura', de: a - 1, ate: b + 1, expressao: 'happy' }, fala(a, b, { expressao: 'happy' })] })],
  camera: C(0.35, 1.52),
}));
// 17 — Ele ainda tem direito? Sim ou não? Comenta agora.
T('Ele ainda', (a, b) => ({
  ambiente: LAR_(270),
  personagens: [volta([-0.4, -2.35], 34, { overrides: { hat: {} }, acoes: [{ clip: 'shrug', de: a - 0.3, ate: b + 1, expressao: 'happy' }] }), lia([0.42, -2.3], -34, { acoes: [{ clip: 'bracos_cruzados', de: a - 1, ate: b + 1, expressao: 'angry' }] })],
  camera: C(0.6, 1.55),
  elementos: [cart('A', 'SIM', VERDE, [0.27, 0.13], ev('Sim ou') - 0.05, b, { largura: 0.42, tamanho: 1.4 }), cart('B', 'NÃO', VERM, [0.73, 0.13], ev('não?') - 0.05, b, { largura: 0.42, tamanho: 1.4 })],
}));
// 18 — Pela lei, pode ter perdido a parte dele.
T('Pela lei,', (a, b) => ({
  ambiente: LAR_(90), objetos: CASINHA({ modo: 'toma', abre: 0.1 }, { etapa: [[ev('perdido') - 0.15, 0], [ev('dele.') + 0.25, 1]] }, -1.55, 0.8),
  personagens: [volta([-0.46, -2.5], 14, { overrides: { hat: {}, face: { beard: true, facialHairColor: '#2a1a10' } }, acoes: [{ clip: 'idle', de: a - 1, ate: ev('perdido'), expressao: 'happy' }, { clip: 'maos_na_cabeca', de: ev('perdido'), ate: b + 1, expressao: 'surprised' }] })],
  camera: C(0.7, 1.28, 0, 46, 1.6),
  transicao: 'flash',
}));
// 19 — O nome disso é usucapião familiar.
T('O nome', (a, b) => ({
  ambiente: LAR_(270), objetos: [MESA(-1.6, 0, 0.74), O('liv', 'livro_lei', [0, 0.75, -1.55], { params: { emPe: true, escala: 3.1, titulo: 'CÓDIGO\nCIVIL', lombada: 'CÓDIGO CIVIL', cor: '#7a2a2a' }, anim: { pos: [[a, [0, 2.6, -1.55]], [a + 0.16, [0, 0.75, -1.55]], [a + 0.22, [0, 0.79, -1.55]], [a + 0.28, [0, 0.75, -1.55]]], suave: false } })],
  camera: C(0.45, 1.22),
  elementos: [cart('CÓDIGO CIVIL · ART. 1.240-A', 'Usucapião familiar', VERM, [0.5, 0.13], ev('usucapião') - 0.1, b, { largura: 0.86, tamanho: 1.25 })],
}));
// 20 — Quem ficou morando ali, sem o ex,
T('Quem ficou', (a, b) => ({
  ambiente: LAR_(45), objetos: [M('sofa', 'sofa_03', [0, 0, -2.42], 0, 0.78)],
  personagens: [lia([0, -2.2], 0, { acoes: [{ clip: 'sit', de: a - 1, ate: b + 1, passaDoFim: true, params: { seatHeight: 0.37 }, expressao: 'happy' }] })],
  camera: C(0.35, 1.0, 0, 46, 1.3),
  elementos: [etq('morando na casa, sem o ex', [0.5, 0.12], ev('morando') - 0.05, b, VERDE, 1.1)],
}));
// 21 — por dois anos seguidos e sem oposição,
T('por dois', (a, b) => ({
  ambiente: LAR_(90), objetos: [O('reg', 'regua_altura', [0.3, 0, -2.3], { params: { altura: 1.75, largura: 0.42, marcas: [[0.98, 'saiu'], [1.14, '1 ano'], [1.3, '2 anos']] } })],
  personagens: [kid1([-0.24, -2.1], 12, { anim: { escala: [[a, 1.02], [b, 1.02]] }, acoes: [{ clip: 'nod', de: a - 0.2, ate: b + 1, expressao: 'happy' }] })],
  camera: C(0.35, 0.98, 0.06, 46, 1.15),
  elementos: [cart('PRAZO', '2 anos seguidos, sem oposição', AMAR, [0.5, 0.13], ev('dois') - 0.05, b, { largura: 0.86, tamanho: 1.15 })],
}));
// 22 — pode virar dono da casa inteira.
T('pode virar', (a, b) => ({
  ambiente: LAR_(270), objetos: CASINHA({ modo: 'separa', corE: LAR, corD: LAR, rotE: 'TODA', rotD: 'DELA', abre: 0, folga: 0 }, {}, -1.5, 0.8),
  personagens: [lia([0.42, -2.5], -12, { acoes: [{ clip: 'soco_no_ar', de: ev('dono') - 0.2, ate: b + 1, expressao: 'laugh' }, { clip: 'idle', de: a - 1, ate: ev('dono') - 0.2, expressao: 'happy' }] })],
  camera: C(0.7, 1.28, 0, 46, 1.6),
}));
// 23 — Mas tem regra: imóvel na cidade,
T('Mas tem', (a, b) => ({
  ambiente: RUA(135), objetos: [O('cas', 'casinha', [0, 0.06, -2.2], { params: { modo: 'separa', corE: LAR, corD: LAR, rotE: '', rotD: '', abre: 0, folga: 0, e: 1.0 } })],
  camera: C(0.55, 0.93, 0, 46, 1.25),
  elementos: [cart('REGRA 1', 'Imóvel na cidade', AZUL, [0.5, 0.13], ev('imóvel') - 0.05, b, { largura: 0.74, tamanho: 1.25 })],
  transicao: 'flash',
}));
// 24 — de até duzentos e cinquenta metros quadrados,
T('de até', (a, b) => ({
  ambiente: CASA(135), objetos: [O('pla', 'planta_casa', [0, 1.24, -1.75], { giro: 3, params: { largura: 0.9 }, etapa: [[a, 0], [ev('metros'), 1]] })],
  camera: C(0.4, 1.32),
  elementos: [cart('REGRA 2', 'Até 250 m²', AZUL, [0.5, 0.13], ev('duzentos') - 0.05, b, { largura: 0.62, tamanho: 1.25 })],
}));
// 25 — e quem ficou não pode ter outro.
T('e quem ficou', (a, b) => ({
  ambiente: CASA(135), objetos: [MESA(-1.75, 0, 0.74), O('c1', 'casinha', [-0.25, 0.78, -1.75], { params: { modo: 'separa', corE: LAR, corD: LAR, rotE: '', rotD: '', abre: 0, folga: 0, e: 0.385 } }), O('c2', 'casinha', [0.25, 0.78, -1.75], { params: { modo: 'separa', corE: '#8b93a0', corD: '#8b93a0', rotE: '', rotD: '', abre: 0, folga: 0, e: 0.385 } }), O('x', 'xis', [0.24, 0.98, -1.5], { params: { tamanho: 0.34 }, aparece: ev('não pode') })],
  camera: C(0.36, 0.98, 0, 46, 1.3),
  elementos: [cart('REGRA 3', 'Sem outro imóvel no nome', AZUL, [0.5, 0.13], ev('não pode') - 0.05, b, { largura: 0.86, tamanho: 1.2 })],
}));
// 26 — E atenção: sair porque o amor acabou não é abandono.
T('E atenção:', (a, b) => ({
  ambiente: CASA(135), objetos: [O('cor', 'coracao_partido', [0, 1.72, -2.05], { params: { tamanho: 0.42 }, etapa: [[ev('amor'), 0], [ev('acabou') + 0.3, 1]] })],
  personagens: [marcos([-0.46, -2.25], 40, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'sad' }, cab('nod', ev('não é'), b + 1, { expressao: 'sad' })] }), lia([0.46, -2.25], -40, { acoes: [{ clip: 'idle', de: a - 1.5, ate: b + 1, expressao: 'sad' }] })],
  camera: C(0.65, 1.45),
  elementos: [cart('SEPARAR', 'Não é abandono', VERDE, [0.5, 0.125], ev('não é') - 0.05, b, { largura: 0.74, tamanho: 1.25 })],
  transicao: 'flash',
}));
// 27 — Abandono é largar a casa e a família.
T('Abandono é', (a, b) => ({
  ambiente: CASA(90),
  personagens: [lia([0, -2.35], 0, { acoes: [{ clip: 'bracos_cruzados', de: a - 1, ate: b + 1, expressao: 'sad' }] }), kid1([-0.42, -2.0], 14, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'sad' }] }), kid2([0.42, -2.0], -14, { acoes: [{ clip: 'idle', de: a - 1.7, ate: b + 1, expressao: 'sad' }] })],
  camera: C(0.6, 1.28),
  elementos: [cart('ABANDONO DO LAR', 'Largar a casa e a família', VERM, [0.5, 0.13], ev('largar') - 0.05, b, { largura: 0.84, tamanho: 1.2 })],
}));
// 28 — Manda pra quem disse que ia ali comprar cigarro e já voltava.
T('Manda pra', (a, b) => ({
  ambiente: CASA(90), objetos: [O('bil', 'bilhete', [0, 1.45, -1.75], { giro: -3, params: { largura: 0.8 } })],
  camera: C(0.4, 1.36),
  elementos: [etq('bilhete de 2 anos atrás', [0.5, 0.115], ev('cigarro'), b, VERM, 1.1)],
}));
B.montar();
