// v12 — Conteúdo das imagens estudadas (cartões, receitas novas, temperos, cru x pronto,
// conservação, aviso de refeição sem proteína, regra dos 80%) e Fase 3 (mascote Broto,
// liga da semana, baú do dia e lição do dia). A proteção da sequência já existe (dias de folga 🛡️).

// ---------- 1. ALIMENTOS NOVOS (valores aproximados da TACO, por 100 g) ----------
(() => {
  const A = window.ALIMENTOS;
  const add = (k, nome, secao, n, un, gun) => { if (!A[k]) A[k] = { nome, secao, un: un || 'g', gun: gun || 0, fonte: 'TACO (aprox.)', n }; };
  add('couveflor', 'Couve-flor', 'Verduras e legumes', { kcal: 23, prot: 1.9, gord: 0.2, carb: 4.5, fibra: 2.4, ca: 18, mg: 13, fe: 0.5, k: 256, vitc: 36, na: 3 });
  add('aveia', 'Aveia em flocos', 'Grãos', { kcal: 394, prot: 13.9, gord: 8.5, carb: 66.6, fibra: 9.1, ca: 48, mg: 119, fe: 4.4, k: 336, na: 5 });
  add('kiwi', 'Kiwi', 'Frutas', { kcal: 51, prot: 1.3, gord: 0.6, carb: 11.5, fibra: 2.7, ca: 24, mg: 11, fe: 0.3, k: 269, vitc: 70, na: 0 }, 'un', 75);
  add('melancia', 'Melancia', 'Frutas', { kcal: 33, prot: 0.9, gord: 0, carb: 8.1, fibra: 0.1, ca: 8, mg: 10, fe: 0.2, k: 104, vitc: 6, na: 0 });
  add('abacaxi', 'Abacaxi', 'Frutas', { kcal: 48, prot: 0.9, gord: 0.1, carb: 12.3, fibra: 1, ca: 22, mg: 18, fe: 0.3, k: 131, vitc: 35, na: 0 });
  add('cacau', 'Cacau em pó', 'Temperos', { kcal: 340, prot: 20, gord: 13, carb: 45, fibra: 33, ca: 130, mg: 499, fe: 13.9, k: 1500, na: 20 });
})();

