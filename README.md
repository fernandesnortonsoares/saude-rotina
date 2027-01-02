# Saúde e Rotina

App web instalável (PWA) para medir e organizar alimentação, exercícios, sono, emoções, hábitos e exames. Ele **não substitui** médico ou nutricionista e **nunca indica remédios, suplementos ou doses**: só alimentação, exercícios e rotina.

- Endereço: https://fernandesnortonsoares.github.io/saude-rotina/
- Banco de dados: Supabase, projeto **Saude e Rotina** (`sacxnnvxexbtgsstrzyc`, região São Paulo)
- Versão do treinamento: veja `ajuda.js` (`AJUDA.VERSAO`)

## Visual

Paleta principal índigo e violeta com destaque coral (`--ac`, `--ac2`), fonte Nunito, cartões arredondados, barra de navegação flutuante e uma cor própria para cada área (`--c1` a `--c9`), com versão para modo escuro.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | Estrutura da página, estilos e barra de navegação |
| `app.js` | Toda a lógica: login, telas, regras, relatórios, administração |
| `data.js` | Dados de referência: refeições e horários, plano modelo, exercícios, programa emocional, questionário e regras de exames |
| `ajuda.js` | Treinamento de uso do sistema e novidades da versão |
| `manifest.json`, `icon.svg` | Instalação no celular |

## Versão 2.7 (20/12/2026)

