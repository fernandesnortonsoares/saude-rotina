// v10.js — 2.18 (Fase 1): variedade para não repetir em 6 meses, rodízio de 182 dias, tela de receita,
// modo cozinhar, lista de compras com custo e modo família. Carregado depois do v9.js e antes do app.js.
(function () {
  const z = { kcal: 0, prot: 0, gord: 0, carb: 0, fibra: 0, ca: 0, mg: 0, p: 0, fe: 0, na: 0, k: 0, cu: 0, zn: 0, vita: 0, b1: 0, b2: 0, b6: 0, b3: 0, vitc: 0, vitd: 0, vite: 0, vitk: 0, b12: 0, fol: 0, se: 0 };
  const A = (k, nome, secao, un, gun, n) => (window.ALIMENTOS[k] = window.ALIMENTOS[k] || { nome, secao, un, gun, fonte: 'TACO/USDA, valores aproximados', n: { ...z, ...n } });
  A('berinjela', 'Berinjela', 'Verduras e legumes', 'un', 250, { kcal: 20, prot: 1.2, carb: 4.4, fibra: 2.9, k: 205, mg: 12 });
  A('gengibre', 'Gengibre', 'Verduras e legumes', 'g', 1, { kcal: 80, prot: 1.8, carb: 18, fibra: 2, k: 415 });
})();
(function () {
  const RC = window.RECEITAS, G = window.GRUPOS;
  const R = (nome, peso, tempo, marmita, ing, modo, x) => ({ nome, peso, tempo, marmita, ing, modo, flags: [], ...(x || {}) });
  const nomesG = {};
  const jaTem = (grupo, nome) => { if (!nomesG[grupo]) nomesG[grupo] = new Set(G[grupo].v.map((k) => (RC[k]?.nome || '').toLowerCase())); return nomesG[grupo].has(nome.toLowerCase()); };
  const add = (grupo, chave, r) => { if (RC[chave] || !G[grupo] || jaTem(grupo, r.nome)) return false; RC[chave] = r; G[grupo].v.push(chave); nomesG[grupo].add(r.nome.toLowerCase()); return true; };
  const cheio = (grupo, alvo) => G[grupo] && G[grupo].v.length >= alvo;
  const soma = (ing) => ing.reduce((s, x) => s + x[1], 0);
  const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);

  // ---------- OVOS DO CAFÉ (alvo 195) ----------
  const OV_ADD = [['tomate', 'tomate', 50], ['espinafre', 'espinafre', 30], ['minas', 'queijo minas', 30], ['requeijao', 'requeijão', 15], ['cebola', 'cebola', 30], ['pimentao', 'pimentão', 30],
    ['peito', 'frango desfiado', 50], ['cogumelo', 'cogumelos', 40], ['abobrinha', 'abobrinha', 40], ['cenoura', 'cenoura ralada', 30], ['brocolis', 'brócolis', 40], ['couve', 'couve', 25],
    ['milho', 'milho', 30], ['parmesao', 'parmesão', 10], ['cottage', 'cottage', 30], ['palmito', 'palmito', 40], ['salsa', 'cheiro-verde', 5]];
  const OV_PREP = [['mex', 'Ovos mexidos', ['Bata os ovos com uma pitada de sal.', 'Refogue os outros ingredientes no azeite por 2 minutos.', 'Junte os ovos e mexa em fogo baixo até firmar.'], 10],
    ['omel', 'Omelete', ['Bata os ovos com uma pitada de sal.', 'Despeje na frigideira untada com azeite e espalhe os outros ingredientes por cima.', 'Tampe e cozinhe em fogo baixo por 4 minutos; dobre ao meio.'], 12],
    ['frit', 'Fritada de forno', ['Bata os ovos e misture os outros ingredientes picados.', 'Coloque numa forma pequena untada.', 'Asse a 200 °C por 20 minutos, até firmar e dourar.'], 25],
    ['poche', 'Ovos pochê sobre refogado', ['Refogue os outros ingredientes no azeite.', 'Ferva água com um fio de vinagre, faça um redemoinho e quebre um ovo de cada vez.', 'Cozinhe 3 minutos e sirva sobre o refogado.'], 15],
    ['cozido', 'Ovos cozidos com salada', ['Cozinhe os ovos por 9 minutos e esfrie em água fria.', 'Pique os outros ingredientes e tempere com azeite.', 'Sirva os ovos em metades sobre a salada.'], 12],
    ['muffin', 'Muffins de ovo', ['Bata os ovos e misture os outros ingredientes picados.', 'Distribua em forminhas untadas.', 'Asse a 180 °C por 20 minutos.'], 25],
    ['tort', 'Tortilha de ovos', ['Refogue os outros ingredientes no azeite.', 'Despeje os ovos batidos por cima e cozinhe com tampa em fogo baixo.', 'Vire com a ajuda de um prato e doure o outro lado.'], 20],
    ['shak', 'Ovos no molho de tomate', ['Aqueça o molho de tomate com os outros ingredientes.', 'Abra espaços e quebre os ovos dentro do molho.', 'Tampe e cozinhe 6 minutos em fogo baixo.'], 20]];
  const pares = (L) => { const o = []; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) o.push([L[i], L[j]]); return o; };
  const OVP = pares(OV_ADD);
  for (let k = 0; !cheio('ovos', 195) && k < OVP.length * OV_PREP.length; k++) {
    const [a, b] = OVP[k % OVP.length], [pk, pn, modo, tempo] = OV_PREP[(k % OVP.length + Math.floor(k / OVP.length)) % OV_PREP.length];
    const ing = [['ovo', 200], [a[0], a[2]], [b[0], b[2]], ['azeite', 3]].concat(pk === 'shak' ? [['molho_tomate', 80]] : []);
    add('ovos', `g10_ov_${pk}_${a[0]}_${b[0]}`, R(`${pn} com ${a[1]} e ${b[1]}`, Math.round(soma(ing) / 5) * 5, tempo, pk === 'muffin' || pk === 'frit', ing, modo));
  }

  // ---------- FRUTAS DO CAFÉ E DA TARDE (alvo 195 cada) ----------
  const FRU = [['mamao', 'mamão'], ['morango', 'morango'], ['banana', 'banana'], ['laranja', 'laranja'], ['maca', 'maçã'], ['pera', 'pera'], ['goiaba', 'goiaba'], ['tangerina', 'tangerina'], ['manga', 'manga']];
  const TOP = [['canela', 'canela', 1], ['chia', 'chia', 5], ['sem_abobora', 'sementes de abóbora', 8], ['castanha', 'castanha-do-pará picada', 8], ['noz', 'nozes picadas', 10], ['limao', 'gotas de limão', 5]];
  const frutas = (grupo, pref, alvo, peso) => {
    const L = [];
    FRU.forEach((f) => TOP.forEach((t) => L.push([[f], t])));
    pares(FRU).forEach((p) => L.push([p, null]));
    pares(FRU).forEach((p) => TOP.forEach((t) => L.push([p, t])));
    for (let k = 0; !cheio(grupo, alvo) && k < L.length; k++) {
      const [fs, t] = L[(k * 11) % L.length];
      const ing = fs.map((f) => [f[0], Math.round(peso / fs.length)]).concat(t ? [[t[0], t[2]]] : []);
      const nome = fs.length === 1 ? `${fs[0][1].charAt(0).toUpperCase() + fs[0][1].slice(1)} com ${t[1]}` : `Salada de ${fs[0][1]} e ${fs[1][1]}${t ? ' com ' + t[1] : ''}`;
      add(grupo, `g10_${pref}_${fs.map((f) => f[0]).join('_')}_${t ? t[0] : 'pura'}`, R(nome, Math.round(soma(ing) / 5) * 5, 5, false, ing, ['Lave e corte as frutas.', t ? `Finalize com ${t[1]}.` : 'Sirva em seguida.']));
    }
  };
  frutas('fruta_cafe', 'fc', 235, 150); frutas('fruta_tarde', 'ft', 235, 160);

  // ---------- SALADAS (alvo 195) ----------
  const FOLHA = [['alface', 'alface'], ['rucula', 'rúcula'], ['repolho', 'repolho'], ['espinafre', 'espinafre']];
  const COMP = [['tomate', 'tomate'], ['pepino', 'pepino'], ['cenoura', 'cenoura ralada'], ['beterraba', 'beterraba ralada'], ['palmito', 'palmito'], ['milho', 'milho'], ['manga', 'manga'], ['maca', 'maçã'], ['laranja', 'laranja'], ['cebola', 'cebola roxa'], ['abobrinha', 'abobrinha crua em fitas'], ['cogumelo', 'cogumelos'], ['grao', 'grão-de-bico']];
  const MOLHO = [['limao', 'ao limão', [['limao', 10], ['azeite', 8]]], ['ervas', 'com ervas', [['salsa', 4], ['azeite', 8]]], ['iog', 'com molho de iogurte', [['iogurte', 30], ['limao', 5]]]];
  const SLP = pares(COMP);
  for (let k = 0; !cheio('salada', 195) && k < FOLHA.length * SLP.length * MOLHO.length; k++) {
    const f = FOLHA[k % FOLHA.length], [a, b] = SLP[(k * 5) % SLP.length], m = MOLHO[Math.floor(k / FOLHA.length) % MOLHO.length];
    const ing = [[f[0], 60], [a[0], 45], [b[0], 45], ...m[2]];
    add('salada', `g10_sl_${f[0]}_${a[0]}_${b[0]}_${m[0]}`, R(`Salada de ${f[1]} com ${a[1]} e ${b[1]} ${m[1]}`, Math.round(soma(ing) / 5) * 5, 10, false, ing, ['Lave bem as folhas e os legumes.', 'Corte tudo e misture numa tigela.', `Tempere ${m[1].replace('com ', 'com o ').replace('ao ', 'com ')} e uma pitada de sal na hora de servir.`]));
  }

  // ---------- VERDURAS REFOGADAS (alvo 195) ----------
  const VERD = [['couve', 'Couve'], ['brocolis', 'Brócolis'], ['vagem', 'Vagem'], ['espinafre', 'Espinafre'], ['repolho', 'Repolho'], ['chuchu', 'Chuchu'], ['abobrinha', 'Abobrinha'], ['cenoura', 'Cenoura'], ['cogumelo', 'Cogumelo'], ['pimentao', 'Pimentão'], ['beterraba', 'Beterraba']];
  const VP = [['tomate', 'refogado com cebola e tomate', [['cebola', 25], ['tomate', 40], ['azeite', 6]], ['Refogue a cebola no azeite.', 'Junte a verdura e o tomate picados e cozinhe até ficar macio.'], 15],
    ['limao', 'ao alho e limão', [['alho', 3], ['limao', 8], ['azeite', 6]], ['Refogue o alho no azeite.', 'Junte a verdura, mexa até ficar no ponto e finalize com limão.'], 12],
    ['grelh', 'grelhado com ervas', [['salsa', 3], ['azeite', 6]], ['Corte em fatias ou floretes.', 'Grelhe em frigideira quente com azeite e ervas, sem mexer muito.'], 12],
    ['molho', 'ao molho de tomate', [['molho_tomate', 50], ['alho', 3]], ['Aqueça o molho com alho.', 'Junte a verdura picada, tampe e cozinhe até ficar macia.'], 15],
    ['requeijao', 'cremoso com requeijão', [['requeijao', 15], ['cebola', 20]], ['Refogue a cebola, junte a verdura e cozinhe até ficar macia.', 'Desligue o fogo e misture o requeijão.'], 15],
    ['mineira', 'à mineira com cebola', [['cebola', 30], ['alho', 3], ['azeite', 6]], ['Doure a cebola e o alho no azeite.', 'Junte a verdura picada fininha e refogue rapidamente.'], 10],
    ['ovo', 'com ovo mexido', [['ovo', 50], ['azeite', 4]], ['Refogue a verdura no azeite.', 'Junte um ovo batido e mexa até firmar.'], 12],
    ['cogumelo', 'salteado com cogumelos', [['cogumelo', 40], ['azeite', 6]], ['Salteie os cogumelos em fogo alto.', 'Junte a verdura e mexa até ficar no ponto.'], 12],
    ['parm', 'com parmesão ralado', [['parmesao', 8], ['azeite', 5]], ['Cozinhe a verdura no vapor ou refogada.', 'Sirva com parmesão ralado por cima.'], 12]];
  VERD.forEach(([vk, vn]) => VP.forEach(([pk, pn, extra, modo, tempo]) => { if (vk === pk || (vk === 'cogumelo' && pk === 'cogumelo')) return; add('verdura', `g10_vd_${vk}_${pk}`, R(`${vn} ${pn}`, Math.round((150 + soma(extra)) / 5) * 5, tempo, true, [[vk, 150], ...extra], modo)); }));
  const VMIX = [['alho', 'refogados no alho', [['alho', 3], ['azeite', 8]], ['Refogue o alho no azeite.', 'Junte as verduras, começando pela mais dura, e mexa até ficarem no ponto.'], 15],
    ['vapor', 'no vapor com azeite', [['azeite', 8]], ['Cozinhe as verduras no vapor.', 'Tempere com azeite e uma pitada de sal.'], 15],
    ['assado', 'assados com ervas', [['salsa', 3], ['azeite', 8]], ['Corte em pedaços e tempere com azeite e ervas.', 'Asse a 200 °C por 25 minutos.'], 30]];
  const VPAR = pares(VERD);
  for (let k = 0; !cheio('verdura', 195) && k < VPAR.length * VMIX.length; k++) {
    const [a, b] = VPAR[k % VPAR.length], [pk, pn, extra, modo, tempo] = VMIX[Math.floor(k / VPAR.length)];
    add('verdura', `g10_vd_${a[0]}_${b[0]}_${pk}`, R(`${a[1]} e ${low(b[1])} ${pn}`, Math.round((150 + soma(extra)) / 5) * 5, tempo, true, [[a[0], 75], [b[0], 75], ...extra], modo));
  }

  // ---------- RAÍZES (alvo 165) ----------
  const RZ = [['abobora', 'Abóbora'], ['batata_doce', 'Batata-doce'], ['batata', 'Batata'], ['mandioquinha', 'Mandioquinha'], ['mandioca', 'Mandioca'], ['inhame', 'Inhame']];
  const RP = [['alho', 'cozida com alho e azeite', [['alho', 3], ['azeite', 5]], ['Cozinhe em água até ficar macia.', 'Doure o alho no azeite e regue por cima.'], 25],
    ['gratin', 'gratinada com parmesão', [['parmesao', 10]], ['Cozinhe em rodelas até ficar quase macia.', 'Arrume numa travessa, polvilhe parmesão e leve ao forno até dourar.'], 30],
    ['cremosa', 'cremosa com requeijão', [['requeijao', 15]], ['Cozinhe até ficar bem macia.', 'Amasse grosseiramente com o requeijão.'], 25],
    ['chips', 'em chips assados', [['azeite', 5]], ['Corte em fatias bem finas e tempere com azeite.', 'Asse a 200 °C, virando na metade, até ficarem crocantes (25 minutos).'], 35],
    ['cubos', 'em cubos com cebola', [['cebola', 30], ['azeite', 5]], ['Cozinhe em cubos até ficar quase macia.', 'Salteie com cebola no azeite até dourar.'], 25],
    ['molho', 'ao molho de tomate', [['molho_tomate', 60]], ['Cozinhe em pedaços.', 'Junte o molho de tomate e deixe apurar 5 minutos.'], 25],
    ['salada', 'em salada morna com salsinha', [['salsa', 4], ['cebola', 15], ['azeite', 5]], ['Cozinhe em cubos e deixe amornar.', 'Misture com cebola, salsinha e azeite.'], 25],
    ['ensop', 'ensopada com cenoura', [['cenoura', 40], ['cebola', 20], ['alho', 3]], ['Refogue cebola e alho.', 'Junte a raiz e a cenoura em cubos, cubra com água e cozinhe até engrossar.'], 30],
    ['couve', 'com couve refogada', [['couve', 30], ['alho', 3], ['azeite', 5]], ['Cozinhe a raiz em pedaços.', 'Sirva com couve fininha refogada no alho.'], 25],
    ['palito', 'em palitos com ervas', [['salsa', 3], ['azeite', 5]], ['Corte em palitos e tempere com azeite e ervas.', 'Asse a 200 °C por 30 minutos.'], 35],
    ['minas', 'assada com queijo minas', [['minas', 20]], ['Asse a raiz em rodelas.', 'Cubra com fatias de queijo minas e volte ao forno até derreter.'], 35],
    ['rosti', 'em rösti na frigideira', [['cebola', 15], ['azeite', 5]], ['Rale a raiz crua e misture com cebola e uma pitada de sal.', 'Doure dos dois lados na frigideira, como uma panqueca.'], 20]];
  RZ.forEach(([rk, rn]) => RP.forEach(([pk, pn, extra, modo, tempo]) => add('raiz', `g10_rz_${rk}_${pk}`, R(`${rn} ${pn}`, Math.round((130 + soma(extra)) / 5) * 5, tempo, true, [[rk, 130], ...extra], modo))));
  const RMIX = [['assado', 'assadas com alecrim', [['azeite', 6]], ['Corte em cubos e tempere com azeite e alecrim.', 'Asse a 200 °C por 30 minutos.'], 35], ['pure', 'em purê', [['leite', 40]], ['Cozinhe as duas até ficarem macias.', 'Amasse com leite e uma pitada de sal.'], 25], ['cozidas', 'cozidas com salsinha', [['salsa', 4]], ['Cozinhe em pedaços.', 'Finalize com salsinha e um fio de azeite.'], 25], ['rustica', 'rústicas na frigideira', [['alho', 3], ['azeite', 6]], ['Cozinhe até quase macias.', 'Doure na frigideira com alho.'], 25],
    ['gratin', 'gratinadas com parmesão', [['parmesao', 10]], ['Cozinhe as duas em rodelas.', 'Arrume numa travessa, polvilhe parmesão e leve ao forno até dourar.'], 30],
    ['molho', 'ao molho de tomate', [['molho_tomate', 60]], ['Cozinhe em cubos.', 'Junte o molho de tomate e deixe apurar 5 minutos.'], 25],
    ['cebola', 'salteadas com cebola', [['cebola', 30], ['azeite', 6]], ['Cozinhe em cubos até quase macias.', 'Salteie com cebola no azeite até dourar.'], 25],
    ['salada', 'em salada morna com salsinha', [['salsa', 4], ['azeite', 5]], ['Cozinhe em cubos e deixe amornar.', 'Misture com salsinha e azeite.'], 25]];
  pares(RZ).forEach(([a, b]) => RMIX.forEach(([pk, pn, extra, modo, tempo]) => { if (!cheio('raiz', 190)) add('raiz', `g10_rz_${a[0]}_${b[0]}_${pk}`, R(`${a[1]} e ${low(b[1])} ${pn}`, Math.round((130 + soma(extra)) / 5) * 5, tempo, true, [[a[0], 65], [b[0], 65], ...extra], modo)); }));

  // ---------- CARNE DO ALMOÇO (alvo 165) ----------
  const PROT = [['frango', 'Frango', 'peito', 160, false], ['coxa', 'Coxa e sobrecoxa', 'sobrecoxa', 190, false], ['lombo', 'Lombo', 'lombo', 160, false], ['tilapia', 'Tilápia', 'tilapia', 170, true], ['grao', 'Grão-de-bico', 'grao', 170, false], ['lentilha', 'Lentilha', 'lentilha', 200, false], ['atum', 'Atum', 'atum', 120, true], ['sardinha', 'Sardinha', 'sardinha', 120, false]];
  const PP = [['acebolado', 'acebolado', [['cebola', 60], ['azeite', 5]], ['Tempere com alho e uma pitada de sal.', 'Doure no azeite e junte a cebola em rodelas até murchar.'], 20, ['grao', 'lentilha', 'atum', 'sardinha']],
    ['mineira', 'à mineira com couve', [['couve', 40], ['alho', 3], ['azeite', 5]], ['Prepare a proteína refogada com alho.', 'Sirva com couve fininha refogada.'], 25, ['atum', 'sardinha']],
    ['abobora', 'com abóbora', [['abobora', 80], ['cebola', 30]], ['Refogue a proteína com cebola.', 'Junte a abóbora em cubos e um pouco de água; cozinhe até ficar macia.'], 30, ['atum', 'sardinha']],
    ['cogumelo', 'com cogumelos', [['cogumelo', 60], ['alho', 3], ['azeite', 5]], ['Doure a proteína.', 'Junte os cogumelos e o alho e salteie por 5 minutos.'], 25, ['sardinha']],
    ['brocolis', 'com brócolis', [['brocolis', 80], ['alho', 3], ['azeite', 5]], ['Prepare a proteína em cubos ou tiras.', 'Salteie com o brócolis e o alho até ficar no ponto.'], 20, ['sardinha']],
    ['limao', 'ao limão e salsinha', [['limao', 15], ['salsa', 4], ['azeite', 5]], ['Tempere com limão e salsinha por 15 minutos.', 'Grelhe ou asse até dourar.'], 25, ['grao', 'lentilha', 'atum', 'sardinha']],
    ['vagem', 'com vagem e cenoura', [['vagem', 60], ['cenoura', 40], ['alho', 3]], ['Refogue a proteína com alho.', 'Junte a vagem e a cenoura em pedaços e cozinhe até ficarem macias.'], 30, []],
    ['pressao', 'na pressão com legumes', [['cenoura', 40], ['chuchu', 50], ['cebola', 30], ['tomate', 40]], ['Refogue a proteína com cebola e tomate.', 'Junte os legumes e meio copo de água; cozinhe 10 minutos na pressão.'], 30, ['tilapia', 'atum', 'sardinha']],
    ['requeijao', 'ao molho de requeijão', [['requeijao', 20], ['cebola', 25], ['leite', 40]], ['Doure a proteína com cebola.', 'Junte o leite e o requeijão e deixe engrossar em fogo baixo.'], 25, ['sardinha', 'atum']],
    ['gratin', 'gratinado com parmesão', [['parmesao', 10], ['molho_tomate', 50]], ['Arrume a proteína pronta numa travessa com molho de tomate.', 'Polvilhe parmesão e leve ao forno até dourar.'], 30, ['sardinha']],
    ['batata', 'ensopado com batata', [['batata', 80], ['cebola', 30], ['tomate', 40]], ['Refogue a proteína com cebola e tomate.', 'Junte a batata em cubos, cubra com água e cozinhe até engrossar.'], 35, ['atum', 'sardinha']],
    ['pimentao', 'com pimentão colorido', [['pimentao', 60], ['cebola', 30], ['azeite', 5]], ['Corte em tiras e salteie em fogo alto.', 'Junte pimentão e cebola e mexa até ficarem macios.'], 20, []],
    ['desfiado', 'desfiado com tomate', [['tomate', 70], ['cebola', 30], ['salsa', 3]], ['Cozinhe a proteína e desfie.', 'Refogue com cebola e tomate e finalize com salsinha.'], 30, ['grao', 'lentilha', 'atum', 'sardinha', 'tilapia']],
    ['abobrinha', 'com abobrinha e tomate', [['abobrinha', 70], ['tomate', 40], ['alho', 3]], ['Doure a proteína com alho.', 'Junte abobrinha e tomate em cubos e cozinhe 8 minutos.'], 25, []],
    ['espinafre', 'com espinafre', [['espinafre', 50], ['alho', 3], ['azeite', 5]], ['Prepare a proteína.', 'Murche o espinafre no alho e sirva junto.'], 20, []],
    ['batata_doce', 'com batata-doce assada', [['batata_doce', 80], ['azeite', 5]], ['Tempere a proteína com alho.', 'Asse junto com a batata-doce em cubos a 200 °C por 30 minutos.'], 35, ['atum', 'sardinha']],
    ['repolho', 'com repolho refogado', [['repolho', 70], ['cebola', 25], ['azeite', 5]], ['Prepare a proteína.', 'Refogue o repolho fatiado com cebola e sirva junto.'], 20, []],
    ['iogurte', 'com molho de iogurte e ervas', [['iogurte', 50], ['salsa', 4], ['limao', 5]], ['Grelhe ou asse a proteína.', 'Sirva com molho de iogurte, ervas e limão.'], 25, ['lentilha']],
    ['berinjela', 'com berinjela assada', [['berinjela', 80], ['alho', 3], ['azeite', 5]], ['Asse a berinjela em cubos com alho e azeite.', 'Sirva com a proteína grelhada ou refogada.'], 30, []],
    ['chuchu', 'com chuchu refogado', [['chuchu', 80], ['cebola', 25], ['azeite', 5]], ['Prepare a proteína.', 'Refogue o chuchu em cubos com cebola até ficar macio.'], 25, []],
    ['milho', 'com milho e salsinha', [['milho', 50], ['salsa', 4], ['azeite', 5]], ['Doure a proteína.', 'Junte o milho e a salsinha e aqueça por 3 minutos.'], 20, ['sardinha']],
    ['beterraba', 'com beterraba assada', [['beterraba', 80], ['azeite', 5]], ['Asse a beterraba em cubos por 30 minutos.', 'Sirva com a proteína preparada no azeite.'], 35, []],
    ['escondidinho', 'em escondidinho de mandioca', [['mandioca', 80], ['leite', 30], ['parmesao', 8]], ['Cozinhe e amasse a mandioca com leite.', 'Cubra a proteína refogada com o purê e o parmesão e leve ao forno.'], 40, ['tilapia']]];
  PROT.forEach(([pk, pn, ak, g, caro]) => PP.forEach(([rk, rn, extra, modo, tempo, nao]) => {
    if (nao.includes(pk) || cheio('proteina', 190)) return;
    add('proteina', `g10_pr_${pk}_${rk}`, R(`${pn} ${rn}`, Math.round((g * 0.75 + soma(extra)) / 5) * 5, tempo, true, [[ak, g], ...extra], modo, { caro }));
  }));

  // ---------- SOPAS (alvo 165) ----------
  const SV = [['chuchu', 'chuchu'], ['cenoura', 'cenoura'], ['abobrinha', 'abobrinha'], ['abobora', 'abóbora'], ['couve', 'couve'], ['vagem', 'vagem'], ['espinafre', 'espinafre'], ['tomate', 'tomate'], ['brocolis', 'brócolis'], ['repolho', 'repolho'], ['batata', 'batata'], ['mandioquinha', 'mandioquinha'], ['inhame', 'inhame'], ['cogumelo', 'cogumelos']];
  const SPROT = [['ovo', 'ovo pochê', 70], ['minas', 'queijo minas', 42], ['cottage', 'cottage', 60], ['parmesao', 'parmesão', 14], ['peito', 'frango desfiado', 70], ['grao', 'grão-de-bico', 70], ['lentilha', 'lentilha', 90]];
  const SBASE = [['fuba', 'Sopa de fubá', [['fuba', 28]]], ['creme', 'Creme', []], ['caldo', 'Caldo', []]];
  const SPAR = pares(SV);
  for (let k = 0; !cheio('sopa', 190) && k < SPAR.length * SPROT.length; k++) {
    const [a, b] = SPAR[k % SPAR.length], p = SPROT[(k * 3) % SPROT.length], base = SBASE[k % SBASE.length];
    const nome = base[0] === 'creme' ? `Creme de ${a[1]} e ${b[1]} com ${p[1]}` : `${base[1]} com ${a[1]} e ${b[1]} + ${p[1]}`;
    const ing = [['cebola', 50], ['alho', 6], ...base[2], [a[0], 120], [b[0], 120], [p[0], p[2]]];
    add('sopa', `g10_sp_${base[0]}_${a[0]}_${b[0]}_${p[0]}`, R(nome, Math.round((soma(ing) + 250) / 5) * 5, 30, true, ing,
      ['Refogue a cebola e o alho.', `Junte ${a[1]} e ${b[1]} em cubos e 500 ml de água.`, base[0] === 'fuba' ? 'Quando ferver, junte o fubá dissolvido em água fria e mexa por 10 minutos.' : base[0] === 'creme' ? 'Cozinhe até ficar macio e bata no liquidificador.' : 'Cozinhe até os legumes ficarem macios.', `Acrescente ${p[1]} nos minutos finais.`]));
  }

  // ---------- LATA DA NOITE (alvo 165) ----------
  const LC = [['tomate', 'tomate'], ['pepino', 'pepino'], ['cenoura', 'cenoura ralada'], ['cebola', 'cebola roxa'], ['salsa', 'salsinha'], ['palmito', 'palmito'], ['milho', 'milho'], ['beterraba', 'beterraba'], ['alface', 'alface'], ['rucula', 'rúcula'], ['grao', 'grão-de-bico'], ['batata', 'batata cozida'], ['abacate', 'abacate']];
  const LP = [['salada', 'Salada de', 'Misture tudo numa tigela e tempere com limão.'], ['pate', 'Patê de', 'Amasse o peixe com um garfo, misture o resto picadinho e tempere com limão.'], ['folhas', 'Sobre folhas:', 'Arrume o peixe sobre os outros ingredientes e regue com limão e azeite.']];
  const LPAR = pares(LC);
  for (let k = 0; !cheio('lata', 190) && k < LPAR.length * 2 * LP.length; k++) {
    const [a, b] = LPAR[k % LPAR.length], r = Math.floor(k / LPAR.length), peixe = r % 2 ? ['atum', 'atum', 120] : ['sardinha', 'sardinha', 85], p = LP[(k + r) % LP.length];
    const ing = [[peixe[0], peixe[2]], [a[0], a[0] === 'salsa' ? 8 : 50], [b[0], b[0] === 'salsa' ? 8 : 50], ['limao', 5]];
    const nome = p[0] === 'folhas' ? `${peixe[1].charAt(0).toUpperCase() + peixe[1].slice(1)} sobre ${a[1]} e ${b[1]}` : `${p[1]} ${peixe[1]} com ${a[1]} e ${b[1]}`;
    add('lata', `g10_lt_${peixe[0]}_${p[0]}_${a[0]}_${b[0]}`, R(nome, Math.round(soma(ing) / 5) * 5, 5, true, ing, ['Escorra bem a lata.', p[2]], { caro: peixe[0] === 'atum' }));
  }

  // ---------- CEIA (alvo 165) ----------
  const CB = [['iogurte', 'Iogurte natural', 170], ['leite', 'Leite morno', 250], ['minas', 'Queijo minas', 40], ['cottage', 'Cottage', 60]];
  const CT = [['noz', 'nozes', 15], ['castanha', 'castanha-do-pará', 8], ['chia', 'chia', 7], ['canela', 'canela', 1], ['sem_abobora', 'sementes de abóbora', 8], ['morango', 'morangos', 50], ['banana', 'banana', 40], ['maca', 'maçã', 50], ['pera', 'pera', 50], ['mamao', 'mamão', 60], ['camomila', 'chá de camomila', 3]];
  const CPAR = pares(CT);
  CB.forEach((b) => CT.forEach((t) => add('ceia', `g10_ce_${b[0]}_${t[0]}`, R(`${b[1]} com ${t[1]}`, Math.round((b[2] + t[2]) / 5) * 5, 3, false, [[b[0], b[2]], [t[0], t[2]]], ['Sirva em seguida.']))));
  for (let k = 0; !cheio('ceia', 190) && k < CB.length * CPAR.length; k++) {
    const b = CB[k % CB.length], [x, y] = CPAR[(k * 3) % CPAR.length];
    if (b[0] === 'leite' && (x[0] === 'camomila' || y[0] === 'camomila')) continue;
    add('ceia', `g10_ce_${b[0]}_${x[0]}_${y[0]}`, R(`${b[1]} com ${x[1]} e ${y[1]}`, Math.round((b[2] + x[2] + y[2]) / 5) * 5, 3, false, [[b[0], b[2]], [x[0], x[2]], [y[0], y[2]]], ['Monte numa tigela ou xícara e sirva.']));
  }

  // ---------- COMPLEMENTO DA TARDE (alvo 165) ----------
  const CP = [['castanha', 'castanha-do-pará', 8], ['noz', 'nozes', 15], ['sem_abobora', 'sementes de abóbora', 10], ['abacate', 'abacate', 50], ['minas', 'queijo minas', 30], ['cottage', 'cottage', 40], ['cenoura', 'palitos de cenoura', 60], ['pepino', 'palitos de pepino', 60], ['tomate', 'tomate-cereja', 60], ['iogurte', 'iogurte natural', 100], ['ovo', 'ovo cozido', 50], ['palmito', 'palmito', 40], ['chia', 'chia', 5]];
  CP.forEach((a) => add('complemento', `g10_cp_${a[0]}`, R(a[1].charAt(0).toUpperCase() + a[1].slice(1), a[2], 2, true, [[a[0], a[2]]], ['Sirva junto com a fruta.'])));
  const trios = []; for (let i = 0; i < CP.length; i++) for (let j = i + 1; j < CP.length; j++) { trios.push([CP[i], CP[j]]); for (let l = j + 1; l < CP.length; l++) trios.push([CP[i], CP[j], CP[l]]); }
  for (let k = 0; !cheio('complemento', 190) && k < trios.length; k++) {
    const t = trios[(k * 11) % trios.length], ing = t.map((x) => [x[0], Math.round(x[2] / (t.length === 3 ? 1.5 : 1))]);
    add('complemento', `g10_cp_${t.map((x) => x[0]).join('_')}`, R(t.map((x) => x[1]).join(', ').replace(/, ([^,]*)$/, ' e $1').replace(/^./, (c) => c.toUpperCase()), Math.round(soma(ing) / 5) * 5, 3, true, ing, ['Separe as porções e sirva junto com a fruta.']));
  }
})();

