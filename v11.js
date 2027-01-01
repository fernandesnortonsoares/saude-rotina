// v11.js — Fase 2: menos esforço e menos abandono
// avaliação curta, perguntas aos poucos, ações pelo aviso, fechar o dia, primeira semana guiada, dia puxado, volta de quem sumiu.

// ---------- 1. AVALIAÇÃO CURTA (8 passos) ----------
const AV_CURTA = [
  ['Como você quer ser chamado e quando nasceu?', [['nome', 'Nome', 't'], ['nascimento', 'Data de nascimento', 'd']]],
  ['Sexo biológico', [['sexo', '', 'u', ['Masculino', 'Feminino']]]],
  ['Peso e altura', [['peso', 'Peso (kg)', 'n'], ['altura', 'Altura (cm)', 'n']]],
  ['O que você quer alcançar?', [['objetivos', '', 'm', null]]],
  ['O que você não come ou não pode comer?', [['nao_come', 'Não come', 'm', null], ['alergias', 'Alergias ou intolerâncias', 'm', null]]],
  ['Tem alguma dessas condições?', [['cond_metab', 'Metabólicas', 'm', null], ['cond_coracao', 'Coração e circulação', 'm', null]]],
  ['Que horas você costuma acordar?', [['acorda', '', 'h']]],
  ['Como está sua atividade física hoje?', [['nivel', '', 'u', ['Parado há tempo', 'Iniciante', 'Intermediário', 'Avançado']]]],
];
const qDef = (id) => { for (const s of D.QUESTIONARIO) for (const q of s.q) if (q[0] === id) return q; return null; };
function campoQ(id, rot, tp, opts, v) {
  const o = opts || qDef(id)?.[3] || [];
  if (tp === 'u') return `<div class="opts">${o.map((x) => `<label><input type="radio" name="avc_${id}" data-avc="${id}" value="${esc(x)}" ${v === x ? 'checked' : ''}>${esc(x)}</label>`).join('')}</div>`;
  if (tp === 'm') return `<div class="opts">${o.map((x) => `<label><input type="checkbox" data-avcm="${id}" value="${esc(x)}" ${(v || []).includes(x) ? 'checked' : ''}>${esc(x)}</label>`).join('')}</div>`;
  const t = { n: 'number', d: 'date', h: 'time', t: 'text' }[tp] || 'text';
  return `<input type="${t}" data-avc="${id}" value="${esc(v ?? '')}" ${tp === 'n' ? 'step="any"' : ''}>`;
}
function lerCampos(box, ans) {
  box.querySelectorAll('[data-avc]').forEach((el) => { if (el.type === 'radio') { if (el.checked) ans[el.dataset.avc] = el.value; } else if (el.value !== '') ans[el.dataset.avc] = el.type === 'number' ? Number(el.value) : el.value; });
  const ms = {}; box.querySelectorAll('[data-avcm]').forEach((el) => { ms[el.dataset.avcm] = ms[el.dataset.avcm] || []; if (el.checked) ms[el.dataset.avcm].push(el.value); });
  Object.assign(ans, ms); return ans;
}
function renderAvaliacaoCurta(passo = 0, ans = {}) {
  $('#nav').style.display = 'none';
  const [tit, qs] = AV_CURTA[passo];
  $('#app').innerHTML = `<div class="card"><div class="mut">Passo ${passo + 1} de ${AV_CURTA.length} · leva 1 minuto</div>
    <div style="height:6px;background:#eef2f1;border-radius:4px;margin:6px 0 12px"><div style="height:6px;width:${((passo + 1) / AV_CURTA.length) * 100}%;background:var(--co);border-radius:4px"></div></div>
    <h2>${tit}</h2><div id="avcBox">${qs.map(([id, rot, tp, op]) => `<div class="q">${rot ? `<div>${esc(rot)}</div>` : ''}${campoQ(id, rot, tp, op, ans[id])}</div>`).join('')}</div>
    <div class="row" style="margin-top:10px">${passo ? '<button class="s" id="avcV">◀ Voltar</button>' : ''}<button class="b" id="avcP" style="flex:1">${passo === AV_CURTA.length - 1 ? 'Montar meu plano' : 'Próximo ▶'}</button></div>
    <p class="mut">As outras perguntas aparecem aos poucos, 2 por dia, na tela inicial.</p></div>`;
  const v = $('#avcV'); if (v) v.onclick = () => renderAvaliacaoCurta(passo - 1, lerCampos($('#avcBox'), ans));
  $('#avcP').onclick = async () => {
    lerCampos($('#avcBox'), ans);
    if (passo < AV_CURTA.length - 1) return renderAvaliacaoCurta(passo + 1, ans);
    try {
      const { data, error } = await sb.from('assessments').insert({ user_id: S.user.id, answers: ans }).select().single(); if (error) throw error;
      S.assess = data;
      await sb.from('profiles').update({ nome: ans.nome || S.profile.nome, nascimento: ans.nascimento || null, sexo: ans.sexo || null }).eq('id', S.user.id);
      const { count } = await sb.from('plan_items').select('id', { count: 'exact', head: true }).eq('user_id', S.user.id);
      if (!count) await carregarModelo();
      await saveConfig({ inicio_em: hojeISO() });
      $('#nav').style.display = 'flex'; toast('Pronto! Seu plano está montado.'); go('inicio');
    } catch (e) { err(e); }
  };
}

