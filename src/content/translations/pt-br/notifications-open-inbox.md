---
{
  "articleId": "hc-notifications-open-inbox",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra a caixa de notificações do dosya",
  "summary": "Use o sino e a caixa completa, entenda os estados de leitura e a caixa vazia e evite dispensar atividades da conta de que ainda precisa, pois elas desaparecem da caixa.",
  "category": "account",
  "articleSlug": "notifications-open-inbox",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado e validado em 2026-10-14 com apps/web/src/components/notifications/notification-bell.tsx, apps/web/src/components/notifications/notification-card.tsx, apps/web/src/stores/notifications.ts, apps/web/src/pages/notifications.tsx e apps/api/src/lib/notifications/query.ts. A inspeção foi só de leitura e não abriu, leu nem dispensou nada em uma caixa de notificações em produção.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "abrir caixa de notificações",
    "caixa de entrada de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "be9cab11ecae0c927f61f951e2d68b6fe9c445d91470a5bedf2c34e53db4cdb4"
}
---
O painel do sino mostra atividades recentes da conta. **Ver tudo** abre a caixa completa com paginação. Ambos reúnem atividades elegíveis de toda a conta conectada, sem filtrar pelo espaço de trabalho selecionado.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp" alt="Caminho do sino de notificações ao painel recente e à caixa completa, com as mais recentes primeiro." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comece pelo sino para ver atividades recentes. Use See all para acessar o histórico da conta com paginação. <a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que o sino mostra

O botão tem o rótulo **Notificações**. O indicador mostra o total de não lidas, limitado a **99+** na tela. Abrir o painel carrega entradas recentes agrupadas em **Hoje** e **Mais cedo**, conforme a virada do dia no horário local do dispositivo.

O painel tem **Marcar todas lidas**, **Ver tudo** e **Configurações**. **Marcar todas lidas** zera o indicador local imediatamente e registra todas as notificações atuais da conta como lidas, inclusive páginas antigas ainda não carregadas na tela. Não há controle para marcá-las como não lidas de novo. **Configurações** abre `/profile/notifications`.

Selecionar um cartão com destino marca o item como lido e abre o caminho salvo. O botão **Dispensar** do cartão, ou uma ação de dispensa nele, remove a entrada da caixa sem opção de desfazer. Confira título, texto, autor da ação e destino antes de dispensar atividades importantes de segurança, cobrança ou compartilhamento.

## Passos

1. Confirme a conta no menu da foto de perfil e selecione o sino com o rótulo acessível **Notificações**.
2. Aguarde enquanto o painel mostra **Carregando…**. Se nenhuma entrada for elegível, aparece **Você está em dia.**
3. Confira os pontos que indicam notificações não lidas, os tempos relativos como **Agora mesmo**, **5m**, **2h** ou **3d** e o agrupamento por dia.
4. Escolha **Ver tudo** para abrir `/notifications`.
5. Aguarde a página mais recente carregar. Se a página completa estiver vazia, aparece **Ainda não há nada aqui.**
6. Selecione uma notificação só quando quiser seguir seu destino e marcá-la como lida.
7. Use **Carregar mais** abaixo de uma página com entradas se houver outras mais antigas elegíveis.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil da conta como referência para conferir se a caixa pertence ao usuário desejado do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A caixa pertence ao usuário. Se estiver vazia sem motivo aparente, a conta errada pode estar ativa. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Se faltarem atividades

Confira **Perfil → Notificações** e ative **No app**. A consulta oculta registros dispensados, entradas pessoais vencidas e avisos gerais silenciados nas preferências do grupo. Uma falha passageira no resumo ou na lista mantém o estado anterior do cliente. Restabeleça a conexão e reabra o sino antes de mudar as configurações.

Só abrir uma das caixas não marca todas as entradas como lidas. Apenas seguir o destino de um cartão, usar **Marcar todas lidas** ou executar uma ação explícita muda o estado.

## Resultado esperado

O sino mostra a contagem atual de não lidas e atividades recentes elegíveis. **Ver tudo** abre o histórico da conta, do mais recente ao mais antigo, com rótulos de dia e paginação. O estado de leitura ou dispensa só muda quando você usa o controle correspondente.

## Guias relacionados

- [Carregue notificações antigas do dosya](/account/notifications-load-older)
- [Escolha quais grupos de eventos enviam notificações](/account/notifications-event-groups)
- [Resolva problemas com notificações](/troubleshooting/notifications)
