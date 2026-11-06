---
{
  "articleId": "hc-webhook-deduplicate-deliveries",
  "locale": "pt-br",
  "revision": 1,
  "title": "Aplique deduplicação às entregas de webhook",
  "summary": "Use o ID do evento do dosya como chave de idempotência transacional com segurança, para impedir que tentativas automáticas e reenvios manuais repitam efeitos posteriores.",
  "category": "developers",
  "articleSlug": "webhook-deduplicate-deliveries",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/emit.ts e apps/web/src/pages/integrations/webhooks.tsx. O comportamento em produção de “Aplique deduplicação às entregas de webhook” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "deduplicação de entregas de webhook",
    "confiabilidade do receptor de webhook",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "e07eb19ec2efe5a15b4d9219b916e9bce21bd3d9961b8c042ccda8b485a9d1fe"
}
---
Use o ID do evento para a idempotência de negócio. Tentativas automáticas reutilizam os dois IDs. Reenviar manualmente cria outro ID de entrega de propósito, mantendo o mesmo ID do evento e os dados exatos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" alt="Quatro painéis: ler IDs de evento e entrega, reservar o ID do evento em transação, ignorar evento repetido e rastrear cada tentativa de entrega à parte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: ler IDs de evento e entrega, reservar o ID do evento em transação, ignorar evento repetido e rastrear cada tentativa de entrega à parte. <a class="workflow-map-full" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Verifique `X-Dosya-Signature` sobre o corpo bruto. Leia `X-Dosya-Event-Id` e confirme que corresponde ao `id` do nível superior do corpo. Valor ausente ou divergente é entrada malformada.
2. Inicie uma transação no banco e insira o ID do evento numa tabela com restrição de unicidade. Guarde o tipo do evento, primeiro ID de entrega, horário de recebimento e estado de processamento, sem expor dados em registros comuns.
3. Se houver conflito ao inserir, responda 2xx após confirmar que o registro existente foi efetivado. Não reaplique a mudança posterior só porque `X-Dosya-Delivery-Id` difere.
4. Se a inserção funcionar, aplique a mudança e efetive o registro de idempotência na mesma transação ou fluxo de trabalho atômico. Isso fecha a janela de duplicação entre o efeito e seu marcador em caso de falha.
5. Guarde cada ID de entrega no registro de tentativas para diagnóstico. A tentativa automática mantém o ID original. **Reenviar** cria outro valor `whd_…`, mas copia o ID do evento `evt_…` original.
6. Force uma falha no receptor, permita outra tentativa e use **Reenviar** nessa linha. Comprove que todas as requisições são rastreáveis e a tabela de negócio muda exatamente uma vez para o ID compartilhado.

O dosya gera o ID uma vez por evento emitido. Um evento pode chegar a vários endpoints com esse tipo selecionado. Deduplicar pelo evento também protege um receptor cadastrado mais de uma vez sem querer.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para deduplicação de entregas de webhook: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para deduplicação de entregas de webhook: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O primeiro evento verificado efetiva um efeito posterior. Tentativas automáticas e reenvios manuais na fila recebem confirmação 2xx sem duplicar esse efeito. Os IDs de entrega continuam disponíveis para rastrear a operação.

**Ainda surgem duplicatas.** Confira se a reserva única do ID do evento e a alteração de negócio usam a mesma transação. Gravar “processado depois” à parte pode falhar após a alteração.

**Um reenvio manual foi ignorado sem você esperar.** Esse é o comportamento correto para um evento já concluído. Crie outro comando de negócio se a pessoa responsável realmente quiser um segundo efeito.

## Guias relacionados

- [Verifique assinaturas de webhook](/developers/webhook-signatures)
- [Confira entregas](/developers/webhook-deliveries)
