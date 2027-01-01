// Versão 2.0: receitas, rodízio, lista de compras, nutrientes, medidas, conquistas,
// relatório para o médico, lembretes no celular e privacidade (LGPD).
// Carregado antes do app.js; as funções usam sb, S, $, esc, toast, err, go e saveConfig do app.js.

const CONSENT_V = '1';
const VAPID_PUBLIC = 'BBb9k3-WhuR8R44S00Ofoy8r0s87F0f1RiXRn_-toP3uYpspu9HuQxFmpfkxS1bnMaFhCpAmX8apqiVaWFuxjzQ';

function planejado(i, dia) {
  if (i.receita) { const rk = receitaDoDia(i.receita, dia); return rk && RECEITAS[rk].peso ? RECEITAS[rk].peso : null; }
  return i.qtd;
}
function proximoDia(wd) { const hoje = hojeISO(); return addDias(hoje, (wd - weekday(hoje) + 7) % 7); }
const fmtN = (v) => (v >= 100 ? Math.round(v).toLocaleString('pt-BR') : (Math.round(v * 10) / 10).toLocaleString('pt-BR'));

// ---------- RECEITAS ----------
function receitaHTML(rk) {
  const r = RECEITAS[rk]; if (!r) return '';
  return `<h3 style="margin-top:0">${esc(r.nome)}</h3><p class="mut">${r.tempo ? '⏱ ' + r.tempo + ' min · ' : ''}${r.peso ? 'porção pronta ≈ ' + r.peso + ' g' : ''}${r.marmita ? ' · 🍱 boa para marmita' : ''}</p>
  ${r.ing.length ? `<b>Ingredientes (1 porção, crus)</b><ul>${r.ing.map(([a, g]) => `<li>${esc(ALIMENTOS[a].nome)} — ${g} g${ALIMENTOS[a].un === 'un' ? ` (${fmtN(g / ALIMENTOS[a].gun)} un)` : ''}</li>`).join('')}<li>Sal: só uma pitada; prefira alho, cebola e ervas.</li></ul>` : ''}
  <b>Modo de preparo</b><ol>${r.modo.map((m) => `<li>${esc(m)}</li>`).join('')}</ol>`;
}
function mostraReceita(rk) {
  const box = document.createElement('div');
  box.className = 'card'; box.style.border = '2px solid var(--ac)';
  box.innerHTML = receitaHTML(rk) + '<button class="s" id="rec_fecha">Fechar</button>';
  $('#app').prepend(box); window.scrollTo(0, 0);
  $('#rec_fecha').onclick = () => box.remove();
}
async function renderReceitas() {
  const dia = S.recDia || hojeISO(), wd = weekday(dia);
  const { data: itens } = await sb.from('plan_items').select('*').eq('weekday', wd).eq('ativo', true).order('ordem');
  let h = `<div class="card row" style="justify-content:space-between"><button class="s" id="rprev">◀</button><b>Receitas de ${fmtDia(dia)}</b><button class="s" id="rnext">▶</button></div>
  <div class="card"><p class="mut" style="margin:0">Rodízio de 6 meses: as receitas mudam sozinhas todo dia, sempre com as mesmas quantidades do plano. Escolha o quanto variar em Meu plano › Variedade do cardápio.</p></div>`;
  const com = (itens || []).filter((i) => i.receita);
  if (!com.length) h += `<div class="alert">Seu plano ainda não tem receitas. Em <b>Meu plano</b>, carregue o plano modelo com receitas.</div>`;
  for (const r of D.REFEICOES) {
    const its = com.filter((i) => i.meal === r.key);
    if (!its.length) continue;
    h += `<div class="card"><h2>${r.nome} <span class="mut">${r.hora}</span></h2>${its.map((i) => `<details style="margin:6px 0"><summary><b>${esc(RECEITAS[receitaDoDia(i.receita, dia)].nome)}</b></summary><div style="margin-top:6px">${receitaHTML(receitaDoDia(i.receita, dia))}</div></details>`).join('')}</div>`;
  }
  $('#app').innerHTML = h;
  $('#rprev').onclick = () => { S.recDia = addDias(dia, -1); renderReceitas(); };
  $('#rnext').onclick = () => { S.recDia = addDias(dia, 1); renderReceitas(); };
}

