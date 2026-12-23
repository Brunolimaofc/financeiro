# Histórico de versões (Builds) — Despesas Mensais Firebase

Cada solicitação vira um Build numerado, em ordem. Aqui fica registrado o que foi pedido e o que mudou em cada um, com o commit correspondente no GitHub. Assim dá para saber sempre o que foi feito em cada solicitação e manter o controle de versões.

## Como funciona

- Um Build = uma solicitação atendida e publicada no site.
- A numeração é sequencial e nunca volta: o próximo Build depois do 26 é o 27.
- Cada Build novo entra no topo desta lista, com data, a solicitação e o que mudou.

## Build 122 — 23/12/2026 — seleção de pagas/recebidas ao compartilhar o resumo
- Removido o botão Compartilhar em cada conta da Build 121 (Bruno esclareceu que não era isso). Compartilhamento entre pessoas (círculo, aba Compartilhadas, formulário) sem nenhuma alteração.
- A seta de compartilhar (Gerar foto / Resumo no menu) agora abre a seleção das contas pagas e receitas recebidas do mês visível (todas marcadas, Selecionar todas/Nenhuma, total pago/recebido); a foto do resumo inclui só as marcadas, listadas com valor e total.

## Build 121 — 23/12/2026 — compartilhar contas pagas
- Botão Compartilhar direto em cada conta própria da lista (paga ou em aberto): abre janela com as pessoas do círculo para marcar/desmarcar e salvar, sem precisar entrar no formulário de edição.
- Conta paga compartilhada aparece na aba Compartilhadas marcada como paga (valor, quem pagou e quando), depois das em aberto, como já era a ordenação.
- Mesma regra de círculos de sempre (só pessoas do próprio círculo); sem mudança em Firestore/regras/login.

## Build 120 — 23/12/2026 — menu sem círculo + seleção de meses de volta
- Menu inferior: removido o círculo/borda ao redor do ícone selecionado (Bruno não gostou); selecionado agora é ícone+rótulo na cor escolhida, fundo pill suave e pontinho embaixo. O + central continua destacado.
- Seletor de mês só no card novo (pedido do Bruno: dois locais duplicava): o seletor antigo da barra superior foi removido no celular e no PC; ele volta apenas na aba Compartilhadas, onde o hero fica escondido.
- Seleção de meses restaurada no novo layout: o chip do mês no hero só voltava ao mês atual e as setas do topo ficaram escondidas/pequenas no celular. Agora o hero tem setas ‹ › ao lado do chip e tocar no chip abre seletor com grade de meses + troca de ano + "Voltar ao mês atual"; hero, por dia e contas recalculam para o mês escolhido (passado e futuro). Vale celular e PC.

## Build 119 — 23/12/2026 — menu inferior com ação + menos duplicação no celular
- Menu inferior do celular com ação de verdade em todos os itens (Resumo gera a foto do mês; Início/Contas rolam e destacam a seção).
- Aba Compartilhadas mostra apenas as contas compartilhadas (hero, por dia, atalhos, indicadores, meta, foto e evolução escondidos nessa visão; avisos e ações da lista mantidos).
- Removidas duplicações no celular: bolinha flutuante de nova conta e engrenagem do topo (Config fica no menu inferior; sino mantido). PC sem mudança.

## Build 118 — 23/12/2026 — modelo novo: hero "Sobrou neste mês" na cor escolhida + quanto posso gastar por dia
- Solicitação: Bruno mandou prints de outro app, aprovou a prévia adaptada ("Aplica esse modelo completo no Financeiro") e determinou: a cor acompanha a cor selecionada nas configurações (verde da prévia era só exemplo).
- Novo no topo do Resumo: cartão grande (hero) no gradiente da cor escolhida (`--brand`/`--accent2`, claro e escuro) com "Sobrou neste mês" (receitas recebidas − despesas pagas do mês visível, na aba ativa), frase "Sobraram R$ X este mês. Quer guardar uma parte?", chip do mês (volta ao mês atual), mini-cartões "↑ Entrou neste mês" / "↓ Saiu neste mês", botões **Guardar** (abre a meta de economia existente) e **Ver minhas contas** (rola para as listas) e nota com a contagem de avisos de vencimento do sino (toque abre os avisos).
- Novo cartão **"Quanto posso gastar por dia sem me endividar?"**: limite = (sobra do mês − contas a vencer ainda não pagas do mês) ÷ dias restantes; texto "R$ X livres depois das contas a vencer · faltam N dias pro fim do mês (DD/MM)", dica 💡 e seletor **Dia da minha receita** (Automático = fim do mês, ou dia fixo 1–31 salvo neste aparelho em `dmf.diaReceita118`, sem sincronizar). Valor livre negativo aparece em vermelho com "Faltam R$ X para fechar o mês".
- Atalhos em 4 cartões: **Adicionar** (formulário de nova conta), **Gráficos** (evolução dos meses), **Resumo** (foto do resumo gerada na hora, não armazenada) e **Minha meta** (meta de economia).
- Celular: menu inferior de volta no padrão do modelo — Início · Contas · **+** no centro · Config · Resumo, ícone ativo em círculo na cor escolhida; as pílulas do topo saíram no celular. Sino, engrenagem, calculadora, bolinhas flutuantes (adicionar/assistente, subiram para não ficar atrás do menu), assistente, bloqueio, compartilhar, convites, meta, foto, PDF e Clima de Natal continuam acessíveis. PC/TV: layout largo mantido, hero e cartão por dia lado a lado, atalhos em linha.
- Nada removido: cartões de indicadores, progresso, Avisos de vencimento com pulso nas linhas sinalizadas, meta, foto, evolução, listas, receita +verde ↙ / despesa −vermelho ↗ / pendente âmbar. Sem mexer em Firestore, regras ou login. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v31`. Novidades da Build 118 no modal pós-atualização; rodapé "Versão 118" no painel e no admin.
- Backup da Build 117 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-117/` (md5 idênticos à fonte, diff limpo).
- Medido: headless 412 claro+escuro (+ verde selecionado) e 1440 claro+escuro, Firebase mockado e dados sintéticos — 35/35 checks (versão 118, hero R$ 1.943,70 = recebido 3.850,00 − pago 1.906,30, por dia R$ 75,19 com R$ 601,50 livres/8 dias, troca de cor muda o gradiente do hero, dia da receita salva e recalcula, atalho Adicionar abre formulário, Guardar abre a meta, menu inferior 5 itens rola para Contas, pílulas fora no celular, PC sem menu inferior, sem overflow, zero erros JS). Fotos e log em `hidden_files/build118-work/`. Confirmação no celular real pendente.

## Build 117 — 18/12/2026 — Configurações no painel de liberação + atualização automática — commit `6b23ee3e` (painel)
- Solicitação: Bruno: "no painel de liberação, move algumas situações pra configurações, exemplo cores"; acréscimo na mesma build: atualização automática no Financeiro (painel + admin).
- Admin: nova aba **Configurações** (menu lateral no computador, botão Config na barra inferior existente do celular). Para lá foram **Cor do painel** e **Tema claro/escuro** (o ícone rápido do topo saiu — cada ação uma vez só; o botão em Configurações mostra "Tema escuro/claro"). A tela principal ficou só liberação: contadores, Pedidos, Afiliados, Vinculados (convites) e Donos, sem esconder nada. "Voltar ao painel" e "Sair" continuam sempre visíveis no cartão de quem está logado, nas duas abas. Cor escolhida continua valendo painel + admin; aprovar/negar/bloquear/validade/convites/donos intactos.
- Atualização automática (painel e admin, mesmo mecanismo): com o app aberto, verifica versão nova a cada ~45 s com a tela visível, ao focar/voltar à aba e ao reconectar; achando, atualiza sozinho sem fechar/reabrir nem limpar cache (service worker novo assume, recarrega com `?v=<build>`; trava anti-loop de 3 tentativas por versão na sessão). Dados e fila offline (`dmf.pendingOps` etc.) intactos — nada apaga localStorage além das chaves `dmf.upd.*`. Não interrompe preenchimento: com formulário/modal aberto ou campo focado/editando, adia em silêncio (sem toast/banner) e aplica ao fechar/concluir. Depois de atualizar, as novidades (`NOVIDADES_BUILD`) aparecem uma vez, num modal único com "Entendi" (chave `dmf.upd.auto.v1` compartilhada painel/admin — quem abrir primeiro mostra, não repete; instalação nova sem dados anteriores não vê modal). O modal manual "Nova versão disponível/Atualizar" da Build 99 saiu, substituído pelo automático.
- Mantido: roxo antigo da Build 116, otimização PC/TV da Build 115, receita +verde entra / despesa −vermelho sai, claro/escuro. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v30`. Novidades da Build 117 no modal pós-atualização; rodapé "Versão 117" no painel e no admin.
- Backup da Build 116 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-116/` (17 arquivos, md5 idênticos à fonte, 0 divergências).
- Medido: 40/40 checks — headless admin 1920/390 claro+escuro + painel 390/1920, Firebase mockado e dados sintéticos (tela principal só liberação, Configurações abre com cor+tema, cor troca e persiste, tema alterna e salva, voltar p/ Pedidos, zero erros JS, sem overflow) + simulação de versão nova servindo build alterada localmente no mesmo endereço (116 simulada com o mecanismo da 117 → 117 real, service worker de verdade): detecção periódica com o app aberto (publicada a nova no servidor local, detectou e aplicou em ~32 s, dentro do ciclo de 45 s), adiamento com campo focado (sem recarregar nem modal) e aplicação ao concluir, fila offline idêntica antes/depois, cache `dmf-pwa-v30` assumindo, novidades uma vez e sem repetir após reload, no painel e no admin. Fotos e log em `hidden_files/build117-work/`.

## Build 116 — 18/12/2026 — visual roxo antigo (Build 105) de volta — commit `0c800338` (painel)
- Solicitação: Bruno escolheu o estilo 1 (roxo antigo da Build 105) no comparativo de estilos e pediu a volta desse visual.
- Visual da 105 sobre o layout/funções atuais: fundo azulado pontilhado no claro e preto AMOLED pontilhado no escuro, roxo #5b3a9e / lavanda #a78bfa, cartões arredondados com sombra, saldo em gradiente lavanda (com o gradiente de Natal da época), rótulos em maiúsculas com pontinho colorido (sem o quadradinho de ícone da essência), valores em IBM Plex Mono, progresso roxo, linhas de aviso azuladas com "Marcar paga" roxo e bolinhas no gradiente roxo antigo. Admin acompanha o mesmo tema (inclusive a fonte mono nos números do resumo).
- A cor padrão do painel (antes verde-esmeralda) virou "Roxo antigo" na bolinha de cores; quem escolheu outra cor continua com a sua, completa como na Build 112.
- Mantido tudo: receita +verde entra ↙ / despesa −vermelho sai ↗ / pendente âmbar (Build 114), sem barra inferior, pílulas Resumo · Contas fixas, sino, engrenagem, bolinhas flutuantes adicionar/assistente, telas grandes PC/TV 1440/1920/2560 (Build 115), pulso dos avisos, meta, foto do resumo não armazenada, convites/círculo, Clima de Natal, offline/fila e bloqueio. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v29`. Novidades da Build 116 no modal de atualização; rodapé "Versão 116" no painel e no admin.
- Backup da Build 115 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-115/` (md5 idênticos à fonte, 0 divergências).
- Medido: headless 390/1440/1920/2560 claro+escuro, painel+admin, Firebase mockado e dados sintéticos — 138/138 checks (versão 116, roxo antigo no saldo/gradiente/bolinha/admin, rótulo maiúsculo com pontinho, valor mono, receita verde x despesa vermelha, grades PC/TV, estrutura, pulso/meta, zero erros JS) + offline com service worker real (cache v29 servindo a Build 116). Fotos em `hidden_files/build116-work/`.

## Build 115 — 18/12/2026 — telas grandes PC/TV — commit `8205025b` (painel)
- Solicitação: Bruno mandou print do admin em 1920 com o conteúdo estreito à esquerda e a metade direita vazia, pedindo ajuste para telas maiores.
- Causa: no admin, o conteúdo travava em 920px encostado na sidebar; no painel, a largura era usada, mas com grade de 3 colunas, listas muito largas e fonte pequena para TV.
- Só CSS novo a partir de 1025px (celular e tablet até 1024 idênticos à Build 114, conferido por geometria): admin usa a largura toda (teto 2480px), pedidos/afiliados/vinculados/donos em grade de cartões (3 colunas em 1440, 4 em 1920, mais em 2560), resumo com 4 cartões lado a lado, formulários de convite/dono em 2 colunas, cor do painel em linha e tipografia maior; painel com grade de 4 colunas em 1440/1920 (saldo em dobro, avisos em grupos lado a lado, listas lado a lado) e 6 colunas em 2560 (contas em 2 colunas dentro de cada lista), sidebar/fonte/bolinhas maiores para ler de longe na TV, sem esticar texto infinito.
- Sem perder nada: tema verde-esmeralda, receita +verde entra ↙ / despesa −vermelho sai ↗ / pendente âmbar, pílulas Resumo · Contas, sino, engrenagem, bolinhas adicionar/assistente, pulso dos avisos, meta, foto do resumo não armazenada, convites/círculo, Clima de Natal, offline/fila, bloqueio e cor escolhida intactos. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v28`. Novidades da Build 115 no modal de atualização; rodapé "Versão 115" no painel e no admin.
- Backup da Build 114 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-114/` (md5 idênticos à fonte, 0 divergências).
- Medido: headless 390/1440/1920/2560 claro+escuro, painel+admin, Firebase mockado e dados sintéticos — 120/120 checks (versão 115, sem overflow, grade/largura/fonte por tamanho, estrutura e semântica receita/despesa, pulso/meta, dados do admin, zero erros JS) + geometria de 390 e 1024 idêntica à Build 114 + offline com service worker real (cache v28 servindo a Build 115). Fotos em `hidden_files/build115-work/`.

## Build 114 — 18/12/2026 — receita x despesa bem diferentes — commit `caa5a597` (painel)
- Solicitação: Bruno: "No financeiro receita e despesa tá a mesma coisa, não achei legal isso".
- Causa: a cor escolhida (Build 112) também pintava a receita (o `--green` virava a cor do painel) e a despesa ficava na cor do texto, sem sinal, sem seta e sem fundo — nas listas, os dois lados pareciam iguais.
- Diferenciação fixa em toda a interface, sem mudar layout nem funções: receita = verde fixo, entra (seta ↙, sinal + nos valores, fundo/borda esverdeados); despesa = vermelho fixo, sai (seta ↗, sinal −, fundo/borda avermelhados); "a pagar"/pendente continua âmbar (a linha pendente combina fundo âmbar com valor/barra vermelhos). Cartões do Resumo (Receitas/Recebido verdes +, Despesas/Contas pagas/Vencidas vermelhos −, A pagar âmbar −, saldo positivo com +), listas Minhas/Compartilhadas (título com seta, total com sinal, linha tingida com barrinha lateral, valor com seta+sinal, chips Recebida/A receber verdes e Paga/Atrasada vermelhos, caixinha de marcar verde na receita e vermelha na despesa), avisos de vencimento (valor e total com − vermelho, pulso da avisada intacto), evolução dos meses (números +verde/−vermelho e barras em pares por mês: verde receitas, vermelha despesas, mesma escala), meta de economia (verde), foto do resumo em PNG (cartões tingidos com seta+sinal, gerada na hora e não armazenada, como antes), formulário (↗ Despesa (sai) vermelho / ↙ Receita (entra) verde, botão acompanha), parcelas, seleção em lote, modais de aviso/apagar, assistente (respostas de saldo/despesas/receitas e cartão de confirmação com sinais e tinta da natureza), PDF do mês (cartões, tabela e totais +verde/−vermelho), chips da tela de entrada e botões Nova conta/Nova receita.
- Cor escolhida preservada no resto (botões, pílulas/sidebar, assistente, bolinhas): o verde/vermelho semântico fica depois do bloco da cor no CSS, então trocar para roxo/vinho/grafite não apaga a diferença — conferido trocando para roxo nos testes.
- Sem perder nada: pulso vermelho nas contas avisadas, meta, foto não armazenada, convites/círculo, Clima de Natal, offline/fila, bloqueio, bolinhas flutuantes adicionar/assistente, pílulas Resumo · Contas fixas, sino e engrenagem intactos. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v27`. Novidades da Build 114 no modal de atualização; rodapé "Versão 114" no painel e no admin.
- Backup da Build 113 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-113/` (17 arquivos, md5 idênticos à fonte, 0 divergências).
- Medido: headless celular 390 + PC 1440, claro + escuro, Firebase mockado e dados sintéticos (receitas recebida/a receber, despesas paga/pendente/vence hoje/avisada vencida, compartilhadas dos dois tipos) — 112/112 checks (versão 114, cartões/lista/gráfico/avisos com cor+seta+sinal, roxo sem apagar a semântica, compartilhadas, formulário despesa/receita, assistente "qual meu saldo?" com +receitas/−despesas, foto PNG gerada nos dois temas, pulso/meta/estrutura, zero erros JS) + offline com service worker real (cache v27 servindo a Build 114). Fotos antes (113) e depois (114) em `hidden_files/build114-work/`.

