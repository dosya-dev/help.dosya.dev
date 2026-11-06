---
{
  "articleId": "hc-billing-update-payment-method",
  "locale": "pt-br",
  "revision": 1,
  "title": "Atualizar uma forma de pagamento no portal de cobrança",
  "summary": "Abra o portal protegido do Stripe pela página Cobrança no dosya, troque a forma de pagamento da assinatura e confira com segurança o cartão com dados parcialmente ocultos ao voltar.",
  "category": "account",
  "articleSlug": "billing-update-payment-method",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts e apps/api/src/pages/api/billing/receipt.ts em 2026-10-14. O comportamento do portal Stripe em produção não foi testado.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "atualizar forma de pagamento de cobrança",
    "detalhes de faturas e pagamentos",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8df5b2aa3595271ad3faa50607c1ff290ea8af93ad2984c120963c79e94bb76b"
}
---
Os dados de pagamento são gerenciados no portal do cliente do Stripe. O dosya só cria a sessão do portal para uma conta conectada que já tenha um registro de cliente no Stripe.


<figure class="help-screenshot"><a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp" alt="Controles de Billing com Manage payment method, autenticação no portal Stripe e cartão atualizado com dados parcialmente ocultos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Selecione Manage payment method, conclua a mudança no Stripe e confirme a nova bandeira e os quatro últimos dígitos ao voltar. <a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** e confira o plano da assinatura, a data de renovação, a bandeira do cartão e os quatro últimos dígitos exibidos.
2. Selecione **Gerenciar forma de pagamento**. O botão muda para **Abrindo…** enquanto o dosya solicita uma URL temporária do portal.
3. No Stripe, adicione ou substitua a forma de pagamento e defina-a como padrão da assinatura quando solicitado. Siga a etapa de autenticação do Stripe se o banco exigir.
4. Use a ação de retorno do portal para voltar a Cobrança no dosya. Recarregue e confira a linha do cartão com dados parcialmente ocultos.

Você também pode abrir o mesmo portal com **Abrir portal do Stripe**, acima de Faturas. O dosya usa fluxos próprios com verificações para você trocar de plano ou cancelar por conta própria. Use **Mudar plano** ou **Cancelar assinatura** em Cobrança para essas ações.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Plano Free exibido quando não é possível gerenciar um cliente Stripe ou uma forma de pagamento de assinatura." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Uma conta nesse estado só pode abrir o gerenciamento da forma de pagamento depois que existir um cliente de cobrança no Stripe para ela. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O Stripe salva a nova forma de pagamento. Depois, o dosya mostra a bandeira e os quatro últimos dígitos. Os números completos dos cartões não são expostos na interface do dosya.

**No billing account found. Subscribe to a plan first.** indica que a conta não tem cliente Stripe para gerenciar. **Failed to create portal session** indica que não foi retornada uma URL utilizável. Recarregue Cobrança antes de tentar de novo. A linha do cartão também pode faltar se o Stripe não retornar um cartão padrão, mesmo com uma assinatura existente.

## Guias relacionados

- [Encontrar faturas e detalhes de pagamento](/account/invoices-and-payment)
- [Revisar a identificação na fatura](/account/billing-review-invoice-identity)
