// v14 — Fase 5: facilidades. Porções caseiras (colher, xícara, concha, fatia → gramas),
// leitor de código de barras (câmera + Open Food Facts), modo sem internet (cache no
// service worker + fila de registros) e integração com o Cupom, uai! (enviar a lista de
// compras e trazer os preços reais dos cupons).

// ---------- 1. PORÇÕES CASEIRAS ----------
window.PORCOES = [
  ['Colher de sopa', 15], ['Colher de sopa cheia', 25], ['Colher de chá', 5], ['Colher de servir', 45], ['Concha média', 130],
  ['Xícara (chá)', 160], ['Copo americano (190 ml)', 190], ['Copo grande (300 ml)', 300], ['Fatia fina', 15], ['Fatia média', 30],
  ['Unidade pequena', 70], ['Unidade média', 120], ['Unidade grande', 180], ['Punhado (castanhas)', 30], ['Prato de sobremesa cheio (salada)', 60], ['Pedaço de carne (palma da mão)', 100]
];
window.addEventListener('load', () => {
const _dialogoExtraV14 = dialogoExtra;
dialogoExtra = function (...a) {
  const r = _dialogoExtraV14.apply(this, a);
  const q = $('#x_qtd');
  if (q && !$('#x_porc')) {
    q.closest('.row').insertAdjacentHTML('afterend', `<div style="margin-top:6px"><div class="mut">Não sabe o peso? Escolha a medida caseira</div><div class="row" style="gap:6px"><select id="x_porc" style="flex:2"><option value="">— medida caseira —</option>${window.PORCOES.map(([n, g]) => `<option value="${g}">${esc(n)} (~${g} g)</option>`).join('')}</select><input type="number" id="x_porcN" value="1" min="0.5" step="0.5" style="flex:1" aria-label="Quantas medidas"></div></div>`);
    const calc = () => { const g = Number($('#x_porc').value); if (!g) return; q.value = Math.round(g * (Number($('#x_porcN').value) || 1)); const u = $('#x_un'); if (u) u.value = /copo|concha/i.test($('#x_porc').selectedOptions[0].text) ? 'ml' : 'g'; };
    $('#x_porc').onchange = calc; $('#x_porcN').oninput = calc;
  }
  return r;
};
});

