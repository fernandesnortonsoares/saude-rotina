// Versão 2.5: desenhos animados originais dos exercícios, exercícios novos, dia leve,
// respiração guiada, restrições alimentares por pessoa, receitas novas, jejum opcional
// e os 4 pilares no relatório semanal. Carregado antes do app.js e depois do v4.js.

// ---------- ALIMENTOS E RECEITAS NOVOS ----------
(function () {
  const z = { kcal: 0, prot: 0, gord: 0, carb: 0, fibra: 0, ca: 0, mg: 0, p: 0, fe: 0, na: 0, k: 0, cu: 0, zn: 0, vita: 0, b1: 0, b2: 0, b6: 0, b3: 0, vitc: 0, vitd: 0, vite: 0, vitk: 0, b12: 0, fol: 0, se: 0 };
  const A = (k, nome, secao, un, gun, n) => (window.ALIMENTOS[k] = window.ALIMENTOS[k] || { nome, secao, un, gun, fonte: 'TACO/USDA, valores aproximados', n: { ...z, ...n } });
  A('arroz', 'Arroz branco cozido', 'Despensa', 'kg', 1000, { kcal: 128, prot: 2.5, gord: 0.2, carb: 28.1, fibra: 1.6, ca: 4, mg: 2, p: 18, fe: 0.1, na: 1, k: 15, zn: 0.5, b1: 0.02 });
  A('feijao', 'Feijão carioca cozido', 'Despensa', 'kg', 1000, { kcal: 76, prot: 4.8, gord: 0.5, carb: 13.6, fibra: 8.5, ca: 27, mg: 42, p: 87, fe: 1.3, na: 2, k: 255, zn: 0.7, fol: 50, b1: 0.04 });
  A('aveia', 'Aveia em flocos', 'Despensa', 'un', 250, { kcal: 394, prot: 13.9, gord: 8.5, carb: 66.6, fibra: 9.1, ca: 48, mg: 119, p: 153, fe: 4.4, na: 5, k: 336, zn: 2.6, b1: 0.55 });
  A('pao', 'Pão integral', 'Despensa', 'un', 500, { kcal: 253, prot: 9.4, gord: 3.7, carb: 49.9, fibra: 6.9, ca: 132, mg: 54, p: 130, fe: 3, na: 506, k: 155, zn: 1.4 });
  A('mel', 'Mel', 'Despensa', 'un', 300, { kcal: 309, carb: 84, k: 25 });
  A('tamara', 'Tâmara seca', 'Frutas', 'un', 250, { kcal: 282, prot: 2.5, carb: 75, fibra: 8, ca: 39, mg: 43, k: 656, fe: 1 });
  A('berinjela', 'Berinjela', 'Verduras e legumes', 'kg', 1000, { kcal: 19, prot: 0.7, carb: 4.5, fibra: 2.5, k: 120, mg: 10, vitk: 3.5 });
  A('gengibre', 'Gengibre', 'Verduras e legumes', 'kg', 1000, { kcal: 80, prot: 1.8, carb: 18, fibra: 2, k: 415, mg: 43 });
  const R = (nome, peso, tempo, marmita, ing, modo, flags) => ({ nome, peso, tempo, marmita, ing, modo, flags: flags || [] });
  const RC = window.RECEITAS, G = window.GRUPOS;
  Object.assign(RC, {
    sl_maca_repolho: R('Salada de maçã, repolho roxo e cenoura', 185, 10, false, [['maca', 60], ['repolho', 60], ['cenoura', 40], ['limao', 5], ['azeite', 10]], ['Rale a cenoura e corte o repolho bem fino.', 'Junte a maçã em cubinhos com limão para não escurecer.', 'Tempere com azeite e uma pitada de sal.']),
    sl_laranja_rucula: R('Salada de laranja, rúcula e beterraba', 190, 10, false, [['laranja', 80], ['rucula', 40], ['beterraba', 50], ['azeite', 10]], ['Cozinhe ou rale a beterraba.', 'Descasque a laranja e corte em gomos.', 'Misture com a rúcula e regue com azeite.']),
    sl_manga_alface: R('Salada de manga, alface e pepino', 180, 10, false, [['manga', 60], ['alface', 60], ['pepino', 50], ['limao', 5], ['azeite', 10]], ['Corte a manga e o pepino em cubos.', 'Misture com a alface rasgada.', 'Tempere com limão, azeite e uma pitada de sal.']),
    cp_pasta_abacate: R('Pastinha de abacate com ervas e palitos de cenoura', 110, 5, false, [['abacate', 60], ['limao', 5], ['salsa', 3], ['cenoura', 40]], ['Amasse o abacate com limão, salsinha e uma pitada de sal.', 'Sirva com palitos de cenoura.']),
    cp_pasta_cenoura: R('Pastinha de cenoura com gengibre e pepino', 120, 15, false, [['cenoura', 80], ['gengibre', 3], ['azeite', 5], ['limao', 5], ['pepino', 40]], ['Cozinhe a cenoura até ficar macia.', 'Bata com gengibre, limão e azeite.', 'Sirva com rodelas de pepino.']),
    cp_pasta_berinjela: R('Pastinha de berinjela com alho e limão', 110, 30, false, [['berinjela', 100], ['alho', 3], ['azeite', 5], ['limao', 5]], ['Asse a berinjela inteira até a casca murchar (cerca de 25 minutos).', 'Retire a polpa e amasse com alho, limão e azeite.']),
    rz_arroz_feijao: R('Arroz com feijão', 200, 30, true, [['arroz', 100], ['feijao', 100]], ['Prepare o arroz e o feijão do seu jeito, com pouco sal e pouco óleo.']),
    ft_vitamina: R('Vitamina de banana com aveia e mel', 320, 5, false, [['banana', 100], ['leite', 200], ['aveia', 15], ['mel', 5]], ['Bata tudo no liquidificador e beba em seguida.'], ['acucar']),
    ft_tamara: R('Iogurte com tâmara picada', 130, 3, false, [['iogurte', 100], ['tamara', 30]], ['Pique a tâmara e misture ao iogurte.'], ['acucar']),
    vazio: R('Sem opção para as suas restrições: ajuste em Meu plano', 0, 0, false, [], ['Troque este item em Meu plano.'])
  });
  G.salada.v.push('sl_maca_repolho', 'sl_laranja_rucula', 'sl_manga_alface');
  G.complemento.v.push('cp_pasta_abacate', 'cp_pasta_cenoura', 'cp_pasta_berinjela');
  G.raiz.v.push('rz_arroz_feijao');
  G.fruta_tarde.v.push('ft_vitamina', 'ft_tamara');
})();

