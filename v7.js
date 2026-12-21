// Versão 2.7: repaginação (cores, ícone, fotos), frases escritas uma a uma com escolha inteligente,
// créditos das fotos. Carregado depois do v6.js e antes do app.js.

// ---------- FOTOS APROVADAS (Pexels) ----------
const FOTOS = [["treino academia", "4720796", "4720796/pexels-photo-4720796.jpeg"], ["treino academia", "36451469", "36451469/pexels-photo-36451469/free-photo-of-homem-e-mulher-treinando-com-argolas-de-ginastica.jpeg"], ["treino academia", "13451903", "13451903/pexels-photo-13451903.jpeg"], ["mulher academia aparelho", "3756690", "3756690/pexels-photo-3756690.jpeg"], ["mulher academia aparelho", "25596677", "25596677/pexels-photo-25596677/free-photo-of-mulher-ginastica-fitness-bem-estar.jpeg"], ["mulher academia aparelho", "29259712", "29259712/pexels-photo-29259712/free-photo-of-jovem-mulher-exercitando-em-um-ambiente-de-academia-moderna.jpeg"], ["mulher academia aparelho", "31818700", "31818700/pexels-photo-31818700/free-photo-of-mulher-se-exercitando-em-maquina-de-remo-na-academia.jpeg"], ["mulher academia aparelho", "25596771", "25596771/pexels-photo-25596771/free-photo-of-mulher-esporte-alongamento-exercicio.jpeg"], ["homem academia aparelho", "6455973", "6455973/pexels-photo-6455973.jpeg"], ["homem academia aparelho", "6551441", "6551441/pexels-photo-6551441.jpeg"], ["homem academia aparelho", "17706037", "17706037/pexels-photo-17706037/free-photo-of-homem-sentado-esporte-atleta.jpeg"], ["mulher musculação", "7674493", "7674493/pexels-photo-7674493.jpeg"], ["mulher musculação", "19330519", "19330519/pexels-photo-19330519/free-photo-of-mulher-modelo-esporte-segurando.jpeg"], ["mulher musculação", "7444369", "7444369/pexels-photo-7444369.jpeg"], ["mulher musculação", "37484458", "37484458/pexels-photo-37484458/free-photo-of-treino-intenso-feminino-em-ambiente-de-academia.jpeg"], ["homem musculação", "3926644", "3926644/pexels-photo-3926644.jpeg"], ["esteira academia", "13947314", "13947314/pexels-photo-13947314.jpeg"], ["natação", "39195274", "39195274/pexels-photo-39195274/free-photo-of-nadadores-competitivos-competindo-na-piscina.jpeg"], ["ioga ao ar livre", "8539002", "8539002/pexels-photo-8539002.jpeg"], ["ioga ao ar livre", "38248390", "38248390/pexels-photo-38248390/free-photo-of-mulher-praticando-yoga-ao-ar-livre-em-jardim-sereno.jpeg"], ["ioga ao ar livre", "36715606", "36715606/pexels-photo-36715606/free-photo-of-sessao-de-yoga-em-grupo-ao-ar-livre-no-parque-no-outono.jpeg"], ["ioga ao ar livre", "39505618", "39505618/pexels-photo-39505618/free-photo-of-sessao-de-ioga-em-grupo-ao-ar-livre-em-um-parque-ensolarado.jpeg"], ["pilates", "8769164", "8769164/pexels-photo-8769164.jpeg"], ["pilates", "25596896", "25596896/pexels-photo-25596896/free-photo-of-mulheres-deitado-bolas-coragem.jpeg"], ["ciclismo", "5687445", "5687445/pexels-photo-5687445.jpeg"], ["ciclismo", "30550026", "30550026/pexels-photo-30550026/free-photo-of-ciclistas-correndo-em-competicoes-ao-ar-livre.jpeg"], ["ciclismo", "21782937", "21782937/pexels-photo-21782937/free-photo-of-estrada-via-homem-esporte.jpeg"], ["corrida de rua", "39644742", "39644742/pexels-photo-39644742/free-photo-of-corredora-de-maratona-feminina-em-ambiente-urbano.jpeg"], ["trilha caminhada", "5118551", "5118551/pexels-photo-5118551.jpeg"], ["trilha caminhada", "40576102", "40576102/pexels-photo-40576102/free-photo-of-duas-pessoas-caminhando-nos-trilhos-da-ferrovia-na-floresta.jpeg"], ["tênis esporte", "20863180", "20863180/pexels-photo-20863180/free-photo-of-mulher-jogando-esporte-tenis.jpeg"], ["tênis esporte", "37112800", "37112800/pexels-photo-37112800/free-photo-of-tenista-feminina-em-acao-na-quadra-de-saibro.jpeg"], ["mulher fitness academia", "6550860", "6550860/pexels-photo-6550860.jpeg"], ["mulher fitness academia", "32317379", "32317379/pexels-photo-32317379/free-photo-of-bicicleta-aerea.jpeg"], ["mulher fitness academia", "39214338", "39214338/pexels-photo-39214338/free-photo-of-mulher-se-exercitando-com-argolas-de-ginastica-em-ambiente-fechado.jpeg"], ["mulher fitness academia", "13197590", "13197590/pexels-photo-13197590.jpeg"], ["mulher fitness academia", "32317378", "32317378/pexels-photo-32317378/free-photo-of-atleta-forte-fazendo-barra-fixa-na-academia.jpeg"], ["homem fitness academia", "31783554", "31783554/pexels-photo-31783554/free-photo-of-homem-levantando-pesos-na-academia-com-intensidade.jpeg"], ["homem fitness academia", "4720524", "4720524/pexels-photo-4720524.jpeg"], ["homem fitness academia", "17210042", "17210042/pexels-photo-17210042/free-photo-of-homem-treinamento-muscular-fisiculturista.jpeg"], ["mulher atlética treino", "8520626", "8520626/pexels-photo-8520626.jpeg"], ["mulher atlética treino", "8520373", "8520373/pexels-photo-8520373.jpeg"], ["mulher atlética treino", "40021617", "40021617/pexels-photo-40021617/free-photo-of-atleta-feminina-praticando-levantamento-de-peso-em-academia-na-indonesia.jpeg"], ["homem atlético treino", "5327454", "5327454/pexels-photo-5327454.jpeg"], ["homem atlético treino", "33892213", "33892213/pexels-photo-33892213/free-photo-of-homem-pulando-corda-em-pista-ao-ar-livre.jpeg"], ["leg press", "6844939", "6844939/pexels-photo-6844939.jpeg"], ["leg press", "27893438", "27893438/pexels-photo-27893438/free-photo-of-homem-poder-energia-forca.jpeg"], ["leg press", "13315489", "13315489/pexels-photo-13315489.jpeg"], ["leg press", "19254709", "19254709/pexels-photo-19254709/free-photo-of-homem-pernas-trechos-sentado.jpeg"], ["puxada academia", "13865666", "13865666/pexels-photo-13865666.jpeg"], ["puxada academia", "14591606", "14591606/pexels-photo-14591606.jpeg"], ["supino academia", "6922162", "6922162/pexels-photo-6922162.jpeg"], ["supino academia", "3916768", "3916768/pexels-photo-3916768.jpeg"], ["supino academia", "4853668", "4853668/pexels-photo-4853668.jpeg"], ["remo academia", "17626053", "17626053/pexels-photo-17626053/free-photo-of-homem-sentado-esporte-segurando.jpeg"], ["remo academia", "6551057", "6551057/pexels-photo-6551057.jpeg"], ["elíptico academia", "4842734", "4842734/pexels-photo-4842734.jpeg"], ["elíptico academia", "3768916", "3768916/pexels-photo-3768916.jpeg"], ["elíptico academia", "3757368", "3757368/pexels-photo-3757368.jpeg"], ["cadeira extensora", "14037022", "14037022/pexels-photo-14037022.jpeg"], ["cadeira extensora", "11191177", "11191177/pexels-photo-11191177.jpeg"], ["cadeira extensora", "11191176", "11191176/pexels-photo-11191176.jpeg"], ["crossover academia", "5327499", "5327499/pexels-photo-5327499.jpeg"], ["agachamento academia", "13588102", "13588102/pexels-photo-13588102.jpeg"], ["agachamento academia", "9602276", "9602276/pexels-photo-9602276.jpeg"], ["agachamento academia", "5327534", "5327534/pexels-photo-5327534.jpeg"], ["mulher halteres", "3757376", "3757376/pexels-photo-3757376.jpeg"], ["mulher halteres", "38508139", "38508139/pexels-photo-38508139/free-photo-of-entusiasta-de-fitness-levantando-pesos-ao-ar-livre.jpeg"], ["mulher halteres", "3757370", "3757370/pexels-photo-3757370.jpeg"], ["homem halteres", "30672394", "30672394/pexels-photo-30672394/free-photo-of-homem-se-exercitando-com-halteres-na-academia.jpeg"], ["homem halteres", "6496089", "6496089/pexels-photo-6496089.jpeg"], ["homem halteres", "6922175", "6922175/pexels-photo-6922175.jpeg"], ["homem halteres", "13088864", "13088864/pexels-photo-13088864.jpeg"], ["homem halteres", "6496087", "6496087/pexels-photo-6496087.jpeg"], ["kettlebell treino", "10343485", "10343485/pexels-photo-10343485.jpeg"], ["kettlebell treino", "38755281", "38755281/pexels-photo-38755281/free-photo-of-mulher-concentrada-levantando-kettlebell-na-academia.jpeg"], ["kettlebell treino", "3888342", "3888342/pexels-photo-3888342.jpeg"], ["funcional treino", "13993704", "13993704/pexels-photo-13993704.jpeg"], ["funcional treino", "14085371", "14085371/pexels-photo-14085371.jpeg"], ["funcional treino", "18986400", "18986400/pexels-photo-18986400/free-photo-of-mulher-esporte-segurando-holding.jpeg"], ["alongamento mulher", "14591570", "14591570/pexels-photo-14591570.jpeg"], ["alongamento mulher", "1317976", "1317976/pexels-photo-1317976.jpeg"], ["alongamento mulher", "8038693", "8038693/pexels-photo-8038693.jpeg"], ["alongamento homem", "6926019", "6926019/pexels-photo-6926019.jpeg"], ["alongamento homem", "8520041", "8520041/pexels-photo-8520041.jpeg"], ["alongamento homem", "6111619", "6111619/pexels-photo-6111619.jpeg"], ["alongamento homem", "3926934", "3926934/pexels-photo-3926934.jpeg"], ["corrida mulher", "32181175", "32181175/pexels-photo-32181175/free-photo-of-la-ferro.jpeg"], ["corrida mulher", "18409426", "18409426/pexels-photo-18409426/free-photo-of-mulher-rua-via-corrida.jpeg"], ["corrida mulher", "35261937", "35261937/pexels-photo-35261937/free-photo-of-mulher-atletica-participa-de-maratona-urbana.jpeg"], ["corrida mulher", "38011329", "38011329/pexels-photo-38011329/free-photo-of-corredora-de-maratona-feminina-em-corrida-de-rua-na-colombia.jpeg"], ["corrida mulher", "39343478", "39343478/pexels-photo-39343478/free-photo-of-corredoras-competindo-em-uma-maratona-noturna.jpeg"], ["corrida homem", "11308586", "11308586/pexels-photo-11308586.jpeg"], ["natação mulher", "33955980", "33955980/pexels-photo-33955980/free-photo-of-mulher-relaxando-sob-a-luz-do-sol-a-beira-da-piscina.jpeg"], ["natação homem", "8688610", "8688610/pexels-photo-8688610.jpeg"], ["ioga mulher", "6246682", "6246682/pexels-photo-6246682.jpeg"], ["ciclismo mulher", "18424641", "18424641/pexels-photo-18424641/free-photo-of-estrada-via-mulher-esporte.jpeg"]];
const fotoUrl = (f, w = 900) => 'https://images.pexels.com/photos/' + f[2] + '?auto=compress&cs=tinysrgb&w=' + w;
const sexoFoto = (t) => (/mulher|corredora|nadadora/.test(t) ? 'F' : /homem/.test(t) ? 'M' : 'N');
function fotosPara(contexto) {
  const sx = (window.S?.assess?.answers?.sexo || window.S?.profile?.sexo || '');
  const quer = /Fem/i.test(sx) ? 'F' : /Masc/i.test(sx) ? 'M' : null;
  const RX = { treino: /academia|musculação|halteres|kettlebell|funcional|leg press|puxada|supino|remo|elíptico|extensora|crossover|agachamento|treino/, leve: /ioga|pilates|alongamento|caminhada|trilha/, cardio: /corrida|ciclismo|natação|esteira|tênis/, qualquer: /./ };
  let l = FOTOS.filter((f) => (RX[contexto] || RX.qualquer).test(f[0]));
  if (quer) { const s = l.filter((f) => sexoFoto(f[0]) === quer || sexoFoto(f[0]) === 'N'); if (s.length >= 3) l = s; }
  return l.length ? l : FOTOS;
}
function fotoDoMomento(contexto) {
  const h = new Date().getHours();
  const ctx = contexto || (h < 11 ? 'treino' : h < 17 ? 'cardio' : 'leve');
  const l = fotosPara(ctx), n = Math.floor(Date.now() / 86400000) + h;
  return l[n % l.length];
}
const _imgFix = `onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace('.jpeg','.png')}"`;
function bannerHTML(contexto, titulo, sub, alto = 170) {
  const f = fotoDoMomento(contexto);
  return `<div class="banner" style="height:${alto}px"><img src="${fotoUrl(f)}" alt="" ${_imgFix}><div class="banner-tx">${titulo ? `<div class="banner-t">${titulo}</div>` : ''}${sub ? `<div class="banner-s">${sub}</div>` : ''}</div></div>`;
}
function loginBannerHTML() {
  const f = fotosPara('qualquer')[Math.floor(Date.now() / 3600000) % fotosPara('qualquer').length];
  return `<div class="banner" style="height:240px;margin-bottom:14px"><img src="${fotoUrl(f, 1200)}" alt="" ${_imgFix}><div class="banner-tx"><img src="img/icon-192.png" alt="" style="width:56px;height:56px;border-radius:14px;margin-bottom:8px"><div class="banner-t">Saúde e Rotina</div><div class="banner-s">alimentação · movimento · rotina</div></div></div>`;
}
function renderCreditos() {
  $('#app').innerHTML = `<div class="card"><h2>Sobre as fotos</h2><p class="mut">As fotos do app vêm do Pexels, um banco de imagens gratuito, com licença que permite o uso, inclusive comercial. Agradecemos aos fotógrafos. Toque numa foto para ver a página original e o nome do autor.</p>
  <div class="grade-fotos">${FOTOS.map((f) => `<a href="https://www.pexels.com/pt-br/foto/${f[1]}/" target="_blank" rel="noopener"><img loading="lazy" src="${fotoUrl(f, 300)}" alt="${esc(f[0])}" ${_imgFix}></a>`).join('')}</div>
  <p class="mut">Ícones e ilustrações criados para o app no Canva.</p></div>`;
}

