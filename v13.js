// v13 — Fase 4: saúde integral. Check-up e consultas com prazos (Ministério da Saúde e INCA),
// caderneta de vacinas, contador de dias sem vícios e desafios de gastos. Gráficos de peso,
// pressão e glicose e o relatório para o médico já existem (Medidas e Relatório para o médico).
// O app não indica remédios nem doses: só lembra de conversar com o médico.

// Prazos conferidos em 01/01/2027:
// - Pressão: ao menos 1 vez por ano a partir dos 20 anos; 2 vezes por ano com pressão alta na família (gov.br/saude, Hipertensão).
// - Mamografia: mulheres de 50 a 69 anos, a cada 2 anos (INCA).
// - Colo do útero: teste DNA-HPV de 25 a 64 anos, a cada 5 anos se negativo (INCA, diretrizes 2025).
// - Intestino: teste imunoquímico de fezes (FIT), 50 a 75 anos sem sintomas (Ministério da Saúde, 2026); intervalo conforme o médico.
const CHECKUP = [
  { id: 'pressao', nome: 'Medir a pressão', meses: 12, idade: [20, 200], sexo: null, fonte: 'Ministério da Saúde', obs: 'Com pressão alta na família, 2 vezes por ano.' },
  { id: 'consulta', nome: 'Consulta de rotina na UBS ou com seu médico', meses: 12, idade: [18, 200], sexo: null, fonte: 'Atenção primária', obs: 'Leve o relatório do app.' },
  { id: 'glicemia', nome: 'Glicemia e colesterol (pedido médico)', meses: 12, idade: [35, 200], sexo: null, fonte: 'Conforme pedido médico', obs: 'A frequência depende do seu risco; combine com o médico.' },
  { id: 'dentista', nome: 'Dentista', meses: 12, idade: [0, 200], sexo: null, fonte: 'Saúde bucal', obs: '' },
  { id: 'olhos', nome: 'Exame de vista', meses: 24, idade: [40, 200], sexo: null, fonte: 'Oftalmologia', obs: 'Com diabetes, o exame de fundo de olho é anual.' },
  { id: 'mamografia', nome: 'Mamografia', meses: 24, idade: [50, 69], sexo: 'Feminino', fonte: 'INCA', obs: 'Mulheres de 50 a 69 anos, a cada 2 anos.' },
  { id: 'hpv', nome: 'Teste DNA-HPV (preventivo do colo do útero)', meses: 60, idade: [25, 64], sexo: 'Feminino', fonte: 'INCA', obs: 'Se der negativo, repetir em 5 anos. Onde ainda não há o teste, o Papanicolau continua válido.' },
  { id: 'fit', nome: 'Exame de sangue oculto nas fezes (FIT)', meses: 24, idade: [50, 75], sexo: null, fonte: 'Ministério da Saúde', obs: 'Para quem não tem sintomas. O intervalo é definido pelo médico.' }
];
const VACINAS = [
  ['influenza', 'Gripe (influenza)', 'Todo ano, na campanha'],
  ['dt', 'Difteria e tétano (dT)', 'Reforço a cada 10 anos'],
  ['hepb', 'Hepatite B', '3 doses, se não tomou'],
  ['covid', 'Covid-19', 'Conforme a campanha do ano'],
  ['febre_amarela', 'Febre amarela', 'Conforme a região'],
  ['pneumo', 'Pneumocócica', 'A partir dos 60 anos ou com doença crônica, conforme o médico'],
  ['herpes', 'Herpes-zóster', 'A partir dos 50 anos, conforme o médico']
];
const VICIOS = [['cigarro', 'Cigarro', '🚭'], ['alcool', 'Bebida alcoólica', '🍺'], ['refri', 'Refrigerante', '🥤'], ['doce', 'Doce todo dia', '🍬'], ['tela', 'Celular antes de dormir', '📱']];
const DESAFIOS_GASTOS = [
  ['delivery', 'Uma semana sem pedir comida', 7], ['marmita', '10 dias de marmita no trabalho', 10], ['lista', 'Um mês comprando só o que está na lista', 30],
  ['cafe', '15 dias sem café de padaria', 15], ['guardar', 'Guardar R$ 5 por dia durante 30 dias', 30]
];