// ---------- 2. CÓDIGO DE BARRAS ----------
async function buscarProduto(ean) {
  const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(ean)}.json?fields=product_name,brands,nutriments,nutriscore_grade,serving_size`);
  const j = await r.json(); if (j.status !== 1) return null;
  const n = j.product.nutriments || {};
  return { nome: [j.product.product_name, j.product.brands].filter(Boolean).join(' · ') || 'Produto ' + ean, porcao: j.product.serving_size || '', kcal: n['energy-kcal_100g'], acucar: n.sugars_100g, sodio: n.sodium_100g != null ? n.sodium_100g * 1000 : null, prot: n.proteins_100g, gord: n.fat_100g, fibra: n.fiber_100g };
}
function alertasRotulo(p) {
  const al = [];
  if (p.acucar >= 15) al.push('Muito açúcar (' + Math.round(p.acucar) + ' g em 100 g).');
  if (p.sodio >= 600) al.push('Muito sódio (' + Math.round(p.sodio) + ' mg em 100 g).');
  if (p.gord >= 20) al.push('Muita gordura (' + Math.round(p.gord) + ' g em 100 g).');
  return al;
}
async function renderCodigoBarras() {
  $('#app').innerHTML = `<div class="card"><h2>📷 Ler código de barras</h2><p class="mut">Aponte a câmera para o código do produto, ou digite os números.</p>
    <video id="cbVid" playsinline muted style="width:100%;border-radius:12px;background:#000;display:none"></video>
    <div class="row" style="gap:6px;margin-top:8px"><button class="b" id="cbCam">Abrir câmera</button><input id="cbNum" inputmode="numeric" placeholder="7891000…" style="flex:1"><button class="s" id="cbBusca">Buscar</button></div>
    <div id="cbErro" class="mut" aria-live="polite"></div></div><div id="cbRes"></div>`;
  let stream = null, parar = false;
  const mostrar = async (ean) => {
    parar = true; if (stream) stream.getTracks().forEach((t) => t.stop());
    $('#cbRes').innerHTML = '<div class="card">Buscando…</div>';
    try {
      const p = await buscarProduto(ean);
      if (!p) { $('#cbRes').innerHTML = '<div class="card">Produto não encontrado. Registre pelo nome em Registrar › Comi outra coisa.</div>'; return; }
      const al = alertasRotulo(p), v = (x, u) => (x == null ? '—' : (Math.round(x * 10) / 10).toString().replace('.', ',') + ' ' + u);
      $('#cbRes').innerHTML = `<div class="card"><h2>${esc(p.nome)}</h2>${p.porcao ? `<div class="mut">Porção: ${esc(p.porcao)}</div>` : ''}
        <div class="it">Em 100 g: ${v(p.kcal, 'kcal')} · proteína ${v(p.prot, 'g')} · açúcar ${v(p.acucar, 'g')} · gordura ${v(p.gord, 'g')} · fibra ${v(p.fibra, 'g')} · sódio ${v(p.sodio, 'mg')}</div>
        ${al.length ? `<div class="alert">${al.map(esc).join('<br>')}</div>` : '<div class="alert ok">Sem excesso de açúcar, sódio ou gordura.</div>'}
        <div class="row" style="gap:6px;margin-top:8px"><input type="number" id="cbG" value="100" style="flex:1" aria-label="Gramas"><span>g</span><select id="cbMeal" style="flex:2">${D.REFEICOES.map((r) => `<option value="${r.key}">${esc(r.nome)}</option>`).join('')}</select></div>
        <button class="b" id="cbAdd" style="width:100%;margin-top:6px">Registrar que comi</button><div class="plan" style="margin-top:6px">Dados do Open Food Facts, base aberta e colaborativa.</div></div>`;
      $('#cbAdd').onclick = async () => { const { error } = await sb.from('meal_logs').insert({ user_id: S.user.id, dia: hojeISO(), meal: $('#cbMeal').value, tipo: 'extra', alimento: p.nome, qtd: Number($('#cbG').value) || 100, unidade: 'g' }); if (error) return err(error); toast('Registrado'); go('inicio'); };
    } catch (e) { $('#cbRes').innerHTML = '<div class="card">Sem internet para buscar o produto agora. Tente de novo mais tarde.</div>'; }
  };
  $('#cbBusca').onclick = () => { const n = $('#cbNum').value.replace(/\D/g, ''); if (n.length < 8) { $('#cbErro').textContent = 'Digite os números do código (8 a 14).'; return; } $('#cbErro').textContent = ''; mostrar(n); };
  $('#cbNum').oninput = () => ($('#cbErro').textContent = '');
  $('#cbCam').onclick = async () => {
    if (!('BarcodeDetector' in window)) { $('#cbErro').textContent = 'Este navegador não lê códigos pela câmera. Digite os números.'; return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      const vid = $('#cbVid'); vid.srcObject = stream; vid.style.display = 'block'; await vid.play();
      const det = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
      parar = false;
      const loop = async () => { if (parar || !document.body.contains(vid)) { stream.getTracks().forEach((t) => t.stop()); return; } try { const c = await det.detect(vid); if (c[0]) return mostrar(c[0].rawValue); } catch (e) {} requestAnimationFrame(loop); };
      loop();
    } catch (e) { $('#cbErro').textContent = 'Não foi possível abrir a câmera. Permita o acesso ou digite os números.'; }
  };
}
window.renderCodigoBarras = renderCodigoBarras;

// ---------- 3. MODO SEM INTERNET ----------
// O service worker guarda as telas e os arquivos do app; registros feitos sem internet
// ficam numa fila local e são enviados quando a conexão volta.
const FILA_OFF = 'sr_fila_offline';
function filaLer() { try { return JSON.parse(localStorage.getItem(FILA_OFF) || '[]'); } catch (e) { return []; } }
function filaGravar(f) { try { localStorage.setItem(FILA_OFF, JSON.stringify(f)); } catch (e) {} }
async function filaEnviar() {
  const f = filaLer(); if (!f.length || !navigator.onLine) return;
  const resto = [];
  for (const it of f) { try { const { error } = await sb.from(it.t).insert(it.d); if (error) resto.push(it); } catch (e) { resto.push(it); } }
  filaGravar(resto);
  if (f.length > resto.length) toast(`${f.length - resto.length} registro(s) feitos sem internet foram enviados.`);
}
window.addEventListener('load', () => {
  // intercepta inserts em meal_logs e daily_logs quando está sem internet
  if (typeof sb === 'undefined' || !sb.from) return;
  const from0 = sb.from.bind(sb);
  sb.from = (tab) => {
    const q = from0(tab);
    if (!['meal_logs', 'daily_logs'].includes(tab)) return q;
    const ins0 = q.insert && q.insert.bind(q);
    if (ins0) q.insert = (d, ...r) => {
      if (navigator.onLine) return ins0(d, ...r);
      const f = filaLer(); f.push({ t: tab, d }); filaGravar(f); toast('Sem internet: registro guardado e será enviado depois.');
      const ok = Promise.resolve({ data: null, error: null }); ok.select = () => ({ single: () => ok }); return ok;
    };
    return q;
  };
  window.addEventListener('online', filaEnviar);
  setTimeout(filaEnviar, 3000);
  const aviso = () => { let b = document.getElementById('v14Off'); if (!navigator.onLine) { if (!b) { b = document.createElement('div'); b.id = 'v14Off'; b.textContent = 'Sem internet: você pode continuar anotando.'; b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:50;background:#FAEEDA;color:#633806;text-align:center;font-size:14px;padding:4px'; document.body.appendChild(b); } } else if (b) b.remove(); };
  window.addEventListener('online', aviso); window.addEventListener('offline', aviso); aviso();
});

// ---------- 4. INTEGRAÇÃO COM O CUPOM, UAI! ----------
async function listaComprasTexto() {
  const itens = [...document.querySelectorAll('#app .c_tenho')].filter((c) => !c.checked).map((c) => { const row = c.closest('.it, tr, label, div'); return row ? row.innerText.replace(/\s+/g, ' ').trim() : ''; }).filter(Boolean);
  return itens.length ? itens : [...document.querySelectorAll('#app .it')].map((e) => e.innerText.replace(/\s+/g, ' ').trim()).slice(0, 80);
}
function importarPrecos(txt) {
  // Aceita linhas "Nome do produto; 12,90; kg" ou "Nome R$ 12,90/kg" (exportadas pelo Cupom, uai!)
  const A = window.ALIMENTOS, precos = { ...((S.profile.config || {}).precos || {}) }; let n = 0;
  txt.split('\n').forEach((l) => {
    const m = l.match(/^(.+?)[;\t|]\s*R?\$?\s*([\d.,]+)/) || l.match(/^(.+?)\s+R\$\s*([\d.,]+)/); if (!m) return;
    const nome = m[1].toLowerCase(), v = Number(m[2].replace(/\./g, '').replace(',', '.')); if (!v) return;
    const k = Object.keys(A).find((x) => nome.includes(A[x].nome.toLowerCase().split(/[ ,(]/)[0])); if (k) { precos[k] = v; n++; }
  });
  return { precos, n };
}
const _renderComprasV14 = renderCompras;
renderCompras = async function (...a) {
  const r = await _renderComprasV14.apply(this, a);
  if (!$('#v14Cupom')) {
    $('#app').insertAdjacentHTML('beforeend', `<div class="card" id="v14Cupom"><h2>🧾 Cupom, uai!</h2><p class="mut">Envie esta lista para o app Cupom, uai! e traga de volta os preços reais das suas compras.</p>
      <button class="b" id="v14Env" style="width:100%">Enviar lista para o Cupom, uai!</button>
      <details style="margin-top:8px"><summary>Trazer preços do Cupom, uai!</summary><p class="mut">No Cupom, uai!, toque em "Compartilhar preços" e cole aqui.</p><textarea id="v14Txt" rows="5" style="width:100%" placeholder="Tomate; 7,99; kg"></textarea><div id="v14Err" class="mut" aria-live="polite"></div><button class="s" id="v14Imp" style="width:100%;margin-top:6px">Usar estes preços</button></details></div>`);
    $('#v14Env').onclick = async () => {
      const itens = await listaComprasTexto(), texto = 'Lista de compras — Saúde e Rotina\n' + itens.map((i) => '• ' + i).join('\n');
      try { if (navigator.share) await navigator.share({ title: 'Lista de compras', text: texto }); else { await navigator.clipboard.writeText(texto); toast('Lista copiada. Cole no Cupom, uai!'); } } catch (e) {}
    };
    $('#v14Txt').oninput = () => ($('#v14Err').textContent = '');
    $('#v14Imp').onclick = async () => { const t = $('#v14Txt').value.trim(); if (!t) { $('#v14Err').textContent = 'Cole os preços primeiro.'; return; } const { precos, n } = importarPrecos(t); if (!n) { $('#v14Err').textContent = 'Não reconheci nenhum produto. Use uma linha por produto: nome; preço.'; return; } await saveConfig({ precos }); toast(`${n} preço(s) atualizados`); renderCompras(); };
  }
  return r;
};

// ---------- 5. ATALHOS ----------
const _renderMaisV14 = renderMais;
renderMais = async function (...a) {
  const r = await _renderMaisV14.apply(this, a);
  if (!$('#v14MaisCb')) { const ref = $('#v13MaisS') || $('#v12MaisCart'); const h = '<button class="s" id="v14MaisCb" style="width:100%;margin-bottom:8px">📷 Ler código de barras de um produto</button>'; if (ref) ref.insertAdjacentHTML('afterend', h); else $('#app').insertAdjacentHTML('afterbegin', h); $('#v14MaisCb').onclick = renderCodigoBarras; }
  return r;
};