// ---------- RODÍZIO DE 182 DIAS ----------
const hashTxt = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const diaNum = (iso) => Math.floor(new Date(iso + 'T12:00:00Z').getTime() / 86400000);
const ordemPessoal = (grupo, lista) => { const u = window.S?.user?.id || 'x'; return [...lista].sort((a, b) => hashTxt(u + grupo + a) - hashTxt(u + grupo + b)); };
window.receitaDoDia = (grupo, iso) => {
  const g = window.GRUPOS[grupo]; if (!g) return null;
  const cfg = window.S?.profile?.config || {}, mes = new Date(iso + 'T12:00:00').getMonth() + 1;
  let v = g.v.filter((rk) => window.receitaPermitida(rk));
  if (!v.length) return 'vazio';
  v = ordemPessoal(grupo, v);
  const naEstacao = (rk) => !(window.RECEITAS[rk].meses || []).length || window.RECEITAS[rk].meses.includes(mes);
  const modo = cfg.variedade || 'max', n = diaNum(iso), troca = (cfg.trocas || {})[iso + '|' + grupo] || 0;
  const fixo = (cfg.fixos || {})[grupo];
  if (fixo && v.includes(fixo) && n % 7 === 0 && !troca) return fixo; // prato fixado: 1 vez por semana
  if (modo === 'pouco') v = v.slice(0, Math.min(14, v.length));
  if (modo === 'fav') { const fav = (cfg.fav || []).filter((rk) => v.includes(rk)); if (fav.length && n % 3 === 0 && !troca) return fav[Math.floor(n / 3) % fav.length]; }
  // com 182 ou mais pratos no grupo, não repete em 6 meses; fora da estação, pula para o próximo da lista
  const ini = (n + troca * 37) % v.length;
  for (let k = 0; k < v.length; k++) { const rk = v[(ini + k) % v.length]; if (naEstacao(rk)) return rk; }
  return v[ini];
};
const VARIEDADES = [['max', 'Variar ao máximo', 'Cada grupo tem de 190 a 235 pratos: nada se repete em 6 meses.'], ['fav', 'Variar com os meus favoritos', 'Varia bastante, e os pratos marcados com ♥ voltam a cada 3 dias.'], ['pouco', 'Repetir mais (mais prático)', 'Usa só 14 pratos por grupo: mais fácil de comprar e cozinhar.']];
function variedadeHTML() {
  const cfg = S.profile.config || {}, m = cfg.variedade || 'max', fav = (cfg.fav || []).length, fix = Object.keys(cfg.fixos || {}).length, ng = (cfg.nao_gostei || []).length;
  return `<div class="card" id="varCard"><h2>🔄 Variedade do cardápio</h2>${VARIEDADES.map(([k, t, d]) => `<label style="display:flex;gap:8px;margin:8px 0;align-items:flex-start"><input type="radio" name="varM" value="${k}" ${m === k ? 'checked' : ''}><span><b>${t}</b><br><span class="mut">${d}</span></span></label>`).join('')}
    <div class="row" style="align-items:center;margin-top:6px"><span>👨‍👩‍👧 Pessoas na casa</span><input type="number" min="1" max="12" id="varPes" value="${Number(cfg.pessoas) || 1}" style="width:70px"></div>
    <p class="mut">${fav} favorito${fav === 1 ? '' : 's'} · ${fix} prato${fix === 1 ? '' : 's'} fixado${fix === 1 ? '' : 's'} · ${ng} que você não quer mais ver. Marque nas receitas.</p></div>`;
}
document.addEventListener('change', async (e) => {
  if (e.target.name === 'varM') { await saveConfig({ variedade: e.target.value }); toast('Variedade salva'); }
  if (e.target.id === 'varPes') { await saveConfig({ pessoas: Math.max(1, Number(e.target.value) || 1) }); toast('Pessoas na casa salvas'); }
});