// ---------- RESTRIÇÕES DE CADA PESSOA ----------
const RESTR = {
  'Arroz': ['arroz'], 'Feijão': ['feijao'], 'Pão': ['pao'], 'Massas': [], 'Carne vermelha': [], 'Porco': ['lombo', 'bacon'], 'Frango': ['peito', 'sobrecoxa', 'figado'],
  'Peixe': ['tilapia', 'sardinha', 'atum'], 'Leite e derivados': ['leite', 'iogurte', 'minas', 'parmesao', 'requeijao', 'cottage'], 'Ovo': ['ovo'], 'Aveia e integrais': ['aveia', 'pao'],
  'Castanhas e amendoim': ['castanha', 'noz'], 'Lactose': ['leite', 'iogurte', 'minas', 'requeijao', 'cottage'], 'Glúten': ['pao', 'aveia'], 'Amendoim': [],
  'Vegetariano': ['lombo', 'bacon', 'peito', 'sobrecoxa', 'figado', 'tilapia', 'sardinha', 'atum'],
  'Vegano': ['lombo', 'bacon', 'peito', 'sobrecoxa', 'figado', 'tilapia', 'sardinha', 'atum', 'ovo', 'leite', 'iogurte', 'minas', 'parmesao', 'requeijao', 'cottage', 'mel']
};
let _restrCache = { ref: null, bloq: new Set(), palavras: [], acucar: false };
function restricoes() {
  const a = window.S?.assess?.answers || {};
  if (_restrCache.ref === a) return _restrCache;
  const lista = [...(a.nao_come || []), ...(a.alergias || []), ...(a.dieta_tipo || [])];
  const bloq = new Set(lista.flatMap((x) => RESTR[x] || []));
  const semAc = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const palavras = semAc(a.nao_gosta || '').split(/[,;\n]| e /).map((s) => s.trim()).filter((s) => s.length > 2);
  const cond = JSON.stringify([a.cond_metab || []]);
  const acucar = /Diabetes|Pré-diabetes/.test(cond);
  _restrCache = { ref: a, bloq, palavras, acucar, semAc };
  return _restrCache;
}
window.receitaPermitida = (rk) => {
  const r = window.RECEITAS[rk]; if (!r) return false;
  const c = restricoes();
  if (c.acucar && (r.flags || []).includes('acucar')) return false;
  if (r.ing.some(([al]) => c.bloq.has(al))) return false;
  if (c.palavras.length) { const txt = c.semAc(r.nome + ' ' + r.ing.map(([al]) => window.ALIMENTOS[al]?.nome).join(' ')); if (c.palavras.some((p) => txt.includes(p))) return false; }
  return true;
};
window.receitaDoDia = (grupo, iso) => {
  const g = window.GRUPOS[grupo]; if (!g) return null;
  const v = g.v.filter((rk) => window.receitaPermitida(rk));
  if (!v.length) return 'vazio';
  const wd = new Date(iso + 'T12:00:00').getDay();
  return v[(wd + window.semanaISO(iso)) % v.length];
};

