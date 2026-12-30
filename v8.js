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
        await renderInicioV4();
        if (n) mostrarAvaliacaoTroca(ref.key, alvo.filter((i) => trocas[i.id]).map((i) => ({ item: i, dia, para: trocas[i.id], g: planejado(i, dia) })));
      } catch (e) { err(e); }
    };
  };
  desenhar();
}

// 2.12: cadastro com aprovação, bloqueio, liberação por prazo e senha do app (processo do Cupom, uai!)
function cpfValido(c) {
  if (!/^\d{11}$/.test(c) || /^(\d)\1{10}$/.test(c)) return false;
  const dv = (n) => { let s = 0; for (let i = 0; i < n; i++) s += +c[i] * (n + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
  return dv(9) === +c[9] && dv(10) === +c[10];
}
function telaEspera(tit, txt) {
  $('#app').innerHTML = (typeof loginBannerHTML === 'function' ? loginBannerHTML() : '') + `<div class="card"><h2>${tit}</h2><p>${txt}</p>
  <div class="row"><button class="b" id="esAtu">Atualizar</button><button class="s" id="esSair">Sair</button></div></div>`;
  $('#esAtu').onclick = () => location.reload();
  $('#esSair').onclick = () => sb.auth.signOut();
}
function renderAguardando() { telaEspera('Cadastro recebido ✔', `Olá, ${esc((S.profile.nome || '').split(' ')[0])}! Seu cadastro está esperando a aprovação do administrador do Saúde e Rotina. Assim que for aprovado, é só tocar em <b>Atualizar</b>.`); }
function renderBloqueado() { telaEspera('Acesso bloqueado', 'O seu acesso ao Saúde e Rotina está bloqueado. Para saber mais, fale com o administrador. Seus registros continuam guardados.'); }

const ST_ADM = { pendente: ['🟠', 'nova, esperando'], ativo: ['🟢', 'ativa'], bloqueado: ['🔴', 'bloqueada'], recusado: ['⚫', 'recusada'] };
const dBr = (d) => (d ? new Date(d).toLocaleDateString('pt-BR') : '—');
function adminUsuariosHTML(us) {
  const hoje = hojeISO(), n = (f) => us.filter(f).length;
  const vencido = (u) => u.status === 'ativo' && (!u.valid_until || new Date(u.valid_until) < new Date());
  const linha = (u) => {
    const [cor, nome] = ST_ADM[u.status] || ['⚪', u.status];
    const sem = u.ultimo_registro ? Math.floor((new Date(hoje) - new Date(u.ultimo_registro)) / 86400000) : null;
    const uso = sem === null ? 'ainda não usou' : sem === 0 ? 'usou hoje' : `sem usar há ${sem} dia${sem > 1 ? 's' : ''}`;
    const cpf = u.cpf ? u.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') : '';
    const bt = u.status === 'pendente' ? `<button class="b adm_apr" data-id="${u.id}">Aprovar (30 dias)</button><button class="s adm_st" data-id="${u.id}" data-st="recusado">Recusar</button>`
      : u.status === 'ativo' ? `<button class="s adm_lib" data-id="${u.id}">Liberar mais</button>${u.whatsapp ? `<button class="s adm_wa" data-id="${u.id}">WhatsApp</button>` : ''}<button class="s adm_st" data-id="${u.id}" data-st="bloqueado" style="color:var(--dtx);border-color:var(--dtx)">Bloquear</button>`
      : `<button class="s adm_st" data-id="${u.id}" data-st="ativo">${u.status === 'recusado' ? 'Aprovar' : 'Desbloquear'}</button>`;
    return `<div class="it" style="grid-template-columns:1fr;border-bottom:1px solid #eee;padding:8px 0"><div><b>${cor} ${esc(u.nome || u.email || 'Pessoa')}</b> <span class="mut">· ${nome}${vencido(u) ? ' · <b style="color:var(--dtx)">prazo vencido</b>' : ''}</span>
      <div class="mut">${esc(u.email || '')}${cpf ? ' · CPF ' + cpf : ''}${u.cidade ? ' · ' + esc(u.cidade) : ''}${u.whatsapp ? ' · ' + esc(u.whatsapp) : ''}</div>
      <div class="mut">Avisos: ${!u.aparelhos ? '🔕 desligados (nenhum aparelho)' : u.push_erro && (!u.push_ok_em || new Date(u.push_erro_em) > new Date(u.push_ok_em)) ? `⚠️ erro: ${esc(u.push_erro)}` : `🔔 ligados em ${u.aparelhos} aparelho${u.aparelhos > 1 ? 's' : ''}${u.push_ok_em ? ' · último enviado ' + dBr(u.push_ok_em) : ''}`}</div>
      <div class="mut">${u.status === 'ativo' ? `Liberado até ${dBr(u.valid_until)} · ${uso} · ${u.dias_7}/7 dias na semana` : u.status === 'pendente' ? `Cadastrou em ${dBr(u.criado)}` : `Desde ${dBr(u.status_em)}`}</div>
      <div class="row" style="margin-top:6px;flex-wrap:wrap;gap:6px">${bt}</div></div></div>`;
  };
  const pend = us.filter((u) => u.status === 'pendente');
  return `<div class="card"><h2>Resumo</h2><div class="metas" style="grid-template-columns:1fr 1fr">
    <div class="meta-t"><span class="mut">Cadastrados</span><b style="font-size:22px">${us.length}</b></div>
    <div class="meta-t"><span class="mut">Usaram hoje</span><b style="font-size:22px">${n((u) => u.ultimo_registro === hoje)}</b></div>
    <div class="meta-t" style="${pend.length ? 'background:#FDF0E6' : ''}"><span class="mut">Esperando aprovação</span><b style="font-size:22px">${pend.length}</b></div>
    <div class="meta-t"><span class="mut">Bloqueados</span><b style="font-size:22px">${n((u) => u.status === 'bloqueado')}</b></div></div></div>
    ${pend.length ? `<div class="card" style="border:2px solid var(--co)"><h2>🟠 Esperando aprovação (${pend.length})</h2>${pend.map(linha).join('')}</div>` : ''}
    <div class="card"><h2>Pessoas</h2>${us.filter((u) => u.status !== 'pendente').map(linha).join('') || '<p class="mut">Ninguém ainda.</p>'}</div>`;
}
function ligarAdminUsuarios(us) {
  const achar = (id) => us.find((u) => u.id === id);
  const st = async (id, status, dias = null) => { const { error } = await sb.rpc('admin_status', { p_user: id, p_status: status, p_dias: dias }); if (error) return err(error); toast('Atualizado'); renderAdmin(); };
  document.querySelectorAll('.adm_apr').forEach((b) => (b.onclick = () => st(b.dataset.id, 'ativo', 30)));
  document.querySelectorAll('.adm_st').forEach((b) => (b.onclick = () => {
    const u = achar(b.dataset.id), s2 = b.dataset.st;
    if (s2 === 'bloqueado' && !confirm(`Bloquear ${u.nome || u.email}? A pessoa não consegue mais entrar até você desbloquear.`)) return;
    if (s2 === 'recusado' && !confirm(`Recusar o cadastro de ${u.nome || u.email}?`)) return;
    st(u.id, s2, s2 === 'ativo' && (!u.valid_until || new Date(u.valid_until) < new Date()) ? 30 : null);
  }));
  document.querySelectorAll('.adm_wa').forEach((b) => (b.onclick = () => {
    const u = achar(b.dataset.id); let w = String(u.whatsapp).replace(/\D/g, ''); if (w.length <= 11) w = '55' + w;
    const msg = `Olá, ${(u.nome || '').split(' ')[0]}! Tudo bem? Passando para lembrar do Saúde e Rotina: registrar o dia leva 1 minuto. Conte comigo!`;
    window.open(`https://wa.me/${w}?text=${encodeURIComponent(msg)}`, '_blank');
  }));
  document.querySelectorAll('.adm_lib').forEach((b) => (b.onclick = () => {
    const u = achar(b.dataset.id), base = u.valid_until && new Date(u.valid_until) > new Date() ? hojeISO(new Date(u.valid_until)) : hojeISO();
    const it = b.closest('.it'); if (it.querySelector('.libBox')) return it.querySelector('.libBox').remove();
    it.insertAdjacentHTML('beforeend', `<div class="libBox" style="background:#f6f8f7;border-radius:10px;padding:8px;margin-top:6px"><div class="mut">Hoje liberado até ${dBr(u.valid_until)}</div>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0">${[15, 30, 60, 90].map((n) => `<button class="s libN" data-n="${n}">+${n} dias</button>`).join('')}</div>
      <div class="row"><input type="date" class="libD" value="${addDias(base, 30)}" style="flex:1"><button class="b libOk">Liberar</button></div></div>`);
    const lib = async (iso) => { const { error } = await sb.rpc('admin_definir_validade', { p_user: u.id, p_ate: iso }); if (error) return err(error); toast(`Liberado até ${new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR')}`); renderAdmin(); };
    it.querySelectorAll('.libN').forEach((x) => (x.onclick = () => lib(addDias(base, +x.dataset.n))));
    it.querySelector('.libOk').onclick = () => { const v = it.querySelector('.libD').value; if (!v) return toast('Escolha a data'); lib(v); };
  }));
}
// sinal de cadastros novos no Mais
const _renderMaisV8 = renderMais;
renderMais = async function (...a) {
  const r = await _renderMaisV8.apply(this, a);
  if (S.profile?.is_admin) {
    const { count } = await sb.from('profiles').select('id', { count: 'exact', head: true }).eq('status', 'pendente');
    if (count) {
      const alvo = [...document.querySelectorAll('#app [data-go], #app button, #app .it')].find((el) => /Administração/.test(el.textContent) && el.textContent.length < 80);
      const aviso = `<div class="alert" style="cursor:pointer" id="admAviso">🟠 ${count} cadastro${count > 1 ? 's' : ''} novo${count > 1 ? 's' : ''} esperando aprovação. Toque para ver.</div>`;
      $('#app').insertAdjacentHTML('afterbegin', aviso); $('#admAviso').onclick = () => go('admin');
      if (alvo) alvo.insertAdjacentHTML('beforeend', ` <span style="background:var(--co);color:#fff;border-radius:10px;padding:1px 7px;font-size:12px">${count}</span>`);
    }
  }
  return r;
};

// senha de 4 a 8 números para abrir o app neste aparelho
const resumoSenha = (v) => { let h = 5381; for (const c of 'sr:' + v) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return String(h); };
const senhaGuardada = (v) => { try { if (v === undefined) return localStorage.getItem('sr_senha'); if (v === null) localStorage.removeItem('sr_senha'); else localStorage.setItem('sr_senha', v); } catch (e) { return null; } };
function tecladoSenha(box, { titulo, aoOk, aoDigitar }) {
  let v = '';
  box.innerHTML = `<div style="font-weight:700;margin-bottom:8px">${titulo}</div><div class="pin-bolas" style="display:flex;gap:10px;justify-content:center;margin-bottom:10px"></div><div class="pin-msg"></div>
    <div style="display:grid;grid-template-columns:repeat(3,64px);gap:10px;justify-content:center">${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'apaga', '0', 'ok'].map((k) => `<button class="s" data-pin="${k}" style="height:56px;font-size:20px;border-radius:50%">${k === 'apaga' ? '⌫' : k === 'ok' ? '✓' : k}</button>`).join('')}</div>`;
  const bolas = box.querySelector('.pin-bolas'), msg = box.querySelector('.pin-msg');
  const pintar = () => { bolas.innerHTML = Array.from({ length: Math.max(4, v.length) }, (_, i) => `<span style="width:14px;height:14px;border-radius:50%;border:2px solid #0E4F4A;background:${i < v.length ? '#0E4F4A' : 'transparent'}"></span>`).join(''); };
  const api = { erro: (t) => { msg.innerHTML = `<div style="color:var(--dtx);margin-bottom:6px">${esc(t)}</div>`; v = ''; pintar(); } };
  box.querySelectorAll('[data-pin]').forEach((b) => (b.onclick = () => {
    const k = b.dataset.pin;
    if (k === 'apaga') v = v.slice(0, -1);
    else if (k === 'ok') { if (v.length < 4) return api.erro('A senha tem de 4 a 8 números.'); return aoOk(v, api); }
    else if (v.length < 8) { v += k; msg.innerHTML = ''; }
    pintar(); if (aoDigitar && v.length >= 4) aoDigitar(v, api);
  }));
  pintar(); return api;
}
function travarSeTiverSenha() {
  const salva = senhaGuardada(); if (!salva || $('#trava')) return;
  const t = document.createElement('div'); t.id = 'trava';
  t.style.cssText = 'position:fixed;inset:0;background:#0E4F4A;display:flex;align-items:center;justify-content:center;z-index:9999';
  t.innerHTML = `<div class="card" style="max-width:340px;width:90%;text-align:center"><img src="img/icon-192.png" style="width:64px;border-radius:14px;margin:0 auto 8px;display:block"><div id="travaPin"></div><div id="travaMsg"></div><button class="s" id="travaEsq" style="margin-top:10px">Esqueci a senha</button></div>`;
  document.body.appendChild(t);
  const abre = (v) => resumoSenha(v) === salva && t.remove();
  tecladoSenha($('#travaPin'), { titulo: 'Digite sua senha', aoDigitar: abre, aoOk: (v, api) => { if (!abre(v)) api.erro('Senha errada. Tente de novo.'); } });
  $('#travaEsq').onclick = () => {
    $('#travaMsg').innerHTML = `<div class="q" style="margin-top:8px"><div class="mut">Para tirar a senha, digite o seu CPF</div><input id="travaCpf" inputmode="numeric" maxlength="14"></div><button class="b" id="travaCpfOk">Tirar a senha</button>`;
    $('#travaCpfOk').onclick = () => {
      const c = $('#travaCpf').value.replace(/\D/g, ''), meu = String(S.profile?.cpf || '');
      if (meu && c === meu) { senhaGuardada(null); t.remove(); toast('Senha retirada. Crie outra em Privacidade.'); }
      else if (!meu) { sb.auth.signOut(); senhaGuardada(null); t.remove(); }
      else toast('CPF não confere');
    };
  };
}
const _renderPrivV8 = renderPrivacidade;
renderPrivacidade = async function (...a) {
  const r = await _renderPrivV8.apply(this, a);
  const tem = !!senhaGuardada();
  $('#app').insertAdjacentHTML('afterbegin', `<div class="card"><h2>🔒 Senha para abrir o app</h2><p class="mut">Senha de 4 a 8 números pedida sempre que o app abrir neste aparelho. Se esquecer, tira com o seu CPF.</p>
    <div class="row"><button class="b" id="pinCriar">${tem ? 'Trocar a senha' : 'Criar senha'}</button>${tem ? '<button class="s" id="pinTirar">Tirar a senha</button>' : ''}</div><div id="pinBox" style="margin-top:10px"></div></div>`);
  $('#pinCriar').onclick = () => {
    let primeira = null;
    const pedir = () => tecladoSenha($('#pinBox'), { titulo: primeira ? 'Digite de novo para confirmar' : 'Escolha a nova senha', aoOk: (v, api) => {
      if (!primeira) { primeira = v; return pedir(); }
      if (v !== primeira) { primeira = null; api.erro('As senhas não conferem.'); return setTimeout(pedir, 900); }
      senhaGuardada(resumoSenha(v)); toast('Senha criada'); renderPrivacidade();
    } });
    pedir();
  };
  const tt = $('#pinTirar'); if (tt) tt.onclick = () => { senhaGuardada(null); toast('Senha retirada'); renderPrivacidade(); };
  return r;
};

// 2.14: avaliação da troca (planejado x o que entrou no lugar)
const semAcN = (x) => (x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
// alimentos comuns em trocas que não estão na tabela principal (por 100 g, valores aproximados da TACO)
const ALIM_TROCA = [
  ['Mussarela', 330, 22.6, 25.2, 3.0, 581, ['mucarela', 'muzzarela', 'queijo mussarela']], ['Queijo prato', 360, 22.7, 29.1, 1.9, 580],
  ['Carne moída', 212, 26.7, 10.9, 0, 52, ['carne moida', 'carne']], ['Bife', 194, 35.9, 4.5, 0, 56, ['contrafile', 'alcatra', 'patinho']],
  ['Frango', 159, 32.0, 2.5, 0, 50, ['frango desfiado', 'peito de frango']], ['Peixe', 154, 26.0, 4.7, 0, 60, ['tilapia', 'file de peixe']],
  ['Pão francês', 300, 8.0, 3.1, 58.6, 648, ['pao']], ['Pão de forma integral', 253, 9.4, 3.7, 49.9, 506, ['pao integral', 'pao de forma']],
  ['Pão de queijo', 363, 5.1, 24.6, 34.2, 773], ['Arroz', 128, 2.5, 0.2, 28.1, 1, ['arroz branco']], ['Arroz integral', 124, 2.6, 1.0, 25.8, 1],
  ['Feijão', 76, 4.8, 0.5, 13.6, 2], ['Macarrão', 102, 3.4, 0.6, 19.9, 1, ['massa', 'espaguete']], ['Cuscuz de milho', 113, 2.2, 0.7, 25.3, 247, ['cuscuz']],
  ['Presunto', 94, 14.3, 2.7, 2.1, 1039], ['Peito de peru', 100, 17.0, 2.0, 3.0, 1100, ['peru']], ['Salsicha', 257, 12.0, 21.0, 3.0, 1200],
  ['Linguiça', 296, 20.5, 23.0, 0, 1200], ['Batata frita', 267, 5.0, 13.1, 35.6, 2], ['Mel', 309, 0, 0, 84, 6], ['Chá', 1, 0, 0, 0.2, 1],
  ['Sopa de legumes', 50, 2.0, 1.5, 7.0, 300, ['sopa']], ['Salada', 20, 1.2, 0.2, 3.5, 10], ['Castanhas', 643, 14.5, 63.5, 15.1, 1, ['castanha']], ['Fruta', 60, 0.8, 0.3, 15, 1],
].map(([nome, kcal, prot, gord, carb, na, al]) => ({ nome, n: { kcal, prot, gord, carb, na }, al: al || [] }));
function acharAlimento(nome) {
  const q = semAcN(nome).replace(/s$/, ''); if (!q) return null;
  const ex = ALIM_TROCA.find((a) => semAcN(a.nome) === q || a.al.includes(q)); if (ex) return ex;
  const L = [...Object.values(ALIMENTOS), ...ALIM_TROCA];
  return L.find((a) => semAcN(a.nome) === q) || L.find((a) => semAcN(a.nome).startsWith(q)) || L.find((a) => q.startsWith(semAcN(a.nome).split(' ')[0]) && semAcN(a.nome).split(' ')[0].length > 3) || L.find((a) => semAcN(a.nome).includes(q)) || null;
}
const N0 = () => ({ kcal: 0, prot: 0, gord: 0, carb: 0, na: 0 });
function nutrPlanejado(t) {
  if (!t.item) return null;
  const i = t.item, rk = i.receita ? receitaDoDia(i.receita, t.dia) : null, g = planejado(i, t.dia);
  if (rk && RECEITAS[rk].peso && g) return nutrReceita(rk, g / RECEITAS[rk].peso);
  const a = acharAlimento(i.alimento); if (!a || !g) return null;
  const gr = (i.unidade === 'un' || i.unidade === 'fatia') && a.gun ? g * a.gun : g;
  const n = N0(); Object.keys(n).forEach((k) => (n[k] = (a.n[k] || 0) * gr / 100)); return n;
}
function nutrNovo(t, gPadrao) {
  const a = acharAlimento(t.para); if (!a) return null;
  const g = t.g || gPadrao || 100;
  const n = N0(); Object.keys(n).forEach((k) => (n[k] = (a.n[k] || 0) * g / 100)); return { n, a, g };
}
function mostrarAvaliacaoTroca(meal, lista) {
  const ref = D.REFEICOES.find((r) => r.key === meal);
  const A = S.assess?.answers || {}, conds = Object.keys(A).filter((k) => k.startsWith('cond_')).flatMap((k) => (Array.isArray(A[k]) ? A[k] : [])).filter((x) => !/nenhum/i.test(x));
  const cond = conds.join(' '), diab = /Diabetes|Pré-diabetes/i.test(cond), temCond = conds.length > 0;
  let h = '', semAval = [], dKcal = 0, dGord = 0, dNa = 0;
  lista.forEach((t) => {
    const p = nutrPlanejado(t), nv = nutrNovo(t, t.item ? planejado(t.item, t.dia) : null);
    const nomeDe = t.item ? (t.item.receita ? RECEITAS[receitaDoDia(t.item.receita, t.dia)].nome : t.item.alimento) : 'item';
    if (!nv) { semAval.push(t.para); return; }
    const pl = p || N0(), n = nv.n, d = (k) => n[k] - pl[k];
    dKcal += d('kcal'); dGord += d('gord'); dNa += d('na');
    const linha = (cor, tit, txt) => `<div style="display:flex;justify-content:space-between;gap:8px;padding:3px 0"><span>${cor} ${tit}</span><span class="mut" style="text-align:right">${txt}</span></div>`;
    const sinal = (v, un) => (Math.abs(v) < (un === 'mg' ? 50 : 3) ? 'igual' : (v > 0 ? '+' : '−') + Math.round(Math.abs(v)) + ' ' + un);
    const cP = d('prot') <= -8 ? '🟡' : '🟢', cK = d('kcal') > 250 ? '🔴' : d('kcal') > 100 ? '🟡' : '🟢', cG = d('gord') > 12 ? '🔴' : d('gord') > 5 ? '🟡' : '🟢';
    const cN = d('na') > 500 ? '🔴' : d('na') > 200 ? '🟡' : '🟢', cC = d('carb') > (diab ? 15 : 30) ? (diab ? '🔴' : '🟡') : '🟢';
    h += `<div style="font-weight:700;margin:6px 0 4px">${esc(nomeDe)} → ${esc(nv.a.nome)} (${Math.round(nv.g)} g)</div>
      ${p ? '' : '<div class="mut">Não tenho os números do item planejado; comparei só o que entrou.</div>'}
      ${linha(cP, 'Proteína', sinal(d('prot'), 'g') + ` (${Math.round(n.prot)} g)`)}
      ${linha(cC, diab ? 'Açúcar no sangue (carboidrato)' : 'Carboidrato', d('carb') > 5 ? sinal(d('carb'), 'g') : 'quase não muda')}
      ${linha(cK, 'Calorias', sinal(d('kcal'), 'kcal'))}
      ${linha(cG, 'Gordura', sinal(d('gord'), 'g'))}
      ${linha(cN, 'Sal (sódio)', sinal(d('na'), 'mg') + (d('na') > 300 ? ` · ${Math.round((n.na / 2000) * 100)}% do dia` : ''))}`;
  });
  if (!h && !semAval.length) return;
  const dicas = [];
  if (dGord > 5) dicas.push('prefira carne magra ou frango, sem fritura e sem queijo');
  if (dNa > 200) dicas.push('use pouco sal e evite embutidos e enlatados');
  if (dKcal > 250) dicas.push('mantenha a porção do planejado, sem repetir');
  if (dKcal < -250) dicas.push('complete com uma fruta ou uma porção de proteína no lanche');
  const prox = D.REFEICOES.slice(D.REFEICOES.findIndex((r) => r.key === meal) + 1).map((r) => r.nome.toLowerCase());
  const card = document.createElement('div'); card.className = 'card'; card.id = 'avTroca'; card.style.border = '2px solid var(--co)';
  card.innerHTML = `<div class="mut">${esc(ref ? ref.nome : '')} · troca salva</div><h2 style="margin:2px 0 6px">Como a troca mexeu no seu dia</h2>${h}
    ${semAval.length ? `<div class="mut" style="margin-top:6px">Não consegui avaliar: ${semAval.map(esc).join(', ')} (não está na tabela de alimentos).</div>` : ''}
    <div style="background:#E1F5EE;color:#085041;border-radius:10px;padding:10px;margin-top:10px"><b>Para equilibrar o dia</b><br>${dicas.length && prox.length ? `No ${prox.slice(0, 2).join(' e no ')}: ${dicas.join('; ')}.` : dicas.length ? `Amanhã: ${dicas.join('; ')}.` : 'A troca ficou equilibrada. Siga o plano nas próximas refeições.'}</div>
    ${temCond ? `<div class="mut" style="margin-top:8px">Avaliação só sobre alimentação. Para ajustes por causa da sua condição de saúde, confirme com seu médico ou nutricionista.</div>` : ''}
    <div class="row" style="margin-top:10px"><button class="b" id="avOk" style="flex:1">Entendi</button></div>`;
  document.querySelector('#avTroca')?.remove();
  $('#app').prepend(card); window.scrollTo(0, 0);
  $('#avOk').onclick = () => card.remove();
}