## Build 113 — 17/12/2026 — adicionar conta na bolinha flutuante — commit `7495b0e3` (painel)
- Solicitação: Bruno: "Adicionar conta pode ser um botão igual do assistente, aí remove lá de cima".
- Bolinha flutuante: botão redondo de 56px com "+" no canto inferior direito, empilhado acima da bolinha do assistente (respiro de 12–14px, sem sobreposição), no mesmo estilo dela e na cor escolhida completa (gradiente da cor do painel; "+" claro no tema claro e na cor de contraste no escuro). Sempre visível ao rolar, no celular e no computador, com `aria-label`/`title` "Adicionar conta". O clique abre o mesmo formulário de sempre (caminho do antigo botão, via "Nova conta").
- Topo limpo: removidos o botão largo "+ Adicionar conta" abaixo das pílulas no celular e o botão "+ Adicionar conta" do topo direito no computador. Pílulas Resumo · Contas fixas, sino com selo, engrenagem e sidebar como na Build 112.
- Respiro inferior do conteúdo aumentado (152px + área segura no celular) para o fim da lista e o rodapé não ficarem atrás das bolinhas.
- Sem perder nada: pulso vermelho nas contas avisadas, meta de economia, resumo em foto, convites/círculo, Clima de Natal, offline/fila, bloqueio, fundo, calculadora e PDF intactos. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v26`. Novidades da Build 113 no modal de atualização; rodapé "Versão 113" no painel e no admin.
- Backup da Build 112 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-112/` (17 arquivos, md5 idênticos à fonte, 0 divergências).
- Medido: headless celular 390 claro/escuro + PC 1440 claro/escuro com Firebase mockado e dados sintéticos — 84/84 checks (versão 113, topo sem botão adicionar, bolinha redonda com rótulo sem sobrepor o assistente, clique abre o formulário "Adicionar conta", rolagem de 1400px com as duas bolinhas visíveis e sem sobreposição, troca para roxo conferida na bolinha/assistente/pílula ou sidebar/valores, sino/engrenagem/pulso/meta/foto, zero erros JS) + offline com service worker real (cache v26 servindo a Build 113). Screenshots em `hidden_files/build113-work/`. Ao vivo `?v=113` conferido byte a byte (index/admin/sw idênticos ao local).

## Build 112 — 17/12/2026 — menu sempre visível, sino/engrenagem, cor completa — commit `a69f5e49` (painel)
- Solicitação: Bruno, após ver a Build 111: "Menu suspenso fica sempre visível, e avisos não preciso pois já tem o sino, config deixa na engrenagem mesmo, e a cor escolhida ser visivelmente mais completa".
- Menu sempre visível: no celular, as pílulas Resumo · Contas ficam fixas (sticky) logo abaixo da barra superior ao rolar — o botão "+ Adicionar conta" rola junto com o conteúdo; no computador, a sidebar já era fixa e continua. Sino e engrenagem ficam na barra superior fixa nos dois.
- Sem duplicação: Avisos e Config saíram da navegação (pílulas e sidebar, que ficaram só Resumo · Contas). Avisos agora só pelo sino, com o selinho de contagem — inclusive no computador, onde o sino voltou a aparecer na barra superior (antes quem fazia esse papel era o item Avisos da sidebar). Configurações só pela engrenagem no topo (o antigo botão "..." virou engrenagem visível, e o painel de configurações cai dela). Nada removido: sino leva ao painel de avisos e a engrenagem abre cor do painel, Clima de Natal, fundo, notificações, bloqueio, exportações e convites/círculo como antes.
- Cor escolhida visível e completa: corrigida a causa — o bloco da Build 111 fixava o verde-esmeralda e sobrescrevia a cor escolhida no tema claro, e vários botões tinham verde fixo. Agora a cor do menu (azul/verde/roxo/vinho/verde-esmeralda/grafite) vale em botões principais e "+ Adicionar conta", pílula/sidebar/aba ativa, ícones pastel dos cartões, valores de destaque (saldo, receitas, recebido), barras de progresso/meta, gráfico, assistente (bolinha, avatar, enviar, mensagens), calculadora, título/mês e fundo levemente tingido — claro e escuro, painel e admin. Vermelho de despesa/vencida e âmbar de a pagar continuam semânticos.
- Sem perder nada: pulso vermelho nas contas avisadas, meta de economia, resumo em foto, convites/círculo, Clima de Natal, offline/fila, bloqueio, fundo, calculadora e PDF intactos. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v25`. Novidades da Build 112 no modal de atualização; rodapé "Versão 112" no painel e no admin.
- Backup da Build 111 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-111/` (17 arquivos, md5 idênticos à fonte, 0 divergências).
- Medido: headless celular 390 claro/escuro + PC 1440 claro/escuro com Firebase mockado e dados sintéticos — 68/68 checks (versão 112, pílulas/sidebar só Resumo·Contas, sino com selo e engrenagem visíveis inclusive rolado, pílulas fixas sob a barra ao rolar 1400px, sidebar fixa no PC, engrenagem abre configurações, troca para roxo conferida em botão adicionar/pílula ou sidebar ativa/assistente/valores nos dois temas, sino leva aos avisos, pulso/meta/foto, zero erros JS) + offline com service worker real (cache v25 servindo a Build 112). Screenshots em `hidden_files/build112-work/`.

## Build 111 — 17/12/2026 — estilo essência verde-esmeralda, sem barra inferior — commit `188c2ea4` (painel)
- Solicitação: Bruno aprovou nas prévias o estilo "essência" e mandou tirar a barra inferior do celular ("a barra do final é em vão"), aplicando o visual aprovado.
- Visual: verde-esmeralda como cor de ação no lugar do laranja (a cor padrão do menu virou "Verde-esmeralda"; quem escolheu outra cor continua com a sua), cartões com ícone em quadradinho pastel, valor grande colorido (verde entra / vermelho sai / âmbar a pagar) e subtítulo cinza curto, no claro e no escuro. Admin no mesmo verde-esmeralda.
- Celular: sem barra inferior; navegação em pílulas no topo (Resumo · Contas · Avisos com selo · Config) e botão verde "+ Adicionar conta" em largura total logo abaixo; assistente só na bolinha do canto inferior direito.
- Computador: sidebar Resumo · Contas · Avisos · Config (Compartilhadas saiu da sidebar e continua nas abas Minhas contas/Compartilhadas dentro de Contas, agora visíveis também no PC); botão "+ Adicionar conta" verde no topo direito.
- Sem perder nada: avisos de vencimento com pulso vermelho nas linhas sinalizadas, meta de economia, resumo em foto gerado na hora, convites/círculo por dono, Clima de Natal discreto (Automático 1–26/dez/Ligado/Desligado por aparelho), offline/fila, cada ação uma vez só, bloqueio de app, fundo personalizado, calculadora e PDF intactos. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v24`. Novidades da Build 111 no modal de atualização; rodapé "Versão 111" no painel e no admin.
- Backup da Build 110 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-110/` (17 arquivos, md5 idênticos à fonte, 0 divergências).
- Medido: headless celular 390 claro/escuro + PC 1440 claro/escuro com Firebase mockado e dados sintéticos — 43/43 checks (sem barra inferior, pílulas + selo de avisos, botão adicionar, sidebar nova, abas de Contas no PC, pulso da avisada, meta/foto/Natal, cliques em Contas/Adicionar/Avisos/Compartilhadas, zero erros JS) + offline com service worker real (cache v24 servindo a Build 111). Screenshots conferidos contra as prévias aprovadas em `hidden_files/build111-work/`.

## Build 110 — 16/12/2026 — resumo do mês em foto + meta de economia — commit `c70c821e` (painel)
- Solicitação: Bruno aprovou as 2 melhorias ("Achei legal, faz backup e faz implementar"): foto do resumo do mês para compartilhar/baixar e meta mensal de economia com barrinha no Resumo.
- Resumo em foto: cartão "📷 Resumo em foto" no Resumo (botão num lugar só, "Gerar foto") gera na hora um PNG 1080px no padrão visual do painel (claro/escuro e cor do tema, laranja) com saldo previsto, receitas, despesas, recebido, contas pagas, a pagar e vencidas do mês/aba visível (Minhas contas ou Compartilhadas, rotulado na imagem) e, se houver meta na aba Minhas contas, a barrinha da meta. Compartilha pelo menu do aparelho quando dá (Web Share com arquivo) e baixa o PNG quando não dá; a imagem vive só na memória — nada em localStorage/IndexedDB/nuvem/cache.
- Meta de economia: cartão "🎯 Meta de economia" no Resumo com Definir/Editar/Remover (modal). Economizado do mês visível = receitas recebidas − despesas pagas das contas da própria pessoa, critério e valores exibidos no cartão; barrinha com % (abaixo: quanto falta; atingida: verde; acima: % real e quanto passou, barra travada em 100%). A meta é por pessoa e fica neste aparelho, em chave por uid (`dmf.metaEconomia.v1.<uid>`): não vai para a nuvem, não mexe nas regras do Firestore v7.1 e não vaza para outro usuário/círculo no mesmo aparelho (cada um tem a sua; em troca, não sincroniza entre aparelhos).
- Tema Build 106–109 mantido (sidebar PC, barra inferior preta no celular, laranja, claro/escuro, Clima de Natal), cada ação uma vez só, assistente só na bolinha do canto, convites/círculo/admin intactos, regras v7.1 não mexidas. Marcadores emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo continuam 0.
- `sw.js`: cache `dmf-pwa-v23`. Novidades da Build 110 no modal de atualização; rodapé "Versão 110" no painel e no admin.
- Backup da Build 109 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-109/` (17 arquivos, md5 idênticos à fonte).
- Medido: headless desktop claro + celular escuro com Firebase mockado e dados sintéticos — 31/31 checks (foto PNG válida via compartilhar e via baixar, localStorage inalterado ao gerar, meta abaixo/atingida/acima/remover/inválida, isolamento Bruno × amiga de outro círculo no mesmo aparelho, regressão convites/círculo/avisos/assistente/compartilhadas, zero erros JS) + offline com service worker real 39/39 (cache v23). Screenshots e logs em `hidden_files/build110-work/`.

## Build 109 — 15/12/2026 — círculo por dono (compartilhamento isolado por dono) — commit `7313a654` (painel)
- Solicitação: Bruno aprovou a proposta de círculos ("Sim, pode aplicar"), reforçando que o painel e a liberação geral são dele: círculo = dono + convidados dele; "Compartilhar com" só mostra o próprio círculo; compartilhar só dentro do círculo; conta antiga compartilhada sem lista vale só no círculo do dono; Bruno principal vê todos os círculos, bloqueia qualquer um e tira cargo de dono; dono comum só bloqueia/remove os dele; validade por pessoa igual.
- Como ficou no painel: o círculo de uma pessoa reúne o dono a quem ela está vinculada (`donoUid` da entrada em membros), os colegas vinculados ao mesmo dono e — se ela também é dona — os convidados dela (a Poliane, vinculada ao Bruno e dona do círculo dela, continua compartilhando com o Bruno e com as convidadas dela; uma convidada da Poliane não vê nem recebe contas do Bruno). "Compartilhar com" lista só o círculo de quem está logado (principal: só o dele) e o salvar filtra marcações de fora do círculo; conta compartilhada só é visível dentro do círculo do dono dela (marcação antiga de fora não dá acesso; conta antiga sem lista vale só nesse círculo); assistente e importação de backup compartilham só dentro do círculo. Tela "Convites" virou "Convites e meu círculo": lista quem está no círculo (selos Principal/Dono/Você/Bloqueado/validade) e, para o principal, todos os círculos agrupados por dono; convites seguem com o escopo da Build 108. "Usuários permitidos" (principal) mostra o círculo de cada membro.
- Como ficou no admin: principal vê todos os círculos agrupados e agora pode bloquear/remover qualquer um, inclusive dono secundário (antes o botão nem aparecia para dono), e tirar cargo de dono continua só dele; dono comum só vê/gerencia o próprio círculo (afiliados, convites, bloqueio, validade, remoção — com trava também nas ações, não só escondendo botão) e não vê mais Pedidos: pedido sem convite é liberação geral, só do principal. Validade por pessoa inalterada.
- Regras do Firestore: NÃO publicadas nesta build (interface publicada; nada afrouxado). Backup das regras atuais v7 em `hidden_files/build109-work/regras-atuais-v7-backup.txt`. Achado grave na v7: o `update` de contas tinha um ramo sem exigência de login (precedência do `||`) — mantendo `compartilhada`/`compartilhadaCom`, qualquer um, até sem login, alterava os outros campos da conta. Preparado `regras-v7.1-hotfix.txt` (fecha o furo, círculo no `canTouch`, secundário sem escrever pedidos, teto de 50 na lista; compatível com o painel atual) e `regras-v8-proposta.txt` (leitura só dono/marcados do círculo/principal/automação), esta última com pré-requisitos escritos no arquivo: dividir as consultas do painel (regra por documento nega escuta da coleção inteira), preencher dono/círculo nos pagamentos/avisos antigos e migrar contas antigas sem lista, com teste dedicado por papel antes de publicar — publicar a v8 hoje trancaria Poliane/membros. Publicação das regras exige o console Firebase com a conta do dono (sem caminho seguro a partir daqui: sem browser, sem firebase CLI logado, sem Java/emulador).
- `sw.js`: cache `dmf-pwa-v22`. Novidades da Build 109 no modal de atualização; rodapé "Versão 109" no painel e no admin.
- Backup da Build 108 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-108/` (17 arquivos, md5 idênticos à fonte).
- Medido: `node --check` OK nos scripts do `index.html`, `admin.html`, `apresentacao.html` e `sw.js`; marcadores do artefato desatualizado em 0; Chrome headless com Firebase mockado e 3 círculos sintéticos — suíte da Build 109: 48/48 (Bruno desktop claro, Poliane celular escuro, convidada da Poliane e membro do Bruno no celular, admin do principal e de dois donos comuns; listas de compartilhar por círculo, contas/avisos isolados, legada só no círculo, salvar filtrado, todos os círculos p/ principal, bloquear qualquer um, dono comum só nos dele, pedidos só do principal, zero erros de JS); matriz de regras v7×v7.1×v8 por papel (simulação da lógica, não o motor real): 38/38; suíte offline com service worker real (cache v22): 39/39.
- Publicado e conferido ao vivo: `index.html`, `admin.html` e `sw.js` byte-idênticos ao local em https://brunolimaofc.github.io/financeiro/?v=109.