// perguntas restantes, 2 por dia, na tela inicial
function perguntasDoDia() {
  const a = S.assess?.answers || {}, sx = a.sexo || S.profile.sexo || '', lista = [];
  D.QUESTIONARIO.forEach((s) => s.q.forEach((q) => { const [id, , tp, , only] = q; if (a[id] !== undefined || ['d'].includes(tp) && id !== 'nascimento') return; if (only && sx && !sx.startsWith(only)) return; lista.push(q); }));
  const pul = (S.profile.config || {}).perg_puladas || [];
  return lista.filter((q) => !pul.includes(q[0])).slice(0, 2);
}
function perguntasHTML() {
  const ps = perguntasDoDia(); if (!ps.length) return '';
  return `<div class="card" id="pergDia"><h2>🙋 2 perguntas rápidas</h2><p class="mut">Elas deixam o seu plano mais certo para você.</p>${ps.map(([id, t, tp, op]) => `<div class="q"><div>${esc(t)}</div>${campoQ(id, t, tp === 'e' ? 'n' : tp === 's' ? 'u' : tp, tp === 's' ? ['Sim', 'Não'] : op, undefined)}</div>`).join('')}
    <div class="row"><button class="b" id="pergOk" style="flex:1">Responder</button><button class="s" id="pergPula">Agora não</button></div></div>`;
}
function ligarPerguntas() {
  const ok = $('#pergOk'); if (!ok) return;
  ok.onclick = async () => {
    const novo = lerCampos($('#pergDia'), { ...(S.assess?.answers || {}) });
    const { data, error } = await sb.from('assessments').insert({ user_id: S.user.id, answers: novo }).select().single(); if (error) return err(error);
    S.assess = data; toast('Obrigado!'); $('#pergDia').remove();
  };
  $('#pergPula').onclick = async () => { await saveConfig({ perg_puladas: [...((S.profile.config || {}).perg_puladas || []), ...perguntasDoDia().map((q) => q[0])] }); $('#pergDia').remove(); };
}

