---
{
  "articleId": "hc-billing-review-invoice-identity",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar os dados de identificação na fatura",
  "summary": "Confira cliente, endereço de cobrança, campos fiscais, moeda e número da fatura do Stripe antes de salvá-la para a contabilidade ou um reembolso.",
  "category": "account",
  "articleSlug": "billing-review-invoice-identity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts e apps/api/src/pages/api/billing/portal.ts em 2026-10-14. Faturas de produção não foram abertas.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "revisar identificação na fatura de cobrança",
    "detalhes de faturas e pagamentos",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f5d6389f6b5f2f83efc38e6c71a3dcb3f55fa4cc1f1193dea20eaace40487e7"
}
---
Confira os dados de identificação para cobrança na fatura do Stripe. A lista em Cobrança no dosya mostra período, valor e status, mas não os campos de endereço do cliente ou dados fiscais.


<figure class="help-screenshot"><a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp" alt="Revisão da fatura: de Download PDF em Billing aos campos de cliente, endereço, impostos, moeda e número da fatura no Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abra o documento finalizado do Stripe e confira a identificação do cliente e os campos fiscais antes de arquivá-lo para a contabilidade. <a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança → Faturas** e baixe o PDF do período correto, ou use **Ver fatura** após a finalização da compra.
2. Confira número da fatura, data de emissão ou pagamento, moeda, nome do cliente, e-mail, endereço de cobrança e qualquer identificador fiscal exibido pelo Stripe.
3. Compare a descrição e a quantidade do plano ou adicional com **Registro de armazenamento** do dosya. Confirme o valor da fatura com a linha em Cobrança.
4. Confira o cartão com os dados parcialmente ocultos apenas como indício adicional. O dosya mostra a bandeira e os quatro últimos dígitos se o Stripe retornar um cartão padrão.
5. Se os campos de identificação estiverem errados, anote o número da fatura e contate o suporte de cobrança antes da próxima fatura. Este fluxo dá acesso à forma de pagamento e às faturas, mas não oferece edição dos dados de identificação para cobrança.

Mudar dados no portal não reescreve automaticamente uma fatura já finalizada. Guarde o registro original e o corrigido exigidos pelo seu processo contábil e consulte o suporte de cobrança sobre a correção de uma fatura anterior.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Tela Billing do plano Free, sem endereço do cliente nem dados fiscais na interface do dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O dosya não exibe a identificação da fatura nesta página. Confira esses dados na fatura do Stripe hospedada ou baixada. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A fatura identifica o cliente e a transação desejados e pode ser arquivada com uma correspondência clara ao período da assinatura dosya. Revisá-la não altera a conta.

Se não aparecer o ícone de PDF, a linha pode ser **upcoming** ou o Stripe não forneceu `invoice_pdf`. Abra o portal para ver a fatura hospedada ou aguarde a finalização da estimativa.

## Guias relacionados

- [Distinguir recibos de faturas](/account/billing-distinguish-receipt-invoice)
- [Atualizar uma forma de pagamento](/account/billing-update-payment-method)
