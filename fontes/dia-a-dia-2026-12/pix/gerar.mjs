// "Pix errado: você devolveria?" (26/12/2026) — Neide é personagem fictícia. Quiz A/B/C com contagem.
// Bases: Código Penal, art. 169 (detenção de 1 mês a 1 ano, ou multa); Código Civil, arts. 876 e 884; Banco Central, Guia do MED (devolução pelo próprio Pix recebido).
import { base } from '../_base.mjs';
const B = base(import.meta.url, 'Pix errado');
const { ev, T, O, P, M, trav, etq, ico, A_SALA } = B;
const OURO = '#D4AB67', VERM = '#c62f2f', AZUL = '#2f6fd6', VERDE = '#1f9d55', AMAR = '#b7791f';
const cab = (clip, de, ate, x = {}) => ({ clip, de, ate, camada: 1, mascara: ['head', 'face'], ...x });
const fala = (de, ate, x = {}) => ({ clip: 'talk', de, ate, camada: 1, mascara: ['head', 'face', 'armL', 'armR'], ...x });
const fixo = (p, o, fov = 46) => ({ ...trav(p, o, p, o, fov), fixo: true });
const cart = (rotulo, manchete, cor, pos, de, ate, x = {}) => ({ tipo: 'cartao', rotulo, manchete, cor, pos, de, ate, largura: 0.72, tamanho: 1.2, ...x });

// ---------- padaria da Neide (manhã) ----------
const MANHA = { fundo: 'interior', chao: 'madeira', nuvens: false, ceu: 'sala_real', ceuForca: 0.6, sol: 1.1, exposicao: 0.9, solDir: [-0.95, 0.85, 0.75] };
const PAD = (x = []) => [
  O('sala', 'comodo', [0, 0, 0], { params: { largura: 6.6, fundo: 5.6, altura: 3.1, parede: '#eef0ec', piso: 'large_floor_tiles_02', pisoCor: '#d9b48c', tapete: '', janela: false, porta: false, quadros: false, cortina: '' } }),
  O('azu', 'azulejo', [0, 0, -2.77], { params: { largura: 6.56, altura: 1.12, cor: '#f1f5f5', friso: '#7a4a2b' } }),
  O('prat', 'prateleira_paes', [-0.95, 0, -2.55], { params: { largura: 2.7, niveis: 3, base: 1.2, passo: 0.44 } }),
  O('let', 'letreiro', [-0.95, 2.66, -2.74], { params: { texto: 'Padaria da Neide', largura: 2.5, altura: 0.4 } }),
  O('giz', 'quadro_giz', [1.62, 1.45, -2.74], { params: { titulo: 'Bom dia!', linhas: ['Pão na chapa|5,00', 'Café coado|4,00', 'Pão de queijo|6,00', 'Bolo do dia|8,00'], largura: 1.35, altura: 1.05 } }),
  O('bal', 'balcao_vitrine', [0, 0, -0.55], { params: { largura: 4.0, vitrine: 2.7 } }),
  M('cx', 'CashRegister_01', [1.45, 1.02, -0.58], 180), M('caf', 'vintage_electric_kettle', [2.35, 1.02, -2.4], -20),
  O('b2', 'forma', [2.35, 0, -2.42], { params: { tipo: 'caixa', tamanho: [1.5, 1.0, 0.6], cor: '#8a5a34' } }),
  M('t1', 'strawberry_chocolate_cake', [-1.55, 0.415, -0.5], 10, 1.35), M('t2', 'carrot_cake', [-1.0, 0.415, -0.5], 40, 1.35), M('t3', 'strawberry_chocolate_cake', [0.35, 0.415, -0.5], 60, 1.35),
  O('p1', 'paes', [-0.35, 0.415, -0.5], { params: { n: 14, largura: 0.6, fundo: 0.28, semente: 4 } }), O('p2', 'paes', [-0.9, 0.71, -0.58], { params: { n: 16, largura: 0.85, fundo: 0.24, semente: 8 } }),
  ...[0, 1, 2, 3, 4].map((i) => M('cr' + i, 'croissant', [0.0 + i * 0.17, 0.71, -0.58], 60 + i * 17, 0.85)),
  O('l1', 'pendente', [-1.1, 3.05, -0.4], { params: { fio: 0.55, forca: 0.7, luz: '#ffeacc' } }), O('l2', 'pendente', [0.55, 3.05, -0.4], { params: { fio: 0.55, forca: 0.7, luz: '#ffeacc' } }),
  M('pl', 'potted_plant_01', [-2.85, 0, -2.2], 0, 1), O('sol', 'raio_sol', [-1.6, 1.7, 0.2], { params: { forca: 0.13, inclina: -0.85 } }),
  ...x];
