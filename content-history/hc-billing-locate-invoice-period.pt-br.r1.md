---
{
  "articleId": "hc-billing-locate-invoice-period",
  "locale": "pt-br",
  "revision": 1,
  "title": "Localizar uma fatura pelo período de cobrança",
  "summary": "Associe a cobrança do dosya ao período, valor e status no Stripe. Depois, baixe com segurança o PDF correto no histórico de 12 faturas.",
  "category": "account",
  "articleSlug": "billing-locate-invoice-period",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/billing.tsx e apps/api/src/pages/api/billing/status.ts em 2026-10-14: limite de 12 faturas, filtro de status, PDF, próxima fatura e tempo limite de 10 segundos. Registros do Stripe em produção não foram abertos.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "localizar período de fatura de cobrança",
    "detalhes de faturas e pagamentos",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d4fcd4b2d14a9d3458feeaaddfb8ed2eef57569454528ffc5103e199337d3806"
}
---
O cartão **Faturas** em Cobrança lista os períodos do Stripe como data inicial **até** data final, seguidas de valor, status e uma opção para baixar o PDF, se o Stripe o fornecer.


<figure class="help-screenshot"><a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp" alt="Lista Invoices com datas do período, valor, status e ação Download PDF de um registro finalizado do Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira o período e o valor da cobrança antes de escolher Download PDF na fatura finalizada correta. <a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** na conta titular da assinatura. Funções no espaço de trabalho não dão acesso à conta de cobrança de outra pessoa.
2. Anote a data, o valor, a moeda e a referência da cobrança no extrato do cartão que você está conferindo.
3. Em **Faturas**, compare o período e o valor exibidos. A API busca no máximo 12 faturas e remove rascunhos e registros anulados.
4. Não selecione a linha **upcoming** para uma cobrança passada. Ela é uma estimativa, não tem PDF e pode mudar antes de o Stripe finalizá-la.
5. Selecione **Baixar PDF** na linha finalizada correspondente e confira o número da fatura e o status paid/open no documento do Stripe.

O valor da lista vem de `amount_paid` do Stripe ou, na falta dele, de `amount_due`. Ele não é recalculado pelo preço atual do catálogo. Isso importa para descontos, preços antigos, impostos, créditos e ajustes proporcionais.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Cobrança do plano Free, indicando que a conta conectada não tem linhas de fatura elegíveis." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Se esta tela do plano Free aparecer no lugar do histórico esperado, confira se abriu Billing para o titular da assinatura. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O PDF salvo cobre as datas inicial e final desejadas e confere com a cobrança da conta. Abrir ou baixar o documento só permite leitura.

Se o período for anterior aos 12 registros visíveis, selecione **Abrir portal do Stripe** e use o histórico mais longo do cliente no Stripe. **Ainda não há faturas** indica que a API não retornou entradas elegíveis. Confira a conta conectada antes de contatar o suporte de cobrança.

## Guias relacionados

- [Revisar a identificação na fatura](/account/billing-review-invoice-identity)
- [Conferir uma fatura com um plano](/account/billing-reconcile-invoice-plan)