## Build 108 — 15/12/2026 — convites no painel principal — commit `4a60bd5c` (painel)
- Solicitação: Bruno pediu uma opção de convites no painel ("crie uma opção lá de convites no painel para que eu possa colocar o e-mail e já enviar para a pessoa a solicitação de convite para usar o financeiro").
- Como ficou: no menu (Configurações, um lugar só, junto do Painel de liberação), item "Convites" com contador de pendentes, visível só para dono principal/secundário. Abre uma tela com e-mail da pessoa, nome opcional e validade do acesso (7/30/90 dias ou vitalício, padrão 30, contando de hoje igual ao admin). "Enviar convite por e-mail" registra o convite e abre o app de e-mail do Bruno já preenchido (mailto) com texto pronto e link direto https://brunolimaofc.github.io/financeiro/; "Compartilhar (WhatsApp)" usa o compartilhamento do aparelho ou o wa.me com o mesmo texto. Limitação honesta escrita na tela: o painel não manda e-mail sozinho (site estático, sem servidor e sem chave secreta em página pública) — quem conclui o envio é o Bruno no app dele.
- Modelo reaproveitado sem mexer em regras: o convite grava em `meta/acesso.convites` por e-mail em minúsculas (nome, validadeAte, criadoEm, criadoPor, donoUid), o mesmo dos Vinculados do admin; as regras v7 já permitem o dono escrever convites e o convidado resgatar o próprio. Quando a pessoa entra com o Google usando aquele e-mail, vira membro liberado na hora com a validade do convite, sem cair em "aguardando liberação", e o convite some da lista. Escopo igual ao admin: principal vê todos; secundário vê só os dele e vincula os novos a si. Bloqueios com aviso na tela: e-mail inválido, convite duplicado (aponta para Reenviar/Compartilhar na lista), quem já tem acesso e sem internet (não registra nem abre o envio, para ninguém entrar sem liberação). Lista de pendentes na mesma tela com validade/data, selo Pendente/Vencido, Reenviar e-mail, Compartilhar e Cancelar convite (com confirmação); atualiza ao vivo pelo ouvinte do `meta/acesso`.
- Preservado: tema novo (sidebar que recolhe, barra inferior preta, laranja, claro/escuro), cada ação uma vez só, assistente só na bolinha, login/regras, Minhas/Compartilhadas, avisos com pulso, Avisar, calculadora, bloqueio, fundo, offline/fila, confetes, PDF, backup JSON, admin (só BUILD_NO; Vinculados intactos) e Clima de Natal. `sw.js`: cache `dmf-pwa-v21`. Novidades da Build 108 no modal de atualização; rodapé "Versão 108" no painel e no admin.
- Backup da Build 107 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-107/` (17 arquivos, md5 idênticos à fonte).
- Medido: `node --check` OK nos scripts do `index.html`, `admin.html`, `apresentacao.html` e `sw.js`; marcadores do artefato desatualizado em 0; Chrome headless com Firebase mockado e dados sintéticos — suíte da Build 108: 42/42 (desktop 1280 claro, celular 390 claro/360 escuro; convite válido por e-mail com mailto e link conferidos, compartilhar/WhatsApp, inválido/duplicado/já-membro bloqueados sem escrever, lista/reenviar/cancelar, convidado entrando e resgatando, membro comum sem ver Convites, secundária só nos dela, regressão do admin, zero erros de JS); suíte offline com service worker real (cache v21): 39/39.
- Publicado e conferido ao vivo: `index.html`, `admin.html` e `sw.js` byte-idênticos ao local em https://brunolimaofc.github.io/financeiro/?v=108.

## Build 107 — 15/12/2026 — painel de liberação (admin.html) no novo tema — commit `7e6d9a2f` (painel)
- Solicitação: Bruno apontou que o painel de liberação ainda estava no visual antigo ("No financeiro tem o painel de liberação, preciso no tema") — adaptar o `admin.html` ao estilo da Build 106 sem mudar função.
- Como ficou: mesmas variáveis do painel principal (fundo claro quente, cartões limpos de cantos arredondados sem sombra pesada, acento laranja/coral como padrão — quem já escolheu outra cor continua com a sua —, escuro com painéis `#17181c` sobre o fundo preto AMOLED, claro/escuro seguindo o aparelho ou a escolha salva nas mesmas chaves `dmf.theme`/`dmf.accent`); no computador, menu lateral limpo igual ao do painel (logo F, Pedidos com selo laranja de pendentes, Afiliados, Vinculados, Donos só para o principal, Cor do painel, Voltar ao painel e versão no rodapé do menu); no celular, barra inferior escura preta nos dois temas (Pedidos com selo, Afiliados, botão central laranja que volta ao topo, Vinculados, Donos), topo enxuto com ícone de tema pequeno, indicadores em cartões 2×2, botões em pílula com o primário em degradê laranja, modal de validade arredondado e tela de login/sem acesso com logo F e o degradê do painel. Os itens de menu só rolam até a seção — nenhuma ação duplicada.
- Preservado sem mudança de comportamento: login Google, regras do Firestore (não mexidas), aprovar/negar com modal de validade (7/30/90/personalizado/vitalício e escolha do dono), bloqueio/desbloqueio, editar validade e renovar, remover membro, vinculados/convites por e-mail, designar/remover donos, escopo por dono, offline com aviso e abertura sozinha quando a internet volta. Painel principal intacto (sidebar, cartões, barra inferior preta, assistente na bolinha, avisos com pulso, offline/fila, Natal, confetes) — só `BUILD_NO`/novidades. Rodapé do admin corrigido: mostrava "Versão 95" fixo, agora mostra a versão de verdade.
- Implementação: bloco CSS da Build 107 sobre a estrutura atual do `admin.html` + menu lateral/barra inferior reaproveitando os contadores existentes (ids e handlers intactos); `sw.js`: cache `dmf-pwa-v20`; `manifest-admin.webmanifest` com as cores do novo tema. Novidades da Build 107 no modal de atualização; rodapé "Versão 107" no painel e no admin.
- Backup da Build 106 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-106/` (17 arquivos, md5 idênticos à fonte).
- Medido: `node --check` OK nos scripts do `index.html`, `admin.html`, `apresentacao.html` e `sw.js`; marcadores do artefato desatualizado em 0; Chrome headless com Firebase mockado e dados sintéticos — suíte da Build 107: 37/37 (admin desktop 1280 claro/escuro + celular 390 claro/360 escuro, tema do aparelho e pelo ícone, laranja padrão e cor salva respeitada, listas/indicadores/selos, aprovar+confirmar, negar, bloquear, validade vitalícia, convite e designar dono escrevendo no mock, navegação sidebar/barra, modal no celular, regressão do painel desktop/celular, zero erros de JS); suíte offline com service worker real (cache v20): 39/39.
- Publicado e conferido ao vivo: `index.html`, `admin.html` e `sw.js` byte-idênticos ao local em https://brunolimaofc.github.io/financeiro/?v=107 e https://brunolimaofc.github.io/financeiro/admin.html.

## Build 106 — 15/12/2026 — novo estilo aprovado (sidebar, barra inferior escura, cartões e evolução) — commit `e8d6fdb8` (painel)
- Solicitação: Bruno aprovou a prévia do novo estilo ("Perfeito, faz o backup e aplica"), com a revisão V2 (assistente só na bolinha flutuante do canto inferior direito, cada ação uma vez só) e o ajuste "Menu no final escuro tbm numa cor pro estilo preto" (barra inferior do celular preta nos dois temas).
- Como ficou no computador: menu lateral limpo que recolhe (logo F, Resumo do mês, Minhas contas e Compartilhadas com contadores, Avisos com contador laranja, Configurações, usuário no rodapé; escolha recolhido/aberto guardada no aparelho), topo com "Resumo do mês" + pílula do mês, busca + botão Filtro, avisos de vencimento (pulso vermelho mantido), grade de cartões de indicadores (Saldo previsto, A pagar, Contas pagas com rosca, Vencidas, Receitas/Despesas do mês, Recebido, progresso — nenhum número removido), Evolução dos meses com barras jan–dez (mês visível em laranja) e contas/receitas em duas colunas com totais. Sino só na sidebar (sem sino no topo), adicionar conta só no botão "+ Adicionar conta" do topo, tema só no ícone pequeno do topo, sem abas repetidas.
- Como ficou no celular: topo enxuto (Financeiro, mês em pílula, tema, sino, calculadora), abas Minhas/Compartilhadas, busca + Filtro, avisos, cartões compactos 2x2, evolução, lista empilhada e barra inferior preta (nos dois temas) Início · + laranja central · Config.; assistente na bolinha laranja acima da barra. Adicionar conta só no + central (o formulário continua com Despesa/Receita dentro e fechado por padrão).
- Acento laranja/coral da referência como padrão novo (quem já escolheu outra cor no menu mantém a sua); claro fiel à prévia e escuro com painéis da prévia sobre o fundo preto AMOLED. Clima de Natal adaptado (luzinhas, neve, selo, dourado nos cartões, 🎄 na logo/assistente; Automático/Ligado/Desligado por aparelho intacto).
- Preservado sem mudança de comportamento: login Google e regras do Firestore (não mexidas), Minhas/Compartilhadas, fixas/parceladas/únicas/receitas, Avisar em tempo real com pulso, assistente completo (texto/voz, números reais, confirmação), calculadora, bloqueio PIN/padrão/digital, fundo personalizado, offline com fila e cópia local, confetes, relatório PDF, backup JSON e admin.html (só BUILD_NO). Sem EmailJS/QR, sem push de servidor, sem chips de sugestão.
- Implementação: CSS novo sobre a estrutura atual + sidebar/barra inferior reaproveitando os handlers existentes (sino, menu, Nova conta, tema); ids intactos. `sw.js`: cache `dmf-pwa-v19`. Novidades da Build 106 no modal de atualização; rodapé "Versão 106".
- Backup da Build 105 conferido antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-105/` (17 arquivos, md5 idênticos à fonte).
- Medido: `node --check` OK nos scripts do `index.html`, `admin.html`, `apresentacao.html` e `sw.js`; marcadores do artefato desatualizado em 0; Chrome headless com Firebase mockado e dados sintéticos, desktop 1280 claro/escuro + celular 390 claro/360 escuro — suíte da Build 106: 62/62 (sidebar recolhe/expande e persiste, navegação Minhas/Compartilhadas, busca/filtros, adicionar conta abre/fecha, marcar paga e recebida com confete, assistente respondendo saldo, avisos com pulso, tema pelo ícone, Natal liga/desliga/automático, barra inferior preta nos dois temas, novidades da 106, zero erros de JS); suíte offline com service worker real: 39/39.
- Publicado e conferido ao vivo: `index.html`, `admin.html` e `sw.js` byte-idênticos ao local em https://brunolimaofc.github.io/financeiro/?v=106.

## Build 105 — 13/12/2026 — clima de Natal no Financeiro — commit `a1a53c90` (painel)
- Solicitação: Bruno pediu o clima de Natal também no Financeiro, aplicado direto sem prévia ("Não precisa me apresentar, só aplica lá o tema natalino pra ele também"), depois da entrega do Meu Estúdio v86.
- Como ficou (só painel principal; admin e apresentação sem enfeite): cordão de luzinhas piscando de leve no topo (vermelho/dourado/verde/branco quente), neve suave caindo em canvas leve (para com `prefers-reduced-motion`, em segundo plano e ao desligar), selo verde com borda dourada acima do resumo — "🎄 Faltam X dias p/ o Natal" + saudação "Feliz Natal! ✨" (dia 25 vira "🎄 Feliz Natal!", dia 26 "🎄 Boas festas!") —, cartão do resumo com borda dourada e degradê verde/dourado/vermelho no cabeçalho do saldo, barra de progresso vermelho→dourado→verde, fio dourado sob a barra superior, assistente com 🎄 no botão e "🎄 Feliz Natal" na etiqueta. Nada cobre valores; contas, avisos com pulso, confetes, layout compacto, claro/escuro, fundo personalizado e offline intactos.
- Opção no menu "...": "🎄 Clima de Natal" com Automático (padrão; liga sozinho de 1 a 26 de dezembro e sai sozinho) / Ligado / Desligado, salvo por aparelho (`dmf.natal.v1` no localStorage), com texto de status. A contagem e a entrada/saída da temporada são reavaliadas a cada minuto, sem recarregar.
- Implementação isolada: CSS atrás de `body.natal-on` + módulo JS próprio no fim do `index.html`, sem tocar em dados, regras ou sincronização. `sw.js`: cache subiu para `dmf-pwa-v18`. Novidades da Build 105 no modal de atualização.
- Backup da Build 104 antes de editar em `~/workspace/goals/financeiro/hidden_files/backup-build-104/` (md5 conferidos).
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html`, da `apresentacao.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com Firebase mockado, dados sintéticos e datas simuladas, 390px claro e 360px escuro — suíte da Build 105: 32/32 (luzinhas/selo/neve presentes e legíveis, saldo e avisos conferidos, menu Automático/Ligado/Desligado salvando por aparelho, assistente respondendo com o clima ligado, fundo personalizado, reduced-motion sem neve nem piscar, janela do Automático em 30/11, 01/12, 24/12, 25/12, 26/12, 27/12 e 10/01 com a contagem exata, preferência salva vencendo a data, casca reabrindo offline com o clima, zero erros de JS); suíte offline dedicada (service worker real): 39/39.
- Publicado e conferido ao vivo: `index.html`, `admin.html` e `sw.js` byte-idênticos ao local em https://brunolimaofc.github.io/financeiro/?v=105. O rodapé agora mostra "Versão 105" (BUILD_NO atualizado nos dois arquivos).

## Build 104 — 12/12/2026 — assistente entende "existe alguma conta para pagar hoje?" — commit `645f57c9` (painel)
- Solicitação: Bruno perguntou "Existe alguma conta para pagar hoje" e o assistente respondeu "Não encontrei o valor no seu pedido..." — tratou a pergunta como lançamento ("Qual o meu saldo" funcionava).
- Causa: quem decide pergunta × lançamento (`ehPerguntaAssistente`) só reconhecia "tem alguma/algum" no começo da frase e não conhecia "existe", "tem conta", "alguma conta" nem "contas de hoje"; sem "?" no fim, a frase caía no parser de lançamentos, que pedia o valor.
- Correção: perguntas de existência/vencimento reconhecidas em muitas formulações, com/sem interrogação, acento ou jeito de voz — "existe alguma conta para pagar hoje/amanhã/essa semana", "tem conta pra pagar hoje", "alguma conta vence hoje", "tem algo pra pagar", "contas de hoje/dessa semana", "o que tenho pra pagar", depois de amanhã, semana que vem e receita para receber. A resposta diz Sim/Não direto, lista as contas do período com valores e datas e o total; quando nada vence no período, avisa e mostra a próxima conta; conta vencida é avisada junto (também é conta pra pagar). Escopo igual ao da Build 103: totais/listas seguem a aba ativa (Minhas/Compartilhadas) e o mês, vencimentos usam tudo o que a pessoa pode ver, como os avisos.
- Varredura nas outras intenções com "existe/tem/algum": saldo ("tem saldo", "quanto tenho de saldo"), vencidas ("existe alguma conta vencida", "tem conta atrasada pra pagar hoje"), categoria ("existe gasto com mercado"), já paguei ("já paguei alguma conta", "alguma conta já foi paga", "existe pagamento do aluguel", "a moto está vencida"), falta receber ("tem algo pra receber", "alguma receita vence essa semana"), fixas ("tem conta fixa?"), próxima conta ("quando vence a próxima conta", "tem alguma conta chegando"), conta pelo nome ("existe conta da moto", "tem internet casa") e quantas receitas — corrigido o que falhava.
- Regra geral: frase com cara de pergunta (existe/tem/alguma/qual/quando/quanto/cadê) nunca cai na resposta de lançamento sem valor — há uma rede de segurança no caminho do lançamento; pergunta não entendida responde como pergunta não entendida, com exemplos. Comandos reais intactos e com a mesma confirmação: "Internet R$ 99,90 dia 20 fixa", "paguei a moto" e "recebi o salário" continuam lançamento/baixa; "tenho que pagar..." continua comando e nome começando com "tem" (ex.: "Tempero R$ 30 dia 5") continua lançamento.
- `sw.js`: cache subiu para `dmf-pwa-v17`. Layout compacto, offline, confetes, avisos com pulso, tela de atualização, `admin.html` (só BUILD_NO) e `apresentacao.html` intactos.
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html`, da `apresentacao.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com Firebase mockado e dados sintéticos conhecidos, 390px claro e 360px escuro — suíte da Build 104: 138/138 (frase exata do Bruno e ~40 variações de existência conferindo valores/datas contra os dados, bateria da Build 103 sem regressão, aba Compartilhadas, pergunta não entendida sem pedir valor, lançamento sem valor pedindo valor, comandos intactos com confirmação, perguntas sem criar/alterar nada, zero erros de JS); regressão do assistente/painel: 32/32.
- O rodapé agora mostra "Versão 104" (BUILD_NO atualizado nos dois arquivos).

## Build 103 — 12/12/2026 — assistente responde perguntas sobre as contas — commit `e623754d` (painel)
- Solicitação: "No financeiro o assistente responde a dúvidas sobre o que pergunta atualmente ele tá meio burrinho" — o assistente lançava contas/receitas por texto/voz, mas respondia mal a perguntas (só saldo/falta pagar/recebido, e ainda somando um escopo diferente do resumo da tela).
- Agora ele responde, com os dados já carregados no aparelho (sem servidor, sem chave de IA externa, grátis): saldo/resumo do mês ("qual meu saldo?", "como tá o mês?", "tô no vermelho?", "quanto falta pra fechar o mês?"), falta pagar/já paguei, vou receber/falta receber/já recebi; vencimentos ("o que vence hoje/amanhã/essa semana?", "tenho conta vencida?", "qual a próxima conta?"); conta pelo nome, tolerante a acento/parcial/sinônimo ("quando vence a internet casa?", "quanto é a conta de luz?", "quando vence a energia?" acha a conta de luz; nome ambíguo lista as parecidas e pergunta qual; conta inexistente avisa sem inventar); categoria ("quanto gastei com mercado/casa/transporte?"), maior/menor conta, contas fixas/parceladas (incl. total das parcelas que faltam), quantas contas; pagamentos ("já paguei a moto?", "o que já paguei esse mês?", "quem pagou o aluguel?" nas compartilhadas); comparação com o mês passado ("esse mês tá mais caro?") e mês citado ("saldo do mês passado/que vem/de dezembro"); "o que você sabe fazer?" lista exemplos. Jeitos variados de perguntar funcionam (sem acento, gíria, transcrição de voz: "como ta o mes", "a moto ta paga", "paguei quanto esse mes").
- Números iguais aos da tela: os totais seguem a aba ativa (Minhas contas/Compartilhadas) e o mês visível ou citado, como o resumo; vencimentos e conta pelo nome usam tudo o que a pessoa pode ver, como o painel de avisos. Pergunta nunca cria nem altera nada; pergunta não entendida responde com honestidade e sugere exemplos, sem inventar número.
- Lançamentos intactos e com a mesma confirmação: "paguei a moto" continua marcando como paga e "já paguei a moto?" virou pergunta (antes "recebi o salário" caía na resposta de resumo e não marcava a receita como recebida — corrigido). Saudação e campo do assistente agora citam as perguntas; visual moderno, sem chips e microfone iguais.
- `sw.js`: cache subiu para `dmf-pwa-v16`. Layout compacto da Build 102, offline, confetes, avisos com pulso, tela de atualização, `admin.html` (só BUILD_NO) e `apresentacao.html` intactos.
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html`, da `apresentacao.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com Firebase mockado e dados sintéticos conhecidos, 390px claro e 360px escuro — suíte da Build 103: 89/89 (bateria de perguntas em várias formulações conferindo cada número contra os dados e contra o resumo da tela, conta inexistente, nome ambíguo, aba Compartilhadas, perguntas sem criar/alterar nada e sem cartão de confirmação, comandos de lançamento intactos — criar despesa/receita, cancelar, marcar paga/recebida —, microfone presente, zero erros de JS); regressão do assistente/painel: 32/32.
- O rodapé agora mostra "Versão 103" (BUILD_NO atualizado nos dois arquivos).

## Build 102 — 12/12/2026 — painel mais enxuto: resumo e avisos compactos + filtros recolhidos — commit `c3c63085` (painel)
- Solicitação: aplicar as 3 melhorias aprovadas por Bruno a partir das prévias com fotos (resumo compacto, avisos compactos e filtros recolhidos), sem tirar nenhum dado, número ou função — só compactar a apresentação.
- Resumo do mês: título em uma linha ("Dezembro 2026", sem o "de" e sem quebrar), seis números mais juntos, removido o texto fixo de instrução ("Toque em um valor…"). Saldo previsto, números clicáveis para filtrar, destaque do "Falta pagar", barra de % pago, contagens e selo "Ver tudo" com filtro ativo continuam iguais.
- Avisos de vencimento: cada aviso em linha enxuta — nome, vencimento e valor juntos à esquerda, "Marcar paga" à direita (agora em todas as linhas, também na avisada); "Cancelar aviso" virou link pequeno embaixo do texto. As 3 seções (avisadas / vencidas / próximos 5 dias), o pulso vermelho na conta avisada, quem avisou, o recado e o total das próximas continuam iguais.
- Filtros recolhidos: busca + botão "Filtros" numa linha só; categoria, Todas/Pagas/Pendentes e Ordenar só aparecem ao tocar em Filtros. O botão ganha destaque e selo com a quantidade quando algum filtro recolhido (categoria/situação/ordenação) está ativo. Busca sempre visível, filtros, ordenação, "Limpar filtros", seleção múltipla e contagens continuam iguais.
- `sw.js`: cache subiu para `dmf-pwa-v15`. Assistente (sem chips), confetes, tela de atualização, offline da Build 101, compartilhadas, bloqueio, calculadora, fundo personalizado, `admin.html` (só BUILD_NO) e `apresentacao.html` intactos.
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html`, da `apresentacao.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com Firebase mockado e dados sintéticos, 390px claro e 360px escuro — suíte da Build 102: 30/30 (mês em uma linha, saldo e 6 números conferidos e clicáveis com "Ver tudo", avisos com pulso/linha enxuta/link de cancelar/quem avisou/total, filtros abrindo/fechando com indicador 1→2→3, busca, seleção múltipla, cancelar aviso, marcar paga e receber com confetes, assistente sem chips, rodapé 102, zero erros de JS; alturas medidas: resumo 358px, avisos 545px com 4 contas, barra de filtros recolhida 67px); regressão do assistente/painel: 32/32; suíte offline com service worker real (cache v15): 39/39.
- O rodapé agora mostra "Versão 102" (BUILD_NO atualizado nos dois arquivos).