// ---------- 2. RECEITAS NOVAS ----------
(() => {
  const RC = window.RECEITAS, G = window.GRUPOS;
  const R = (nome, peso, tempo, marmita, ing, modo) => ({ nome, peso, tempo, marmita, ing, modo });
  const add = (g, k, r) => { if (RC[k] || !G[g]) return; RC[k] = r; G[g].v.push(k); };
  const AZ = ['azeite', 5];
  // 6 jeitos de couve-flor
  add('verdura', 'v12_cf_pure', R('Purê de couve-flor', 220, 20, true, [['couveflor', 200], ['leite', 60], ['alho', 5], ['cebola', 20], AZ], ['Cozinhe a couve-flor em água com pouco sal até ficar bem macia.', 'Doure o alho e a cebola no azeite.', 'Bata tudo com o leite até ficar liso.', 'Acerte o sal e finalize com noz-moscada.']));
  add('verdura', 'v12_cf_forno', R('Couve-flor assada no forno', 170, 30, true, [['couveflor', 200], AZ, ['alho', 5]], ['Corte a couve-flor em buquês.', 'Misture com azeite, alho, sal e páprica.', 'Asse a 200 °C por 25 minutos, virando na metade, até dourar.']));
  add('verdura', 'v12_cf_gratinada', R('Couve-flor gratinada', 250, 35, true, [['couveflor', 200], ['leite', 100], ['parmesao', 10], AZ], ['Cozinhe a couve-flor no vapor por 8 minutos.', 'Faça um molho branco leve: azeite, 1 colher de farinha e o leite, mexendo até engrossar.', 'Cubra a couve-flor com o molho e o queijo ralado.', 'Leve ao forno até gratinar.']));
  add('verdura', 'v12_cf_teriyaki', R('Couve-flor ao molho teriyaki caseiro', 230, 20, true, [['couveflor', 200], ['alho', 5], ['limao', 10]], ['Cozinhe a couve-flor no vapor por 8 minutos.', 'Numa frigideira, junte 2 colheres de shoyu, 1 xícara de água, 1 colher de amido de milho, alho, gengibre e o suco do limão.', 'Mexa até engrossar, junte a couve-flor e misture por 2 minutos.', 'Dica: use pouco ou nenhum açúcar.']));
  add('verdura', 'v12_cf_crocante', R('Couve-flor crocante (forno ou air fryer)', 190, 30, true, [['couveflor', 200], ['ovo', 50], ['fuba', 20]], ['Corte a couve-flor em pedaços pequenos.', 'Passe no ovo batido com sal e depois no fubá.', 'Asse a 200 °C (ou na air fryer) por 20 minutos, até ficar crocante.']));
  add('raiz', 'v12_cf_alfredo', R('Molho Alfredo de couve-flor com abóbora', 260, 25, true, [['couveflor', 150], ['abobora', 100], ['leite', 80], ['alho', 5], AZ], ['Cozinhe a couve-flor e a abóbora até ficarem macias.', 'Bata com o leite, o alho dourado no azeite, sal e noz-moscada.', 'Aqueça e sirva por cima da raiz ou da carne.']));
  // Saladas com fruta e saladas sem alface
  add('salada', 'v12_sl_maca_roxo', R('Salada de repolho com maçã e cenoura', 200, 10, false, [['repolho', 80], ['maca', 70], ['cenoura', 50], ['azeite', 5]], ['Rale o repolho e a cenoura e corte a maçã em lâminas.', 'Misture e tempere com azeite, limão e pouco sal na hora de servir.']));
  add('salada', 'v12_sl_manga_pepino', R('Salada de alface com manga e pepino', 200, 10, false, [['alface', 50], ['manga', 80], ['pepino', 70], ['azeite', 5]], ['Lave as folhas, corte a manga e o pepino em cubos.', 'Tempere com azeite, limão e pouco sal na hora de servir.']));
  add('salada', 'v12_sl_laranja_beterraba', R('Salada de rúcula com laranja e beterraba', 200, 15, false, [['rucula', 40], ['laranja', 90], ['beterraba', 70], ['azeite', 5]], ['Cozinhe ou rale a beterraba.', 'Descasque a laranja em gomos.', 'Monte sobre a rúcula e tempere na hora com azeite e sal.']));
  add('salada', 'v12_sl_abacaxi_cenoura', R('Salada de alface com abacaxi e cenoura', 200, 10, false, [['alface', 50], ['abacaxi', 80], ['cenoura', 70], ['azeite', 5]], ['Corte o abacaxi em cubos e rale a cenoura.', 'Misture às folhas e tempere na hora.']));
  add('salada', 'v12_sl_chuchu_cozido', R('Salada de chuchu e cenoura cozidos com salsinha', 220, 20, true, [['chuchu', 120], ['cenoura', 80], ['salsa', 5], ['azeite', 5]], ['Cozinhe o chuchu e a cenoura em cubos até ficarem macios, sem desmanchar.', 'Espere esfriar, junte a salsinha e tempere na hora de servir.']));
  add('salada', 'v12_sl_beterraba_vagem', R('Salada de beterraba e vagem cozidas', 220, 25, true, [['beterraba', 110], ['vagem', 90], ['salsa', 5], ['azeite', 5]], ['Cozinhe a beterraba e a vagem separadas.', 'Corte, misture com cebolinha e tempere na hora de servir.']));
  add('salada', 'v12_sl_repolho_milho', R('Salada de repolho, cenoura e milho', 200, 10, true, [['repolho', 90], ['cenoura', 60], ['milho', 40], ['azeite', 5]], ['Fatie o repolho bem fino e rale a cenoura.', 'Junte o milho e tempere na hora de servir.']));
  // Vitaminas (ceia / lanche)
  add('ceia', 'v12_vit_cacau', R('Vitamina de banana, cacau, aveia e leite', 300, 5, false, [['banana', 80], ['cacau', 5], ['aveia', 15], ['leite', 200]], ['Bata tudo no liquidificador.', 'Sem açúcar: a banana já adoça.']));
  add('ceia', 'v12_vit_canela', R('Vitamina de banana com canela e aveia', 300, 5, false, [['banana', 80], ['canela', 1], ['aveia', 15], ['leite', 200]], ['Bata tudo no liquidificador e sirva gelado.']));
  add('complemento', 'v12_vit_iogurte_kiwi', R('Iogurte natural com kiwi e aveia', 220, 3, false, [['iogurte', 150], ['kiwi', 75], ['aveia', 10]], ['Corte o kiwi e misture ao iogurte com a aveia.']));
})();

