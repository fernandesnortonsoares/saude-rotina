// Receitas (1 porção), grupos do rodízio e metas de nutrientes.
// Ingredientes em gramas CRUS, ligados a window.ALIMENTOS. "peso" = peso aproximado do prato pronto (g),
// usado para comparar com o que a pessoa registra que comeu.
const R = (nome, peso, tempo, marmita, ing, modo) => ({ nome, peso, tempo, marmita, ing, modo });
const AZ = ['azeite', 3];

window.RECEITAS = {
  // Café: ovos (4 ovos)
  ov_tomate: R('Ovos mexidos com tomate e orégano', 280, 10, false, [['ovo', 200], ['tomate', 100], AZ], ['Aqueça o azeite e refogue o tomate picado por 2 minutos.', 'Junte os ovos batidos com 1 pitada de sal e mexa em fogo baixo até firmar.', 'Finalize com orégano.']),
  ov_espinafre: R('Ovos mexidos com espinafre e queijo branco', 250, 10, false, [['ovo', 200], ['espinafre', 30], ['minas', 30], AZ], ['Murche o espinafre picado no azeite por 1 minuto.', 'Junte os ovos batidos e mexa em fogo baixo.', 'Desligue e misture o queijo em cubinhos.']),
  ov_requeijao: R('Ovos mexidos cremosos com requeijão e cebolinha', 215, 8, false, [['ovo', 200], ['requeijao', 15], ['salsa', 5], AZ], ['Bata os ovos com o requeijão.', 'Cozinhe em fogo bem baixo mexendo sempre, para ficar cremoso.', 'Finalize com cebolinha picada.']),
  ov_caipira: R('Ovos mexidos caipira (cebola, pimentão e tomate)', 320, 12, false, [['ovo', 200], ['cebola', 50], ['pimentao', 30], ['tomate', 60], AZ], ['Refogue cebola e pimentão no azeite por 3 minutos.', 'Junte o tomate e cozinhe 1 minuto.', 'Acrescente os ovos batidos e mexa até firmar.']),
  ov_frango: R('Ovos mexidos com frango desfiado', 245, 10, false, [['ovo', 200], ['peito', 60], AZ], ['Use frango já cozido e desfiado (pode ser sobra do almoço).', 'Aqueça o frango no azeite, junte os ovos batidos e mexa.', 'Tempere com orégano.']),
  ov_cogumelo: R('Ovos mexidos com cogumelos e queijo minas', 270, 12, false, [['ovo', 200], ['cogumelo', 50], ['minas', 30], AZ], ['Doure os cogumelos fatiados no azeite por 3 minutos.', 'Junte os ovos batidos e mexa.', 'Desligue e misture o queijo.']),
  ov_abobrinha: R('Ovos mexidos com abobrinha e parmesão', 290, 12, false, [['ovo', 200], ['abobrinha', 100], ['parmesao', 10], AZ], ['Refogue a abobrinha ralada no azeite até secar a água.', 'Junte os ovos batidos e mexa.', 'Finalize com parmesão.']),
  bacon: R('Bacon bem sequinho (2 fatias)', 12, 5, false, [['bacon', 20]], ['Doure as fatias em frigideira sem óleo até ficarem sequinhas.', 'Escorra em papel-toalha.']),
  fc_mamao: R('Mamão papaia', 150, 2, false, [['mamao', 150]], ['Corte meio mamão e retire as sementes.']),
  fc_morango: R('Morangos', 100, 2, false, [['morango', 100]], ['Lave e sirva.']),
  fc_banana: R('Meia banana prata', 60, 1, false, [['banana', 60]], ['Sirva junto com os ovos.']),
  fc_laranja: R('Laranja', 180, 2, false, [['laranja', 180]], ['Descasque e coma em gomos (inteira, não em suco).']),
  fc_pera: R('Pera', 150, 1, false, [['pera', 150]], ['Lave e sirva com casca.']),

  // Almoço: saladas (com 5 g de azeite e limão)
  sl_alface: R('Salada de alface, tomate, pepino e sementes de abóbora', 165, 8, true, [['alface', 60], ['tomate', 50], ['pepino', 40], ['sem_abobora', 10], ['azeite', 5], ['limao', 10]], ['Lave e corte as verduras.', 'Tempere com azeite, limão e pouco sal na hora de comer.']),
  sl_rucula: R('Salada de rúcula, tomate-cereja e cenoura', 155, 8, true, [['rucula', 50], ['tomate', 60], ['cenoura', 40], ['azeite', 5], ['limao', 10]], ['Rale a cenoura e corte os tomates ao meio.', 'Tempere na hora.']),
  sl_repolho: R('Salada de repolho, cenoura e salsinha', 155, 10, true, [['repolho', 90], ['cenoura', 50], ['salsa', 10], ['azeite', 5], ['limao', 10]], ['Fatie o repolho bem fino e rale a cenoura.', 'Misture a salsinha e tempere com limão e azeite.']),
  sl_beterraba: R('Salada de alface, beterraba ralada e tomate', 155, 8, true, [['alface', 50], ['beterraba', 50], ['tomate', 50], ['azeite', 5], ['limao', 10]], ['Rale a beterraba crua.', 'Monte sobre a alface e o tomate.']),
  sl_palmito: R('Salada de alface, palmito, tomate e milho', 165, 6, true, [['alface', 50], ['palmito', 40], ['tomate', 40], ['milho', 30], ['azeite', 5]], ['Escorra palmito e milho.', 'Misture tudo e tempere.']),
  sl_arabe: R('Salada árabe (pepino, tomate, cebola e hortelã)', 155, 10, true, [['pepino', 60], ['tomate', 60], ['cebola', 20], ['salsa', 10], ['azeite', 5], ['limao', 10]], ['Pique tudo em cubinhos.', 'Tempere com limão, azeite e hortelã.']),
  sl_manga: R('Salada de folhas, manga e sementes de abóbora', 145, 8, true, [['alface', 50], ['rucula', 40], ['manga', 40], ['sem_abobora', 10], ['azeite', 5]], ['Corte a manga em cubinhos.', 'Misture com as folhas e as sementes.']),

  // Almoço: proteínas (cru → pronto)
  pr_lombo_grelhado: R('Lombo de porco grelhado', 150, 20, true, [['lombo', 200], ['alho', 3], ['limao', 10], AZ], ['Tempere as fatias com alho e limão por 15 minutos.', 'Grelhe 4 minutos de cada lado.']),
  pr_lombo_assado: R('Lombo de porco assado com ervas', 150, 45, true, [['lombo', 200], ['alho', 3], ['cebola', 20], AZ], ['Tempere com alho, cebola e ervas.', 'Asse coberto a 200 °C por 30 minutos e descoberto por mais 15.']),
  pr_frango_grelhado: R('Filé de frango grelhado', 150, 15, true, [['peito', 200], ['alho', 3], ['limao', 10], AZ], ['Tempere com alho e limão.', 'Grelhe 5 minutos de cada lado.']),
  pr_frango_tiras: R('Frango em tiras acebolado com tomate e pimentão', 250, 20, true, [['peito', 200], ['cebola', 60], ['pimentao', 30], ['tomate', 60], ['azeite', 5]], ['Doure as tiras no azeite.', 'Junte cebola e pimentão; depois o tomate.', 'Cozinhe 5 minutos.']),
  pr_coxa: R('Coxa e sobrecoxa assadas sem pele', 150, 40, true, [['sobrecoxa', 220], ['alho', 3], ['limao', 10]], ['Retire a pele e tempere com alho, limão e páprica.', 'Asse a 200 °C por 35 a 40 minutos.']),
  pr_tilapia: R('Tilápia assada ao limão', 150, 20, true, [['tilapia', 200], ['limao', 15], AZ], ['Tempere com limão, alho e pouco sal.', 'Asse a 200 °C por 15 a 20 minutos.']),
  pr_figado: R('Fígado acebolado', 200, 15, true, [['figado', 120], ['cebola', 80], ['alho', 3], ['azeite', 5]], ['Tempere com alho e limão por 10 minutos.', 'Grelhe 2 a 3 minutos de cada lado (não passe do ponto).', 'Doure a cebola em rodelas e junte.']),

  // Almoço: verduras refogadas (100 g pronto)
  vd_couve: R('Couve refogada com alho', 100, 5, true, [['couve', 110], ['alho', 2], AZ], ['Fatie fino e refogue no alho por 2 minutos.']),
  vd_brocolis: R('Brócolis refogado com alho', 100, 10, true, [['brocolis', 120], ['alho', 2], AZ], ['Cozinhe no vapor 5 minutos e salteie no alho.']),
  vd_espinafre: R('Espinafre refogado com alho', 100, 5, true, [['espinafre', 150], ['alho', 2], AZ], ['Refogue até murchar.']),
  vd_vagem_cenoura: R('Vagem e cenoura refogadas', 100, 12, true, [['vagem', 60], ['cenoura', 50], ['alho', 2], AZ], ['Cozinhe no vapor 6 minutos e refogue.']),
  vd_repolho_chuchu: R('Repolho e chuchu refogados', 100, 12, true, [['repolho', 60], ['chuchu', 60], ['alho', 2], AZ], ['Refogue o chuchu em cubos 5 minutos, junte o repolho e cozinhe mais 3.']),
  vd_vagem: R('Vagem refogada', 100, 10, true, [['vagem', 110], ['alho', 2], AZ], ['Cozinhe no vapor e refogue no alho.']),
  vd_abobrinha: R('Abobrinha refogada', 100, 8, true, [['abobrinha', 120], ['alho', 2], AZ], ['Refogue em rodelas até dourar levemente.']),

  // Almoço: raízes (100 g pronto)
  rz_abobora: R('Abóbora cozida', 100, 15, true, [['abobora', 110]], ['Cozinhe no vapor até ficar macia.']),
  rz_batata_doce: R('Batata-doce cozida', 100, 20, true, [['batata_doce', 110]], ['Cozinhe com casca e descasque depois.']),
  rz_batata: R('Batata cozida', 100, 20, true, [['batata', 110]], ['Cozinhe em água até ficar macia.']),
  rz_mandioquinha: R('Mandioquinha cozida', 100, 15, true, [['mandioquinha', 110]], ['Cozinhe em água até ficar macia.']),
  rz_mandioca: R('Mandioca cozida', 100, 25, true, [['mandioca', 110]], ['Cozinhe na panela de pressão por 10 minutos.']),
  rz_inhame: R('Inhame cozido', 100, 20, true, [['inhame', 110]], ['Cozinhe com casca e descasque depois.']),

  // Tarde: frutas e complementos
  ft_maca: R('Maçã', 130, 1, true, [['maca', 130]], ['Lave e coma com casca.']),
  ft_pera: R('Pera', 150, 1, true, [['pera', 150]], ['Lave e coma com casca.']),
  ft_goiaba: R('Goiaba', 150, 1, true, [['goiaba', 150]], ['Lave e coma com casca.']),
  ft_tangerina: R('Tangerina', 150, 1, true, [['tangerina', 150]], ['Descasque e coma em gomos.']),
  ft_morango: R('Morangos', 100, 1, true, [['morango', 100]], ['Lave e sirva.']),
  ft_mamao: R('Mamão papaia', 150, 2, true, [['mamao', 150]], ['Corte e retire as sementes.']),
  ft_abacate: R('Abacate com limão', 100, 3, false, [['abacate', 100], ['limao', 5]], ['Amasse com limão, sem açúcar.']),
  cp_castanha: R('2 castanhas-do-pará', 8, 0, true, [['castanha', 8]], ['Não passe de 2 por dia (muito selênio).']),
  cp_abacate: R('¼ de abacate', 50, 2, false, [['abacate', 50]], ['Sirva com limão.']),
  cp_nozes: R('1 colher de nozes', 15, 0, true, [['noz', 15]], ['Sirva junto com a fruta.']),

  // Noite: sopas de fubá (400 ml)
  sp_chuchu: R('Sopa de fubá com chuchu, cenoura e abobrinha + ovo pochê', 450, 25, false, [['cebola', 40], ['alho', 5], ['fuba', 20], ['chuchu', 50], ['cenoura', 50], ['abobrinha', 50], ['ovo', 50]], ['Refogue cebola e alho, junte 500 ml de água e os legumes.', 'Dissolva o fubá em água fria e junte mexendo; cozinhe 10 minutos.', 'Quebre o ovo na sopa nos últimos 3 minutos.']),
  sp_abobora: R('Sopa de fubá com abóbora e couve + queijo minas', 430, 25, false, [['cebola', 40], ['alho', 5], ['fuba', 20], ['abobora', 100], ['couve', 50], ['minas', 30]], ['Cozinhe a abóbora no caldo de cebola e alho.', 'Engrosse com o fubá; junte a couve fatiada no fim.', 'Sirva com o queijo em cubos.']),
  sp_vagem: R('Sopa de fubá com cenoura, vagem e abobrinha + cottage', 445, 25, false, [['cebola', 40], ['alho', 5], ['fuba', 20], ['cenoura', 50], ['vagem', 50], ['abobrinha', 50], ['cottage', 45]], ['Cozinhe os legumes no caldo.', 'Engrosse com o fubá.', 'Sirva com 3 colheres de cottage.']),
  sp_espinafre: R('Sopa de fubá com espinafre e tomate + parmesão', 410, 25, false, [['cebola', 40], ['alho', 5], ['fuba', 20], ['espinafre', 80], ['tomate', 70], ['parmesao', 10]], ['Refogue o tomate, junte água e engrosse com o fubá.', 'Acrescente o espinafre no fim.', 'Finalize com parmesão.']),
  // Noite: latas
  lt_sardinha_tomate: R('Sardinha com tomate e cebola', 185, 5, false, [['sardinha', 85], ['tomate', 70], ['cebola', 30], ['limao', 5]], ['Escorra bem a sardinha.', 'Misture com tomate e cebola picados e limão.']),
  lt_sardinha_pepino: R('Sardinha com pepino e cebola', 185, 5, false, [['sardinha', 85], ['pepino', 70], ['cebola', 30], ['limao', 5]], ['Escorra a sardinha e misture com pepino e cebola.']),
  lt_atum: R('Atum com cenoura e pepino', 220, 5, false, [['atum', 120], ['cenoura', 50], ['pepino', 50], AZ], ['Escorra o atum e misture com cenoura ralada e pepino.']),
  lt_sardinha_salsa: R('Sardinha com tomate e salsinha', 165, 5, false, [['sardinha', 85], ['tomate', 50], ['salsa', 10], ['cebola', 20]], ['Amasse levemente a sardinha e misture tudo.']),
  livre: R('Noite em família: lanche livre', 0, 0, false, [], ['Veja as dicas da noite em família.']),

  // Ceia
  ce_iogurte_nozes: R('Iogurte natural com nozes', 185, 1, false, [['iogurte', 170], ['noz', 15]], ['Misture e sirva.']),
  ce_leite: R('Leite morno com canela', 200, 3, false, [['leite', 200], ['canela', 1]], ['Aqueça o leite e polvilhe canela.']),
  ce_queijo_nozes: R('Queijo minas com nozes', 45, 1, false, [['minas', 30], ['noz', 15]], ['Sirva em cubos.']),
  ce_iogurte_chia: R('Iogurte natural com chia', 175, 1, false, [['iogurte', 170], ['chia', 5]], ['Misture e deixe 5 minutos.']),
  ce_queijo_cha: R('Queijo branco com chá de camomila', 230, 3, false, [['minas', 30], ['camomila', 2]], ['Prepare o chá sem açúcar.']),
  ce_cha: R('Chá de camomila sem açúcar', 200, 3, false, [['camomila', 2]], ['Use um sachê em 200 ml de água quente.'])
};

