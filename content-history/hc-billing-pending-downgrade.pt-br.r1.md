---
{
  "articleId": "hc-billing-pending-downgrade",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender uma redução de plano pendente",
  "summary": "Entenda o status Cancelando em Cobrança, confirme o fim do período pago e os 14 dias de carência do armazenamento e saiba quando os limites Free passam a valer na conta.",
  "category": "account",
  "articleSlug": "billing-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/cancel.ts e apps/api/src/pages/api/billing/status.ts. Nenhuma sessão do Stripe, assinatura de produção ou requisição externa foi criada.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "redução de plano pendente",
    "assinatura dosya em cancelamento",
    "limite de armazenamento do plano Free",
    "cobrança de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "95481dab64a8b1c664e820199f31731ba52dece08cf551acd147488a5dcaefb5"
}
---
Na página Cobrança do dosya, uma redução de plano pendente indica que a assinatura está agendada para terminar no fim do período pago atual. A página mostra **Cancelando** na assinatura e **Termina em [date]**. Seu plano e todos os adicionais da assinatura ficam ativos até essa data. A redução do plano não é imediata.

Após o fim do período pago, o dosya mantém o limite anterior de armazenamento por um **período de carência de 14 dias**. Depois, vale o limite de **5 GB** do plano Free. Os arquivos não são excluídos automaticamente. Se o uso total exceder o limite disponível, novos envios ficam bloqueados até você reduzir o armazenamento usado ou restaurar a capacidade paga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" alt="Cronologia do cancelamento em Billing: fim do plano pago, período de carência de 14 dias do armazenamento e limite do plano Free." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leia primeiro a data em <strong>Ends</strong>. Depois, planeje o período de carência separado de 14 dias do armazenamento antes de o limite Free valer. <a class="workflow-map-full" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** na conta titular da assinatura. Cobrança é da conta: mudar o espaço de trabalho ativo não seleciona outro cliente de cobrança.
2. Localize o painel de status âmbar. Confirme **Termina em [date]** e o selo **Cancelando** da assinatura.
3. Leia o armazenamento atual abaixo da data de término e compare com **Registro de armazenamento → Limite total** e o uso atual.
4. Anote o fim do período pago. Até lá, o plano atual, os adicionais e o direito ao armazenamento ficam ativos.
5. Some 14 dias a essa data para delimitar o período de carência do armazenamento. Use a data exibida como início definitivo: os períodos de cobrança e as datas de renovação variam por conta.
6. Para manter a assinatura, selecione **Retomar assinatura** antes da data de término. Cobrança deve voltar a **Ativo** e mostrar uma data de renovação.
7. Para seguir no Free, reduza o uso até 5 GB e esvazie a lixeira, se necessário, antes do fim da carência.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Referência do armazenamento Free para comparar a cota futura de 5 GB com o uso atual da conta." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>O direito futuro no Free é de <strong>5 GB</strong>. Compare com o uso atual de toda a conta antes do fim agendado da assinatura. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que permanece e o que muda

Agendar o cancelamento abrange o plano, os adicionais da assinatura e qualquer pacote personalizado da mesma assinatura. Não exclui arquivos armazenados. Pacotes externos resgatados e outras fontes de direito a armazenamento aparecem separadamente no registro de armazenamento e podem continuar conforme seu próprio status.

A página só pode mostrar **Próxima fatura** se houver uma fatura futura e o cancelamento não estiver agendado. É esperado que ela não apareça enquanto o status for **Cancelando**.

## Solução de problemas

Se **Retomar assinatura** falhar, a página mostra o erro de cobrança retornado. Atualize a página Cobrança antes de tentar de novo para alinhar o estado local ao registro do provedor. Se a conta mostrar **Sem assinatura**, não há cancelamento no fim do período a desfazer.

Se o uso exceder o limite futuro, apenas baixar arquivos não libera armazenamento na nuvem. Exclua itens desnecessários da nuvem e esvazie a lixeira, ou restaure o armazenamento pago antes de tentar novos envios.

## Resultado esperado

Você identifica o último dia do plano pago, o período de carência de 14 dias do armazenamento que vem depois, a cota futura de 5 GB e se ainda é possível retomar a assinatura.

## Guias relacionados

- [Revisar faturas e pagamentos](/account/invoices-and-payment)
- [Escolher ou mudar um plano](/account/choose-plan)
