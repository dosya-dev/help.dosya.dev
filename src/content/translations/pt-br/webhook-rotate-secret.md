---
{
  "articleId": "hc-webhook-rotate-secret",
  "locale": "pt-br",
  "revision": 1,
  "title": "Renove um segredo de assinatura de webhook",
  "summary": "Renove o segredo de assinatura do webhook, copie logo o substituto exibido uma vez, atualize o receptor e verifique as novas assinaturas após o segredo anterior deixar de funcionar.",
  "category": "developers",
  "articleSlug": "webhook-rotate-secret",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/api/src/lib/webhooks/deliver.ts e apps/api/src/pages/api/internal/webhooks/retry.ts. O comportamento em produção de “Renove um segredo de assinatura de webhook” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "renovar segredo de webhook",
    "gerenciamento de endpoints de webhook",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "557f905a376f769b4e9775c78fbc4dfdfaf0742d410f59556ceb4ddd97fec6bf"
}
---
Renovar o segredo de webhook é uma troca imediata. O dosya não mantém segredos antigo e novo em paralelo. O segredo anterior deixa de funcionar assim que **Renovar segredo** termina com sucesso. O substituto aparece uma vez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" alt="Quatro painéis: ler o aviso de troca imediata, renovar e copiar o substituto exibido uma vez, implantar o novo segredo e verificar um teste assinado com ele." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: ler o aviso de troca imediata, renovar e copiar o substituto exibido uma vez, implantar o novo segredo e verificar um teste assinado com ele. <a class="workflow-map-full" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Prepare o acesso ao armazenamento de segredos do receptor e à implantação antes de mudar o dosya. Pause outras mudanças no receptor e escolha um horário de pouco tráfego. Não é possível saber o substituto antes.
2. Abra **Integrações → Webhooks**, confira a URL do endpoint e selecione **Renovar segredo**. Confirme que sua função no espaço de trabalho tem `manage_settings`. Uma credencial de API precisa de **Acesso total**.
3. Em **Renovar segredo de assinatura**, leia `The old secret stops working immediately - update your receiver before rolling.` Escolha **Renovar segredo** só se puder fazer a troca agora.
4. Em **Segredo de assinatura**, copie o novo valor `whsec_…` e guarde-o com segurança. O dosya informa `Store it securely - you won't see it again.` e não oferece recuperação após fechar.
5. Atualize e implante o receptor. Remova o valor antigo da configuração. Tentativas pendentes leem o segredo atual do endpoint na próxima tentativa. Também chegam assinadas com o substituto.
6. Escolha **Enviar evento de teste**, abra **Ver entregas** e exija **Sucesso** e assinatura nova válida no receptor. Investigue requisições que chegaram durante a breve troca antes de retomar operações normais.

Renovar o segredo permite dez requisições por usuário por hora. O registro de auditoria e a notificação da integração identificam endpoint e autor da ação, sem guardar nenhum dos segredos.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para renovar um segredo de assinatura de webhook: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para renovar um segredo de assinatura de webhook: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O receptor aceita entregas assinadas com o substituto exibido uma vez e recusa o segredo antigo. Novos testes e tentativas posteriores usam o segredo atual, sem presumir um período de dois segredos que o serviço não oferece.

**Não foi possível renovar o segredo** indica que não foi retornado substituto confirmado. Mantenha a configuração atual do receptor, recarregue o endpoint e tente de novo só após conferir o limite de requisições.

**A caixa de diálogo fechou antes de copiar.** Não é possível recuperar o valor. Renove de novo, copie o segredo emitido e atualize logo o receptor. O segredo intermediário já está obsoleto.

## Guias relacionados

- [Crie um webhook](/developers/webhook-create)
- [Confira entregas](/developers/webhook-deliveries)