// ---------- DESENHOS ANIMADOS DOS EXERCÍCIOS (originais) ----------
// pose: h cabeça, n pescoço, e cotovelo, w punho, p quadril, k joelho, a tornozelo; e2/w2/k2/a2 = braço e perna de trás
const P = (h, n, e, w, p, k, a, x) => ({ h, n, e, w, p, k, a, ...(x || {}) });
const EM_PE = P([100, 40], [100, 58], [100, 88], [102, 115], [100, 115], [100, 148], [100, 180]);
const ANIM = {
  'Marcha no lugar': { A: P([100, 40], [100, 58], [112, 82], [122, 98], [100, 115], [124, 124], [118, 154], { e2: [90, 86], w2: [84, 110] }), B: P([100, 40], [100, 58], [90, 86], [84, 110], [100, 115], [100, 148], [100, 180], { e2: [112, 82], w2: [122, 98], k2: [124, 124], a2: [118, 154] }), d: 1.2 },
  'Círculos de braços': { A: P([100, 40], [100, 58], [118, 46], [136, 36], [100, 115], [100, 148], [100, 180]), B: P([100, 40], [100, 58], [84, 48], [68, 40], [100, 115], [100, 148], [100, 180]), d: 1.4 },
  'Sentar e levantar da cadeira': { A: P([108, 62], [106, 80], [125, 92], [145, 92], [90, 138], [125, 138], [125, 180]), B: P([105, 38], [104, 56], [125, 70], [145, 72], [100, 112], [108, 146], [118, 180]), prop: 'cadeira', d: 3 },
  'Flexão na parede': { A: P([128, 50], [122, 66], [140, 72], [158, 76], [100, 118], [95, 150], [90, 180]), B: P([142, 54], [134, 70], [140, 92], [158, 76], [106, 118], [97, 150], [90, 180]), prop: 'parede', d: 2.6 },
  'Remada com mochila': { A: P([142, 70], [126, 78], [126, 104], [126, 130], [86, 106], [88, 143], [88, 180]), B: P([142, 70], [126, 78], [104, 90], [112, 108], [86, 106], [88, 143], [88, 180]), prop: 'mesa', d: 2.4 },
  'Subir no degrau': { A: P([85, 40], [85, 58], [85, 88], [87, 115], [85, 115], [108, 132], [118, 160], { k2: [85, 148], a2: [85, 180] }), B: P([112, 22], [112, 40], [112, 70], [114, 97], [112, 97], [116, 128], [118, 160], { k2: [100, 128], a2: [96, 150] }), prop: 'degrau', d: 2.8 },
  'Ponte': { A: P([40, 168], [56, 170], [80, 175], [100, 176], [110, 173], [140, 145], [150, 178]), B: P([42, 166], [58, 164], [80, 175], [100, 176], [110, 142], [140, 140], [150, 178]), d: 2.6 },
  'Ponta dos pés': { A: EM_PE, B: P([100, 30], [100, 48], [100, 78], [102, 105], [100, 105], [100, 138], [100, 170]), d: 2 },
  'Prancha na mesa': { A: P([140, 60], [132, 74], [148, 92], [150, 110], [95, 120], [80, 150], [65, 180]), B: P([141, 59], [133, 73], [148, 92], [150, 110], [96, 117], [80, 150], [65, 180]), prop: 'mesa2', d: 3 },
  'Elevação lateral com garrafas': { A: EM_PE, B: P([100, 40], [100, 58], [124, 60], [148, 60], [100, 115], [100, 148], [100, 180]), d: 2.4 },
  'Agachamento parcial': { A: P([100, 40], [100, 58], [122, 66], [144, 66], [100, 115], [102, 148], [104, 180]), B: P([92, 62], [94, 80], [118, 84], [140, 84], [80, 128], [112, 140], [104, 180]), d: 2.6 },
  'Afundo com apoio': { A: P([100, 40], [100, 58], [100, 88], [102, 115], [100, 115], [112, 148], [122, 180], { k2: [88, 148], a2: [78, 180] }), B: P([100, 60], [100, 78], [100, 108], [102, 134], [100, 135], [124, 142], [122, 180], { k2: [84, 168], a2: [70, 178] }), d: 2.8 },
  'Equilíbrio num pé só': { A: P([100, 40], [100, 58], [124, 64], [146, 66], [100, 115], [100, 148], [100, 180], { e2: [76, 64], w2: [54, 66], k2: [116, 136], a2: [110, 160] }), B: P([103, 40], [102, 58], [126, 62], [148, 62], [100, 115], [100, 148], [100, 180], { e2: [78, 66], w2: [56, 70], k2: [116, 136], a2: [110, 160] }), d: 2.2 },
  'Andar para trás com apoio': { A: P([100, 40], [100, 58], [100, 88], [102, 115], [100, 115], [108, 148], [116, 180], { k2: [92, 148], a2: [84, 180] }), B: P([98, 40], [98, 58], [98, 88], [100, 115], [98, 115], [90, 148], [82, 180], { k2: [106, 148], a2: [114, 180] }), d: 1.6 },
  'Postura na parede': { A: P([93, 40], [90, 58], [88, 88], [88, 115], [88, 115], [90, 148], [96, 180]), B: P([89, 41], [88, 58], [88, 88], [88, 115], [88, 115], [90, 148], [96, 180]), prop: 'parede_esq', d: 3 },
  'Alongamento de panturrilha': { A: P([135, 50], [130, 66], [146, 74], [158, 78], [110, 115], [125, 148], [128, 180], { k2: [92, 150], a2: [72, 180] }), B: P([140, 53], [134, 69], [147, 76], [158, 78], [114, 117], [127, 148], [128, 180], { k2: [94, 150], a2: [72, 180] }), prop: 'parede', d: 3.5 },
  'Alongamento do peito': { A: P([100, 40], [100, 58], [82, 64], [72, 48], [100, 115], [100, 148], [100, 180]), B: P([110, 41], [106, 59], [82, 64], [72, 48], [100, 115], [100, 148], [100, 180]), prop: 'porta', d: 3.5 },
  'Alongamento cobra': { A: P([152, 166], [136, 170], [134, 176], [142, 180], [96, 175], [66, 177], [36, 178]), B: P([150, 128], [138, 145], [138, 165], [142, 180], [96, 174], [66, 177], [36, 178]), d: 3.5 },
  'Alongamento da parte de trás das pernas': { A: EM_PE, B: P([128, 122], [122, 106], [126, 134], [128, 158], [100, 112], [100, 148], [100, 180]), d: 3.5 },
  'Prancha com progressão': { A: P([150, 150], [138, 158], [140, 170], [146, 180], [100, 162], [72, 178], [50, 180]), B: P([151, 148], [139, 156], [140, 170], [146, 180], [100, 160], [70, 170], [40, 178]), d: 3 },
  'Caminhada leve': { A: P([100, 40], [100, 58], [90, 86], [84, 110], [100, 115], [110, 148], [118, 180], { e2: [110, 86], w2: [116, 110], k2: [92, 148], a2: [84, 180] }), B: P([100, 40], [100, 58], [110, 86], [116, 110], [100, 115], [92, 148], [84, 180], { e2: [90, 86], w2: [84, 110], k2: [110, 148], a2: [118, 180] }), d: 1.1 }
};
const PROPS = {
  cadeira: '<path d="M72 140 H120 M72 140 V100 M74 142 V180 M118 142 V180" stroke="#9aa0ac" stroke-width="5" fill="none" stroke-linecap="round"/>',
  parede: '<line x1="160" y1="20" x2="160" y2="180" stroke="#9aa0ac" stroke-width="6"/>',
  parede_esq: '<line x1="80" y1="20" x2="80" y2="180" stroke="#9aa0ac" stroke-width="6"/>',
  porta: '<line x1="70" y1="20" x2="70" y2="180" stroke="#9aa0ac" stroke-width="6"/>',
  mesa: '<path d="M128 130 H180 M134 132 V180 M176 132 V180" stroke="#9aa0ac" stroke-width="5" fill="none"/>',
  mesa2: '<path d="M140 110 H190 M146 112 V180 M186 112 V180" stroke="#9aa0ac" stroke-width="5" fill="none"/>',
  degrau: '<rect x="100" y="160" width="50" height="20" fill="#d9dce3"/>'
};
function animSVG(nome, tam = 84) {
  const an = ANIM[nome]; if (!an) return '';
  return `<svg class="anim-ex" data-ex="${esc(nome)}" viewBox="0 0 200 190" width="${tam}" height="${Math.round(tam * 0.95)}" role="img" aria-label="Desenho animado: ${esc(nome)}">${PROPS[an.prop] || ''}<line x1="10" y1="181" x2="190" y2="181" stroke="#c8ccd6" stroke-width="2"/><g class="corpo"></g></svg>`;
}
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function desenhaPose(g, p) {
  const L = (a, b, cor, w) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${cor}" stroke-width="${w}" stroke-linecap="round"/>`;
  const tras = '#b3aaf0', frente = '#5b4bdb';
  const pe = (a) => [a[0] + 11, a[1]];
  g.innerHTML = L(p.p, p.k2 || p.k, tras, 9) + L(p.k2 || p.k, p.a2 || p.a, tras, 9) + L(p.a2 || p.a, pe(p.a2 || p.a), tras, 7) + L(p.n, p.e2 || p.e, tras, 8) + L(p.e2 || p.e, p.w2 || p.w, tras, 8)
    + L(p.n, p.p, frente, 11) + L(p.p, p.k, frente, 9) + L(p.k, p.a, frente, 9) + L(p.a, pe(p.a), frente, 7) + L(p.n, p.e, frente, 8) + L(p.e, p.w, frente, 8)
    + `<circle cx="${p.h[0]}" cy="${p.h[1]}" r="13" fill="#ffd9cc" stroke="#ff7a59" stroke-width="4"/>`;
}
const poseEm = (an, t) => { const o = {}; for (const k of new Set([...Object.keys(an.A), ...Object.keys(an.B)])) { const a = an.A[k] || an.A[k.replace('2', '')], b = an.B[k] || an.B[k.replace('2', '')]; o[k] = lerp(a, b, t); } return o; };
let _animLoop = null;
function animarExercicios() {
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches || (S.profile?.config || {}).sem_animacao;
  const svgs = () => [...document.querySelectorAll('svg.anim-ex')];
  svgs().forEach((s) => desenhaPose(s.querySelector('.corpo'), poseEm(ANIM[s.dataset.ex], parado ? 1 : 0)));
  if (parado || _animLoop) return;
  const passo = (ms) => {
    const lista = svgs(); if (!lista.length) { _animLoop = null; return; }
    lista.forEach((s) => { const an = ANIM[s.dataset.ex]; const f = ((ms / 1000) % an.d) / an.d; const t = (1 - Math.cos(f * 2 * Math.PI)) / 2; desenhaPose(s.querySelector('.corpo'), poseEm(an, t)); });
    _animLoop = requestAnimationFrame(passo);
  };
  _animLoop = requestAnimationFrame(passo);
}

