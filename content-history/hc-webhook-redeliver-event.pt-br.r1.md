---
{
  "articleId": "hc-webhook-redeliver-event",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reenvie um evento de webhook que falhou",
  "summary": "Ponha na fila outra entrega de um evento de webhook salvo. Distinga o novo ID de entrega do ID do evento mantido e verifique o resultado no receptor.",
  "category": "developers",
  "articleSlug": "webhook-redeliver-event",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts e apps/api/src/lib/webhooks/retry.ts. O comportamento em produção de “Reenvie um evento de webhook que falhou” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "reenviar evento de webhook",
    "gerenciamento de endpoints de webhook",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "4928fb85a9322b276ba9f50063f1aae54a3022025aa1d1d060ba745c8d3d96f3"
}
---
O reenvio manual cria outro registro de tentativa para o evento salvo. Copia os dados exatos e o ID do evento, atribui outro ID de entrega e inicia um novo ciclo normal de tentativas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher uma entrega que falhou, agendar o reenvio, distinguir o ID do evento mantido do novo ID de entrega e verificar a nova linha." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher uma entrega que falhou, agendar o reenvio, distinguir o ID do evento mantido do novo ID de entrega e verificar a nova linha. <a class="workflow-map-full" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Corrija o receptor e confirme a idempotência por ID de evento antes de reenviar. Um reenvio manual pode repetir um efeito posterior se o receptor deduplicar só pelo ID de entrega.
2. Abra **Integrações → Webhooks**, escolha o endpoint e expanda **Ver entregas**. Identifique a linha **Erro** desejada por tipo de evento, data de criação, resposta ou erro e contagem de tentativas.
3. Confira se o evento já mudou o estado posterior, apesar da confirmação que falhou. Se sim, preserve esse estado e deixe o registro de idempotência absorver o reenvio.
4. Selecione **Reenviar** nessa linha. A interface oferece a ação em todos os estados, mas só reenvie uma linha **Sucesso** se uma segunda entrega deliberada for segura.
5. Trate **Reenvio na fila — Uma nova tentativa de entrega foi agendada.** como comprovante de agendamento. A rota cria uma entrega `whd_…` com zero tentativas e mantém o ID `evt_…` original e o corpo.
6. Atualize a página 1 de **Entregas recentes** e acompanhe a nova linha até mostrar **Sucesso** ou uma tentativa agendada. Correlacione o novo ID de entrega no receptor e confirme que o ID do evento não causou efeito duplicado.

Cada reenvio manual pode receber seis tentativas nos intervalos padrão. O dosya limita essa ação a 20 requisições por usuário em cinco minutos para impedir que o endpoint vire origem de uma enxurrada de requisições.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para reenviar um evento de webhook que falhou: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para reenviar um evento de webhook que falhou: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um novo registro de entrega leva o evento original ao receptor corrigido. O ID de entrega muda para rastreamento. O ID do evento fica estável para idempotência, e o resultado posterior existe uma única vez.

**Não foi possível reenviar** indica que não foi retornado um comprovante confiável do reenvio. Recarregue a lista antes de clicar de novo para que uma requisição atrasada não crie uma duplicata desnecessária na fila.

**A nova linha continua Pendente.** Leia **Próxima tentativa**. Após uma resposta fora de 2xx ou um tempo limite de dez segundos, a entrega segue os intervalos normais, sem sucesso imediato.

## Guias relacionados

- [Crie um webhook](/developers/webhook-create)
- [Confira entregas](/developers/webhook-deliveries)
