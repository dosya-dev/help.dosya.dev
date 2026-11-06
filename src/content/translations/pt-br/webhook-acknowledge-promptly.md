---
{
  "articleId": "hc-webhook-acknowledge-promptly",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confirme uma entrega de webhook rapidamente",
  "summary": "Verifique a assinatura do webhook do dosya sobre o corpo bruto, salve o evento de forma durável e responda 2xx antes do tempo limite de dez segundos.",
  "category": "developers",
  "articleSlug": "webhook-acknowledge-promptly",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/cron/src/index.ts, apps/help/src/content/articles/webhook-signature.md, apps/help/src/content/articles/webhook-create.md e apps/web/src/pages/integrations/webhooks.tsx. O comportamento em produção de “Confirme uma entrega de webhook rapidamente” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "confirmar webhook rapidamente",
    "confiabilidade do receptor de webhook",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "01184590b80c5b7b8174fa2243e09f34225ce42089dab600d3a5378beeff2d16"
}
---
O dosya considera toda resposta HTTP 2xx bem-sucedida. O receptor tem dez segundos para verificar e confirmar a requisição. Por isso, aceite o evento de forma durável na própria requisição e deixe as tarefas de negócio demoradas para depois.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" alt="Quatro painéis: conferir a janela de 300 segundos da data e hora e assinatura do corpo bruto, salvar trabalho de forma durável, responder 2xx em dez segundos e confirmar Success." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: conferir a janela de 300 segundos da data e hora e assinatura do corpo bruto, salvar trabalho de forma durável, responder 2xx em dez segundos e confirmar Success. <a class="workflow-map-full" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Leia os bytes intactos e o cabeçalho `X-Dosya-Signature` antes de interpretar JSON. Separe os valores `t=<unix-seconds>,v1=<hex>` e calcule HMAC-SHA256 sobre `${t}.${rawBody}` com o segredo de assinatura do endpoint.
2. Interprete `t` como inteiro seguro e recuse se estiver a mais de 300 segundos do relógio do receptor. Compare o hash calculado com `v1` em tempo constante. Assinatura antiga, malformada ou divergente não pode colocar os dados na fila.
3. Capture `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id` e `X-Dosya-Event-Type`. Efetive a gravação do evento bruto verificado e de seu registro de idempotência por ID em armazenamento durável.
4. Envie uma resposta 2xx vazia ou sem dados sensíveis assim que a transação for efetivada. Termine chamadas de API, tarefas de mídia, notificações e outros efeitos lentos num worker após confirmar.
5. Mantenha a requisição completa abaixo de dez segundos. Tempo limite excedido, erro de rede, 3xx que resta após um redirecionamento permitido ou qualquer status fora de 2xx é registrado como tentativa falha.
6. Em **Integrações → Webhooks**, abra **Ver entregas** e verifique **Sucesso**, status de resposta e uma tentativa. O dosya guarda até 500 caracteres da resposta. Nunca repita segredo nem dados privados no corpo da confirmação.

Após a primeira tentativa falhar, ela pode ser repetida em 30 segundos, depois em 2 minutos, 10 minutos, 1 hora e 6 horas. A rotina de repetição roda a cada dez minutos. A tentativa pode ocorrer depois do primeiro horário previsto.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para confirmar uma entrega de webhook rapidamente: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para confirmar uma entrega de webhook rapidamente: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma entrega válida é aceita uma vez de forma durável e recebe 2xx antes dos dez segundos. **Entregas recentes** mostra **Sucesso**. O processamento lento continua de forma independente, sem provocar repetições.

**Requisições válidas esgotam o tempo.** Deixe o trabalho para depois de efetivar a fila durável e confira tempos limite do proxy ou plataforma. Aumentar o trabalho no receptor não muda o limite de dez segundos do dosya.

**A assinatura difere.** Calcule o hash dos bytes exatos recebidos, com os espaços, não do JSON serializado de novo. Verifique com o segredo atual do endpoint.

## Guias relacionados

- [Verifique assinaturas de webhook](/developers/webhook-signatures)
- [Confira entregas](/developers/webhook-deliveries)