## Build 101 — 12/12/2026 — painel abre e funciona sem internet (correção offline, igual à do Meu Estúdio v69) — commit `2fa350f4` (painel)
- Solicitação: "Faz o ajuste no financeiro tbm" — logo após a correção offline do Meu Estúdio (v69), aplicar o mesmo no Financeiro: sem internet o painel tem que abrir e funcionar com os dados do aparelho, sincronizando sozinho quando a conexão voltar.
- Causa encontrada (reproduzida com service worker real, rede desligada e rede pendurada): (1) a navegação do `sw.js` era rede-primeiro SEM timeout — Wi-Fi conectado sem internet deixava a tela em branco por tempo indefinido (>9 s medidos sem abrir); (2) as bibliotecas do Firebase/jsPDF não estavam no cache do service worker — offline, a casca abria mas caía na tela "A biblioteca do Firebase não carregou"; (3) não havia cópia local dos dados nem persistência do Firestore — mesmo com a biblioteca, a verificação de acesso (`meta/acesso`) sem rede nunca concluía e o painel não entrava, deixando contas e fila de alterações inacessíveis; (4) a fonte do Google era render-blocking; (5) a instalação do cache era atômica (`cache.addAll` — um arquivo falhando cancelava tudo), os caches antigos eram apagados sem conferir a casca nova, respostas de erro podiam entrar no cache e uma página não guardada servia o painel por engano; (6) a checagem de atualização tentava baixar mesmo offline e sem teto de espera (um fetch pendurado bloqueava as próximas); (7) um ouvinte do Firestore que errava ao abrir offline morria para sempre nesta abertura (a flag impedia refazê-lo), então nem com a internet de volta os dados atualizavam.
- Correção no `sw.js` (cache `dmf-pwa-v14`): navegação com teto de 2,5 s (6 s num `?v=N` novo) caindo para a cópia em cache da própria página — painel, admin e apresentação têm fallback próprio e nunca são confundidos; instalação arquivo a arquivo (um 404 não derruba o cache), furando o cache HTTP de 10 min do GitHub Pages (`cache: "reload"`); caches antigos só apagados se a casca nova estiver guardada; só respostas ok entram no cache; bibliotecas do Firebase e do jsPDF pré-cacheadas na instalação e servidas cache-primeiro (com teto de 8 s se não houver cópia); fontes do Google em cache próprio (`dmf-fontes-v1`); sem cópia nenhuma, página de aviso clara em vez do erro do navegador.
- Correção no `index.html`: cópia local dos dados no aparelho (`localStorage` `dmf.dados.v1`, só de quem está logado; sair da conta apaga) gravada a cada leitura do servidor e ao sair da página; sem internet — ou com a rede pendurada por mais de 4 s — o painel entra com essa cópia, aplica a fila de alterações por cima e mostra o aviso "Sem internet — você está vendo os dados guardados neste aparelho…" no topo (com a contagem de alterações guardadas), além da bolinha vermelha/âmbar de sempre; ao reconectar, o acesso é validado no servidor (bloqueado/expirado volta para a tela de acesso), os dados frescos substituem a cópia, os ouvintes mortos são refeitos e a fila é enviada sem duplicar; marcar paga/criar conta sem internet entra na fila e aparece na tela na hora (sem esperar o tempo limite da escrita); fonte não-bloqueante; checagem de atualização não tenta offline e tem teto de 8 s.
- `admin.html` e `apresentacao.html`: fonte não-bloqueante no admin, os dois registram o service worker (abrem offline se já visitados, cada um com a própria cópia); o admin sem internet mostra aviso claro em vez de ficar verificando para sempre e abre sozinho quando a conexão volta.
- Nada mais mudou: assistente, avisos de vencimento, compartilhadas, bloqueio do app, calculadora, fundo personalizado, confetes, tela de atualização e visual intactos.
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html`, da `apresentacao.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com service worker real, Firebase mockado (sem persistência, como o real) e dados sintéticos, 390px claro e 360px escuro, 39/39 checks — visita online guarda casca+bibliotecas, modo avião abre em ~0,2 s com os dados do aparelho e aviso visível, marcar paga e criar conta offline ficam na fila (selo âmbar), fechar/reabrir offline mantém dados e pendentes, reconectar sincroniza sem duplicar e some o aviso, perder internet com o painel aberto mostra o aviso e enfileira, rede pendurada abre do cache em ~0,3 s e entra com a cópia local em ~4,4 s, checagem de atualização offline em silêncio, admin/apresentação abrem offline com a própria página, instalação com um arquivo 404 não derruba o cache, zero erros de JS. Regressão do assistente/painel (suíte da Build 100 adaptada): 32/32.
- Para pegar a correção, cada aparelho precisa abrir o painel uma vez com internet (e tocar em Atualizar se o aviso aparecer): é nessa visita que a cópia nova — página, bibliotecas e dados — fica guardada para o offline.
- O rodapé agora mostra "Versão 101" (BUILD_NO atualizado nos dois arquivos).

## Build 100 — 11/12/2026 — assistente sem as opções rápidas perto do campo de pedido — commit `31d1963d` (painel)
- Solicitação: "No financeiro lá no assistente tira aquela opções rocas perto da barra de pedido" — remover as opções/sugestões rápidas que ficavam acima do campo de digitar do assistente.
- Mudança: removidos os chips de sugestão rápida do assistente (HTML, CSS e listener), incluindo o espaço que ocupavam; a conversa ganhou esse espaço e o campo de pedido ficou limpo. Cabeçalho com selo "DIGITE OU FALE", bolhas, cartão de confirmação, microfone, botão de enviar, parser de comandos e entrada por voz intactos. Nenhuma outra função do painel mudou; `apresentacao.html` não foi alterado.
- `sw.js`: cache subiu para `dmf-pwa-v13`.
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com Firebase mockado e dados sintéticos, 390px claro e 360px escuro, 32/32 checks — assistente abre sem chips/opções rápidas e sem faixa acima do campo, despesa e receita criadas com confirmação, cancelar não cria, microfone presente/clicável, painel intacto, zero erros de JS.
- O rodapé agora mostra "Versão 100" (BUILD_NO atualizado nos dois arquivos).

## Build 99 — 11/12/2026 — assistente com o visual moderno do site de apresentação + tela de atualização igual à do Meu Estúdio — commits `235ab520` (assistente) e `bba2b82d` (tela de atualização)
- Solicitação: "Gostei do assistente do site, ajusta pro app ficar daquele jeito mais bonito e moderno."
- Mudança (só apresentação do assistente, funcionalidade intacta): a janela do assistente ganhou a cara da demonstração do site — cantos bem arredondados (24px) com fundo azulado suave em gradiente e animação de abertura; cabeçalho com avatar circular em gradiente, nome e selo "DIGITE OU FALE" igual ao site; bolhas de conversa modernas (usuário em gradiente da cor do painel, assistente em azul-claro, canto "rabinho" e animação de entrada das mensagens); confirmação dentro de um cartão branco (nome — valor em destaque, detalhes e botões Confirmar verde / Cancelar claros, lado a lado); campo de digitar em pílula com microfone circular vermelho (pulsa ao ouvir) e botão de enviar circular em gradiente; bolha flutuante circular em gradiente; sugestões rápidas em uma linha que desliza para o lado. As cores vêm das variáveis do painel, então o visual acompanha o tema claro, o escuro AMOLED e a cor de acento escolhida.
- Nada de comportamento mudou: mesmos comandos e parser em português, mesma entrada por voz, mesmo fluxo de confirmação antes de lançar (contas, receitas e marcar paga/recebida), mesmos ids e handlers. Regras, login, compartilhamento, "Avisar", bloqueio, fundo, calculadora, confetes e admin intactos; o site de apresentação (`apresentacao.html`) não foi alterado.
- `sw.js`: cache subiu para `dmf-pwa-v11`.
- Pedido adicional na mesma Build 99 ("Já inclui nessa versão"): tela de atualização igual à do Meu Estúdio (v58), no visual do Financeiro. Com o painel aberto, ele verifica se há versão nova publicada (30s após abrir, a cada 10 min e ao voltar para a aba/focar, com trava de 2 min entre verificações automáticas): baixa o `index.html` publicado fora de cache (`index.html?check=<timestamp>`, `cache: "no-store"`; o `sw.js` deixa URLs com `check` passarem direto para a rede, sem ler nem gravar cache) e compara o `BUILD_NO`. Offline ou erro: silêncio total, sem modal e sem erro na tela.
- Havendo versão maior, aparece UM modal único "Nova versão disponível" (número da versão nova, lista de novidades e UM botão "Atualizar", sem botão "Depois" e sem segundo modal depois de atualizar), nas cores/variáveis do painel (claro, escuro AMOLED e acento). Tocar fora, voltar ou Escape dispensa e grava snooze por versão em `localStorage` (`dmf.upd.v1`): só avisa de novo numa versão ainda maior. Não mostra para a própria versão nem empilha modais.
- Novidades: mapa `NOVIDADES_BUILD` (versão → lista de textos) em JSON puro entre marcadores no próprio `index.html`; a versão em uso extrai o mapa do arquivo publicado com `JSON.parse` (sem `eval`) e mostra as novidades das versões entre a atual e a nova. Se a extração falhar, o modal aparece com texto genérico. A Build 99 já entra no mapa (assistente moderno + tela de atualização) — as próximas builds só acrescentam a entrada delas.
- "Atualizar" pede ao service worker para buscar a versão nova (`registration.update()`, espera o SW novo ativar com teto de 5s) e recarrega com `?v=<build>`, URL fora de qualquer cache, para a navegação (rede primeiro no `sw.js`) pegar o index novo direto do servidor. O cache antigo não é apagado na mão (quem limpa é o SW novo ao ativar), então o PWA instalado e o offline não quebram. `sw.js`: cache subiu para `dmf-pwa-v12`.
- Medido (tela de atualização): Chrome headless com Firebase mockado, dados sintéticos e service worker real, versão nova simulada no servidor local, 390px claro e 360px escuro, 27/27 checks — focus verifica, mesma versão não mostra modal, versão 100 mostra modal com número/novidades/botão único, não empilha, tocar fora grava snooze e não reaparece, versão 101 volta a avisar e o voltar dispensa, offline sem modal, sem mapa de novidades cai no texto genérico, "Atualizar" recarrega (`?v=102`) sem segundo modal, assistente novo e painel intactos, rodapé Versão 99, zero erros de JS. A suíte do assistente (29/29) foi rodada de novo e continua passando.
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com Firebase mockado e dados sintéticos, 390px claro e 360px escuro, 29/29 checks — abrir pela bolha, despesa "Conta de luz R$ 180 dia 10 fixa" com cartão de confirmação e conta criada ao confirmar, receita "Freela R$ 450" criada, cancelar não cria nada, microfone presente e clicável, fechar/reabrir preserva a conversa, painel intacto depois, zero erros de JS.
- O rodapé agora mostra "Versão 99" (BUILD_NO atualizado nos dois arquivos).

## Build 98 — 11/12/2026 — confetes também ao marcar uma receita (conta a receber) como recebida — commit `9303d4e6` (painel)
- Solicitação: "Na contas a receber tbm" — os confetes da Build 97 também devem estourar ao marcar uma receita como recebida.
- Mudança: em `alternarPago()`, o disparo saiu da condição `if (conta.natureza !== "receita")` e agora `soltarConfetes()` roda ao marcar qualquer conta — despesa paga ou receita recebida, mesmos confetes e mesmo comportamento. Desmarcar (despesa ou receita) continua sem disparar; restaurar backup continua sem disparar (não passa por `alternarPago`).
- `sw.js`: cache subiu para `dmf-pwa-v10`. Nenhuma outra função mudou (regras, login, compartilhamento, "Avisar", bloqueio, fundo, calculadora e admin intactos).
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com Firebase mockado e dados sintéticos, 390px claro e 360px escuro, 21/21 checks — receita recebida dispara (screenshot no meio da animação), despesa paga continua disparando, desmarcar os dois não dispara, 3 disparos seguidos usam 1 canvas só, limpeza completa ao terminar, zero erros de JS.
- O rodapé agora mostra "Versão 98" (BUILD_NO atualizado nos dois arquivos).

## Build 97 — 11/12/2026 — confetes coloridos ao marcar uma conta como paga — commit `1ab95b08` (painel)
- Solicitação: "Quando eu pagar uma conta no financeiro app, soltar confetes coloridos de baixo pra cima aleatórios tipo estouro na tela com comemoração."
- Implementação: nova função `soltarConfetes()`/`desenharConfetes()` em canvas próprio, sem dependência externa (funciona offline): estouro de ~130 partículas coloridas (8 cores, retângulos e círculos) saindo de baixo da tela para cima, com posição, ângulo, velocidade, tamanho e rotação aleatórios, gravidade (sobe, para e cai), balanço e fade no fim. O canvas é `position: fixed`, `pointer-events: none` (não bloqueia o toque), some sozinho ao terminar a animação e disparos seguidos reaproveitam o mesmo canvas (teto de 700 partículas). Qualquer erro na animação é engolido para nunca quebrar o painel.
- Onde dispara: no ponto único `alternarPago()`, só ao MARCAR uma despesa como paga — vale para o botão "Marcar paga" do painel de avisos, o botão de marcar na linha da conta, a marcação em lote (um estouro por conta) e o assistente. Desmarcar não dispara; marcar receita como recebida também não (o pedido foi pagamento de conta); restaurar backup não dispara (não passa por `alternarPago`).
- `sw.js`: cache subiu para `dmf-pwa-v9`. Nenhuma outra função mudou (regras, login, compartilhamento, "Avisar", bloqueio, fundo e calculadora intactos).
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html` e do `sw.js`; marcadores do artefato desatualizado (emailjs/recaptcha/btn-compartilhar/compartilharQrAtivo) em 0; Chrome headless com Firebase mockado e dados sintéticos, 390px claro e 360px escuro, 17/17 checks — marcar pelo aviso dispara (screenshot no meio da animação), desmarcar e receita não disparam, 3 disparos seguidos usam 1 canvas só, limpeza completa ao terminar, zero erros de JS. A comemoração no celular real fica para o Bruno confirmar ao pagar a próxima conta.
- O rodapé agora mostra "Versão 97" (BUILD_NO atualizado nos dois arquivos).

## Build 96 — 09/12/2026 — admin instala como segundo PWA: escopos disjuntos nos manifestos — commit `a08eb71b` (painel)
- Solicitação: mesmo com o manifesto separado da Build 95, o Bruno tentou instalar o admin no celular e o Chrome mostrou "Esse app já está instalado — Clique para abrir o app" (com o ícone novo do escudo), recusando um segundo app.
- Causa raiz: os dois manifestos usavam o mesmo escopo (`"scope": "./"`, ou seja, `/financeiro/`), e o Chrome considera qualquer página dentro do escopo de um app já instalado como parte dele — o `admin.html` estava dentro do escopo do Financeiro já instalado, então o navegador nem oferecia a instalação. Confirmado na documentação do Chromium (a detecção de "já instalado" compara a URL com o escopo armazenado do app instalado) e em relatos de escopos aninhados: a correção documentada é dar ao app principal um escopo mais estreito, que não cubra mais a página do segundo app. Mudar o admin para um subdiretório sozinho NÃO resolveria, porque o escopo `/financeiro/` do principal continuaria cobrindo `/financeiro/admin/`.
- Correção: escopos estreitos e disjuntos, sem mudar nenhuma URL — o manifesto do painel principal agora tem `"scope": "./index.html"` e o do admin `"scope": "./admin.html"`, cada um cobrindo só a sua própria página; o `start_url` de cada um continua dentro do seu escopo e os dois manifestos ganharam `"id"` explícito igual ao `start_url` (a identidade que o Chrome usa para distinguir os apps). O `sw.js` continua um só, com escopo `/financeiro/` (serve os dois apps), e o cache subiu para `dmf-pwa-v8` para buscar os manifestos novos. O link "Painel de liberação" no menu continua apontando para `admin.html` — a URL do admin não mudou.
- Efeito colateral conhecido: como o escopo do painel principal agora é só o `index.html`, links que antes abriam dentro da janela do app instalado passam a abrir no navegador — o link "Painel de liberação" (abre o admin) e o link compartilhado do painel (`.../financeiro/`, sem o `index.html`). Na prática, com os dois apps instalados, o Android pode abrir o `admin.html` direto no app Admin pelo escopo dele. O app principal em si não muda nada: continua uma só página e abre normal pelo ícone.
- Medido: `node --check` OK nos scripts do `index.html`, do `admin.html` e do `sw.js`; manifestos validados (JSON válido, `start_url` dentro do próprio escopo, escopos disjuntos nos dois sentidos); Chrome headless com as duas páginas carregando sem exceções de JavaScript, `build-no` 96 no DOM, `beforeinstallprompt` disparado nas duas páginas e zero erros de instalabilidade (`Page.getInstallabilityErrors` vazio). Instalar os dois PWAs lado a lado no celular real não é testável no sandbox — pendente de confirmação no celular do Bruno.
- O rodapé agora mostra "Versão 96" (BUILD_NO atualizado nos dois arquivos).

## Build 95 — 09/12/2026 — admin instala como PWA separado, ícone novo, seletor de dono e visual de dashboard — commit `0fa16e3c` (painel)
- Solicitação: o Bruno não conseguia instalar o admin como PWA porque o aparelho dizia que já existia um app por causa do painel principal; pediu para editar o ícone do admin para algo relacionado e perguntou como definir qual afiliado fica vinculado a qual dono. Depois pediu também para o admin ter cara de painel ADM de verdade (visual de dashboard administrativo, profissional).
- PWA separado: novo `manifest-admin.webmanifest` só do admin — nome "Financeiro Admin", `start_url` para `admin.html` e ícone próprio. O `admin.html` agora referencia esse manifesto (antes não tinha manifesto nenhum, então o navegador tratava o admin como parte do app do painel principal, que tem o mesmo escopo). O `sw.js` passou a incluir o manifesto novo e o ícone do admin no pré-cache e o cache subiu para `dmf-pwa-v7`.
- Ícone novo do admin: escudo branco com visto azul `#0d3a75` sobre quadrado azul sólido de cantos arredondados — símbolo de administração/proteção/liberação, distinto do ícone do painel principal. Arquivos: `icon-admin.svg` (vai pelo push normal), `icon-admin-192.png` (192×192) e `icon-admin-512.png` (512×512) — os PNGs são binários e não passam pelo push de texto, então precisam de upload pela interface web do GitHub; o manifesto referencia o SVG, que já está no ar.
- Seletor de dono: ao aprovar um pedido e ao adicionar um vinculado por e-mail, o dono principal agora escolhe a qual dono o afiliado fica vinculado (lista com o Bruno + donos designados com UID) e o `donoUid` gravado é o dono escolhido — antes ficava sempre com quem aprovou. Um dono secundário continua vinculando os seus a si mesmo (o campo nem aparece para ele). As regras v7 já tratam `donoUid` como campo, então não foi preciso mudar as regras.
- Visual de dashboard: cabeçalho com marca de escudo, cartão do usuário com avatar (inicial), papel em destaque e ações; linha de resumo com 4 indicadores (pedidos pendentes, afiliados ativos, bloqueados, expirados); cada seção com ícone, título e contador; cartões de item com borda lateral colorida por status (verde ativo, vermelho bloqueado, âmbar expirado/pendente); selos de status com bolinha (Ativo, Bloqueado, Expirado, Pendente) e selo "Vitalício" para quem não tem validade; botões de ação com destaque. Tema claro/escuro e opção de cor mantidos; nenhuma função mudou, só o visual.
- Medido: `node --check` OK nos scripts do `index.html` e do `admin.html`; manifesto novo validado (JSON válido, `start_url` admin.html, ícone SVG presente); Chrome headless com o admin carregando sem erros de JavaScript. Instalar os dois PWAs lado a lado no celular real e o upload dos PNGs do ícone não são testáveis no sandbox — pendente de confirmação no celular do Bruno.
- O rodapé agora mostra "Versão 95" (BUILD_NO atualizado no único ponto).