// Grupos do rodízio: a variação do dia = (dia da semana + número da semana) % tamanho.
window.GRUPOS = {
  ovos: { nome: 'Ovos do café', v: ['ov_tomate', 'ov_espinafre', 'ov_requeijao', 'ov_caipira', 'ov_frango', 'ov_cogumelo', 'ov_abobrinha'] },
  bacon: { nome: 'Bacon', v: ['bacon'] },
  fruta_cafe: { nome: 'Fruta do café', v: ['fc_mamao', 'fc_morango', 'fc_banana', 'fc_laranja', 'fc_pera'] },
  salada: { nome: 'Salada', v: ['sl_alface', 'sl_rucula', 'sl_repolho', 'sl_beterraba', 'sl_palmito', 'sl_arabe', 'sl_manga'] },
  proteina: { nome: 'Carne do almoço', v: ['pr_lombo_grelhado', 'pr_frango_grelhado', 'pr_tilapia', 'pr_coxa', 'pr_lombo_assado', 'pr_frango_tiras'] },
  figado: { nome: 'Fígado (1 vez por semana)', v: ['pr_figado'] },
  verdura: { nome: 'Verdura refogada', v: ['vd_couve', 'vd_brocolis', 'vd_vagem_cenoura', 'vd_espinafre', 'vd_repolho_chuchu', 'vd_vagem', 'vd_abobrinha'] },
  raiz: { nome: 'Raiz', v: ['rz_abobora', 'rz_batata_doce', 'rz_batata', 'rz_mandioquinha', 'rz_mandioca', 'rz_inhame'] },
  fruta_tarde: { nome: 'Fruta da tarde', v: ['ft_maca', 'ft_abacate', 'ft_pera', 'ft_maca', 'ft_goiaba', 'ft_tangerina', 'ft_morango'] },
  complemento: { nome: 'Complemento da tarde', v: ['cp_castanha', 'cp_abacate', 'cp_nozes'] },
  sopa: { nome: 'Sopa da noite', v: ['sp_chuchu', 'sp_abobora', 'sp_vagem', 'sp_espinafre'] },
  lata: { nome: 'Lata da noite', v: ['lt_sardinha_tomate', 'lt_sardinha_pepino', 'lt_atum', 'lt_sardinha_salsa'] },
  livre: { nome: 'Noite em família', v: ['livre'] },
  ceia: { nome: 'Ceia', v: ['ce_iogurte_nozes', 'ce_leite', 'ce_queijo_nozes', 'ce_iogurte_chia', 'ce_queijo_cha'] },
  cha: { nome: 'Chá', v: ['ce_cha'] }
};

