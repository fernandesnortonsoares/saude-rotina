// Versão 2.6: variedade para todo tipo de cliente.
// Receitas geradas por combinação (mesma quantidade do plano, pratos diferentes), frutas da estação,
// "não gostei, trocar", porções pelo objetivo, treinos por perfil (nível, local, equipamento, idade,
// fase de vida), semana montada, missões, frases do ano, desafios do mês, medalhas, respiração
// em 4 ritmos e práticas emocionais semanais. Carregado depois do v5.js e antes do app.js.

const perfil = () => window.S?.assess?.answers || {};
const idadeDe = (a) => (a.nascimento ? Math.floor((Date.now() - new Date(a.nascimento)) / 31557600000) : null);

// ---------- ALIMENTOS EXTRAS ----------
(function () {
  const z = { kcal: 0, prot: 0, gord: 0, carb: 0, fibra: 0, ca: 0, mg: 0, p: 0, fe: 0, na: 0, k: 0, cu: 0, zn: 0, vita: 0, b1: 0, b2: 0, b6: 0, b3: 0, vitc: 0, vitd: 0, vite: 0, vitk: 0, b12: 0, fol: 0, se: 0 };
  const A = (k, nome, secao, un, gun, n) => (window.ALIMENTOS[k] = window.ALIMENTOS[k] || { nome, secao, un, gun, fonte: 'TACO/USDA, valores aproximados', n: { ...z, ...n } });
  A('grao', 'Grão-de-bico cozido', 'Despensa', 'kg', 1000, { kcal: 164, prot: 8.9, gord: 2.6, carb: 27.4, fibra: 7.6, ca: 49, mg: 48, fe: 2.9, k: 291, zn: 1.5, fol: 172 });
  A('lentilha', 'Lentilha cozida', 'Despensa', 'kg', 1000, { kcal: 93, prot: 6.3, gord: 0.5, carb: 16.3, fibra: 7.9, ca: 16, mg: 22, fe: 1.5, k: 220, zn: 1.1, fol: 181 });
  A('molho_tomate', 'Molho de tomate caseiro', 'Verduras e legumes', 'kg', 1000, { kcal: 38, prot: 1.4, carb: 7, fibra: 1.5, k: 300, vitc: 10, vita: 40, na: 200 });
})();