// ---------- 3. TEMPEROS, CRU x PRONTO, CONSERVAÇÃO ----------
window.TEMPEROS = {
  peito: ['limão, alho, salsinha e alecrim', 'mostarda, páprica e um fio de mel', 'curry, cúrcuma e iogurte natural'],
  sobrecoxa: ['limão, alho e ervas', 'páprica, alho e cebola', 'curry, cúrcuma e iogurte natural'],
  lombo: ['alho, limão e alecrim', 'mostarda e páprica', 'laranja, alho e pimenta-do-reino'],
  batata: ['alecrim, alho e azeite', 'páprica, orégano e azeite', 'ricota, cebolinha e queijo ralado'],
  batata_doce: ['alecrim e azeite', 'canela e pitada de sal', 'páprica e alho'],
  atum: ['limão, azeite e cheiro-verde', 'tomate, cebola roxa e azeite', 'iogurte natural, cenoura ralada e cebolinha'],
  sardinha: ['limão e cheiro-verde', 'tomate, cebola e azeite', 'iogurte e pepino'],
  abobrinha: ['alho e queijo ralado', 'páprica, limão e azeite', 'tomate e manjericão'],
  alface: ['limão, azeite, ervas e sementes', 'mostarda, um fio de mel e castanhas', 'iogurte natural, alho e queijo ralado'],
  couveflor: ['azeite, alho e páprica', 'cúrcuma e limão', 'queijo ralado e salsinha']
};
window.RENDE = { peito: 0.71, sobrecoxa: 0.7, lombo: 0.72, figado: 0.75, tilapia: 0.8, batata: 0.71, batata_doce: 0.75, mandioca: 0.8, mandioquinha: 0.75, inhame: 0.8, abobora: 0.8 };
window.CONSERVA = {
  limao: 'Esprema e congele o suco em forminha de gelo: dura cerca de 4 meses.',
  alface: 'Guarde lavada e seca em pote com papel-toalha: dura até 1 semana.',
  rucula: 'Pote com papel-toalha na geladeira.',
  morango: 'Lave com água e um pouco de vinagre, seque bem e guarde em pote aberto.',
  abacate: 'Aberto: passe limão na polpa, feche e guarde na geladeira.',
  banana: 'Separe do cacho e guarde fora da geladeira; madura demais, congele para vitamina.',
  batata: 'Guarde em lugar escuro com 1 maçã junto, para não brotar.',
  cebola: 'Cortada: pote de vidro com tampa na geladeira.',
  tomate: 'Fora da geladeira até amadurecer; depois, na geladeira.',
  couve: 'Enrolada em papel-toalha dentro de saco na geladeira.'
};

// Receita: proteína, 3 jeitos de temperar e cru x pronto
const _receitaHTMLV12 = receitaHTML;
receitaHTML = function (rk, porcoes) {
  let h = _receitaHTMLV12.apply(this, arguments);
  const r = window.RECEITAS[rk]; if (!r) return h;
  const A = window.ALIMENTOS, p = porcoes || 1;
  const prot = r.ing.reduce((s, [k, g]) => s + ((A[k]?.n?.prot || 0) * g) / 100, 0);
  let extra = '';
  const temp = r.ing.map(([k]) => window.TEMPEROS[k] && [k, window.TEMPEROS[k]]).find(Boolean);
  if (temp) extra += `<div class="v12box"><b>🧂 3 jeitos de temperar</b><ol style="margin:4px 0 0 18px">${temp[1].map((t) => `<li>${esc(t)}</li>`).join('')}</ol></div>`;
  const cru = r.ing.filter(([k]) => window.RENDE[k]);
  if (cru.length) extra += `<div class="v12box"><b>⚖️ Cru x pronto</b>${cru.map(([k, g]) => `<div>${Math.round(g * p)} g de ${esc(A[k].nome.toLowerCase())} cru rende cerca de ${Math.round(g * p * window.RENDE[k])} g pronto</div>`).join('')}</div>`;
  const ehPrincipal = ['proteina', 'lata', 'ovos'].some((g) => window.GRUPOS[g]?.v.includes(rk));
  if (!ehPrincipal && prot < 8 && /vitamina|iogurte/i.test(r.nome)) extra += `<div class="alert">Esta receita tem pouca proteína (${prot.toFixed(0)} g). Não use no lugar do jantar; como lanche, tudo bem.</div>`;
  return h + extra;
};