## Build 94 — 09/12/2026 — painel de liberação (admin) com donos, afiliados, bloqueio, validade e convites — commit `9d918ddb` (painel)
- Solicitação: mais pessoas querem usar o Financeiro; o Bruno pediu um painel de liberação só dele, no mesmo repositório, com liberação de contas, bloqueio, tempo de validade e adição de vinculados — depois refinado para modelo hierárquico (Bruno = dono principal; outros donos aprovam os seus afiliados), validade com presets 7/30/90 dias + dias personalizados + lifetime, e seletor de cor no admin igual ao do painel principal.
- Novo `admin.html`: página só para o dono principal e donos secundários (qualquer outra pessoa cai em "Sem acesso"). Pedidos pendentes com Aprovar (escolhendo a validade) ou Negar; Afiliados com Bloquear/Desbloquear, Editar validade, Renovar (expirado) e Remover — o principal vê todos agrupados por dono, cada dono vê só os dele; Vinculados por e-mail (convite vira membro automaticamente no primeiro login); Donos do painel (só o principal designa/remove). Seletor de validade: 7/30/90 dias, dias personalizados (ex.: 180, 365) e Vitalício. Seletor de cor com as 6 bolinhas do painel principal (mesma chave `dmf.accent`). Atualização em tempo real por `onSnapshot`.
- Modelo de dados em `meta/acesso`: novos mapas `donos` (por UID) e `convites` (por e-mail em minúsculas, com `validadeAte` e `donoUid`); `membros` ganhou `aprovadoEm`, `validadeAte` (null = vitalício), `bloqueado` e `donoUid` (quem aprovou). Entradas antigas (ex.: Poliane) continuam válidas sem os campos novos. Validade conta a partir da aprovação; expirado volta a pendente com motivo "validade vencida"; bloqueado vê tela "Acesso bloqueado" e não entra.
- Regras v7 (texto em `hidden_files/rules-v7.txt`, publicação no console pendente): `canUsePanel()` agora é principal OU dono OU membro ativo (não bloqueado e não expirado); bloqueado não lê/escreve nada e nem registra pedido; resgate de convite vira membro com a validade e o dono do convite; só o principal mexe em `donos`/dono principal; donos secundários só fazem updates no formato de administração (diff restrito a membros/pedidos/convites). O usuário de automação dos crons segue intacto. Limitação documentada nas regras: as regras não iteram entradas de mapa, então o escopo "um dono só gerencia os SEUS afiliados" é aplicado pela interface do admin.
- Painel principal: `garantirAcesso` agora resolve convite, bloqueado e expirado; item "Painel de liberação" no menu "..." (só donos); o menu "Pedidos de acesso"/"Usuários permitidos" continua só do principal. `sw.js`: `admin.html` entrou no pré-cache, cache `dmf-pwa-v6`, e o handler de navegação corrigido para guardar cada página sob a própria URL (antes tudo caía em `./index.html` e navegar para o admin sobrescreveria o painel em cache).
- Correções de integração encontradas na revisão: o resgate de convite usava caminho pontilhado em string para apagar o convite (chave de e-mail tem ponto e viraria mapa aninhado — o convite nunca seria apagado e o resgate se repetiria a cada login, zerando a validade e desbloqueando); agora usa `FieldPath`. Entradas criadas por e-mail antes do primeiro login agora são reconhecidas pelo e-mail e re-chaveadas para o UID no primeiro acesso. Aprovar um pedido de quem já é membro ativo só arquiva o pedido (não zera a validade).
- Medido: `node --check` OK nos scripts do `index.html` e do `admin.html`; harness Node com Firestore mockado 38/38 checks nas funções de acesso; Chrome headless com tela de login visível e zero erros de JS; `jsdom` 20/20 checks no boot do admin. Login real com Google, resgate de convite e escrita no Firestore não são testáveis no sandbox — pendente de confirmação no celular do Bruno, assim como a publicação das regras v7 no console.
- O rodapé agora mostra "Versão 94" (BUILD_NO atualizado no único ponto).

## Build 93 — 09/12/2026 — plano de fundo volta a funcionar ao colar link do Pinterest — commit `ff2723c4` (painel)
- Causa raiz: o link pin.it só era resolvido pelo Microlink (plano gratuito: 5 requisições não cacheadas por dia por IP — medido: `x-rate-limit-limit: 5` e o `x-rate-limit-remaining` caindo a cada link novo) e, quando ele falhava, a cadeia caía no proxy AllOrigins, que não consegue buscar o Pinterest (408 timeout no pin.it, 522 na página do pin; o Codetabs devolve 521 e os proxies corsproxy.io/cors.lol exigem chave de API). A API de pins do Pinterest (pidgets), gratuita, sem limite visível e com CORS liberado, nunca era alcançada para links pin.it porque extrair o id do pin exigia buscar a página pelo AllOrigins. Medido: o Microlink devolve a imagem do pin, o pidgets devolve a imagem, e o AllOrigins não devolve nada do Pinterest.
- Correção: nova ordem de resolução para links do Pinterest — para pin direto, a API de pins (pidgets) agora é tentada primeiro (sem depender do Microlink); para pin.it, um novo `resolverPinItJina` usa o Jina Reader (que segue o redirecionamento e devolve a URL final do pin, com CORS liberado e limite de 20 requisições por minuto) para descobrir o id do pin e buscar a imagem no pidgets; o Microlink continua como fallback (agora com timeout de 30s em vez de 20s) e o AllOrigins segue como último recurso para páginas comuns. Testado no navegador: resolver o redirecionamento com `fetch` no modo no-cors NÃO funciona (o Chrome devolve `response.url` vazio para respostas opacas), por isso essa via foi descartada e substituída pelo Jina Reader.
- Medido (simulação da cadeia nova com curl, passo a passo como o navegador fará): o Jina Reader devolve a URL final do pin `956029827194068140` a partir do link `pin.it/johwGI2NI`; o pidgets devolve a imagem `https://i.pinimg.com/564x/6e/76/3d/6e763dd84034ab1f2821432686cbb0d1.jpg` (HTTP 200, image/jpeg). A página carrega sem erros de JavaScript e o fluxo de colar o link chega ao fim sem travar; a confirmação visual no celular do Bruno ainda está pendente porque o navegador do sandbox não tem rede externa.
- O rodapé agora mostra "Versão 93" (BUILD_NO atualizado no único ponto).

## Build 92 — 09/12/2026 — conteúdo do menu lateral não corta mais na esquerda — commit `9a097537` (painel)
- Causa raiz: a coluna implícita do grid do `.menu-panel` era dimensionada pelo min-content da seção "Fundo do app" (linha do link + botão "Aplicar") e chegava a ~320px — 74px além da caixa de conteúdo do painel (246px). O painel ganhava rolagem horizontal e, ao rolar para o lado, o conteúdo era cortado na esquerda: "Bruno Lima" aparecia como "runo Lima", "DONO DO PAINEL" como "ONO DO PAINEL" e a primeira bolinha de cor ficava cortada pela metade. Medido no print do Bruno e reproduzido no navegador: o `scrollWidth` do painel era 336px contra 262px de `clientWidth`.
- Correção: o `.menu-panel` agora tem `grid-template-columns: minmax(0, 1fr)` (o mesmo padrão já usado na lista de contas e na lista de avisos na Build 91) — a coluna cabe no painel e o conteúdo não rola mais para o lado, então nada corta nem na esquerda nem na direita.
- Medido no navegador em 360/390/428px: o `scrollWidth` do painel passou de 336px para 262px (igual ao `clientWidth`, sem overflow); o nome, o e-mail, os itens do menu e o botão "Aplicar" ficam todos dentro do painel, e a primeira bolinha de cor aparece inteira.
- Efeito colateral: as 6 bolinhas de cor (6×34px + vãos = 254px) não cabem em uma linha dentro da seção (222px), então a 6ª (cinza) desce para uma segunda linha — antes elas só cabiam em uma linha porque o painel estava estourado para fora da tela.
- O rodapé agora mostra "Versão 92" (BUILD_NO atualizado no único ponto).

## Build 91 — 08/12/2026 — correções de layout (cartões, barra superior, avisos, rodapé) — commit `ae2fed64` (painel)
- Cartões de conta/receita não estouram mais a tela no celular: a lista agora tem `grid-template-columns: minmax(0, 1fr)` (a coluna implícita dimensionava pelo cartão mais largo, até 480px) e, até 560px, o lado direito (valor + ações) desce para uma segunda linha em largura total, devolvendo a largura toda ao nome. Medido: em 360px o cartão mais largo passou de 480px para 328px (a largura da tela) e o valor e os botões Editar/Duplicar/Apagar voltaram a ser visíveis e alcançáveis; o cartão mais alto passou de 281px para 246px.
- Botão "..." (menu) não é mais cortado em 360px: até 560px o título do mês ficou com 20px, os vãos da barra diminuíram e os botões ficaram um pouco menores (setas 34px, ações 36px), com margem para a fonte Sora real (mais larga que a do teste). Medido: a barra passou de 88px para 76px de altura em 360/390px e o menu aberto fica todo dentro da tela (antes saía 27px). O comportamento fixo da barra não mudou.
- "Ver / restaurar" não aparece mais em mês sem conta pulada: faltava a regra `.puladas-info[hidden] { display: none; }` (o `display: flex` sobrescrevia o `hidden`) e o texto não era limpo quando voltava a 0 — agora some de verdade e o texto não fica defasado.
- Linhas de aviso mais baixas no celular: até 400px o lado direito (valor + "Marcar paga") desce para uma segunda linha e o nome usa a largura toda; "Marcar paga" ficou com 32px de altura mínima em todas as larguras de celular. Medido em 360px: a linha mais alta passou de 182px para 159px e a soma das 17 linhas de 2068px para 1963px. O empilhamento só vale até 400px porque em 428px o arranjo original já é tão compacto quanto no desktop (máx. 121px) e empilhar deixaria as linhas mais altas; a linha avisada (3 botões no lado direito) mantém o lado em coluna ao lado do nome.
- Rodapé legível sobre o fundo personalizado: o texto do rodapé ("Versão 91", "Feito por: Bruno Lima") ganhou uma pílula com a cor de superfície do tema quando há fundo personalizado, em vez de mudar o véu global (continua 0.5). O mesmo pill foi aplicado ao texto de contas puladas e ao contador da barra de filtros, que também apagavam sobre a foto.
- Título do mês: com a fonte de 20px até 560px, em 428px ele passou a caber em 1 linha e a barra ficou com 66px; em 360/390px continua em 2 linhas (não cabe em 1 linha com os 4 controles da barra) mas a barra ficou mais baixa (76px em vez de 88px).
- O rodapé agora mostra "Versão 91" (BUILD_NO atualizado no único ponto).

## Build 90 — 08/12/2026 — cartões de conta mais compactos — commit `1a3b6aa8` (painel)
- O botão "Pular este mês" ficou só "Pular" (o texto completo continua no rótulo de acessibilidade e no título): era o que mais espremia a coluna do texto e fazia nome, categoria e observação quebrarem em várias linhas.
- Os botões de ação (editar, duplicar, apagar) ficaram um pouco menores (32px) e as pílulas "Avisar"/"Pular" mais baixas, liberando largura para o texto.
- O círculo e o valor agora alinham no topo do cartão, junto da primeira linha do nome, em vez de ficarem no meio vertical de um cartão alto.
- Espaçamento interno do cartão um pouco menor (11px em vez de 13px na vertical).
- Medido no navegador: o cartão "Acordo Notas XML" passou de 188px para 141px de altura, e um cartão com "Avisar" + "Pular" (ex.: "Internet Casa") de 208px para 119px; nenhum cartão ficou mais alto. De quebra, o selo "Vence em 3 dias" não fica mais cortado por cima do botão "Avisar" em telas estreitas.
- O rodapé agora mostra "Versão 90" (BUILD_NO atualizado no único ponto).

## Build 89 — 08/12/2026 — 11 melhorias no painel — commit `3e68b2b6` (painel)
- Ver todas as parcelas: tocar no chip "Parcela n/total" abre o plano completo (todas as parcelas com mês, valor e paga/pendente, mais os totais já pago e falta pagar).
- Quem marcou como pago e quando: o pagamento grava quem marcou (uid + nome) e a conta mostra "Pago por Poliane em 05/12"; sem o dado (pagamento antigo), mostra só "Paga" como antes.
- Conta fixa não aparece em meses anteriores à criação: a lista só mostra a fixa a partir do mês em que foi criada (mesmo critério que já existia nos avisos).
- Assistente marca como pago: dizer "marcar Internet como paga" ou "paguei a Internet" (voz ou texto) pede confirmação e marca a conta; funciona também para receita ("recebi o salário").
- Duplicar conta: botão "Duplicar" na conta abre o formulário já preenchido com os dados da original, como conta nova.
- Pular um mês da conta fixa: ação "Pular este mês" esconde só a ocorrência daquele mês (a conta volta sozinha no mês seguinte); uma linha "conta pulada neste mês" permite ver e restaurar.
- Busca também por valor e observações: buscar "287" encontra "Celular Poli R$ 287,90", e buscar palavra das observações também encontra.
- Ordenar a lista por valor: controle na barra de filtros (Dia / Valor / Nome), mantendo "não pagas primeiro" e o padrão atual (Dia).
- Avisar com recado: campo opcional de mensagem no diálogo "Avisar sobre esta conta", mostrado no painel de avisos junto com quem avisou.
- Mês de início para conta fixa: campo opcional "Começa em" no formulário da fixa (reutiliza `mesInicio`, sem mudar regras); sem ele, vale o mês de criação.
- Editar o valor da parcelada sem mudar os meses passados: o novo valor vale a partir do mês atual em diante (histórico `historicoValor`); os meses passados e já pagos mantêm o valor antigo. A tela "Ver parcelas" também respeita o histórico.
- Detalhe técnico: os campos novos (`mesesPulados`, `historicoValor`) só entram via edição (update, sem validação de chaves nas regras v6); na importação de backup, o primeiro `set` vai sem eles e um segundo `set` os grava. Nenhuma mudança de regras do Firestore foi necessária.
- O rodapé agora mostra "Versão 89" (BUILD_NO atualizado no único ponto).

## Build 88 — 08/12/2026 — menu superior sempre fixo no topo — commit `e11313fb` (painel)
- A barra superior (mês/ano, conexão, sino, calculadora e menu "...") agora fica sempre fixa no topo ao rolar — antes era `sticky` e não segurava em alguns celulares; agora é `fixed`.
- Um espaço reservado (`.appbar-spacer`) segura a altura da barra para o conteúdo não subir por baixo dela; a altura é ajustada por JS a cada render e ao redimensionar (o botão "Voltar ao mês atual" muda a altura da barra).
- O rodapé agora mostra "Versão 88" (BUILD_NO atualizado no único ponto).

## Build 87 — 08/12/2026 — fundo atualiza na hora ao trocar ou remover — commit `287d6450` (painel)
- Correção: ao remover o fundo ou colocar outro link, o fundo não atualizava e ficava na imagem antiga.
- Agora o fundo é aplicado na hora (síncrono) ao trocar ou remover; a conferência de que a imagem carrega roda em segundo plano e só volta ao padrão se o link estiver quebrado.
- As imagens de conferência ficam guardadas numa variável para não serem descartadas antes de carregar.
- O rodapé agora mostra "Versão 87" (BUILD_NO atualizado no único ponto).

## Build 86 — 08/12/2026 — fundo por link usa Microlink para resolver pin e pin.it — commit `66b61ff2` (painel)
- Correção: o link do Pinterest continuava sem buscar a imagem — a API de pins e o proxy nem sempre respondiam no celular.
- Agora o app resolve o link primeiro pelo Microlink (serviço de prévia de link, que segue redirecionamento e devolve a imagem da página) — funciona com pin, pin.it e qualquer página. Testado com dois pins reais, devolveu a imagem certa.
- Se o Microlink falhar, tenta a API de pins do Pinterest, depois o resolvedor de pin.it, depois o proxy — em cadeia, até um deles devolver uma imagem que carregue.
- O rodapé agora mostra "Versão 86" (BUILD_NO atualizado no único ponto).