// ---------- RECEITAS GERADAS ----------
(function () {
  const RC = window.RECEITAS, G = window.GRUPOS;
  const R = (nome, peso, tempo, marmita, ing, modo, x) => ({ nome, peso, tempo, marmita, ing, modo, flags: [], ...(x || {}) });
  const add = (grupo, chave, r) => { if (RC[chave]) return; RC[chave] = r; G[grupo].v.push(chave); };
  // proteínas x preparos
  const PROT = [['frango', 'Frango', [['peito', 160]], false], ['coxa', 'Coxa e sobrecoxa', [['sobrecoxa', 190]], false], ['lombo', 'Lombo', [['lombo', 160]], false],
    ['tilapia', 'Tilápia', [['tilapia', 170]], true], ['sardinha', 'Sardinha', [['sardinha', 120]], false], ['atum', 'Atum', [['atum', 120]], true],
    ['grao', 'Grão-de-bico', [['grao', 170]], false], ['lentilha', 'Lentilha', [['lentilha', 200]], false]];
  const PREP = [
    ['grelhado', 'grelhado com limão e alho', [['alho', 3], ['limao', 10], ['azeite', 5]], ['Tempere com alho, limão e uma pitada de sal.', 'Grelhe em frigideira bem quente, sem mexer muito.'], 20, ['grao', 'lentilha', 'sardinha', 'atum']],
    ['assado', 'assado com ervas e cebola', [['cebola', 40], ['salsa', 3], ['azeite', 5]], ['Tempere com ervas, cebola e azeite.', 'Asse em forno médio até dourar (25 a 35 minutos).'], 35, ['sardinha', 'atum']],
    ['molho', 'ao molho de tomate', [['molho_tomate', 80], ['cebola', 30], ['alho', 3]], ['Refogue cebola e alho.', 'Junte o molho de tomate e a proteína e cozinhe 10 minutos em fogo baixo.'], 25, []],
    ['ensopado', 'ensopado com cenoura e chuchu', [['cenoura', 50], ['chuchu', 60], ['cebola', 30], ['alho', 3]], ['Refogue cebola e alho, junte a proteína.', 'Acrescente os legumes, um pouco de água, tampe e cozinhe até ficarem macios.'], 35, ['atum']],
    ['tiras', 'em tiras com pimentão', [['pimentao', 50], ['cebola', 30], ['azeite', 5]], ['Corte em tiras e salteie em fogo alto.', 'Junte pimentão e cebola em tiras no final, ainda crocantes.'], 20, ['sardinha', 'atum', 'grao', 'lentilha']],
    ['espetinho', 'em espetinho com legumes', [['pimentao', 40], ['cebola', 30], ['abobrinha', 50]], ['Monte espetinhos alternando a proteína e os legumes.', 'Asse ou grelhe virando até dourar.'], 30, ['sardinha', 'atum', 'lentilha']],
    ['salada', 'em salada morna com tomate', [['tomate', 60], ['cebola', 20], ['salsa', 3], ['azeite', 5]], ['Prepare a proteína e deixe amornar.', 'Misture com tomate, cebola e salsinha.'], 20, ['coxa', 'lombo']],
    ['hamburguer', 'em hambúrguer caseiro', [['cebola', 30], ['salsa', 3]], ['Triture ou amasse a proteína com cebola e salsinha.', 'Molde e asse ou grelhe dos dois lados.'], 30, ['coxa', 'sardinha', 'atum']]
  ];
  PROT.forEach(([pk, pn, ing, caro]) => PREP.forEach(([rk, rn, extra, modo, tempo, nao]) => {
    if (nao.includes(pk)) return;
    const peso = Math.round((ing[0][1] * 0.75 + extra.reduce((s, x) => s + x[1], 0)) / 5) * 5;
    add('proteina', `g_pr_${pk}_${rk}`, R(`${pn} ${rn}`, peso, tempo, true, [...ing, ...extra], modo, { caro }));
  }));
  // saladas: folha + 2 complementos + azeite
  const FOLHA = [['alface', 'Alface'], ['rucula', 'Rúcula'], ['repolho', 'Repolho'], ['espinafre', 'Espinafre']];
  const COMP = [['tomate', 'tomate'], ['pepino', 'pepino'], ['cenoura', 'cenoura ralada'], ['beterraba', 'beterraba'], ['palmito', 'palmito'], ['milho', 'milho'], ['manga', 'manga'], ['maca', 'maçã'], ['laranja', 'laranja'], ['cebola', 'cebola roxa']];
  let n = 0;
  FOLHA.forEach(([fk, fn], i) => COMP.forEach(([c1, n1], j) => { const [c2, n2] = COMP[(j + 3 + i) % COMP.length]; if (c1 === c2 || n++ > 40) return; add('salada', `g_sl_${fk}_${c1}_${c2}`, R(`Salada de ${fn.toLowerCase()} com ${n1} e ${n2}`, 190, 10, false, [[fk, 60], [c1, 50], [c2, 50], ['azeite', 10], ['limao', 5]], ['Lave bem as folhas.', `Junte ${n1} e ${n2}.`, 'Tempere com azeite, limão e uma pitada de sal na hora de comer.'])); }));
  // verduras x preparos
  const VERD = [['couve', 'Couve'], ['brocolis', 'Brócolis'], ['vagem', 'Vagem'], ['espinafre', 'Espinafre'], ['repolho', 'Repolho'], ['chuchu', 'Chuchu'], ['abobrinha', 'Abobrinha'], ['cenoura', 'Cenoura'], ['berinjela', 'Berinjela'], ['cogumelo', 'Cogumelo'], ['pimentao', 'Pimentão']];
  const VPREP = [['alho', 'refogado no alho', [['alho', 3], ['azeite', 8]], ['Refogue o alho no azeite e junte a verdura picada.', 'Mexa até murchar, sem deixar passar do ponto.'], 10],
    ['vapor', 'no vapor com limão', [['limao', 8], ['azeite', 8]], ['Cozinhe no vapor até ficar macio e ainda verde.', 'Tempere com limão, azeite e uma pitada de sal.'], 12],
    ['assado', 'assado com ervas', [['azeite', 8], ['salsa', 3]], ['Corte em pedaços, tempere com azeite e ervas.', 'Asse até dourar as pontas (20 a 25 minutos).'], 25],
    ['gratinado', 'gratinado com parmesão', [['parmesao', 10], ['azeite', 5]], ['Cozinhe rapidamente, coloque numa travessa.', 'Polvilhe parmesão e leve ao forno até dourar.'], 25]];
  VERD.forEach(([vk, vn]) => VPREP.forEach(([pk, pn, extra, modo, tempo]) => add('verdura', `g_vd_${vk}_${pk}`, R(`${vn} ${pn}`, 160, tempo, true, [[vk, 150], ...extra], modo))));
  // raízes x preparos (porção já ajustada para energia)
  const RAIZ = [['abobora', 'Abóbora'], ['batata_doce', 'Batata-doce'], ['batata', 'Batata'], ['mandioquinha', 'Mandioquinha'], ['mandioca', 'Mandioca'], ['inhame', 'Inhame']];
  const RPREP = [['cozida', 'cozida com salsinha', [['salsa', 3]], ['Cozinhe em água até ficar macia.', 'Finalize com salsinha e um fio de azeite.'], 20],
    ['assada', 'assada com alecrim', [['azeite', 5]], ['Corte em palitos ou rodelas, tempere com azeite.', 'Asse até dourar, virando na metade (30 minutos).'], 35],
    ['pure', 'em purê', [['leite', 40]], ['Cozinhe até desmanchar.', 'Amasse com um pouco de leite e uma pitada de sal.'], 25],
    ['rustica', 'rústica na frigideira', [['alho', 3], ['azeite', 5]], ['Cozinhe em pedaços até ficar quase macia.', 'Doure na frigideira com alho e azeite.'], 25]];
  RAIZ.forEach(([rk, rn]) => RPREP.forEach(([pk, pn, extra, modo, tempo]) => add('raiz', `g_rz_${rk}_${pk}`, R(`${rn} ${pn}`, 175, tempo, true, [[rk, 170], ...extra], modo))));
  // frutas da tarde x acompanhamento (fruta junto com proteína ou gordura boa)
  const MESES = { morango: [6, 7, 8, 9, 10], manga: [10, 11, 12, 1], tangerina: [4, 5, 6, 7, 8], goiaba: [1, 2, 3, 4], abacate: [3, 4, 5, 6, 7], pera: [1, 2, 3, 4, 12], laranja: [5, 6, 7, 8, 9, 10], mamao: [], banana: [], maca: [] };
  const FRUT = [['mamao', 'Mamão', 180], ['morango', 'Morango', 150], ['banana', 'Banana', 100], ['laranja', 'Laranja', 180], ['maca', 'Maçã', 150], ['pera', 'Pera', 150], ['goiaba', 'Goiaba', 150], ['tangerina', 'Tangerina', 150], ['abacate', 'Abacate', 80], ['manga', 'Manga', 140]];
  const ACOMP = [['iogurte', 'com iogurte natural', 120], ['castanha', 'com 2 castanhas-do-pará', 8], ['minas', 'com queijo minas', 30], ['chia', 'com chia', 8], ['noz', 'com nozes', 15]];
  FRUT.forEach(([fk, fn, g]) => ACOMP.forEach(([ak, an, ag]) => add('fruta_tarde', `g_ft_${fk}_${ak}`, R(`${fn} ${an}`, g + ag, 3, false, [[fk, g], [ak, ag]], ['Lave e corte a fruta.', `Coma ${an.replace('com ', 'junto com ')}: assim o açúcar da fruta entra mais devagar.`], { meses: MESES[fk] || [] }))));
  FRUT.forEach(([fk, fn, g]) => add('fruta_cafe', `g_fc_${fk}`, R(fn, g, 2, false, [[fk, g]], ['Lave e corte a fruta.'], { meses: MESES[fk] || [] })));
  // ovos do café
  const OVOS = [['mexidos_tomate', 'Ovos mexidos com tomate', [['tomate', 50]]], ['omelete_espinafre', 'Omelete de espinafre', [['espinafre', 40]]], ['omelete_queijo', 'Omelete com queijo minas', [['minas', 30]]],
    ['cozidos', 'Ovos cozidos com sal e orégano', []], ['frittata', 'Frittata de abobrinha', [['abobrinha', 60]]], ['mexidos_cogumelo', 'Ovos mexidos com cogumelo', [['cogumelo', 50]]], ['omelete_cebola', 'Omelete de cebola e salsinha', [['cebola', 30], ['salsa', 3]]], ['pochê', 'Ovos pochê com espinafre', [['espinafre', 40]]]];
  OVOS.forEach(([k, nm, extra]) => add('ovos', `g_ov_${k}`, R(nm, 200 + extra.reduce((s, x) => s + x[1], 0), 10, false, [['ovo', 200], ['azeite', 3], ...extra], ['Bata ou prepare os ovos em fogo baixo.', 'Tempere com uma pitada de sal no final.'])));
  // sopas da noite
  const SOPA = [['abobora', 'Sopa de abóbora com gengibre', [['abobora', 200], ['gengibre', 3], ['cebola', 40]]], ['legumes', 'Sopa de legumes', [['cenoura', 60], ['chuchu', 80], ['abobrinha', 60], ['cebola', 40]]],
    ['mandioquinha', 'Creme de mandioquinha', [['mandioquinha', 180], ['cebola', 40]]], ['lentilha', 'Sopa de lentilha', [['lentilha', 150], ['cenoura', 50], ['cebola', 40]]],
    ['grao', 'Sopa de grão-de-bico com espinafre', [['grao', 120], ['espinafre', 50], ['cebola', 40]]], ['frango', 'Canja de frango com legumes', [['peito', 80], ['cenoura', 50], ['chuchu', 60], ['cebola', 30]]],
    ['verde', 'Caldo verde com couve', [['batata', 150], ['couve', 50], ['cebola', 30]]], ['tomate', 'Sopa de tomate com manjericão', [['molho_tomate', 200], ['cebola', 40]]]];
  SOPA.forEach(([k, nm, ing]) => add('sopa', `g_sp_${k}`, R(nm, 350, 35, true, [...ing, ['alho', 3], ['azeite', 5]], ['Refogue cebola e alho no azeite.', 'Junte os ingredientes, cubra com água e cozinhe até ficarem macios.', 'Bata se quiser cremosa. Pouco sal.'])));
  // ceia
  const CEIA = [['iogurte', 'Iogurte natural', 150], ['leite', 'Leite morno', 200], ['minas', 'Queijo minas', 40], ['cottage', 'Cottage', 80]];
  const CEX = [['canela', 'com canela', 1], ['chia', 'com chia', 8], ['noz', 'com nozes', 15], ['sem_abobora', 'com sementes de abóbora', 10]];
  CEIA.forEach(([k, nm, g]) => CEX.forEach(([ek, en, eg]) => add('ceia', `g_ce_${k}_${ek}`, R(`${nm} ${en}`, g + eg, 2, false, [[k, g], [ek, eg]], ['Sirva numa porção pequena, 30 minutos antes de dormir.']))));
})();