const NEIDE = { height: 1.1, batom: '#b03a44', brinco: '#e8b64c', top: { color: '#f3d9a4', type: 'polo', sleeves: 'short' }, bottom: { color: '#3b4a5c', type: 'pants' }, shoes: '#3a2a20', hair: { style: 'cacheado_longo', color: '#2b1a12' }, skin: '#a86b43', avental: { cor: '#a63c2a', faixa: '#7f2c1f', texto: 'NEIDE' } };
const neide = (pos, giro, x = {}) => { const { overrides = {}, ...r } = x; return P('neide', 'mulher', pos, giro, { ...r, overrides: { ...NEIDE, ...overrides } }); };
const NX = 0.35, NZ = -1.22; // atrás do balcão
const CAM = (dx = 0, dz = 0, ly = 1.42, fov = 42) => fixo([NX + 0.12 + dx, 1.5, 2.45 + dz * 0.8], [NX + dx * 0.4, ly + 0.05, -1.0], fov);
const cel = (tela, pos, giro, etapa, extra = {}, par = {}, x = {}) => O('cel', 'celular_tela', pos, { giro, ...(Array.isArray(etapa) ? { etapa } : {}), params: { tela, extra, ...(Array.isArray(etapa) ? {} : { progress: etapa ?? 1 }), ...par }, ...x });
// celular grande em primeiro plano, padaria desfocada atrás
const CAM_CEL = fixo([0.1, 1.45, 3.3], [0.1, 1.42, -0.2], 40);
const C1 = [0.36, 0.86, 0.55], H1 = { altura: 1.15 }; // celular à direita, Neide à esquerda
const C1b = [0.36, 0.7, 0.55], H1b = { altura: 1.0 };
const C2A = [-0.17, 0.95, 0.5], C2B = [0.38, 0.95, 0.5];

// ---------- quarto do golpista ----------
const ESCURO = { fundo: 'interior', chao: 'madeira', nuvens: false, ceu: 'sala_real', ceuForca: 0.2, sol: 0.12, exposicao: 1.05 };
const HOMEM = { top: { color: '#5b6b8c', type: 'moletom', sleeves: 'long' }, bottom: { color: '#23262d', type: 'pants' }, shoes: '#111', hair: { style: 'topete', color: '#2a1c14' }, face: { beard: true, facialHairColor: '#2a1c14' }, skin: '#d9a679' };
const QUARTO = (x = []) => [
  O('sala', 'comodo', [0, 0, 0], { params: { largura: 5.0, fundo: 4.6, altura: 2.8, parede: '#46536b', piso: 'laminate_floor', pisoCor: '#6b5a4c', tapete: '', janela: true, janelaX: -1.35, noite: false, porta: false, quadros: false, cortina: '#2b3346' } }),
  M('mesa', 'metal_office_desk', [0.35, 0, -1.0]), O('lz1', 'luz', [0.35, 1.25, -0.4], { params: { cor: '#6fb4ff', forca: 3.2, alcance: 4 } }), O('lz2', 'luz', [2.0, 2.2, -1.7], { params: { cor: '#b36bff', forca: 3.5, alcance: 4.5 } }), O('lz3', 'luz', [-0.6, 2.3, 1.6], { params: { cor: '#ffd2a0', forca: 7, alcance: 7 } }), ...x];

