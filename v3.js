// Versão 2.3: menu no padrão do Cupom, uai! (barra presa embaixo + tela Mais em sanfona),
// frase do dia, treino pelo tempo disponível e confirmação do dia por voz.
// Carregado antes do app.js; usa sb, S, $, esc, toast, err, go, getDaily, setDaily do app.js.

// ---------- ÍCONES (traço, estilo Lucide) ----------
const IC = {
  inicio: '<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  hoje: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  relatorio: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6"/><rect x="12" y="8" width="3" height="10"/><rect x="17" y="5" width="3" height="13"/>',
  mais: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  plano: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  receitas: '<path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 9.18 0A4 4 0 0 1 18 13.87V21H6Z"/><path d="M6 17h12"/>',
  compras: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6"/>',
  nutrientes: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.2-6"/>',
  treino: '<path d="M6.5 6.5h11M6.5 17.5h11"/><path d="M3 9v6M21 9v6M6.5 5v14M17.5 5v14"/>',
  medidas: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  exames: '<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 18L15 8V2"/><path d="M8 2h8M7 15h10"/>',
  medico: '<path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  emocional: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  avaliacao: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  lembretes: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  privacidade: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  respirar: '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
  creditos: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="m21 17-5-5-8 8"/>',
  pesquisa: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  admin: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>'
};
const svgIc = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const IMG_GRUPO = { receitas: 'img/apoio-comida.png', treino: 'img/apoio-corredor.png', emocional: 'img/apoio-coracao.png', ajuda: 'img/icon-192.png' };
const icoQ = (k, cor, grupo) => grupo && IMG_GRUPO[k] ? `<span class="ico" style="background:none!important;padding:0"><img src="${IMG_GRUPO[k]}" alt=""></span>` : `<span class="ico ${cor || ''}">${svgIc(k)}</span>`;