// ---------- ESCOLHA DA RECEITA: estação, perfil, "não gostei" e trocas do dia ----------
function fatorPorcao() {
  const o = perfil().objetivos || [];
  const perde = o.includes('Emagrecer'), ganha = o.includes('Ganhar músculo') || o.includes('Ganhar peso');
  return perde && !ganha ? 0.85 : ganha && !perde ? 1.15 : 1;
}
const _permitidaV5 = window.receitaPermitida;
window.receitaPermitida = (rk) => {
  if (!_permitidaV5(rk)) return false;
  const r = window.RECEITAS[rk], a = perfil(), cfg = window.S?.profile?.config || {};
  if ((cfg.nao_gostei || []).includes(rk)) return false;
  if (a.cozinhar_tempo === 'Quase nada (até 15 min)' && r.tempo > 20) return false;
  if (a.economizar === 'Sim' && r.caro) return false;
  return true;
};
window.receitaDoDia = (grupo, iso) => {
  const g = window.GRUPOS[grupo]; if (!g) return null;
  const mes = new Date(iso + 'T12:00:00').getMonth() + 1;
  let v = g.v.filter((rk) => window.receitaPermitida(rk));
  const est = v.filter((rk) => !(window.RECEITAS[rk].meses || []).length || window.RECEITAS[rk].meses.includes(mes));
  if (est.length >= 3) v = est;
  if (!v.length) return 'vazio';
  const wd = new Date(iso + 'T12:00:00').getDay();
  const troca = ((window.S?.profile?.config || {}).trocas || {})[iso + '|' + grupo] || 0;
  // dias seguidos nunca repetem enquanto o grupo tiver 7 ou mais pratos
  return v[(window.semanaISO(iso) * 7 + ((wd + 6) % 7) + troca * 3) % v.length];
};
const _planejadoV2 = planejado;
planejado = function (i, dia) { const b = _planejadoV2(i, dia); return b == null ? b : Math.round((b * (i.receita ? fatorPorcao() : 1)) / 5) * 5; };
async function trocarPrato(dia, grupo, rk, naoGostei) {
  const cfg = S.profile.config || {}, trocas = { ...(cfg.trocas || {}) };
  trocas[dia + '|' + grupo] = (trocas[dia + '|' + grupo] || 0) + 1;
  Object.keys(trocas).forEach((k) => { if (k.slice(0, 10) < addDias(hojeISO(), -60)) delete trocas[k]; });
  const novo = { trocas };
  if (naoGostei) novo.nao_gostei = [...new Set([...(cfg.nao_gostei || []), rk])];
  await saveConfig(novo);
}