// ---------- 3. FECHAR O DIA EM 30 SEGUNDOS ----------
async function renderFecharDia(dia = hojeISO()) {
  const H = await carregarHistorico(2), x = H.porDia[dia] || { dl: {}, ml: [] }, liq = resumoLiquidos(x.dl.liquidos, x.dl.agua, false);
  const refs = D.REFEICOES.map((r) => [r, statusRef(H, dia, r.key)]).filter((y) => y[1]);
  const sono = x.dl.sono || {}, tr = x.dl.treino || {};
  const btn = (cls, txt, on, data) => `<button class="${on ? 'b' : 's'} ${cls}" ${data}>${txt}</button>`;
  $('#app').innerHTML = `<div class="card"><h2>✅ Fechar o dia</h2><p class="mut">Um toque em cada linha. Pronto em 30 segundos.</p></div>
    <div class="card"><h2>🍽️ Refeições</h2>${refs.map(([r, st]) => `<div class="it" style="grid-template-columns:1fr auto"><div><b>${esc(r.nome)}</b><div class="plan">${NOME_ST[st]}</div></div><div class="row" style="gap:4px">${btn('fdComi', '✔ Comi', st === 'feita' || st === 'trocada', `data-m="${r.key}"`)}${btn('fdPulei', 'Pulei', st === 'pulada', `data-m="${r.key}"`)}</div></div>`).join('')}</div>
    <div class="card"><h2>😴 Como dormiu esta noite?</h2><div class="row" style="gap:6px">${[['Bem', 8], ['Mais ou menos', 5], ['Mal', 3]].map(([t, q]) => btn('fdSono', t, sono.qualidade === q, `data-q="${q}"`)).join('')}</div></div>
    <div class="card"><h2>🏃 Treino de hoje</h2><div class="row" style="gap:6px">${btn('fdTr', '✔ Fiz', (tr.voltas || 0) > 0, 'data-v="1"')}${btn('fdTr', 'Não fiz', tr.voltas === 0, 'data-v="0"')}</div></div>
    <div class="card"><h2>💧 Água: ${(liq.total / 1000).toFixed(1).replace('.', ',')} de ${(META_ML / 1000).toFixed(1).replace('.', ',')} L</h2><div class="row" style="gap:6px">${[250, 500].map((ml) => `<button class="s fdAg" data-ml="${ml}">+ ${ml} ml</button>`).join('')}</div></div>
    <button class="b" id="fdOk" style="width:100%">Dia fechado 👏</button>`;
  const re = () => renderFecharDia(dia);
  document.querySelectorAll('.fdComi').forEach((b) => (b.onclick = async () => { await sb.from('meal_logs').delete().eq('dia', dia).eq('meal', b.dataset.m).eq('tipo', 'pulou'); await comerComoPlanejado(dia, b.dataset.m); re(); }));
  document.querySelectorAll('.fdPulei').forEach((b) => (b.onclick = async () => { await sb.from('meal_logs').delete().eq('dia', dia).eq('meal', b.dataset.m); await sb.from('meal_logs').insert({ user_id: S.user.id, dia, meal: b.dataset.m, tipo: 'pulou', alimento: 'Pulei esta refeição', qtd: 0 }); re(); }));
  document.querySelectorAll('.fdSono').forEach((b) => (b.onclick = async () => { await setDaily(dia, 'sono', { ...sono, qualidade: Number(b.dataset.q) }); re(); }));
  document.querySelectorAll('.fdTr').forEach((b) => (b.onclick = async () => { await setDaily(dia, 'treino', { ...tr, voltas: Number(b.dataset.v) }); re(); }));
  document.querySelectorAll('.fdAg').forEach((b) => (b.onclick = async () => { await adicionarLiquido(dia, 'agua', Number(b.dataset.ml)); re(); }));
  $('#fdOk').onclick = () => { if (typeof comemorar === 'function') try { comemorar(); } catch (e) {} toast('Dia fechado. Até amanhã!'); go('inicio'); };
}

// ---------- 4. PRIMEIRA SEMANA GUIADA ----------
const SEMANA1 = [['Anote as refeições e a água de hoje.', 'Use "Comi como planejado" e os atalhos "Bebi agora".'], ['Registre como dormiu.', 'Um toque em "Fechar o dia" resolve.'], ['Faça o treino do dia.', 'Abra Treino e escolha quanto tempo você tem.'], ['Cozinhe uma receita no Modo cozinhar.', 'Em Receitas, abra um prato e toque em ▶ Modo cozinhar.'], ['Veja a lista de compras da semana.', 'Em Mais › Lista de compras, marque o que já tem em casa.'], ['Responda as 2 perguntas do dia.', 'Elas deixam o plano mais certo para você.'], ['Veja o balanço da sua primeira semana.', 'Abra Relatório e comemore o que conquistou!']];
function semana1HTML() {
  const ini = (S.profile.config || {}).inicio_em; if (!ini) return '';
  const d = Math.floor((new Date(hojeISO()) - new Date(ini)) / 86400000); if (d < 0 || d > 6) return '';
  const [t, s] = SEMANA1[d];
  return `<div class="card" style="border:2px solid var(--co)"><div class="mut">Sua primeira semana · dia ${d + 1} de 7</div>
    <div style="display:flex;gap:4px;margin:6px 0">${SEMANA1.map((_, i) => `<span style="flex:1;height:6px;border-radius:3px;background:${i <= d ? 'var(--co)' : '#e5e7eb'}"></span>`).join('')}</div>
    <h2 style="margin:6px 0">${d === 6 ? '🎉 ' : ''}${t}</h2><p class="mut">${s}</p></div>`;
}

// ---------- 5. DIA PUXADO ----------
const diaPuxado = (dia) => !!((S.profile?.config || {}).puxado || {})[dia];
const _avaliarDiaV11 = avaliarDia;
avaliarDia = function (H, dia) { const r = _avaliarDiaV11(H, dia); if (diaPuxado(dia) && r.pontos < MIN_SEQ && (r.refFeitas >= 2 || r.liq.total >= 1000)) { r.pontos = MIN_SEQ; r.puxado = true; } return r; };
function puxadoHTML() {
  const d = hojeISO(); if (diaPuxado(d)) return `<div class="alert">😮‍💨 <b>Dia puxado ativado.</b> Hoje basta anotar 2 refeições ou beber 1 litro de água para manter a sequência.</div>`;
  return `<button class="s" id="btPuxado" style="width:100%;margin-bottom:10px">😮‍💨 Hoje está puxado (meta mínima)</button>`;
}