// ================= TOMADAS =================
// 1 — Cuidado: devolver um Pix errado
T(0, (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('chave', C1b, -8, [[a, 0.45], [ev('Pix') - 0.1, 0.76], [b, 1]], { chave: 'outra.chave@pix' }, H1b)]),
  personagens: [neide([-0.5, NZ], 12, { acoes: [cab('idle', a - 1, b + 1, { expressao: 'worried' })] })],
  camera: CAM_CEL,
  textos: [{ texto: 'PIX ERRADO?', de: 0, ate: b, estilo: 'titulo', tamanho: 1.55 }],
  fluxos: [{ material: 'dinheiro', origem: [0.36, 1.45, 0.65], destino: [-0.5, 2.5, 1.5], taxa: 12, tamanho: 0.085, arco: 0.35, de: ev('um Pix'), ate: b }],
}));
// 2 — pode te fazer pagar duas vezes.
T('pode te', (a, b) => ({
  ambiente: MANHA, objetos: PAD(),
  personagens: [neide([NX, NZ], 0, { acoes: [{ clip: 'surprised', de: a - 0.2, ate: b + 1, expressao: 'surprised' }] })],
  camera: CAM(0, 0, 1.46),
  fluxos: [{ material: 'dinheiro', origem: [NX + 0.35, 1.05, -0.35], destino: [NX - 0.55, 2.5, 0.9], taxa: 13, tamanho: 0.07, arco: 0.1, de: a, ate: b }],
  elementos: [cart('PIX 1', '− R$ 1.800', VERM, [0.3, 0.17], a + 0.1, b, { largura: 0.42, tamanho: 1.15 }), cart('PIX 2', '− R$ 1.800', VERM, [0.72, 0.17], ev('duas'), b, { largura: 0.42, tamanho: 1.15 })],
  transicao: 'flash',
}));
// 3 — A Neide tem uma padaria.
T('A Neide tem', (a, b) => ({
  ambiente: MANHA, objetos: PAD([O('pc', 'paes', [NX - 0.05, 1.02, -0.62], { params: { n: 12, largura: 0.5, fundo: 0.26, semente: 11 } })]),
  personagens: [neide([NX, NZ], 0, { acoes: [{ clip: 'wave', de: a + 0.2, ate: b + 1, expressao: 'happy' }] })],
  camera: CAM(-0.35, 0.1),
  elementos: [etq('Neide · personagem fictícia', [0.5, 0.15], a + 0.15, b, OURO, 1.05)],
}));
// 4 — Sete da manhã, o celular apita:
T('Sete da', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('recebido', [NX - 0.4, 1.022, -0.34], 14, [[a, 0], [ev('apita:'), 0], [ev('apita:') + 0.35, 1]], {}, { altura: 0.4, inclina: 12, vibra: [ev('apita:') - 0.05, b + 1] })]),
  personagens: [neide([NX, NZ], 0, { viraPara: [{ em: ev('celular'), alvo: -20 }], acoes: [cab('idle', a - 1, b + 1, { expressao: 'neutral' })] })],
  camera: fixo([NX - 0.14, 1.52, 2.1], [NX - 0.16, 1.52, -0.8], 42),
  elementos: [etq('7h da manhã', [0.5, 0.125], a + 0.1, b, AMAR, 1.1)],
}));
// 5 — caíram mil e oitocentos reais.
T('caíram mil', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('recebido', C1, -8, [[a, 0.2], [a + 0.45, 1]], {}, H1)]),
  personagens: [neide([-0.5, NZ], 12, { acoes: [{ clip: 'surprised', de: a + 0.5, ate: b + 1, expressao: 'surprised' }] })],
  camera: CAM_CEL,
  fluxos: [{ material: 'moeda', origem: [0.36, 2.6, 0.75], destino: [0.36, 0.5, 0.9], taxa: 20, tamanho: 0.04, de: a + 0.3, ate: b }],
}));
// 6 — Um minuto depois, um homem liga,
T('Um minuto', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('chamada', C1, -8, 1, { hora: '07:01' }, { ...H1, vibra: [a, b + 1] })]),
  personagens: [neide([-0.5, NZ], 12, { acoes: [cab('look_around', a - 0.5, b + 1, { expressao: 'worried' })] })],
  camera: CAM_CEL,
}));
// 7 — quase chorando:
T('quase chorando', (a, b) => ({
  ambiente: ESCURO, objetos: QUARTO(),
  personagens: [P('hom', 'homem', [0.35, 0.05], 0, { overrides: { ...HOMEM, held: { R: 'celular', L: 'none' } }, acoes: [{ clip: 'telefone', de: a - 1, ate: b + 1, expressao: 'sad' }, cab('shake_head', a, b + 1, { expressao: 'sad' })] })],
  camera: fixo([0.45, 1.5, 2.3], [0.35, 1.38, 0.05], 42),
  transicao: 'flash',
}));
// 8 — "Moça, mandei errado!  (o golpista fala, boca sincronizada)
T('"Moça, mandei', (a, b) => ({
  ambiente: ESCURO, objetos: QUARTO(),
  personagens: [P('hom', 'homem', [0.35, 0.05], 0, { overrides: { ...HOMEM, held: { R: 'celular', L: 'none' } }, acoes: [{ clip: 'telefone', de: a - 1, ate: b + 1, expressao: 'sad' }, fala(a, b, { mascara: ['head', 'face', 'armL'], expressao: 'sad' })] })],
  camera: fixo([0.42, 1.52, 1.95], [0.35, 1.46, 0.05], 42),
}));
// 9 — Devolve nessa outra chave?"
T('Devolve nessa', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('conversa', C1, -8, [[a, 0.45], [ev('Devolve') + 0.1, 0.5], [ev('chave?"') + 0.2, 1]], { hora: '07:02', chave: 'outra.chave@pix' }, H1)]),
  personagens: [neide([-0.5, NZ], 12, { overrides: { held: { R: 'celular', L: 'none' } }, acoes: [{ clip: 'telefone', de: a - 1, ate: b + 1, expressao: 'sad' }] })],
  camera: CAM_CEL,
}));
// 9 — E agora, o que você faria?
T('E agora, o', (a, b) => ({
  ambiente: MANHA, objetos: PAD(),
  personagens: [neide([NX, NZ], 0, { acoes: [{ clip: 'think', de: a - 0.4, ate: b + 1, expressao: 'thinking' }] })],
  camera: CAM(0, -0.4, 1.47),
  textos: [{ texto: 'O QUE VOCÊ\nFARIA?', de: a + 0.1, ate: b, estilo: 'titulo', tamanho: 1.35 }],
}));
// 10 — Letra A
const LET = (rot, man, cor, a, b) => [cart(rot, man, cor, [0.5, 0.165], a + 0.05, b, { largura: 0.8, tamanho: 1.3 })];
T('Letra A:', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('chave', C1b, -8, [[a, 0], [b, 0.72]], { chave: 'outra.chave@pix' }, H1b)]),
  personagens: [neide([-0.5, NZ], 12, { acoes: [cab('nod', a + 0.4, b + 1, { expressao: 'neutral' })] })],
  camera: CAM_CEL,
  elementos: LET('LETRA A', 'Devolve na chave que ele passou', VERM, a, b),
}));
// 11 — Letra B
T('Letra B:', (a, b) => ({
  ambiente: MANHA, objetos: PAD(),
  personagens: [neide([NX, NZ], 0, { overrides: { held: { R: 'dinheiro', L: 'dinheiro' }, face: { sunglasses: true } }, acoes: [{ clip: 'cheer', de: ev('gasta.') - 0.3, ate: b + 1, expressao: 'happy' }] })],
  camera: CAM(0.1, -0.25, 1.5),
  fluxos: [{ material: 'dinheiro', origem: [NX, 3.0, -0.6], destino: [NX, 1.1, 0.4], taxa: 14, tamanho: 0.075, de: ev('gasta.') - 0.3, ate: b }],
  elementos: LET('LETRA B', 'Fica quieta e gasta', AMAR, a, b),
}));
// 12 — Letra C
T('Letra C:', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('extrato', C1b, -8, [[a, 0], [b, 0.24]], {}, H1b)]),
  personagens: [neide([-0.5, NZ], 12, { acoes: [cab('idle', a - 1, b + 1, { expressao: 'thinking' })] })],
  camera: CAM_CEL,
  elementos: LET('LETRA C', 'Devolve pelo extrato do banco', AZUL, a, b),
}));
// 13 — Três... dois... um.
T('Três...', (a, b) => ({
  ambiente: MANHA, objetos: PAD([O('cont', 'contagem', [NX - 0.2, 1.08, -0.05], { params: { tempos: [a, ev('dois...'), ev('um.'), b], raio: 0.25 } })]),
  personagens: [neide([NX + 0.45, NZ], -8, { acoes: [{ clip: 'shrug', de: a, ate: b + 1, expressao: 'thinking' }] })],
  camera: CAM(0, 0.35, 1.55),
  elementos: [cart('A', 'Na chave que ele passou', VERM, [0.5, 0.115], a, b, { largura: 0.7, tamanho: 0.95 }), cart('B', 'Fica quieta e gasta', AMAR, [0.5, 0.195], a, b, { largura: 0.7, tamanho: 0.95 }), cart('C', 'Pelo extrato do banco', AZUL, [0.5, 0.275], a, b, { largura: 0.7, tamanho: 0.95 })],
}));
// 14 — Quem foi de A, caiu no golpe.
const CELS = (n = 6) => Array.from({ length: n }, (_, i) => O('cx' + i, 'celular_tela', [-0.35 + i * 0.28, 0.79, -0.78 + (i % 2) * 0.12], { giro: -14 + i * 7, params: { tela: i % 3 === 0 ? 'chamada' : i % 3 === 1 ? 'conversa' : 'recebido', altura: 0.24, inclina: 18, extra: { hora: '07:0' + i } } }));
T('Quem foi de', (a, b) => ({
  ambiente: ESCURO, objetos: QUARTO([M('note', 'classic_laptop', [1.0, 0.79, -1.2], -165), ...CELS()]),
  personagens: [P('hom', 'homem', [0.35, -1.75], 0, { overrides: HOMEM, acoes: [{ clip: 'cheer', de: ev('caiu') - 0.1, ate: b + 1, expressao: 'happy' }] })],
  camera: fixo([0.35, 1.45, 1.75], [0.35, 1.42, -1.2], 44),
  elementos: [cart('LETRA A', 'Caiu no golpe', VERM, [0.44, 0.15], a + 0.1, b, { largura: 0.62 }), ico('x', [0.85, 0.15], ev('caiu'), b, 0.095)],
  transicao: 'flash',
}));
// 15 — O dinheiro vai pra outra conta,
T('O dinheiro vai', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('chave', C2A, 10, 1, { chave: 'outra.chave@pix' }, { altura: 0.98 }), O('cel2', 'celular_tela', C2B, { giro: -14, params: { tela: 'recebido', altura: 0.98, cor: '#5a1420', extra: { hora: '07:05', valor: '+ R$ 1.800' } } })]),
  personagens: [],
  camera: CAM_CEL,
  fluxos: [{ material: 'dinheiro', origem: [-0.17, 1.5, 0.62], destino: [0.38, 1.5, 0.62], taxa: 6, tamanho: 0.055, arco: 0.22, dispersao: 0.05, espalha: 0.05, de: a, ate: b }],
  elementos: [etq('conta do golpista', [0.7, 0.2], ev('outra'), b, VERM, 0.95)],
}));
// 16 — e ele ainda contesta o primeiro Pix.
T('e ele ainda', (a, b) => ({
  ambiente: ESCURO, objetos: QUARTO([cel('contestacao', [0.72, 0.85, 0.45], -10, [[a, 0], [ev('contesta'), 0.3], [ev('primeiro'), 1]], { hora: '07:09' }, { altura: 1.08 })]),
  personagens: [P('hom', 'homem', [-0.05, -0.22], 14, { overrides: HOMEM, acoes: [{ clip: 'point', de: a - 0.2, ate: b + 1, params: { side: 'L', dir: 'side' }, expressao: 'happy' }] })],
  camera: fixo([0.36, 1.45, 3.3], [0.36, 1.42, -0.2], 42),
}));
// 17 — A Neide paga duas vezes.
T('A Neide paga', (a, b) => ({
  ambiente: MANHA, objetos: PAD(),
  personagens: [neide([NX, NZ], 0, { acoes: [cab('shake_head', a, b + 1, { expressao: 'sad' }), { clip: 'surprised', de: a - 0.5, ate: b + 1, expressao: 'sad' }] })],
  camera: CAM(0.1, -0.35),
  fluxos: [{ material: 'dinheiro', origem: [NX - 0.3, 1.05, -0.35], destino: [NX + 0.75, 2.4, 0.9], taxa: 12, tamanho: 0.07, arco: 0.1, de: a, ate: b }],
  elementos: [cart('DEVOLUÇÃO', '− R$ 1.800', VERM, [0.3, 0.17], a + 0.1, b, { largura: 0.42, tamanho: 1.15 }), cart('CONTESTAÇÃO', '− R$ 1.800', VERM, [0.72, 0.17], ev('duas'), b, { largura: 0.42, tamanho: 1.15 })],
  transicao: 'flash',
}));
// 18 — Quem foi de B, se complicou.
T('Quem foi de', (a, b) => ({
  ambiente: MANHA, objetos: PAD(),
  personagens: [neide([NX, NZ], 0, { overrides: { held: { R: 'dinheiro', L: 'none' } }, acoes: [cab('look_around', a - 0.3, b + 1, { expressao: 'worried' })] })],
  camera: CAM(0.1, -0.5, 1.46),
  elementos: [cart('LETRA B', 'Se complicou', AMAR, [0.44, 0.15], a + 0.1, b, { largura: 0.62 }), ico('alerta', [0.85, 0.15], ev('se'), b, 0.1)],
}));
// 19 — Ficar com dinheiro que veio por erro pode ser crime,
T('Ficar com', (a, b) => ({
  ambiente: MANHA, objetos: PAD(),
  personagens: [neide([NX, NZ], 0, { overrides: { held: { R: 'dinheiro', L: 'dinheiro' } }, acoes: [cab('idle', a - 1, ev('pode'), { expressao: 'worried' }), cab('shake_head', ev('pode'), b + 1, { expressao: 'surprised' })] })],
  camera: CAM(-0.05, -0.35, 1.5),
  elementos: [cart('CÓDIGO PENAL · ART. 169', 'Apropriar-se de coisa que veio por erro', VERM, [0.5, 0.165], ev('pode') - 0.1, b, { largura: 0.82, tamanho: 1.1 })],
}));
// 20 — com até um ano de detenção.
T('com até um', (a, b) => ({
  ambiente: MANHA, objetos: PAD(),
  personagens: [neide([NX, NZ], 0, { acoes: [{ clip: 'surprised', de: a - 0.3, ate: b + 1, expressao: 'surprised' }] })],
  camera: CAM(-0.05, -0.7, 1.52),
  elementos: [cart('PENA', 'Detenção de 1 mês a 1 ano, ou multa', VERM, [0.5, 0.155], a, b, { largura: 0.82, tamanho: 1.15 })],
}));
// 21 — A certa é a C.
T('A certa', (a, b) => ({
  ambiente: MANHA, objetos: PAD(),
  personagens: [neide([NX, NZ], 0, { acoes: [{ clip: 'point', de: a - 0.1, ate: b + 1, params: { side: 'L', dir: 'up' }, expressao: 'happy' }] })],
  camera: CAM(0, -0.45, 1.5),
  elementos: [cart('LETRA C', 'Resposta certa', VERDE, [0.44, 0.15], a + 0.1, b, { largura: 0.62 }), ico('v', [0.85, 0.15], ev('C.') - 0.05, b, 0.1)],
  transicao: 'flash',
}));
// 22 — Abre o extrato, toca naquele Pix e aperta devolver.
T('Abre o', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('extrato', [0.1, 0.68, 0.62], -4, [[a, 0], [ev('toca') - 0.05, 0.24], [ev('Pix'), 0.38], [ev('Pix') + 0.45, 0.62], [ev('aperta'), 0.78], [ev('devolver.') + 0.1, 0.88], [ev('devolver.') + 0.5, 1]], {}, { altura: 1.2 })]),
  personagens: [],
  camera: CAM_CEL,
  elementos: [etq('1. abre o extrato', [0.5, 0.125], a + 0.05, ev('toca') - 0.05, AZUL, 1.05), etq('2. toca naquele Pix', [0.5, 0.125], ev('toca') - 0.05, ev('aperta') - 0.05, AZUL, 1.05), etq('3. aperta devolver', [0.5, 0.125], ev('aperta') - 0.05, b, VERDE, 1.05)],
}));
// 23 — O dinheiro volta pra mesma conta de onde saiu.
T('O dinheiro volta', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('extrato', C2A, 10, 1, {}, { altura: 0.98 }), O('cel2', 'celular_tela', C2B, { giro: -14, etapa: [[a, 0], [ev('conta'), 0], [ev('conta') + 0.4, 1]], params: { tela: 'recebido', altura: 0.98, cor: '#1c4a3a', extra: { hora: '07:12' } } })]),
  personagens: [],
  camera: CAM_CEL,
  fluxos: [{ material: 'dinheiro', origem: [-0.17, 1.5, 0.62], destino: [0.38, 1.5, 0.62], taxa: 6, tamanho: 0.055, arco: 0.22, dispersao: 0.05, espalha: 0.05, de: a, ate: b }],
  elementos: [etq('conta de onde saiu', [0.68, 0.2], ev('mesma'), b, VERDE, 0.95)],
}));
// 24 — Manda pra sua mãe, antes que o celular dela apite.
T('Manda pra', (a, b) => ({
  ambiente: MANHA, objetos: PAD([cel('recebido', [NX - 0.02, 1.022, -0.36], 0, [[a, 0], [ev('apite.'), 0], [ev('apite.') + 0.3, 1]], { hora: '09:30' }, { altura: 0.34, inclina: 12, vibra: [ev('apite.'), b + 1] })]),
  personagens: [neide([NX + 0.36, NZ], -6, { acoes: [{ clip: 'wave', de: a + 0.1, ate: b + 1, params: { side: 'L' }, expressao: 'happy' }] }),
    P('mae', 'velhinha', [NX - 0.42, NZ - 0.02], 8, { overrides: { hair: { style: 'bun', color: '#a9a6a2' }, top: { color: '#7d5aa6', sleeves: 'long' } }, acoes: [cab('idle', a - 1, ev('apite.'), { expressao: 'happy' }), cab('surprised', ev('apite.'), b + 1, { expressao: 'surprised' })] })],
  camera: CAM(-0.05, 0.35, 1.5),
  textos: [{ texto: 'MANDA PRA\nSUA MÃE', de: a + 0.1, ate: b, estilo: 'titulo', tamanho: 1.3 }],
}));

B.montar();