// ---------- TELA MAIS (sanfona, igual ao Cupom, uai!) ----------
let ultimoMais = null;
const gruposAbertos = new Set(['g-alim']);
async function renderMais() {
  const hoje = hojeISO();
  const [{ count: nEx }, med, { count: nItens }] = await Promise.all([
    sb.from('exam_results').select('id', { count: 'exact', head: true }),
    getDaily(hoje, 'medidas'),
    sb.from('plan_items').select('id', { count: 'exact', head: true }).eq('ativo', true)
  ]);
  const T = {
    plano: ['Meu plano', nItens ? `${nItens} itens na semana` : 'Monte o seu cardápio'],
    receitas: ['Receitas', 'O que cozinhar hoje'],
    compras: ['Lista de compras', 'Semanal ou mensal'],
    nutrientes: ['Nutrientes', 'Vitaminas e minerais'],
    treino: ['Treino pelo tempo', '5 a 30 minutos, em casa'],
    respirar: ['Respiração guiada', '2 minutos para acalmar'],
    medidas: ['Medidas', med.peso ? `${String(med.peso).replace('.', ',')} kg hoje` : 'Peso, pressão, glicemia'],
    exames: ['Exames', nEx ? `${nEx} registrado${nEx > 1 ? 's' : ''}` : 'Registre os resultados'],
    medico: ['Relatório para o médico', 'Imprimir ou PDF'],
    emocional: ['Programa emocional', 'Uma lição por semana'],
    avaliacao: ['Avaliação', S.assess ? 'Refaça a cada 30 dias' : 'Comece por aqui'],
    lembretes: ['Lembretes', 'Avisos no celular'],
    privacidade: ['Privacidade', 'Seus dados e a conta'],
    ajuda: ['Como usar', 'Passo a passo do app'],
    pesquisa: ['Avaliar o app', 'Sua opinião'],
    creditos: ['Sobre as fotos', 'Créditos dos fotógrafos'],
    admin: ['Administração', 'Cadastros, aprovar, liberar e bloquear']
  };
  const G = [
    ['g-alim', 'Alimentação', 'Plano, receitas, compras…', 'receitas', 'laranja', ['plano', 'receitas', 'compras', 'nutrientes']],
    ['g-saude', 'Corpo e saúde', 'Treino, respiração, medidas…', 'treino', '', ['treino', 'respirar', 'medidas', 'exames', 'medico']],
    ['g-mente', 'Emocional e avaliação', 'Lições e questionário', 'emocional', 'laranja', ['emocional', 'avaliacao']],
    ['g-ajuda', 'Cadastro e ajuda', 'Lembretes, privacidade…', 'ajuda', '', ['lembretes', 'privacidade', 'ajuda', 'pesquisa', 'creditos', ...(S.profile.is_admin ? ['admin'] : [])]]
  ];
  const quadro = (id) => `<button data-ir="${id}" class="${id === ultimoMais ? 'ultimo-mais' : ''}">${icoQ(id)}<span>${esc(T[id][0])}</span><small>${esc(T[id][1])}</small></button>`;
  $('#app').innerHTML = `<div class="tit-mais"><h2>Mais</h2><span class="mut">Toque num grupo para ver as opções</span></div><div class="sanfona">${G.map(([gid, t, sub, ic, cor, ids]) => `<div class="sanf-grupo"><button class="sanf-cab" data-g="${gid}">${icoQ(ic, cor, true)}<span><b>${t}</b><small>${sub}</small></span><span class="seta">${gruposAbertos.has(gid) ? '▾' : '▸'}</span></button>${gruposAbertos.has(gid) ? `<div class="grade">${ids.map(quadro).join('')}</div>` : ''}</div>`).join('')}</div>`;
  document.querySelectorAll('.sanf-cab').forEach((b) => (b.onclick = () => { const g = b.dataset.g; gruposAbertos.has(g) ? gruposAbertos.delete(g) : gruposAbertos.add(g); renderMais(); }));
  document.querySelectorAll('[data-ir]').forEach((b) => (b.onclick = () => { ultimoMais = b.dataset.ir; go(b.dataset.ir); }));
}
// telas que pertencem ao Mais: o botão Voltar volta para ele
const TELAS_MAIS = ['creditos', 'plano', 'receitas', 'compras', 'nutrientes', 'treino', 'respirar', 'medidas', 'exames', 'medico', 'emocional', 'avaliacao', 'lembretes', 'privacidade', 'ajuda', 'admin'];
function voltarMaisHTML(t) { return TELAS_MAIS.includes(t) ? `<button class="voltar-mais" id="voltarMais">‹ Mais</button>` : ''; }

