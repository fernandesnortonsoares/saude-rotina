// v15 — Nova tela de abertura (versão 2.19): topo verde com saudação e dias seguidos,
// cartão com anel de pontos, Broto em balão, cartão "Agora", atalhos coloridos,
// "coisas para resolver" numa tela própria e o resto do dia recolhido em "Ver mais do dia".
// Nada foi removido: os blocos antigos são só movidos de lugar (com seus botões funcionando).

(() => {
  const st = document.createElement('style');
  st.textContent = `
  #app.v15{padding-top:0}
  .v15hero{background:#0F6E56;color:#E1F5EE;margin:-12px -12px 0;padding:18px 20px 64px;border-radius:0 0 28px 28px}
  .v15hero .l1{display:flex;justify-content:space-between;align-items:center;font-size:14px}
  .v15hero .fogo{background:#085041;border-radius:20px;padding:4px 12px;font-weight:700}
  .v15hero h1{font-size:28px;margin:12px 0 2px;color:#fff;font-weight:800}
  .v15hero .sub{color:#9FE1CB;font-size:15px}
  .v15ring{margin:-50px 4px 12px;background:#fff;border-radius:22px;padding:16px;display:flex;gap:16px;align-items:center;box-shadow:0 6px 20px rgba(4,52,44,.12)}
  .v15ring .dados{font-size:14px;color:#444;line-height:2}.v15ring .dados b{color:#04342C}
  .v15broto{display:flex;gap:10px;align-items:flex-start;margin:0 4px 12px}
  .v15broto .bal{background:#fff;border-radius:16px 16px 16px 4px;padding:10px 14px;font-size:14px;color:#2C2C2C;box-shadow:0 2px 8px rgba(0,0,0,.05)}
  #app.v15 .agora{border-radius:22px}
  .v15atal{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
  .v15atal button{border:0;border-radius:18px;padding:14px;text-align:left;font-size:15px;font-weight:700;cursor:pointer}
  .v15atal button small{display:block;font-weight:400;font-size:13px;margin-top:2px}
  .v15pend{width:100%;background:#fff;border:0;border-radius:18px;padding:14px 16px;display:flex;justify-content:space-between;font-size:15px;color:#2C2C2C;box-shadow:0 2px 8px rgba(0,0,0,.05);cursor:pointer}
  .v15pend b{color:#0F6E56}
  .v15chips{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
  .v15chips button{background:#fff;border:0;border-radius:20px;padding:8px 12px;font-size:13px;color:#444;box-shadow:0 1px 4px rgba(0,0,0,.06);cursor:pointer}
  details.v15mais>summary{list-style:none;text-align:center;color:#0F6E56;font-weight:700;padding:12px;cursor:pointer}
  @media (prefers-color-scheme:dark){.v15ring,.v15broto .bal,.v15pend,.v15chips button{background:#16211e;color:#e6efec}.v15ring .dados,.v15chips button{color:#c9d6d2}.v15ring .dados b{color:#9FE1CB}}`;
  document.head.appendChild(st);
})();

