// "Toda arma assina o tiro que dá" (16/01/2027) — balística por dentro da arma: cano, agulha, banco nacional de marcas e perito.
// Fatos: Ministério da Justiça, notícia "Sinab completa quatro anos" (Decreto 10.711/2021): Confresa/MT, abril de 2023; pistola apreendida no interior do Paraná em 2025; mais de 7,4 mil vínculos até dez/2025.
// Manual do Sinab: a ligação só se confirma com o exame das peças por perito no microscópio comparador. Pistola, perita e grupo armado são ilustrações, sem marca e sem pessoa real.
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'Toda arma assina o tiro que dá');
const { ev, T, O, P, M, etq } = B;
const OURO = '#D4AB67';
const tri = (...ch) => ({ tipo: 'trilho', chaves: ch.map(([t, pos, olha, fov]) => [t, { pos, olha, fov }]), fixo: true, deslocaY: 0 });
const par = (pos, olha, fov = 34) => ({ tipo: 'fixa', fixo: true, deslocaY: 0, pos, olha, fov });
const NEG = (x = {}) => ({ lugar: 'hospital_room', lugarGiro: 90, lugarRaio: 14, sombraArea: 3, ...x });
const LAB = (x = {}) => ({ lugar: 'hospital_room', lugarGiro: 20, luzRosto: 0.55, ...x });
const MUNDO = (ch = [[0, 1]]) => O('mundo', 'raiox_mundo', [0, 0, 0], { params: { raio: 6 }, canais: { raiox: ch } });
const PIST = (canais, params = {}, pos = [0, 0.4, 0]) => O('p', 'pistola_raiox', pos, { params, canais });
const pino = (ancora, ponto, texto, de, ate, dx, dy, x = {}) => ({ tipo: 'pino', seco: true, ancora, ponto, texto, de, ate, dx, dy, ...x });
const cham = (rotulo, linhas, pos, de, ate, x = {}) => ({ tipo: 'chamada', seco: true, rotulo, linhas, pos, de, ate, ...x });
const SALA_P = (x = {}) => ({ lugar: 'unfinished_office', lugarGiro: 0, luzRosto: 0.5, sombraArea: 4, ...x });
const PERITA = (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P('per', 'medica', pos, giro, { ...r, overrides: { hair: { style: 'ponytail', color: '#2a1a12' }, face: { glasses: true }, estetoscopio: false, held: { R: 'none', L: 'none' }, ...overrides } }); };