// Plano modelo usando grupos (0 = domingo).
window.PLANO_GRUPOS = (() => {
  const p = {};
  for (let wd = 0; wd < 7; wd++) {
    p[wd] = {
      cafe: ['ovos', 'fruta_cafe'].concat([1, 4, 6].includes(wd) ? ['bacon'] : []),
      almoco: ['salada', wd === 3 ? 'figado' : 'proteina', 'verdura', 'raiz'],
      tarde: ['fruta_tarde', 'complemento'],
      noite: [wd === 1 ? 'livre' : [2, 4, 6].includes(wd) ? 'sopa' : 'lata'],
      ceia: [wd === 1 ? 'cha' : 'ceia']
    };
  }
  return p;
})();

window.semanaISO = (iso) => { const d = new Date(iso + 'T12:00:00'); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const dn = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dn); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y) / 86400000 + 1) / 7); };
window.receitaDoDia = (grupo, iso) => { const g = window.GRUPOS[grupo]; if (!g) return null; const wd = new Date(iso + 'T12:00:00').getDay(); return g.v[(wd + window.semanaISO(iso)) % g.v.length]; };

// Nutrientes de uma receita (fator = proporção comida da porção)
window.NUTR_KEYS = ['kcal', 'prot', 'carb', 'gord', 'fibra', 'vita', 'vitc', 'vitd', 'vite', 'vitk', 'b1', 'b2', 'b3', 'b6', 'fol', 'b12', 'ca', 'fe', 'mg', 'zn', 'k', 'na', 'p', 'cu', 'se'];
window.nutrReceita = (rk, fator = 1) => {
  const r = window.RECEITAS[rk], o = {}; window.NUTR_KEYS.forEach((k) => (o[k] = 0));
  if (!r) return o;
  r.ing.forEach(([a, g]) => { const al = window.ALIMENTOS[a]; if (!al) return; window.NUTR_KEYS.forEach((k) => (o[k] += ((al.n[k] || 0) * g * fator) / 100)); });
  return o;
};