// ---------- PREÇO MÉDIO APROXIMADO (R$, por kg ou unidade de compra; a pessoa pode trocar pelo seu) ----------
const PRECO_MEDIO = { ovo: 18, bacon: 45, lombo: 30, peito: 24, sobrecoxa: 16, figado: 22, tilapia: 55, sardinha: 7, atum: 11, palmito: 14, milho: 6, leite: 5.5, iogurte: 4.5, minas: 45, parmesao: 90, requeijao: 10, cottage: 12,
  mamao: 8, morango: 12, banana: 7, laranja: 5, maca: 10, pera: 14, goiaba: 10, tangerina: 7, abacate: 9, manga: 7, limao: 6, alface: 4, rucula: 4, repolho: 5, couve: 4, espinafre: 5, brocolis: 8, vagem: 14, chuchu: 5, abobrinha: 7,
  cenoura: 6, tomate: 8, pepino: 6, beterraba: 6, pimentao: 12, cebola: 6, alho: 35, salsa: 3, cogumelo: 50, abobora: 5, batata_doce: 7, batata: 6, mandioquinha: 14, mandioca: 7, inhame: 9, fuba: 6, azeite: 55, castanha: 120, noz: 110,
  chia: 60, sem_abobora: 90, camomila: 4, canela: 80, grao: 18, lentilha: 14, molho_tomate: 12, berinjela: 7, gengibre: 20 };