// ---------- EXERCÍCIOS PARA TODOS OS PERFIS ----------
// [nome, como fazer, meta, nível 1-3, cuidado, tipo, onde (casa|halter|elastico|academia|fora|cadeira), animação base]
const EXS2 = [
  ['Agachamento na parede', 'Costas na parede, desça como se fosse sentar, até onde for confortável, e segure.', '20 a 40 segundos', 2, ['joelho'], 'forca', 'casa', 'Agachamento parcial'],
  ['Elevação de perna deitado de lado', 'Deitado de lado, suba a perna de cima esticada até a altura do quadril e desça devagar.', '12 de cada lado', 1, [], 'forca', 'casa', 'Ponte'],
  ['Polichinelo adaptado', 'Abra uma perna para o lado de cada vez, levantando os braços. Sem pular.', '1 minuto', 1, [], 'cardio', 'casa', 'Círculos de braços'],
  ['Corrida estacionária leve', 'Corra no lugar sem sair do chão com força, braços acompanhando.', '1 minuto', 2, ['joelho', 'pressao'], 'cardio', 'casa', 'Marcha no lugar'],
  ['Subir e descer escada', 'Suba e desça um lance de escada segurando o corrimão.', '2 a 4 vezes', 2, ['joelho'], 'cardio', 'casa', 'Subir no degrau'],
  ['Rotação de tronco', 'Em pé, mãos no peito, gire o tronco devagar para um lado e para o outro.', '10 de cada lado', 1, ['coluna'], 'mobilidade', 'casa', 'Círculos de braços'],
  ['Círculos de quadril', 'Mãos na cintura, faça círculos lentos com o quadril.', '10 para cada lado', 1, [], 'mobilidade', 'casa', 'Marcha no lugar'],
  ['Mobilidade de ombros na parede', 'De frente para a parede, suba os dedos pela parede até onde for confortável.', '10 vezes', 1, ['ombro'], 'mobilidade', 'casa', 'Flexão na parede'],
  ['Passo lateral com braços (dança leve)', 'Dê um passo para o lado e junte os pés, balançando os braços no ritmo de uma música.', '2 minutos', 1, [], 'danca', 'casa', 'Caminhada leve'],
  ['Passo para frente e para trás (dança leve)', 'Passo à frente, volta; passo atrás, volta. Siga uma música de que goste.', '2 minutos', 1, [], 'danca', 'casa', 'Andar para trás com apoio'],
  ['Elevação de joelho sentado', 'Sentado, coluna reta, levante um joelho de cada vez.', '15 de cada perna', 1, [], 'forca', 'cadeira', 'Marcha no lugar'],
  ['Extensão de joelho sentado', 'Sentado, estique uma perna até ficar reta e desça devagar.', '12 de cada perna', 1, [], 'forca', 'cadeira', 'Sentar e levantar da cadeira'],
  ['Braços para cima sentado', 'Sentado, suba os braços acima da cabeça e desça devagar. Pode usar garrafinhas.', '12 vezes', 1, ['ombro'], 'forca', 'cadeira', 'Elevação lateral com garrafas'],
  ['Remada sentado com elástico', 'Sentado, elástico preso nos pés, puxe os cotovelos para trás.', '12 vezes', 1, [], 'forca', 'cadeira', 'Remada com mochila'],
  ['Socos no ar sentado', 'Sentado, dê socos alternados à frente, sem travar os cotovelos.', '1 minuto', 1, ['ombro'], 'cardio', 'cadeira', 'Círculos de braços'],
  ['Respiração com braços sentado', 'Puxe o ar subindo os braços, solte devagar descendo.', '1 minuto', 1, [], 'along', 'cadeira', 'Elevação lateral com garrafas'],
  ['Rosca de bíceps com halteres', 'Em pé, cotovelos junto ao corpo, suba os halteres e desça devagar.', '12 vezes', 2, [], 'forca', 'halter', 'Elevação lateral com garrafas'],
  ['Desenvolvimento com halteres', 'Halteres na altura dos ombros, empurre para cima e desça devagar.', '10 vezes', 2, ['ombro', 'pressao'], 'forca', 'halter', 'Círculos de braços'],
  ['Remada curvada com halteres', 'Tronco inclinado e costas retas, puxe os halteres até a cintura.', '12 vezes', 2, ['coluna'], 'forca', 'halter', 'Remada com mochila'],
  ['Agachamento com halteres', 'Halteres ao lado do corpo, agache até onde for confortável.', '12 vezes', 3, ['joelho'], 'forca', 'halter', 'Agachamento parcial'],
  ['Levantamento terra romeno com halteres', 'Joelhos levemente dobrados, desça os halteres rente às pernas com a coluna reta.', '10 vezes', 3, ['coluna'], 'forca', 'halter', 'Alongamento da parte de trás das pernas'],
  ['Abdução com elástico', 'Elástico acima dos joelhos, dê passos para o lado mantendo a tensão.', '10 passos para cada lado', 1, [], 'forca', 'elastico', 'Andar para trás com apoio'],
  ['Puxada com elástico', 'Elástico preso no alto, puxe os cotovelos para baixo e para trás.', '12 vezes', 1, [], 'forca', 'elastico', 'Remada com mochila'],
  ['Leg press', 'Na máquina, empurre a plataforma sem travar os joelhos.', '12 vezes, 3 séries', 2, ['joelho'], 'forca', 'academia', 'Agachamento parcial'],
  ['Puxada na polia', 'Puxe a barra até o peito, com o peito aberto.', '12 vezes, 3 séries', 2, ['ombro'], 'forca', 'academia', 'Remada com mochila'],
  ['Supino na máquina', 'Empurre as alças à frente e volte devagar.', '12 vezes, 3 séries', 2, ['ombro'], 'forca', 'academia', 'Flexão na parede'],
  ['Cadeira extensora', 'Estique os joelhos e desça devagar.', '12 vezes, 3 séries', 2, ['joelho'], 'forca', 'academia', 'Sentar e levantar da cadeira'],
  ['Caminhada rápida ao ar livre', 'Caminhe num ritmo que acelera a respiração, mas ainda dá para falar frases curtas.', '15 a 30 minutos', 2, [], 'cardio', 'fora', 'Caminhada leve'],
  ['Subida de rampa ou ladeira', 'Suba uma rampa em passos firmes e desça devagar.', '3 a 5 vezes', 3, ['joelho', 'pressao'], 'cardio', 'fora', 'Subir no degrau'],
  ['Flexão no banco da praça', 'Mãos no banco, corpo reto, desça o peito e volte.', '8 a 12 vezes', 2, ['ombro'], 'forca', 'fora', 'Flexão na parede'],
  ['Ponte com elevação de calcanhar', 'Na ponte, suba os calcanhares e mantenha o quadril alto por 2 segundos.', '10 vezes', 3, [], 'forca', 'casa', 'Ponte'],
  ['Prancha lateral apoiada no joelho', 'Deitado de lado, apoie antebraço e joelho e suba o quadril.', '15 a 30 segundos de cada lado', 2, ['ombro'], 'forca', 'casa', 'Prancha com progressão'],
  ['Afundo para trás alternado', 'Dê um passo para trás e dobre os dois joelhos; volte e troque a perna.', '10 de cada perna', 2, ['joelho'], 'forca', 'casa', 'Afundo com apoio'],
  ['Caminhada no lugar com joelho alto', 'Marche levantando bem os joelhos e balançando os braços.', '1 minuto', 1, [], 'cardio', 'casa', 'Marcha no lugar'],
  ['Exercício sentado para gestante: abrir e fechar pernas', 'Sentada, abra e feche os joelhos devagar, com a coluna apoiada.', '12 vezes', 1, [], 'forca', 'cadeira', 'Sentar e levantar da cadeira']
];
// níveis: fácil, médio, difícil viram variações do mesmo exercício
const NIVEL_TXT = ['fácil', 'médio', 'difícil'];
function metaNivel(meta, nv) { const m = String(meta).match(/(\d+)/g); if (!m) return meta; const f = [0.7, 1, 1.4][nv]; return meta.replace(/\d+/g, (x) => String(Math.max(1, Math.round(Number(x) * f)))); }
EXS2.forEach(([nome, como, meta, nv, cuid, tipo, onde, base]) => { if (ANIM[base] && !ANIM[nome]) ANIM[nome] = ANIM[base]; });
function nivelUsuario() {
  const a = perfil(); let n = { 'Parado há tempo': 0, 'Iniciante': 0, 'Intermediário': 1, 'Avançado': 2 }[a.nivel] ?? 0;
  const ini = (window.S?.profile?.config || {}).treino_desde;
  if (ini) n += Math.floor((Date.now() - new Date(ini)) / (28 * 86400000)); // progride a cada 4 semanas
  if ((idadeDe(a) || 0) >= 70) n = Math.min(n, 1);
  return Math.min(2, n);
}
function locaisUsuario() {
  const a = perfil(), eq = a.equipamentos || [], lc = a.local_treino || [];
  const l = new Set(['casa']);
  if (eq.includes('Halteres')) l.add('halter'); if (eq.includes('Elástico')) l.add('elastico');
  if (lc.includes('Academia')) l.add('academia'); if (lc.includes('Ao ar livre')) l.add('fora');
  if (a.apoio_em_pe === 'Sim' || lc.includes('Sentado (cadeira de rodas ou limitação)')) return new Set(['cadeira']);
  if (/Sim/.test(JSON.stringify(a.gestante || ''))) l.add('cadeira');
  return l;
}
const _montarTreinoV5 = montarTreino;
montarTreino = function (min) {
  const T = _montarTreinoV5(min);
  if (T.leve) return T;
  const locs = locaisUsuario(), nv = nivelUsuario(), a = perfil();
  const evita = T.evita, gest = /Sim/.test(JSON.stringify(a.gestante || ''));
  const dia = Math.floor(Date.now() / 86400000);
  const pool = EXS2.filter((e) => locs.has(e[6]) && !e[4].some((c) => evita.includes(c)) && e[3] <= nv + 1 && (!gest || e[3] === 1) && (!e[0].includes('gestante') || gest));
  const so = locs.size === 1 && locs.has('cadeira');
  const conv = (e) => [e[0] + (nv !== 1 ? ` (${NIVEL_TXT[nv]})` : ''), e[1], metaNivel(e[2], nv), e[3], e[4], e[5]];
  const extraForca = pool.filter((e) => e[5] === 'forca').sort((x, y) => ((x[0].length * 7 + dia) % 11) - ((y[0].length * 7 + dia) % 11)).slice(0, min >= 30 ? 3 : 2).map(conv);
  const extraCardio = pool.filter((e) => ['cardio', 'danca'].includes(e[5])).slice(dia % 3, dia % 3 + (min >= 20 ? 2 : 1)).map(conv);
  const extraMob = pool.filter((e) => e[5] === 'mobilidade').slice(dia % 2, dia % 2 + 1).map(conv);
  T.aquec = so ? pool.filter((e) => e[5] !== 'forca').slice(0, 2).map(conv) : [...T.aquec, ...extraMob];
  T.forca = so ? pool.filter((e) => e[5] === 'forca').map(conv) : [...T.forca.slice(0, min <= 10 ? 2 : 3).map((e) => conv([e[0], e[1], e[2], e[3], e[4], e[5]])), ...extraForca];
  if (!so) T.forca.splice(1, 0, ...extraCardio);
  if (min >= 45) T.voltas = min >= 60 ? 5 : 4;
  // nunca a mesma ordem em dias seguidos
  const r = dia % T.forca.length; T.forca = [...T.forca.slice(r), ...T.forca.slice(0, r)];
  return T;
};
// a animação procura o nome sem o "(fácil)/(difícil)"
const _animSVG5 = animSVG;
animSVG = (nome, tam) => _animSVG5(String(nome).replace(/ \((fácil|médio|difícil)\)$/, ''), tam);

