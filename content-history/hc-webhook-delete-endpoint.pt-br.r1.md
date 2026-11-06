---
{
  "articleId": "hc-webhook-delete-endpoint",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exclua um endpoint de webhook sem uso",
  "summary": "Exporte as evidências de entrega necessárias e exclua o endpoint de webhook escolhido. Entenda que o histórico e as tentativas pendentes são removidos permanentemente.",
  "category": "developers",
  "articleSlug": "webhook-delete-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/index.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/lib/webhooks/guard.ts e apps/api/src/lib/notifications/integrations.ts. O comportamento em produção de “Exclua um endpoint de webhook sem uso” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "excluir endpoint de webhook",
    "gerenciamento de endpoints de webhook",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "1e03ee7cbed1a2f8c4efa498a5174f6bd60a14e948a490f0c5e2b8a2c6a16bc5"
}
---
Excluir o endpoint de webhook remove o histórico de entregas e as tentativas pendentes, além de parar eventos novos. Exporte as evidências antes. O dosya não oferece restauração.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" alt="Quatro painéis: abrir o endpoint exato, exportar evidências de entrega necessárias, revisar o aviso irreversível Delete webhook e confirmar a remoção." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: abrir o endpoint exato, exportar evidências de entrega necessárias, revisar o aviso irreversível Delete webhook e confirmar a remoção. <a class="workflow-map-full" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Entre de forma interativa, escolha o espaço de trabalho e abra **Integrações → Webhooks**. Sua função precisa incluir `manage_settings`. Uma requisição de API que use uma chave com escopo exige **Acesso total**.
2. Confira a URL HTTPS completa, descrição, tipos de evento selecionados e estado **Ativo** ou **Desativado**. Não use a posição. A lista mostra os endpoints mais recentes primeiro.
3. Abra **Ver entregas** e registre IDs de evento, status de resposta, contagens de tentativas e evidências de falha exigidos pela auditoria. Excluir remove todas as linhas de entrega do endpoint.
4. Selecione **Excluir** no cartão do endpoint. Em **Excluir webhook**, confira a URL e leia `This can’t be undone and its delivery history will be lost.`
5. Escolha o botão destrutivo **Excluir**. A API exclui as linhas de entrega e o registro do endpoint juntos, impedindo a criação de eventos futuros e a seleção de novas tentativas. Não cancela uma tentativa que um worker já selecionou ou iniciou. O receptor ainda pode receber uma última requisição em andamento.
6. Confirme **Webhook excluído**, recarregue e gere um evento controlado de um tipo selecionado só se for seguro. Não deve surgir outra linha de entrega para o endpoint excluído. Considere a última requisição em andamento. A mesma URL do receptor ainda pode receber requisições de outro endpoint ativo que a use.

Excluir um endpoint sem uso pode liberar uma vaga nos limites: 16 endpoints por espaço de trabalho e três no total para um usuário do plano Free entre todos os espaços de trabalho. Outros administradores do espaço de trabalho recebem um aviso no app.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para excluir um endpoint de webhook sem uso: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para excluir um endpoint de webhook sem uso: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cartão do endpoint e seu histórico salvo de entregas somem. O dosya não cria novas linhas de entrega para ele nem seleciona novas tentativas. Uma tentativa já em andamento ainda pode chegar ao receptor uma vez.

A mensagem **Erro ao excluir.** indica que o endpoint pode ainda existir. Recarregue antes de tentar de novo para que uma resposta atrasada não leve à ação na linha errada.

**O controle não está disponível.** Confirme o espaço de trabalho selecionado e peça uma função com `manage_settings`. A função não precisa se chamar proprietário ou administrador. Uma função personalizada pode ter essa permissão.

## Guias relacionados

- [Crie um webhook](/developers/webhook-create)
- [Confira entregas](/developers/webhook-deliveries)