// Lista de compras: dicas de conservação
const _renderComprasV12 = renderCompras;
renderCompras = async function (...a) {
  const r = await _renderComprasV12.apply(this, a);
  const txt = $('#app').textContent.toLowerCase();
  const dicas = Object.entries(window.CONSERVA).filter(([k]) => txt.includes(window.ALIMENTOS[k]?.nome.toLowerCase().split(' ')[0]));
  if (dicas.length && !$('#v12Cons')) $('#app').insertAdjacentHTML('beforeend', `<div class="card" id="v12Cons"><h2>🧊 Como conservar e desperdiçar menos</h2>${dicas.map(([k, t]) => `<div class="it"><b>${esc(window.ALIMENTOS[k].nome)}</b><div class="plan">${esc(t)}</div></div>`).join('')}</div>`);
  return r;
};

// ---------- 4. CARTÕES (imagens próprias, desenhadas no próprio app) ----------
const CARTOES = [
  { id: 'obj', titulo: 'Bom, melhor, o melhor', sub: 'Alimentos por objetivo', linhas: [
    ['Imunidade', 'Alho', 'Gengibre', 'Cúrcuma'], ['Anemia', 'Beterraba', 'Feijão e folhas escuras', 'Carne vermelha'], ['Sono', 'Banana', 'Amêndoas', 'Kiwi'],
    ['Memória', 'Nozes', 'Semente de abóbora', 'Sardinha ou salmão'], ['Olhos', 'Cenoura', 'Espinafre', 'Ovo'], ['Fibras', 'Goiaba', 'Chia', 'Mamão com aveia'],
    ['Hidratação', 'Pepino', 'Água de coco', 'Melancia'], ['Coração', 'Aveia', 'Beterraba', 'Uva e romã'], ['Ossos', 'Iogurte', 'Couve', 'Gergelim e amêndoas']] },
  { id: 'saladas', titulo: '5 saladas da semana', sub: 'Sem alface, prontas na geladeira', dias: [
    ['Seg', 'Repolho branco, cenoura e milho'], ['Ter', 'Pepino, tomate e cebola roxa'], ['Qua', 'Chuchu e cenoura cozidos com salsinha'], ['Qui', 'Beterraba e vagem cozidas com cebolinha'], ['Sex', 'Repolho roxo, maçã e cenoura']], nota: 'Tempere só na hora de servir.' },
  { id: 'acucar', titulo: 'Troca que segura o açúcar', sub: 'Nenhum alimento é proibido: conta a quantidade e a combinação', trocas: [
    ['Pão branco', 'Pão integral'], ['Refrigerante ou suco', 'Água com limão'], ['Bolacha recheada', 'Castanhas ou ovo'], ['Granola doce', 'Iogurte natural com aveia'],
    ['Mel ou geleia', 'Canela ou cacau'], ['Batata frita', 'Abóbora ou chuchu cozidos'], ['Banana bem madura', 'Kiwi ou frutas vermelhas']] },
  { id: 'cru', titulo: 'Cru x pronto', sub: 'Quanto comprar para render', trocas: [
    ['40 g de arroz cru', '100 g cozido'], ['40 g de macarrão cru', '100 g cozido'], ['140 g de batata crua', '100 g cozida'], ['140 g de frango cru', '100 g grelhado'], ['130 g de carne moída crua', '100 g pronta']] },
  { id: 'temperar', titulo: '3 jeitos de temperar', sub: 'O mesmo alimento, três sabores', cab: ['Jeito 1', 'Jeito 2', 'Jeito 3'], linhas: [
    ['Frango', 'Limão e alho', 'Mostarda e páprica', 'Curry e iogurte'], ['Batata', 'Alecrim e alho', 'Páprica e orégano', 'Ricota e cebolinha'],
    ['Atum', 'Limão e cheiro-verde', 'Tomate e cebola roxa', 'Iogurte e cenoura'], ['Abobrinha', 'Alho e queijo', 'Páprica e limão', 'Tomate e manjericão']] },
  { id: 'prato', titulo: 'A ordem do prato', sub: 'Mesma comida, menos pico de açúcar', passos: ['1º Salada e verduras', '2º Carne, ovo ou peixe', '3º Raiz, arroz ou pão por último'], nota: 'Estudos mostram que comer o carboidrato por último reduz a subida da glicose. Caminhar 10 minutos depois ajuda ainda mais.' },
  { id: 'oitenta', titulo: 'Regra dos 80%', sub: 'Não precisa ser perfeito', passos: ['Acertar 8 de cada 10 refeições já é ótimo', 'Um dia ruim não apaga a semana', 'Volte na próxima refeição, sem culpa'] }
];
function cartaoHTML(c) {
  const cor = ['#FAEEDA', '#FAC775', '#EF9F27'];
  let corpo = '';
  if (c.linhas) corpo = `<div class="v12cab"><span></span>${(c.cab || ['Bom', 'Melhor', 'O melhor']).map((x) => `<span>${x}</span>`).join('')}</div>` + c.linhas.map((l) => `<div class="v12lin"><b>${esc(l[0])}</b>${l.slice(1).map((x, i) => `<span style="background:${cor[i]}">${esc(x)}</span>`).join('')}</div>`).join('');
  if (c.dias) corpo = c.dias.map(([d, t]) => `<div class="v12dia"><span>${d}</span>${esc(t)}</div>`).join('');
  if (c.trocas) corpo = c.trocas.map(([a, b]) => `<div class="v12tr"><span class="v12de">${esc(a)}</span>➜<span class="v12pa">${esc(b)}</span></div>`).join('');
  if (c.passos) corpo = c.passos.map((t) => `<div class="v12passo">${esc(t)}</div>`).join('');
  return `<div class="card v12card"><div class="v12tit">${esc(c.titulo)}</div><div class="mut">${esc(c.sub)}</div>${corpo}${c.nota ? `<p class="mut" style="margin-top:8px">${esc(c.nota)}</p>` : ''}</div>`;
}
function renderCartoes() { $('#app').innerHTML = `<div class="card"><h2>📚 Aprender em cartões</h2><p class="mut">Resumos rápidos para consultar quando quiser.</p></div>${CARTOES.map(cartaoHTML).join('')}`; }
window.renderCartoes = renderCartoes;

