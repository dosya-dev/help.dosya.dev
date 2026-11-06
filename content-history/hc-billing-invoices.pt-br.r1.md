---
{
  "articleId": "hc-billing-invoices",
  "locale": "pt-br",
  "revision": 1,
  "title": "Encontrar faturas e atualizar dados de pagamento",
  "summary": "Encontre faturas recentes e previstas do Stripe, baixe PDFs disponíveis com segurança, confira o cartão cobrado e abra o portal para alterar dados de pagamento.",
  "category": "account",
  "articleSlug": "invoices-and-payment",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts e apps/api/src/pages/api/billing/receipt.ts em 2026-10-14. Registros de produção do Stripe não foram abertos.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot",
    "hc-profile-settings",
    "hc-contact-support"
  ],
  "keywords": [
    "fatura de cobrança",
    "baixar fatura",
    "forma de pagamento",
    "portal do Stripe",
    "próxima fatura",
    "dados de cobrança",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "908f13a7f23c41f98bdc6166d585f50e924fb75ec3d8c0a03e5e11daaf35e8e5"
}
---
Cobrança reúne a assinatura ativa, os dados parciais do cartão padrão, o histórico recente de faturas e links para o portal protegido do Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" alt="Visão de Billing com controles Subscription, Next invoice, Invoices, Open Stripe portal e Manage payment method." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A página reúne a estimativa da assinatura atual, faturas recentes finalizadas e acessos seguros às ferramentas de cobrança do Stripe. <a class="workflow-map-full" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** e confira o preço, período, data de renovação ou término, selo de status e dados mascarados do cartão em **Assinatura**, quando presentes.
2. Confira **Próxima fatura: [amount] em [date]** se a assinatura não estiver em cancelamento. É uma estimativa futura do Stripe e pode mudar.
3. Em **Faturas**, confira período, valor e status. O dosya solicita 12 faturas do Stripe, exclui rascunhos e anuladas e oferece **Baixar PDF** só quando o Stripe retorna uma URL de PDF.
4. Selecione **Abrir portal do Stripe** para registros de cobrança hospedados no Stripe ou **Gerenciar forma de pagamento** para substituir o cartão padrão.
5. Volte à página Cobrança e recarregue antes de confiar em uma alteração de cartão ou fatura recém-finalizada.

O acesso a Cobrança pertence à conta conectada, não à função no espaço de trabalho, e é recusado com autenticação por chave de API. A URL do portal é uma credencial que dá acesso a quem a possui. Não a compartilhe nem copie em mensagens ao suporte.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Conta Free sem assinatura, cartão padrão, cobrança prevista ou linhas de fatura para baixar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ver este estado ao investigar uma cobrança paga costuma indicar que a conta conectada está errada. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A fatura desejada é baixada do Stripe. O valor da próxima fatura é tratado como estimativa, e qualquer alteração da forma de pagamento aparece na bandeira e nos quatro últimos dígitos do cartão.

**Não foi possível carregar as informações de cobrança.** indica falha na requisição de status. Se só a busca de faturas falhar, o restante de Cobrança pode carregar com histórico vazio. Tente o portal do Stripe antes de concluir que não há faturas.

## Guias relacionados

- [Localizar o período de uma fatura](/account/billing-locate-invoice-period)
- [Atualizar a forma de pagamento](/account/billing-update-payment-method)