// ---------- SEMANA MONTADA, SEGURANÇA E MINUTOS DA SEMANA ----------
function tipoDoDia(iso = hojeISO()) { const wd = new Date(iso + 'T12:00:00').getDay(); return [1, 3, 5].includes(wd) ? 'forca' : wd === 0 ? 'descanso' : 'leve'; }
async function minutosSemana() {
  const ini = inicioSemana(hojeISO());
  const { data } = await sb.from('daily_logs').select('dia,dados').eq('categoria', 'treino').gte('dia', ini);
  return (data || []).reduce((s, d) => s + (d.dados.minutos || (d.dados.voltas ? d.dados.voltas * 5 : 0)) + (d.dados.caminhada || 0), 0);
}
const _renderTreinoV5 = renderTreino;
renderTreino = async function () {
  if (!S.treinoTipo) S.treinoTipo = tipoDoDia() === 'forca' ? 'forca' : 'leve';
  if (!(S.profile.config || {}).treino_desde) saveConfig({ treino_desde: hojeISO() }).catch(() => {});
  await _renderTreinoV5();
  const minSem = await minutosSemana().catch(() => 0);
  const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'], hojeWd = new Date().getDay();
  const semana = dias.map((d, i) => { const t = [1, 3, 5].includes(i) ? '💪' : i === 0 ? '😌' : '🚶'; return `<span style="flex:1;text-align:center;padding:6px 0;border-radius:10px;${i === hojeWd ? 'background:var(--acl);font-weight:800' : ''}">${d}<br>${t}</span>`; }).join('');
  const t = [30, 45, 60].includes(S.treinoMin) ? '' : '';
  $('#app').insertAdjacentHTML('afterbegin', `<div class="card"><h3 style="margin-top:0">Sua semana</h3><div style="display:flex;gap:2px;font-size:13px">${semana}</div>
  <p class="mut" style="margin:8px 0 4px">💪 força e equilíbrio · 🚶 caminhada ou dia leve · 😌 descanso. Dias alternados de força, como recomenda o Guia de Atividade Física do Ministério da Saúde.</p>
  <div class="row" style="justify-content:space-between"><b>Minutos de atividade na semana</b><span>${minSem} de 150</span></div><div class="bar" style="margin-top:6px"><i style="width:${Math.min(100, (minSem / 150) * 100)}%;background:var(--ac)"></i></div>
  <button class="s" id="addCam" style="margin-top:8px">+ Registrar caminhada (minutos)</button></div>
  <div class="card"><b>Antes de começar:</b><div class="mut">✔ local iluminado · ✔ sem tapete solto ou objetos no chão · ✔ calçado fechado ou descalço em piso firme · ✔ cadeira firme ou bancada por perto para apoio</div>${perfil().apoio_em_pe === 'Sim' ? '<div class="alert" style="margin-top:6px">Como você precisa de apoio para ficar em pé, o app mostra só exercícios sentados ou com apoio. Faça com alguém por perto.</div>' : ''}</div>`);
  // tempos de 45 e 60 minutos
  const row = document.querySelector('.tm')?.parentElement;
  if (row && !row.querySelector('[data-m="45"]')) [45, 60].forEach((m) => row.insertAdjacentHTML('beforeend', `<button class="s tm ${S.treinoMin === m ? 'tag' : ''}" data-m="${m}">${m} min</button>`));
  document.querySelectorAll('.tm').forEach((b) => (b.onclick = () => { S.treinoMin = Number(b.dataset.m); renderTreino(); }));
  $('#addCam').onclick = async () => { const v = Number(prompt('Quantos minutos de caminhada?') || 0); if (!v) return; const tr = await getDaily(hojeISO(), 'treino'); await setDaily(hojeISO(), 'treino', { ...tr, caminhada: (tr.caminhada || 0) + v }); toast('Caminhada registrada'); renderTreino(); };
};

