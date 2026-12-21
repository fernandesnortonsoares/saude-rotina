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
