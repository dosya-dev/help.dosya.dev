---
{
  "articleId": "hc-billing-distinguish-receipt-invoice",
  "locale": "pt-br",
  "revision": 1,
  "title": "Distinguir recibo de fatura",
  "summary": "Use o recibo da finalização da compra no dosya para confirmar o pagamento e o PDF da fatura do Stripe para conferir dados fiscais de cobrança, datas, status e totais antes de arquivar.",
  "category": "account",
  "articleSlug": "billing-distinguish-receipt-invoice",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/receipt.ts e apps/api/src/pages/api/billing/status.ts em 2026-10-14. Registros do Stripe em produção não foram abertos.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "distinguir recibo e fatura de cobrança",
    "detalhes de faturas e pagamentos",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "06e76308029297cdfc3abad46f285ccb43d46fa14e29e5923eee69383fa90ad5"
}
---
O dosya apresenta dois registros relacionados após a finalização da compra no Stripe. O painel **Recibo do pedido · Stripe** confirma a transação concluída. A fatura do Stripe vinculada é o documento de cobrança para arquivamento.


<figure class="help-screenshot"><a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp" alt="Recibo da finalização da compra com Payment received e View invoice ao lado dos detalhes da transação no Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use o recibo para confirmar a finalização da compra. Depois, abra a fatura do Stripe vinculada para conferir número, identificação, impostos, moeda e totais definitivos. <a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Na página de compra concluída, confira **Recibo do pedido · Stripe**. Ele pode mostrar Fatura, Data, Plano, Valor, Cartão, E-mail e Armazenamento.
2. Confirme o status **Pagamento recebido**. **Processando pagamento** indica que o Stripe ainda não marcou a finalização da compra como paga. A capacidade aparece após a liquidação.
3. Selecione **Ver fatura** quando houver uma URL de fatura. Use a versão hospedada ou em PDF desse documento se a contabilidade precisar do número da fatura, identificação do fornecedor e do cliente, dados fiscais, moeda, itens e status formal do pagamento.
4. Para uma transação antiga, abra **Cobrança → Faturas**, confira o período e o valor e use o ícone com o título **Baixar PDF**.

O recibo da página de compra concluída é um resumo na tela e pode omitir uma linha que o Stripe não retornou. A lista de Cobrança exclui faturas em rascunho e anuladas, inclui até 12 faturas do Stripe e pode começar com uma estimativa **upcoming** sem PDF.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Página Billing no plano Free, sem histórico de faturas pagas nem recibo do Stripe disponível." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Uma conta Free sem registros de cobrança no Stripe não fornece o PDF da fatura paga necessário para a contabilidade. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Você guarda o PDF da fatura para a contabilidade e usa o painel do recibo para conferir a finalização da compra que a originou. Baixar qualquer um dos documentos não muda a assinatura nem o direito ao armazenamento.

Se aparecer uma mensagem de que não foi possível carregar os detalhes do recibo, abra Cobrança e use a lista de faturas ou **Abrir portal do Stripe**. Uma estimativa futura não comprova pagamento. Aguarde uma fatura paga que cubra o período concluído.

## Guias relacionados

- [Encontrar faturas e detalhes de pagamento](/account/invoices-and-payment)
- [Localizar o período de uma fatura](/account/billing-locate-invoice-period)