// ---------- FRASE DO DIA ----------
const FRASES = [
  'Feito é melhor que perfeito. Registre o dia, mesmo que não tenha sido o ideal.',
  'Cada refeição é uma nova chance. A anterior já passou.',
  'Você não precisa de motivação todo dia. Precisa de rotina.',
  'Pequenos passos repetidos viram grandes mudanças.',
  'Seu corpo agradece cada copo de água.',
  'Quinze minutos de exercício valem mais que uma hora planejada e não feita.',
  'Hoje é um bom dia para cuidar de quem você vai ser daqui a dez anos.',
  'Errou ontem? Hoje é o dia de voltar, não de desistir.',
  'Disciplina é lembrar do que você quer de verdade.',
  'Dormir bem também é treino.',
  'Comer devagar é dar tempo ao corpo de dizer que está satisfeito.',
  'O progresso não é uma linha reta. Continue.',
  'Você está construindo um hábito, não cumprindo um castigo.',
  'Músculo forte é independência na velhice.',
  'Respire fundo três vezes. Agora siga em frente.',
  'O melhor treino é aquele que você faz.',
  'A balança mostra um número. O espelho e o fôlego mostram o resto.',
  'Não compare o seu começo com o meio de outra pessoa.',
  'Preparar a marmita é cuidar do seu amanhã.',
  'Constância vence intensidade.',
  'Se cair, levante. Se cansar, descanse. Só não pare.',
  'Seu futuro agradece as escolhas de hoje.',
  'Cuidar da saúde é um presente para você e para quem você ama.',
  'Um dia de cada vez. Hoje é o dia que importa.',
  'Desligue a tela uma hora antes de dormir. O sono agradece.',
  'O corpo escuta tudo o que você faz por ele.',
  'Pequenas vitórias também contam. Comemore.',
  'Ninguém faz tudo certo. Quem continua, chega.',
  'Beber água é o hábito mais fácil do dia. Comece por ele.',
  'Seu ritmo é o certo para você.',
  'Escolha comida de verdade. Seu corpo reconhece.',
  'Força não é só nos braços: é voltar amanhã.',
  'Você já fez coisas mais difíceis que isso.',
  'Mexa-se: o corpo foi feito para o movimento.',
  'A pressa é inimiga da digestão. Sente-se para comer.',
  'Registrar é olhar para si com atenção.',
  'Saúde é o patrimônio que não se compra depois.',
  'Hoje, faça só o próximo passo.',
  'Um prato colorido é um prato cheio de nutrientes.',
  'O cansaço passa. O orgulho de ter feito fica.',
  'Gentileza também vale para você mesmo.',
  'Suba a escada. Seu coração agradece.',
  'Rotina boa é aquela que cabe na sua vida.',
  'Você não precisa ver o resultado hoje para saber que está funcionando.',
  'Ansiedade diminui com movimento e respiração.',
  'A cozinha é a sua primeira farmácia de alimentos.',
  'Durma cedo, acorde inteiro.',
  'Comece pequeno. Comece hoje.',
  'Seu esforço de hoje é o fôlego de amanhã.',
  'Não é sobre ser perfeito. É sobre não desistir.',
  'Um copo de água antes de cada refeição. Fácil e poderoso.',
  'Quem cuida da rotina cuida da mente.',
  'Seu corpo é a sua casa para a vida toda.',
  'Agradeça por uma coisa boa de hoje.',
  'Andar dez minutos depois do jantar ajuda a glicose.',
  'Você é maior do que um dia ruim.',
  'Conquiste a manhã e o dia fica mais leve.',
  'Hábito se constrói repetindo, não esperando vontade.',
  'Cada dia registrado é uma conversa honesta com você.',
  'Mude o que dá para mudar hoje. O resto, amanhã.',
  'Paciência: o corpo responde no tempo dele.',
  'Mais verdura no prato, menos culpa na cabeça.',
  'Treinar de manhã é ganhar o dia antes de começar.',
  'Seja o exemplo que você gostaria de ver em casa.',
  'Você está fazendo isso por você. E isso basta.',
  'Uma boa noite de sono começa no jantar leve.',
  'Força, equilíbrio e fôlego: três presentes para a idade.',
  'Desistir é fácil. Continuar é onde mora a mudança.',
  'Hoje vale a pena. Sempre vale.',
  'Os resultados gostam de quem é constante.',
  'Leia um pouco antes de dormir. A mente desacelera.',
  'Se não der o treino todo, faça metade. Metade é muito mais que nada.',
  'A fome emocional pede atenção, não comida. Pare e respire.',
  'Cozinhar em casa é saber o que vai no seu prato.',
  'Você merece se sentir bem no próprio corpo.',
  'Um bom dia começa com um bom café da manhã.',
  'Persistência transforma esforço em hábito.',
  'Hoje é dia de fazer o básico bem feito.',
  'Cada escolha conta. Inclusive a próxima.',
  'Músculo se constrói com treino, proteína e sono.',
  'Sorria: o humor também é saúde.',
  'Quem planeja o cardápio não decide com fome.',
  'Ninguém muda tudo de uma vez. Mude uma coisa por semana.',
  'Seja paciente com o processo e firme com o compromisso.',
  'Movimento é remédio que não tem contraindicação de horário: escolha o seu.',
  'Seu valor não está na balança.',
  'Você já começou. Agora é só não parar.',
  'Um dia bom não precisa ser perfeito.',
  'Descansar também faz parte do plano.',
  'Coma para nutrir, não para preencher.',
  'Pense em como você quer estar daqui a um ano. Faça hoje algo por isso.',
  'Seu esforço é invisível hoje e evidente amanhã.',
  'Pratique a gratidão: ela acalma.',
  'Tudo começa com a decisão de tentar de novo.',
  'Seu corpo, sua prioridade.',
  'Um passo de cada vez ainda é andar para frente.',
  'Hoje é mais um tijolo na casa da sua saúde.',
  'O que você faz todo dia importa mais do que o que faz de vez em quando.',
  'Você consegue. Já está conseguindo.',
  'Termine o dia sabendo que fez o seu melhor possível.'
];
function fraseDoDia(iso = hojeISO()) {
  const d = new Date(iso + 'T12:00:00'), ini = new Date(d.getFullYear(), 0, 0);
  const n = Math.floor((d - ini) / 86400000) + d.getFullYear() * 7;
  return FRASES[n % FRASES.length];
}
function fraseHTML() {
  const f = fraseDoDia();
  return `<div class="card frase"><div class="mut">✨ Frase do dia</div><p>${esc(f)}</p><a class="s" style="text-decoration:none" target="_blank" href="https://wa.me/?text=${encodeURIComponent(f + '\n\n— Saúde e Rotina')}">Compartilhar no WhatsApp</a></div>`;
}