- Repaginação: tema verde-petróleo (#0E4F4A) com destaque laranja, sem degradês pesados, modo escuro; bloco de estilos "Repaginação 2.7" no fim do `<style>` do `index.html`.
- Ícone: gerado no Canva (opção 162.6 escolhida pelo Norton), em `img/icon-*.png` (manifest, favicon, apple-touch, notificações). Ilustrações de apoio em `img/apoio-*.png` nos grupos do Mais.
- Fotos: 97 fotos do Pexels aprovadas pelo Norton (`fotos-aprovadas.json`, embutidas no `v7.js`), em faixas no Início, no Treino e no login, por sexo do perfil e hora do dia; tela de créditos `creditos`. `escolha-fotos.html` é a página usada para a aprovação (fora do app).
- Frases: `frases.js` com cerca de 620 frases novas escritas uma a uma (12 temas, perguntas, curiosidades, minidesafios e momentos), mais as 115 originais; `escolherFrase()` alterna temas, segue o objetivo e a idade, respeita momentos especiais, não repete por pessoa (`config.frases_vistas`) e guarda favoritas e recusadas (`frases_fav`, `frases_nao`).
- Edge Function `lembretes` v5: 20 textos por tipo de aviso.

## Versão 2.6 (20/12/2026)

- `v6.js`: receitas geradas por combinação (proteínas × 8 preparos, saladas, verduras × 4 preparos, raízes × 4 preparos, frutas × acompanhamento, ovos, sopas, ceias), cerca de 320 no total; frutas da estação (`meses`); rodízio `semanaISO*7 + dia` sem repetir em dias seguidos; trocas e "não gostei" em `profiles.config` (`trocas`, `nao_gostei`); porções por objetivo (`fatorPorcao`: emagrecer 0,85, ganhar 1,15), aplicadas em `planejado`, lista de compras e nutrientes; filtros por tempo de cozinhar e economia.
- Treinos por perfil (`EXS2`, `nivelUsuario`, `locaisUsuario`): casa, halteres, elástico, academia, ar livre e sentado; níveis com progressão a cada 4 semanas; semana montada (`tipoDoDia`), minutos semanais, lista de segurança, 45 e 60 minutos.
- 61 missões (`missoesDoDia` sem repetir em dias seguidos), 380 frases, 12 desafios mensais, bônus do dia, 40+ medalhas, 52 práticas emocionais, respiração em 4 ritmos.
- Avaliação: `nivel`, `local_treino`, `apoio_em_pe`, `trabalho_tipo`, `trabalho_turno`, `cozinhar_tempo`, `economizar`.
- Edge Function `lembretes` v4: textos sorteados, pausa ativa configurável (`levantar_min`), caminhada pós-refeição (`caminhar`) e respiração às 21:30 (`respirar`, abre `?ir=respirar`).

## Versão 2.5 (20/12/2026)

- `v5.js`: desenhos animados originais dos exercícios (`ANIM`, poses A/B interpoladas, desenhados em SVG; desligáveis em `config.sem_animacao` e respeitando "reduzir movimento"), exercícios novos e dia leve, respiração guiada (`renderRespirar`), jejum opcional com bloqueio (`jejumBloqueio`), dica da fruta, 4 pilares no relatório semanal, frases novas.
- Restrições por pessoa: `receitaDoDia` filtra as receitas por `nao_come`, `alergias`, `dieta_tipo`, `nao_gosta` e marca `acucar` para quem tem diabetes; sem opção, mostra `vazio`. Alimentos novos: arroz, feijão, aveia, pão integral, mel, tâmara, berinjela, gengibre.
- Edge Function `lembretes` v3: lembrete opcional para levantar (dias úteis, 9h às 17h).
- Ideias vindas dos posts compartilhados pelo Norton com a help2u no Instagram (só as ideias; nenhum texto ou desenho copiado).

## Versão 2.4 (20/12/2026)

- `v4.js`: Início novo (`renderInicioV4`), líquidos (`daily_logs` categoria `liquidos` com `itens: [tipo, ml, hora]`, mantendo `agua.copos` em dia para os relatórios antigos; sopa da noite somada sozinha), pontos (`avaliarDia`), sequência com dias de folga (`calcularSequencia`, guardada em `profiles.config`: `folgas`, `folga_dias`, `folga_ganha_ate`, `resumo`), missões do dia (`MISSOES`, manuais em `daily_logs` `missoes`), missão do mês, níveis (`NIVEIS`), comemoração e dupla de meta.
- Banco: tabela `duplas` (RLS com `is_active()`), funções `minhas_duplas()`, `aceitar_dupla()`, `sair_dupla()`; a dupla vê só o `config.resumo` da outra pessoa (sequência, pontos do dia, nível).
- Edge Function `lembretes` v2: água a cada 1h30 das 06:00 às 19:30 com a quantidade, só para quem está atrasado, com o botão "Bebi 1 copo" (abre `?beber=250`); aviso às 20:00 quando a sequência está em risco.
- Inspirado no Duolingo (sequência, proteção da sequência, pontos, missões, comemoração, amigos). Ligas semanais ficaram para o futuro.

## Versão 2.3 (20/12/2026)

- `v3.js`: barra de baixo no padrão do Cupom, uai! (presa embaixo, ícones de traço, aba ativa com risco em cima), tela Mais em sanfona com quadros em 2 colunas e o último tocado em destaque, botão "‹ Mais" nas telas do Mais.
- Frase do dia (`FRASES`, 100 frases escritas pela equipe, sem fé), troca diária.
- Treino pelo tempo (`EXS`, `montarTreino`): 5 a 30 minutos, tira exercícios conforme joelho, coluna, ombro e pressão na avaliação; cronômetro com voz (speechSynthesis). Grava em `daily_logs` treino.
- Registrar por voz: reconhecimento de fala do navegador (Chrome, pt-BR, gratuito) e interpretação local (`interpretarFala`): refeições com exceções, copos ou litros de água, treino e nota do sono. Sempre pede confirmação antes de gravar.
- A tela de exercícios será revista com o conteúdo que o Norton compartilhou com a help2u no Instagram.

## Versão 2.2 (20/12/2026)

- Menu de baixo com 3 telas fixas (Início, Registrar, Relatório) e o botão Mais, que abre uma folha (`#maisFolha`) com as demais telas. Administração só aparece para administradores.

## Versão 2.1 (20/12/2026)

- `receitas.js` → função `ajustarEnergia()`: raiz ×1,6, ceia e sopa ×1,4, proteína ×1,2, azeite na salada (10 g) e na verdura (8 g), banana (90 g) na fruta da tarde, fígado 100 g. Média de cerca de 2.000 kcal por dia (sem contar a noite livre de segunda). No dia do fígado a vitamina A passa do limite diário; como é uma vez por semana, o painel mostra só o aviso.
- Planos já carregados se atualizam sozinhos, porque as quantidades vêm das receitas.

## Versão 2.0 (20/12/2026)

- `alimentos.js`: 60 alimentos com 25 nutrientes por 100 g (TACO/NEPA-UNICAMP; vitaminas D, E, K, B12, folato e selênio aproximados do USDA).
- `receitas.js`: receitas, grupos de variação, plano modelo por grupos (`PLANO_GRUPOS`), rodízio `(dia da semana + semana ISO) % tamanho do grupo`, metas de nutrientes (DRI, Mifflin) e divisão por refeição.
- `v2.js`: telas Receitas, Lista de compras, Nutrientes, Medidas, Conquistas, Relatório para o médico, Lembretes e Privacidade/consentimento (LGPD). Carregado antes do `app.js`.
- `sw.js`: service worker das notificações.
- `plan_items.receita` guarda o grupo; quando preenchido, a quantidade planejada é o peso da receita do dia.
- Medidas ficam em `daily_logs` com categoria `medidas` (peso, pas, pad, glicemia).
- Notificações: tabela `push_subscriptions` (RLS do dono), Edge Function `lembretes` (Web Push com chaves VAPID guardadas em `privado.config`) chamada pelo pg_cron a cada 30 minutos.
- LGPD: consentimento em `profiles.config.consent_v`; exportação em JSON; `excluir_minha_conta()` apaga a conta e tudo em cascata.
- Pendente: lembretes por e-mail (precisa de conta num serviço de envio, como Resend).

## Telas

| Tela | Função |
|---|---|
| Início | Painel: destaque com anel de progresso da dieta e estrelas das 5 metas do dia, avisos, resumo de hoje e dos últimos 7 dias, atalhos coloridos para tudo |
| Registrar | Sono, refeições (peso comido por item, troca, fora do plano), água e sucos, treino, leitura e lazer, redes sociais, sol, tempo sentado, humor, estresse, finanças e hábitos |
| Plano | Plano semanal editável, plano modelo, sugestões para aceitar ou recusar |
| Avaliação | Questionário completo (saúde com todas as condições com o mesmo peso, cirurgias, tratamentos, remédios só para alertas, vacinas do Calendário Nacional 2026, rotina, alimentação, finanças, sono, atividade, hábitos do dia a dia e redes sociais, vícios, saúde sexual), perguntas conforme o sexo, desenho de como medir a cintura e geração de alertas e sugestões |
| Exames | Registro com referência do laudo, lista conforme o sexo (PSA e testosterona; estradiol e FSH), histórico, evolução e sugestões |
| Emocional | Programa laico de 10 semanas, uma característica por semana |
| Relatórios | 7 e 30 dias, impacto, dia a dia e relatório da semana |
| Avaliar o app | Pesquisa de satisfação, sempre disponível (inclusive com acesso vencido) |
| Como usar | Treinamento de uso e novidades |
| Admin | Só administradores: usuários, validade, pesquisas e resultados |

## Banco de dados (Supabase)

| Tabela | Conteúdo |
|---|---|
| `profiles` | Nome, e-mail, validade (`valid_until`), administrador (`is_admin`), configurações (`config`) |
| `assessments` | Respostas do questionário (`answers` em JSON) |
| `plan_items` | Itens do plano por dia da semana e refeição |
| `meal_logs` | Refeições registradas: plano, troca ou extra, com quantidade |
| `daily_logs` | Registros diários por categoria: sono, agua, treino, rotina, emocional, habitos |
| `exam_results` | Exames com valor e referência |
| `plan_suggestions` | Sugestões geradas, com status pendente, aceita ou recusada |
| `survey_campaigns`, `survey_responses` | Pesquisas de satisfação disparadas e respostas |

## Regras importantes

- **Aviso em todas as telas:** o questionário serve para personalizar a rotina e as sugestões. Ele não é diagnóstico e não substitui o médico ou o nutricionista. Mudanças em remédios dependem sempre do médico.
- **Todas as condições com a mesma ênfase:** nenhuma doença é tratada como principal; as regras se somam e vale a mais restritiva.
- **Vacinas:** lista baseada no Calendário Nacional de Vacinação 2026; revisar a cada nova Instrução Normativa do Ministério da Saúde.
- **Programa emocional:** lições escritas pela equipe com base em princípios de resiliência emocional, sem citar a origem, revisadas por psicólogo antes do lançamento.

- **Validade:** todo cadastro começa com 30 dias. Depois da data, o banco recusa leitura e gravação de todos os dados (função `is_active()` nas políticas de segurança). Só a pesquisa de satisfação continua liberada.
- **Só o administrador muda a validade**, pela função `admin_definir_validade`. O usuário não consegue alterar `valid_until` nem `is_admin`.
- **Administradores automáticos:** contas criadas com nortonsoaresfernandes@gmail.com ou fernandesnortonsoares@gmail.com. Administradores usam o app sem prazo.
- **Privacidade:** cada pessoa só vê os próprios dados. O administrador vê a lista de usuários e o uso, e as respostas da pesquisa de satisfação.
- **Lembretes:** quem fica 3 dias sem registrar vê o lembrete de disciplina no painel; o relatório semanal aparece toda semana.

## Como atualizar

1. Alterar os arquivos e testar.
2. **Atualizar o treinamento em `ajuda.js`**: lições afetadas, lista de NOVIDADES e `VERSAO`. Ao mudar a versão, todos veem o aviso de novidades no painel.
3. **Atualizar este README.**
4. Enviar para o GitHub (`main`); o GitHub Pages publica sozinho.

## Próximos passos (anotados)

- [ ] Frases de motivação: reunir 1000 frases para exibir no app (por exemplo, uma por dia no painel de início). Ainda não iniciado.


## Versão 2.8 (21/12/2026)
- Ilustrações 3D (Canva) dos exercícios em `img/ex/`, ligadas em `v8.js` (`EX_IMG`); boneco de palito fica só de reserva.
- Nome da refeição no botão da tela inicial; cards Líquidos/Sono/Dieta abrem o registro; botão de trocar prato único; descrição do café corrigida.

## Versão 2.9 (21/12/2026)
- Botão "Trocar pelo plano modelo" em Meu plano (apaga os itens do plano com confirmação e chama `carregarModelo`; registros de refeições são mantidos).

## Versão 2.10 (21/12/2026)
- Aba Registrar virou menu (`renderRegistrar` em v8.js). Cada seção abre em tela própria via `abrirSecao(sec)` → rota `reg`, que reaproveita `renderHoje` e mostra só a seção (`filtrarSecao`).
- Cards da tela inicial chamam `abrirSecao`.

## Versão 2.11 (21/12/2026)
- Troca rápida no cartão Agora (`abrirTrocaRapida` em v8.js): item trocado grava `meal_logs` tipo `troca` com o `plan_item_id` e a quantidade planejada (conta como cumprido); sugestões por tipo filtradas por `restricoes()`.

## Versão 2.12 (21/12/2026) — cadastro e controle de acesso
- `profiles`: novas colunas `cpf` (único), `cidade`, `whatsapp`, `status` (pendente/ativo/bloqueado/recusado), `status_em`.
- `is_active()` exige `status = 'ativo'` e `valid_until >= now()` (ou admin). Trigger `proteger_perfil` impede o usuário de mudar status, validade, CPF e admin.
- RPCs: `admin_status(p_user, p_status, p_dias)` (aprovar com 30 dias, bloquear, desbloquear, recusar), `admin_definir_validade` (liberar até a data), `cpf_em_uso` (cadastro), `admin_usuarios` com CPF, cidade, WhatsApp, situação e dias na semana.
- App: cadastro com CPF validado; telas "Cadastro recebido" e "Acesso bloqueado"; Administração com resumo, cadastros esperando aprovação, Liberar +15/30/60/90 ou data, WhatsApp e Bloquear; aviso no Mais; senha numérica local (como no Cupom, uai!).

## Versão 2.13 (21/12/2026)
- Refeições: botão ✕ (desmarcar) em todo item do plano já anotado e "Desmarcar tudo" por refeição (apaga os `meal_logs` do dia e da refeição).

## Versão 2.14 (21/12/2026)
- Avaliação da troca (`mostrarAvaliacaoTroca` em v8.js): compara o item planejado (receita ou tabela) com o substituto (ALIMENTOS + `ALIM_TROCA`, valores aproximados TACO), sinais verde/amarelo/vermelho e dicas para as próximas refeições; aviso do médico só para quem informou condição de saúde.
- "Troquei por outro" pede "No lugar de" e grava a troca ligada ao item do plano.

## Versão 2.15 (21/12/2026)
- Líquidos: novos tipos `suco_pouco` e `suco_acucar` (contam na meta) com alerta de glicose para quem tem diabetes.

## Versão 2.16 (21/12/2026)
- Líquidos: suco pede a fruta (`SUCOS` em v4.js, açúcar natural aproximado por 100 ml) e grava `[tipo, ml, hora, fruta]`; açúcar do dia = fruta + adoçado (`ACUCAR_ADD`), com alerta acima de 25 g (diabetes) ou 50 g.

## Versão 2.17 (30/12/2026) — avisos e balanços
- Diagnóstico: nenhum aparelho cadastrado em `push_subscriptions` e a chamada do pg_cron à função `lembretes` estourava o limite de 5 s (`net._http_response.timed_out`). O job passa a usar `timeout_milliseconds := 60000`.
- Função `lembretes` (v6): conta os novos sucos; cobrança 1 h depois de refeição planejada sem registro (`cob<meal>`), balanço do dia às 21:00, balanço semanal no domingo 20:30 (antes segunda 08:00); aviso de teste quando chamada pelo próprio usuário (JWT); grava `profiles.push_ok_em` / `push_erro` / `push_erro_em`; respeita `status` do cadastro.
- App (`v9.js`): alerta de avisos desligados, cartão "Faltou anotar" (tipo `pulou` em `meal_logs`), balanço do dia (nutrientes x `metasNutrientes`), atalhos de líquidos, balanço da semana no Relatório (`renderRelatorioV9`), coluna de avisos na Administração. `?ir=` aceita as seções do Registrar.

## Versão 2.18 (Fase 1: cozinha e variedade)
- `v10.js`: gerador de receitas por combinação (ovos, frutas, saladas, verduras, raízes, carnes, sopas, latas, ceias e complementos), chegando a 2.199 receitas; evita nomes repetidos no grupo; berinjela e gengibre na tabela.
- Rodízio de 182 dias: ordem própria por pessoa (hash do usuário) e índice pelo número do dia; modos `config.variedade` = max | fav | pouco; `config.fixos` (1x por semana), `config.fav`, `config.notas`, `config.nao_gostei`.
- `receitaHTML` nova (porções, custo por `PRECO_MEDIO` ou preço informado, estação por `ESTACAO`, favoritos, fixar, nota, tirar do cardápio) e `modoCozinhar` (Wake Lock, cronômetro pelo texto do passo).
- Lista de compras usa preço médio aproximado quando a pessoa não informou e marca itens da estação. Pessoas da casa no cartão Variedade.

## Fase 2 (menos esforço e menos abandono) — parte da versão 2.18
- `v11.js`: avaliação curta de 8 passos quando não há avaliação (cria o plano modelo se vazio); perguntas restantes 2 por dia (`config.perg_puladas`); `renderFecharDia`; primeira semana guiada (`config.inicio_em`); dia puxado (`config.puxado[dia]`, garante `MIN_SEQ` com 2 refeições ou 1 L); `renderMotivo` com ajustes; ações vindas do aviso `?acao=comi|pulei&meal=&dia=` e `?ir=fechar|motivo`.
- `sw.js`: botões do aviso abrem a URL de `data.acoes[action]`.
- Função `lembretes` (no repositório, publicar junto): horários deslocados pela hora de acordar (`answers.acorda`), botões Comi/Pulei nos avisos de refeição e cobrança, "Fechar o dia" no balanço, volta em 3/7/14 dias, limite `prefs.max_avisos`.

## Fase 3 e conteúdo das imagens estudadas — parte da versão 2.18
- `v12.js`: alimentos novos (couve-flor, aveia, kiwi, melancia, abacaxi, cacau), receitas novas (couve-flor, saladas com fruta e sem alface, vitaminas), `TEMPEROS` (3 jeitos por alimento), `RENDE` (cru x pronto), `CONSERVA` (dicas na lista de compras), aviso de pouca proteína em vitaminas.
- Cartões desenhados no app (`CARTOES`, tela `renderCartoes`, atalho em Mais e no Início).
- Fase 3: mascote Broto (`brotoFala`), liga semanal comparando só os pontos da própria pessoa (`LIGAS`), baú do dia ao fechar o dia (`config.bau`), lição do dia (`LICOES`, `config.licao_feita`). A proteção da sequência já existia (dias de folga).

## Fases 4 e 5 — parte da versão 2.18
- `v13.js`: tela `renderSaudeIntegral` (config `checkup`, `vacinas`, `vicios`, `desafios`). Prazos: pressão anual a partir dos 20 anos (Ministério da Saúde); mamografia 50–69 anos a cada 2 anos (INCA); DNA-HPV 25–64 anos a cada 5 anos (INCA 2025); FIT 50–75 anos sem sintomas (Ministério da Saúde 2026). Aviso de exame atrasado no Início e bloco no relatório para o médico.
- `v14.js`: porções caseiras em `dialogoExtra` (`PORCOES`), leitor de código de barras (`BarcodeDetector` + Open Food Facts, grava `tipo: 'extra'`), fila local de registros sem internet (`localStorage.sr_fila_offline`) e cache no `sw.js` (`sr-2.18`), integração com o Cupom, uai! (compartilhar lista e importar preços para `config.precos`).
- Banco: `meal_logs_tipo_check` passou a aceitar `pulou` (usado desde a 2.17 em "Faltou anotar").

## Versão 2.19 — nova tela de abertura
- `v15.js`: reorganiza o Início (topo, anel, Broto, Agora, atalhos, "coisas para resolver" em tela própria, resto em "Ver mais do dia"). Os blocos antigos são movidos, não recriados, para manter os botões.