(() => {
  const st = document.createElement('style');
  st.textContent = `.v12box{background:#f3f1ff;border-radius:10px;padding:8px 10px;margin-top:8px;font-size:14px}
  .v12card .v12tit{font-size:20px;font-weight:800;color:var(--ac)}.v12cab,.v12lin{display:grid;grid-template-columns:1.1fr 1fr 1fr 1fr;gap:4px;margin-top:6px;font-size:12px;text-align:center}
  .v12cab{color:#888;font-weight:700}.v12lin b{text-align:left;font-size:13px}.v12lin span{border-radius:8px;padding:6px 2px;color:#633806}
  .v12dia{display:flex;gap:8px;align-items:center;margin-top:6px}.v12dia span{background:#E1F5EE;color:#085041;border-radius:8px;padding:2px 10px;font-weight:700}
  .v12tr{display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;margin-top:6px;font-size:13px;text-align:center}.v12de{background:#FCEBEB;color:#791F1F;border-radius:8px;padding:6px}.v12pa{background:#EAF3DE;color:#27500A;border-radius:8px;padding:6px}
  .v12passo{background:#f3f1ff;border-radius:10px;padding:8px 10px;margin-top:6px;font-weight:600}
  .v13broto{display:flex;gap:10px;align-items:center}.v13broto .bi{width:52px;height:52px;flex:none}.v13g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.v13g>button{text-align:left;font-size:14px}`;
  document.head.appendChild(st);
})();