// ---------- EXERCÍCIOS NOVOS, DIA LEVE E TREINO ----------
EXS.push(
  ['Postura na parede', 'Calcanhares, quadril, costas e cabeça encostados na parede. Puxe o queixo levemente para trás.', '30 segundos', 1, [], 'equil'],
  ['Andar para trás com apoio', 'Perto de um corrimão ou bancada, dê passos curtos para trás, olhando por cima do ombro.', '10 passos, 2 vezes', 1, ['joelho'], 'equil'],
  ['Alongamento cobra', 'Deitado de barriga para baixo, apoie as mãos e suba o peito devagar, sem forçar a lombar.', '20 segundos, 2 vezes', 1, ['coluna'], 'along'],
  ['Alongamento da parte de trás das pernas', 'Em pé, joelhos levemente dobrados, desça as mãos em direção aos pés até sentir alongar.', '30 segundos', 1, ['coluna', 'pressao'], 'along'],
  ['Prancha com progressão', 'No chão, apoiado nos antebraços e joelhos. Quando ficar fácil, estique as pernas. Some 5 segundos por semana.', '20 a 40 segundos', 2, ['ombro', 'pressao', 'coluna'], 'forca']
);
const LEVE = [
  ['Caminhada leve', 'Caminhe num ritmo em que dá para conversar. Pode ser em casa, no quintal ou na rua.', '10 a 20 minutos', 1, [], 'leve'],
  ['Alongamento de panturrilha', 'Mãos na parede, uma perna atrás esticada, calcanhar no chão.', '30 segundos cada perna', 1, [], 'along'],
  ['Alongamento do peito', 'Mão na batente da porta, gire o corpo para o lado oposto.', '30 segundos cada lado', 1, ['ombro'], 'along'],
  ['Alongamento cobra', 'Deitado de barriga para baixo, apoie as mãos e suba o peito devagar.', '20 segundos, 2 vezes', 1, ['coluna'], 'along'],
  ['Postura na parede', 'Calcanhares, quadril, costas e cabeça na parede. Queixo levemente para trás.', '30 segundos', 1, [], 'equil']
];
const _montarTreinoOrig = montarTreino;
montarTreino = function (min) {
  const T = _montarTreinoOrig(min);
  const a = window.S?.assess?.answers || {};
  const idade = a.nascimento ? Math.floor((Date.now() - new Date(a.nascimento)) / 31557600000) : 0;
  const gest = /Sim/.test(JSON.stringify(a.gestante || ''));
  const filtra = (arr) => arr.filter((e) => !(gest && ['Prancha com progressão', 'Alongamento cobra', 'Ponte'].includes(e[0])) && !(idade >= 70 && e[3] > 1));
  T.forca = filtra(T.forca); T.fim = filtra(T.fim);
  if (idade >= 40 && !T.fim.some((e) => e[5] === 'equil')) { const eq = EXS.find((e) => e[0] === 'Equilíbrio num pé só'); if (eq) T.fim.unshift(eq); }
  if (S.treinoTipo === 'leve') return { evita: T.evita, voltas: 1, aquec: [], forca: LEVE.filter((e) => !e[4].some((c) => T.evita.includes(c))), fim: [], descanso: 0, leve: true };
  return T;
};
async function treinouForteOntem() { const t = await getDaily(addDias(hojeISO(), -1), 'treino'); return (t.voltas || 0) >= 3 || (t.minutos || 0) >= 15; }
const _renderTreinoOrig = renderTreino;
renderTreino = async function () {
  _renderTreinoOrig();
  const ontem = await treinouForteOntem().catch(() => false);
  const card = document.querySelector('#app .card');
  card.insertAdjacentHTML('beforeend', `<div class="row" style="margin-top:8px"><button class="s tt ${S.treinoTipo !== 'leve' ? 'tag' : ''}" data-t="forca">💪 Força</button><button class="s tt ${S.treinoTipo === 'leve' ? 'tag' : ''}" data-t="leve">🚶 Dia leve</button></div>
  ${ontem && S.treinoTipo !== 'leve' ? '<div class="alert" style="margin-top:8px">Ontem você treinou forte. Que tal um dia leve hoje? Treino forte todo dia sem descanso mantém o corpo em alerta e piora o sono.</div>' : ''}
  <label class="opts" style="display:flex;gap:8px;margin-top:8px"><input type="checkbox" id="semAnim" ${(S.profile.config || {}).sem_animacao ? 'checked' : ''}> Desenhos parados (sem animação)</label>`);
  document.querySelectorAll('.tt').forEach((b) => (b.onclick = () => { S.treinoTipo = b.dataset.t; renderTreino(); }));
  $('#semAnim').onchange = (e) => saveConfig({ sem_animacao: e.target.checked }).then(renderTreino);
  // desenho em cada exercício
  document.querySelectorAll('#app .it').forEach((it) => { const nome = (it.querySelector('b')?.textContent || '').replace(/ \((fácil|médio|difícil)\)$/, ''); if (ANIM[nome]) it.insertAdjacentHTML('afterbegin', `<div style="flex:none">${animSVG(nome, 76)}</div>`), (it.style.gridTemplateColumns = '80px 1fr auto'); });
  // desenho grande no cronômetro
  const ct = $('#cronTxt'); if (ct) ct.insertAdjacentHTML('beforebegin', '<div id="cronAnim" style="display:flex;justify-content:center"></div>');
  const obs = new MutationObserver(() => { const nome = ($('#cronTxt')?.textContent || '').split(' · ')[0].replace(/ \((fácil|médio|difícil)\)$/, ''); const box = $('#cronAnim'); if (box && ANIM[nome] && box.dataset.ex !== nome) { box.dataset.ex = nome; box.innerHTML = animSVG(nome, 190); animarExercicios(); } });
  if (ct) obs.observe(ct, { childList: true, characterData: true, subtree: true });
  $('#app').insertAdjacentHTML('beforeend', `<div class="card"><button class="b" id="irResp" style="width:100%">🌬️ Respiração guiada de 2 minutos</button></div>`);
  $('#irResp').onclick = () => go('respirar');
  animarExercicios();
};

