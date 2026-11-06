---
{
  "articleId": "hc-webhook-retry-idempotency",
  "locale": "pt-br",
  "revision": 1,
  "title": "Repita entregas de webhook com segurança",
  "summary": "Crie idempotência transacional por ID de evento para as seis tentativas do dosya. Requisições repetidas devem mudar o estado posterior uma única vez com segurança.",
  "category": "developers",
  "articleSlug": "webhook-retry-idempotency",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts e apps/api/src/lib/webhooks/health.ts. O comportamento em produção de “Repita entregas de webhook com segurança” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "idempotência ao repetir webhook",
    "operações de desenvolvimento",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "3858bd66015c64ab553cf58ef56cde34bd9bd2e41c841e013b099279e8a3e588"
}
---
Repetir faz parte da entrega normal. O receptor precisa processar um evento mais de uma vez com segurança. O identificador estável de negócio do dosya é o ID do evento. O ID de entrega identifica um registro de tentativa e pode mudar num reenvio manual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" alt="Quatro painéis: reservar ID do evento em transação, aplicar um efeito posterior, confirmar após efetivar e suportar as seis tentativas do dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: reservar ID do evento em transação, aplicar um efeito posterior, confirmar após efetivar e suportar as seis tentativas do dosya. <a class="workflow-map-full" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Verifique `X-Dosya-Signature` com o corpo bruto e exija correspondência entre `X-Dosya-Event-Id` e `id` do corpo antes de entrar na transação de negócio.
2. Insira o ID do evento numa tabela de idempotência com unicidade, na mesma transação que aplica a alteração posterior. Guarde status de processamento e referência segura ao resultado para poder recuperá-lo.
3. No conflito de chave única, leia o resultado efetivado e responda 2xx sem repetir a alteração. Não use só `X-Dosya-Delivery-Id` como chave, pois **Reenviar** atribui outro ID de entrega.
4. Efetive o trabalho durável antes de confirmar. Uma falha do receptor antes disso permite repetição segura. Efetivar o efeito e o marcador separadamente abre uma janela para duplicar o estado na próxima tentativa.
5. Teste uma vez o caminho de falha. O dosya envia a tentativa inicial. Se a falha continuar, agenda mais cinco após 30 segundos, 2 minutos, 10 minutos, 1 hora e 6 horas. A rotina pode rodar depois de cada horário previsto.
6. Permita que a tentativa seja bem-sucedida e confira **Ver entregas**. Confirme um resultado de negócio, um ID de evento compartilhado, a contagem de tentativas e **Sucesso** sem próxima tentativa.

Qualquer 2xx encerra as tentativas. Resposta fora de 2xx, erro de rede, redirecionamento recusado ou tempo limite de dez segundos incrementa as falhas consecutivas do endpoint. Após 15 tentativas falhas assim, ele é desativado automaticamente.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para repetir entregas de webhook com segurança: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para repetir entregas de webhook com segurança: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Requisições repetidas para o mesmo evento criam o único resultado posterior pretendido ou retornam o já efetivado. As tentativas continuam visíveis, sem virar novas ações de negócio.

**O efeito ocorreu duas vezes.** Coloque a reserva de idempotência e a alteração na mesma operação atômica. Corrija duplicatas existentes antes de reenviar o evento.

**Um evento com falha persistente é repetido sem parar.** Isole os dados verificados em armazenamento durável e escolha uma política explícita de confirmação. Retornar falha consome as seis tentativas e contribui para desativar o endpoint.

## Guias relacionados

- [Início rápido da API REST](/developers/rest-api-quickstart)
- [Confira entregas de webhook](/developers/webhook-deliveries)