// preço da unidade de compra: o que a pessoa informou (por kg ou por unidade) ou o médio convertido pelo peso da unidade
const precoCompra = (a) => { const cfg = window.S?.profile?.config || {}, A = ALIMENTOS[a] || {}; if (Number(cfg.precos?.[a])) return Number(cfg.precos[a]); const kg = PRECO_MEDIO[a] || 0; return A.un === 'kg' ? kg : (kg * (A.gun || 0)) / 1000; };
const custoGramas = (a, g) => { const A = ALIMENTOS[a] || {}; const pu = precoCompra(a); return A.un === 'kg' ? (pu * g) / 1000 : A.gun ? (pu * g) / A.gun : 0; };
const ESTACAO = { 1: ['manga', 'goiaba', 'abacate', 'pepino', 'abobrinha'], 2: ['manga', 'goiaba', 'abacate', 'pepino'], 3: ['goiaba', 'banana', 'abobora', 'chuchu'], 4: ['banana', 'abacate', 'mandioca', 'inhame'], 5: ['tangerina', 'laranja', 'mandioca', 'inhame'], 6: ['tangerina', 'laranja', 'morango', 'mandioquinha'], 7: ['tangerina', 'morango', 'laranja', 'brocolis'], 8: ['morango', 'laranja', 'brocolis', 'couve'], 9: ['morango', 'mamao', 'repolho', 'cenoura'], 10: ['mamao', 'manga', 'tomate', 'vagem'], 11: ['manga', 'mamao', 'tomate', 'pepino'], 12: ['manga', 'pera', 'pepino', 'abobrinha'] };