// ---------- RESPIRAÇÃO GUIADA ----------
let _resp = null;
function renderRespirar() {
  clearInterval(_resp);
  $('#app').innerHTML = `<div class="card" style="text-align:center"><h2>Respiração lenta</h2><p class="mut">Puxe o ar pelo nariz em 4 tempos e solte devagar em 6 tempos. São cerca de 6 respirações por minuto. Soltar o ar mais devagar do que puxa ajuda o corpo a sair do modo de alerta.</p>
  <div style="display:grid;place-items:center;height:230px"><div id="bola" style="width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#b3aaf0,#5b4bdb);transition:all 4s ease-in-out;display:grid;place-items:center;color:#fff;font-weight:800">Pronto</div></div>
  <div id="respTxt" style="font-size:22px;font-weight:800;min-height:32px"></div><div class="mut" id="respTempo"></div>
  <div class="row" style="justify-content:center;margin-top:12px"><button class="b" id="respIni">▶ Começar 2 minutos</button><button class="s" id="respFim">Parar</button></div></div>
  <div class="card"><p class="mut" style="margin:0">Use antes de dormir, em momentos de ansiedade ou no fim do treino. Se sentir tontura, volte a respirar normalmente.</p></div>`;
  const bola = $('#bola'), txt = $('#respTxt');
  const fim = () => { clearInterval(_resp); _resp = null; };
  $('#respFim').onclick = () => { fim(); txt.textContent = 'Parado'; };
  $('#respIni').onclick = () => {
    fim(); let s = 0; const total = 120;
    const ciclo = () => { const f = s % 10; if (!document.getElementById('bola')) return fim();
      if (f === 0) { bola.style.transition = 'all 4s ease-in-out'; bola.style.width = bola.style.height = '200px'; txt.textContent = 'Puxe o ar…'; falar('Puxe'); bola.textContent = ''; }
      if (f === 4) { bola.style.transition = 'all 6s ease-in-out'; bola.style.width = bola.style.height = '90px'; txt.textContent = 'Solte devagar…'; falar('Solte devagar'); }
      $('#respTempo').textContent = `${Math.floor((total - s) / 60)}:${String((total - s) % 60).padStart(2, '0')}`;
      if (++s > total) { fim(); txt.textContent = 'Muito bem 🌿'; falar('Muito bem'); getDaily(hojeISO(), 'missoes').then((m) => setDaily(hojeISO(), 'missoes', { ...m, respirar: true })).catch(() => {}); } };
    ciclo(); _resp = setInterval(ciclo, 1000);
  };
}

