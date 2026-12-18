---
{
  "articleId": "hc-block-people",
  "locale": "pt-br",
  "revision": 1,
  "title": "Bloqueie ou desbloqueie alguém",
  "summary": "Deixe de ver os comentários, os links compartilhados e os convites para espaços de trabalho de uma pessoa no dosya e desfaça isso depois em Pessoas bloqueadas.",
  "category": "account",
  "articleSlug": "block-people",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/api/migrations/0542_user_blocks.sql, apps/api/src/lib/blocks.ts, apps/api/src/pages/api/me/blocks.ts, apps/api/src/pages/api/me/blocks/[id].ts, apps/api/src/lib/notifications/notify-event.ts, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/shares/with-me.ts, apps/api/src/pages/api/comments/index.ts, apps/mobile/src/moderation/useBlockPerson.tsx, apps/mobile/app/{blocked-people,comments,notifications}.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/desktop/src/renderer/components/safety/BlockConfirmDialog.tsx, apps/desktop/src/renderer/components/settings/BlockedPeopleSection.tsx, apps/desktop/src/renderer/pages/{ProfilePage,SharedLinksPage,NotificationsPage}.tsx e os catálogos en.json do celular e do computador. O app web não tem a ação Bloquear nem a página Pessoas bloqueadas. Não testado em produção.",
  "related": [
    "hc-report-content",
    "hc-invite-team",
    "hc-notification-troubleshoot",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "bloquear alguém",
    "bloquear uma pessoa",
    "desbloquear",
    "pessoas bloqueadas",
    "bloquear remetente",
    "parar de receber convites",
    "ocultar comentários de alguém",
    "bloquear convite para espaço de trabalho"
  ],
  "sourceRevision": 1,
  "sourceHash": "6b5a3bddce45a52ee5a9c8a9b5a381ab249d4da97f93eeed20d973fba5c2dc92"
}
---
Bloquear impede que uma pessoa chegue até você no dosya. Você deixa de ver os comentários dela, os links que ela compartilha com você e os convites dela para espaços de trabalho, e não recebe notificações nem e-mails causados pelo que ela faz. Ela não é avisada. Você pode bloquear e desbloquear no app dosya para celular e no app para computador.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/block-people-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/block-people-help-workflow-2026-12-18.webp" alt="Quatro painéis: a opção Bloquear num comentário, a janela Tem certeza?, a lista Pessoas bloqueadas e o botão Desbloquear." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O bloqueio vale num só sentido e é silencioso. A lista Pessoas bloqueadas é onde você o desfaz. <a class="workflow-map-full" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Onde encontrar Bloquear

- **Num comentário:** no app para celular, toque em **Mais ações** ao lado do comentário de outra pessoa e escolha **Bloquear** seguido do nome dela. No app para computador, use o ícone de bloqueio ao lado do comentário, no painel de detalhes do arquivo.
- **Num link compartilhado:** escolha **Bloquear remetente** no menu do link em **Compartilhado** (celular) ou use o ícone na aba **Comigo** da página **Compartilhado** (computador).
- **Num convite para espaço de trabalho:** selecione **Bloquear esta pessoa** no convite, nas suas notificações.

## O que o bloqueio muda

- Os comentários dela somem das conversas dos arquivos para você, junto com as respostas abaixo deles.
- Os links que ela compartilhou com você saem da sua lista de itens compartilhados com você.
- Os convites dela para espaços de trabalho deixam de chegar até você. Para ela, o convite continua aparecendo como enviado.
- Notificações e e-mails disparados pelas ações dela, como envios ou compartilhamentos, não são enviados a você.

O bloqueio não remove ninguém de um espaço de trabalho do qual vocês dois participam, e os arquivos dela continuam visíveis em Arquivos. Para que ela seja removida, peça ao proprietário ou a um administrador do espaço de trabalho. Para apontar algo nocivo, [denuncie](/account/report-content) também.

## Etapas

1. Abra o comentário, o link compartilhado ou o convite da pessoa que você quer bloquear.
2. Escolha **Bloquear** seguido do nome dela, **Bloquear remetente** ou **Bloquear esta pessoa**.
3. Leia a janela **Tem certeza?**, que explica que você não verá os comentários, compartilhamentos nem convites dessa pessoa, e selecione **Bloquear**.
4. Para desfazer no celular, abra **Configurações** e selecione **Pessoas bloqueadas** em **Preferências**. No app para computador, selecione seu nome na parte de baixo da barra lateral e abra a aba **Pessoas bloqueadas**.
5. Selecione **Desbloquear** ao lado da pessoa e confirme com **Desbloquear** na janela.
6. Confira se a mensagem **Desbloqueado** aparece e se a pessoa saiu da lista.

## Resultado esperado

Depois de um bloqueio, o app mostra **Bloqueado**, e os comentários ou links da pessoa saem da tela em que você estava. Depois de um desbloqueio, os comentários, compartilhamentos e convites dela voltam a aparecer. Quando ninguém está bloqueado, a lista mostra **Ninguém bloqueado** no celular ou **Você não bloqueou ninguém.** no app para computador.

## Guias relacionados

- [Denuncie um arquivo, comentário ou link compartilhado](/account/report-content)
- [Convidar pessoas para um espaço de trabalho](/workspaces/invite-team)
- [Abra a conversa de comentários de um arquivo](/files/comments-open-file-thread)
