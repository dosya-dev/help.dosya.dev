---
{
  "articleId": "hc-webhook-reenable-endpoint",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reative um webhook após falhas repetidas",
  "summary": "Corrija e teste o receptor de webhook desativado automaticamente antes de reativar. Depois, reenvie só os eventos que falharam e de que o sistema posterior ainda precisa.",
  "category": "developers",
  "articleSlug": "webhook-reenable-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/webhooks/[id]/test.ts e apps/web/src/pages/integrations/webhooks.tsx. O comportamento em produção de “Reative um webhook após falhas repetidas” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "reativar endpoint de webhook",
    "gerenciamento de endpoints de webhook",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c11bccfb1a0fa506879587a4c04f329b4c7d84c6844d366e145ad267337c621"
}
---
O dosya desativa o webhook após 15 tentativas de entrega consecutivas que falham. Verifique o receptor primeiro. A rota de teste pode chamar o endpoint desativado sem retomar o tráfego normal de eventos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" alt="Quatro painéis: corrigir o receptor desativado automaticamente, testar ainda desativado, confirmar Success e escolher Re-enable para eventos futuros." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: corrigir o receptor desativado automaticamente, testar ainda desativado, confirmar Success e escolher Re-enable para eventos futuros. <a class="workflow-map-full" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Integrações → Webhooks** no espaço de trabalho afetado. Localize o cartão **Desativado** com **Desativado automaticamente após falhas repetidas**. Anote a contagem de falhas e a hora de desativação informadas.
2. Corrija DNS, TLS, roteamento, verificação de assinatura, fila durável e resposta. A URL deve continuar pública e usar HTTPS, e o receptor deve responder 2xx em até dez segundos.
3. Selecione **Enviar evento de teste** com o endpoint ainda desativado. O dosya cria uma amostra assinada de `file.uploaded` e informa **Evento de teste enviado — Confira o resultado no registro de entregas abaixo.**
4. Abra **Ver entregas** e espere a nova linha mostrar **Sucesso**. O aviso só comprova a criação da entrega. **Pendente**, **Erro**, `Error` ou resposta fora de 2xx indica que o receptor não está pronto.
5. Selecione **Reativar**. O servidor ativa o endpoint, zera `consecutive_failures`, remove `disabled_at` e informa **Webhook reativado**.
6. Gere um evento controlado de um tipo selecionado e verifique outro **Sucesso**. Analise linhas **Erro** antigas à parte. Ativar não as recupera nem as reenvia.

O limite de falhas conta tentativas de todo o endpoint. As falhas de vários eventos podem somar 15 antes que um deles esgote suas seis tentativas. Um teste bem-sucedido encerra o incidente de falha ativo, mas não ativa sozinho o endpoint desativado.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para reativar um webhook após falhas repetidas: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para reativar um webhook após falhas repetidas: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O receptor comprova uma requisição assinada bem-sucedida antes da retomada do tráfego. O endpoint volta a **Ativo** sem estado de falha. Só eventos históricos explicitamente reenviados são executados de novo.

**Não foi possível reativar** mantém o endpoint desativado. Recarregue o cartão, confirme que a função ainda tem `manage_settings` e tente de novo sem enviar testes repetidamente.

**O endpoint é desativado de novo.** Confira o status de resposta ou erro de transporte mais recente. Pare de reativar até corrigir a causa da falha no receptor.

## Guias relacionados

- [Crie um webhook](/developers/webhook-create)
- [Confira entregas](/developers/webhook-deliveries)