// Metas diárias (referência DRI / IOM, ajustadas pelo questionário e pelos exames)
window.NUTR_INFO = {
  kcal: ['Calorias', 'kcal'], prot: ['Proteína', 'g'], carb: ['Carboidrato', 'g'], gord: ['Gordura', 'g'], fibra: ['Fibras', 'g'],
  vita: ['Vitamina A', 'mcg'], vitc: ['Vitamina C', 'mg'], vitd: ['Vitamina D', 'mcg'], vite: ['Vitamina E', 'mg'], vitk: ['Vitamina K', 'mcg'],
  b1: ['Vitamina B1', 'mg'], b2: ['Vitamina B2', 'mg'], b3: ['Vitamina B3 (niacina)', 'mg'], b6: ['Vitamina B6', 'mg'], fol: ['Folato (B9)', 'mcg'], b12: ['Vitamina B12', 'mcg'],
  ca: ['Cálcio', 'mg'], fe: ['Ferro', 'mg'], mg: ['Magnésio', 'mg'], zn: ['Zinco', 'mg'], k: ['Potássio', 'mg'], na: ['Sódio', 'mg'], p: ['Fósforo', 'mg'], cu: ['Cobre', 'mg'], se: ['Selênio', 'mcg']
};
window.metasNutrientes = (a = {}, exames = []) => {
  const idade = a.nascimento ? Math.floor((Date.now() - new Date(a.nascimento)) / 31557600000) : 40;
  const h = a.sexo !== 'Feminino';
  const peso = Number(a.peso) || (h ? 75 : 62), alt = Number(a.altura) || (h ? 172 : 160);
  const has = (k, v) => (Array.isArray(a[k]) ? a[k].includes(v) : a[k] === v);
  const ativ = (a.atividade_atual || []).filter((x) => x !== 'Nada').length ? 1.45 : 1.3;
  const tmb = 10 * peso + 6.25 * alt - 5 * idade + (h ? 5 : -161);
  let kcal = Math.round((tmb * ativ) / 50) * 50;
  if (has('objetivos', 'Emagrecer')) kcal -= 300;
  if (has('objetivos', 'Ganhar peso')) kcal += 300;
  const rins = has('cond_rins', 'Doença renal crônica') || has('cond_rins', 'Diálise');
  const perda = a.perda_musculo && a.perda_musculo !== 'Não';
  const protKg = rins ? 0.8 : perda || idade >= 60 || has('objetivos', 'Ganhar músculo') ? 1.2 : 1.0;
  const m = {
    kcal, prot: Math.round(peso * protKg), carb: Math.round((kcal * 0.45) / 4), gord: Math.round((kcal * 0.3) / 9),
    fibra: h ? (idade > 50 ? 30 : 38) : idade > 50 ? 21 : 25,
    vita: h ? 900 : 700, vitc: h ? 90 : 75, vitd: idade > 70 ? 20 : 15, vite: 15, vitk: h ? 120 : 90,
    b1: h ? 1.2 : 1.1, b2: h ? 1.3 : 1.1, b3: h ? 16 : 14, b6: idade > 50 ? (h ? 1.7 : 1.5) : 1.3, fol: 400, b12: 2.4,
    ca: (h && idade > 70) || (!h && idade > 50) ? 1200 : 1000, fe: !h && idade <= 50 ? 18 : 8, mg: h ? 420 : 320, zn: h ? 11 : 8,
    k: h ? 3400 : 2600, na: 2000, p: 700, cu: 0.9, se: 55
  };
  const lim = { vita: 3000, vitd: 100, vite: 1000, b6: 100, ca: idade > 50 ? 2000 : 2500, fe: 45, mg: null, zn: 40, na: 2000, se: 400, cu: 10 };
  const motivos = {};
  if (has('cond_coracao', 'Pressão alta') || has('cond_coracao', 'Pré-hipertensão')) { m.na = 1500; lim.na = 1500; motivos.na = 'Pressão alta: limite menor de sódio.'; }
  if (rins) { motivos.prot = 'Doença nos rins: proteína sem aumento.'; motivos.k = 'Doença nos rins: confirme com o médico a quantidade de potássio.'; }
  if (has('cond_ossos', 'Osteoporose')) { m.ca = 1200; motivos.ca = 'Osteoporose: mais cálcio.'; }
  if (has('cond_metab', 'Diabetes tipo 2') || has('cond_metab', 'Pré-diabetes') || has('cond_metab', 'Diabetes tipo 1')) { m.carb = Math.round((kcal * 0.4) / 4); m.fibra += 5; motivos.carb = 'Glicose: carboidrato um pouco menor e mais fibras.'; }
  if (idade > 50) motivos.b12 = 'Acima de 50 anos o corpo absorve menos B12: atenção a ovos, carnes, peixes e leite.';
  const baixos = { 'Vitamina D': 'vitd', 'Vitamina B12': 'b12', Ferritina: 'fe', Hemoglobina: 'fe', 'Cálcio': 'ca' };
  exames.forEach((e) => { const k = baixos[e.exame]; if (k && e.ref_min != null && e.valor < e.ref_min) motivos[k] = `Seu último exame de ${e.exame} veio baixo: o plano reforça alimentos ricos nesse nutriente.`; });
  return { m, lim, motivos, idade, gestante: a.gestante === 'Sim' };
};
// Parte da meta diária esperada em cada refeição
window.DIVISAO = { cafe: 0.25, almoco: 0.35, tarde: 0.1, noite: 0.2, ceia: 0.1 };