// ---------- RESPIRAÇÃO EM 4 RITMOS ----------
const RITMOS = { '4-6': [4, 0, 6, 0, 'Puxe em 4, solte em 6'], '5-5': [5, 0, 5, 0, 'Puxe em 5, solte em 5'], 'caixa': [4, 4, 4, 4, 'Puxe 4, segure 4, solte 4, segure 4'], 'abdominal': [4, 2, 6, 0, 'Mão na barriga: ela sobe ao puxar e desce ao soltar'] };
renderRespirar = function () {
  clearInterval(_resp);
  const rt = S.ritmo || '4-6', dur = S.respMin || 2, R = RITMOS[rt];
  $('#app').innerHTML = `<div class="card" style="text-align:center"><h2>Respiração guiada</h2>
  <div class="row" style="justify-content:center">${Object.keys(RITMOS).map((k) => `<button class="s rr ${k === rt ? 'tag' : ''}" data-k="${k}">${k === 'caixa' ? 'Caixa' : k === 'abdominal' ? 'Abdominal' : k}</button>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:6px">${[2, 5, 10].map((m) => `<button class="s rm ${m === dur ? 'tag' : ''}" data-m="${m}">${m} min</button>`).join('')}</div>
  <p class="mut">${R[4]}. Soltar o ar devagar ajuda o corpo a sair do modo de alerta. ${rt === 'caixa' ? 'Se segurar o ar incomodar, use o ritmo 4-6.' : ''}</p>
  <div style="display:grid;place-items:center;height:230px"><div id="bola" style="width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#b3aaf0,#5b4bdb);display:grid;place-items:center;color:#fff;font-weight:800"></div></div>
  <div id="respTxt" style="font-size:22px;font-weight:800;min-height:32px"></div><div class="mut" id="respTempo"></div>
  <div class="row" style="justify-content:center;margin-top:12px"><button class="b" id="respIni">▶ Começar</button><button class="s" id="respFim">Parar</button></div></div>
  <div class="card"><p class="mut" style="margin:0">Use antes de dormir, em momentos de ansiedade ou no fim do treino. Se sentir tontura, volte a respirar normalmente.</p></div>`;
  document.querySelectorAll('.rr').forEach((b) => (b.onclick = () => { S.ritmo = b.dataset.k; renderRespirar(); }));
  document.querySelectorAll('.rm').forEach((b) => (b.onclick = () => { S.respMin = Number(b.dataset.m); renderRespirar(); }));
  const bola = $('#bola'), txt = $('#respTxt'), fim = () => { clearInterval(_resp); _resp = null; };
  $('#respFim').onclick = () => { fim(); txt.textContent = 'Parado'; };
  $('#respIni').onclick = () => {
    fim(); let s = 0; const total = dur * 60, ciclo = R[0] + R[1] + R[2] + R[3];
    const fases = [[0, 'Puxe o ar…', 200, R[0]], [R[0], 'Segure…', 200, R[1]], [R[0] + R[1], 'Solte devagar…', 90, R[2]], [R[0] + R[1] + R[2], 'Segure…', 90, R[3]]];
    const tick = () => { if (!document.getElementById('bola')) return fim(); const f = s % ciclo;
      fases.forEach(([ini, t, tam, d]) => { if (d && f === ini) { bola.style.transition = `all ${d}s ease-in-out`; bola.style.width = bola.style.height = tam + 'px'; txt.textContent = t; falar(t.replace('…', '')); } });
      $('#respTempo').textContent = `${Math.floor((total - s) / 60)}:${String((total - s) % 60).padStart(2, '0')}`;
      if (++s > total) { fim(); txt.textContent = 'Muito bem 🌿'; falar('Muito bem'); getDaily(hojeISO(), 'missoes').then((m) => setDaily(hojeISO(), 'missoes', { ...m, respirar: true })).catch(() => {}); } };
    tick(); _resp = setInterval(tick, 1000);
  };
};

// ---------- MISSÕES (60+), SEM REPETIR EM DIAS SEGUIDOS ----------
const MAN = [
  ['escada', 'Suba a escada 2 vezes'], ['leitura', 'Leia 15 minutos'], ['respirar', 'Faça a respiração guiada'], ['caminhar', 'Caminhe 10 minutos depois de uma refeição'], ['tela', 'Fique sem tela 1 hora antes de dormir'],
  ['gratidao', 'Anote uma coisa boa do dia'], ['alonga', 'Alongue-se por 5 minutos'], ['sol', 'Tome 10 minutos de sol pela manhã'], ['ligar', 'Ligue para alguém de quem você gosta'], ['devagar', 'Coma uma refeição sem pressa, sem celular'],
  ['agua_acordar', 'Beba 1 copo de água ao acordar'], ['verdura2', 'Coma verdura em duas refeições'], ['fruta_nova', 'Coma uma fruta diferente da de ontem'], ['cozinhar', 'Cozinhe uma receita nova do app'], ['postura', 'Faça a postura na parede 2 vezes hoje'],
  ['pausa', 'Levante da cadeira a cada hora'], ['pes', 'Suba na ponta dos pés 30 vezes ao longo do dia'], ['arrumar', 'Arrume um cantinho da casa'], ['natureza', 'Passe 10 minutos ao ar livre'], ['musica', 'Dance uma música inteira'],
  ['dormir_cedo', 'Vá para a cama no horário planejado'], ['sem_doce', 'Fique sem doce hoje'], ['sem_refri', 'Troque o refrigerante por água'], ['planejar', 'Planeje as refeições de amanhã'], ['marmita', 'Prepare a marmita de amanhã'],
  ['elogio', 'Faça um elogio sincero a alguém'], ['desligar', 'Desligue as notificações por 1 hora'], ['mastigar', 'Mastigue cada garfada 15 vezes no almoço'], ['escada3', 'Prefira a escada ao elevador hoje'], ['equilibrio', 'Fique num pé só por 30 segundos de cada lado'],
  ['respirar_noite', 'Respire 2 minutos deitado antes de dormir'], ['lista', 'Faça a lista de compras da semana'], ['ajudar', 'Ajude alguém em casa sem ser pedido'], ['rir', 'Assista a algo que te faça rir'], ['caminhada20', 'Caminhe 20 minutos'],
  ['sentado', 'Faça 10 sentar-e-levantar da cadeira'], ['legume_novo', 'Experimente um legume que não come há tempo'], ['carta', 'Escreva um bilhete carinhoso para alguém'], ['cama', 'Arrume a cama assim que levantar'], ['ombros', 'Gire os ombros 10 vezes a cada 2 horas'], ['agua_refeicao', 'Beba 1 copo de água antes de cada refeição'], ['sem_sal', 'Não coloque sal extra no prato hoje'], ['passos', 'Dê uma volta no quarteirão'], ['hobby', 'Dedique 15 minutos a um hobby'], ['quarto', 'Deixe o quarto escuro e fresco para dormir'], ['jantar_cedo', 'Faça a última refeição 2 horas antes de deitar'], ['sorrir', 'Sorria para 3 pessoas hoje'], ['meta_semana', 'Escreva uma meta para a semana'], ['pescoço', 'Alongue o pescoço devagar por 1 minuto'], ['natureza2', 'Cuide de uma planta ou observe o céu'], ['agradecer', 'Agradeça a alguém pessoalmente'], ['parede', 'Faça 10 flexões na parede'], ['silencio', 'Fique 5 minutos em silêncio'], ['agua_garrafa', 'Deixe uma garrafa de água à vista o dia todo'], ['colorido', 'Monte um prato com 4 cores']
];
const AUTO = [['agua_manha', 'Beba 4 copos de água antes do almoço'], ['cafe', 'Coma o café da manhã como planejado'], ['treino', 'Faça o treino de hoje'], ['agua_meta', 'Complete a meta de líquidos'], ['tarde', 'Faça o lanche da tarde como planejado'], ['voz', 'Registre algo por voz']];
MISSOES.length = 0;
AUTO.forEach(([id, t]) => MISSOES.push([id, t, 'auto']));
MAN.forEach(([id, t]) => MISSOES.push([id, t, 'manual']));
missoesDoDia = function (dia) {
  const n = Math.floor(new Date(dia + 'T12:00:00').getTime() / 86400000);
  const auto = MISSOES.filter((m) => m[2] === 'auto'), man = MISSOES.filter((m) => m[2] === 'manual');
  // passos primos garantem combinações diferentes em dias seguidos
  return [auto[n % auto.length], man[(n * 7) % man.length], man[(n * 7 + 13) % man.length]];
};

// ---------- 365 FRASES ----------
(function () {
  const A = ['Beba um copo de água agora.', 'Levante e alongue os braços.', 'Coma devagar hoje.', 'Coloque uma verdura a mais no prato.', 'Suba a escada uma vez.', 'Respire fundo três vezes.', 'Durma no horário planejado.', 'Caminhe dez minutos.',
    'Escolha comida de verdade.', 'Desligue a tela mais cedo.', 'Registre o seu dia.', 'Agradeça por algo bom.', 'Faça uma pausa sem celular.', 'Prepare a marmita de amanhã.', 'Tome sol pela manhã.', 'Chame alguém para caminhar.',
    'Troque o doce por uma fruta.', 'Sente-se direito por um minuto.', 'Planeje o dia de amanhã.', 'Faça o treino, mesmo que curto.', 'Arrume a cama ao acordar.', 'Mastigue com calma.', 'Ouça uma música que te alegra.', 'Ria de alguma coisa hoje.', 'Diga não a algo que te pesa.'];
  const B = ['Pequenos passos levam longe.', 'Seu corpo agradece.', 'Constância vale mais que perfeição.', 'Hoje conta.', 'Você está construindo um hábito.', 'Seu futuro começa agora.', 'Um dia de cada vez.', 'Cuidar de si é prioridade.',
    'Você consegue.', 'Feito é melhor que perfeito.', 'Isso também é saúde.', 'Faz diferença, mesmo que pequena.', 'Comemore cada avanço.', 'O hábito vem da repetição.', 'Sua saúde é o seu maior patrimônio.'];
  const ja = new Set(FRASES);
  for (let i = 0; FRASES.length < 380 && i < A.length * B.length; i++) { const f = `${A[i % A.length]} ${B[Math.floor(i / A.length) % B.length]}`; if (!ja.has(f)) { ja.add(f); FRASES.push(f); } }
})();
fraseDoDia = function (iso = hojeISO()) { const d = new Date(iso + 'T12:00:00'); const doAno = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000); return FRASES[(doAno * 37 + d.getFullYear()) % FRASES.length]; };

// ---------- DESAFIO DO MÊS ----------
const DESAFIOS = [
  ['Mês da água', 'Bata a meta de líquidos em 20 dias', (x) => x.liq.total >= META_ML], ['Mês do treino', 'Treine em 20 dias', (x) => x.treino], ['Mês do sono', 'Deite até as 22h em 20 dias', (x) => x.sono22],
  ['Mês do prato completo', 'Faça todas as refeições como planejado em 15 dias', (x) => x.refPlan && x.refFeitas === x.refPlan], ['Mês das missões', 'Complete as 3 missões em 15 dias', (x) => x.missoesOk === 3], ['Mês da mente calma', 'Registre o emocional em 20 dias', (x) => x.emoc],
  ['Mês do café da manhã', 'Café da manhã como planejado em 25 dias', (x) => x.refOk.cafe], ['Mês dos 60 pontos', 'Bata 60 pontos em 15 dias', (x) => x.pontos >= META_PONTOS], ['Mês da constância', 'Registre algo em 28 dias', (x) => x.temRegistro],
  ['Mês da tarde em dia', 'Lanche da tarde como planejado em 20 dias', (x) => x.refOk.tarde], ['Mês do movimento', 'Treine em 16 dias e bata a água em 16 dias', (x) => x.treino && x.liq.total >= META_ML], ['Mês do fim de ano saudável', 'Bata 30 pontos em 25 dias', (x) => x.pontos >= 30]
];
const ALVO_DESAFIO = [20, 20, 20, 15, 15, 20, 25, 15, 28, 20, 16, 25];
function desafioHTML(H) {
  const hoje = hojeISO(), m = Number(hoje.slice(5, 7)) - 1, [nome, desc, ok] = DESAFIOS[m], alvo = ALVO_DESAFIO[m];
  const feitos = Object.keys(H.porDia).filter((d) => d.slice(0, 7) === hoje.slice(0, 7)).filter((d) => ok(avaliarDia(H, d))).length;
  return `<div class="card"><div class="row" style="justify-content:space-between"><b>🏅 ${nome}</b><span class="mut">${feitos}/${alvo}</span></div><div class="mut">${desc}</div><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100, (feitos / alvo) * 100)}%;background:var(--co)"></i></div>${feitos >= alvo ? '<p>Desafio do mês concluído! 🏅</p>' : ''}</div>`;
}