// ---------- 6. VOLTA DE QUEM SUMIU ----------
const MOTIVOS = [['tempo', '⏱ Falta de tempo'], ['enjoou', '🍽️ A comida enjoou'], ['esqueci', '🔔 Esqueci de usar'], ['resultado', '📉 Não vi resultado'], ['outro', '💬 Outro motivo']];
function renderMotivo() {
  $('#app').innerHTML = `<div class="card"><h2>Sentimos sua falta 💚</h2><p>O que atrapalhou nos últimos dias? Vamos ajustar o app para você.</p>${MOTIVOS.map(([k, t]) => `<button class="s mot" data-k="${k}" style="width:100%;margin:4px 0;text-align:left">${t}</button>`).join('')}</div>`;
  document.querySelectorAll('.mot').forEach((b) => (b.onclick = async () => {
    const k = b.dataset.k, patch = { motivo: { k, em: hojeISO() } };
    let msg = 'Obrigado por contar. Seguimos juntos!';
    if (k === 'tempo') { patch.variedade = 'pouco'; patch.puxado = { ...((S.profile.config || {}).puxado || {}), [hojeISO()]: true }; msg = 'Ajustado: cardápio mais prático (repete mais) e hoje é dia de meta mínima.'; }
    if (k === 'enjoou') { patch.variedade = 'max'; msg = 'Ajustado: variedade máxima, nada se repete por 6 meses. Use "Não gostei" no que não quiser.'; }
    if (k === 'esqueci') { msg = 'Confira se os avisos estão ligados: eles lembram a água, as refeições e o que faltou anotar.'; }
    if (k === 'resultado') { msg = 'Resultado vem da constância. Veja no Relatório o que já melhorou: água, sono e refeições no horário.'; }
    await saveConfig(patch); toast(msg);
    if (k === 'esqueci') go('lembretes'); else if (k === 'resultado') go('relatorio'); else go('inicio');
  }));
}

// ---------- AÇÕES VINDAS DOS AVISOS (?acao=comi|pulei&meal=..&dia=..  e  ?ir=fechar|motivo) ----------
const _tratarAtalhoV11 = tratarAtalhoBeber;
tratarAtalhoBeber = async function (...a) {
  const q = new URLSearchParams(location.search), acao = q.get('acao'), meal = q.get('meal'), dia = q.get('dia') || hojeISO(), ir = q.get('ir');
  if (acao && meal) {
    history.replaceState(null, '', location.pathname);
    try {
      if (acao === 'comi') { await comerComoPlanejado(dia, meal); toast('✔ Anotado: comeu como planejado'); }
      if (acao === 'pulei') { await sb.from('meal_logs').insert({ user_id: S.user.id, dia, meal, tipo: 'pulou', alimento: 'Pulei esta refeição', qtd: 0 }); toast('Anotado como pulada'); }
    } catch (e) { err(e); }
  }
  if (ir === 'fechar' || ir === 'motivo') { history.replaceState(null, '', location.pathname); setTimeout(() => (ir === 'fechar' ? renderFecharDia() : renderMotivo()), 900); return; }
  return _tratarAtalhoV11.apply(this, a);
};

// ---------- NA TELA INICIAL ----------
const _renderInicioV11 = renderInicioV4;
renderInicioV4 = async function (...a) {
  const r = await _renderInicioV11.apply(this, a);
  if ($('#v11Topo')) return r;
  const cfg = S.profile.config || {};
  if (!cfg.inicio_em) saveConfig({ inicio_em: hojeISO() });
  const topo = `<div id="v11Topo"></div>${semana1HTML()}<button class="b" id="btFechar" style="width:100%;margin-bottom:8px">✅ Fechar o dia em 30 segundos</button>${puxadoHTML()}${perguntasHTML()}`;
  const alvo = $('#v9Topo'); if (alvo) alvo.insertAdjacentHTML('afterend', topo); else $('#app').insertAdjacentHTML('afterbegin', topo);
  $('#btFechar').onclick = () => renderFecharDia();
  const bp = $('#btPuxado'); if (bp) bp.onclick = async () => { await saveConfig({ puxado: { ...(cfg.puxado || {}), [hojeISO()]: true } }); toast('Dia puxado ativado'); renderInicioV4(); };
  ligarPerguntas();
  return r;
};