// ---------- 5. FASE 3: MASCOTE, LIGA, BAÚ E LIÇÃO DO DIA ----------
const BROTO_SVG = '<svg class="bi" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="29" fill="#E1F5EE"/><path d="M30 48V28" stroke="#0F6E56" stroke-width="3" stroke-linecap="round"/><path d="M30 30C20 30 15 22 15 14c9 0 15 6 15 16z" fill="#1D9E75"/><path d="M30 26c0-9 6-15 15-15 0 9-6 15-15 15z" fill="#5DCAA5"/><circle cx="25" cy="40" r="1.8" fill="#04342C"/><circle cx="35" cy="40" r="1.8" fill="#04342C"/><path d="M26 44q4 3 8 0" stroke="#04342C" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
const LIGAS = [['Bronze', 0], ['Prata', 250], ['Ouro', 350], ['Diamante', 420]];
const LICOES = [
  ['A ordem do prato', 'Comer salada e proteína antes do carboidrato reduz a subida do açúcar no sangue depois da refeição.', 'O que comer por último?', ['A raiz ou o arroz', 'A salada', 'A carne'], 0],
  ['Cru x pronto', '40 g de arroz cru rendem cerca de 100 g cozido. 140 g de frango cru viram cerca de 100 g grelhado.', '140 g de frango cru rendem mais ou menos:', ['100 g', '140 g', '200 g'], 0],
  ['Regra dos 80%', 'Acertar 8 de cada 10 refeições já traz resultado. Um deslize não apaga a semana.', 'Errou no almoço. O melhor é:', ['Voltar na próxima refeição', 'Desistir do dia', 'Ficar sem jantar'], 0],
  ['Salada pronta', 'Deixe a salada cortada na geladeira e tempere só na hora de servir: ela dura mais e fica crocante.', 'Quando temperar a salada?', ['Na hora de servir', 'Na véspera', 'Tanto faz'], 0],
  ['Bebida sem açúcar', 'Água com limão, chá e café sem açúcar seguram o açúcar no sangue melhor que suco ou refrigerante.', 'Qual bebida sobe menos o açúcar?', ['Chá sem açúcar', 'Suco de laranja', 'Refrigerante'], 0],
  ['Pausa ativa', 'Levantar e andar 2 a 5 minutos depois de comer, ou mexer a panturrilha sentado, ajuda o corpo a usar o açúcar.', 'Depois de comer, o que ajuda?', ['Andar alguns minutos', 'Deitar logo', 'Nada muda'], 0],
  ['Respiração de suspiro', 'Duas inspirações pelo nariz e uma expiração longa pela boca, por 5 minutos, acalmam o corpo.', 'A expiração deve ser:', ['Longa, pela boca', 'Curta', 'Presa'], 0],
  ['Proteína em toda refeição', 'Ovo, carne, peixe, iogurte ou queijo em cada refeição dão mais saciedade e protegem os músculos.', 'Uma vitamina de banana sozinha no jantar:', ['Tem pouca proteína', 'É um jantar completo', 'Tem muita carne'], 0],
  ['Conservar alimentos', 'Limão espremido pode ser congelado em forminha e dura cerca de 4 meses.', 'Como guardar suco de limão por meses?', ['Congelado em forminha', 'Fora da geladeira', 'Em pote aberto'], 0],
  ['Temperos', 'O mesmo frango muda de sabor com limão e alho, mostarda e páprica ou curry e iogurte: variedade sem receita nova.', 'Para variar o frango basta:', ['Trocar o tempero', 'Comprar outro alimento', 'Fritar'], 0]
];

function brotoFala(A, SQ) {
  const h = new Date().getHours();
  if (SQ && !SQ.hojeOk && SQ.seq > 0 && h >= 18) return `Sua sequência de ${SQ.seq} dias depende de hoje. Vamos fechar o dia?`;
  if (A && A.pontos >= META_PONTOS) return 'Meta do dia batida! Estou orgulhoso de você.';
  if (A && A.refPlan) { const f = A.refPlan - A.refFeitas; if (f > 0) return `Faltam ${f} refeiç${f > 1 ? 'ões' : 'ão'} para completar o dia.`; }
  return h < 12 ? 'Bom dia! Um copo de água para começar?' : 'Cada escolha boa conta. Vamos juntos.';
}
function semanaIni(iso) { const d = new Date(iso + 'T12:00:00'); const wd = (d.getDay() + 6) % 7; return addDias(iso, -wd); }
function ligaDe(p) { let l = LIGAS[0][0]; LIGAS.forEach(([n, m]) => { if (p >= m) l = n; }); return l; }
function licaoDoDia(iso) { const n = Math.floor(new Date(iso + 'T12:00:00') / 86400000); return LICOES[n % LICOES.length]; }