// ---------- MEDALHAS (40+) ----------
function medalhasDe(H, SQ, totalPts) {
  const dias = Object.keys(H.porDia).sort(), av = dias.map((d) => avaliarDia(H, d));
  const cont = (f) => av.filter(f).length;
  const saladas = new Set(), pratos = new Set();
  dias.forEach((d) => (H.porDia[d].ml || []).forEach((l) => { const it = H.itens.find((i) => i.id === l.plan_item_id); if (it?.receita) { const rk = receitaDoDia(it.receita, d); pratos.add(rk); if (it.receita === 'salada') saladas.add(rk); } }));
  const M = [
    ['🌱', 'Primeiro registro', dias.length >= 1], ['🔥', '3 dias seguidos', SQ.seq >= 3], ['⭐', '7 dias seguidos', SQ.seq >= 7], ['🏅', '14 dias seguidos', SQ.seq >= 14], ['🏆', '30 dias seguidos', SQ.seq >= 30], ['👑', '100 dias seguidos', SQ.seq >= 100],
    ['💪', '10 treinos', cont((x) => x.treino) >= 10], ['🏋️', '50 treinos', cont((x) => x.treino) >= 50], ['🚀', '100 treinos', cont((x) => x.treino) >= 100],
    ['💧', '7 dias de água completa', cont((x) => x.liq.total >= META_ML) >= 7], ['🌊', '30 dias de água completa', cont((x) => x.liq.total >= META_ML) >= 30],
    ['😴', '10 noites deitando até 22h', cont((x) => x.sono22) >= 10], ['🌙', '30 noites deitando até 22h', cont((x) => x.sono22) >= 30],
    ['🥗', 'Dieta completa 7 dias', cont((x) => x.refPlan && x.refFeitas === x.refPlan) >= 7], ['🍽️', 'Dieta completa 30 dias', cont((x) => x.refPlan && x.refFeitas === x.refPlan) >= 30],
    ['🎯', '3 missões num dia', cont((x) => x.missoesOk === 3) >= 1], ['🎖️', '3 missões em 10 dias', cont((x) => x.missoesOk === 3) >= 10], ['🧩', '3 missões em 30 dias', cont((x) => x.missoesOk === 3) >= 30],
    ['💯', '60 pontos num dia', cont((x) => x.pontos >= META_PONTOS) >= 1], ['📈', '60 pontos em 20 dias', cont((x) => x.pontos >= META_PONTOS) >= 20],
    ['🧠', 'Emocional 7 dias', cont((x) => x.emoc) >= 7], ['🕊️', 'Emocional 30 dias', cont((x) => x.emoc) >= 30],
    ['🥬', 'Surpresa: 7 saladas diferentes', saladas.size >= 7], ['👩‍🍳', 'Surpresa: 30 pratos diferentes', pratos.size >= 30], ['🌈', 'Surpresa: 60 pratos diferentes', pratos.size >= 60],
    ['🛡️', 'Usou um dia de folga', (S.profile.config?.folga_dias || []).length >= 1], ['🤝', 'Tem dupla de meta', !!document.querySelector('#duplaCard .dpDel')],
    ['📋', 'Avaliação feita', !!S.assess], ['🔁', 'Refez a avaliação', !!S.assess && Date.now() - new Date(S.assess.created_at) < 40 * 86400000 && dias.length > 30],
    ['🌅', 'Treino antes das 7h', false], ['🎙️', 'Registrou por voz', av.some((x) => x.ms.some((m) => m[0] === 'voz' && m[2]))],
    ...NIVEIS.slice(1).map(([p, n]) => ['🎓', 'Nível ' + n, totalPts >= p]),
    ['📅', '1 mês de app', dias.length && Date.now() - new Date(dias[0]) > 30 * 86400000], ['🗓️', '3 meses de app', dias.length && Date.now() - new Date(dias[0]) > 90 * 86400000], ['🎂', '1 ano de app', dias.length && Date.now() - new Date(dias[0]) > 365 * 86400000],
    ['🧘', 'Respirou 10 vezes', dias.filter((d) => H.porDia[d].dl.missoes?.respirar).length >= 10], ['🚶', 'Caminhadas registradas 10 vezes', dias.filter((d) => H.porDia[d].dl.treino?.caminhada).length >= 10]
  ];
  return M.filter((m) => m[0] !== '🌅');
}
function medalhasHTML(H, SQ, totalPts) {
  const M = medalhasDe(H, SQ, totalPts), g = M.filter((m) => m[2]);
  return `<details class="card"><summary><b>🏅 Medalhas: ${g.length} de ${M.length}</b></summary><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${M.map(([ic, t, ok]) => `<span style="padding:6px 10px;border-radius:20px;font-size:13px;background:${ok ? 'var(--acl)' : 'var(--bg)'};color:${ok ? 'var(--ac)' : 'var(--mut)'};opacity:${ok ? 1 : 0.55}">${ok ? ic : '🔒'} ${t.startsWith('Surpresa') && !ok ? 'Medalha surpresa' : t}</span>`).join('')}</div></details>`;
}

// ---------- BÔNUS DO DIA ----------
function bonusDoDia(iso = hojeISO()) { const n = Math.floor(new Date(iso + 'T12:00:00').getTime() / 86400000); return n % 3 === 0 ? ['água', 'Meta de líquidos vale o dobro hoje (30 pontos)'] : n % 3 === 1 ? null : ['treino', 'Treino vale o dobro hoje (40 pontos)']; }
const _avaliarDiaV4 = avaliarDia;
avaliarDia = function (H, dia) { const x = _avaliarDiaV4(H, dia), b = bonusDoDia(dia); if (b?.[0] === 'água' && x.liq.total >= META_ML) x.pontos += 15; if (b?.[0] === 'treino' && x.treino) x.pontos += 20; return x; };

// ---------- 52 PRÁTICAS EMOCIONAIS ----------
const PRATICAS = ['Nomeie três emoções que sentiu hoje, sem julgar.', 'Escreva uma preocupação e uma ação pequena para ela.', 'Faça uma pausa de 3 respirações antes de responder alguém.', 'Liste três coisas que você faz bem.', 'Escolha um momento do dia só para você.',
  'Perceba um pensamento "tudo ou nada" e reescreva-o mais equilibrado.', 'Peça ajuda em algo pequeno.', 'Diga "não" a um pedido que te sobrecarrega.', 'Agradeça a alguém por escrito.', 'Caminhe prestando atenção nos sons à sua volta.',
  'Anote o que te deu energia e o que te cansou hoje.', 'Faça algo criativo por 10 minutos.', 'Desligue o celular durante uma refeição.', 'Relembre um desafio que você já superou.', 'Faça uma lista do que está sob seu controle.',
  'Converse com alguém sem olhar o celular.', 'Observe o céu por 2 minutos.', 'Perdoe um erro seu, como faria com um amigo.', 'Escolha uma palavra para guiar a semana.', 'Organize uma gaveta e perceba a sensação.',
  'Escreva uma carta para você daqui a um ano.', 'Pratique ouvir mais do que falar numa conversa.', 'Coloque uma música calma e só escute.', 'Faça uma refeição com atenção total ao sabor.', 'Identifique um gatilho de estresse e um plano para ele.',
  'Reserve 15 minutos para um hobby.', 'Mande uma mensagem carinhosa a alguém.', 'Escreva três coisas boas que aconteceram na semana.', 'Respire 5 minutos antes de dormir.', 'Repare no que seu corpo sente quando está ansioso.',
  'Troque uma reclamação por um pedido claro.', 'Faça um passeio sem destino por 15 minutos.', 'Escreva o que você diria a um amigo na sua situação.', 'Celebre uma pequena vitória.', 'Escolha uma rotina de manhã e repita a semana toda.',
  'Diminua 30 minutos de redes sociais por dia.', 'Faça um alongamento lento prestando atenção ao corpo.', 'Lembre de um momento feliz com detalhes.', 'Defina um limite de horário para o trabalho.', 'Aprenda algo novo por 10 minutos.',
  'Faça uma boa ação anônima.', 'Escreva o que você aprendeu este mês.', 'Planeje algo agradável para o fim de semana.', 'Observe sem julgar um pensamento negativo passar.', 'Arrume o quarto para dormir melhor.',
  'Ligue para alguém que você não fala há tempo.', 'Escreva seus valores mais importantes.', 'Faça uma pausa de 5 minutos a cada 2 horas.', 'Reconheça um esforço de alguém em casa.', 'Diga a si mesmo uma frase gentil ao acordar.',
  'Revise o ano: o que quer levar e o que quer deixar.', 'Escolha um objetivo pequeno para a próxima semana.'];