// ---------- Ajuste de energia (versão 2.1) ----------
// O plano ficava em 1.300–1.600 kcal, abaixo da necessidade de quem quer preservar músculo.
// Aumenta raiz, ceia e proteína, põe azeite na salada e na verdura e uma segunda fruta à tarde.
// O fígado fica menor para não passar do limite de vitamina A e cobre.
(function ajustarEnergia() {
  const RC = window.RECEITAS, G = window.GRUPOS;
  Object.values(RC).forEach((r) => { r.ing = r.ing.map((x) => [...x]); r.modo = [...r.modo]; }); // separa listas compartilhadas
  const escala = (rk, f) => { const r = RC[rk]; r.ing = r.ing.map(([a, g]) => [a, Math.round(g * f)]); if (r.peso) r.peso = Math.round(r.peso * f / 5) * 5; };
  const soma = (rk, a, g, dica) => { const r = RC[rk]; const i = r.ing.find((x) => x[0] === a); if (i) i[1] += g; else r.ing.push([a, g]); if (r.peso) r.peso += g; if (dica) r.modo.push(dica); };
  G.raiz.v.forEach((rk) => escala(rk, 1.6));
  G.ceia.v.forEach((rk) => escala(rk, 1.4));
  G.sopa.v.forEach((rk) => escala(rk, 1.4));
  G.proteina.v.forEach((rk) => escala(rk, 1.2));
  G.salada.v.forEach((rk) => soma(rk, 'azeite', 10, 'Regue com 1 colher de sopa de azeite.'));
  G.verdura.v.forEach((rk) => soma(rk, 'azeite', 8, 'Finalize com 1 colher de chá de azeite.'));
  [...new Set(G.fruta_tarde.v)].forEach((rk) => soma(rk, 'banana', 90, 'Coma também 1 banana pequena junto com a proteína do lanche.'));
  const fg = RC.pr_figado; fg.ing = fg.ing.map(([a, g]) => [a, a === 'figado' ? 100 : g]); fg.peso -= 20;
})();