## Build 85 — 08/12/2026 — fundo por link aceita pin.it, fallback e restauração segura — commit `9421298e` (painel)
- Correção: o link do Pinterest ficava só em "Buscando..." e a imagem não era aplicada, e ao reiniciar o fundo sumia.
- Agora aceita também o link curto pin.it (do compartilhamento do app do Pinterest): resolve o pin e busca a imagem.
- Se a API de pins do Pinterest falhar, tenta extrair a imagem da página do pin como segunda chance.
- Usa a imagem que a API devolve, sem reescrever o link (a reescrita podia gerar um link que não existe).
- Ao abrir o app, o fundo por link só aparece se a imagem carregar; se o link quebrou, volta ao fundo padrão em vez de ficar em branco.
- O menu mostra "Buscando imagem..." enquanto resolve o link.
- O rodapé agora mostra "Versão 85" (BUILD_NO atualizado no único ponto).

## Build 84 — 08/12/2026 — fundo por link resolve pin do Pinterest e página — commit `35bb86d0` (painel)
- Correção: colar um link do Pinterest (página do pin, não a imagem direta) não aplicava o fundo — a validação só aceitava link direto de imagem.
- Agora, ao colar um link, o app tenta nesta ordem: (1) carregar direto como imagem; (2) se for pin do Pinterest, busca a imagem pela API pública de pins do Pinterest e aplica; (3) se for outra página, tenta extrair a imagem da página (og:image, twitter:image ou a maior imagem).
- Se não conseguir pegar a imagem do link, avisa para salvar a imagem na galeria e usar "Escolher da galeria".
- Limite honesto: a busca na página depende de um serviço gratuito externo e nem todo site permite; o caminho mais garantido continua sendo salvar a imagem na galeria.
- O rodapé agora mostra "Versão 84" (BUILD_NO atualizado no único ponto).

## Build 83 — 08/12/2026 — personalizar fundo do app (galeria ou link) — commit `75ec04f8` (painel)
- Solicitação: opção no menu para personalizar o fundo do app com uma imagem, colando um link direto de qualquer lugar ou puxando uma imagem da galeria.
- Menu "..." agora tem a seção "Fundo do app": "Escolher da galeria" (abre a galeria do aparelho), "Colar link da imagem" (abre um campo para colar o link direto e aplicar) e "Remover fundo" (volta ao padrão).
- Imagem da galeria é reduzida (maior lado 1600px, JPEG) antes de salvar, para caber no armazenamento do aparelho. O link é conferido antes de aplicar (só aplica se a imagem carregar).
- O fundo é só neste aparelho (localStorage `dmf.bg.v1`, não vai para o Firebase) e a grade de pontinhos some quando há foto. Um véu com a cor do tema cobre a foto para o texto continuar legível.
- O rodapé agora mostra "Versão 83" (BUILD_NO atualizado no único ponto).

## Build 82 — 07/12/2026 — avisos de vencimento compactos, botão "Marcar paga" ao lado — commit `35cb41db` (painel)
- Solicitação: "Esses avisos de vencimento dias próximos está ocupando muito espaço cada conta. Tenta fazer com que ele ocupe menos espaço e deixe mais completo assim pro lado direito. É, eu tô vendo que está ocupando muito espaço tipo tem mais espaço pro lado o botão tá embaixo tenta fazer com que ele fique mais compacto e fácil acesso pra botar que foi pago também".
- Cada aviso era 3 linhas: nome e vencimento ocupavam a largura toda e o valor com o botão desciam para baixo.
- Agora o aviso é uma linha compacta: nome e vencimento à esquerda, valor e botão "Marcar paga" empilhados à direita (lado direito preenchido, botão ao lado e fácil de alcançar).
- Vale também para as contas avisadas (com "Cancelar aviso"): valor e botões empilhados à direita.
- O rodapé agora mostra "Versão 82" (BUILD_NO atualizado no único ponto).

## Build 81 — 07/12/2026 — botão marcar como paga transparente, só preenche ao marcar — commit `31c5447b` (painel)
- Correção do Bruno: "Deixa ele transparente, sem esse negócio branco feio aí. Então, deixa ele transparente, é só quando eu marcar que ele vai preencher com visto, a mesma coisa também por contas a pagar".
- O disco cinza da Build 80 foi removido: o círculo em aberto voltou a ser transparente, sem preenchimento.
- Para ele não sumir no verde/vermelho, a borda agora é bem visível (cinza neutro que muda com o tema), nos cartões de receita e de despesa, no modo claro e no escuro.
- Só preenche com a cor do painel e o visto quando a conta é marcada como paga/recebida; a seleção de contas não muda.
- O rodapé agora mostra "Versão 81" (BUILD_NO atualizado no único ponto).