function praticaDaSemana() { return PRATICAS[(semanaISO(hojeISO()) - 1 + PRATICAS.length) % PRATICAS.length]; }

// ---------- ÍNICIO: desafio, bônus, medalhas, prática e "trocar prato" ----------
const _inicioV4 = renderInicioV4;
renderInicioV4 = async function () {
  await _inicioV4();
  const H = await carregarHistorico(365), SQ = calcularSequencia(H, S.profile.config || {});
  const totalPts = Object.keys(H.porDia).reduce((s, d) => s + avaliarDia(H, d).pontos, 0);
  const b = bonusDoDia();
  const missoes = [...document.querySelectorAll('#app .card')].find((c) => c.textContent.includes('Missões de hoje'));
  const mesCard = [...document.querySelectorAll('#app .card')].find((c) => c.textContent.includes('Missão do mês'));
  if (mesCard) mesCard.outerHTML = desafioHTML(H);
  if (missoes && !document.querySelector('.pratica-sem')) {
    if (b) missoes.insertAdjacentHTML('beforebegin', `<div class="alert">⚡ Bônus do dia: ${b[1]}</div>`);
    missoes.insertAdjacentHTML('afterend', `<div class="card pratica-sem"><div class="mut">💛 Prática emocional da semana</div><p style="font-size:17px;font-weight:700;margin:6px 0 0">${esc(praticaDaSemana())}</p></div>` + medalhasHTML(H, SQ, totalPts));
  }
  // botão trocar no cartão Agora
  const ag = document.querySelector('.agora');
  const refAg = D.REFEICOES.find((r) => ag && ag.textContent.includes(r.nome));
  if (ag && $('#agComi') && !$('#agTrocar')) ag.insertAdjacentHTML('beforeend', `<button class="s agora-s" id="agTrocar" style="margin-top:8px;width:100%">🔄 Não gostei, trocar o prato ${refAg ? (refAg.key === 'ceia' ? 'da ' : 'do ') + refAg.nome.toLowerCase() : ''}</button>`);
  const tb = $('#agTrocar');
  if (tb) tb.onclick = async () => {
    const hoje = hojeISO(), H2 = H.itens.filter((i) => i.weekday === weekday(hoje) && i.receita);
    const prox = D.REFEICOES.find((r) => ag.textContent.includes(r.nome));
    const it = H2.find((i) => i.meal === prox?.key && ['proteina', 'salada', 'verdura', 'raiz', 'sopa', 'fruta_tarde', 'ovos', 'ceia', 'complemento', 'fruta_cafe'].includes(i.receita));
    if (!it) return toast('Nada para trocar nesta refeição');
    const rk = receitaDoDia(it.receita, hoje);
    const nao = confirm(`Trocar "${RECEITAS[rk].nome}".\n\nOK = não gostei, não mostrar mais.\nCancelar = só trocar hoje.`);
    await trocarPrato(hoje, it.receita, rk, nao); toast('Prato trocado'); renderInicioV4();
  };
};

// ---------- RECEITAS: botão trocar em cada prato ----------
const _renderReceitasV2 = renderReceitas;
renderReceitas = async function () {
  await _renderReceitasV2();
  const dia = S.recDia || hojeISO();
  document.querySelectorAll('#app details').forEach((d) => {
    const nome = d.querySelector('summary b')?.textContent; const rk = Object.keys(RECEITAS).find((k) => RECEITAS[k].nome === nome); if (!rk) return;
    const grupo = Object.keys(GRUPOS).find((g) => GRUPOS[g].v.includes(rk)); if (!grupo) return;
    d.insertAdjacentHTML('beforeend', `<div class="row" style="margin-top:6px"><button class="s trc" data-g="${grupo}" data-rk="${rk}">🔄 Trocar hoje</button><button class="s trc" data-g="${grupo}" data-rk="${rk}" data-nao="1">👎 Não gostei</button></div>`);
  });
  document.querySelectorAll('.trc').forEach((b) => (b.onclick = async () => { await trocarPrato(dia, b.dataset.g, b.dataset.rk, !!b.dataset.nao); toast(b.dataset.nao ? 'Esse prato não aparece mais' : 'Trocado'); renderReceitas(); }));
  $('#app').insertAdjacentHTML('beforeend', `<div class="card"><p class="mut" style="margin:0">${Object.keys(RECEITAS).filter((k) => receitaPermitida(k)).length} receitas disponíveis para o seu perfil. Frutas da estação entram sozinhas no cardápio.${(S.profile.config?.nao_gostei || []).length ? ` <button class="s" id="limpaNg">Voltar a mostrar os ${(S.profile.config.nao_gostei).length} pratos de que não gostei</button>` : ''}</p></div>`);
  const ln = $('#limpaNg'); if (ln) ln.onclick = () => saveConfig({ nao_gostei: [] }).then(renderReceitas);
};

// ---------- EMOCIONAL: prática da semana no topo ----------
async function renderEmocionalV6() { await renderEmocional(); $('#app').insertAdjacentHTML('afterbegin', `<div class="card"><div class="mut">💛 Prática da semana (${semanaISO(hojeISO())} de 52)</div><p style="font-size:17px;font-weight:700;margin:6px 0 0">${esc(praticaDaSemana())}</p></div>`); };

// ---------- DICAS PELO PERFIL (Meu plano) ----------
function dicasPerfilHTML() {
  const a = perfil(), d = [];
  if (a.trabalho_turno === 'À noite' || a.trabalho_turno === 'Em turnos que mudam') d.push('Trabalho noturno ou em turnos: durma num quarto bem escuro e silencioso, mantenha o mesmo horário de sono nos dias de folga quando der e faça a refeição maior antes do turno, não de madrugada.');
  if (a.trabalho_tipo === 'Sentado a maior parte do tempo') d.push('Trabalho sentado: ative o lembrete de pausa ativa em Lembretes e levante a cada 30 a 60 minutos.');
  if (a.trabalho_tipo === 'Braçal ou em pé') d.push('Trabalho braçal ou em pé: o app reduz o volume de treino nos dias úteis e dá mais ênfase a alongamento e mobilidade.');
  if (a.economizar === 'Sim') d.push('Economia: o cardápio prioriza ovos, frango, sardinha, grão-de-bico, lentilha e frutas da estação, que costumam ser mais baratos.');
  if (a.cozinhar_tempo === 'Quase nada (até 15 min)') d.push('Pouco tempo: o app mostra só receitas de até 20 minutos. Cozinhe a proteína e a raiz em dobro e guarde para o dia seguinte.');
  const f = fatorPorcao(); if (f !== 1) d.push(`Pelo seu objetivo, as porções das receitas estão ${f < 1 ? '15% menores' : '15% maiores'}. Ajuste com o nutricionista se precisar.`);
  return d.length ? `<div class="card"><h2>Ajustes pelo seu perfil</h2><ul>${d.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
}