// ---------- TELA DA RECEITA ----------
const _receitaHTMLv2 = receitaHTML;
receitaHTML = function (rk, porcoes) {
  const r = RECEITAS[rk]; if (!r) return '';
  const cfg = S.profile?.config || {}, p = porcoes || Number(cfg.pessoas) || 1, fator = typeof fatorPorcao === 'function' ? fatorPorcao() : 1;
  const precos = cfg.precos || {}, al = (a) => ALIMENTOS[a] || { nome: a, un: 'kg', gun: 1000 };
  const custo = r.ing.reduce((s, [a, g]) => s + custoGramas(a, g), 0) * p * fator;
  const dif = r.modo.length <= 2 && r.tempo <= 15 ? 'Fácil' : r.tempo <= 30 ? 'Média' : 'Elaborada';
  const fav = (cfg.fav || []).includes(rk), nota = (cfg.notas || {})[rk] || 0;
  const grupo = Object.keys(GRUPOS).find((g) => GRUPOS[g].v.includes(rk)), fixo = grupo && (cfg.fixos || {})[grupo] === rk;
  const est = ESTACAO[new Date().getMonth() + 1] || [];
  return `<div class="receita" data-rk="${rk}"><h3 style="margin-top:0">${esc(r.nome)}</h3>
    <div style="display:flex;gap:6px;flex-wrap:wrap;font-size:13px;margin-bottom:8px">${r.tempo ? `<span class="tag">⏱ ${r.tempo} min</span>` : ''}<span class="tag">${dif}</span>${r.marmita ? '<span class="tag">🍱 marmita</span>' : ''}${custo ? `<span class="tag">≈ R$ ${custo.toFixed(2).replace('.', ',')}</span>` : ''}${r.ing.some(([a]) => est.includes(a)) ? '<span class="tag">🌱 da estação</span>' : ''}</div>
    <div class="row" style="align-items:center;justify-content:space-between"><b>Ingredientes (crus)</b><span>Porções: <button class="s recMenos" style="padding:2px 10px">−</button> <b class="recP">${p}</b> <button class="s recMais" style="padding:2px 10px">+</button></span></div>
    <ul>${r.ing.map(([a, g]) => { const q = Math.round(g * p * fator), A = al(a); return `<li>${esc(A.nome)} — ${q >= 1000 ? fmtN(q / 1000) + ' kg' : q + ' g'}${A.un === 'un' ? ` (${fmtN(q / A.gun)} un)` : ''}</li>`; }).join('')}<li>Sal: só uma pitada; prefira alho, cebola e ervas.</li></ul>
    <b>Modo de preparo</b><ol>${r.modo.map((m) => `<li>${esc(m)}</li>`).join('')}</ol>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="b recCoz">▶ Modo cozinhar</button><button class="s recFav">${fav ? '♥ Favorito' : '♡ Favoritar'}</button>${grupo ? `<button class="s recFix">${fixo ? '📌 Fixado' : '📌 Fixar (1x por semana)'}</button>` : ''}</div>
    <div style="margin-top:6px">Nota: ${[1, 2, 3, 4, 5].map((n) => `<button class="s recNota" data-n="${n}" style="padding:2px 6px;border:none;background:none;font-size:20px;color:${n <= nota ? '#E8833A' : '#ccc'}">★</button>`).join('')}</div></div>`;
};
document.addEventListener('click', async (e) => {
  const box = e.target.closest?.('.receita'); if (!box) return;
  const rk = box.dataset.rk, cfg = S.profile.config || {};
  const redesenha = (p) => { box.outerHTML = receitaHTML(rk, p); };
  if (e.target.closest('.recMais')) return redesenha(Number(box.querySelector('.recP').textContent) + 1);
  if (e.target.closest('.recMenos')) return redesenha(Math.max(1, Number(box.querySelector('.recP').textContent) - 1));
  if (e.target.closest('.recCoz')) return modoCozinhar(rk);
  if (e.target.closest('.recFav')) { const f = new Set(cfg.fav || []); f.has(rk) ? f.delete(rk) : f.add(rk); await saveConfig({ fav: [...f] }); return redesenha(Number(box.querySelector('.recP').textContent)); }
  if (e.target.closest('.recFix')) { const g = Object.keys(GRUPOS).find((x) => GRUPOS[x].v.includes(rk)), fx = { ...(cfg.fixos || {}) }; fx[g] === rk ? delete fx[g] : (fx[g] = rk); await saveConfig({ fixos: fx }); return redesenha(Number(box.querySelector('.recP').textContent)); }
  const nt = e.target.closest('.recNota'); if (nt) { await saveConfig({ notas: { ...(cfg.notas || {}), [rk]: Number(nt.dataset.n) } }); return redesenha(Number(box.querySelector('.recP').textContent)); }
});

