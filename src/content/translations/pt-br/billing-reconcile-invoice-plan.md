---
{
  "articleId": "hc-billing-reconcile-invoice-plan",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir uma fatura com o plano ativo",
  "summary": "Compare o item cobrado da assinatura, o período de cobrança, o registro de armazenamento e os ajustes proporcionais com a fatura do mesmo período.",
  "category": "account",
  "articleSlug": "billing-reconcile-invoice-plan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts e apps/api/src/pages/api/billing/receipt.ts em 2026-10-14. Registros do Stripe em produção não foram abertos.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "conferir fatura com plano de cobrança",
    "detalhes de faturas e pagamentos",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "73337a0d33d10f0d7e7badaa07e3cfae53c9629880019f40a28aeefddf9f9f77"
}
---
Confira a fatura com o estado da assinatura que a gerou. Os preços atuais do catálogo público podem diferir dos de uma cobrança com preço antigo, promocional ou ajuste proporcional.


<figure class="help-screenshot"><a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp" alt="Conferência em Billing: valores de Subscription e Storage ledger, período da fatura correspondente e ajuste proporcional." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Compare o período da assinatura e as entradas do registro com cada item da fatura, desconto, imposto, crédito e ajuste proporcional daquele período. <a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra Cobrança e anote o preço de **Assinatura**, o período `/mo` ou `/yr`, o nome do plano, a data de renovação e o cartão com dados ocultos.
2. Em **Registro de armazenamento**, anote a linha do plano básico, cada adicional, pacote resgatado ativo e **Bônus por indicação**. O **Limite total** em negrito é o teto efetivo da conta.
3. Escolha a fatura cujo período exibido inclui a cobrança. Baixe o PDF e compare descrições dos itens, quantidade, descontos, impostos, créditos e total final.
4. Para uma troca de plano, confira **Próxima fatura** e **Data da fatura** no recibo da finalização da compra. Mudanças em assinaturas existentes usam ajustes proporcionais do Stripe e podem entrar na próxima fatura, em vez de gerar uma cobrança imediata na finalização da compra.
5. Considere o valor unitário do Stripe espelhado no item do plano como referência definitiva se ele diferir do preço atual de tabela do catálogo.

O uso dos espaços de trabalho próprios é somado em toda a conta. Adicionais, concessões de licença ativas e créditos por indicação se somam ao plano básico. Por isso, uma linha da fatura não descreve, sozinha, todos os bytes em **Limite total**.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Visão geral do plano Free como referência sem assinatura antes de comparar registros do plano pago e das faturas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Esta referência não tem item de assinatura paga. Uma cobrança aqui indica outra conta ou um registro do Stripe sem correspondência. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada linha cobrada tem uma explicação correspondente: item da assinatura, ajuste proporcional, imposto ou desconto. O registro em Cobrança explica a cota de armazenamento resultante.

Se o registro e o total divergirem por um momento, recarregue após alguns segundos. A interface trata expressamente **Limite total** como referência definitiva. Guarde o número da fatura e a referência da finalização da compra antes de relatar uma diferença sem explicação.

## Guias relacionados

- [Localizar o período de uma fatura](/account/billing-locate-invoice-period)
- [Verificar uma troca de plano](/account/verify-plan-change)