async function fase3HTML() {
  const H = await carregarHistorico(60), hoje = hojeISO(), cfg = S.profile.config || {};
  const A = avaliarDia(H, hoje), SQ = calcularSequencia(H, cfg);
  const ini = semanaIni(hoje);
  const ptsSem = (i) => { let s = 0; for (let k = 0; k < 7; k++) { const d = addDias(i, k); if (d <= hoje) s += avaliarDia(H, d).pontos; } return s; };
  const esta = ptsSem(ini), ant = [1, 2, 3, 4].map((w) => ptsSem(addDias(ini, -7 * w)));
  const melhor = Math.max(0, ...ant);
  const liga = ligaDe(esta);
  const licao = licaoDoDia(hoje), feitaLic = (cfg.licao_feita || {})[hoje];
  const bau = (cfg.bau || {})[hoje];
  return `<div class="card" id="v13"><div class="v13broto">${BROTO_SVG}<div><b>Broto</b><div class="plan">${esc(brotoFala(A, SQ))}</div></div></div>
    <div class="v13g"><button class="s" id="v13Liga">🏆 Liga ${liga}<div class="plan">${esta} pts na semana${melhor ? ` · recorde ${melhor}` : ''}</div></button>
    <button class="s" id="v13Bau">🎁 Baú do dia<div class="plan">${bau ? 'Aberto hoje' : 'Abre ao fechar o dia'}</div></button>
    <button class="s" id="v13Lic">📖 Lição do dia<div class="plan">${feitaLic ? 'Feita ✔' : '1 minuto · 1 pergunta'}</div></button>
    <button class="s" id="v13Cart">📚 Cartões<div class="plan">Resumos rápidos</div></button></div>
    <div class="plan" style="margin-top:6px">🛡️ Proteções da sequência guardadas: ${SQ.folgas || 0} (ganhe 1 a cada 7 dias seguidos)</div></div>`;
}
function ligarFase3() {
  const b = (id, f) => { const e = $(id); if (e) e.onclick = f; };
  b('#v13Liga', renderLiga); b('#v13Bau', () => renderBau()); b('#v13Lic', renderLicao); b('#v13Cart', renderCartoes);
}
async function renderLiga() {
  const H = await carregarHistorico(60), hoje = hojeISO(), ini = semanaIni(hoje);
  const sem = [0, 1, 2, 3, 4].map((w) => { const i = addDias(ini, -7 * w); let s = 0; for (let k = 0; k < 7; k++) { const d = addDias(i, k); if (d <= hoje) s += avaliarDia(H, d).pontos; } return [i, s]; });
  $('#app').innerHTML = `<div class="card"><h2>🏆 Sua liga da semana</h2><p class="mut">Você compete com você mesmo: a liga sobe conforme os pontos da semana. Bronze até 249, Prata a partir de 250, Ouro a partir de 350, Diamante a partir de 420.</p></div>
    <div class="card">${sem.map(([i, s], n) => `<div class="it" style="grid-template-columns:1fr auto"><span><b>${n === 0 ? 'Esta semana' : 'Semana de ' + i.split('-').reverse().slice(0, 2).join('/')}</b><div class="plan">Liga ${ligaDe(s)}</div></span><b>${s} pts</b></div>`).join('')}</div>`;
}
async function renderBau(aoFechar) {
  const hoje = hojeISO(), cfg = S.profile.config || {}, bau = cfg.bau || {};
  if (!bau[hoje] && !aoFechar) { $('#app').innerHTML = `<div class="card"><h2>🎁 Baú do dia</h2><p>O baú abre quando você fecha o dia. Toque em "Fechar o dia" no Início.</p><button class="b" id="bauF">Fechar o dia agora</button></div>`; $('#bauF').onclick = () => renderFecharDia(); return; }
  let premio = bau[hoje];
  if (!premio) {
    const sorte = Math.random(), folgas = cfg.folgas || 0;
    if (sorte < 0.2 && folgas < 2) premio = { t: 'prot', txt: 'Você ganhou 1 proteção da sequência 🛡️' };
    else if (sorte < 0.6) { const ks = Object.keys(window.RECEITAS).filter((k) => k.startsWith('v12_') || k.startsWith('g10_')); const k = ks[Math.floor(Math.random() * ks.length)]; premio = { t: 'rec', k, txt: 'Receita surpresa: ' + window.RECEITAS[k].nome }; }
    else { const c = CARTOES[Math.floor(Math.random() * CARTOES.length)]; premio = { t: 'dica', c: c.id, txt: 'Dica: ' + c.titulo }; }
    const novo = { bau: { ...bau, [hoje]: premio } }; if (premio.t === 'prot') novo.folgas = (cfg.folgas || 0) + 1;
    await saveConfig(novo);
  }
  const extra = premio.t === 'rec' ? receitaHTML(premio.k) : premio.t === 'dica' ? cartaoHTML(CARTOES.find((c) => c.id === premio.c)) : '';
  $('#app').innerHTML = `<div class="card" style="text-align:center"><div style="font-size:54px">🎁</div><h2>${esc(premio.txt)}</h2></div>${extra ? `<div class="card">${extra}</div>` : ''}<button class="b" id="bauOk" style="width:100%">Voltar ao Início</button>`;
  $('#bauOk').onclick = () => go('inicio');
}
function renderLicao() {
  const hoje = hojeISO(), [tit, txt, perg, ops, certa] = licaoDoDia(hoje);
  $('#app').innerHTML = `<div class="card"><h2>📖 ${esc(tit)}</h2><p>${esc(txt)}</p></div><div class="card"><b>${esc(perg)}</b><div id="licOps">${ops.map((o, i) => `<button class="s licOp" data-i="${i}" style="width:100%;margin-top:6px;text-align:left">${esc(o)}</button>`).join('')}</div><div id="licRes" aria-live="polite"></div></div>`;
  document.querySelectorAll('.licOp').forEach((b) => (b.onclick = async () => {
    const ok = Number(b.dataset.i) === certa;
    $('#licRes').innerHTML = ok ? '<div class="alert ok">Acertou! +5 pontos de conhecimento 🌱</div>' : `<div class="alert">Quase! A resposta é: ${esc(ops[certa])}.</div>`;
    const cfg = S.profile.config || {};
    await saveConfig({ licao_feita: { ...(cfg.licao_feita || {}), [hoje]: ok ? 'certa' : 'errada' } });
  }));
}

