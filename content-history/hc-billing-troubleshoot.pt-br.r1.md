---
{
  "articleId": "hc-billing-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver uma falha no pagamento ou uma cobrança inesperada",
  "summary": "Confira a assinatura, o registro de armazenamento, a próxima fatura e o estado do pagamento antes de tentar a compra de novo ou relatar uma cobrança inesperada em canal privado.",
  "category": "troubleshooting",
  "articleSlug": "billing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com base em apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts, apps/api/src/pages/api/billing/checkout.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/receipt.ts, apps/api/src/lib/billing/cart.ts e apps/api/src/lib/billing/sync-items.ts. O comportamento em produção de “Resolva uma falha no pagamento ou uma cobrança inesperada” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade",
    "hc-contact-support"
  ],
  "keywords": [
    "falha no pagamento",
    "fatura inesperada",
    "erro de cobrança",
    "cobrança duplicada",
    "finalização da compra pendente",
    "problema na assinatura",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "f030d88340ee3545b152277156cdbcf2fb81550d6e73537cc6eada13c5ceb1dc"
}
---
A página Cobrança separa o estado da assinatura, capacidade de armazenamento, próxima fatura e faturas concluídas. Confira esses registros antes de tentar finalizar a compra de novo ou relatar uma cobrança.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-workflow-map-2026-10-14.webp" alt="Quatro painéis: registrar o carregamento de Billing, conferir Storage ledger, comparar Next invoice com Invoices e pedir ajuda com referências seguras." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Identifique a capacidade ou fatura afetada nos registros de Cobrança antes de atualizar o pagamento ou procurar o suporte privado. <a class="workflow-map-full" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Cobrança**. Se aparecer **Não foi possível carregar as informações de cobrança.**, recarregue uma vez e anote o horário. Não conclua que a assinatura sumiu.
2. Confira **Assinatura**, status, período, data de cancelamento e **Limite total**. **Acima do limite** significa que os envios estão pausados em todos os espaços de trabalho, não que arquivos foram excluídos.
3. Confira as linhas de **Registro de armazenamento**: plano base, adicionais da assinatura ou armazenamento personalizado, pacotes ativos de licenças externas e **Bônus por indicação**. Uma linha pode levar alguns segundos para refletir a mudança.
4. Compare **Próxima fatura** com **Faturas**. O histórico tem até 12 faturas que não sejam rascunhos nem estejam anuladas. A falta de dados da próxima fatura, sozinha, não prova que não há cobrança.
5. Se o cartão precisa de atenção, selecione **Gerenciar forma de pagamento** e aguarde **Abrindo…**. Uma assinatura em atraso deve ser regularizada por lá. Uma nova finalização da compra é recusada para evitar uma segunda tentativa de assinatura.
6. Se os registros ainda divergirem, procure o suporte privado com o ID da fatura, valor, data, status exibido, mudança esperada e apenas a bandeira e os quatro últimos dígitos do cartão. Não informe número completo nem URL privada do portal.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento do dosya, separando o plano e as fontes de armazenamento adicional." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Compare cada origem de capacidade com o registro de armazenamento em Cobrança antes de considerar o total uma cobrança inesperada. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O problema fica identificado como falha no carregamento, atraso na atualização da capacidade, próxima fatura, fatura concluída, assinatura não paga ou erro no portal do provedor, com informações seguras para a resolução.

Uma compra com assinatura já ativa retorna **You already have an active subscription. Use 'Update subscription' to change it.** Se há atraso, retorna **Your subscription has an unpaid invoice. Fix the payment via 'Manage billing' instead of starting a new subscription.**

O retorno antigo da compra com `?success` faz a sincronização e uma nova conferência após cerca de 2,5 segundos. Isso não garante que toda atualização do provedor seja concluída em 2,5 segundos.

## Guias relacionados

- [Encontre faturas e dados de pagamento](/account/invoices-and-payment)
- [Amplie ou adicione armazenamento](/account/upgrade-storage)
- [Cancele ou reduza o plano](/account/cancel-or-downgrade)
- [Procure o suporte privado](/troubleshooting/contact-support)
