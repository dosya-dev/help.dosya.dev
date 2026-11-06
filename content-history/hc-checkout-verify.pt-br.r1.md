---
{
  "articleId": "hc-checkout-verify",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir mudanças de plano ou armazenamento após a finalização da compra",
  "summary": "Confira com segurança a compra concluída de um plano ou de armazenamento na página de confirmação, no recibo e no registro de Cobrança, sem repetir a finalização da compra.",
  "category": "account",
  "articleSlug": "verify-plan-change",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/checkout-success.tsx, apps/web/src/lib/checkout-return.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/status.ts e apps/api/src/pages/api/billing/receipt.ts em 2026-10-14. A finalização da compra em produção não foi testada.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot",
    "hc-storage-usage"
  ],
  "keywords": [
    "finalização da compra concluída",
    "conferir ampliação do armazenamento",
    "armazenamento pendente",
    "sincronização de cobrança",
    "recibo da compra",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a772641e252eb3a05420c05ce21c9299bd2f1ddb0c4315f1e5d9cc838a12be9"
}
---
A tela de confirmação da finalização da compra sincroniza com a Stripe imediatamente. Ela separa o recibo da compra dos direitos de uso da conta que Cobrança efetivamente aplica.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" alt="Página de confirmação com Purchase complete ou Plan updated, detalhes do recibo da Stripe, sincronização e conferência em Billing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira se o indicador de sucesso, o recibo, o período do plano e a capacidade batem com Billing antes de considerar a finalização da compra totalmente aplicada. <a class="workflow-map-full" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Confira o indicador **Compra concluída** para a finalização da compra ou **Plano atualizado** para uma mudança de assinatura no app.
2. Revise a capacidade, a barra de armazenamento total, o nome do plano e a indicação mensal/anual.
3. Em **Recibo do pedido · Stripe** ou **Alteração de plano · Stripe**, confira os dados da fatura ou da próxima fatura, o valor, o cartão, o e-mail e o armazenamento.
4. Uma finalização da compra com status não pago na Stripe mostra **Processando pagamento**. Aguarde a confirmação do pagamento e do armazenamento.
5. Abra Cobrança e confirme o status, o registro de armazenamento, o **Limite total** e a fatura correspondente. Não inicie outro pagamento enquanto a sincronização estiver pendente.

A tela sincroniza uma vez imediatamente. Depois, consulta o status a cada 2,5 segundos por até oito novas tentativas se a assinatura não tiver aparecido. Uma URL de confirmação digitada ou antiga, sem sessão válida de finalização da compra nem marcador de mudança recente, redireciona para Cobrança.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Erro de cota de armazenamento usado na conferência final de recuperação após a capacidade comprada aparecer em Total limit." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tente novamente a operação bloqueada dentro do limite atualizado. Outra recusa por cota pode indicar um limite separado do espaço de trabalho. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Os dados do recibo, o estado da assinatura e a capacidade efetiva coincidem. Você pode tentar de novo qualquer operação antes bloqueada por cota dentro do novo limite.

Se o recibo não carregar, você ainda pode acessar as faturas em Cobrança. Se as consultas pararem, tente sincronizar de novo pela página ou recarregue Cobrança. Guarde o número da fatura da Stripe para o suporte.

## Guias relacionados

- [Conferir o armazenamento após uma ampliação](/account/plan-verify-storage-upgrade)
- [Encontrar faturas e detalhes de pagamento](/account/invoices-and-payment)
