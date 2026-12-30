// v9.js — 2.17: avisos ligados, cobrança do que faltou anotar, balanço do dia e da semana
const REF_PRINC = () => D.REFEICOES.filter((r) => r.key !== 'ceia');
// situação de uma refeição num dia: feita, trocada, pulada, falta (sem registro) ou null (não planejada)
function statusRef(H, dia, key) {
  const wd = weekday(dia), its = H.itens.filter((i) => i.weekday === wd && i.meal === key);
  if (!its.length) return null;
  const ls = (H.porDia[dia]?.ml || []).filter((l) => l.meal === key);
  if (!ls.length) return 'falta';
  if (ls.some((l) => l.tipo === 'pulou')) return 'pulada';
  if (ls.some((l) => l.tipo === 'troca')) return 'trocada';
  return 'feita';
}
const COR_ST = { feita: '#16a34a', trocada: '#eab308', pulada: '#dc2626', falta: '#cbd5e1' };
const NOME_ST = { feita: 'feita', trocada: 'trocada', pulada: 'pulada', falta: 'sem registro' };
const horaRef = (r) => { const [h, m] = (r.hora || '12:00').split(':').map(Number); return h * 60 + m; };

async function avisosLigadosAqui() {
  if (!('serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window)) return 'sem';
  try { const reg = await navigator.serviceWorker.getRegistration('sw.js') || await navigator.serviceWorker.register('sw.js'); const s = await reg.pushManager.getSubscription(); return s ? 'sim' : 'nao'; } catch (e) { return 'nao'; }
}
function faltouHTML(H) {
  const hoje = hojeISO(), agora = new Date().getHours() * 60 + new Date().getMinutes(), linhas = [];
  for (let i = 0; i <= 6; i++) {
    const dia = addDias(hoje, -i);
    REF_PRINC().forEach((r) => { if (i === 0 && agora < horaRef(r) + 60) return; if (statusRef(H, dia, r.key) === 'falta') linhas.push({ dia, r }); });
  }
  if (!linhas.length) return '';
  const fmt = (d) => (d === hoje ? 'Hoje' : d === addDias(hoje, -1) ? 'Ontem' : new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }));
  return `<div class="card" id="faltouCard" style="border:2px solid var(--co)"><h2>📝 Faltou anotar (${linhas.length})</h2><p class="mut">Complete com um toque. Sem registro, o balanço fica incompleto.</p>
    ${linhas.slice(0, 8).map(({ dia, r }) => `<div class="it" style="grid-template-columns:1fr;padding:6px 0"><div><b>${fmt(dia)} · ${esc(r.nome)}</b></div>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px"><button class="b fComi" data-d="${dia}" data-m="${r.key}">✔ Comi como planejado</button><button class="s fPulei" data-d="${dia}" data-m="${r.key}">Pulei</button><button class="s fAbrir" data-d="${dia}">Anotar diferente</button></div></div>`).join('')}
    ${linhas.length > 8 ? `<p class="mut">E mais ${linhas.length - 8}.</p>` : ''}</div>`;
}
function ligarFaltou() {
  document.querySelectorAll('.fComi').forEach((b) => (b.onclick = async () => { try { await comerComoPlanejado(b.dataset.d, b.dataset.m); toast('Anotado'); renderInicioV4(); } catch (e) { err(e); } }));
  document.querySelectorAll('.fPulei').forEach((b) => (b.onclick = async () => { const { error } = await sb.from('meal_logs').insert({ user_id: S.user.id, dia: b.dataset.d, meal: b.dataset.m, tipo: 'pulou', alimento: 'Pulei esta refeição', qtd: 0 }); if (error) return err(error); toast('Anotado como pulada'); renderInicioV4(); }));
  document.querySelectorAll('.fAbrir').forEach((b) => (b.onclick = () => { S.dia = b.dataset.d; abrirSecao('refeicoes'); }));
}
async function balancoDiaHTML(H, dia) {
  const st = REF_PRINC().map((r) => [r, statusRef(H, dia, r.key)]).filter((x) => x[1]);
  if (!st.length) return '';
  const n = (k) => st.filter((x) => x[1] === k).length;
  let nut = null, M = null;
  try { nut = (await nutrientesDoDia(dia, 'comido')).tot; M = metasNutrientes(S.assess?.answers || {}, []).m; } catch (e) {}
  const x = H.porDia[dia] || { dl: {} }, liq = resumoLiquidos(x.dl.liquidos, x.dl.agua, false);
  const acuc = (liq.itens || []).filter((i) => typeof ehSuco === 'function' && ehSuco(i[0])).reduce((a, i) => a + acucarSuco(i[0], i[1], i[3]), 0);
  const barra = (lbl, v, meta, inv) => { if (!meta) return ''; const p = Math.round((v / meta) * 100), cor = inv ? (p > 100 ? '#dc2626' : '#16a34a') : p >= 85 ? '#16a34a' : p >= 50 ? '#eab308' : '#dc2626';
    return `<div style="margin:4px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>${lbl}</span><span class="mut">${Math.round(v)} de ${Math.round(meta)} (${p}%)</span></div><div style="height:6px;background:#eef2f1;border-radius:4px"><div style="height:6px;width:${Math.min(100, p)}%;background:${cor};border-radius:4px"></div></div></div>`; };
  const dicas = [];
  if (n('falta')) dicas.push(`anote ${n('falta') > 1 ? 'as refeições' : 'a refeição'} que ficou sem registro`);
  if (n('pulada')) dicas.push('evite pular refeições: deixe um lanche pronto');
  if (nut && M && nut.prot < M.prot * 0.7 && n('feita') + n('trocada') >= 2) dicas.push('reforce a proteína (ovo, frango, peixe)');
  if (nut && M && nut.na > M.na) dicas.push('use menos sal e evite embutidos');
  if (liq.total < META_ML * 0.7 && dia === hojeISO()) dicas.push('beba mais água até o fim do dia');
  if (acuc > (diabL0() ? 25 : 50)) dicas.push('troque o suco por água ou fruta inteira');
  const temNut = nut && (n('feita') + n('trocada')) > 0;
  return `<div class="card" id="balancoDia"><h2>📊 Balanço ${dia === hojeISO() ? 'de hoje' : 'do dia'}</h2>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${st.map(([r, s]) => `<span style="background:${COR_ST[s]}22;border:1px solid ${COR_ST[s]};border-radius:14px;padding:3px 10px;font-size:13px">${esc(r.nome)}: ${NOME_ST[s]}</span>`).join('')}</div>
    ${temNut ? barra('Proteína (g)', nut.prot, M.prot) + barra('Calorias', nut.kcal, M.kcal) + barra('Carboidrato (g)', nut.carb, M.carb, true) + barra('Gordura (g)', nut.gord, M.gord, true) + barra('Sal / sódio (mg)', nut.na, M.na, true) : '<p class="mut">Os números de nutrientes aparecem quando houver refeições anotadas.</p>'}
    ${barra('Líquidos (ml)', liq.total, META_ML)}
    ${acuc ? `<div class="mut">Açúcar dos sucos: cerca de ${Math.round(acuc)} g</div>` : ''}
    <div style="background:#E1F5EE;color:#085041;border-radius:10px;padding:10px;margin-top:8px"><b>${dicas.length ? 'Para melhorar' : 'Muito bem!'}</b><br>${dicas.length ? dicas.slice(0, 3).map((d) => '• ' + d.charAt(0).toUpperCase() + d.slice(1) + '.').join('<br>') : 'Dia equilibrado. Continue assim amanhã.'}</div></div>`;
}
function atalhosLiqHTML(H) {
  const cont = {};
  Object.values(H.porDia).forEach((x) => (x.dl.liquidos?.itens || []).forEach((i) => { const k = i[0] + '|' + i[1] + '|' + (i[3] || ''); cont[k] = (cont[k] || 0) + 1; }));
  let top = Object.entries(cont).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k.split('|'));
  if (top.length < 3) [['agua', '250', ''], ['agua', '500', ''], ['cha', '250', '']].forEach((d) => { if (top.length < 3 && !top.some((t) => t[0] === d[0] && t[1] === d[1])) top.push(d); });
  return `<div class="card"><div class="mut">💧 Bebi agora</div><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">${top.map(([t, ml, f]) => `<button class="b atLiq" data-t="${t}" data-ml="${ml}" data-f="${f}">${esc(nomeLiq(t, f || null))} ${ml} ml</button>`).join('')}</div></div>`;
}
const _renderInicioV9 = renderInicioV4;
renderInicioV4 = async function (...a) {
  const r = await _renderInicioV9.apply(this, a);
  if ($('#v9Topo')) return r;
  const H = await carregarHistorico(35), hoje = hojeISO();
  const av = await avisosLigadosAqui();
  let topo = '<div id="v9Topo"></div>';
  if (av !== 'sim') topo += `<div class="alert" style="border:2px solid var(--co)"><b>🔕 Os avisos estão desligados neste aparelho.</b><br>Sem eles, o app não lembra a água, as refeições e o que faltou anotar.${av === 'sem' ? '<br>No iPhone: abra no Safari, toque em Compartilhar › Adicionar à Tela de Início e abra pelo ícone. Depois volte aqui.' : ''}<div style="margin-top:8px"><button class="b" id="ligarAvisos">Ligar avisos</button></div></div>`;
  topo += faltouHTML(H) + atalhosLiqHTML(H) + await balancoDiaHTML(H, hoje);
  const ag = document.querySelector('.agora');
  if (ag) ag.insertAdjacentHTML('afterend', topo); else $('#app').insertAdjacentHTML('afterbegin', topo);
  const la = $('#ligarAvisos'); if (la) la.onclick = () => go('lembretes');
  ligarFaltou();
  document.querySelectorAll('.atLiq').forEach((b) => (b.onclick = async () => { try { await adicionarLiquido(hoje, b.dataset.t, Number(b.dataset.ml), b.dataset.f || null); toast('Registrado'); renderInicioV4(); } catch (e) { err(e); } }));
  return r;
};