function v15Anel(p, meta) {
  const r = 40, c = 2 * Math.PI * r, f = Math.min(1, p / meta);
  return `<svg width="100" height="100" viewBox="0 0 100 100" role="img" aria-label="${p} de ${meta} pontos"><circle cx="50" cy="50" r="${r}" fill="none" stroke="#E1F5EE" stroke-width="11"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="${f >= 1 ? '#EF9F27' : '#1D9E75'}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - f)).toFixed(1)}" transform="rotate(-90 50 50)" style="transition:stroke-dashoffset .8s"/><text x="50" y="50" text-anchor="middle" font-size="24" font-weight="800" fill="#04342C">${p}</text><text x="50" y="66" text-anchor="middle" font-size="11" fill="#5E5E5E">de ${meta} pts</text></svg>`;
}
function v15DataLonga() {
  const s = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function v15Fala(A, SQ, sub) {
  let f = typeof brotoFala === 'function' ? brotoFala(A, SQ) : '';
  if (!f || f === sub || /^Faltam \d+ refei/.test(f)) { const L = typeof licaoDoDia === 'function' ? licaoDoDia(hojeISO()) : null; f = L ? 'Dica de hoje: ' + L[1] : 'Cada escolha boa conta. Vamos juntos!'; }
  return f;
}
const _renderInicioV15 = renderInicioV4;
renderInicioV4 = async function (...a) {
  const r = await _renderInicioV15.apply(this, a);
  const app = $('#app');
  if (!app || app.querySelector('.v15hero')) return r;
  try {
    const H = await carregarHistorico(60), hoje = hojeISO(), cfg = S.profile.config || {};
    const A = avaliarDia(H, hoje), SQ = calcularSequencia(H, cfg);
    const nome = (S.profile.nome || '').split(' ')[0] || '';
    const h = new Date().getHours(), saud = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    const falta = Math.max(0, (A.refPlan || 0) - (A.refFeitas || 0));
    const sub = A.pontos >= META_PONTOS ? 'Meta do dia batida! 👏' : falta ? `Faltam ${falta} refeiç${falta > 1 ? 'ões' : 'ão'} para completar o dia` : `Faltam ${META_PONTOS - A.pontos} pontos para a meta`;
    const metaL = ((cfg.meta_liq || 2500) / 1000).toFixed(1).replace('.', ',');
    const liqMl = typeof A.liq === 'number' ? A.liq : (A.liq && A.liq.total) || 0;
    const liqL = (liqMl / 1000).toFixed(1).replace('.', ',');
    const sonoTxt = A.sono && A.sono.horas ? `${A.sono.horas} h ontem` : 'anotar a noite';

    // guarda os blocos antigos
    const kids = [...app.children];
    const pega = (f) => kids.filter(f);
    const agora = pega((e) => e.classList.contains('agora'))[0];
    const pend = pega((e) => (e.classList.contains('alert') && /Primeira vez|avisos estão desligados/.test(e.innerText)) || /Sua primeira semana/.test(e.innerText) || ['pergDia', 'faltouCard', 'btPuxado'].includes(e.id));
    const fechar = $('#btFechar');
    const fora = new Set([agora, fechar, ...pend, ...pega((e) => e.classList.contains('banner') || e.classList.contains('ini-topo') || e.id === 'v13' || e.id === 'v9Topo' || e.id === 'v11Topo')]);
    const resto = kids.filter((e) => !fora.has(e));
    const faltouN = ($('#faltouCard h2')?.innerText.match(/\((\d+)\)/) || [])[1];
    const nPend = pend.filter((e) => e.id !== 'btPuxado').length;

    app.classList.add('v15');
    app.innerHTML = `
      <div class="v15hero"><div class="l1"><span>${esc(v15DataLonga())}</span><span class="fogo">🔥 ${SQ.seq || 0} dia${(SQ.seq || 0) === 1 ? '' : 's'}</span></div>
        <h1>${saud}${nome ? ', ' + esc(nome) : ''}</h1><div class="sub">${esc(sub)}</div></div>
      <div class="v15ring">${v15Anel(A.pontos || 0, META_PONTOS)}<div class="dados">
        <div>🍽️ Refeições <b>${A.refFeitas || 0} de ${A.refPlan || 0}</b></div>
        <div>💧 Líquidos <b>${liqL} de ${metaL} L</b></div>
        <div>🏃 Treino <b>${A.treino ? 'feito' : 'a fazer'}</b></div></div></div>
      <div class="v15broto">${typeof BROTO_SVG !== 'undefined' ? BROTO_SVG.replace('class="bi"', 'class="bi" style="width:46px;height:46px;flex:none"') : ''}<div class="bal">${esc(v15Fala(A, SQ, sub))}</div></div>
      <div id="v15Agora"></div>
      <div class="v15atal">
        <button id="v15Agua" style="background:#E6F1FB;color:#0C447C">💧 Bebi água<small style="color:#185FA5">+250 ml</small></button>
        <button id="v15Treino" style="background:#FAECE7;color:#712B13">🏃 Treino<small style="color:#993C1D">${A.treino ? 'feito hoje ✔' : 'anotar agora'}</small></button>
        <button id="v15Sono" style="background:#EEEDFE;color:#3C3489">😴 Sono<small style="color:#534AB7">${esc(sonoTxt)}</small></button>
        <button id="v15Bau" style="background:#FAEEDA;color:#633806">🎁 Baú do dia<small style="color:#854F0B">${(cfg.bau || {})[hoje] ? 'aberto hoje' : 'feche o dia'}</small></button>
      </div>
      <div id="v15Fechar"></div>
      ${nPend ? `<button class="v15pend" id="v15PendBt"><span>📋 ${nPend} coisa${nPend > 1 ? 's' : ''} para resolver${faltouN ? ` · ${faltouN} sem anotar` : ''}</span><b>Ver ›</b></button>` : ''}
      <div class="v15chips"><button id="v15Liga">🏆 Liga</button><button id="v15Lic">📖 Lição do dia</button><button id="v15Cart">📚 Cartões</button><button id="v15Rel">📊 Semana</button></div>
      <details class="v15mais"><summary>Ver mais do dia ▾</summary><div id="v15Resto"></div></details>
      <div id="v15PendTela" style="display:none"><button class="s" id="v15Volta" style="margin-bottom:10px">‹ Voltar ao Início</button><div id="v15PendLista"></div></div>`;
    if (agora) $('#v15Agora').appendChild(agora);
    if (fechar) $('#v15Fechar').appendChild(fechar);
    resto.forEach((e) => $('#v15Resto').appendChild(e));
    pend.forEach((e) => $('#v15PendLista').appendChild(e));

    const principal = [...app.children].filter((e) => e.id !== 'v15PendTela');
    const verPend = (on) => { principal.forEach((e) => (e.style.display = on ? 'none' : '')); $('#v15PendTela').style.display = on ? '' : 'none'; window.scrollTo(0, 0); };
    const b = (id, f) => { const e = $(id); if (e) e.onclick = f; };
    b('#v15PendBt', () => verPend(true)); b('#v15Volta', () => verPend(false));
    b('#v15Agua', () => { const bt = document.querySelector('#v15Resto .atLiq[data-t="agua"][data-ml="250"]'); if (bt) bt.click(); else abrirSecao('liquidos'); });
    b('#v15Treino', () => abrirSecao('treino')); b('#v15Sono', () => abrirSecao('sono'));
    b('#v15Bau', () => (typeof renderBau === 'function' ? renderBau() : null));
    b('#v15Liga', () => renderLiga()); b('#v15Lic', () => renderLicao()); b('#v15Cart', () => renderCartoes()); b('#v15Rel', () => go('relatorio'));
  } catch (e) { console.warn('v15', e); }
  return r;
};
// ao sair do Início, tira a classe
window.addEventListener('load', () => { const _goV15 = go; go = function (...a) { const app = $('#app'); if (app) app.classList.remove('v15'); return _goV15.apply(this, a); }; });
