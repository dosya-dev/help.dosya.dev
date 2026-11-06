---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mudar para um plano maior ou adicionar armazenamento",
  "summary": "Escolha um plano ou adicionais de armazenamento de 100 GB, 1 TB ou 5 TB. Confira os preços atuais e a capacidade final da conta após a confirmação da Stripe.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts e apps/api/src/pages/api/billing/subscription.ts em 2026-10-14. A finalização da compra em produção não foi testada.",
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
  "sourceRevision": 6,
  "sourceHash": "017bfbc1c727d4894710c777712f82855a2c6f29347227e56c96a48270992604"
}
---
Use **Mudar plano** para trocar o plano base e **Adicionar armazenamento** para mantê-lo e ajustar os adicionais de armazenamento.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de cobrança com Change plan, Add storage, quantidade do catálogo atual, revisão na Stripe e Total limit sincronizado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha a troca do plano base ou um adicional do banco de dados. Autorize uma vez e aguarde o registro resultante. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Anote o uso, a linha do plano base, os adicionais e o **Limite total** em Cobrança.
2. Selecione **Mudar plano** para mudar a capacidade base ou o limite de recursos. Selecione **Adicionar armazenamento** para abrir o seletor exclusivo de adicionais.
3. Escolha o período de cobrança e a quantidade no catálogo atual. As opções iniciais são `+100 GB` com até 50 unidades, `+1 TB` com até 20 e `+5 TB` com até 10.
4. Confira o valor na Stripe ou o ajuste proporcional da assinatura existente. Confirme a operação uma única vez.
5. Aguarde **Compra concluída** ou **Plano atualizado** e confira a linha do registro e o total antes de retomar envios grandes.

As definições e os preços dos adicionais vêm do banco de dados e de um cache de cinco minutos. Não há alternativa estática. Mudar o plano preserva os pacotes personalizados ativos, mas os adicionais são substituídos pelas quantidades do carrinho enviado. Se o plano escolhido for menor que o atual, o dosya exige uma confirmação separada da redução de plano.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Erro de cota de armazenamento quando o envio solicitado excede a capacidade disponível na conta ou no espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Após ampliar o armazenamento, só tente de novo quando Billing mostrar Total limit suficiente para o envio, respeitando também qualquer limite do espaço de trabalho. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Cobrança mostra o plano base ou a quantidade desejada de adicionais, e o limite efetivo de armazenamento aumenta no valor esperado.

Se a página de confirmação ainda mostrar **Adicionando seu armazenamento**, aguarde as oito novas consultas de status a cada 2,5 segundos e use Retry se aparecer. Se o cartão já foi cobrado e Cobrança estiver desatualizada, relate o problema com a referência da fatura. Não compre de novo.

## Guias relacionados

- [Escolher um plano](/account/choose-plan)
- [Conferir uma mudança de plano](/account/verify-plan-change)
