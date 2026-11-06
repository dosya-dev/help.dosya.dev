---
{
  "articleId": "hc-plan-verify-storage-upgrade",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira o armazenamento após uma ampliação",
  "summary": "Confirme a ampliação pela página de confirmação, registro de armazenamento, limite total, período da assinatura e recibo do Stripe antes de tentar os envios de novo.",
  "category": "account",
  "articleSlug": "plan-verify-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/status.ts e apps/api/src/pages/api/billing/receipt.ts em 2026-10-14. A finalização da compra em produção não foi testada.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "conferir armazenamento após ampliação",
    "detalhes da mudança de plano e armazenamento",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9aa88eeb5cf53cce6527a9214bca752accb86a8965c941f2d0635f65342ac0a5"
}
---
Confira a capacidade em **Cobrança** após a conclusão no Stripe. Só a confirmação da finalização da compra não comprova que a capacidade da conta já foi sincronizada.


<figure class="help-screenshot"><a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp" alt="Após a finalização da compra, Purchase complete ou Plan updated aparecem antes de Billing mostrar a nova capacidade de armazenamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Aguarde a sincronização. Compare a faixa de capacidade da confirmação com a nova linha do registro e Total limit em Billing. <a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Aguarde **Compra concluída** ou **Plano atualizado** na página de confirmação.
2. Confirme o valor adicionado e o total na faixa de capacidade. Leia o plano, o período de cobrança e as linhas do recibo.
3. A página sincroniza a cobrança na hora. Enquanto nenhuma assinatura estiver visível, repete a tentativa até oito vezes, com intervalos de 2,5 segundos.
4. Abra **Cobrança** e confira a nova linha do plano base ou adicional em **Registro de armazenamento** e o **Limite total** em negrito.
5. Compare o valor do recibo, o número da fatura quando disponível, o cartão com dados ocultos e o e-mail de cobrança. Só tente de novo um envio antes bloqueado após aparecer o novo limite.

Uma licença ativa ou indicação pode deixar o total maior que a capacidade do item comprado. Os limites de cada espaço de trabalho ainda podem impedir um envio, mesmo com capacidade suficiente na conta.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento com o plano base ou adicional comprado, licenças, indicações e total resultante." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Este registro permite conferir a capacidade efetiva antes de tentar de novo um envio que falhou por falta de cota. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A página de confirmação e **Cobrança** mostram o mesmo plano, período e armazenamento total. A fatura ou o recibo identifica a transação que causou a mudança.

Se as consultas de status pararem, use o controle de nova tentativa ou volte a **Cobrança** e recarregue. Se **Processando pagamento** continuar, aguarde o Stripe em vez de iniciar outra finalização da compra.

## Guias relacionados

- [Confira a finalização da compra de ampliação](/account/plan-review-upgrade-checkout)
- [Confira a fatura em relação ao plano](/account/billing-reconcile-invoice-plan)
