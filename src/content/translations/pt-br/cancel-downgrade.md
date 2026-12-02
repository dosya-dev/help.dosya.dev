---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "pt-br",
  "revision": 2,
  "title": "Cancelar ou reduzir o plano sem perder o controle dos arquivos",
  "summary": "Agende o cancelamento ou confirme um plano menor, entenda o ajuste proporcional e os efeitos no armazenamento e saiba como voltar atrás antes de os envios pausarem de novo.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-27",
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
  "sourceRevision": 7,
  "sourceHash": "929bc3a82636a0bc3235e4b9cff8924884e78bf023604412553512d5a96b7f04"
}
---
Cancelar e escolher um plano menor são operações diferentes. **Cancelar assinatura** agenda o fim de todos os itens da assinatura. **Mudar plano** aplica imediatamente um novo conjunto de itens, com os ajustes proporcionais do Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Mapa de decisão de Billing: Cancel subscription e Change plan, com término no fim do período ou atualização imediata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O cancelamento mostra Cancelling e uma data de término. Um plano menor confirmado substitui o plano ativo por meio da atualização da assinatura. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Em Cobrança, compare o uso dos espaços de trabalho próprios com **Limite total** e a capacidade do plano de destino.
2. Para impedir a renovação, selecione **Cancelar assinatura**, leia **Cancelar assinatura?** e confirme. **Manter assinatura** fecha a janela sem alterar a cobrança.
3. O plano e todos os adicionais ficam ativos até a data de término exibida. Depois, o limite anterior continua por um período de carência de 14 dias e só então passam a valer os 5 GB do Free.
4. Para escolher um plano pago menor, selecione **Mudar plano**. O dosya exige uma segunda confirmação que mostra exatamente o plano e a capacidade atuais e o novo plano e a capacidade que vão substituí-los.
5. Após qualquer uma das ações, recarregue Cobrança. O cancelamento mostra **Cancelando**, **Termina em [date]** e **Retomar assinatura**. A troca de plano abre a página de sucesso e o recibo.

Arquivos nunca são excluídos automaticamente por cancelamento ou por exceder a cota. Se o uso ultrapassar o limite efetivo, os envios ficam pausados em todos os espaços de trabalho próprios até você liberar espaço ou restaurar a capacidade.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Storage ledger e Total limit, para comparar o uso dos seus próprios espaços com a capacidade restante após o cancelamento ou a redução do plano." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Anote a capacidade de cada item e o total em negrito antes de escolher uma cota menor, que pode pausar envios futuros. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cancelamento fica agendado para o fim do período e pode ser desfeito, ou a assinatura passa a refletir o plano menor confirmado. Os arquivos existentes continuam acessíveis, de acordo com as permissões normais.

Use **Retomar assinatura** antes da data de término para desfazer o cancelamento. Se escolheu um plano menor por engano, abra **Mudar plano** de novo e selecione o plano desejado. A correção pode gerar outro ajuste proporcional do Stripe.

Comprou seu plano na App Store ou no Google Play? Cancele por lá, como explica o guia sobre [gerenciar um plano da loja](/account/store-plan-manage). Para saber o que acontece com seus arquivos depois que um plano termina, leia [o que acontece com uma conta inativa ou um plano encerrado](/account/inactive-account-ended-plan).

## Guias relacionados

- [Preparar uma conta acima da cota](/account/plan-prepare-over-quota)
- [Revisar uma redução de plano pendente](/account/plan-review-pending-downgrade)
