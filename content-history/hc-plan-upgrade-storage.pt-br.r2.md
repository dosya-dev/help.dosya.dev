---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "pt-br",
  "revision": 2,
  "title": "Mudar para um plano maior ou adicionar armazenamento",
  "summary": "Escolha um tamanho de plano maior, até 20 TB. Confira os preços atuais e a capacidade final da conta após a confirmação da Stripe. Adicionais de armazenamento não são mais vendidos.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Verificado localmente em apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts e apps/api/src/pages/api/billing/subscription.ts em 2026-10-14. A finalização da compra em produção não foi testada. Os preços, os tamanhos de plano e o fim da venda de adicionais de armazenamento para novos clientes foram conferidos no código em 2026-11-02 com apps/api/src/lib/plans.ts e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "aumentar plano",
    "adicionar armazenamento",
    "adicional de armazenamento",
    "cobrança e finalização da compra",
    "aumentar cota",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "a3fb3d0842e6f2aaaf225e091521d998361152a76925be8b6f7ad2b90bd69de3"
}
---
Use **Mudar plano** e escolha um tamanho maior, até 20 TB, quando precisar de mais espaço. Os adicionais de armazenamento não são mais vendidos para novos clientes. Se você já paga por um, ele continua na sua conta e é cobrado como antes.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de cobrança com Change plan, Add storage, quantidade do catálogo atual, revisão na Stripe e Total limit sincronizado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha o tamanho de plano maior. Autorize uma vez e aguarde o registro resultante. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Anote o uso, a linha do plano base, os adicionais e o **Limite total** em Cobrança.
2. Selecione **Mudar plano** para mudar a capacidade base ou o limite de recursos. **Adicionar armazenamento** não mostra mais adicionais de armazenamento.
3. Escolha o período de cobrança e o tamanho no catálogo atual. Os tamanhos vão de 100 GB, 500 GB, 1 TB e 2 TB até 4 TB, 6 TB, 8 TB, 10 TB e 20 TB.
4. Confira o valor na Stripe ou o ajuste proporcional da assinatura existente. Confirme a operação uma única vez.
5. Aguarde **Compra concluída** ou **Plano atualizado** e confira a linha do registro e o total antes de retomar envios grandes.

O seletor mostra o catálogo de planos e os preços atuais. Mudar o plano preserva os pacotes personalizados ativos. Se o plano escolhido for menor que o atual, o dosya exige uma confirmação separada da redução de plano.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Erro de cota de armazenamento quando o envio solicitado excede a capacidade disponível na conta ou no espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Após ampliar o armazenamento, só tente de novo quando Billing mostrar Total limit suficiente para o envio, respeitando também qualquer limite do espaço de trabalho. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Cobrança mostra o plano base desejado, e o limite efetivo de armazenamento aumenta no valor esperado.

Se a página de confirmação ainda mostrar **Adicionando seu armazenamento**, aguarde as oito novas consultas de status a cada 2,5 segundos e use Retry se aparecer. Se o cartão já foi cobrado e Cobrança estiver desatualizada, relate o problema com a referência da fatura. Não compre de novo.

## Guias relacionados

- [Escolher um plano](/account/choose-plan)
- [Conferir uma mudança de plano](/account/verify-plan-change)
