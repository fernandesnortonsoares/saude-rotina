// Versão 2.4: Início novo, controle de líquidos, metas no estilo Duolingo
// (pontos, sequência com dias de folga, missões, níveis, comemoração e dupla de meta).
// Carregado antes do app.js; usa funções do app.js, v2.js e v3.js.

// ---------- LÍQUIDOS ----------
const META_ML = 2500;
const BEBIDAS = [
  ['agua', '💧', 'Água', true], ['suco', '🍋', 'Suco sem açúcar', true], ['suco_pouco', '🍊', 'Suco com pouco açúcar', true], ['suco_acucar', '🧃', 'Suco com açúcar', true], ['cha', '🍵', 'Chá', true], ['leite', '🥛', 'Leite', true],
  ['zero', '🫧', 'H2OH ou zero', true], ['sopa', '🍲', 'Sopa', true], ['refri', '🥤', 'Refrigerante comum', false], ['alcool', '🍺', 'Bebida alcoólica', false], ['outro', '🧃', 'Outro', true]
];
// fruta do suco: açúcar natural aproximado (g por 100 ml de suco pronto, sem açúcar adicionado)
const SUCOS = [['laranja', 'Laranja', 8.5], ['limao', 'Limão', 1], ['morango', 'Morango', 4.5], ['maracuja', 'Maracujá', 3], ['abacaxi', 'Abacaxi', 9], ['manga', 'Manga', 12], ['uva', 'Uva', 15], ['goiaba', 'Goiaba', 6], ['acerola', 'Acerola', 3], ['melancia', 'Melancia', 6], ['caju', 'Caju', 7], ['misto', 'Misto', 9], ['outra', 'Outra fruta', 8]];
const ACUCAR_ADD = { suco: 0, suco_pouco: 4, suco_acucar: 10 };
const ehSuco = (t) => t in ACUCAR_ADD;
const acucarSuco = (t, ml, fruta) => { const f = SUCOS.find((x) => x[0] === fruta) || SUCOS[SUCOS.length - 1]; return ((f[2] + ACUCAR_ADD[t]) * ml) / 100; };
const nomeLiq = (t, fruta) => { const b = BEBIDAS.find((x) => x[0] === t)?.[2] || t; if (!ehSuco(t) || !fruta) return b; const f = SUCOS.find((x) => x[0] === fruta); const nf = f ? (f[0] === 'outra' ? 'outra fruta' : f[1].toLowerCase()) : fruta; return b.replace('Suco', 'Suco de ' + nf); };
const TAMANHOS = [[250, 'Copo 250 ml'], [350, 'Copo grande 350 ml'], [500, 'Garrafinha 500 ml']];
const COR_BEB = { agua: '#3b82f6', suco: '#f59e0b', suco_pouco: '#fb923c', suco_acucar: '#ea580c', cha: '#84cc16', leite: '#a3a3a3', zero: '#06b6d4', sopa: '#ef4444', outro: '#8b5cf6' };
const diabL0 = () => { try { return restricoes().acucar; } catch (e) { return false; } };
function resumoLiquidos(liq, agua, sopaAuto) {
  const it = [...(liq?.itens || [])];
  if (!it.length && agua?.copos) it.push(['agua', agua.copos * 250, '']); // registros antigos
  if (sopaAuto && !it.some((x) => x[0] === 'sopa')) it.push(['sopa', 300, 'auto']);
  const por = {}; let total = 0, fora = 0;
  it.forEach(([t, ml]) => { por[t] = (por[t] || 0) + ml; const b = BEBIDAS.find((x) => x[0] === t); if (b && b[3]) total += ml; else fora += ml; });
  return { itens: it, por, total, fora };
}
function proximaAgua(total) {
  const agora = new Date(), min = agora.getHours() * 60 + agora.getMinutes();
  for (let i = 0; i < 10; i++) { const m = 360 + i * 90; if (m > min) { const esperado = (i + 1) * 250; return { hora: `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, faltam: Math.max(0, Math.ceil((esperado - total) / 250)) }; } }
  return null;
}
async function sopaDoDia(dia) {
  const [{ data: it }, { data: lg }] = await Promise.all([sb.from('plan_items').select('id,receita').eq('weekday', weekday(dia)).eq('receita', 'sopa'), sb.from('meal_logs').select('plan_item_id,qtd').eq('dia', dia).eq('meal', 'noite')]);
  return (it || []).some((i) => (lg || []).some((l) => l.plan_item_id === i.id && l.qtd > 0));
}
async function adicionarLiquido(dia, tipo, ml, fruta) {
  const liq = await getDaily(dia, 'liquidos');
  const itens = [...(liq.itens || [])];
  if (!itens.length) { const a = await getDaily(dia, 'agua'); if (a.copos) itens.push(['agua', a.copos * 250, '']); }
  const hora = dia === hojeISO() ? new Date().toTimeString().slice(0, 5) : '';
  itens.push(fruta ? [tipo, ml, hora, fruta] : [tipo, ml, hora]);
  await setDaily(dia, 'liquidos', { itens });
  const r = resumoLiquidos({ itens });
  const a = await getDaily(dia, 'agua');
  await setDaily(dia, 'agua', { ...a, copos: Math.round((r.por.agua || 0) / 250), sucos: Math.round((r.por.suco || 0) / 250) });
  return r;
}
async function liquidosCardHTML(dia) {
  const [liq, agua, sopa] = await Promise.all([getDaily(dia, 'liquidos'), getDaily(dia, 'agua'), sopaDoDia(dia)]);
  const r = resumoLiquidos(liq, agua, sopa);
  const barra = Object.entries(r.por).filter(([t]) => COR_BEB[t]).map(([t, ml]) => `<i style="width:${Math.min(100, (ml / META_ML) * 100)}%;background:${COR_BEB[t]}" title="${t}"></i>`).join('');
  const al = [];
  const acucarDia = r.itens.filter((x) => ehSuco(x[0])).reduce((a, x) => a + acucarSuco(x[0], x[1], x[3]), 0);
  if (acucarDia > 0) al.unshift(`Açúcar dos sucos hoje: cerca de ${Math.round(acucarDia)} g${acucarDia > (diabL0() ? 25 : 50) ? (diabL0() ? ' — passou do recomendado para quem tem diabetes. Prefira água no resto do dia.' : ' — passou do recomendado. Prefira água no resto do dia.') : '.'}`);
  if ((r.por.suco || 0) + (r.por.suco_pouco || 0) + (r.por.suco_acucar || 0) > 500) al.push('Mais de 2 copos de suco hoje. Mesmo sem açúcar, a fruta tem açúcar natural: prefira água por causa da glicose.');
  const diabL = (() => { try { return restricoes().acucar; } catch (e) { return false; } })();
  if (r.por.suco_acucar) al.push(diabL ? 'Suco com açúcar sobe a glicose rápido. Prefira suco sem açúcar ou a fruta inteira, e acompanhe com proteína.' : 'Suco com açúcar tem bastante açúcar. Prefira sem açúcar ou a fruta inteira.');
  else if (r.por.suco_pouco && diabL) al.push('Mesmo com pouco açúcar, o suco sobe a glicose. Se puder, tome junto com a refeição e prefira sem açúcar da próxima vez.');
  if (r.por.refri) al.push('Refrigerante comum tem muito açúcar e não conta na meta. Troque por água ou H2OH.');
  if (r.por.alcool) al.push('Bebida alcoólica não conta na meta, atrapalha o sono e a glicose. Se usa remédio para diabetes, converse com o médico sobre álcool.');
  return `<div class="card" id="liqCard"><h2>Líquidos: ${fmtN(r.total / 1000)} de ${fmtN(META_ML / 1000)} L</h2>
  <div class="bar barra-liq">${barra}</div>
  <p class="mut">${Object.entries(r.itens.reduce((g, x) => { const k = nomeLiq(x[0], x[3]); g[k] = (g[k] || 0) + x[1]; return g; }, {})).map(([n, ml]) => `${esc(n)} ${ml} ml`).join(' · ') || 'Nada registrado ainda.'}${sopa ? ' (a sopa da noite entrou sozinha)' : ''}</p>
  <div class="beb-grade">${BEBIDAS.map(([k, ic, n]) => `<button class="s beb" data-t="${k}">${ic} ${n}</button>`).join('')}</div>
  <div id="liqFruta" style="display:none;margin-top:8px"><div class="mut" id="liqFQ"></div><div class="beb-grade">${SUCOS.map(([k, n]) => `<button class="s liqF" data-f="${k}">${n}</button>`).join('')}</div><input id="liqFOutra" placeholder="Qual fruta?" style="display:none;margin-top:6px"></div>
  <div id="liqTam" style="display:none;margin-top:8px"><div class="mut" id="liqQual"></div><div class="row">${TAMANHOS.map(([ml, n]) => `<button class="b liqMl" data-ml="${ml}">${n}</button>`).join('')}<input type="number" id="liqOutro" placeholder="ml" style="width:80px"><button class="s" id="liqOk">OK</button></div></div>
  ${r.itens.filter((x) => x[2] !== 'auto').length ? `<button class="s" id="liqDesf" style="margin-top:8px">↶ Desfazer o último</button>` : ''}
  ${al.map((a) => `<div class="alert" style="margin-top:8px">${esc(a)}</div>`).join('')}</div>`;
}
async function ligarLiquidos(dia) {
  const el = $('#liqCard'); if (!el) return;
  let tipo = null, fruta = null;
  const add = async (ml) => { if (!ml) return; if (ehSuco(tipo) && !fruta) return toast('Escolha a fruta do suco'); try { await adicionarLiquido(dia, tipo, ml, ehSuco(tipo) ? (fruta === 'outra' && $('#liqFOutra')?.value.trim() ? $('#liqFOutra').value.trim().toLowerCase() : fruta) : null); toast('Registrado'); el.outerHTML = await liquidosCardHTML(dia); ligarLiquidos(dia); } catch (e) { err(e); } };
  const pedirTam = () => { $('#liqTam').style.display = 'block'; $('#liqQual').textContent = 'Quanto de ' + nomeLiq(tipo, fruta).toLowerCase() + '?'; };
  el.querySelectorAll('.beb').forEach((b) => (b.onclick = () => { tipo = b.dataset.t; fruta = null; $('#liqTam').style.display = 'none'; if (ehSuco(tipo)) { $('#liqFruta').style.display = 'block'; $('#liqFQ').textContent = 'De que fruta foi o ' + BEBIDAS.find((x) => x[0] === tipo)[2].toLowerCase() + '?'; } else { $('#liqFruta').style.display = 'none'; pedirTam(); } }));
  el.querySelectorAll('.liqF').forEach((b) => (b.onclick = () => { fruta = b.dataset.f; el.querySelectorAll('.liqF').forEach((x) => x.classList.toggle('b', x === b)); const o = $('#liqFOutra'); o.style.display = fruta === 'outra' ? 'block' : 'none'; pedirTam(); }));
  el.querySelectorAll('.liqMl').forEach((b) => (b.onclick = () => add(Number(b.dataset.ml))));
  $('#liqOk').onclick = () => add(Number($('#liqOutro').value));
  const d = $('#liqDesf'); if (d) d.onclick = async () => { const liq = await getDaily(dia, 'liquidos'); const itens = (liq.itens || []).slice(0, -1); await setDaily(dia, 'liquidos', { itens }); const r = resumoLiquidos({ itens }); const a = await getDaily(dia, 'agua'); await setDaily(dia, 'agua', { ...a, copos: Math.round((r.por.agua || 0) / 250) }); el.outerHTML = await liquidosCardHTML(dia); ligarLiquidos(dia); };
}

// ---------- PONTOS, SEQUÊNCIA, MISSÕES E NÍVEIS ----------
const META_PONTOS = 60, MIN_SEQ = 30;
const NIVEIS = [[0, 'Iniciante'], [500, 'Constante'], [1500, 'Firme'], [4000, 'Determinado'], [8000, 'Exemplo'], [15000, 'Mestre da rotina']];
const MISSOES = [
  ['agua_manha', 'Beba 4 copos de água antes do almoço', 'auto'], ['cafe', 'Coma o café da manhã como planejado', 'auto'], ['treino', 'Faça o treino de hoje', 'auto'],
  ['agua_meta', 'Complete a meta de líquidos', 'auto'], ['tarde', 'Faça o lanche da tarde como planejado', 'auto'], ['voz', 'Registre algo por voz', 'auto'],
  ['escada', 'Suba a escada 2 vezes', 'manual'], ['leitura', 'Leia 15 minutos antes de dormir', 'manual'], ['respirar', 'Faça 1 minuto de respiração lenta', 'manual'],
  ['caminhar', 'Caminhe 10 minutos depois de uma refeição', 'manual'], ['tela', 'Fique sem tela 1 hora antes de dormir', 'manual'], ['gratidao', 'Anote uma coisa boa do dia', 'manual']
];
function missoesDoDia(dia) {
  const n = Math.floor(new Date(dia + 'T12:00:00').getTime() / 86400000);
  const auto = MISSOES.filter((m) => m[2] === 'auto'), man = MISSOES.filter((m) => m[2] === 'manual');
  return [auto[n % auto.length], auto[(n + 3) % auto.length], man[n % man.length]];
}
async function carregarHistorico(dias = 365) {
  const ini = addDias(hojeISO(), -dias);
  const [{ data: itens }, { data: ml }, { data: dl }] = await Promise.all([
    sb.from('plan_items').select('id,weekday,meal,qtd,receita,alimento,unidade').eq('ativo', true),
    sb.from('meal_logs').select('dia,meal,plan_item_id,qtd,tipo,alimento').gte('dia', ini),
    sb.from('daily_logs').select('dia,categoria,dados').gte('dia', ini)
  ]);
  const porDia = {};
  const d = (x) => (porDia[x] = porDia[x] || { ml: [], dl: {} });
  (ml || []).forEach((l) => d(l.dia).ml.push(l));
  (dl || []).forEach((l) => (d(l.dia).dl[l.categoria] = l.dados));
  return { itens: itens || [], porDia };
}
function avaliarDia(H, dia) {
  const x = H.porDia[dia] || { ml: [], dl: {} };
  const wd = weekday(dia);
  const refOk = {}; let refPlan = 0, refFeitas = 0;
  D.REFEICOES.forEach((r) => {
    const its = H.itens.filter((i) => i.weekday === wd && i.meal === r.key && planejado(i, dia));
    if (!its.length) return; refPlan++;
    const ok = its.every((i) => { const l = x.ml.find((m) => m.plan_item_id === i.id); return l && (l.qtd || 0) >= 0.9 * planejado(i, dia); });
    refOk[r.key] = ok; if (ok) refFeitas++;
  });
  const liq = resumoLiquidos(x.dl.liquidos, x.dl.agua, false);
  const manha = (x.dl.liquidos?.itens || []).filter((i) => i[2] && i[2] < '12:30' && BEBIDAS.find((b) => b[0] === i[0])?.[3]).reduce((s, i) => s + i[1], 0) || (x.dl.liquidos ? 0 : 0);
  const treino = (x.dl.treino?.voltas || 0) > 0;
  const sono22 = !!(x.dl.sono?.deitou && x.dl.sono.deitou <= '22:15' && x.dl.sono.deitou >= '18:00');
  const emoc = !!x.dl.emocional;
  const mf = x.dl.missoes || {};
  const ms = missoesDoDia(dia).map(([id, t]) => [id, t, { agua_manha: manha >= 1000, cafe: refOk.cafe, treino, agua_meta: liq.total >= META_ML, tarde: refOk.tarde, voz: !!mf.voz }[id] ?? !!mf[id]]);
  const missoesOk = ms.filter((m) => m[2]).length;
  let p = refFeitas * 10 + (liq.total >= META_ML ? 15 : 0) + (treino ? 20 : 0) + (sono22 ? 10 : 0) + (emoc ? 10 : 0) + (missoesOk === 3 ? 15 : 0);
  return { pontos: p, refPlan, refFeitas, refOk, liq, treino, sono: x.dl.sono, sono22, emoc, ms, missoesOk, temRegistro: x.ml.length > 0 || Object.keys(x.dl).length > 0 };
}
function calcularSequencia(H, cfg) {
  const hoje = hojeISO();
  const usadas = new Set(cfg.folga_dias || []);
  let folgas = cfg.folgas ?? 0, novas = [];
  let seq = 0, d = addDias(hoje, -1);
  const hojeOk = avaliarDia(H, hoje).pontos >= MIN_SEQ;
  for (let k = 0; k < 400; k++) {
    if (avaliarDia(H, d).pontos >= MIN_SEQ || usadas.has(d)) { seq++; d = addDias(d, -1); continue; }
    if (folgas > 0 && seq > 0 && d >= (cfg.folga_desde || '0000')) { folgas--; usadas.add(d); novas.push(d); seq++; d = addDias(d, -1); continue; }
    break;
  }
  const total = seq + (hojeOk ? 1 : 0);
  const ganhas = Math.floor(total / 7) - Math.floor((cfg.folga_ganha_ate || 0) / 7);
  if (ganhas > 0) folgas = Math.min(2, folgas + ganhas);
  return { seq: total, hojeOk, folgas, novas, ganhas: Math.max(0, ganhas), ganhaAte: Math.max(cfg.folga_ganha_ate || 0, total), usadas: [...usadas].filter((x) => x >= addDias(hoje, -400)) };
}
const nivelDe = (pts) => { let i = 0; NIVEIS.forEach((n, k) => { if (pts >= n[0]) i = k; }); return { i, nome: NIVEIS[i][1], prox: NIVEIS[i + 1] }; };
function comemorar(texto) {
  const c = document.createElement('div'); c.className = 'festa';
  c.innerHTML = `<div class="festa-caixa"><div style="font-size:48px">🎉</div><b>${esc(texto)}</b></div>` + Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 41) % 100}%;animation-delay:${(i % 6) * 0.12}s;background:${['#5b4bdb', '#ff7a59', '#1d9e75', '#f59e0b'][i % 4]}"></i>`).join('');
  document.body.appendChild(c); c.onclick = () => c.remove(); setTimeout(() => c.remove(), 3500);
  try { falar(texto); } catch (_) {}
}

// ---------- DUPLA DE META ----------
async function duplaHTML() {
  const { data, error } = await sb.rpc('minhas_duplas');
  if (error) return '';
  const linhas = (data || []).map((d) => {
    if (!d.aceito && d.sou_dono) return `<div class="it" style="grid-template-columns:1fr auto"><span>Convite enviado para ${esc(d.email_outro)}</span><button class="s dpDel" data-id="${d.id}">Cancelar</button></div>`;
    if (!d.aceito) return `<div class="it" style="grid-template-columns:1fr auto auto"><span>${esc(d.nome_outro || d.email_outro)} convidou você para ser dupla de meta</span><button class="b dpOk" data-id="${d.id}">Aceitar</button><button class="s dpDel" data-id="${d.id}">Recusar</button></div>`;
    const r = d.resumo_outro || {};
    return `<div class="it" style="grid-template-columns:1fr auto"><span><b>${esc(d.nome_outro || d.email_outro)}</b><div class="plan">🔥 ${r.seq ?? 0} dias · ${r.dia === hojeISO() ? (r.pontos ?? 0) + ' pontos hoje' : 'ainda não registrou hoje'} · ${esc(r.nivel || '')}</div></span><button class="s dpDel" data-id="${d.id}">Sair</button></div>`;
  }).join('');
  return `<div class="card" id="duplaCard"><h2>🤝 Dupla de meta</h2>${linhas || '<p class="mut">Convide alguém da família ou um amigo que também usa o app. Vocês veem a sequência um do outro e se ajudam a não parar.</p>'}
  <div class="row" style="margin-top:8px"><input id="dpEmail" type="email" placeholder="e-mail da pessoa" style="flex:1"><button class="s" id="dpConv">Convidar</button></div></div>`;
}
function ligarDupla() {
  const c = $('#dpConv'); if (!c) return;
  c.onclick = async () => { const e = $('#dpEmail').value.trim().toLowerCase(); if (!e.includes('@')) return toast('Digite o e-mail'); const { error } = await sb.from('duplas').insert({ parceiro_email: e }); if (error) return err(error); toast('Convite enviado. A pessoa vê no Início do app dela.'); renderInicio(); };
  document.querySelectorAll('.dpOk').forEach((b) => (b.onclick = async () => { const { error } = await sb.rpc('aceitar_dupla', { p_id: b.dataset.id }); if (error) return err(error); renderInicio(); }));
  document.querySelectorAll('.dpDel').forEach((b) => (b.onclick = async () => { const { error } = await sb.rpc('sair_dupla', { p_id: b.dataset.id }); if (error) return err(error); renderInicio(); }));
}

// ---------- INÍCIO NOVO ----------
async function comerComoPlanejado(dia, meal) {
  const { data: its } = await sb.from('plan_items').select('*').eq('weekday', weekday(dia)).eq('meal', meal).eq('ativo', true);
  const alvo = (its || []).filter((i) => planejado(i, dia));
  if (!alvo.length) return toast('Nada planejado nesta refeição');
  const ids = alvo.map((i) => i.id);
  const { error: e1 } = await sb.from('meal_logs').delete().eq('dia', dia).in('plan_item_id', ids); if (e1) throw e1;
  const { error: e2 } = await sb.from('meal_logs').insert(alvo.map((i) => { const rk = i.receita ? receitaDoDia(i.receita, dia) : null; return { user_id: S.user.id, dia, meal, plan_item_id: i.id, alimento: rk ? RECEITAS[rk].nome : i.alimento, qtd: planejado(i, dia), unidade: rk ? 'g' : i.unidade, tipo: 'plano' }; }));
  if (e2) throw e2;
}
async function renderInicioV4() {
  $('#app').innerHTML = '<div class="card">Carregando…</div>';
  const hoje = hojeISO();
  const [lemb, H, dupla] = await Promise.all([lembretesHTML(), carregarHistorico(365), duplaHTML()]);
  const cfg = S.profile.config || {};
  const A = avaliarDia(H, hoje);
  A.liq = resumoLiquidos(H.porDia[hoje]?.dl.liquidos, H.porDia[hoje]?.dl.agua, await sopaDoDia(hoje));
  const SQ = calcularSequencia(H, cfg);
  const totalPts = Object.keys(H.porDia).reduce((s, d) => s + avaliarDia(H, d).pontos, 0);
  const NV = nivelDe(totalPts);
  // guarda sequência, folgas e resumo (para a dupla de meta)
  const novoCfg = { folgas: SQ.folgas, folga_dias: SQ.usadas, folga_ganha_ate: SQ.ganhaAte, resumo: { seq: SQ.seq, pontos: A.pontos, nivel: NV.nome, dia: hoje } };
  if (!cfg.folga_desde) novoCfg.folga_desde = hoje;
  const festas = [];
  if (A.pontos >= META_PONTOS && cfg.festa_meta !== hoje) { festas.push('Meta de pontos de hoje batida!'); novoCfg.festa_meta = hoje; }
  if ([7, 30, 100, 365].includes(SQ.seq) && cfg.festa_seq !== SQ.seq) { festas.push(`${SQ.seq} dias seguidos! Continue assim.`); novoCfg.festa_seq = SQ.seq; }
  if (NV.i > (cfg.nivel_i ?? 0)) { festas.push(`Você subiu para o nível ${NV.nome}!`); }
  novoCfg.nivel_i = NV.i;
  if (SQ.ganhas > 0) festas.push('Você ganhou 1 dia de folga para proteger a sequência!');
  saveConfig(novoCfg).catch(() => {});

  const nome = (S.profile.nome || '').split(' ')[0];
  const hora = new Date().getHours(), minAgora = hora * 60 + new Date().getMinutes();
  const saud = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
  const pct = Math.min(100, Math.round((A.pontos / META_PONTOS) * 100));
  const ring = `<svg viewBox="0 0 100 100" class="anel"><circle cx="50" cy="50" r="40" stroke="#e9e6ff" stroke-width="11" fill="none"/><circle cx="50" cy="50" r="40" stroke="var(--ac)" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="${(pct / 100) * 251} 251" transform="rotate(-90 50 50)"/><text x="50" y="52" text-anchor="middle" font-size="19" font-weight="800" fill="var(--ac)">${A.pontos}</text><text x="50" y="67" text-anchor="middle" font-size="9" fill="currentColor" opacity=".7">de ${META_PONTOS} pts</text></svg>`;
  // próxima refeição
  const { data: itensHoje } = { data: H.itens.filter((i) => i.weekday === weekday(hoje)) };
  const prox = D.REFEICOES.find((r) => { const [hh, mm] = r.hora.split(':').map(Number); return hh * 60 + mm + 90 > minAgora && A.refOk[r.key] === false; }) || D.REFEICOES.find((r) => A.refOk[r.key] === false);
  const pratos = prox ? itensHoje.filter((i) => i.meal === prox.key && planejado(i, hoje)).map((i) => (i.receita ? RECEITAS[receitaDoDia(i.receita, hoje)].nome : i.alimento)) : [];
  const pa = proximaAgua(A.liq.total);
  let h = `<div class="ini-topo">${ring}<div><div class="ini-saud">${saud}${nome ? ', ' + esc(nome) : ''}</div><div class="mut">${fmtDia(hoje)}</div>
  <div class="ini-seq">🔥 <b>${SQ.seq}</b> dia${SQ.seq === 1 ? '' : 's'} seguido${SQ.seq === 1 ? '' : 's'}${SQ.folgas ? ` · 🛡️ ${SQ.folgas} folga${SQ.folgas > 1 ? 's' : ''}` : ''}</div>
  <div class="mut" style="font-size:13px">Nível ${NV.nome}${NV.prox ? ` · faltam ${NV.prox[0] - totalPts} pts para ${NV.prox[1]}` : ''}</div></div></div>`;
  if (cfg.ajuda_versao !== window.AJUDA.VERSAO) h += `<div class="alert">${cfg.ajuda_versao ? 'O app foi atualizado. Veja as novidades.' : 'Primeira vez aqui? Veja como usar o app.'} <button class="s" data-go="ajuda">Abrir</button></div>`;
  if (!SQ.hojeOk && SQ.seq > 0 && hora >= 18) h += `<div class="alert danger">Sua sequência de ${SQ.seq} dias está em risco: faltam ${MIN_SEQ - A.pontos} pontos hoje.</div>`;
  h += prox ? `<div class="agora"><div class="agora-r">Agora</div><div class="agora-t">${esc(prox.nome)} às ${prox.hora}</div><div class="agora-p">${esc(pratos.join(', ') || 'Veja o seu plano')}</div>
  <div class="row" style="margin-top:12px"><button class="b agora-b" id="agComi" style="flex:1">✔ Comi ${prox.key === 'ceia' ? 'a' : 'o'} ${esc(prox.nome.toLowerCase())} como planejado</button><button class="s agora-s" id="agFalar">🎙 Falar</button></div></div>`
    : `<div class="agora"><div class="agora-t">Todas as refeições de hoje registradas 👏</div></div>`;
  const tileM = (ic, t, v, ok, sub) => `<div class="meta-t ${ok ? 'ok' : ''}"><div class="mut">${ic} ${t}</div><div class="meta-v">${v}</div>${sub ? `<div class="mut" style="font-size:12px">${sub}</div>` : ''}</div>`;
  h += `<div class="metas">
    ${tileM('💧', 'Líquidos', `${fmtN(A.liq.total / 1000)} de 2,5 L`, A.liq.total >= META_ML, pa ? (pa.faltam ? `Próxima: ${pa.hora} · faltam ${pa.faltam} copo${pa.faltam > 1 ? 's' : ''}` : `Em dia · próxima ${pa.hora}`) : '')}
    ${tileM('🏋️', 'Treino', A.treino ? 'Feito' : 'Pendente', A.treino, A.treino ? '+20 pts' : 'Toque para treinar')}
    ${tileM('😴', 'Sono', A.sono ? `${A.sono.qualidade != null ? 'nota ' + A.sono.qualidade : 'registrado'}` : '—', !!A.sono, A.sono22 ? 'Deitou até 22h ✔' : 'Registre ao acordar')}
    ${tileM('🥗', 'Dieta', `${A.refFeitas} de ${A.refPlan}`, A.refPlan && A.refFeitas === A.refPlan, 'refeições como planejado')}
  </div>`;
  h += `<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Missões de hoje</h2><span class="tag">${A.missoesOk}/3 · bônus +15</span></div>
  ${A.ms.map(([id, t, ok]) => `<div class="missao ${ok ? 'ok' : ''}"><span>${ok ? '✅' : '⬜'} ${esc(t)}</span>${!ok && MISSOES.find((m) => m[0] === id)[2] === 'manual' ? `<button class="s msFeito" data-id="${id}">Feito</button>` : ''}</div>`).join('')}</div>`;
  const mes = hoje.slice(0, 7), diasTreinoMes = Object.keys(H.porDia).filter((d) => d.startsWith(mes) && avaliarDia(H, d).treino).length;
  h += `<div class="card"><div class="row" style="justify-content:space-between"><b>🏅 Missão do mês: 20 dias com treino</b><span class="mut">${diasTreinoMes}/20</span></div><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100, diasTreinoMes * 5)}%;background:var(--co)"></i></div>${diasTreinoMes >= 20 ? '<p>Medalha do mês conquistada! 🏅</p>' : ''}</div>`;
  h += fraseHTML().replace('class="card frase"', 'class="frase2"');
  h += validadeHTML() + lemb + alertasHTML() + dupla;
  h += `<div class="card row"><button class="s" id="ini_sem" style="flex:1">📊 Relatório da semana</button><button class="s" id="ini_pesq" style="flex:1">⭐ Avaliar o app</button></div>`;
  h += `<details class="card"><summary><b>Como ganho pontos?</b></summary><ul><li>Refeição como planejado: 10 pontos cada</li><li>Meta de líquidos: 15</li><li>Treino: 20</li><li>Deitar até as 22h: 10</li><li>Registro emocional: 10</li><li>3 missões do dia: bônus de 15</li></ul><p class="mut">A meta é ${META_PONTOS} pontos por dia. Com ${MIN_SEQ} pontos o dia conta na sequência. A cada 7 dias seguidos você ganha 1 dia de folga (guarda até 2), que protege a sequência num dia ruim ou de viagem.</p></details>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => go(b.dataset.go)));
  const ag = $('#agComi'); if (ag) ag.onclick = async () => { try { await comerComoPlanejado(hoje, prox.key); toast('Registrado como planejado'); renderInicioV4(); } catch (e) { err(e); } };
  const af = $('#agFalar'); if (af) af.onclick = async () => { S.dia = hoje; await Promise.resolve(go('hoje')); setTimeout(() => { const v = $('#vozBtn'); if (v) v.click(); }, 600); };
  document.querySelectorAll('.meta-t')[1].onclick = () => go('treino');
  document.querySelectorAll('.msFeito').forEach((b) => (b.onclick = async () => { const m = await getDaily(hoje, 'missoes'); await setDaily(hoje, 'missoes', { ...m, [b.dataset.id]: true }); renderInicioV4(); }));
  $('#ini_sem').onclick = renderSemanal;
  $('#ini_pesq').onclick = renderPesquisa;
  const cb = $('#campBtn'); if (cb) cb.onclick = renderPesquisa;
  const sbn = $('#semBtn'); if (sbn) sbn.onclick = renderSemanal;
  ligarDupla();
  festas.forEach((f, i) => setTimeout(() => comemorar(f), 400 + i * 3700));
}
// atalho vindo da notificação "Bebi 1 copo"
async function tratarAtalhoBeber() {
  const u = new URL(location.href), ml = Number(u.searchParams.get('beber')), ir = u.searchParams.get('ir');
  if (ir) { history.replaceState(null, '', location.pathname); setTimeout(() => (typeof SECOES !== 'undefined' && SECOES.some((x) => x[0] === ir) ? abrirSecao(ir) : go(ir)), 900); return; }
  if (!ml) return;
  history.replaceState(null, '', location.pathname);
  try { await adicionarLiquido(hojeISO(), 'agua', ml); toast('1 copo de água registrado 💧'); } catch (e) { err(e); }
}
