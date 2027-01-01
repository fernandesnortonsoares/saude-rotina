import { createClient } from 'npm:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const cfg = async (k: string) => (await sb.rpc('privado_config', { p: k })).data as string;

const REFEICOES = [
  { key: 'cafe', nome: 'café da manhã', h: 6, m: 30 },
  { key: 'almoco', nome: 'almoço', h: 12, m: 30 },
  { key: 'tarde', nome: 'lanche da tarde', h: 15, m: 30 },
  { key: 'noite', nome: 'lanche da noite', h: 19, m: 0 },
  { key: 'ceia', nome: 'ceia', h: 21, m: 0 }
];
const CONTA = ['agua', 'suco', 'suco_pouco', 'suco_acucar', 'cha', 'leite', 'zero', 'sopa', 'outro'];
// vários textos por aviso, sorteados pelo dia, para não cansar
const TX: Record<string, string[]> = {
  refeicao: ['Veja a receita do dia e registre no app. Um toque em "Comi como planejado" já resolve.', 'Sua refeição está planejada. Bom apetite, e registre com um toque!', 'Coma sem pressa e sem celular. Depois é só marcar no app.', 'Prato colorido, mastigação calma. Registre quando terminar.', 'Hora de cuidar do corpo com comida de verdade.', 'Não pule esta refeição: ela ajuda a evitar fome exagerada depois.', 'Confira o prato de hoje no app. Se não gostar, dá para trocar.', 'Bom apetite! Um toque no app e o registro está feito.', 'Sente-se, respire e aproveite a refeição.', 'Comida no horário ajuda a manter a energia estável.', 'Seu plano de hoje está pronto no app. É só seguir.', 'Que tal um copo de água antes de comer?', 'Refeição planejada é refeição tranquila. Bom apetite!', 'Coma devagar: o corpo leva 20 minutos para avisar que está satisfeito.', 'Hora de abastecer. Proteína, verdura e calma no prato.', 'Mais uma refeição cuidada é mais um ponto no seu dia.', 'Lembrete do seu plano: hora de comer bem.', 'Registre pela voz se preferir: é só falar.', 'Seu corpo agradece a refeição no horário.', 'Prato montado, celular de lado. Bom apetite!'],
  levantar: ['Fique 2 minutos em pé e suba 15 vezes na ponta dos pés.', 'Hora da pausa ativa: caminhe 3 minutos pela casa ou escritório.', 'Levante, estique os braços para cima e gire os ombros.', 'Faça 10 agachamentos leves ou sentar-e-levantar da cadeira.', 'Vá buscar um copo de água a pé. Corpo e glicose agradecem.', 'Pausa rápida: alongue o pescoço e as costas por 1 minuto.', 'Suba um lance de escada, se tiver por perto.', 'Mexa-se por 2 minutos: seus músculos usam o açúcar do sangue.', 'Levante e caminhe enquanto pensa no próximo passo do trabalho.', 'Ombros para trás, queixo levemente recolhido. Agora levante um pouco.', 'Dois minutos de movimento renovam a concentração.', 'Que tal atender a próxima ligação em pé?', 'Levante, respire fundo três vezes e volte com mais energia.', 'Faça 10 elevações de joelho, uma perna de cada vez.', 'Ande até a janela e olhe para longe por um minuto.', 'Pausa ativa: gire os punhos e os tornozelos.', 'Fique em pé e faça 10 círculos com os braços.', 'Seu corpo pede movimento. Levante por 2 minutos.', 'Hora de esticar as pernas!', 'Pequenas pausas evitam grandes dores. Levante agora.'],
  caminhar: ['Que tal 10 minutos de caminhada leve agora? Sem pressa e sem suar.', 'Uma voltinha leve depois de comer ajuda a controlar o açúcar no sangue.', 'Caminhe 10 minutos pela casa, quintal ou rua.', 'Hora da caminhada leve pós-refeição. Leve alguém junto!', 'Passos leves agora ajudam a digestão.', 'Dez minutos de caminhada e a refeição rende melhor no corpo.', 'Ande pela casa enquanto organiza alguma coisa.', 'Uma volta no quarteirão é o suficiente.', 'Caminhar depois de comer: simples e eficaz.', 'Coloque uma música e caminhe 10 minutos.', 'Hora de mexer as pernas, sem pressa.', 'Caminhada leve, conversa boa: chame alguém.', 'Evite deitar logo depois de comer. Caminhe um pouco.', 'Seus músculos usam o açúcar da refeição quando você anda.', 'Passeio curto pós-refeição: o corpo agradece.', 'Dez minutos agora valem pontos e saúde.', 'Dê uma volta tranquila antes de sentar de novo.', 'Uma caminhada curta ajuda a evitar o sono pós-almoço.', 'Bora dar uns passos?', 'Caminhe no seu ritmo, sem suar.'],
  respirar: ['Antes de dormir: 2 minutos de respiração lenta no app.', 'Desacelere: puxe o ar em 4 e solte em 6, por 2 minutos.', 'Prepare o sono com a respiração guiada.', 'Feche o dia com calma: abra a respiração guiada.', 'Hora de desligar: respire devagar e solte os ombros.', 'Dois minutos de respiração e a mente fica mais leve.', 'Respire pela barriga e prepare-se para dormir.', 'Deixe o dia ir embora a cada expiração.', 'A respiração lenta avisa o corpo que é hora de descansar.', 'Antes da cama, um momento só seu: respire.', 'Telas desligadas, respiração lenta, sono melhor.', 'Respire em 5 e solte em 5. Simples assim.', 'Mente agitada? Dois minutos de respiração ajudam.', 'Encerre o dia com calma.', 'Seu ritual da noite começa com a respiração.', 'Solte o ar devagar e sinta o corpo relaxar.', 'Respire fundo: amanhã é outro dia.', 'Faça a respiração caixa: 4, 4, 4, 4.', 'Prepare o corpo para uma noite tranquila.', 'Desacelere antes de dormir.'],
  seq: ['Falta só registrar o dia. Um toque em "Comi como planejado" ou falar pelo microfone já resolve.', 'Não perca sua sequência! Registre qualquer coisa do dia.', 'Um registro rápido mantém seus dias seguidos.', 'Você chegou longe. Registre hoje e continue.', 'Sua sequência conta com você hoje.', 'Dois toques no app e o dia está salvo.', 'Fale pelo microfone como foi o dia e pronto.', 'Não deixe a chama apagar: registre agora.', 'Mais um dia na conta? Registre antes de dormir.', 'Seu eu de amanhã agradece o registro de hoje.', 'Lembre-se: com 30 pontos o dia já conta.', 'A sequência está quase lá. Falta pouco!', 'Registre o sono, a água ou uma refeição. Qualquer coisa vale.', 'Que tal fechar o dia com o registro feito?', 'Você tem um dia de folga guardado? Mesmo assim, registre!', 'Constância é isso: registrar até nos dias corridos.', 'Uma refeição registrada já ajuda a manter a sequência.', 'Seu progresso merece continuar. Registre hoje.', 'Antes de deitar, marque como foi o seu dia.', 'Falta pouco para manter seus dias seguidos.']
};
const tx = (k: string, dia: string, extra = 0) => { const a = TX[k]; const n = Number(dia.replaceAll('-', '')) + extra; return a[n % a.length]; };

