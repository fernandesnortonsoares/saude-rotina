// v8.js — 2.8: ilustrações 3D dos exercícios (substituem os bonecos de palito)
const EX_IMG = {"Sentar e levantar da cadeira": "img/ex/sentar-e-levantar-da-cadeira.jpg", "Marcha no lugar": "img/ex/marcha-no-lugar.jpg", "Círculos de braços": "img/ex/circulos-de-bracos.jpg", "Flexão na parede": "img/ex/flexao-na-parede.jpg", "Remada com mochila": "img/ex/remada-com-mochila.jpg", "Subir no degrau": "img/ex/subir-no-degrau.jpg", "Ponte": "img/ex/ponte.jpg", "Ponta dos pés": "img/ex/ponta-dos-pes.jpg", "Prancha na mesa": "img/ex/prancha-na-mesa.jpg", "Elevação lateral com garrafas": "img/ex/elevacao-lateral-com-garrafas.jpg", "Agachamento parcial": "img/ex/agachamento-parcial.jpg", "Afundo com apoio": "img/ex/afundo-com-apoio.jpg", "Equilíbrio num pé só": "img/ex/equilibrio-num-pe-so.jpg", "Alongamento de panturrilha": "img/ex/alongamento-de-panturrilha.jpg", "Alongamento do peito": "img/ex/alongamento-do-peito.jpg", "Respiração lenta": "img/ex/respiracao-lenta.jpg", "Postura na parede": "img/ex/postura-na-parede.jpg", "Andar para trás com apoio": "img/ex/andar-para-tras-com-apoio.jpg", "Alongamento cobra": "img/ex/alongamento-cobra.jpg", "Alongamento da parte de trás das pernas": "img/ex/alongamento-da-parte-de-tras-das-pernas.jpg", "Prancha com progressão": "img/ex/prancha-com-progressao.jpg", "Caminhada leve": "img/ex/caminhada-leve.jpg", "Agachamento na parede": "img/ex/agachamento-na-parede.jpg", "Elevação de perna deitado de lado": "img/ex/elevacao-de-perna-deitado-de-lado.jpg", "Polichinelo adaptado": "img/ex/polichinelo-adaptado.jpg", "Corrida estacionária leve": "img/ex/corrida-estacionaria-leve.jpg", "Subir e descer escada": "img/ex/subir-e-descer-escada.jpg", "Rotação de tronco": "img/ex/rotacao-de-tronco.jpg", "Círculos de quadril": "img/ex/circulos-de-quadril.jpg", "Mobilidade de ombros na parede": "img/ex/mobilidade-de-ombros-na-parede.jpg", "Caminhada no lugar com joelho alto": "img/ex/caminhada-no-lugar-com-joelho-alto.jpg", "Passo lateral com braços (dança leve)": "img/ex/passo-lateral-com-bracos-danca-leve.jpg", "Passo para frente e para trás (dança leve)": "img/ex/passo-para-frente-e-para-tras-danca-leve.jpg", "Elevação de joelho sentado": "img/ex/elevacao-de-joelho-sentado.jpg", "Extensão de joelho sentado": "img/ex/extensao-de-joelho-sentado.jpg", "Braços para cima sentado": "img/ex/bracos-para-cima-sentado.jpg", "Remada sentado com elástico": "img/ex/remada-sentado-com-elastico.jpg", "Socos no ar sentado": "img/ex/socos-no-ar-sentado.jpg", "Respiração com braços sentado": "img/ex/respiracao-com-bracos-sentado.jpg", "Rosca de bíceps com halteres": "img/ex/rosca-de-biceps-com-halteres.jpg", "Desenvolvimento com halteres": "img/ex/desenvolvimento-com-halteres.jpg", "Remada curvada com halteres": "img/ex/remada-curvada-com-halteres.jpg", "Agachamento com halteres": "img/ex/agachamento-com-halteres.jpg", "Levantamento terra romeno com halteres": "img/ex/levantamento-terra-romeno-com-halteres.jpg", "Abdução com elástico": "img/ex/abducao-com-elastico.jpg", "Puxada com elástico": "img/ex/puxada-com-elastico.jpg", "Caminhada rápida ao ar livre": "img/ex/caminhada-rapida-ao-ar-livre.jpg", "Ponte com elevação de calcanhar": "img/ex/ponte-com-elevacao-de-calcanhar.jpg", "Prancha lateral apoiada no joelho": "img/ex/prancha-lateral-apoiada-no-joelho.jpg", "Afundo para trás alternado": "img/ex/afundo-para-tras-alternado.jpg", "Subida de rampa ou ladeira": "img/ex/subida-de-rampa-ou-ladeira.jpg", "Flexão no banco da praça": "img/ex/flexao-no-banco-da-praca.jpg"};
const exNomeBase = (n) => (n || '').replace(/ \((fácil|médio|difícil)\)$/, '').trim();
const exImg = (nome) => EX_IMG[exNomeBase(nome)];
const _animSVGv5 = animSVG;
animSVG = function (nome, tam = 84) {
  const f = exImg(nome);
  if (f) return `<img class="ex-img" src="${f}?v=2.8" alt="${esc(exNomeBase(nome))}" width="${tam}" height="${tam}" loading="lazy">`;
  return _animSVGv5(nome, tam);
};
// ilustração também nos exercícios que não tinham boneco
const _renderTreinoV8 = renderTreino;
renderTreino = async function (...a) {
  const r = await _renderTreinoV8.apply(this, a);
  document.querySelectorAll('#app .it').forEach((it) => {
    if (it.querySelector('.ex-img, svg')) return;
    const nome = exNomeBase(it.querySelector('b')?.textContent);
    if (!exImg(nome)) return;
    it.insertAdjacentHTML('afterbegin', `<div style="flex:none">${animSVG(nome, 76)}</div>`);
    it.style.gridTemplateColumns = '80px 1fr auto';
  });
  const box = document.getElementById('cronAnim');
  if (box && !box.dataset.v8) {
    box.dataset.v8 = '1';
    new MutationObserver(() => {
      const nome = exNomeBase((document.getElementById('cronTxt')?.textContent || '').split(' · ')[0]);
      if (exImg(nome) && box.dataset.ex !== nome) { box.dataset.ex = nome; box.innerHTML = animSVG(nome, 190); }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  return r;
};

// 2.10: cada registro na sua própria tela
const SECOES = [
  ['refeicoes', '🍽️', 'Refeições', 'o que comeu hoje'],
  ['liquidos', '💧', 'Líquidos', 'água, sucos e outros'],
  ['sono', '😴', 'Sono', 'como foi a noite'],
  ['treino', '🏃', 'Treino', 'exercícios do dia'],
  ['medidas', '⚖️', 'Medidas do corpo', 'peso, pressão, glicemia'],
  ['voz', '🎤', 'Registro por voz', 'fale como foi o dia'],
  ['rotina', '📖', 'Rotina e bem-estar', 'leitura, lazer, humor, hábitos'],
];
function abrirSecao(sec) { if (sec === 'treino') return go('treino'); S.secao = sec; go('reg'); }
function renderRegistrar() {
  S.secao = null;
  $('#app').innerHTML = `<div class="card"><h2>Registrar</h2><p class="mut">Escolha o que quer registrar.</p></div><div class="grade-reg">${SECOES.map(([k, ic, t, d]) => `<button class="card reg-t" data-sec="${k}"><span class="reg-ic">${ic}</span><b>${t}</b><span class="mut">${d}</span></button>`).join('')}</div>`;
  document.querySelectorAll('.reg-t').forEach((b) => (b.onclick = () => abrirSecao(b.dataset.sec)));
}
function secaoDoCard(c, k) {
  if (k === 0) return 'todas';
  if (c.classList.contains('voz')) return 'voz';
  if (c.id === 'liqCard' || c.querySelector('#liqCard')) return 'liquidos';
  const t = (c.querySelector('h2')?.textContent || '').trim();
  if (t.startsWith('Como foi o sono')) return 'sono';
  if (t.startsWith('Medidas')) return 'medidas';
  if (t.startsWith('Treino')) return 'nenhuma';
  if (c.classList.contains('alert') || c.querySelector('#ml_save') || t.startsWith('Fora de qualquer') || D.REFEICOES.some((r) => t.startsWith(r.nome))) return 'refeicoes';
  return 'rotina';
}
function filtrarSecao() {
  const sec = S.secao || 'refeicoes';
  [...document.querySelectorAll('#app > .card, #app > .alert, #app > details')].forEach((c, k) => {
    const s = secaoDoCard(c, k);
    if (s !== 'todas' && s !== sec) c.style.display = 'none';
  });
  const nome = (SECOES.find((x) => x[0] === sec) || [])[2] || 'Registrar';
  $('#app').insertAdjacentHTML('afterbegin', `<div class="row" style="margin-bottom:8px"><button class="s" id="voltarReg">◀ Registrar</button><b style="align-self:center">${nome}</b></div>`);
  $('#voltarReg').onclick = () => go('hoje');
  window.scrollTo(0, 0);
}

// 2.11: troca rápida de parte da refeição no cartão Agora
const TROCAS_SUG = {
  prot: [['Ovo', 'ovo'], ['Carne moída', ''], ['Frango', 'peito'], ['Peixe', 'tilapia'], ['Atum', 'atum'], ['Sardinha', 'sardinha'], ['Queijo', 'minas'], ['Lombo', 'lombo']],
  fruta: [['Banana', ''], ['Maçã', ''], ['Mamão', ''], ['Laranja', ''], ['Melão', ''], ['Morango', ''], ['Abacate', '']],
  verdura: [['Alface', ''], ['Couve', ''], ['Brócolis', ''], ['Abobrinha', ''], ['Tomate', ''], ['Pepino', ''], ['Repolho', '']],
  raiz: [['Mandioca', ''], ['Batata-doce', ''], ['Batata', ''], ['Inhame', ''], ['Abóbora', ''], ['Arroz', 'arroz']],
  outro: [['Iogurte', 'iogurte'], ['Castanhas', 'castanha'], ['Chá', ''], ['Sopa', ''], ['Salada', ''], ['Fruta', '']],
};
function tipoTroca(i) {
  const g = (i.receita || '') + ' ' + (i.alimento || '').toLowerCase();
  if (/ovo|prote|carne|figado|frango|bacon|peixe|lata/.test(g)) return 'prot';
  if (/fruta|mam/.test(g)) return 'fruta';
  if (/salada|verdura/.test(g)) return 'verdura';
  if (/raiz/.test(g)) return 'raiz';
  return 'outro';
}
function sugTroca(tipo) {
  let R = null; try { R = restricoes(); } catch (e) {}
  return TROCAS_SUG[tipo].filter(([n, k]) => !R || ((!k || !R.bloq.has(k)) && !R.palavras.some((p) => R.semAc(n).includes(p)))).map((x) => x[0]);
}
const _renderInicioV8 = renderInicioV4;
renderInicioV4 = async function (...a) {
  const r = await _renderInicioV8.apply(this, a);
  const comi = $('#agComi');
  if (!comi || $('#agTroquei')) return r;
  const txt = comi.textContent.toLowerCase();
  const ref = D.REFEICOES.find((x) => txt.includes(x.nome.toLowerCase()));
  if (!ref) return r;
  comi.closest('.row').insertAdjacentHTML('afterend', `<button class="s agora-s" id="agTroquei" style="margin-top:8px;width:100%;border:1.5px solid var(--co);font-weight:700">⇄ Troquei alguma coisa</button><div id="agTrocaBox"></div>`);
  $('#agTroquei').onclick = () => abrirTrocaRapida(hojeISO(), ref);
  return r;
};
async function abrirTrocaRapida(dia, ref) {
  const box = $('#agTrocaBox'); if (!box) return;
  if (box.innerHTML) { box.innerHTML = ''; return; }
  const { data: its } = await sb.from('plan_items').select('*').eq('weekday', weekday(dia)).eq('meal', ref.key).eq('ativo', true).order('ordem');
  const alvo = (its || []).filter((i) => planejado(i, dia));
  if (!alvo.length) return toast('Nada planejado nesta refeição');
  const nomeDe = (i) => { const rk = i.receita ? receitaDoDia(i.receita, dia) : null; return rk ? RECEITAS[rk].nome : i.alimento; };
  const trocas = {};
  const desenhar = (aberto) => {
    box.innerHTML = `<div style="margin-top:10px;background:#fff;color:#1b1b1b;border-radius:12px;padding:10px">
      ${alvo.map((i) => `<div class="it" style="grid-template-columns:1fr auto"><div>${esc(nomeDe(i))}${trocas[i.id] ? `<div class="plan" style="color:var(--co)">trocado por <b>${esc(trocas[i.id])}</b></div>` : '<div class="plan">✔ comi</div>'}</div><button class="s trc" data-id="${i.id}">${trocas[i.id] ? 'Desfazer' : 'Trocar'}</button></div>
      ${aberto === i.id ? `<div style="padding:6px 0 10px"><div class="mut">Trocou por:</div><div class="opts">${sugTroca(tipoTroca(i)).map((n) => `<button class="s sugt" data-id="${i.id}" data-n="${esc(n)}" style="border-radius:16px">${esc(n)}</button>`).join('')}</div>
      <div class="row" style="margin-top:6px"><input id="trcOutro" placeholder="Outra coisa…" style="flex:1"><button class="s" id="trcOk" data-id="${i.id}">OK</button></div></div>` : ''}`).join('')}
      <button class="b" id="trcSalvar" style="width:100%;margin-top:8px">Salvar ${ref.nome.toLowerCase()}${Object.keys(trocas).length ? ` (${Object.keys(trocas).length} troca${Object.keys(trocas).length > 1 ? 's' : ''})` : ''}</button></div>`;
    box.querySelectorAll('.trc').forEach((b) => (b.onclick = () => { const id = b.dataset.id; if (trocas[id]) { delete trocas[id]; desenhar(); } else desenhar(id); }));
    box.querySelectorAll('.sugt').forEach((b) => (b.onclick = () => { trocas[b.dataset.id] = b.dataset.n; desenhar(); }));
    const ok = $('#trcOk'); if (ok) ok.onclick = () => { const v = $('#trcOutro').value.trim(); if (!v) return toast('Escreva o que comeu'); trocas[ok.dataset.id] = v; desenhar(); };
    $('#trcSalvar').onclick = async () => {
      try {
        const ids = alvo.map((i) => i.id);
        const { error: e1 } = await sb.from('meal_logs').delete().eq('dia', dia).in('plan_item_id', ids); if (e1) throw e1;
        const rows = [];
        alvo.forEach((i) => {
          const rk = i.receita ? receitaDoDia(i.receita, dia) : null, un = rk ? 'g' : i.unidade;
          if (trocas[i.id]) {
            rows.push({ user_id: S.user.id, dia, meal: ref.key, plan_item_id: i.id, alimento: `${trocas[i.id]} (no lugar de ${nomeDe(i)})`, qtd: planejado(i, dia), unidade: un, tipo: 'troca' });
          } else rows.push({ user_id: S.user.id, dia, meal: ref.key, plan_item_id: i.id, alimento: nomeDe(i), qtd: planejado(i, dia), unidade: un, tipo: 'plano' });
        });
        const { error: e2 } = await sb.from('meal_logs').insert(rows); if (e2) throw e2;
        const n = Object.keys(trocas).length;
        toast(`✔ ${ref.nome} registrado${n ? ` (${n} troca${n > 1 ? 's' : ''})` : ''}`);
        renderInicioV4();
      } catch (e) { err(e); }
    };
  };
  desenhar();
}