function idadeSexo() {
  const a = (S.assess && (S.assess.answers || S.assess)) || {};
  const nasc = a.nascimento || S.profile.nascimento; let idade = null; if (nasc) idade = Math.floor((new Date() - new Date(nasc)) / (365.25 * 86400000));
  return { idade, sexo: a.sexo || S.profile.sexo || null };
}
function mesesEntre(a, b) { return (new Date(b) - new Date(a)) / (30.44 * 86400000); }
function checkupsDaPessoa() {
  const { idade, sexo } = idadeSexo();
  return CHECKUP.filter((c) => (idade == null || (idade >= c.idade[0] && idade <= c.idade[1])) && (!c.sexo || !sexo || c.sexo === sexo));
}
function statusCheckup(c, ult) {
  if (!ult) return ['cinza', 'Sem data registrada'];
  const prox = new Date(ult); prox.setMonth(prox.getMonth() + c.meses);
  const iso = prox.toISOString().slice(0, 10), faltam = mesesEntre(hojeISO(), iso);
  if (faltam < 0) return ['vermelho', 'Atrasado desde ' + iso.split('-').reverse().join('/')];
  if (faltam < 2) return ['amarelo', 'Vence em ' + iso.split('-').reverse().join('/')];
  return ['verde', 'Em dia até ' + iso.split('-').reverse().join('/')];
}
const COR13 = { verde: '#EAF3DE;color:#27500A', amarelo: '#FAEEDA;color:#633806', vermelho: '#FCEBEB;color:#791F1F', cinza: '#EFEFEF;color:#444' };

async function renderSaudeIntegral() {
  const cfg = S.profile.config || {}, ck = cfg.checkup || {}, vac = cfg.vacinas || {}, vic = cfg.vicios || {}, des = cfg.desafios || {};
  const { idade, sexo } = idadeSexo();
  const lista = checkupsDaPessoa();
  const chip = (cor, t) => `<span style="background:${COR13[cor]};border-radius:8px;padding:2px 8px;font-size:13px">${esc(t)}</span>`;
  const dias = (d) => Math.max(0, Math.floor((new Date(hojeISO()) - new Date(d)) / 86400000));
  $('#app').innerHTML = `<div class="card"><h2>🩺 Saúde por inteiro</h2><p class="mut">Lembretes de exames e consultas, vacinas, dias sem vícios e desafios de gastos.${idade == null ? ' Preencha a data de nascimento e o sexo na avaliação para a lista ficar certa para você.' : ` Lista para ${sexo ? sexo.toLowerCase() + ', ' : ''}${idade} anos.`}</p></div>
  <div class="card"><h2>1. Exames e consultas</h2>${lista.map((c) => { const [cor, t] = statusCheckup(c, ck[c.id]); return `<div class="v13it"><b>${esc(c.nome)}</b><div class="plan">A cada ${c.meses >= 12 ? c.meses / 12 + (c.meses === 12 ? ' ano' : ' anos') : c.meses + ' meses'} · ${esc(c.fonte)}${c.obs ? ' · ' + esc(c.obs) : ''}</div><div class="row" style="gap:6px;margin-top:4px;align-items:center">${chip(cor, t)}<label class="mut" style="font-size:13px">Último: <input type="date" class="ckData" data-id="${c.id}" value="${ck[c.id] || ''}" style="width:auto"></label></div></div>`; }).join('')}
  <div class="alert">Estes prazos valem para quem não tem sintomas. Se algo mudou no seu corpo, não espere: fale com seu médico.</div></div>
  <div class="card"><h2>2. Caderneta de vacinas</h2><p class="mut">Marque a data da última dose. Confira sempre na UBS o que está indicado para você.</p>${VACINAS.map(([k, n, q]) => `<div class="v13it"><b>${esc(n)}</b><div class="plan">${esc(q)}</div><input type="date" class="vacData" data-id="${k}" value="${vac[k] || ''}" style="width:auto;margin-top:4px"></div>`).join('')}</div>
  <div class="card"><h2>3. Dias sem…</h2><p class="mut">Escolha o hábito que quer largar e comece o contador.</p>${VICIOS.map(([k, n, e]) => vic[k] ? `<div class="it" style="grid-template-columns:1fr auto"><span><b>${e} ${esc(n)}</b><div class="plan">${dias(vic[k])} dias sem · desde ${vic[k].split('-').reverse().join('/')}</div></span><button class="s vicZera" data-id="${k}">Recomeçar</button></div>` : `<div class="it" style="grid-template-columns:1fr auto"><span>${e} ${esc(n)}</span><button class="s vicIni" data-id="${k}">Começar hoje</button></div>`).join('')}
  <div class="plan" style="margin-top:6px">Para parar de fumar, o SUS oferece tratamento gratuito: procure sua UBS ou ligue 136.</div></div>
  <div class="card"><h2>4. Desafios de gastos</h2>${DESAFIOS_GASTOS.map(([k, n, tot]) => { const d = des[k]; const feitos = d ? (d.feitos || 0) : 0; return `<div class="it" style="grid-template-columns:1fr auto"><span><b>${esc(n)}</b><div class="plan">${d ? `${feitos} de ${tot} dias${feitos >= tot ? ' · concluído 🏅' : ''}` : 'Não iniciado'}</div>${d ? `<div style="background:#eee;border-radius:6px;height:6px;margin-top:4px"><div style="background:var(--ac);height:6px;border-radius:6px;width:${Math.min(100, Math.round((feitos / tot) * 100))}%"></div></div>` : ''}</span>${d ? (feitos >= tot ? '' : `<button class="s desMais" data-id="${k}" ${d.ult === hojeISO() ? 'disabled' : ''}>${d.ult === hojeISO() ? 'Feito hoje' : '+1 dia'}</button>`) : `<button class="s desIni" data-id="${k}">Começar</button>`}</div>`; }).join('')}</div>
  <div class="card"><button class="b" id="v13Med" style="width:100%">📄 Relatório para levar ao médico</button><button class="s" id="v13Medidas" style="width:100%;margin-top:6px">📈 Gráficos de peso, pressão e glicose</button></div>`;
  const re = () => renderSaudeIntegral();
  const set = (chave, obj) => saveConfig({ [chave]: obj }).then(re).catch(err);
  document.querySelectorAll('.ckData').forEach((i) => (i.onchange = () => set('checkup', { ...ck, [i.dataset.id]: i.value || undefined })));
  document.querySelectorAll('.vacData').forEach((i) => (i.onchange = () => set('vacinas', { ...vac, [i.dataset.id]: i.value || undefined })));
  document.querySelectorAll('.vicIni,.vicZera').forEach((b) => (b.onclick = () => set('vicios', { ...vic, [b.dataset.id]: hojeISO() })));
  document.querySelectorAll('.desIni').forEach((b) => (b.onclick = () => set('desafios', { ...des, [b.dataset.id]: { ini: hojeISO(), feitos: 0 } })));
  document.querySelectorAll('.desMais').forEach((b) => (b.onclick = () => { const d = des[b.dataset.id]; set('desafios', { ...des, [b.dataset.id]: { ...d, feitos: (d.feitos || 0) + 1, ult: hojeISO() } }); }));
  $('#v13Med').onclick = () => go('medico');
  $('#v13Medidas').onclick = () => go('medidas');
}
window.renderSaudeIntegral = renderSaudeIntegral;