## Build 80 — 07/12/2026 — botão marcar como paga sem cor (círculo cinza neutro) — commit `b1bd8fb0` (painel)
- Solicitação: "Ajusta o botão de marcar como paga como sem cor o círculo pois ficou invisível na cor verde nessa conta a receber em aberto".
- O círculo de marcar como paga/recebida, quando a conta está em aberto, era transparente com borda fraca e sumia no verde da receita (e no vermelho da despesa), porque o fundo do cartão aparecia através dele.
- Agora o círculo em aberto é um disco cinza neutro e opaco (#8e9aa8): sem cor verde ou vermelha, bem visível nos cartões de receita e de despesa, no modo claro e no escuro.
- O estado pago não muda: continua com a cor do painel e o check visível; a seleção de contas também não muda.
- O rodapé agora mostra "Versão 80" (BUILD_NO atualizado no único ponto).

## Build 79 — 07/12/2026 — desliga o zoom de pinça e esconde a barra lateral de rolagem — commit `a503c388` (painel)
- Solicitação: "se eu usar os dois dedos como pinça na tela ele diminui a tela do app e fica área vazias" e "não precisa ter a barra lateral de rolagem".
- O zoom de pinça foi desligado no viewport (maximum-scale=1, user-scalable=no): o aplicativo fica sempre em tela cheia, como um app nativo, sem encolher e sem áreas vazias.
- A barra lateral de rolagem foi escondida visualmente (página e áreas internas), mas a rolagem continua funcionando — a lista de contas rola normal, só a barra some.
- Rede de segurança contra áreas vazias na horizontal (overflow-x: clip); o cabeçalho fixo continua funcionando.
- O rodapé agora mostra "Versão 79" (BUILD_NO atualizado no único ponto).

## Build 78 — 07/12/2026 — aba Geral vira Minhas contas — commit `08f89607` (painel)
- Solicitação: "Troca o nome de contas Geral para algo relacionado a minhas contas tipo só as minhas" (nome escolhido: "Minhas contas")
- O texto visível da aba "Geral" agora é "Minhas contas", ao lado de "Compartilhadas". As chaves internas (data-dono-tab="geral") e a lógica não mudaram.
- Textos visíveis que citavam a aba foram atualizados junto: a ajuda do formulário ("Só sua, na aba Minhas contas") e a mensagem do assistente ("fica só na sua aba Minhas contas").
- As duas abas continuam lado a lado na largura do celular, nos temas claro e escuro. O rodapé agora mostra "Versão 78" (BUILD_NO atualizado no único ponto).

## Build 77 — 07/12/2026 — digital abre sozinha ao abrir o app (prompt automático na tela de bloqueio) — commit `f9fa1290` (painel)
- Solicitação: "Quando abri o app já pedir a senha automático, tipo pela digital já abrir menu de botar o dedo."
- Com o bloqueio de app configurado como digital, ao abrir o painel a tela de bloqueio agora chama o prompt da digital do sistema AUTOMATICAMENTE, uma vez, sem precisar tocar no botão "Usar digital" — o menu de botar o dedo abre sozinho.
- Se o navegador exigir um gesto (NotAllowedError), o usuário cancelar o diálogo, ou a confirmação falhar, não há repetição nem loop: a tela fica com o botão "Usar digital" visível para tocar e tentar de novo. Aparelho sem suporte a WebAuthn continua mostrando a mensagem existente com a oferta de PIN ou padrão.
- PIN e padrão não mudaram. O rodapé agora mostra "Versão 77" (BUILD_NO atualizado no único ponto). Borda laranja removida, total das próximas, calculadora, bloqueio de app e vermelho das próximas seguem como estavam.

## Build 76 — 07/12/2026 — vermelho mais forte nas contas próximas do vencimento só na lista principal — commit `3e4aba26` (painel)
- Solicitação: "Coloca um vermelho mais forte nas próximas do vencimento. Só na pasta de baixo mesmo."
- As contas próximas do vencimento (`.bill.is-due-soon`) na lista principal de contas ("Contas a pagar", abas Geral e Compartilhadas) agora se destacam com vermelho mais forte: borda no mesmo vermelho das contas vencidas (`var(--danger)`), fundo levemente avermelhado e um anel sutil que reforça a borda, nos temas claro e escuro. A regra fica antes da `.bill.is-avisada` de propósito: se a conta também estiver avisada, o destaque da avisada (mais forte) continua vencendo.
- Só na lista de baixo: as linhas do painel "Avisos de vencimento" de cima não usam a classe `is-due-soon` e não foram mexidas — grupo de próximas, linha de total, linhas, botões e pulso seguem como estavam. Sem laranja: nenhum `var(--warn)` voltou.
- O rodapé agora mostra "Versão 76" (BUILD_NO atualizado no único ponto). Calculadora, bloqueio de app e selo "Vence em N dias" seguem como estavam.

## Build 75 — 07/12/2026 — rodapé com número da versão e "Feito por: Bruno Lima" no final da tela de contas — commit `2c2901da` (painel)
- Solicitação: "Coloca número da versão e abaixo feito por: Bruno Lima. Lá no final da tela de contas."
- Novo rodapé discreto no final da tela de contas, abaixo da lista de contas, visível tanto na aba Geral quanto na Compartilhadas: duas linhas centralizadas, "Versão 75" e abaixo "Feito por: Bruno Lima", em cor suave nos temas claro e escuro.
- O número da versão vem de uma única constante no código (BUILD_NO), para as próximas builds mudarem só ali. O crédito "Feito por Bruno Lima" da tela de carregamento segue como estava.
- Borda laranja removida, total das próximas, calculadora e bloqueio de app seguem como estavam.

## Build 74 — 07/12/2026 — bloqueio de app: PIN de 4 dígitos, padrão e digital — commit `d97be14d` (painel)
- Solicitação: "Adiciona nos pontinhos a opção de bloqueio de app, 4 dígitos, digital ou padrão."
- Novo item "Bloqueio de app" (ícone de cadeado) no menu "...", logo abaixo das notificações, mostrando o método ativo quando há um. Ao tocar, abre a configuração no estilo do aplicativo (temas claro e escuro) para escolher o método.
- PIN de 4 dígitos: digitado duas vezes para confirmar, com teclado de 4 bolinhas; padrão: desenhado duas vezes na grade 3×3 (mínimo de 4 pontos); digital: registrada via WebAuthn do aparelho (autenticador de plataforma). Só o hash SHA-256 do PIN/padrão ou o ID da credencial ficam guardados no aparelho (localStorage) — nunca o PIN ou o padrão em claro, e nada vai para a nuvem.
- Com o bloqueio ativo, ao abrir o painel (depois do login com Google, que não é bloqueado) aparece a tela de bloqueio com o método configurado. Dá para alterar o método ou remover o bloqueio nas configurações, após confirmar o bloqueio atual. "Esqueci o bloqueio" sai da conta Google e apaga o bloqueio ao entrar de novo — os dados seguem seguros no Firestore.
- Se o aparelho/navegador não suportar digital, a tela avisa com clareza e oferece PIN ou padrão, sem travar nada. O bloqueio é só deste aparelho e não afeta o telefone da outra pessoa.
- "Sair da conta", calculadora e o total das próximas no painel de avisos seguem como estavam.

## Build 73 — 07/12/2026 — total das próximas no final do grupo e cabeçalho em largura total — commit `20921071` (painel)
- Solicitação: "Coloca o texto pro final e ajusta a formatação." (print: o título "VENCE HOJE OU NOS PRÓXIMOS 5 DIAS" e o total "3 contas próximas · Total R$ 1.007,76" espremidos lado a lado no cabeçalho, com o título quebrando palavra por palavra em 5 linhas)
- O texto do total saiu do cabeçalho do grupo e virou uma linha própria no final do grupo das próximas, depois da última conta: quantidade à esquerda ("3 contas próximas") e "Total R$ 1.007,76" à direita, com o valor em IBM Plex Mono, separada por uma linha fina. O título "Vence hoje ou nos próximos 5 dias" agora ocupa a largura total sozinho na sua linha, igual aos outros cabeçalhos. O cálculo do total não mudou (soma só das próximas listadas) e o grupo com o total continua aparecendo só quando há conta próxima a vencer.
- Borda laranja removida, calculadora, linhas de alerta, botões, contador do sino e pulso seguem como estavam.

## Build 72 — 07/12/2026 — sem a borda laranja nas contas próximas + total das próximas no painel de avisos + calculadorazinha no topo — commit `9cb6ea5f` (painel)
- Solicitação: "Remove a borda laranjada daquelas contas que estão perto do vencimento. Tá muito feio." E: "adiciona também o total de contas próximas a vencer... Coloca um total delas ali, pra mim ficar ciente de quanto é que que tem o total... Aí só apareça também quando tiver essas contas a vencer, no caso, próximas." E: "Adiciona também lá no topo, uma calculadorazinha pra caso eu queira usar, uma calculadora no mesmo estilo do aplicativo. Bem bonitinho." E: o ícone da calculadora abre ela por cima das contas, fecha ao tocar fora e o valor digitado fica salvo até ele apagar.
- A regra `.bill.is-due-soon { border-color: var(--warn); }` foi apagada: as contas perto do vencimento agora usam a borda normal, igual a todas as outras contas. O selo "Vence em 4 dias", o fundo do cartão e o painel "Avisos de vencimento" seguem como estavam.
- No painel "Avisos de vencimento", o grupo "Vence hoje ou nos próximos 5 dias" agora mostra, à direita do título, a quantidade e o total somado só das contas próximas listadas ali — por exemplo, "3 contas próximas · Total R$ 1.007,76". O total só aparece quando há alguma conta próxima; sem nenhuma, a seção inteira continua oculta como antes. Vencidas e avisadas não entram na soma.
- Calculadora no topo: um ícone de calculadora na barra superior (entre o sino e o menu "...") abre um painelzinho flutuante por cima das contas, no estilo do app (temas claro e escuro), com dígitos, vírgula decimal, + − × ÷, %, =, C e apagar, visor em IBM Plex Mono e linha de histórico. Tocar fora do painel, no X ou no ícone de novo fecha a calculadora, e o valor digitado fica salvo no aparelho (localStorage) — ao fechar e abrir de novo, até depois de fechar o aplicativo inteiro, o valor continua lá, e só some quando apagado com C ou o apagar. A calculadora não mexe em nenhuma conta nem escreve nada na nuvem.

## Build 71 — 06/12/2026 — linha de aviso sem deformar: texto em cima, botões embaixo — commit `0fb17e58` (painel)
- Solicitação: "Porém ficou deformada." (print: o nome e o vencimento da conta avisada espremidos numa coluna estreita, quebrando palavra por palavra, com o valor e os dois botões apertados no topo)
- A linha do aviso agora quebra de forma que o nome da conta e o texto de vencimento ocupam a largura toda, e o valor com os botões "Marcar paga" e "Cancelar aviso" ficam juntos numa linha abaixo, sem espremer nada. Vale para a linha da conta avisada e para as demais linhas de aviso.
- Conteúdo, botões, pulso do painel de cima e a listagem de baixo seguem como estavam.

## Build 70 — 06/12/2026 — avisos unificados: uma linha por conta, com os dois botões — commit `2221a9dc` (painel)
- Solicitação: "as contas são iguais, a diferença e que o aviso de AVISAR abre outra com o pulso de aviso e as de baixo e a contas a vencer próximas, unifica elas e botos de cancelar aviso e marcar como paga fiquem na mesma notificação"
- Cada conta aparece uma única vez no painel "Avisos de vencimento": uma conta avisada que também está vencida ou vence nos próximos 5 dias aparece só na seção "Contas avisadas", numa única linha com os dois botões — "Marcar paga" e "Cancelar aviso".
- Contas avisadas sem vencimento próximo continuam só com "Cancelar aviso"; contas vencidas/próximas sem aviso continuam só com "Marcar paga" na seção delas; seções vazias seguem escondidas. O selo do sino agora conta cada conta uma só vez (as 3 contas do exemplo mostram 3, não 6).

## Build 69 — 06/12/2026 — contas avisadas sem pulso na listagem — commit `bef48b16` (painel)
- Solicitação: "as contas avisadas ficam saltando com um pulso na listagem de baixo, não precisa, se elas já estão notificando ali em cima, então embaixo não precisa ficar saltando"
- As linhas das contas avisadas na listagem de baixo não pulsam mais: ficam só com o destaque vermelho estático (fundo, borda e brilho), continuando fáceis de identificar.
- O painel "Avisos de vencimento" de cima mantém o pulso normalmente, e o botão "Avisada", o selo "Avisada por…" e o comportamento de marcar/cancelar o aviso não mudaram.

## Build 68 — 06/12/2026 — assinatura "Feito por Bruno Lima" na tela de carregamento — commit `2996d0fa` (painel)
- Solicitação: "Na tela de carregamento, coloca assim também, é logo no final assim, bem não muito aparente, mas coloca lá que foi feito por Bruno Lima."
- Uma linha discreta "Feito por Bruno Lima" no final da tela de carregamento (fonte pequena, cor suave com 50% de opacidade), que aparece só enquanto o aplicativo mostra o carregamento — some quando aparece a tela de login, de erro ou de "Aguardando liberação", e não existe no painel principal.

## Build 67 — 06/12/2026 — sem o balão duplicado de vencimento — commit `c46428b9` (painel)
- Solicitação: "se aquela conta estiver próximo ao vencimento e eu ativar a opção de ativar ele cria um outro balão acima sendo que ele podia já pegar esse que tá aí embaixo pra avisar já na notificação que tá ali como vencimento próximo"
- O painel não dispara mais a notificação do sistema "Financeiro — avisos de vencimento" ao abrir nem ao liberar a permissão: o aviso de contas vencidas e próximas do vencimento agora é só o do próprio painel (sino com selo, painel "Avisos de vencimento" e linhas em vermelho).
- As notificações em tempo real de contas marcadas com "Avisar", o aviso "Notificações ativadas neste aparelho." e o item do menu "..." que some após a liberação continuam iguais.

## Build 66 — 06/12/2026 — opção de notificação no menu "..." e some quando liberada — commit `56d23c46` (painel)
- Solicitação: "Remove essa notificação daquele lugar e coloca lá no menu, das três bolinhas. E que quando liberado, ele some da da tela, tá? Que não tem precisão se eu já liberei ele ficar ali."
- O botão "Ativar notificações no aparelho" saiu do painel "Avisos de vencimento" (junto com o texto de dica) e virou um item do menu "...", com ícone de sino e o mesmo rótulo.
- O item só aparece enquanto as notificações ainda não foram liberadas: depois que a permissão é concedida, ele some do menu e não aparece em lugar nenhum; se a permissão estiver bloqueada nas configurações do navegador, o item também fica escondido.
- Tocar no item fecha o menu e pede a permissão como antes; o disparo das notificações de vencimento não mudou.

## Build 65 — 06/12/2026 — compartilhamento por pessoa e aba Compartilhadas só quando houver conta compartilhada — commit `34fa37f5` (painel)
- Solicitações: "A aba compartilhar do só será mostrado se alguma conta for marcada como compartilhada. E na opção de compartilhamento, eu vou poder selecionar as pessoas que verão essa conta."
- Agora cada conta guarda a lista de pessoas com quem é compartilhada (`compartilhadaCom`, com os uids), junto do `compartilhada` de sempre — os dois campos são escritos juntos em todos os caminhos (formulário, assistente de voz, importação de backup e fila offline).
- No formulário, no lugar do interruptor "Compartilhar com a outra pessoa", uma seção "Compartilhar com:" com uma caixa de seleção por pessoa do painel. A seção só aparece em conta própria; ao editar conta de outra pessoa, a lista original é preservada.
- A aba "Compartilhadas" só aparece quando existe alguma conta compartilhada visível para quem está logado; quando a última some, o painel volta sozinho para a aba Geral.
- Contas antigas compartilhadas sem lista continuam valendo como compartilhadas com todas as pessoas do painel, como era antes.
- Anne Oliveira e Poliane Souza são a mesma pessoa (Bruno, 2026-12-06): o e-mail antigo anneoliveirah90@gmail.com não é mais usado e fica fora do compartilhamento — só a Poliane aparece na lista. Conferido no banco: só a Poliane continua como membro, além do Bruno como dono.
- Regras publicadas no console em 06/12/2026 (versão nova no histórico): a lista passa a valer também nas regras — só quem está nela pode marcar a conta como paga, sinalizar aviso ou editar a conta; conta antiga sem lista continua valendo para todos os membros. (Quem vê cada conta na tela já é decidido pelo painel; a leitura geral da coleção continua liberada para dono e membros, como precisa ser para a sincronização em tempo real.)

## Build 64 — 06/12/2026 — revisão das regras do Firestore: leitura só para quem usa o painel, pedidos como mapa e validações — commit `ea44c19f` (painel)
- Solicitações: "revisa as regras do aplicativo de financeiro também" e "Sim, corrige tudo"
- A revisão encontrou 2 falhas graves, 5 importantes e 7 menores nas regras. Correções aplicadas:
  - Leitura restrita: só dono, membros aprovados e o usuário de automação leem contas, pagamentos, avisos e orçamentos — antes qualquer conta Google logada lia tudo, mesmo parada na tela "Aguardando liberação". A leitura de meta/acesso continua aberta para qualquer usuário Google, porque a tela de espera precisa dela para entrar sozinha quando o dono libera.
  - Pedidos de acesso migrados de lista para mapa por uid (no código do painel e nas regras): agora quem está aguardando só consegue mexer no próprio pedido — antes qualquer usuário Google podia reescrever a lista inteira de pedidos. A lista "Pedidos de acesso" e a tela de espera leem o mapa; a leitura continua aceitando a lista antiga. Hoje os pedidos estão vazios, então não houve dados para migrar.
  - Pagamentos: só quem pode mexer na conta (dono, conta compartilhada ou conta sem dono) pode marcar, desmarcar ou apagar o pagamento dela — antes qualquer membro podia alterar o pagamento da conta privada de outro.
  - Contas: só o dono da conta pode mudar o "compartilhada" dela — antes um membro podia descompartilhar a conta do outro pela API e ela sumia da aba Compartilhadas de todo mundo. Editar valor e dia de conta compartilhada continua permitido para os membros, como já era na tela.
  - Avisos: só quem pode mexer na conta pode sinalizar ou cancelar o aviso dela.
  - Contas novas passam por validação nas regras (nome, valor maior que zero, dia 1–31, tipo fixa/parcelada/unica, natureza despesa/receita) — antes a API aceitava valor negativo ou tipo inválido e bagunçava os totais. O caminho do cron de Pix mantém as checagens próprias e não passa por essa validação.
  - Criação do acesso passa a exigir membros como mapa e pedidos como mapa.
  - Coleção de orçamentos (recurso removido, vazia) sem regra — leitura e escrita negadas por padrão.
  - Tratamento legado de `convidados` removido do painel e das regras: membros só pelo mapa por uid. `convidados` estava vazio e todas as chaves de membros são uids, então ninguém perdeu acesso.
  - Re-login do dono com uid novo: as regras passam a permitir atualizar donoUid/donoNome para quem tem o e-mail do dono, em vez de negar em silêncio.
- Regras publicadas no console em 06/12/2026 (versão nova no histórico). O painel (commit `ea44c19f`) traz só as mudanças de código (pedidos como mapa e remoção de `convidados`); textos, cores e layout não mudaram.

## Build 63 — 05/12/2026 — destaque do "Falta pagar" acompanha só o conteúdo — commit `3b8298e3`
- Solicitação: "O destaque do fundo do valor Falta pagar ficou fora" (com foto do resumo)
- O fundo dourado do valor "Falta pagar" ocupava a coluna inteira e sobrava espaço vazio à direita do valor, encostando no "Vencidas". Agora o botão do resumo encolhe até o tamanho do conteúdo (justify-self: start, width: fit-content), então o destaque envolve só o rótulo e o valor, com o espaçamento normal ao redor. A mesma correção vale para o fundo de hover e de seleção de qualquer valor do resumo. Nada mais foi alterado.

## Build 62 — 05/12/2026 — linha da conta avisada no painel de avisos também pulsa em vermelho — commit `e75fc4ea`
- Solicitações: "A notificação da conta avisa não pulsa na tela" e "Ela fica ali parada sem o pulso" (com foto do painel "Avisos de vencimento")
- A linha da conta avisada no painel "Avisos de vencimento" (grupo "Contas avisadas") agora tem o mesmo foco vermelho pulsante da conta avisada na lista: fundo vermelho, borda vermelha, brilho e o pulso forte de 1,3s sempre ativo. O texto de vencimento e o botão "Cancelar aviso" da linha também ficaram vermelhos, combinando com o destaque. Vale nos temas claro e escuro; nada mais foi alterado.

## Build 61 — 05/12/2026 — pulso da conta avisada sempre ativo e mais forte — commit `56c6b020`
- Solicitação: "Falta o pulso"
- Causa: a animação do pulso só era aplicada quando o aparelho NÃO estava em modo de movimento reduzido — com essa configuração ligada, o pulso nunca aparecia. Corrigido: o pulso agora roda sempre, independente da configuração do aparelho (como os demais pulsos do painel), e ficou bem mais forte — a borda vermelha engrossa de 2px para 4px no pico, o brilho vermelho fica maior e mais intenso e um anel vermelho se expande ao redor da conta, num ciclo mais rápido (1,3s). Nada mais foi alterado.

## Build 60 — 05/12/2026 — conta avisada com foco vermelho pulsante — commit `4834db30`
- Solicitações: "Quando eu mandar um aviso que ele fique com foco no vermelho, pra se mais visto" e "Tipo ela fica com um pulso nela pra ele vista"
- Enquanto o aviso estiver ativo, a linha inteira da conta na lista ganha foco vermelho forte: fundo vermelho bem presente, borda vermelha e brilho/sombra vermelha que pulsa (o destaque "respira" para ser visto de longe; quem prefere menos movimento no aparelho não vê o pulso, só o vermelho fixo). O destaque fica por cima do tom leve de despesa ou receita, vale nos temas claro e escuro, e o botão "Avisada" e o selo "Avisada por…" também ficaram vermelhos em vez de verde. Quando o aviso é cancelado, a conta volta ao normal na hora. Nada mais mudou.

## Build 59 — 05/12/2026 — ênfase do formulário segue a natureza (despesa vermelho, receita verde) — commit `a16b6a27`
- Solicitação: "quando estiver adicionando e for despesa fiquei vermelho em ênfase ao invés do verde" (com foto do formulário de editar conta)
- No formulário de adicionar/editar conta, a ênfase agora acompanha a natureza escolhida: com "Despesa" selecionado, o botão Despesa, o tipo selecionado (Fixa, Parcelada ou Única) e o botão Salvar/Adicionar ficam vermelhos; com "Receita" selecionado, ficam verdes. A cor troca na hora ao alternar entre Despesa e Receita, nos dois temas. Nada mais mudou.

## Build 58 — 05/12/2026 — efeitos mais visíveis no tema escuro — commit `66c69c71`
- Solicitação: "No tema escuro quase não se vê os efeitos"
- No tema escuro, a grade de pontinhos do fundo passou de 7% para 17% de opacidade e com pontinhos um pouco maiores (1,35px), aparecendo de verdade sobre o preto; as contas a pagar ganharam um vermelho leve mais presente (#3d1712) e as receitas um verde leve mais presente (#11301d) na lista. O tema claro não foi tocado e nenhum comportamento mudou.

## Build 57 — 05/12/2026 — fundo de pontos estilo folha de edição, login mais bonito e carregamento moderno — commit `01cc089c` (junto com o 56)
- Solicitação: "Coloca estilo efeito de pontos no painel, pra ficar estilo folha de edição, e no login deixa ele mais bonito, e quando abrir a tela de carregamento tbm ser mais moderna"
- Fundo do painel agora em grade de pontinhos sutil (estilo folha de pontos), nos temas claro e escuro. Tela de login com os mesmos pontinhos, cartão com cantos mais redondos e faixa da cor do painel no topo. Tela de carregamento "Conectando" com spinner moderno em anel e reticências animadas. Nenhum funcionamento foi alterado.

## Build 56 — 05/12/2026 — menu não trava mais; contas vermelhas e receitas verdes (tons leves) — commit `01cc089c` (junto com o 57)
- Solicitações: "O menu lateral ficou sem poder mover até sair do app" e "Contas a pagar ter cor vermelha e as receitas verde" e "Leve cor"
- O menu do botão "..." ganhou um fundo que fecha o menu ao tocar fora dele, trava a rolagem da página enquanto está aberto e tem altura máxima com rolagem interna, para nenhum item ficar fora do alcance — não fica mais preso até sair do app. Na lista, as contas de despesa (a pagar) têm um tom leve e suave de vermelho e as receitas um tom leve e suave de verde, nos temas claro e escuro. O destaque de seleção continua vencendo o fundo colorido.

## Build 55 — 05/12/2026 — layout de desktop organizado: coluna única em largura total — commit `eff0a770`
- Solicitação: "No Pc ficou muito desorganizado, ajuste" (com foto da tela do PC)
- No PC o resumo mensal ficava espremido na coluna da esquerda e a metade direita da tela ficava vazia, porque a segunda coluna do layout só existia para os gráficos e o resumo do ano, que já tinham sido removidos. No desktop (a partir de 1024px) o painel agora usa uma coluna única em largura total: avisos no topo, resumo mensal e botões Nova receita / Nova conta ocupando toda a largura do conteúdo, sem coluna vazia. Os valores do resumo ganharam mais espaço entre si (espaço entre colunas 28px) e voltaram ao tamanho normal de fonte (19px). Nada mudou no celular, nas cores, nos textos ou no funcionamento dos filtros e botões.

## Build 54 — 05/12/2026 — painel zerado: zero contas e zero receitas — (sem commit no repo: exclusão feita direto no console)
- Solicitações: "Quando terminar, zere o aplicativo, zero contas, apagar, zero contas a receber. Deixe ele completamente limpo para que eu insira conforme precisar." e "Removi todas as contas. De todos os usuários. Independente se é local ou compartilhada." e "Independente se está pago e a pagar"
- O Bruno apagou as contas no painel, mas as exclusões ficaram presas na fila do aplicativo instalado e não chegaram ao banco (só a conta compartilhada da Polianne saiu de verdade). Conferido no banco: ainda havia 20 contas. O zeramento foi feito direto no console: coleções `contas` e `pagamentos` excluídas inteiras (0 documentos restantes, verificado). Acessos intactos (dono Bruno, membros Anne e Polianne) e `meta/painel` intacto. Backup pré-limpeza guardado em ~/workspace/goals/financeiro/hidden_files/backup-antes-da-limpeza-2026-12-05.json (21 contas e 52 pagamentos); os Pix importados não voltam sozinhos (só do backup, se o Bruno pedir). Atenção: se alguma conta reaparecer depois, é uma operação pendente antiga no celular de alguém sincronizando atrasada — basta apagar de novo.

## Build 53 — 05/12/2026 — removida a seção Resumo do ano — commit `6645c760`
- Solicitação: "a sessão de resumo de dois mil e vinte e seis. Resumo do ano, remove."
- Removida a seção "Resumo do ano" inteira do painel: o título, os valores de receitas, despesas e saldo do ano e o cartão do resumo anual não aparecem mais. Nenhuma outra seção ou comportamento foi alterado.

## Build 52 — 05/12/2026 — notificações presas no ponto de conexão — commit `796cdb59`
- Solicitações: "Ficou preso cinco notificações, ajuste." e "se não tiver nada pra enviar, você remove a notificação e só as novas que fica lá. Se não for enviadas."
- O ponto de conexão ficou mostrando 5 notificações presas. Regra aplicada: o selo só mostra o que ainda não foi enviado — se não há nada para enviar, ele some.
- Corrigido: quando uma operação da fila falha com um erro que nunca se resolve tentando de novo (permissão negada, dados inválidos e códigos equivalentes), ela é removida da fila, a pessoa recebe um aviso dizendo que aquela alteração não pôde ser enviada e foi descartada (com o nome da conta/receita quando houver), e a fila continua com a próxima operação — uma alteração impossível não trava mais as outras. Erros de rede e de tempo limite continuam como antes: a operação fica na fila e tenta de novo sozinha. Depois de qualquer mudança na fila (envio, descarte, erro ou tempo limite), o ponto de conexão e o contador são atualizados na hora, então o selo some assim que não houver mais nada pendente.

## Build 51 — 05/12/2026 — sincronização funciona no aplicativo instalado — commit `fb7138d4`
- Solicitação: "a sincronia não acontece quando o aplicativo é instalado no dispositivo, se ele ficar direto no navegador ele funciona normalmente, ajuste isso para que se estiver instalado ou não ele consiga fazer a sincronização"
- Causa encontrada: toda a sincronização dependia de navigator.onLine — no aplicativo instalado esse sinal pode dizer que está offline mesmo com internet — e aí nenhuma escrita era tentada e a fila pendente nunca esvaziava. A conta nova do Bruno, criada no aplicativo instalado e marcada como compartilhada, ficou presa na fila (ponto âmbar) e nunca chegou ao banco, enquanto a conta da Polianne, criada no navegador, chegou na hora.
- Corrigido: a fila pendente não depende mais de navigator.onLine — tenta enviar sempre que houver algo pendente (ao salvar, nas tentativas de 15 e 20 segundos e ao voltar para o painel), e é o resultado real da tentativa que decide se a operação sai da fila ou continua aguardando. Cada tentativa tem um tempo limite de 10 segundos, para a fila nunca travar esperando uma resposta que não vem. Tocar no ponto de conexão agora força uma sincronização imediata ("Sincronizar agora"). A versão do cache do service worker subiu de v4 para v5, para o aplicativo instalado passar a usar o código novo. O ponto continua verde/vermelho/âmbar com o contador.

## Build 50 — 05/12/2026 — lista de usuários permitidos — commit `821a2a9c` (junto com o Build 49)
- Solicitação: "Adiciona também a lista de usuários permitidos para que eu tenha acesso eu como principal."
- Nova seção "Usuários permitidos" no menu "...", visível só para o dono, logo abaixo de "Pedidos de acesso": mostra o dono (nome e e-mail) com o selo "Principal" e sem botão de remover, e cada membro liberado com nome, e-mail e botão "Remover". Remover um membro apaga a chave dele do mapa de membros em meta/acesso; se a pessoa entrar de novo, volta para a tela "Aguardando liberação" e gera um novo pedido de acesso. Sem membros, a lista mostra só o dono. A liberação de um pedido também atualiza a lista na hora.

## Build 49 — 05/12/2026 — membros guardados como mapa: conta compartilhada não chegava — commit `821a2a9c` (junto com o Build 50)
- Solicitação: "As contas compartilhadas não estão aparecendo no outro dispositivo, verifique."
- Causa encontrada: a Anne já estava aprovada como membro, mas os membros estavam guardados em meta/acesso como uma lista de mapas e a regra do banco só reconhece membro quando membros é um mapa (membros.get(uid) — uma lista de mapas nunca bate com o uid). Por isso tudo que ela tentava salvar era negado e ficava preso como pendente no celular dela; nenhuma conta dela tinha chegado ao banco (verificado: 21 contas, 0 compartilhadas, 0 com o uid dela).
- Corrigido o painel: membros agora é guardado e lido como mapa com a chave sendo o uid de cada membro; lerAcesso normaliza a forma antiga em lista para mapa, membrosDoPainel lê os valores do mapa sem duplicar, o botão Liberar grava a pessoa aprovada no mapa, e a criação inicial do documento de acesso e a atualização de membro em garantirAcesso também usam o mapa. A regra do banco não precisou mudar — ela já aceitava o formato de mapa. A migração do cadastro da Anne (de lista para mapa) foi feita direto no console.

## Build 48 — 05/12/2026 — removidos os gráficos e o orçamento por categoria — commit `65176acd`
- Solicitações: "hemovir o gráfico de evolução de saldo e despesa" e "Remova orçamento por categoria"
- Removida a seção "Gráficos" inteira: o gráfico de evolução do saldo e o gráfico de despesas por categoria saíram do painel, junto com o desenho em SVG. Removida também a seção "Orçamento por categoria" (tetos por categoria, botão "Definir teto" e o formulário de teto), com a escuta da coleção de orçamentos e a parte de orçamentos na fila offline e no backup JSON — exportar e importar backup continuam funcionando para contas e marcações. O resumo do ano foi mantido, assim como o resumo do mês com os filtros clicáveis, os avisos, as contas e as receitas; o layout de computador foi reajustado sem as duas seções.

## Build 47 — 05/12/2026 — correção da regra de dono: liberar acesso voltava erro (regras publicadas no console 17:47, sem commit no repo)
- Solicitação: "Quando tentei liberar deu isso" — o painel mostrava "Não foi possível salvar a decisão. Confira a conexão e tente de novo." ao tocar em Liberar num pedido de acesso.
- Causa encontrada: a função acessoExists() das regras usava acessoDoc().exists, que não existe na linguagem de regras — toda verificação de dono ou membro falhava e o banco negava a decisão. Na prática, desde o travamento das regras nenhum lançamento feito com login Google conseguia ser salvo (criar conta, marcar paga, Avisar, liberar acesso). Corrigida uma linha: acessoExists() passou a usar exists(/databases/$(database)/documents/meta/acesso). O resto das regras não mudou. Testado após a correção: simulação de Liberar pelo dono deu Allowed; leitura sem login e anônima seguem negadas (403), o usuário de automação continua lendo as contas (200) e sem acesso a meta/acesso (403). O pedido aguardando é de Anne Oliveira (anneoliveirah90@gmail.com).

## Build 46 — 05/12/2026 — resumos do topo viram filtros clicáveis — commit `b23016d5`
- Solicitação: "Faz assim, os resumos no topo serão filtros clicaveis, tipo a pagar ele mostra se clicar as a pagar, e a mesma coisa nos demais saldos exemplo pagas, recebidas, vencidas"
- Os resumos do topo agora filtram a lista ao tocar: "Receitas do mês" mostra só receitas, "Despesas do mês" só despesas, "Recebido" só as receitas recebidas, "Já pago" só as despesas pagas, "Falta pagar" só as contas a pagar. Novo resumo "Vencidas" com o total das contas atrasadas (em vermelho quando há alguma) mostra só as vencidas. O resumo ativo fica destacado, a página rola até a lista, tocar de novo no mesmo resumo desfaz o filtro, e o filtro combina com a busca e a categoria. Os botões Todas/Pagas/Pendentes ganharam "Vencidas" e o "Limpar filtros" limpa também o filtro do resumo.
- O "Saldo previsto" também virou botão: tocar nele limpa todos os filtros (busca, categoria, situação e resumos) e mostra o mês inteiro de novo; quando há filtro ativo, aparece um selo "Ver tudo" ao lado dele.

## Build 45 — 05/12/2026 — registro do dono criado e regra de criação simplificada (regras publicadas no console 16:46, sem commit no repo)
- Solicitação: continuação de "Autoriza meu email" — o painel ainda negava o acesso (permission-denied)
- Causa encontrada: a regra de criação do documento meta/acesso exigia uma verificação (acessoExists) que falhava — o simulador de regras e a criação pelo console confirmaram o erro. Criado o documento meta/acesso com Bruno como dono (donoUid da conta brunoplimapa@gmail.com) e simplificada a regra de criação (só exige login Google e donoUid igual ao usuário). Regras republicadas e retestadas: o automático continua lendo, anônimo e sem login continuam negados.

## Build 44 — 05/12/2026 — domínio autorizado no console (sem commit no repo)
- Solicitação: "Autoriza meu email brunoplimapa@gmail.com" (não consegui logar)
- O painel mostrava "Este endereço ainda não está autorizado para o login com Google no Firebase": o endereço brunolimaofc.github.io não estava na lista de domínios autorizados do Firebase Authentication. Adicionado o domínio à lista (agora: localhost, despesas-mensais-72c32.firebaseapp.com, despesas-mensais-72c32.web.app e brunolimaofc.github.io). Verificado também que o documento meta/acesso ainda não existe — ele é criado na primeira entrada, quando a primeira conta vira a dona do painel.

## Build 43 — 05/12/2026 — regras publicadas no console 16:19 (sem commit no repo)
- Solicitação: "Faça o que achar melhor" (travamento total do banco)
- Acesso anônimo removido por completo: sem login não se lê nada, e o token anônimo não cria mais nada. Criado um usuário só para os trabalhos automáticos (automacao-financeiro@despesas-mensais-72c32.firebaseapp.com), com acesso limitado a ler contas e pagamentos e criar contas Pix e seus pagamentos — e só ele. Os dois automáticos (importação do Pix 20h e aviso das 8h) passaram a entrar com esse usuário. Testado após a trava com 11 verificações: leitura sem login negada, leitura e criação anônimas negadas, leitura do acesso negada ao automático, leitura de contas, criação de Pix e pagamento funcionando só para o automático, e criação de conta não-Pix, alteração e exclusão negadas para ele.

## Build 42 — 05/12/2026 — regras publicadas no console 15:32 (sem commit no repo)
- Solicitação: "Sim, trava o banco agora"
- Regras do Firestore travadas (publicadas no console 05/12/2026 15:32): sem login, nada é lido nem escrito; com login, só dono e membros aprovados escrevem (contas próprias ou compartilhadas, sem trocar o dono); o token anônimo só lê e só cria contas Pix e seus pagamentos (para a importação automática continuar funcionando). Os dois trabalhos automáticos foram adaptados para entrar com token anônimo (importação do Pix 20h e aviso das 8h). Testado após a trava: leitura sem login negada, alteração e exclusão anônimas negadas, criação de conta Pix e pagamento pelo token anônimo funcionando.

## Build 41 — 05/12/2026 — commit `45b66f4b`
- Solicitação: "se alguém entrar, eu na minha conta libero acesso"
- Acesso por aprovação do dono: sem convite prévio e sem liberação automática. A primeira conta que entra vira a dona; qualquer outra conta cai na tela "Aguardando liberação" e o pedido (nome e e-mail) fica registrado. No menu "..." da conta do dono aparece "Pedidos de acesso", com Liberar e Negar; quem é liberado entra como membro e, se estiver esperando, a tela entra sozinha.

## Build 40 — 05/12/2026 — commit `e4910238`
- Solicitação: login com Google e compartilhamento de contas com outra pessoa
- Login passou a ser com a conta Google (Firebase Auth, provedores Google e Anônimo ativos no projeto); a senha antiga do painel saiu. A primeira conta que entra vira a dona do painel. Abas "Bruno" e "Poliane" viraram "Geral" (só as contas de quem está logado) e "Compartilhadas" (contas marcadas como compartilhadas, com selo do nome). Interruptor "Compartilhar com a outra pessoa" no formulário de conta própria; convite por e-mail no menu "..." (só o dono). Contas antigas mantidas: sem dono = do dono do painel; as da Poliane passam a ser dela quando ela entrar.

## Build 39 — 05/12/2026 — commit `6ff0e224`
- Solicitação: "Remove comparação entre meses"
- Comparação entre meses removida do painel; o Resumo do ano foi mantido como seção própria.

## Build 38 — 05/12/2026 — commit `5d7a099f`
- Solicitação: "Tira o histórico de versões do painel"
- Item "Histórico de versões" removido do menu "..." do painel; o registro de versões continua no CHANGELOG.md no GitHub.

## Build 37 — 05/12/2026 — commit `a8793d89`
- Solicitação: "Eu quero este ícone aqui" (carteira roxa com notas verdes)
- Ícone do painel trocado pelo ícone da vitrine: carteira roxa com notas verdes sobre fundo escuro, na tela de login e em todos os ícones de instalação do app. Publicado junto com os Builds 35 e 36.

## Build 36 — 05/12/2026 — commit `a8793d89`
- Solicitação: botões "Nova receita" e "Nova conta" sempre perto do saldo previsto + painel adaptado à tela do computador
- Botões movidos para logo abaixo do resumo mensal, no topo. No computador (a partir de 1024px), o painel alarga até 1200px e se organiza em duas colunas (resumo, botões e orçamento à esquerda; gráficos à direita). No celular continua em uma coluna só. Publicado junto com os Builds 35 e 37.

## Build 35 — 05/12/2026 — commit `a8793d89`
- Solicitação: renomear o repositório para "financeiro" e o nome do aplicativo também + ícone novo e personalizado
- Repositório renomeado para `Brunolimaofc/financeiro` e aplicativo renomeado para "Financeiro" em todo lugar (título, PWA, login, notificações, PDF). Novo ícone criado (carteira azul com moeda dourada) e aplicado na instalação e na tela de login. O link antigo do painel parou de funcionar — o novo é https://brunolimaofc.github.io/financeiro/. Publicado junto com os Builds 36 e 37.

## Build 34 — 05/12/2026 — commit `3c4d05f2`
- Solicitação: "Histórico de versões" no menu do painel
- Item "Histórico de versões" no menu "..." abrindo este CHANGELOG no GitHub. Publicado junto com os Builds 27 a 33.

## Build 33 — 05/12/2026 — commit `3c4d05f2`
- Solicitação: marcar várias contas como pagas de uma só vez
- Modo "Selecionar" na lista: escolhe várias contas/receitas, vê o total e confirma de uma vez. Funciona offline pela fila. Publicado junto com os Builds 27 a 32 e 34.

## Build 32 — 05/12/2026 — commit `3c4d05f2`
- Solicitação: backup dos dados
- "Exportar backup (JSON)" e "Importar backup" no menu "...": exporta todas as contas, receitas, pagamentos e orçamentos; a importação ignora o que já existe, sem duplicar. Publicado junto com os Builds 27 a 31, 33 e 34.

## Build 31 — 05/12/2026 — commit `3c4d05f2`
- Solicitação: comparação entre meses
- Comparação do mês visível com o anterior (receitas, despesas, saldo e quanto sobrou, com variação em R$ e %) e "Resumo do ano" com os totais de janeiro até o mês visível. Publicado junto com os Builds 27 a 30 e 32 a 34.

## Build 30 — 05/12/2026 — commit `3c4d05f2`
- Solicitação: tema automático
- Sem tema manual salvo, o painel segue o claro/escuro do aparelho e acompanha mudanças do sistema; a escolha manual no menu continua valendo. Publicado junto com os Builds 27 a 29 e 31 a 34.

## Build 29 — 05/12/2026 — commit `3c4d05f2`
- Solicitação: orçamento por categoria
- Seção "Orçamento por categoria": teto mensal por categoria, com gasto do mês, barra de progresso e selo "Acima do teto" quando passar. Tetos salvos no Firestore (coleção `orcamentos`) e valem em todos os aparelhos. Publicado junto com os Builds 27, 28 e 30 a 34.

## Build 28 — 05/12/2026 — commit `3c4d05f2`
- Solicitação: busca e filtro
- Barra de busca por nome da conta (ignora maiúsculas e acentos), filtro por categoria e por situação (todas, pagas, pendentes), com "Limpar filtros". Publicado junto com os Builds 27 e 29 a 34.

## Build 27 — 05/12/2026 — commit `3c4d05f2`
- Solicitação: gráficos
- Seção "Gráficos": evolução do saldo mês a mês (últimos 12 meses) e despesas por categoria no mês visível. Publicado junto com os Builds 28 a 34.

## Build 26 — 05/12/2026 — commit `9854e11a`
- Solicitação: "Em um celular o menu superior sumiu"
- Barra superior fixa no topo (não some ao rolar) e com respiro da área segura do aparelho, para não ficar escondida atrás do relógio e da ilha do celular.

## Build 25 — 05/12/2026 — commit `c5b38669`
- Solicitação: "Aquele símbolo vermelho perto do sino, coloca um pulso nele, fique verde se estiver conectado e vermelho se estiver sem internet, mas que funcione offline" + "E ao conectar ele envia o que foi feito"
- Indicador de conexão com pulso: verde com internet, vermelho sem, âmbar com pendências. Tudo feito offline fica guardado no aparelho e é enviado sozinho ao Firestore quando a internet volta.

## Build 24 — 05/12/2026 — commit `e3c9f996`
- Solicitação: "A cor de nova receita verde, e nova conta vermelha"
- Botão "Nova receita" verde e botão "Nova conta" vermelho, nos temas claro e escuro.

## Build 23 — 05/12/2026 — commit `cc648544`
- Solicitação: "Atualiza o leiame do git"
- README atualizado com abas de dono, botão Avisar, exportação em PDF, modo escuro AMOLED, "Lembrar login" e notificações do navegador.

## Build 22 — 05/12/2026 — commit `1a9c4cdf`
- Solicitação: "Lá no assistente deixa só o ícone, tira o nome Muse"
- Botão flutuante do assistente com só o ícone, sem o texto "Muse".

## Build 21 — 05/12/2026 — commit `9f3d8af7`
- Solicitação: "Ajusta modo escuro pra amoled"
- Modo escuro com preto verdadeiro (#000000) em fundo, cartões, botões e superfícies secundárias, com textos mais claros e cores vivas.

## Build 20 — 05/12/2026 — commit `adcc5e92`
- Solicitação: "tira essa mensagem aqui informa como configurar essa notificação dele"
- Cartão "Notificações do navegador" removido da tela; a inscrição do navegador continua funcionando.

## Build 19 — 05/12/2026 — commit `12cd040c`
- Solicitação: "Tira opção do cadastro no app do notfy, quero nativo nele já no navegador"
- ntfy removido por completo; inscrição de push do navegador via OneSignal (SDK + workers na raiz do site). O envio automático do "Avisar" pelo OneSignal não foi implementado — precisa de um servidor para guardar a chave.

## Build 18 — 05/12/2026 — commit `f3a4dbbe`
- Solicitação: "Consegue o push?"
- Push via ntfy adicionado ao botão "Avisar" (tópico `dmf-avisos-x8k2p9q7m4`), com cartão explicando a instalação do app ntfy.

## Build 17 — 05/12/2026 — commit `1c980fda`
- Solicitação: botão "Avisar" em cada conta
- Tocar em "Avisar" marca a conta no Firestore para todos que abrem o painel e notifica os aparelhos com o painel aberto em tempo real.

## Build 16 — 05/12/2026 — commit `36bf1890`
- Solicitação: "O geral vai ser todas"
- Aba "Contas gerais" passa a mostrar todas as contas (gerais + Bruno + Poliane), com o resumo total.

## Build 15 — 05/12/2026 — commit `4b952e54`
- Solicitação: abas de dono das contas
- Abas "Contas gerais", "Bruno" e "Poliane" acima da lista, com campo "Pertence a" no formulário e selo com o nome nas contas de cada um.

## Build 14 — 05/12/2026 — commit `6cc975bd`
- Solicitação: "Lembrar login"
- Caixa "Lembrar login" na tela de senha: abre direto na próxima visita naquele aparelho.

## Build 13 — 05/12/2026 — commit `9029e879`
- Solicitação: compartilhar o link do painel e tela de login mais bonita
- Ícone de compartilhar abaixo do "Entrar" (abre o compartilhamento do celular ou copia o link) e fundo da tela de login com contas flutuantes animadas.

## Build 12 — 05/12/2026 — commit `73772dd6`
- Solicitação: PDF do relatório "mais redondo, bonito e detalhado"
- Relatório PDF redesenhado: cabeçalho arredondado, cartões arredondados, barra de progresso grossa e tabela detalhada com categoria, parcela, observações e selos Pago/Pendente.

## Build 11 — 05/12/2026 — commit `fa6687a4`
- Solicitação: exportar relatório em PDF
- "Exportar relatório" no menu "..." baixa um PDF do mês visível (substituiu o CSV).

## Build 10 — 05/12/2026 — commit `d6eb69ce`
- Solicitação: exportar relatório
- Primeira versão da exportação do relatório do mês (CSV).

## Build 9 — 05/12/2026 — commit `cb8b352a`
- Solicitação: resumo mensal mais bonito
- Resumo com "Saldo previsto" em destaque, receitas e despesas lado a lado e barra de progresso mais grossa com o percentual pago.

## Build 8 — 05/12/2026 — commit `ab0e8102`
- Solicitação: botões "Nova receita" e "Nova conta" lado a lado
- Botões lado a lado e responsivos, com estilo refinado.

## Build 7 — 05/12/2026 — commit `71f4f300`
- Solicitação: descrição completa do projeto no repositório
- README completo: o que o painel faz, como funciona (GitHub Pages + Firestore) e para que serve.

## Build 6 — 05/12/2026 — commit `3665ec04`
- Solicitação: tirar a opção de configuração do Firebase da tela de login
- Nenhuma opção de configuração do Firebase no painel; a configuração fica só no código.

## Build 5 — 05/12/2026 — commit `beb483be`
- Solicitação: "os ícones superiores ficaram muito apertados" + opção de cor do painel
- Topo com só o ponto de conexão, o sino e o menu "..."; "Cor do painel" com 6 cores (azul, verde, roxo, vinho, laranja e grafite).

## Build 4 — 05/12/2026 — commit `56e73642`
- Solicitação: avisos de vencimento dentro do painel
- Sino com contador, painel "Avisos de vencimento" (vencidas e a vencer em 5 dias), selos por conta e botão de notificações no aparelho.

## Build 3 — 05/12/2026 — commit `19dcd244`
- Solicitação: assistente por voz no painel
- Bolha flutuante do assistente com comandos digitados ou falados (ex.: "Internet R$ 99,90 dia 20 fixa") e correção do PWA.

## Build 2 — 05/12/2026 — commit `0bbe70c5`
- Solicitação: tons verdes para azul escuro + tirar a configuração do login
- Painel em tons de azul escuro e tela de login só com senha e Entrar.

## Build 1 — 05/12/2026 — commit `21da24ec`
- Solicitação: painel de despesas mensais no Firebase com link público
- Primeira versão publicada: contas fixas, parceladas e únicas, receitas, resumo mensal, senha do painel e sincronização em tempo real pelo Firestore (projeto `despesas-mensais-72c32`), hospedado no GitHub Pages.

## Em andamento (próximos Builds)

- (nenhum — o push automático do "Avisar" via servidor gratuito na Netlify foi adiado pelo Bruno em 05/12/2026: "Deixa sem". O "Avisar" continua avisando só quem está com o painel aberto.)