// ---------- MODO COZINHAR ----------
let wakeLock = null, cronTimer = null;
async function modoCozinhar(rk) {
  const r = RECEITAS[rk]; if (!r) return;
  try { wakeLock = await navigator.wakeLock?.request('screen'); } catch (e) {}
  const passos = ['Separe os ingredientes: ' + r.ing.map(([a, g]) => `${ALIMENTOS[a]?.nome || a} (${Math.round(g * (typeof fatorPorcao === 'function' ? fatorPorcao() : 1))} g)`).join(', ') + '.', ...r.modo, 'Pronto! Bom apetite.'];
  let i = 0;
  const ov = document.createElement('div'); ov.id = 'cozinhar';
  ov.style.cssText = 'position:fixed;inset:0;background:#0E4F4A;color:#fff;z-index:9998;display:flex;flex-direction:column;padding:20px;overflow:auto';
  document.body.appendChild(ov);
  const minutos = (t) => { const m = t.match(/(\d+)\s*(?:a\s*\d+\s*)?minutos?/i); return m ? Number(m[1]) : 0; };
  const fechar = () => { clearInterval(cronTimer); try { wakeLock?.release(); } catch (e) {} ov.remove(); };
  const desenha = () => {
    clearInterval(cronTimer);
    const t = passos[i], min = minutos(t);
    ov.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><span style="opacity:.85">${esc(r.nome)}</span><button id="czX" style="background:none;border:1px solid rgba(255,255,255,.5);color:#fff;border-radius:8px;padding:6px 12px">Fechar</button></div>
      <div style="margin:12px 0 4px;opacity:.8">Passo ${i + 1} de ${passos.length}</div><div style="height:5px;background:rgba(255,255,255,.25);border-radius:3px"><div style="height:5px;width:${((i + 1) / passos.length) * 100}%;background:#E8833A;border-radius:3px"></div></div>
      <div style="font-size:24px;line-height:1.45;margin:26px 0;flex:1">${esc(t)}</div>
      ${min ? `<div style="background:rgba(255,255,255,.12);border-radius:12px;padding:14px;display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><span id="czT" style="font-size:30px;font-weight:700">${String(min).padStart(2, '0')}:00</span><button id="czIni" style="background:#E8833A;color:#fff;border:none;border-radius:10px;padding:10px 16px;font-size:16px">▶ Iniciar</button></div>` : ''}
      <div style="display:flex;justify-content:space-between;gap:10px"><button id="czA" style="flex:1;background:none;border:1px solid rgba(255,255,255,.5);color:#fff;border-radius:10px;padding:14px;font-size:16px" ${i ? '' : 'disabled'}>◀ Anterior</button><button id="czP" style="flex:1;background:#fff;color:#0E4F4A;border:none;border-radius:10px;padding:14px;font-size:16px;font-weight:700">${i === passos.length - 1 ? 'Concluir' : 'Próximo ▶'}</button></div>`;
    ov.querySelector('#czX').onclick = fechar;
    ov.querySelector('#czA').onclick = () => { if (i) { i--; desenha(); } };
    ov.querySelector('#czP').onclick = () => { if (i < passos.length - 1) { i++; desenha(); } else fechar(); };
    const ini = ov.querySelector('#czIni');
    if (ini) ini.onclick = () => {
      let s = min * 60; ini.textContent = '⏸ Rodando';
      clearInterval(cronTimer);
      cronTimer = setInterval(() => { s--; const el = ov.querySelector('#czT'); if (el) el.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
        if (s <= 0) { clearInterval(cronTimer); try { navigator.vibrate?.([400, 200, 400]); } catch (e) {} if (el) el.textContent = 'Tempo!'; toast('⏰ Tempo do passo acabou'); } }, 1000);
    };
  };
  desenha();
}