// balanço da semana no Relatório
async function balancoSemanaHTML() {
  const H = await carregarHistorico(21), hoje = hojeISO();
  const dias = (ini) => Array.from({ length: 7 }, (_, i) => addDias(hoje, -ini - 6 + i));
  const resumo = (ds) => { const c = { feita: 0, trocada: 0, pulada: 0, falta: 0 }, porRef = {}, completos = ds.filter((d) => { const st = REF_PRINC().map((r) => statusRef(H, d, r.key)).filter(Boolean); st.forEach((s, k) => { c[s]++; }); return st.length && st.every((s) => s === 'feita' || s === 'trocada'); }).length;
    ds.forEach((d) => REF_PRINC().forEach((r) => { const s = statusRef(H, d, r.key); if (s === 'pulada' || s === 'falta') porRef[r.nome] = (porRef[r.nome] || 0) + 1; }));
    return { c, completos, porRef }; };
  const A = resumo(dias(0)), B = resumo(dias(7));
  const trocas = {}; dias(0).forEach((d) => (H.porDia[d]?.ml || []).filter((l) => l.tipo === 'troca').forEach((l) => { const n = (l.alimento || '').replace(/ \(no lugar de.*$/, ''); trocas[n] = (trocas[n] || 0) + 1; }));
  const maisPulada = Object.entries(A.porRef).sort((a, b) => b[1] - a[1])[0];
  const topTrocas = Object.entries(trocas).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const metas = [];
  if (maisPulada) metas.push(`Não deixar o ${maisPulada[0]} sem registro (faltou ${maisPulada[1]}x)`);
  if (A.c.falta > 3) metas.push('Anotar cada refeição logo depois de comer');
  if (A.completos < 5) metas.push(`Chegar a ${Math.min(7, A.completos + 2)} dias completos`);
  if (topTrocas.length && topTrocas[0][1] >= 3) metas.push(`Rever o plano: "${topTrocas[0][0]}" entrou ${topTrocas[0][1]} vezes como troca`);
  if (!metas.length) metas.push('Manter o ritmo: semana excelente');
  const grade = `<div style="display:grid;grid-template-columns:70px repeat(7,1fr);gap:3px;font-size:12px;align-items:center">
    <span></span>${dias(0).map((d) => `<span style="text-align:center" class="mut">${new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short' }).slice(0, 3)}</span>`).join('')}
    ${REF_PRINC().map((r) => `<span>${esc(r.nome.replace(' da manhã', '').replace('Lanche da ', ''))}</span>${dias(0).map((d) => { const s = statusRef(H, d, r.key); return `<span title="${s ? NOME_ST[s] : 'não planejada'}" style="height:22px;border-radius:5px;background:${s ? COR_ST[s] : 'transparent'};${s ? '' : 'border:1px dashed #ddd'}"></span>`; }).join('')}`).join('')}</div>
    <div class="mut" style="margin-top:6px">🟩 feita · 🟨 trocada · 🟥 pulada · ⬜ sem registro</div>`;
  const dif = A.completos - B.completos;
  return `<div class="card" id="balSemana"><h2>📅 Balanço da semana</h2>${grade}
    <div style="margin-top:10px">• Dias completos: <b>${A.completos} de 7</b> ${dif > 0 ? `(+${dif} que a semana anterior)` : dif < 0 ? `(${dif} que a semana anterior)` : '(igual à semana anterior)'}<br>
    • Refeições: ${A.c.feita} feitas, ${A.c.trocada} trocadas, ${A.c.pulada} puladas, ${A.c.falta} sem registro<br>
    ${maisPulada ? `• Mais deixada de lado: <b>${esc(maisPulada[0])}</b> (${maisPulada[1]}x)<br>` : ''}
    ${topTrocas.length ? `• Trocas mais comuns: ${topTrocas.map(([n, q]) => `${esc(n)} (${q}x)`).join(', ')}` : '• Nenhuma troca na semana'}</div>
    <div style="background:#E1F5EE;color:#085041;border-radius:10px;padding:10px;margin-top:8px"><b>Metas para a próxima semana</b><br>${metas.slice(0, 3).map((m) => '• ' + esc(m)).join('<br>')}</div></div>`;
}
// renderRelatorio fica em app.js (carrega por último): o menu chama esta versão
async function renderRelatorioV9(...a) {
  const r = await renderRelatorio(...a);
  if (!$('#balSemana')) $('#app').insertAdjacentHTML('afterbegin', await balancoSemanaHTML());
  return r;
}