// Aviso no Início quando há exame atrasado
function checkupAtrasadoHTML() {
  const ck = (S.profile.config || {}).checkup || {};
  const atr = checkupsDaPessoa().filter((c) => ck[c.id] && statusCheckup(c, ck[c.id])[0] === 'vermelho');
  return atr.length ? `<div class="alert" id="v13Atr">🩺 ${atr.length === 1 ? 'Exame atrasado: ' + esc(atr[0].nome) : atr.length + ' exames atrasados'}. <a href="#" id="v13AtrL">Ver</a></div>` : '';
}
const _renderInicioV13 = renderInicioV4;
renderInicioV4 = async function (...a) {
  const r = await _renderInicioV13.apply(this, a);
  if (!$('#v13Atr')) { const h = checkupAtrasadoHTML(); if (h) { const alvo = $('#v13'); if (alvo) alvo.insertAdjacentHTML('afterend', h); else $('#app').insertAdjacentHTML('afterbegin', h); const l = $('#v13AtrL'); if (l) l.onclick = (e) => { e.preventDefault(); renderSaudeIntegral(); }; } }
  return r;
};
// Mais: atalho
const _renderMaisV13 = renderMais;
renderMais = async function (...a) {
  const r = await _renderMaisV13.apply(this, a);
  if (!$('#v13MaisS')) { const ref = $('#v12MaisCart'); const h = '<button class="s" id="v13MaisS" style="width:100%;margin-bottom:8px">🩺 Saúde por inteiro: exames, vacinas, vícios e gastos</button>'; if (ref) ref.insertAdjacentHTML('afterend', h); else $('#app').insertAdjacentHTML('afterbegin', h); $('#v13MaisS').onclick = renderSaudeIntegral; }
  return r;
};
// Relatório para o médico: acrescenta exames e vacinas
const _renderMedicoV13 = renderMedico;
renderMedico = async function (...a) {
  const r = await _renderMedicoV13.apply(this, a);
  const cfg = S.profile.config || {}, ck = cfg.checkup || {}, vac = cfg.vacinas || {};
  const br = (d) => (d ? d.split('-').reverse().join('/') : '—');
  $('#app').insertAdjacentHTML('beforeend', `<div class="card"><h2>Exames de rotina e vacinas</h2>${checkupsDaPessoa().map((c) => `<div>${esc(c.nome)}: último ${br(ck[c.id])} · ${esc(statusCheckup(c, ck[c.id])[1])}</div>`).join('')}<hr>${VACINAS.filter(([k]) => vac[k]).map(([k, n]) => `<div>${esc(n)}: ${br(vac[k])}</div>`).join('') || '<div class="mut">Nenhuma vacina registrada.</div>'}</div>`);
  return r;
};

(() => { const st = document.createElement('style'); st.textContent = '.v13it{padding:10px 0;border-bottom:1px solid #eee}.v13it input[type=date]{max-width:170px}'; document.head.appendChild(st); })();
