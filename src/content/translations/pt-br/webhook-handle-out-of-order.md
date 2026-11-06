---
{
  "articleId": "hc-webhook-handle-out-of-order",
  "locale": "pt-br",
  "revision": 1,
  "title": "Trate eventos de webhook recebidos fora de ordem",
  "summary": "Use campos de ocorrência do evento e números de versão do arquivo para recusar tarefas antigas de webhook. Sem campo de ordenação, confira o estado atual para reconciliar.",
  "category": "developers",
  "articleSlug": "webhook-handle-out-of-order",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/files/[id]/index.ts e apps/api/src/pages/api/share/[token].ts. O comportamento em produção de “Trate eventos de webhook recebidos fora de ordem” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "tratar webhook fora de ordem",
    "confiabilidade do receptor de webhook",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "93399af806d441a81603b03a57e2f9c0ff58f63f6fdf4d15c7539ee16f64effa"
}
---
A ordem de chegada do webhook não garante a ordem do estado. Intervalos de repetição e reenvios manuais podem trazer dados antigos após um evento novo. A criação da linha de entrega registra a tentativa, não a mudança de negócio original.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" alt="Quatro painéis: comparar dados de ocorrência do evento, recusar versão antiga do arquivo, reconciliar exclusão sem versão e efetivar o estado aceito mais recente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: comparar dados de ocorrência do evento, recusar versão antiga do arquivo, reconciliar exclusão sem versão e efetivar o estado aceito mais recente. <a class="workflow-map-full" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Verifique a assinatura, deduplique pelo `id` do evento no nível superior e interprete `type`, `created`, `workspace_id` e `data`. IDs de eventos são opacos. Não os ordene.
2. Guarde `created` do nível superior como horário da ocorrência em segundos Unix, não como sequência de ordem total. Eventos diferentes podem ter o mesmo segundo. Reenviar mantém os dados antigos, mas cria outra linha de entrega.
3. Para `file.uploaded`, use `data.file_id` como chave de estado e compare o valor inteiro de `data.version`. Aplique uma versão maior, trate o mesmo ID de evento como duplicata e ignore uma versão menor que chegue após uma mais nova.
4. Para `share.accessed`, use `data.accessed_at` como ocorrência do acesso e guarde todo ID distinto. Duas visualizações do mesmo link são eventos separados, mesmo com horários próximos.
5. Para `file.deleted`, os dados atuais trazem `file_id`, `name` e `permanent`, sem versão do recurso. Reconcilie o estado atual do dosya com uma leitura independente e autorizada da API antes de disparar uma exclusão posterior irreversível.
6. Teste atrasando um evento de envio antigo, processando primeiro uma versão maior do arquivo e liberando depois a requisição antiga. Confirme que a versão salva não regride e ambas as tentativas recebem confirmações deliberadas.

O remetente não oferece contrato de ordenação entre eventos nem entre endpoints. Mantenha, para cada recurso, um estado que só avance se houver um campo confiável. Sem ele, reconcilie com o estado atual.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para tratar eventos de webhook fora de ordem: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para tratar eventos de webhook fora de ordem: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O receptor converge para a versão mais recente conhecida do arquivo, guarda acessos distintos a compartilhamentos e não deduz ordem de exclusão por IDs aleatórios nem horários de entrega. Tentativas atrasadas não fazem o estado posterior regredir.

**Dois eventos têm o mesmo `created`.** Use o campo do recurso ou reconcilie o estado atual. A marca de data e hora do envelope tem precisão de um segundo.

**Não é possível reconciliar uma exclusão.** Isole o evento para revisão de uma pessoa responsável e responda conforme a política de repetição do receptor. Não adivinhe uma transição irreversível.

## Guias relacionados

- [Verifique assinaturas de webhook](/developers/webhook-signatures)
- [Confira entregas](/developers/webhook-deliveries)