function agoraSP() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)!.value;
  return { dia: `${g('year')}-${g('month')}-${g('day')}`, min: Number(g('hour')) % 24 * 60 + Number(g('minute')), wd: g('weekday') };
}

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, content-type, apikey, x-client-info' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  webpush.setVapidDetails('mailto:fernandesnortonsoares@gmail.com', await cfg('vapid_public'), await cfg('vapid_private'));
  // aviso de teste pedido pelo próprio app (usuário logado)
  if (req.headers.get('x-cron-secret') !== (await cfg('cron_secret'))) {
    const tok = (req.headers.get('authorization') || '').replace('Bearer ', '');
    const { data: u } = await sb.auth.getUser(tok);
    if (!u?.user) return new Response('proibido', { status: 403, headers: CORS });
    const { data: ss } = await sb.from('push_subscriptions').select('*').eq('user_id', u.user.id);
    let ok = 0, erro = '';
    for (const s of ss || []) {
      try { await webpush.sendNotification(s.dados, JSON.stringify({ title: 'Avisos ligados ✔', body: 'Pronto! É assim que os lembretes do Saúde e Rotina vão chegar.', tag: 'teste' })); ok++; }
      catch (e) { erro = String((e as { statusCode?: number }).statusCode || e); }
    }
    await sb.from('profiles').update(ok ? { push_ok_em: new Date().toISOString(), push_erro: null } : { push_erro: erro || 'sem aparelho', push_erro_em: new Date().toISOString() }).eq('id', u.user.id);
    return new Response(JSON.stringify({ ok, aparelhos: (ss || []).length, erro }), { headers: { ...CORS, 'Content-Type': 'application/json' } });
  }
  const t = agoraSP();
  const { data: subs } = await sb.from('push_subscriptions').select('*');
  let enviados = 0;
  for (const s of subs || []) {
    const { data: p } = await sb.from('profiles').select('valid_until,is_admin,config,status').eq('id', s.user_id).maybeSingle();
    if (!p || (!p.is_admin && (p.status !== 'ativo' || !p.valid_until || new Date(p.valid_until) < new Date()))) continue;
    const pr = { refeicoes: true, agua: true, cobrar: true, balanco: true, semanal: true, volta: true, max_avisos: 12, ...(s.prefs || {}) };
    // horários pela hora que a pessoa acorda (padrão 06:00), deslocando de -2 h a +3 h
    const { data: av } = await sb.from('assessments').select('answers').eq('user_id', s.user_id).order('created_at', { ascending: false }).limit(1);
    const ac = String(av?.[0]?.answers?.acorda || '06:00').split(':').map(Number);
    const desl = Math.max(-120, Math.min(180, (ac[0] || 6) * 60 + (ac[1] || 0) - 360));
    const REF = REFEICOES.map((r) => { const m = r.h * 60 + r.m + (r.key === 'ceia' ? Math.min(desl, 60) : desl); return { ...r, h: Math.floor(m / 60), m: m % 60 }; });
    const wd = ({ Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 } as Record<string, number>)[t.wd];
    const { data: plan } = await sb.from('plan_items').select('meal').eq('user_id', s.user_id).eq('weekday', wd).eq('ativo', true);
    const { data: mls } = await sb.from('meal_logs').select('meal,tipo,qtd').eq('user_id', s.user_id).eq('dia', t.dia);
    const planejadas = REF.filter((r) => (plan || []).some((i) => i.meal === r.key));
    const anotada = (k: string) => (mls || []).some((l) => l.meal === k);
    const ue = s.ultimo_envio || {};
    const msgs: { k: string; title: string; body: string; actions?: unknown[]; url?: string; acoes?: Record<string, string> }[] = [];
    const janela = (h: number, m: number) => t.min >= h * 60 + m && t.min < h * 60 + m + 30;
    const acoesRef = (k: string) => ({ comi: `./?acao=comi&meal=${k}&dia=${t.dia}`, pulei: `./?acao=pulei&meal=${k}&dia=${t.dia}` });
    const botoesRef = [{ action: 'comi', title: '✔ Comi como planejado' }, { action: 'pulei', title: 'Pulei' }];
    if (pr.refeicoes) for (const r of REF) if (janela(r.h, r.m) && ue[r.key] !== t.dia && (plan || []).some((i) => i.meal === r.key)) msgs.push({ k: r.key, title: `Hora do ${r.nome}`, body: tx('refeicao', t.dia, r.h), actions: botoesRef, acoes: acoesRef(r.key) });
    // água: a cada 1h30, das 06:00 às 19:30 (10 copos de 250 ml); não avisa quem já está em dia
    if (pr.agua) for (let i = 0; i < 10; i++) {
      const m = 360 + desl + i * 90, k = 'agua' + (360 + i * 90);
      if (!(t.min >= m && t.min < m + 30) || ue[k] === t.dia) continue;
      const { data: dl } = await sb.from('daily_logs').select('categoria,dados').eq('user_id', s.user_id).eq('dia', t.dia).in('categoria', ['liquidos', 'agua']);
      const liq = dl?.find((x) => x.categoria === 'liquidos')?.dados, ag = dl?.find((x) => x.categoria === 'agua')?.dados;
      const total = liq?.itens?.length ? liq.itens.filter((x: [string, number]) => CONTA.includes(x[0])).reduce((a: number, x: [string, number]) => a + x[1], 0) : (ag?.copos || 0) * 250;
      const esperado = (i + 1) * 250;
      if (total >= esperado) { ue[k] = t.dia; continue; }
      const faltam = Math.ceil((esperado - total) / 250);
      msgs.push({ k, title: 'Hora da água 💧', body: `${faltam > 1 ? `Beba ${faltam} copos (${faltam * 250} ml)` : 'Beba 1 copo (250 ml)'}. Você está em ${Math.floor(total / 250)} de 10.`, actions: [{ action: 'beber', title: 'Bebi 1 copo' }] });
    }
    if (s.prefs?.levantar && !['Sat', 'Sun'].includes(t.wd)) {
      const passo = [30, 45, 60].includes(Number(s.prefs.levantar_min)) ? Number(s.prefs.levantar_min) : 60;
      for (let m = 9 * 60 + passo; m <= 17 * 60 + 30; m += passo) { if (m >= 12 * 60 && m < 13 * 60 + 30) continue; if (t.min >= m && t.min < m + 30 && ue['lev' + m] !== t.dia && ue.lev_ult !== t.dia + Math.floor(t.min / 30)) { msgs.push({ k: 'lev' + m, title: 'Pausa ativa 🦵', body: tx('levantar', t.dia, m) }); ue.lev_ult = t.dia + Math.floor(t.min / 30); break; } }
    }
    if (s.prefs?.caminhar) for (const [h, m] of [[13, 0], [19, 30]]) if (janela(h, m) && ue['cam' + h] !== t.dia) msgs.push({ k: 'cam' + h, title: 'Caminhada leve 🚶', body: tx('caminhar', t.dia, h) });
    if (s.prefs?.respirar && janela(21, 30) && ue.resp !== t.dia) msgs.push({ k: 'resp', title: 'Respiração antes de dormir 🌙', body: tx('respirar', t.dia), url: './?ir=respirar' });
    // cobrança: 1 hora depois do horário, refeição planejada e não anotada
    if (pr.cobrar) for (const r of planejadas) { const m = r.h * 60 + r.m + 60; if (r.key !== 'ceia' && t.min >= m && t.min < m + 30 && !anotada(r.key) && ue['cob' + r.key] !== t.dia) msgs.push({ k: 'cob' + r.key, title: `Você ainda não anotou o ${r.nome}`, body: 'Responda aqui mesmo, sem abrir o app.', url: './?ir=refeicoes', actions: botoesRef, acoes: acoesRef(r.key) }); }
    // balanço do dia às 21:00
    if (pr.balanco && janela(21, 0) && ue.balanco !== t.dia) {
      const feitas = planejadas.filter((r) => anotada(r.key) && r.key !== 'ceia');
      const trocas = (mls || []).filter((l) => l.tipo === 'troca').length;
      const faltam = planejadas.filter((r) => !anotada(r.key) && r.key !== 'ceia').map((r) => r.nome);
      const { data: dl } = await sb.from('daily_logs').select('categoria,dados').eq('user_id', s.user_id).eq('dia', t.dia).in('categoria', ['liquidos', 'agua', 'treino']);
      const liq = dl?.find((x) => x.categoria === 'liquidos')?.dados, ag = dl?.find((x) => x.categoria === 'agua')?.dados;
      const ml = liq?.itens?.length ? liq.itens.filter((x: [string, number]) => CONTA.includes(x[0])).reduce((a: number, x: [string, number]) => a + x[1], 0) : (ag?.copos || 0) * 250;
      const treino = !!dl?.find((x) => x.categoria === 'treino');
      const body = `Refeições: ${feitas.length} de ${planejadas.filter((r) => r.key !== 'ceia').length}${trocas ? ` (${trocas} troca${trocas > 1 ? 's' : ''})` : ''} · Líquidos: ${(ml / 1000).toFixed(1).replace('.', ',')} L · Treino: ${treino ? 'feito' : 'não anotado'}${faltam.length ? `. Falta anotar: ${faltam.join(', ')}.` : '. Dia completo! 👏'}`;
      msgs.push({ k: 'balanco', title: 'Balanço do seu dia', body, url: faltam.length ? './?ir=fechar' : './?ir=inicio', actions: faltam.length ? [{ action: 'fechar', title: 'Fechar o dia' }] : [], acoes: { fechar: './?ir=fechar' } });
    }
    if (pr.semanal && t.wd === 'Sun' && janela(20, 30) && ue.semanal !== t.dia) msgs.push({ k: 'semanal', title: 'Seu balanço da semana está pronto', body: 'Veja os dias completos, a refeição mais pulada, as trocas e as metas para a próxima semana.', url: './?ir=relatorio' });
    const ultimoRegistro = async () => {
      const { data: d1 } = await sb.from('daily_logs').select('dia').eq('user_id', s.user_id).order('dia', { ascending: false }).limit(1);
      const { data: d2 } = await sb.from('meal_logs').select('dia').eq('user_id', s.user_id).order('dia', { ascending: false }).limit(1);
      return [d1?.[0]?.dia, d2?.[0]?.dia].filter(Boolean).sort().pop();
    };
    if ((s.prefs?.parado || pr.volta) && janela(9, 0) && ue.parado !== t.dia) {
      const ult = await ultimoRegistro();
      const dias = ult ? Math.floor((new Date(t.dia).getTime() - new Date(ult).getTime()) / 86400000) : 99;
      if (dias >= 14 && dias < 99 && ue.volta14 !== ult) { msgs.push({ k: 'parado', title: 'O que atrapalhou? 💚', body: 'Conte em um toque e o app se ajusta a você: menos avisos, pratos mais práticos ou metas menores.', url: './?ir=motivo' }); ue.volta14 = ult; }
      else if (dias >= 7 && dias < 14 && ue.volta7 !== ult) { const seqM = p.config?.resumo?.seq_maior || p.config?.seq_maior || 0; msgs.push({ k: 'parado', title: 'Você já conquistou muito', body: `${seqM ? `Sua maior sequência foi de ${seqM} dias. ` : ''}Recomeçar é só anotar uma refeição hoje. Um toque e pronto.`, url: './?ir=inicio' }); ue.volta7 = ult; }
      else if (dias >= 3 && dias < 7) msgs.push({ k: 'parado', title: 'Sentimos sua falta', body: 'A sua disciplina é o principal componente do sistema. Que tal registrar o sono de hoje?' });
    }
    // sequência em risco às 20:00
    const seq = p.config?.resumo?.seq || 0;
    if (janela(20, 0) && ue.seq !== t.dia && seq > 0) {
      const ult = await ultimoRegistro();
      if (ult !== t.dia) msgs.push({ k: 'seq', title: `Seus ${seq} dias seguidos estão em risco 🔥`, body: tx('seq', t.dia) });
    }
    if (!ue.cont || ue.cont.dia !== t.dia) ue.cont = { dia: t.dia, n: 0 };
    for (const m of msgs) {
      if (ue.cont.n >= Number(pr.max_avisos || 12)) break; // limite de avisos por dia escolhido pela pessoa
      try {
        await webpush.sendNotification(s.dados, JSON.stringify({ title: m.title, body: m.body, tag: m.k, actions: m.actions, url: m.url, acoes: (m as { acoes?: unknown }).acoes }));
        ue[m.k] = t.dia; enviados++; ue.cont.n++;
        await sb.from('profiles').update({ push_ok_em: new Date().toISOString(), push_erro: null }).eq('id', s.user_id);
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        await sb.from('profiles').update({ push_erro: code === 404 || code === 410 ? 'aparelho desligou os avisos' : 'erro ' + (code || 'de envio'), push_erro_em: new Date().toISOString() }).eq('id', s.user_id);
        if (code === 404 || code === 410) { await sb.from('push_subscriptions').delete().eq('id', s.id); break; }
      }
    }
    await sb.from('push_subscriptions').update({ ultimo_envio: ue }).eq('id', s.id);
  }
  return new Response(JSON.stringify({ ok: true, enviados, hora: t }), { headers: { 'Content-Type': 'application/json' } });
});
