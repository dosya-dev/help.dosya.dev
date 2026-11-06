---
{
  "articleId": "hc-desktop-notifications-inbox",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revise notificações no computador",
  "summary": "Use o sino e a caixa de entrada completa no computador. Marque notificações como lidas ou dispense-as, carregue páginas antigas e entenda quais ações abrem destinos no app.",
  "category": "desktop",
  "articleSlug": "desktop-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/desktop/src/renderer/components/notifications/NotificationBell.tsx, apps/desktop/src/renderer/pages/NotificationsPage.tsx, apps/desktop/src/renderer/lib/notifications-api.ts e apps/api/src/pages/api/notifications/index.ts. O comportamento em produção não foi testado e nenhum estado de notificação foi alterado.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "caixa de entrada de notificações no computador",
    "navegação e notificações no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "9f0b8b29f5eebaa855167cbd0db742e65a7d62dc9fd4c2e55593d960e40b0547"
}
---
As notificações no computador pertencem à conta do dosya conectada. O sino na barra de título mostra uma prévia de dez itens. **Ver tudo** abre a caixa de entrada paginada com mensagens pessoais e comunicados mais antigos.

<figure class="help-screenshot"><a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho das notificações no computador com indicador de não lidas, prévia de dez itens no sino, link View all e ações da caixa completa." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use o sino para atividades recentes. Abra a caixa completa se o item for mais antigo que a prévia. <a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Entre na conta à qual a notificação deve pertencer. O acesso à caixa de entrada é da conta, sem limite por plano ou função no espaço de trabalho.
- Confirme que o app para computador está conectado. O resumo de não lidas se atualiza a cada 60 segundos. Abrir o sino busca uma nova prévia.
- Trate uma ação de notificação como ação real do produto. Leia o título, o corpo, o autor da ação, o tempo decorrido e o destino antes de escolher um rótulo de ação.

## Etapas

1. Selecione o sino **Notificações** na barra de título. O nome acessível inclui a quantidade exata de não lidas. O indicador visível mostra **99+** acima de 99.
2. Em **Notificações**, confira os dez itens mais recentes agrupados por dia. Um item não lido tem ponto e título em destaque. A linha abaixo pode mostrar o tempo relativo e o nome do autor da ação.
3. Clique numa linha para marcar como lida. Se o caminho web salvo tiver equivalente no app para computador, o dosya abre o destino. Senão, o item continua legível sem levar a uma rota quebrada.
4. Use **Marcar todas lidas** para limpar o estado não lido de todas as notificações pessoais e comunicados ativos da conta.
5. Selecione **Dispensar _title_** para ocultar um item. Ações fornecidas na notificação também podem dispensá-la ou abrir uma rota aceita no app para computador.
6. Escolha **Ver tudo** para a página completa **Notificações**. Ela solicita 30 itens por página e mostra **Mais antigas** enquanto houver um cursor de paginação. O servidor aceita no máximo 50 por requisição.
7. Escolha **Configurações** na prévia para abrir as configurações de perfil do app para computador e mudar as preferências de notificação.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do app para computador do dosya com o sino de notificações na barra de título específica da plataforma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O sino fica na barra de título e abre para o lado visível da janela em cada plataforma de computador. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Leitura, dispensa e navegação

Ler e dispensar atualizam o servidor e invalidam o resumo de não lidas. A caixa completa aplica a mudança na hora, antes da confirmação. Se a requisição falhar, desfaz o estado local antecipado e busca de novo a lista do servidor como referência.

Dispensar é diferente de ler. Um item lido fica no histórico. Um dispensado sai das consultas seguintes da caixa de entrada. O app não tem botão para desfazer a dispensa. Confira o título antes de selecionar o X.

Caminhos de notificações são criados como rotas web e mapeados para destinos conhecidos no app para computador. Ações de navegação sem suporte são ocultadas de propósito. Uma mensagem pode ser válida mesmo que o clique na linha não leve para fora da caixa de entrada.

## Solução de problemas

- **Carregando…** sem fim costuma indicar sessão expirada ou falha de rede. Reconecte, entre de novo se necessário e reabra o sino.
- **Você está em dia.** significa que a consulta atual não tem itens visíveis. Também pode aparecer após dispensar o último item.
- Se o indicador não atualizar após marcar como lida, espere a alteração ser aplicada e o resumo se atualizar ou feche e reabra o sino.
- Se **Mais antigas** falhar, mantenha a página atual e tente depois. Notificações carregadas são deduplicadas por ID. Tentar de novo não cria linhas duplicadas.
- Uma notificação de outra conta não aparece após trocar de conta. Volte à conta que a recebeu.

## Resultado esperado

O sino e a caixa completa só mostram notificações visíveis da conta autenticada. O estado de leitura persiste, dispensar remove o item das listas futuras, páginas antigas carregam em grupos cronológicos e só ações com destinos válidos no app para computador permitem navegar.

## Guias relacionados

- [Use a bandeja do sistema](/desktop/desktop-system-tray)
- [Verifique atualizações do app para computador](/desktop/desktop-check-updates)