// 1 — Toda arma assina o tiro que dá.
T(0, (a, b) => { const s = ev('assina'), t = ev('tiro') - 0.05; return ({
  ambiente: NEG(), objetos: [MUNDO([[0.1, 0], [0.75, 1]]), PIST({ raiox: [[0.12, 0], [0.85, 1]], gatilho: [[s + 0.1, 0], [t - 0.05, 1], [t + 0.5, 1], [b, 0]], agulha: [[t - 0.06, 0], [t, 1], [t + 0.12, 1], [t + 0.4, 0]], bala: [[t, 0], [t + 0.42, 1, 'linear']], clarao: [[t + 0.16, 0], [t + 0.2, 1], [t + 0.42, 0]], recua: [[t + 0.12, 0], [t + 0.26, 1], [t + 0.75, 0]], ejeta: [[t + 0.16, 0], [t + 0.8, 1, 'linear']] }, { inclina: 34 })],
  camera: tri([0, [0.35, 1.85, 4.9], [0, 1.26, 0], 34], [b, [0.1, 1.6, 4.5], [0.02, 1.28, 0], 34]),
  elementos: [cham('', ['TODA ARMA', '*ASSINA O TIRO'], [0.5, 0.17], 0, b, { capa: true })],
}); });
// 2 — Olha por dentro do cano.
T('Olha por', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), PIST({ raiox: [[0, 1]] })],
  camera: tri([a, [1.15, 1.75, 2.7], [0.35, 1.32, 0], 34], [b, [0.62, 1.47, 0.95], [0.42, 1.395, 0], 34]),
}));
// 3 — Essas ranhuras em espiral
T('Essas ranhuras', (a, b) => ({
  ambiente: NEG({ sombraArea: 6 }), objetos: [O('c', 'cano_dentro', [0, 0, 0], { canais: { bala: [[0, 0]] } })],
  camera: tri([a, [0.0, 1.0, 1.0], [0, 1, -3], 62], [b, [0.1, 1.05, -0.15], [0, 1, -3.4], 62]),
  elementos: [pino('c', 'raia', 'RANHURAS EM ESPIRAL', a + 0.3, b, -0.12, -0.2)],
}));
// 4 — fazem a bala girar,
T('fazem a', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), PIST({ raiox: [[0, 1]], agulha: [[0, 1]], bala: [[a - 0.1, 0.02, 'linear'], [b + 0.1, 0.44, 'linear']] })],
  camera: tri([a, [0.05, 1.52, 1.0], [-0.02, 1.4, 0], 34], [b, [0.62, 1.52, 1.0], [0.6, 1.4, 0], 34]),
}));
// 5 — pra ela voar reta.
T('pra ela', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('v', 'bala_voando', [0, 0.25, 0], { canais: { voo: [[a - 0.3, 0], [b + 0.3, 1, 'linear']] } })],
  camera: tri([a, [2.4, 1.6, 3.5], [0, 1.18, 0], 34], [b, [1.0, 1.42, 4.3], [0.05, 1.18, 0], 34]),
}));
// 6 — Só que elas também riscam o metal.
T('Só que', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('b', 'projetil_gigante', [0, 0.35, 0], { giro: 4, canais: { risca: [[ev('também'), 0.38], [b - 0.35, 0.97]] } })],
  camera: tri([a, [0.55, 1.35, 3.5], [0, 1.05, 0], 34], [b, [0.2, 1.05, 1.95], [0.02, 0.95, 0], 34]),
  elementos: [pino('b', 'marca', 'RISCOS DO CANO', ev('riscam') + 0.15, b, 0.2, -0.3)],
}));
// 7 — A cápsula sai marcada do mesmo jeito:
T('A cápsula', (a, b) => { const t = a + 0.12; return ({
  ambiente: NEG(), objetos: [MUNDO(), PIST({ raiox: [[0, 1]], gatilho: [[0, 1]], bala: [[t - 0.1, 0.2], [t + 0.35, 1, 'linear']], clarao: [[t + 0.1, 0], [t + 0.15, 1], [t + 0.4, 0]], recua: [[t, 0], [t + 0.4, 1], [b + 0.4, 0.9]], ejeta: [[t + 0.1, 0], [b + 0.35, 1, 'linear']] })],
  camera: tri([a, [0.15, 1.75, 4.1], [-0.15, 1.38, 0], 34], [b, [-0.1, 1.85, 2.7], [-0.42, 1.66, 0.1], 34]),
  elementos: [pino('p', 'estojo', 'CÁPSULA', a + 0.7, b - 0.15, 0.24, -0.12)],
}); });
// 8 — a agulha bate no fundo,
T('a agulha', (a, b) => { const h = ev('bate') + 0.1; return ({
  ambiente: NEG(), objetos: [MUNDO(), O('e', 'estojo_gigante', [0, 0.45, 0], { canais: { agulha: [[a, 0.12], [h - 0.18, 0.2], [h, 1], [h + 0.18, 1], [b + 0.2, 0.3]], marca: [[h - 0.01, 0], [h + 0.02, 0.05], [h + 0.6, 1]] } })],
  camera: tri([a, [1.9, 1.55, 2.6], [0.02, 1.08, 0.2], 34], [b, [1.5, 1.4, 2.35], [0.02, 1.07, 0.12], 34]),
  elementos: [pino('e', 'agulha', 'AGULHA', a + 0.05, h + 0.35, -0.06, -0.24)],
}); });
// 9 — e deixa a marca dela.
T('e deixa', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('e', 'estojo_gigante', [0, 0.45, 0], { canais: { agulha: [[0, 0]], marca: [[0, 1]] } })],
  camera: tri([a, [0.7, 1.35, 2.5], [0, 1.07, 0], 34], [b, [0.16, 1.12, 1.35], [0.0, 1.05, 0], 34]),
  elementos: [pino('e', 'marca', 'A ASSINATURA DA ARMA', a + 0.35, b, 0.12, -0.24)],
}));
// 10 — Em abril de 2023,
T('Em abril', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('m', 'mapa', [0, 0, 0], { params: { area: 'brasil', paleta: 'escuro', destaque: ['MT'], altura: 2.5, pe: 0.35, moldura: false }, etapa: [[a, 0], [a + 1.1, 1]] })],
  camera: tri([a, [0, 1.7, 5.6], [0, 1.45, 0], 34], [b, [-0.25, 1.75, 3.9], [-0.22, 1.62, 0], 34]),
  elementos: [cham('ABRIL DE 2023', ['*MATO GROSSO'], [0.5, 0.17], a + 0.25, b)], transicao: 'flash',
}));
// 11 — uma quadrilha armada cercou Confresa,
const G1 = { top: { type: 'moletom', color: '#1b1e24' }, hat: { type: 'capuz', color: '#1b1e24' }, bottom: { type: 'pants', color: '#22252c' }, held: { R: 'pistola', L: 'none' }, face: { bandana: '#0e0f12' } }, G2 = { ...G1, top: { type: 'moletom', color: '#2b3038' }, hat: { type: 'capuz', color: '#2b3038' }, skin: '#d8a27c' }, G3 = { ...G1, top: { type: 'moletom', color: '#23211f' }, hat: { type: 'capuz', color: '#23211f' }, skin: '#e3b595' };
T('uma quadrilha', (a, b) => ({
  ambiente: { lugar: 'street_lamp', lugarGiro: 0, lugarTom: '#7d8fc4', luzRosto: 0.6 },
  personagens: [P('g1', 'homem', [0, -3.2], 0, { overrides: G1, movimentos: [{ de: a - 0.05, ate: b + 0.3, para: [0, -1.75] }], acoes: [{ clip: 'walk', de: a - 1, ate: b + 1, expressao: 'angry' }] }), P('g2', 'homem', [-0.85, -4.0], 6, { overrides: G2, movimentos: [{ de: a - 0.05, ate: b + 0.3, para: [-0.62, -2.6] }], acoes: [{ clip: 'walk', de: a - 1.35, ate: b + 1, expressao: 'angry' }] }), P('g3', 'homem', [0.9, -4.2], -6, { overrides: G3, movimentos: [{ de: a - 0.05, ate: b + 0.3, para: [0.66, -2.8] }], acoes: [{ clip: 'walk', de: a - 1.7, ate: b + 1, expressao: 'angry' }] })],
  objetos: [], camera: par([0, 1.0, 0.7], [0, 1.3, -2.4], 46),
  elementos: [etq('cena ilustrativa', [0.5, 0.115], a + 0.1, b, OURO, 1.0)],
}));
// 12 — em Mato Grosso.
T('em Mato', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('m', 'mapa', [0, 0, 0], { params: { area: 'brasil', paleta: 'escuro', destaque: ['MT'], pinos: [[-51.57, -10.64, 'Confresa']], altura: 2.5, pe: 0.35, moldura: false }, etapa: [[a - 0.4, 0], [a + 0.55, 1]] })],
  camera: par([0.3, 1.8, 3.6], [0.3, 1.66, 0], 34),
}));
// 13 — A perícia recolheu o material,
T('A perícia', (a, b) => ({
  ambiente: LAB(), objetos: [M('mes', 'metal_office_desk', [0, 0, -1.55]), O('e', 'estojo_gigante', [0.42, 0.74, -1.5], { escala: 0.42, giro: -18, canais: { agulha: [[0, 0]], marca: [[0, 1]] } })],
  personagens: [PERITA([-0.28, -2.35], 14, { overrides: { held: { R: 'lupa', L: 'none' } }, acoes: [{ clip: 'ler_prancheta', de: a - 0.8, ate: b + 1, expressao: 'thinking' }] })],
  camera: tri([a, [0.1, 1.5, 0.7], [0, 1.18, -1.9], 46], [b, [0.16, 1.45, 0.45], [0.05, 1.16, -1.9], 46]),
  elementos: [etq('perita · personagem fictícia', [0.5, 0.115], a + 0.1, b, OURO, 1.0)], transicao: 'flash',
}));
// 14 — e guardou as marcas num banco nacional.
T('e guardou', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('w', 'banco_marcas', [0, 0, 0], { canais: { varre: [[a, 0], [b + 0.4, 0.8, 'linear']], acha: [[0, 0]], rede: [[0, 0]] } })],
  camera: tri([a, [-1.0, 1.5, 2.6], [-0.25, 1.5, 0], 34], [b, [0.25, 1.55, 5.6], [0, 1.35, 0], 34]),
  elementos: [cham('SINAB', ['BANCO NACIONAL', '*DE BALÍSTICA'], [0.5, 0.16], ev('banco') - 0.1, b)],
}));
// 15 — Dois anos depois, uma pistola foi apreendida
T('Dois anos', (a, b) => ({
  ambiente: SALA_P(), objetos: [M('mes', 'metal_office_desk', [0, 0, -1.55]), O('s', 'saco_prova', [0.24, 0.76, -1.5], { escala: 0.33, giro: -6 })],
  personagens: [P('pol', 'policial_civil', [-0.4, -2.35], 14, { acoes: [{ clip: 'bracos_cruzados', de: a - 1, ate: b + 1 }] })],
  camera: tri([a, [0.12, 1.55, 0.75], [0.02, 1.3, -1.9], 46], [b, [0.16, 1.5, 0.35], [0.04, 1.28, -1.9], 46]),
  elementos: [cham('2 ANOS DEPOIS', ['PISTOLA', '*APREENDIDA'], [0.5, 0.16], ev('uma pistola') - 0.1, b)], transicao: 'flash',
}));
// 16 — no interior do Paraná.
T('no interior', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('m', 'mapa', [0, 0, 0], { params: { area: 'brasil', paleta: 'escuro', destaque: ['PR'], altura: 2.5, pe: 0.35, moldura: false }, etapa: [[a - 0.3, 0], [a + 0.7, 1]] })],
  camera: tri([a, [0.1, 1.5, 4.8], [0.05, 1.3, 0], 34], [b, [0.12, 1.3, 3.0], [0.1, 1.12, 0], 34]),
  elementos: [cham('INTERIOR DO', ['*PARANÁ'], [0.5, 0.17], a + 0.3, b)],
}));
// 17 — Jogaram no sistema.
T('Jogaram no', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('w', 'banco_marcas', [0, 0, 0], { canais: { varre: [[a, 0.02], [b, 0.98, 'linear']], acha: [[0, 0]], rede: [[0, 0]] } })],
  camera: tri([a, [0.3, 1.6, 5.4], [0, 1.4, 0], 34], [b, [0.1, 1.5, 4.7], [0, 1.42, 0], 34]),
}));
// 18 — Bateu.
T('Bateu.', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('w', 'banco_marcas', [0, 0, 0], { canais: { varre: [[0, 1]], acha: [[a, 0.05], [a + 0.45, 1]], rede: [[0, 0]] } })],
  camera: tri([a, [0.1, 1.5, 4.7], [0, 1.42, 0], 34], [b, [0.05, 1.46, 4.2], [0, 1.4, 0], 34]),
  textos: [{ texto: 'BATEU', de: a + 0.25, ate: b, estilo: 'titulo', tamanho: 1.7 }],
}));
// 19 — As marcas combinavam com as de Confresa.
T('As marcas', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('m', 'mapa', [0, 0, 0], { params: { area: 'brasil', paleta: 'escuro', destaque: ['PR', 'MT'], pinos: [[-51.57, -10.64, 'Confresa'], [-52.0, -24.6, 'Paraná']], rota: [[-52.0, -24.6], [-51.57, -10.64]], altura: 2.5, pe: 0.35, moldura: false }, etapa: [[a - 0.2, 0], [b - 0.6, 1]] })],
  camera: tri([a, [0.3, 1.35, 3.8], [0.3, 1.25, 0], 34], [b, [0.36, 1.6, 4.1], [0.33, 1.4, 0], 34]),
}));
// 20 — Até dezembro de 2025, o banco já tinha achado
const MED = (a, b, v) => ({ tipo: 'medidor', seco: true, rotulo: 'ATÉ DEZ/2025, MAIS DE', valores: v, unidade: 'ligações', casas: 0, pos: [0.5, 0.17], tamanho: 1.35, de: a, ate: b });
let t20 = 0, m20 = 0;
T('Até dezembro', (a, b) => { t20 = a; m20 = ev('ligações'); return ({
  ambiente: NEG(), objetos: [MUNDO(), O('w', 'banco_marcas', [0, 0, 0], { canais: { varre: [[0, 1]], acha: [[0, 0]], rede: [[a + 0.3, 0], [m20 + 0.1, 1]] } })],
  camera: tri([a, [-0.8, 1.55, 3.0], [-0.15, 1.5, 0], 34], [b, [0.25, 1.6, 5.5], [0, 1.4, 0], 34]),
  elementos: [MED(a + 0.25, b + 0.6, [[a + 0.3, 0], [m20 + 0.1, 7000]])],
}); });
// 20b — mais de sete mil ligações
T('mais de', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('w', 'banco_marcas', [0, 0, 0], { canais: { varre: [[0, 1]], acha: [[0, 0]], rede: [[t20 + 0.3, 0], [m20 + 0.1, 1]] } })],
  camera: tri([a, [1.9, 1.2, 3.4], [0.2, 1.45, 0], 34], [b, [1.3, 1.7, 4.6], [0.1, 1.42, 0], 34]),
  elementos: [MED(a - 0.6, b, [[t20 + 0.3, 0], [m20 + 0.1, 7000]])],
}));
// 20c — entre crimes diferentes.
T('entre crimes', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('m', 'mapa', [0, 0, 0], { params: { area: 'brasil', paleta: 'escuro', destaque: ['MT', 'PR', 'PA', 'SP', 'BA', 'GO'], pinos: [[-51.57, -10.64, ''], [-52.0, -24.6, ''], [-49.3, -5.4, ''], [-47.0, -22.5, ''], [-41.5, -12.5, ''], [-49.3, -16.4, '']], rotulos: false, altura: 2.5, pe: 0.35, moldura: false }, etapa: [[a - 0.3, 0], [b - 0.3, 1]] })],
  camera: tri([a, [0.25, 1.8, 6.0], [0.12, 1.75, 0], 34], [b, [0.15, 1.75, 5.5], [0.12, 1.72, 0], 34]),
  elementos: [etq('mapa ilustrativo', [0.5, 0.115], a + 0.1, b, OURO, 0.95)],
}));
// 21 — Mas o computador só dá a pista.
T('Mas o', (a, b) => ({
  ambiente: LAB(), objetos: [O('w', 'banco_marcas', [0.42, 0.62, -2.9], { escala: 0.52, giro: -12, canais: { varre: [[a, 0], [b + 1, 1, 'linear']], acha: [[0, 1]], rede: [[0, 0]] } })],
  personagens: [PERITA([-0.42, -2.1], 24, { acoes: [{ clip: 'think', de: a - 0.8, ate: b + 1, expressao: 'thinking' }] })],
  camera: par([0, 1.42, 0.65], [0, 1.4, -2.2], 46),
  elementos: [etq('é só a pista', [0.5, 0.115], ev('só') - 0.05, b, OURO, 1.15)], transicao: 'flash',
}));
// 22 — Quem confirma é o perito,
T('Quem confirma', (a, b) => ({
  ambiente: LAB(), objetos: [M('mes', 'metal_office_desk', [0.1, 0, -1.6]), M('mic', 'vintage_microscope', [0.3, 0.76, -1.5], 205, 1.7)],
  personagens: [PERITA([-0.25, -2.35], 14, { acoes: [{ clip: 'idle', de: a - 1, ate: b + 1, expressao: 'happy' }, { clip: 'talk', de: a, ate: b + 1, camada: 1, mascara: ['head'] }] })],
  camera: tri([a, [0.12, 1.5, 0.6], [0.03, 1.25, -1.9], 46], [b, [0.16, 1.45, 0.25], [0.05, 1.22, -1.9], 46]),
}));
// 23 — no microscópio.
T('no microscópio.', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO(), O('z', 'visor_comparador', [0, 0.25, 0], { canais: { alinha: [[a, 0], [b - 0.45, 1]], certo: [[b - 0.45, 0], [b - 0.25, 1]] } })],
  camera: tri([a, [0.25, 1.35, 5.8], [0, 1.25, 0], 34], [b, [0.05, 1.28, 5.4], [0, 1.25, 0], 34]),
  elementos: [etq('cápsula do crime', [0.28, 0.15], a + 0.1, b, OURO, 0.95), etq('tiro de teste', [0.73, 0.15], a + 0.2, b, OURO, 0.95)],
}));
// 24 — E tem um detalhe que decide processo:
T('E tem', (a, b) => ({
  ambiente: SALA_P(), objetos: [M('mes', 'metal_office_desk', [0, 0, -1.55]), O('s', 'saco_prova', [0, 0.76, -1.45], { escala: 0.46 })],
  camera: tri([a, [0.45, 1.5, 0.35], [0.02, 1.12, -1.45], 40], [b, [0.14, 1.34, 0.02], [0.03, 1.13, -1.45], 40]),
  transicao: 'flash',
}));
// 25 — a marca mostra qual foi a arma.
T('a marca', (a, b) => ({
  ambiente: NEG(), objetos: [MUNDO([[a, 0.2], [a + 0.6, 1]]), PIST({ raiox: [[a, 0], [a + 1.0, 1]] }, { inclina: 34 })],
  camera: tri([a, [-0.6, 1.5, 4.4], [0, 1.12, 0], 34], [b, [0.4, 1.45, 4.1], [0, 1.12, 0], 34]),
  elementos: [cham('A MARCA MOSTRA', ['*QUAL ARMA'], [0.5, 0.16], a + 0.2, b, { tom: 'ok' })],
}));
// 26 — Não mostra quem apertou o gatilho.
T('Não mostra', (a, b) => ({
  ambiente: { lugar: 'street_lamp', lugarGiro: 0, lugarTom: '#5a6aa0', luzRosto: 0.1 },
  personagens: [P('g1', 'homem', [0, -2.1], 172, { overrides: { ...G1, top: { type: 'moletom', color: '#4a5262' }, hat: { type: 'capuz', color: '#4a5262' } }, acoes: [{ clip: 'idle', de: a - 1, ate: b + 1 }] })],
  objetos: [], camera: tri([a, [0, 1.42, 0.7], [0, 1.4, -2.1], 46], [b, [0, 1.46, 0.35], [0, 1.44, -2.1], 46]),
  elementos: [cham('NÃO MOSTRA', ['*QUEM ATIROU'], [0.5, 0.15], a + 0.2, b, { tom: 'alerta' })],
}));
// 27 — Se a única prova fosse a arma, você condenaria?
T('Se a', (a, b) => ({
  ambiente: NEG({ sombraArea: 4 }), objetos: [MUNDO(), O('s', 'saco_prova', [0, 0.45, -0.4], {})],
  camera: tri([a, [0.3, 1.6, 5.4], [0, 1.52, -0.4], 34], [b, [-0.15, 1.55, 4.9], [0, 1.52, -0.4], 34]),
  elementos: [cham('SÓ COM ESSA PROVA', ['VOCÊ', '*CONDENARIA?'], [0.5, 0.17], ev('você') - 0.15, b)],
}));
B.montar();