// Início: cartão do Broto no topo; Fechar o dia abre o baú
const _renderInicioV12 = renderInicioV4;
renderInicioV4 = async function (...a) {
  const r = await _renderInicioV12.apply(this, a);
  if (!$('#v13')) { try { const h = await fase3HTML(); const alvo = $('#v11Topo'); if (alvo) alvo.insertAdjacentHTML('beforebegin', h); else $('#app').insertAdjacentHTML('afterbegin', h); ligarFase3(); } catch (e) { console.warn(e); } }
  return r;
};
const _renderFecharDiaV12 = renderFecharDia;
renderFecharDia = async function (...a) {
  const r = await _renderFecharDiaV12.apply(this, a);
  const ok = $('#fdOk'); if (ok) ok.onclick = () => { if (typeof comemorar === 'function') try { comemorar(); } catch (e) {} toast('Dia fechado! Abra seu baú.'); renderBau(true); };
  return r;
};
// Mais: atalho para os cartões
const _renderMaisV12 = renderMais;
renderMais = async function (...a) {
  const r = await _renderMaisV12.apply(this, a);
  if (!$('#v12MaisCart')) { $('#app').insertAdjacentHTML('afterbegin', '<button class="s" id="v12MaisCart" style="width:100%;margin-bottom:8px">📚 Aprender em cartões</button>'); $('#v12MaisCart').onclick = renderCartoes; }
  return r;
};