// ---------- FRASES: escolha inteligente, sem repetir ----------
(function montarBanco() {
  const B = [];
  const add = (tema, tipo, lista) => lista.forEach((t) => B.push({ id: B.length, tema, tipo, t }));
  add('geral', 'frase', FRASES.slice(0, 115));
  Object.entries(window.FRASES_TEMAS || {}).forEach(([tema, l]) => add(tema, 'frase', l));
  add('pergunta', 'pergunta', window.FRASES_PERGUNTAS || []);
  add('curiosidade', 'curiosidade', window.FRASES_CURIOSIDADES || []);
  add('desafio', 'desafio', window.FRASES_DESAFIOS || []);
  window.BANCO_FRASES = B;
})();
function escolherFrase(iso = hojeISO()) {
  const cfg = window.S?.profile?.config || {}, a = window.S?.assess?.answers || {};
  if (cfg.frase_dia?.dia === iso) return cfg.frase_dia;
  const d = new Date(iso + 'T12:00:00'), wd = d.getDay(), n = Math.floor(d.getTime() / 86400000);
  const M = window.FRASES_MOMENTO || {};
  let esp = null;
  if (a.nascimento && a.nascimento.slice(5, 10) === iso.slice(5, 10)) esp = ['aniversario', M.aniversario];
  else if (cfg.resumo && cfg.resumo.seq === 0 && (cfg.seq_maior || 0) >= 3) esp = ['recomeco', M.sequencia_quebrou];
  else if (wd === 1) esp = ['segunda', M.segunda];
  else if (wd === 5) esp = ['sexta', M.sextaa];
  if (esp && esp[1]?.length) return { dia: iso, id: -1, tema: esp[0], tipo: 'momento', t: esp[1][n % esp[1].length] };
  const vistas = new Set(cfg.frases_vistas || []), nao = new Set(cfg.frases_nao || []), fav = cfg.frases_fav || [];
  const tipo = n % 7 === 2 ? 'pergunta' : n % 7 === 4 ? 'curiosidade' : n % 7 === 6 ? 'desafio' : 'frase';
  const temasPerfil = [...new Set((a.objetivos || []).flatMap((o) => (window.FRASES_PERFIL || {})[o] || []))];
  const idade = a.nascimento ? (Date.now() - new Date(a.nascimento)) / 31557600000 : 0;
  if (idade >= 50) temasPerfil.push('envelhecer');
  const temas = Object.keys(window.FRASES_TEMAS || {}).concat('geral');
  const ontem = cfg.frase_dia?.tema;
  let tema = tipo === 'frase' ? (temasPerfil.length && n % 2 === 0 ? temasPerfil[n % temasPerfil.length] : temas[n % temas.length]) : tipo;
  if (tema === ontem) tema = temas[(n + 3) % temas.length];
  if (fav.length && n % 5 === 0) { const f = BANCO_FRASES[fav[n % fav.length]]; if (f) return { dia: iso, ...f }; }
  let pool = BANCO_FRASES.filter((f) => f.tema === tema && !nao.has(f.id) && !vistas.has(f.id));
  if (!pool.length) pool = BANCO_FRASES.filter((f) => f.tipo === 'frase' && !nao.has(f.id) && !vistas.has(f.id));
  if (!pool.length) pool = BANCO_FRASES.filter((f) => !nao.has(f.id)); // todas já vistas: recomeça
  const f = pool[(n * 13) % pool.length];
  return { dia: iso, ...f };
}
fraseDoDia = function (iso = hojeISO()) { return escolherFrase(iso).t; };
fraseHTML = function () {
  const f = escolherFrase(), cfg = S.profile.config || {};
  if (cfg.frase_dia?.dia !== f.dia) {
    const vistas = (cfg.frases_vistas || []).concat(f.id >= 0 ? [f.id] : []);
    saveConfig({ frase_dia: f, frases_vistas: vistas.length >= BANCO_FRASES.length ? [] : vistas.slice(-900), seq_maior: Math.max(cfg.seq_maior || 0, cfg.resumo?.seq || 0) }).catch(() => {});
  }
  const rot = { pergunta: '💭 Pergunta do dia', curiosidade: '🔎 Curiosidade', desafio: '🎯 Minidesafio', momento: '✨ Especial de hoje' }[f.tipo] || '✨ Frase do dia';
  const fav = (cfg.frases_fav || []).includes(f.id);
  return `<div class="card frase"><div class="mut">${rot}</div><p>${esc(f.t)}</p><div class="row">${f.id >= 0 ? `<button class="s frFav" data-id="${f.id}">${fav ? '❤️ Favorita' : '🤍 Gostei'}</button><button class="s frNao" data-id="${f.id}">👎 Não gostei</button>` : ''}<a class="s" style="text-decoration:none" target="_blank" href="https://wa.me/?text=${encodeURIComponent(f.t + '\n\n— Saúde e Rotina')}">Compartilhar</a></div></div>`;
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('.frFav,.frNao'); if (!b) return;
  const id = Number(b.dataset.id), cfg = S.profile.config || {};
  if (b.classList.contains('frFav')) { const s = new Set(cfg.frases_fav || []); s.has(id) ? s.delete(id) : s.add(id); saveConfig({ frases_fav: [...s] }).then(() => { b.textContent = s.has(id) ? '❤️ Favorita' : '🤍 Gostei'; toast(s.has(id) ? 'Ela vai voltar mais vezes' : 'Removida das favoritas'); }); }
  else { const s = new Set(cfg.frases_nao || []); s.add(id); const novo = escolherFrase(addDias(hojeISO(), 1)); saveConfig({ frases_nao: [...s], frase_dia: { ...novo, dia: hojeISO() } }).then(() => { toast('Essa frase não volta mais'); const c = b.closest('.frase, .frase2'); if (c) c.querySelector('p').textContent = novo.t; }); }
});