// ---------- TREINO PELO TEMPO DISPONÍVEL ----------
// [nome, como fazer, quantidade, nível (1 leve, 2 moderado), cuidado com: joelho|coluna|ombro|pressao]
const EXS = [
  ['Marcha no lugar', 'Levante os joelhos alternando, balançando os braços.', '1 minuto', 1, [], 'aquec'],
  ['Círculos de braços', 'Braços abertos, faça círculos pequenos para frente e para trás.', '30 segundos', 1, ['ombro'], 'aquec'],
  ['Sentar e levantar da cadeira', 'Sente e levante sem usar as mãos, devagar.', '10 a 12 vezes', 1, ['joelho'], 'forca'],
  ['Flexão na parede', 'Mãos na parede na altura do peito, dobre os cotovelos e volte.', '10 a 12 vezes', 1, ['ombro'], 'forca'],
  ['Remada com mochila', 'Incline o tronco apoiado numa mesa e puxe a mochila até a cintura.', '10 a 12 de cada braço', 1, ['coluna'], 'forca'],
  ['Subir no degrau', 'Suba e desça um degrau firme, apoiando no corrimão.', '10 com cada perna', 2, ['joelho'], 'forca'],
  ['Ponte', 'Deitado, joelhos dobrados, suba o quadril e desça devagar.', '10 a 12 vezes', 1, [], 'forca'],
  ['Ponta dos pés', 'Segure numa cadeira e suba na ponta dos pés.', '15 vezes', 1, [], 'forca'],
  ['Prancha na mesa', 'Mãos na mesa, corpo reto como uma tábua. Não prenda a respiração.', '20 a 30 segundos', 1, ['pressao', 'ombro'], 'forca'],
  ['Elevação lateral com garrafas', 'Garrafas de água nas mãos, suba os braços até a altura dos ombros.', '10 a 12 vezes', 1, ['ombro'], 'forca'],
  ['Agachamento parcial', 'Pés afastados, desça como quem vai sentar, só até onde for confortável.', '10 vezes', 2, ['joelho'], 'forca'],
  ['Afundo com apoio', 'Segurando na cadeira, dê um passo à frente e dobre os dois joelhos.', '8 com cada perna', 2, ['joelho'], 'forca'],
  ['Equilíbrio num pé só', 'Perto de uma parede, fique num pé só.', '20 segundos cada perna', 1, [], 'equil'],
  ['Alongamento de panturrilha', 'Mãos na parede, uma perna atrás esticada, calcanhar no chão.', '30 segundos cada perna', 1, [], 'along'],
  ['Alongamento do peito', 'Mão na batente da porta, gire o corpo para o lado oposto.', '30 segundos cada lado', 1, ['ombro'], 'along'],
  ['Respiração lenta', 'Inspire em 4 tempos e solte em 6 tempos.', '1 minuto', 1, [], 'along']
];
function cuidadosDoUsuario() {
  const t = JSON.stringify(S.assess?.answers || {}).toLowerCase();
  const c = [];
  if (/joelho|artrose|menisco/.test(t)) c.push('joelho');
  if (/coluna|hérnia|hernia|lombar/.test(t)) c.push('coluna');
  if (/ombro|manguito|bursite/.test(t)) c.push('ombro');
  if (/hipertens|pressão alta|pressao alta/.test(t)) c.push('pressao');
  return c;
}
function montarTreino(min) {
  const evita = cuidadosDoUsuario();
  const ok = (e) => !e[4].some((c) => evita.includes(c)) && (min > 10 || e[3] === 1);
  const aquec = EXS.filter((e) => e[5] === 'aquec' && ok(e));
  const forca = EXS.filter((e) => e[5] === 'forca' && ok(e));
  const fim = EXS.filter((e) => (e[5] === 'along' || e[5] === 'equil') && ok(e));
  const rot = (arr, k) => arr.map((_, i) => arr[(i + k) % arr.length]);
  const forcaDia = rot(forca, new Date().getDay());
  const nForca = min <= 5 ? 3 : min <= 10 ? 4 : 5;
  const voltas = min <= 5 ? 1 : min <= 10 ? 2 : min <= 15 ? 3 : min <= 20 ? 3 : 4;
  return { evita, voltas, aquec: aquec.slice(0, min <= 5 ? 1 : 2), forca: forcaDia.slice(0, nForca), fim: fim.slice(0, min <= 10 ? 1 : 3), descanso: min >= 20 ? 60 : 30 };
}
const falar = (t) => { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} };
let cron = null;
function renderTreino() {
  const min = S.treinoMin || 15;
  const T = montarTreino(min);
  const lin = (e) => `<div class="it" style="grid-template-columns:1fr auto"><div><b>${esc(e[0])}</b><div class="plan">${esc(e[1])}</div></div><span class="tag">${esc(e[2])}</span></div>`;
  let h = `<div class="card"><h2>Treino pelo tempo que você tem</h2><div class="row">${[5, 10, 15, 20, 30].map((m) => `<button class="s tm ${m === min ? 'tag' : ''}" data-m="${m}">${m} min</button>`).join('')}</div>
  <p class="mut">Em casa, sem aparelho (use cadeira, parede, mochila e garrafas de água). Faça de manhã ou longe das refeições: depois do almoço, só caminhada leve. ${T.evita.length ? `Exercícios que forçam ${T.evita.join(', ')} foram tirados por causa da sua avaliação.` : ''}</p></div>
  <div class="card"><h3 style="margin-top:0">1. Aquecimento</h3>${T.aquec.map(lin).join('')}</div>
  <div class="card"><h3 style="margin-top:0">2. Força — ${T.voltas} volta${T.voltas > 1 ? 's' : ''}</h3><p class="mut">Faça um exercício depois do outro. Descanse ${T.descanso} segundos entre as voltas.</p>${T.forca.map(lin).join('')}</div>
  <div class="card"><h3 style="margin-top:0">3. Final</h3>${T.fim.map(lin).join('')}</div>
  <div class="card"><div id="cronTxt" style="font-size:20px;font-weight:800;text-align:center;margin-bottom:8px">Pronto para começar?</div>
  <div class="row"><button class="b" id="cronIni" style="flex:1">▶ Começar com a voz guiando</button><button class="s" id="cronFim">Parar</button></div>
  <button class="s" id="trFeito" style="width:100%;margin-top:8px">✔ Fiz o treino hoje</button></div>
  <div class="card"><p class="mut" style="margin:0">Sentiu dor no peito, falta de ar forte, tontura ou dor que não passa? Pare e procure o médico. Se usa insulina ou remédio que baixa a glicose, tenha uma fruta por perto.</p></div>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('.tm').forEach((b) => (b.onclick = () => { S.treinoMin = Number(b.dataset.m); renderTreino(); }));
  const passos = [...T.aquec.map((e) => [e, 45]), ...Array.from({ length: T.voltas }, (_, v) => [...T.forca.map((e) => [e, 45]), ...(v < T.voltas - 1 ? [[['Descanso', '', ''], T.descanso]] : [])]).flat(), ...T.fim.map((e) => [e, 40])];
  const parar = () => { clearInterval(cron); cron = null; };
  $('#cronFim').onclick = () => { parar(); $('#cronTxt').textContent = 'Parado'; };
  $('#cronIni').onclick = () => {
    parar(); let i = 0, s = 0;
    const prox = () => { if (i >= passos.length) { parar(); $('#cronTxt').textContent = '🎉 Treino concluído!'; falar('Treino concluído. Parabéns!'); return; } const [e, seg] = passos[i]; s = seg; falar(e[0] + (e[2] ? '. ' + e[2] : '')); };
    prox();
    cron = setInterval(() => { if (!document.getElementById('cronTxt')) return parar(); s--; const [e] = passos[i] || [['']]; $('#cronTxt').textContent = `${e[0]} · ${s}s`; if (s === 5) falar('Cinco segundos'); if (s <= 0) { i++; prox(); } }, 1000);
  };
  $('#trFeito').onclick = async () => { try { const t = await getDaily(hojeISO(), 'treino'); await setDaily(hojeISO(), 'treino', { ...t, voltas: Math.max(t.voltas || 0, T.voltas), minutos: min, obs: t.obs || `Treino de ${min} min pelo app` }); toast('Treino registrado'); } catch (e) { err(e); } };
}

// ---------- CONFIRMAR O DIA POR VOZ ----------
const semAcento = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const NUM_PAL = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12 };
const REF_PAL = [['cafe', /cafe( da manha)?/], ['almoco', /almoco/], ['tarde', /lanche da tarde|tarde/], ['noite', /lanche da noite|noite|janta/], ['ceia', /ceia/]];
function interpretarFala(txt) {
  const t = semAcento(txt);
  const marcas = [];
  REF_PAL.forEach(([k, re]) => { const r = new RegExp(re.source, 'g'); let m; while ((m = r.exec(t))) marcas.push([m.index, k]); });
  marcas.sort((a, b) => a[0] - b[0]);
  const ref = {};
  marcas.forEach(([pos, k], i) => {
    const trecho = t.slice(pos, i + 1 < marcas.length ? marcas[i + 1][0] : t.length);
    const exc = [...trecho.matchAll(/(?:nao comi|sem|tirei|pulei)(?: o| a| os| as)? ([a-z]+)/g)].map((m) => m[1]).filter((w) => !['nada', 'nenhum', 'tudo'].includes(w));
    const antes = t.slice(Math.max(0, pos - 14), pos);
    const nada = (/(nao comi nada|pulei|nao fiz|nao tomei|nao jantei|nao almocei)/.test(trecho) || /(pulei|nao comi|nao fiz|sem)( o| a)? $/.test(antes)) && !exc.length;
    ref[k] = nada ? { tudo: false, exc: [] } : { tudo: true, exc };
  });
  if (/comi tudo|tudo certo|tudo como planejado|segui tudo/.test(t) && !marcas.length) REF_PAL.forEach(([k]) => (ref[k] = { tudo: true, exc: [] }));
  let copos = null; const mA = t.match(/(\d+|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze) copos?/);
  if (mA) copos = Number(mA[1]) || NUM_PAL[mA[1]];
  const mL = t.match(/(\d+(?:[.,]\d)?|um|uma|dois|tres) (?:litros?|l\b)/); if (mL && copos == null) copos = Math.round((parseFloat(String(mL[1]).replace(',', '.')) || NUM_PAL[mL[1]]) * 4);
  let treino = null;
  if (/nao (fiz|treinei)|sem treino|nao fiz (o )?(treino|exercicio)/.test(t)) treino = false; else if (/(fiz|treinei|fiz o) (treino|exercicio)|treinei/.test(t)) treino = true;
  let sono = null; const mS = t.match(/(?:dormi|sono) (?:nota |)(\d+|bem|mal|pessimo|otimo)/); if (mS) sono = Number(mS[1]) || { bem: 8, otimo: 10, mal: 4, pessimo: 2 }[mS[1]];
  return { ref, copos, treino, sono };
}
function vozHTML() {
  const ok = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  return `<div class="card voz"><div class="row" style="align-items:center"><button class="b" id="vozBtn" ${ok ? '' : 'disabled'} style="display:flex;gap:8px;align-items:center">${svgIc('mic')} Falar como foi o dia</button>
  <span class="mut" style="flex:1">${ok ? 'Ex.: "comi tudo no café, no almoço não comi a mandioca, bebi 8 copos de água e fiz o treino".' : 'Este navegador não aceita voz. Use o Chrome.'}</span></div><div id="vozRes"></div></div>`;
}
function ligarVoz(dia) {
  const b = $('#vozBtn'); if (!b || b.disabled) return;
  b.onclick = () => {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, rec = new R();
    rec.lang = 'pt-BR'; rec.interimResults = false; rec.maxAlternatives = 1;
    b.textContent = '🎙 Ouvindo… fale agora'; b.disabled = true;
    rec.onresult = (e) => mostrarConfirmacao(dia, e.results[0][0].transcript);
    rec.onerror = (e) => toast(e.error === 'not-allowed' ? 'Permita o microfone nas configurações do navegador' : 'Não entendi. Tente de novo.');
    rec.onend = () => { b.innerHTML = `${svgIc('mic')} Falar como foi o dia`; b.disabled = false; };
    rec.start();
  };
}
function mostrarConfirmacao(dia, fala) {
  const r = interpretarFala(fala);
  const nomes = Object.fromEntries(D.REFEICOES.map((x) => [x.key, x.nome]));
  const linhas = [];
  Object.entries(r.ref).forEach(([k, v]) => {
    const inputs = [...document.querySelectorAll(`.ml[data-meal="${k}"]`)];
    const fora = inputs.filter((i) => v.exc.some((w) => semAcento(i.dataset.nome).includes(w.slice(0, 5))));
    linhas.push(`${nomes[k]}: ${!v.tudo ? 'não comeu' : fora.length ? 'comeu tudo, menos ' + fora.map((i) => i.dataset.nome).join(', ') : 'comeu tudo como planejado'}`);
  });
  if (r.copos != null) linhas.push(`Água: ${r.copos} copos`);
  if (r.treino != null) linhas.push(`Treino: ${r.treino ? 'feito' : 'não feito'}`);
  if (r.sono != null) linhas.push(`Sono: nota ${r.sono}`);
  $('#vozRes').innerHTML = `<div class="alert" style="margin-top:8px"><div class="mut">Você disse: "${esc(fala)}"</div>${linhas.length ? `<b>Entendi assim:</b><ul>${linhas.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><div class="row"><button class="b" id="vozOk">Está certo, gravar</button><button class="s" id="vozNo">Falar de novo</button></div>` : '<b>Não entendi nenhuma refeição, água ou treino. Tente falar de novo, citando a refeição.</b>'}</div>`;
  const no = $('#vozNo'); if (no) no.onclick = () => $('#vozBtn').click();
  const ok = $('#vozOk'); if (!ok) return;
  ok.onclick = async () => {
    try {
      Object.entries(r.ref).forEach(([k, v]) => document.querySelectorAll(`.ml[data-meal="${k}"]`).forEach((i) => {
        const fora = v.exc.some((w) => semAcento(i.dataset.nome).includes(w.slice(0, 5)));
        i.value = v.tudo && !fora && i.dataset.plan ? i.dataset.plan : v.tudo && !fora ? i.value : '';
      }));
      if (r.copos != null) { const a = await getDaily(dia, 'agua'); await setDaily(dia, 'agua', { ...a, copos: r.copos }); }
      if (r.treino != null) { const tr = await getDaily(dia, 'treino'); await setDaily(dia, 'treino', { ...tr, voltas: r.treino ? Math.max(tr.voltas || 0, 1) : 0 }); }
      if (r.sono != null) { const so = await getDaily(dia, 'sono'); await setDaily(dia, 'sono', { ...so, qualidade: r.sono }); }
      try { const mm = await getDaily(dia, 'missoes'); await setDaily(dia, 'missoes', { ...mm, voz: true }); } catch (_) {}
      if (r.copos != null) { const lq = await getDaily(dia, 'liquidos'); if ((lq.itens || []).length) { const at = resumoLiquidos(lq).por.agua || 0; if (r.copos * 250 > at) await adicionarLiquido(dia, 'agua', r.copos * 250 - at); } }
      if (Object.keys(r.ref).length) $('#ml_save').click(); else { toast('Gravado'); renderHoje(); }
    } catch (e) { err(e); }
  };
}