// ---------- LISTA DE COMPRAS ----------
async function renderCompras() {
  const cfg = S.profile.config || {};
  const modo = S.compraModo || 'semana';
  const ini = S.compraIni || inicioSemana(hojeISO());
  const pessoas = Number(cfg.pessoas) || 1;
  const nDias = modo === 'mes' ? 28 : 7;
  const { data: itens } = await sb.from('plan_items').select('*').eq('ativo', true);
  const tot = {}, sem = new Set();
  for (let k = 0; k < nDias; k++) {
    const dia = addDias(ini, k);
    (itens || []).filter((i) => i.weekday === weekday(dia)).forEach((i) => {
      if (!i.receita) { sem.add(i.alimento); return; }
      const rk = receitaDoDia(i.receita, dia);
      RECEITAS[rk].ing.forEach(([a, g]) => (tot[a] = (tot[a] || 0) + g * pessoas * (typeof fatorPorcao === 'function' ? fatorPorcao() : 1)));
    });
  }
  const tenho = cfg.compras_tenho || {}, precos = cfg.precos || {};
  const secs = {};
  Object.entries(tot).forEach(([a, g]) => (secs[ALIMENTOS[a].secao] = secs[ALIMENTOS[a].secao] || []).push([a, g]));
  const ordem = ['Ovos e carnes', 'Peixes', 'Latas', 'Laticínios', 'Frutas', 'Verduras e legumes', 'Raízes', 'Despensa'];
  let total = 0, texto = `Lista de compras (${modo === 'mes' ? '4 semanas' : '1 semana'} a partir de ${new Date(ini + 'T12:00:00').toLocaleDateString('pt-BR')}, ${pessoas} pessoa${pessoas > 1 ? 's' : ''})\n`;
  const qtdCompra = (a, g) => { const al = ALIMENTOS[a]; if (al.un === 'kg') return [g >= 1000 ? fmtN(g / 1000) + ' kg' : Math.ceil(g / 50) * 50 + ' g', g / 1000]; const n = Math.ceil(g / al.gun - 0.15) || 1; return [`${al.un === 'un' && a === 'ovo' ? n + ' ovos (' + fmtN(n / 12) + ' dúzias)' : n + ' × ' + al.un}`, n]; };
  let h = `<div class="card"><h2>Lista de compras</h2>
  <div class="row"><button class="s cm ${modo === 'semana' ? 'tag' : ''}" data-m="semana">Semanal</button><button class="s cm ${modo === 'mes' ? 'tag' : ''}" data-m="mes">Mensal (4 semanas)</button>
  <button class="s" id="cprev">◀</button><span class="mut">a partir de ${new Date(ini + 'T12:00:00').toLocaleDateString('pt-BR')}</span><button class="s" id="cnext">▶</button></div>
  <div class="row" style="margin-top:8px"><span class="mut">Pessoas na casa</span><input type="number" min="1" id="c_pes" value="${pessoas}" style="width:80px"></div>
  <p class="mut">Quantidades de ingredientes crus somadas das receitas do período, já com o rodízio. Marque o que já tem em casa. O custo usa um preço médio aproximado; troque pelo preço do seu mercado para ficar exato. ${modo === 'mes' ? 'Frutas, verduras e laticínios duram pouco: compre esses toda semana.' : ''}</p></div>`;
  ordem.filter((s) => secs[s]).forEach((s) => {
    h += `<div class="card"><h3 style="margin-top:0">${s}</h3>`;
    texto += `\n${s.toUpperCase()}\n`;
    secs[s].sort((x, y) => ALIMENTOS[x[0]].nome.localeCompare(ALIMENTOS[y[0]].nome)).forEach(([a, g]) => {
      const [q, nUn] = qtdCompra(a, g), pr = typeof precoCompra === 'function' ? precoCompra(a) : Number(precos[a]) || 0, custo = pr * nUn, estacao = typeof ESTACAO !== 'undefined' && (ESTACAO[new Date().getMonth() + 1] || []).includes(a);
      if (!tenho[a]) total += custo;
      if (!tenho[a]) texto += `- ${ALIMENTOS[a].nome}: ${q}\n`;
      h += `<div class="it" style="grid-template-columns:28px 1fr 96px"><input type="checkbox" class="c_tenho" data-a="${a}" ${tenho[a] ? 'checked' : ''} aria-label="Já tenho">
      <div style="${tenho[a] ? 'text-decoration:line-through;opacity:.6' : ''}">${esc(ALIMENTOS[a].nome)}${estacao ? ' <span class="tag">🌱 estação</span>' : ''}<div class="plan">${q}${custo ? ' · R$ ' + custo.toFixed(2).replace('.', ',') : ''}</div></div>
      <input type="number" step="0.01" class="c_preco" data-a="${a}" placeholder="${typeof precoCompra === 'function' && !precos[a] && precoCompra(a) ? '≈ ' + precoCompra(a).toFixed(2).replace('.', ',') : 'R$'}/${ALIMENTOS[a].un === 'kg' ? 'kg' : 'un.'}" value="${precos[a] ?? ''}"></div>`;
    });
    h += '</div>';
  });
  if (sem.size) h += `<div class="card"><h3 style="margin-top:0">Itens do seu plano sem receita</h3><p class="mut">${[...sem].map(esc).join(', ')}. Eles não entram na soma.</p></div>`;
  h += `<div class="card"><h2>Total estimado: R$ ${total.toFixed(2).replace('.', ',')}</h2><p class="mut">Usa o preço que você informar; onde ficou em branco, usa um preço médio aproximado. Não conta o que você já tem em casa.</p>
  <div class="row"><button class="b" id="c_copiar">Copiar lista</button><a class="s" style="text-decoration:none" target="_blank" href="https://wa.me/?text=${encodeURIComponent(texto)}">Enviar pelo WhatsApp</a><button class="s" id="c_limpa">Desmarcar tudo</button></div></div>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('.cm').forEach((b) => (b.onclick = () => { S.compraModo = b.dataset.m; renderCompras(); }));
  $('#cprev').onclick = () => { S.compraIni = addDias(ini, -7); renderCompras(); };
  $('#cnext').onclick = () => { S.compraIni = addDias(ini, 7); renderCompras(); };
  $('#c_pes').onchange = (e) => saveConfig({ pessoas: Math.max(1, Number(e.target.value) || 1) }).then(renderCompras).catch(err);
  document.querySelectorAll('.c_tenho').forEach((c) => (c.onchange = () => { tenho[c.dataset.a] = c.checked; saveConfig({ compras_tenho: tenho }).then(renderCompras).catch(err); }));
  document.querySelectorAll('.c_preco').forEach((c) => (c.onchange = () => { precos[c.dataset.a] = c.value === '' ? undefined : Number(c.value); saveConfig({ precos }).then(renderCompras).catch(err); }));
  $('#c_limpa').onclick = () => saveConfig({ compras_tenho: {} }).then(renderCompras).catch(err);
  $('#c_copiar').onclick = async () => { try { await navigator.clipboard.writeText(texto); toast('Lista copiada'); } catch { toast('Não foi possível copiar'); } };
}

// ---------- NUTRIENTES ----------
async function nutrientesDoDia(dia, modo) {
  const wd = weekday(dia);
  const [{ data: itens }, { data: logs }] = await Promise.all([
    sb.from('plan_items').select('*').eq('weekday', wd).eq('ativo', true),
    sb.from('meal_logs').select('*').eq('dia', dia)
  ]);
  const por = {}; D.REFEICOES.forEach((r) => { por[r.key] = {}; NUTR_KEYS.forEach((k) => (por[r.key][k] = 0)); });
  let semDado = 0;
  const soma = (meal, n) => { if (!por[meal]) return; NUTR_KEYS.forEach((k) => (por[meal][k] += n[k])); };
  if (modo === 'plano') {
    (itens || []).filter((i) => i.receita).forEach((i) => soma(i.meal, nutrReceita(receitaDoDia(i.receita, dia), typeof fatorPorcao === 'function' ? fatorPorcao() : 1)));
  } else {
    (logs || []).forEach((l) => {
      const it = (itens || []).find((i) => i.id === l.plan_item_id);
      if (it && it.receita) { const rk = receitaDoDia(it.receita, dia); const peso = RECEITAS[rk].peso; if (peso) soma(l.meal, nutrReceita(rk, (l.qtd || 0) / peso)); }
      else semDado++;
    });
  }
  const tot = {}; NUTR_KEYS.forEach((k) => (tot[k] = D.REFEICOES.reduce((s, r) => s + por[r.key][k], 0)));
  return { por, tot, semDado, temLog: (logs || []).length };
}
const MELHORES = (k, n = 5) => Object.entries(ALIMENTOS).filter(([, a]) => a.n[k] > 0).sort((x, y) => y[1].n[k] - x[1].n[k]).slice(0, n).map(([, a]) => a.nome);

async function renderNutrientes() {
  const dia = S.nutDia || hojeISO();
  const modo = S.nutModo || 'comido';
  const sel = S.nutRef ?? -1;
  $('#app').innerHTML = '<div class="card">Calculando…</div>';
  const { data: ex } = await sb.from('exam_results').select('*').order('data_coleta', { ascending: false });
  const ultimos = []; const vistos = new Set(); (ex || []).forEach((e) => { if (!vistos.has(e.exame)) { vistos.add(e.exame); ultimos.push(e); } });
  const meta = metasNutrientes(S.assess?.answers || {}, ultimos);
  const { por, tot, semDado, temLog } = await nutrientesDoDia(dia, modo);
  const refKeys = D.REFEICOES.map((r) => r.key);
  const val = sel < 0 ? tot : por[refKeys[sel]];
  const fator = sel < 0 ? 1 : DIVISAO[refKeys[sel]];
  let soma = 0, n = 0;
  const linha = (k) => {
    const [nome, un] = NUTR_INFO[k];
    const alvo = meta.m[k] * fator, v = val[k], p = alvo ? v / alvo : 0;
    const lim = meta.lim[k], acima = sel < 0 && lim && tot[k] > lim;
    const naLim = k === 'na';
    const [cor, ic] = acima ? ['#e24b4a', '⛔'] : naLim ? (p > 1 ? ['#e24b4a', '⛔'] : ['#1d9e75', '🟢']) : p >= 1 ? ['#1d9e75', '🟢'] : p >= 0.7 ? ['#ef9f27', '🟡'] : ['#d85a30', '🔴'];
    if (sel < 0 && !naLim) { soma += Math.min(1, p); n++; }
    return `<div style="display:grid;grid-template-columns:120px 1fr 92px;gap:8px;align-items:center;margin:7px 0;font-size:14px"><span>${ic} ${nome}</span><div class="bar"><i style="width:${Math.min(100, p * 100)}%;background:${cor}"></i></div><span class="mut" style="text-align:right;font-size:12px">${fmtN(v)}/${fmtN(alvo)} ${un}</span></div>`;
  };
  const grupos = [['Energia e macronutrientes', ['kcal', 'prot', 'carb', 'gord', 'fibra']], ['Vitaminas', ['vita', 'vitc', 'vitd', 'vite', 'vitk', 'b1', 'b2', 'b3', 'b6', 'fol', 'b12']], ['Minerais', ['ca', 'fe', 'mg', 'zn', 'k', 'na', 'p', 'cu', 'se']]];
  let corpo = grupos.map(([g, ks]) => `<h3>${g}</h3>${ks.map(linha).join('')}`).join('');
  const pct = n ? Math.round((soma / n) * 100) : 0;
  const al = [];
  if (meta.gestante) al.push(['danger', 'Gestação ou amamentação: as necessidades mudam bastante. Siga a orientação do pré-natal; o painel é só uma referência.']);
  refKeys.forEach((k, i) => { if (por[k].ca > 300 && por[k].fe > 3) al.push(['', `No ${D.REFEICOES[i].nome.toLowerCase()} há bastante cálcio e ferro juntos: o cálcio atrapalha a absorção do ferro. Se puder, deixe leite e queijo para outra refeição.`]); });
  if (tot.na > meta.lim.na) al.push(['danger', `Sódio acima do limite (${fmtN(tot.na)} mg). Escorra bem as latas, use pouco sal e evite embutidos.`]);
  if (tot.vita > meta.lim.vita) al.push(['', 'Vitamina A acima do limite diário por causa do fígado. Uma vez por semana não tem problema; mais vezes, não.']);
  if (tot.cu > meta.lim.cu) al.push(['', 'Cobre acima do limite diário (fígado). Mantenha o fígado no máximo uma vez por semana.']);
  if (tot.se > meta.lim.se) al.push(['danger', 'Selênio acima do limite: não passe de 2 castanhas-do-pará por dia.']);
  if (sel < 0 && tot.kcal && tot.kcal < meta.m.kcal * 0.8) al.push(['', `As calorias do dia (${fmtN(tot.kcal)} kcal) estão bem abaixo da sua necessidade estimada (${fmtN(meta.m.kcal)} kcal). Para quem quer manter ou ganhar músculo, vale aumentar as porções de raiz, fruta e azeite — confirme com seu nutricionista.`]);
  const faltam = ['vitd', 'ca', 'mg', 'zn', 'fibra', 'vite', 'k', 'b12', 'fe'].filter((k) => sel < 0 && tot[k] < meta.m[k] * 0.7);
  const dicas = faltam.map((k) => `<li><b>${NUTR_INFO[k][0]}:</b> boas fontes — ${MELHORES(k).join(', ')}.${meta.motivos[k] ? ' ' + esc(meta.motivos[k]) : ''}</li>`).join('');
  const motivos = Object.entries(meta.motivos).filter(([k]) => !faltam.includes(k)).map(([, t]) => `<li>${esc(t)}</li>`).join('');
  let h = `<div class="card hero" style="display:flex;gap:14px;align-items:center"><svg viewBox="0 0 120 120" style="width:96px;flex:none"><circle cx="60" cy="60" r="48" stroke="rgba(255,255,255,.25)" stroke-width="12" fill="none"/><circle cx="60" cy="60" r="48" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="${(pct / 100) * 302} 302" transform="rotate(-90 60 60)"/><text x="60" y="58" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">${pct}%</text><text x="60" y="76" text-anchor="middle" font-size="11" fill="#fff">nutrientes</text></svg>
  <div><h2 style="margin:0">Nutrientes</h2><div class="mut">${fmtDia(dia)} · ${modo === 'plano' ? 'o que o plano oferece' : 'o que você registrou que comeu'}</div><div class="mut">Metas ajustadas para ${meta.idade} anos, sexo, peso, condições e exames.</div></div></div>
  <div class="card"><div class="row" style="justify-content:space-between"><button class="s" id="nprev">◀</button><span><button class="s nm ${modo === 'comido' ? 'tag' : ''}" data-m="comido">Comido</button> <button class="s nm ${modo === 'plano' ? 'tag' : ''}" data-m="plano">Planejado</button></span><button class="s" id="nnext">▶</button></div>
  <div class="row" style="margin-top:8px">${['Dia todo', ...D.REFEICOES.map((r) => r.nome)].map((t, k) => `<button class="s nr ${sel === k - 1 ? 'tag' : ''}" data-k="${k - 1}">${t}</button>`).join('')}</div>
  ${modo === 'comido' && !temLog ? '<div class="alert" style="margin-top:8px">Nenhuma refeição registrada neste dia. Veja o "Planejado" ou registre em Registrar.</div>' : ''}
  ${semDado ? `<p class="mut">${semDado} item(ns) registrados sem receita (trocas e extras) não entram na conta.</p>` : ''}
  ${sel >= 0 ? '<p class="mut">Meta da refeição = parte da meta do dia. Vitaminas que o corpo guarda (A, D, B12) podem se concentrar em uma refeição.</p>' : ''}
  ${corpo}<div class="mut" style="margin-top:8px">🔴 faltando · 🟡 quase lá · 🟢 completo · ⛔ acima do limite. No sódio, o verde é ficar abaixo do limite.</div></div>`;
  if (al.length) h += `<div class="card"><h2>Alertas</h2>${al.map(([c, t]) => `<div class="alert ${c}">${esc(t)}</div>`).join('')}</div>`;
  if (dicas || motivos) h += `<div class="card"><h2>Como completar</h2><p class="mut">Só com alimentos. O app nunca indica suplementos.</p><ul>${dicas}${motivos}</ul></div>`;
  h += `<div class="card"><p class="mut" style="margin:0">Fonte: Tabela Brasileira de Composição de Alimentos (TACO, NEPA-UNICAMP). Vitaminas D, E, K, B12, folato e selênio: valores aproximados do USDA. Metas: Ingestão Dietética de Referência (DRI). Os números são estimativas.</p>${AVISO_HTML}</div>`;
  $('#app').innerHTML = h;
  $('#nprev').onclick = () => { S.nutDia = addDias(dia, -1); renderNutrientes(); };
  $('#nnext').onclick = () => { S.nutDia = addDias(dia, 1); renderNutrientes(); };
  document.querySelectorAll('.nm').forEach((b) => (b.onclick = () => { S.nutModo = b.dataset.m; renderNutrientes(); }));
  document.querySelectorAll('.nr').forEach((b) => (b.onclick = () => { S.nutRef = Number(b.dataset.k); renderNutrientes(); }));
}

// ---------- MEDIDAS ----------
function grafico(series, titulo, un) {
  const pts = series.flatMap((s) => s.d);
  if (!pts.length) return `<div class="card"><h3 style="margin-top:0">${titulo}</h3><p class="mut">Sem registros ainda.</p></div>`;
  const W = 340, H = 150, P = 28;
  const xs = pts.map((p) => +new Date(p[0])), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs) || x0 + 1, y0 = Math.min(...ys) * 0.97, y1 = Math.max(...ys) * 1.03 || 1;
  const X = (t) => P + ((t - x0) / Math.max(1, x1 - x0)) * (W - P - 8), Y = (v) => H - 20 - ((v - y0) / Math.max(0.001, y1 - y0)) * (H - 34);
  const linhas = series.map((s) => { const d = s.d.slice().sort((a, b) => new Date(a[0]) - new Date(b[0])); return `<polyline fill="none" stroke="${s.cor}" stroke-width="2.5" points="${d.map((p) => X(+new Date(p[0])) + ',' + Y(p[1])).join(' ')}"/>${d.map((p) => `<circle cx="${X(+new Date(p[0]))}" cy="${Y(p[1])}" r="3" fill="${s.cor}"/>`).join('')}`; }).join('');
  const ult = series.map((s) => { const d = s.d.slice().sort((a, b) => new Date(a[0]) - new Date(b[0])); return d.length ? `<span style="color:${s.cor}">● ${s.nome}: <b>${fmtN(d[d.length - 1][1])}</b> ${un}</span>` : ''; }).join(' &nbsp; ');
  return `<div class="card"><h3 style="margin-top:0">${titulo}</h3><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto"><text x="2" y="${Y(y1) + 4}" font-size="10" fill="currentColor">${fmtN(y1)}</text><text x="2" y="${Y(y0)}" font-size="10" fill="currentColor">${fmtN(y0)}</text><line x1="${P}" y1="${H - 20}" x2="${W}" y2="${H - 20}" stroke="currentColor" opacity=".2"/>${linhas}</svg><div style="font-size:13px">${ult}</div></div>`;
}
async function renderMedidas() {
  const dias = S.medDias || 30, ini = addDias(hojeISO(), -(dias - 1));
  const { data } = await sb.from('daily_logs').select('dia,categoria,dados').gte('dia', ini).in('categoria', ['medidas', 'sono']);
  const md = (data || []).filter((d) => d.categoria === 'medidas'), so = (data || []).filter((d) => d.categoria === 'sono');
  const ser = (arr, k) => arr.filter((d) => d.dados[k] != null).map((d) => [d.dia, Number(d.dados[k])]);
  let h = `<div class="card row"><b style="flex:1">Medidas</b><button class="s md ${dias === 30 ? 'tag' : ''}" data-d="30">30 dias</button><button class="s md ${dias === 90 ? 'tag' : ''}" data-d="90">90 dias</button></div>`;
  h += grafico([{ nome: 'Peso', cor: '#5b4bdb', d: ser(md, 'peso') }], 'Peso', 'kg');
  h += grafico([{ nome: 'Máxima', cor: '#d85a30', d: ser(md, 'pas') }, { nome: 'Mínima', cor: '#0e7490', d: ser(md, 'pad') }], 'Pressão arterial', 'mmHg');
  h += grafico([{ nome: 'Glicemia', cor: '#be185d', d: ser(md, 'glicemia') }, { nome: 'Ao acordar', cor: '#a16207', d: ser(so, 'glicose') }], 'Glicemia', 'mg/dL');
  h += `<div class="card"><p class="mut" style="margin:0">Registre as medidas na tela Registrar. Valores fora do esperado devem ser vistos com seu médico.</p></div>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('.md').forEach((b) => (b.onclick = () => { S.medDias = Number(b.dataset.d); renderMedidas(); }));
}

// ---------- CONQUISTAS ----------
async function conquistasHTML() {
  const ini = addDias(hojeISO(), -120);
  const [{ data: d1 }, { data: d2 }, { count: nEx }] = await Promise.all([
    sb.from('daily_logs').select('dia,categoria,dados').gte('dia', ini),
    sb.from('meal_logs').select('dia').gte('dia', ini),
    sb.from('exam_results').select('id', { count: 'exact', head: true })
  ]);
  const dias = new Set([...(d1 || []).map((d) => d.dia), ...(d2 || []).map((d) => d.dia)]);
  let seq = 0, d = hojeISO();
  if (!dias.has(d)) d = addDias(d, -1);
  while (dias.has(d)) { seq++; d = addDias(d, -1); }
  let maior = 0, cur = 0; [...dias].sort().forEach((x, i, arr) => { cur = i && addDias(arr[i - 1], 1) === x ? cur + 1 : 1; maior = Math.max(maior, cur); });
  const treinos = (d1 || []).filter((x) => x.categoria === 'treino' && x.dados.voltas > 0).length;
  const agua = (d1 || []).filter((x) => x.categoria === 'agua' && x.dados.copos >= 10).length;
  const sono = (d1 || []).filter((x) => x.categoria === 'sono').length;
  const B = [['🌱', 'Primeiro registro', dias.size >= 1], ['🔥', '3 dias seguidos', maior >= 3], ['⭐', '7 dias seguidos', maior >= 7], ['🏅', '14 dias seguidos', maior >= 14], ['🏆', '30 dias seguidos', maior >= 30],
    ['💪', '10 treinos', treinos >= 10], ['💧', '7 dias de água completa', agua >= 7], ['😴', '14 noites registradas', sono >= 14], ['📋', 'Avaliação feita', !!S.assess], ['🧪', 'Primeiro exame', nEx > 0]];
  const ganhas = B.filter((b) => b[2]).length;
  return `<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">🔥 ${seq} dia${seq === 1 ? '' : 's'} seguido${seq === 1 ? '' : 's'}</h2><span class="tag">${ganhas}/${B.length} conquistas</span></div>
  <p class="mut">Seu recorde: ${maior} dias. Cada dia com qualquer registro conta.</p>
  <div style="display:flex;flex-wrap:wrap;gap:6px">${B.map(([ic, t, ok]) => `<span title="${t}" style="padding:6px 10px;border-radius:20px;font-size:13px;background:${ok ? 'var(--acl)' : 'var(--bg)'};color:${ok ? 'var(--ac)' : 'var(--mut)'};opacity:${ok ? 1 : 0.55}">${ok ? ic : '🔒'} ${t}</span>`).join('')}</div></div>`;
}

// ---------- RELATÓRIO PARA O MÉDICO ----------
async function renderMedico() {
  const fim = hojeISO(), ini = addDias(fim, -29);
  const a = S.assess?.answers || {};
  const [per, { data: ex }, { data: md }] = await Promise.all([dadosPeriodo(ini, fim), sb.from('exam_results').select('*').order('data_coleta', { ascending: false }), sb.from('daily_logs').select('dia,dados').eq('categoria', 'medidas').gte('dia', ini).order('dia')]);
  const ult = []; const vistos = new Set(); (ex || []).forEach((e) => { if (!vistos.has(e.exame)) { vistos.add(e.exame); ult.push(e); } });
  const media = (k) => { const v = (md || []).map((d) => d.dados[k]).filter((x) => x != null); return v.length ? fmtN(v.reduce((s, x) => s + Number(x), 0) / v.length) : '—'; };
  const lista = (k) => (Array.isArray(a[k]) ? a[k].join(', ') : a[k] || '');
  const cond = ['cond_metab', 'cond_coracao', 'cond_rins', 'cond_digest', 'cond_pulmao', 'cond_hormonio', 'cond_horm_h', 'cond_horm_m', 'cond_ossos', 'cond_outras', 'cond_mental'].map(lista).filter(Boolean).join('; ');
  const idade = a.nascimento ? Math.floor((Date.now() - new Date(a.nascimento)) / 31557600000) : '';
  const m = (x) => (x == null ? '—' : fmtN(x));
  let h = `<div class="card noprint row"><button class="b" id="imp">🖨 Imprimir ou salvar em PDF</button><span class="mut">No celular, escolha "Salvar como PDF" na tela de impressão.</span></div>
  <div class="card" id="relmed"><h2>Relatório de acompanhamento — Saúde e Rotina</h2>
  <p class="mut">Período: ${new Date(ini + 'T12:00:00').toLocaleDateString('pt-BR')} a ${new Date(fim + 'T12:00:00').toLocaleDateString('pt-BR')} · gerado em ${new Date().toLocaleDateString('pt-BR')}</p>
  <table><tr><td><b>Nome</b></td><td>${esc(S.profile.nome || a.nome || '')}</td></tr><tr><td><b>Idade / sexo</b></td><td>${idade} anos · ${esc(a.sexo || '')}</td></tr>
  <tr><td><b>Peso / altura / cintura</b></td><td>${esc(a.peso ?? '—')} kg · ${esc(a.altura ?? '—')} cm · ${esc(a.cintura ?? '—')} cm (avaliação)</td></tr>
  <tr><td><b>Condições informadas</b></td><td>${esc(cond || '—')}</td></tr><tr><td><b>Remédios informados</b></td><td>${esc([a.insulina === 'Sim' ? 'insulina ou remédio que baixa a glicose' : '', lista('rem_tipos'), a.rem_outros || ''].filter(Boolean).join('; ') || '—')}</td></tr>
  <tr><td><b>Cirurgias</b></td><td>${esc([lista('cirurgias'), a.cirurgias_texto || ''].filter(Boolean).join('; ') || '—')}</td></tr></table>
  <h3>Últimos 30 dias (registrado pelo paciente)</h3><table>
  <tr><td>Dias com registro</td><td><b>${per.diasReg.size}/30</b></td></tr><tr><td>Cumprimento do plano alimentar</td><td><b>${per.ad.length ? Math.round(mediaArr(per.ad)) + '%' : '—'}</b></td></tr>
  <tr><td>Dias com treino de força</td><td><b>${per.treinos}</b></td></tr><tr><td>Copos de água por dia (média)</td><td><b>${m(mediaArr(per.copos))}</b></td></tr>
  <tr><td>Qualidade do sono (0-10)</td><td><b>${m(mediaArr(per.sonoQ))}</b></td></tr><tr><td>Despertares por noite</td><td><b>${m(mediaArr(per.desp))}</b></td></tr>
  <tr><td>Humor / estresse (0-10)</td><td><b>${m(mediaArr(per.humor))} / ${m(mediaArr(per.estr))}</b></td></tr>
  <tr><td>Peso médio</td><td><b>${media('peso')} kg</b></td></tr><tr><td>Pressão média</td><td><b>${media('pas')} / ${media('pad')} mmHg</b></td></tr><tr><td>Glicemia média registrada</td><td><b>${media('glicemia')} mg/dL</b></td></tr></table>
  <h3>Exames (último resultado de cada)</h3>${ult.length ? `<table><tr><th>Exame</th><th>Data</th><th>Valor</th><th>Referência</th></tr>${ult.map((e) => `<tr><td>${esc(e.exame)}</td><td>${new Date(e.data_coleta + 'T12:00:00').toLocaleDateString('pt-BR')}</td><td>${e.valor} ${esc(e.unidade || '')}</td><td>${e.ref_min ?? ''}–${e.ref_max ?? ''}</td></tr>`).join('')}</table>` : '<p class="mut">Nenhum exame registrado.</p>'}
  <p class="mut" style="margin-top:12px">Dados informados pelo próprio paciente no app. O app organiza alimentação, exercícios e rotina; não faz diagnóstico e não indica remédios ou suplementos.</p></div>`;
  $('#app').innerHTML = h;
  $('#imp').onclick = () => window.print();
}

// ---------- LEMBRETES (notificações) ----------
const b64 = (s) => { const p = '='.repeat((4 - (s.length % 4)) % 4); const r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map((c) => c.charCodeAt(0))); };
async function avisoTeste() {
  try {
    const { data: ses } = await sb.auth.getSession();
    const r = await fetch(SB_URL + '/functions/v1/lembretes', { method: 'POST', headers: { Authorization: 'Bearer ' + ses.session.access_token, apikey: SB_KEY, 'Content-Type': 'application/json' }, body: '{}' });
    const j = await r.json();
    toast(j.ok ? 'Aviso de teste enviado. Ele deve aparecer em alguns segundos.' : 'O aviso de teste não chegou ao aparelho. Desligue e ative de novo.');
  } catch (e) { toast('Não consegui enviar o aviso de teste agora.'); }
}
async function renderLembretes() {
  const suporta = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const reg = suporta ? await navigator.serviceWorker.register('sw.js') : null;
  const sub = reg ? await reg.pushManager.getSubscription() : null;
  let prefs = { refeicoes: true, agua: true, cobrar: true, balanco: true, volta: true, max_avisos: 12, parado: true, semanal: true, levantar: false, levantar_min: 60, caminhar: false, respirar: false };
  if (sub) { const { data } = await sb.from('push_subscriptions').select('prefs').eq('endpoint', sub.endpoint).maybeSingle(); if (data) prefs = { cobrar: true, balanco: true, ...data.prefs }; }
  const P = [['refeicoes', 'Hora de cada refeição (06:30, 12:30, 15:30, 19:00, 21:00)'], ['cobrar', 'Cobrar 1 hora depois quando a refeição não foi anotada'], ['balanco', 'Balanço do dia às 21:00 e da semana no domingo às 20:30'], ['volta', 'Se eu sumir, me chamar de volta (3, 7 e 14 dias)'], ['agua', 'Água a cada 1h30 (06:00 às 19:30), só se estiver atrasado'], ['levantar', 'Pausa ativa para levantar da cadeira (dias úteis, 9h às 17h)'], ['caminhar', 'Caminhada leve de 10 minutos depois do almoço e do jantar'], ['respirar', 'Respiração guiada antes de dormir (21:30)'], ['parado', 'Aviso quando ficar 3 dias sem registrar (9h)'], ['semanal', 'Relatório da semana pronto (segunda, 8h)']];
  let h = `<div class="card"><h2>🔔 Lembretes no celular</h2>`;
  if (!suporta) h += `<div class="alert">Este navegador não aceita notificações. No iPhone, primeiro instale o app: Safari → Compartilhar → Adicionar à Tela de Início, e abra pelo ícone.</div>`;
  else h += `<p>Situação: <b>${sub ? 'ativados neste aparelho' : 'desligados neste aparelho'}</b></p>
  ${P.map(([k, t]) => `<label class="opts" style="display:flex;gap:8px;margin:6px 0"><input type="checkbox" class="lp" data-k="${k}" ${prefs[k] ? 'checked' : ''}> ${t}</label>`).join('')}
  <div class="row" style="margin-top:8px">${sub ? '<button class="b" id="l_salvar">Salvar escolhas</button><button class="s" id="l_teste">Enviar aviso de teste</button><button class="s" id="l_off">Desligar neste aparelho</button>' : '<button class="b" id="l_on">Ativar lembretes</button>'}</div>
  <p class="mut">Cada aparelho (celular, computador) precisa ser ativado separado. No iPhone, só funciona com o app instalado na Tela de Início.</p>`;
  h += `<p class="mut">Lembretes por e-mail ainda não estão ligados: dependem de uma conta num serviço de envio de e-mails.</p></div>`;
  $('#app').innerHTML = h;
  const lerPrefs = () => { const o = {}; document.querySelectorAll('.lp').forEach((c) => (o[c.dataset.k] = c.checked)); o.levantar_min = Number($('#levMin')?.value || 60); o.max_avisos = Number($('#maxAv')?.value || 12); return o; };
  const sv0 = $('#l_salvar'); if (sv0) sv0.insertAdjacentHTML('beforebegin', `<div class="q"><div>Máximo de avisos por dia</div><select id="maxAv">${[4, 6, 8, 10, 12, 16, 20].map((n) => `<option ${Number(prefs.max_avisos || 12) === n ? 'selected' : ''} value="${n}">${n} avisos</option>`).join('')}</select><div class="mut">Os horários seguem a hora que você acorda, informada na avaliação.</div></div>`);
  const lb = document.querySelector('.lp[data-k="levantar"]'); if (lb) lb.parentElement.insertAdjacentHTML('beforeend', ` a cada <select id="levMin">${[30, 45, 60].map((m) => `<option ${Number(prefs.levantar_min || 60) === m ? 'selected' : ''} value="${m}">${m} min</option>`).join('')}</select>`);
  const on = $('#l_on'); if (on) on.onclick = async () => {
    try {
      if ((await Notification.requestPermission()) !== 'granted') return toast('Permissão negada. Libere as notificações nas configurações do navegador.');
      const s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(VAPID_PUBLIC) });
      const { error } = await sb.from('push_subscriptions').upsert({ user_id: S.user.id, endpoint: s.endpoint, dados: s.toJSON(), prefs: lerPrefs() }, { onConflict: 'endpoint' });
      if (error) throw error; toast('Lembretes ativados'); await avisoTeste(); renderLembretes();
    } catch (e) { err(e); }
  };
  const lt = $('#l_teste'); if (lt) lt.onclick = avisoTeste;
  const sv = $('#l_salvar'); if (sv) sv.onclick = async () => { const { error } = await sb.from('push_subscriptions').update({ prefs: lerPrefs() }).eq('endpoint', sub.endpoint); if (error) return err(error); toast('Escolhas salvas'); };
  const off = $('#l_off'); if (off) off.onclick = async () => { await sb.from('push_subscriptions').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); toast('Lembretes desligados'); renderLembretes(); };
}

// ---------- PRIVACIDADE (LGPD) ----------
const POLITICA = `<h3>Quais dados guardamos</h3><p>Os dados que você informa: cadastro, respostas da avaliação, plano, registros do dia (refeições, sono, água, treino, humor, hábitos, medidas), exames e respostas da pesquisa de satisfação. Muitos deles são <b>dados pessoais sensíveis</b> de saúde e de vida sexual, protegidos pela Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
<h3>Para que usamos</h3><p>Somente para personalizar a sua rotina e as sugestões de alimentação, exercícios e hábitos, e para mostrar os seus relatórios. Não vendemos nem compartilhamos seus dados com terceiros. O administrador vê apenas a lista de usuários, a validade, os dias de uso e as respostas da pesquisa de satisfação.</p>
<h3>Onde ficam</h3><p>Em banco de dados protegido (Supabase), com acesso restrito: cada pessoa só enxerga os próprios dados.</p>
<h3>Seus direitos</h3><p>Você pode ver, exportar e apagar todos os seus dados a qualquer momento nesta tela, e retirar o consentimento apagando a conta.</p>
<h3>Importante</h3><p>O app não é diagnóstico e não substitui o médico ou o nutricionista. Ele nunca indica remédios, suplementos ou doses.</p>`;
function renderConsentimento() {
  $('#app').innerHTML = `<div class="card"><h2>Antes de começar</h2><p>Para funcionar, o app precisa guardar informações sobre a sua saúde. Leia e confirme:</p>${POLITICA}
  <label class="opts" style="display:flex;gap:8px;margin:8px 0"><input type="checkbox" id="ck1"> Li e aceito os termos de uso e a política de privacidade.</label>
  <label class="opts" style="display:flex;gap:8px;margin:8px 0"><input type="checkbox" id="ck2"> Autorizo, de forma específica, o uso dos meus dados de saúde (e, se eu preencher, de vida sexual e hábitos) para personalizar a minha rotina.</label>
  <div class="row"><button class="b" id="ck_ok">Aceito e quero continuar</button><button class="s" id="ck_no">Não aceito</button></div>${AVISO_HTML}</div>`;
  $('#ck_no').onclick = () => sb.auth.signOut();
  $('#ck_ok').onclick = async () => {
    if (!$('#ck1').checked || !$('#ck2').checked) return toast('Marque as duas opções para continuar');
    try { await saveConfig({ consent_v: CONSENT_V, consent_em: new Date().toISOString() }); boot(); } catch (e) { err(e); }
  };
}
async function renderPrivacidade() {
  const cfg = S.profile.config || {};
  $('#app').innerHTML = `<div class="card"><h2>🔒 Privacidade e meus dados</h2><p class="mut">Consentimento dado em ${cfg.consent_em ? new Date(cfg.consent_em).toLocaleString('pt-BR') : '—'}.</p>${POLITICA}</div>
  <div class="card"><h2>Exportar meus dados</h2><p>Baixa um arquivo com tudo o que você registrou no app.</p><button class="b" id="pv_exp">Baixar meus dados</button></div>
  <div class="card"><h2>Apagar minha conta</h2><p>Apaga a conta e <b>todos</b> os dados, sem volta. Para confirmar, digite <b>EXCLUIR</b>.</p><div class="row"><input id="pv_conf" placeholder="EXCLUIR" style="flex:1"><button class="s" id="pv_del" style="border-color:var(--dtx);color:var(--dtx)">Apagar tudo</button></div></div>`;
  $('#pv_exp').onclick = async () => {
    try {
      const out = { exportado_em: new Date().toISOString(), perfil: S.profile };
      for (const t of ['assessments', 'plan_items', 'meal_logs', 'daily_logs', 'exam_results', 'plan_suggestions', 'survey_responses']) { const { data, error } = await sb.from(t).select('*'); if (error) throw error; out[t] = data; }
      const url = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a'); a.href = url; a.download = `meus-dados-saude-rotina-${hojeISO()}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (e) { err(e); }
  };
  $('#pv_del').onclick = async () => {
    if ($('#pv_conf').value.trim() !== 'EXCLUIR') return toast('Digite EXCLUIR para confirmar');
    const { error } = await sb.rpc('excluir_minha_conta'); if (error) return err(error);
    await sb.auth.signOut(); toast('Conta e dados apagados');
  };
}
