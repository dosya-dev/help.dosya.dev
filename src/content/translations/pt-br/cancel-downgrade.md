---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "pt-br",
  "revision": 1,
  "title": "Cancelar ou reduzir o plano sem perder o controle dos arquivos",
  "summary": "Agende o cancelamento ou confirme um plano menor, entenda o ajuste proporcional e os efeitos no armazenamento e saiba como voltar atrás antes de os envios pausarem de novo.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/billing/cancel-dialog.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/cancel.ts, apps/api/src/pages/api/billing/subscription.ts e apps/api/src/pages/api/billing/cron.ts em 2026-10-14. A cobrança de produção não foi alterada.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "cancelar assinatura",
    "redução de plano",
    "data de término da cobrança",
    "acima do limite de armazenamento",
    "retomar assinatura",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "962e14e231a155be0772ac8f64f875acc4038b1ca7759e45e8b6850e9f670170"
}
---
Cancelar e escolher um plano menor são operações diferentes. **Cancelar assinatura** agenda o fim de todos os itens da assinatura. **Mudar plano** envia imediatamente um novo conjunto de itens com ajustes proporcionais do Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Mapa de decisão de Billing: Cancel subscription e Change plan, com término no fim do período ou atualização imediata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O cancelamento mostra Cancelling e uma data de término. Um plano menor confirmado substitui o ativo pelo fluxo de atualização da assinatura. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Em Cobrança, compare o uso dos espaços de trabalho próprios com **Limite total** e a capacidade do plano de destino.
2. Para impedir a renovação, selecione **Cancelar assinatura**, leia **Cancelar assinatura?** e confirme. **Manter assinatura** fecha a janela sem alterar a cobrança.
3. O plano e todos os adicionais ficam ativos até a data de término exibida. Depois, o limite anterior continua por um período de carência de 14 dias, antes de valerem os 5 GB do Free.
4. Para escolher um plano pago menor, selecione **Mudar plano**. O dosya exige uma segunda confirmação que informa exatamente qual plano e capacidade atuais serão substituídos por qual novo plano e capacidade.
5. Após qualquer uma das ações, recarregue Cobrança. O cancelamento mostra **Cancelando**, **Termina em [date]** e **Retomar assinatura**. A troca de plano abre a página de sucesso e o recibo.

Arquivos nunca são excluídos automaticamente por cancelamento ou por exceder a cota. Se o uso ultrapassar o limite efetivo, os envios pausam em todos os espaços de trabalho próprios até você liberar espaço ou restaurar a capacidade.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Storage ledger e Total limit para comparar o uso dos espaços próprios à capacidade restante após cancelamento ou redução de plano." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Anote cada contribuição de capacidade e o total em negrito antes de escolher uma cota menor que possa pausar envios futuros. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cancelamento fica agendado para o fim do período e pode ser desfeito, ou a assinatura passa a refletir o plano menor confirmado. Os arquivos existentes continuam legíveis, sujeitos às permissões normais.

Use **Retomar assinatura** antes da data de término para desfazer o cancelamento. Se escolheu um plano menor por engano, abra **Mudar plano** de novo e selecione o plano desejado. A correção pode gerar outro ajuste proporcional do Stripe.

## Guias relacionados

- [Preparar uma conta acima da cota](/account/plan-prepare-over-quota)
- [Revisar uma redução de plano pendente](/account/plan-review-pending-downgrade)