// ---------- JEJUM OPCIONAL, DICA DA FRUTA E 4 PILARES ----------
function jejumBloqueio() {
  const a = window.S?.assess?.answers || {}, t = JSON.stringify(a);
  const m = [];
  if (/Diabetes/.test(t) && (a.insulina === 'Sim' || /glicose|insulina/i.test(JSON.stringify(a.rem_tipos || '')))) m.push('usa insulina ou remédio que baixa a glicose');
  if (/Sim/.test(JSON.stringify(a.gestante || ''))) m.push('está gestante ou amamentando');
  if (/compuls|anorex|bulim|transtorno alimentar/i.test(t)) m.push('marcou histórico de transtorno alimentar');
  if (a.nascimento && (Date.now() - new Date(a.nascimento)) / 31557600000 < 18) m.push('tem menos de 18 anos');
  if (a.peso && a.altura && a.peso / ((a.altura / 100) ** 2) < 18.5) m.push('está abaixo do peso');
  if (/pressão baixa|hipotens/i.test(t)) m.push('tem pressão baixa');
  return m;
}
function jejumHTML() {
  const b = jejumBloqueio(), cfg = S.profile.config || {};
  if (b.length) return `<div class="card"><h2>Jejum intermitente</h2><p class="mut">Não recomendado pelo app para você, porque a avaliação indica que você ${b.join(', ')}. Converse com o seu médico se tiver interesse.</p></div>`;
  return `<div class="card"><h2>Jejum intermitente (opcional)</h2><p class="mut">É um intervalo maior sem comer, por exemplo do jantar até o café. Não é obrigatório e não funciona para todos. Converse com o seu médico antes de começar.</p>
  <div class="row">${['Não faço', '12 horas', '14 horas'].map((o) => `<button class="s jj ${((cfg.jejum || 'Não faço') === o) ? 'tag' : ''}">${o}</button>`).join('')}</div>
  ${cfg.jejum && cfg.jejum !== 'Não faço' ? `<p>Janela escolhida: ${cfg.jejum}. Beba água, chá ou café sem açúcar no intervalo. Se sentir tontura, fraqueza ou tremor, coma algo e fale com o médico.</p>` : ''}</div>`;
}
function ligarJejum() { document.querySelectorAll('.jj').forEach((b) => (b.onclick = () => saveConfig({ jejum: b.textContent }).then(() => go('plano')))); }
function dicaFrutaHTML() {
  const forte = restricoes().acucar;
  return `<div class="${forte ? 'alert' : 'mut'}" style="margin:6px 0">🍎 ${forte ? 'Por causa da glicose, coma a fruta junto com proteína, gordura boa ou fibra (iogurte, queijo, castanha, chia). Assim o açúcar entra mais devagar no sangue.' : 'Dica: fruta junto com iogurte, queijo ou castanha sacia mais e o açúcar entra mais devagar.'}</div>`;
}
function pilaresHTML(a) {
  const media = (x) => (x && x.length ? x.reduce((s, v) => s + v, 0) / x.length : null);
  const pil = [
    ['🍽️ Alimentação', media(a.ad), 'cumprimento do plano'],
    ['🏋️ Treino', Math.min(100, (a.treinos / 5) * 100), `${a.treinos} dia(s) de treino (meta 5)`],
    ['😴 Descanso', media(a.sonoQ) != null ? media(a.sonoQ) * 10 : null, 'qualidade do sono'],
    ['💧 Água', media(a.copos) != null ? Math.min(100, (media(a.copos) / 10) * 100) : null, 'meta de 2,5 L por dia']
  ];
  const val = pil.filter((p) => p[1] != null);
  const fraco = val.length ? val.reduce((m, p) => (p[1] < m[1] ? p : m)) : null;
  return `<div class="card"><h2>Os 4 pilares da semana</h2><p class="mut">Treino, alimentação, descanso e água trabalham juntos: quando um falha, os outros rendem menos.</p>
  ${pil.map(([n, v, s]) => `<div style="display:grid;grid-template-columns:130px 1fr 44px;gap:8px;align-items:center;margin:8px 0"><span>${n}</span><div class="bar"><i style="width:${v ?? 0}%;background:${v == null ? '#ccc' : v >= 80 ? '#1d9e75' : v >= 50 ? '#ef9f27' : '#d85a30'}"></i></div><b>${v == null ? '—' : Math.round(v) + '%'}</b></div><div class="mut" style="font-size:12px;margin:-6px 0 4px">${s}</div>`).join('')}
  ${fraco ? `<div class="alert">O pilar mais fraco foi <b>${fraco[0].slice(3)}</b>. Foque nele na próxima semana.</div>` : ''}</div>`;
}
FRASES.push(
  'Reconstruir a vida pode começar num dia comum: arrume a cama e já é um começo.',
  'Se hoje deu para fazer só uma parte, reconheça e continue amanhã.',
  'Você não precisa de mais motivação. Precisa não desistir quando ela vai embora.',
  'Treino, comida, descanso e água: os quatro juntos fazem o resultado.',
  'Músculo é uma reserva para a velhice. Comece a guardar hoje.',
  'Levante da cadeira, suba na ponta dos pés: a circulação agradece.',
  'Comida de verdade não precisa de propaganda.',
  'Soltar o ar devagar acalma o corpo. Experimente agora.',
  'Pedir ajuda também é um passo para frente.',
  'Mudanças duradouras vêm de pequenas atitudes repetidas.',
  'Descanso faz parte do treino. Respeite o seu corpo.',
  'Cada recomeço é uma chance de fazer melhor.',
  'O corpo responde ao estímulo em qualquer idade.',
  'Constância nas pequenas coisas constrói as grandes.',
  'Escolha uma parte da sua vida para cuidar nesta semana.'
);