// ---------- INÍCIO E TREINO COM FOTO ----------
const _inicioV6 = renderInicioV4;
renderInicioV4 = async function () {
  await _inicioV6();
  const nome = (S.profile.nome || '').split(' ')[0], h = new Date().getHours();
  const topo = document.querySelector('.ini-topo');
  if (topo && !document.querySelector('#app .banner')) topo.insertAdjacentHTML('beforebegin', bannerHTML(null, `${h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'}${nome ? ', ' + esc(nome) : ''}`, fmtDia(hojeISO())));
  const s = document.querySelector('.ini-saud'); if (s) s.textContent = 'Seu dia';
  // cards de metas abrem o registro certo
  const abrirEm = (achar) => { go('hoje'); let k = 0; const t = setInterval(() => { const el = achar(); if (el || ++k > 40) { clearInterval(t); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.style.outline = '3px solid var(--co)'; setTimeout(() => (el.style.outline = ''), 2000); } } }, 150); };
  const cardTit = (txt) => () => [...document.querySelectorAll('#app .card')].find((c) => (c.querySelector('h2')?.textContent || '').startsWith(txt));
  const mt = document.querySelectorAll('.meta-t');
  const acoes = [() => abrirEm(() => $('#liqCard')), () => go('treino'), () => abrirEm(cardTit('Como foi o sono')), () => abrirEm(cardTit('Café da manhã'))];
  mt.forEach((m, i) => { m.style.cursor = 'pointer'; m.setAttribute('role', 'button'); m.onclick = acoes[i]; });
};
const _treinoV6 = renderTreino;
renderTreino = async function () {
  await _treinoV6();
  if (!document.querySelector('#app .banner')) $('#app').insertAdjacentHTML('afterbegin', bannerHTML(S.treinoTipo === 'leve' ? 'leve' : 'treino', S.treinoTipo === 'leve' ? 'Dia leve' : 'Treino de hoje', 'Força, equilíbrio e disposição', 150));
};
