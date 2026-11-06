---
{
  "articleId": "hc-plan-review-pending-downgrade",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira uma redução de plano pendente",
  "summary": "Confira a redução de plano confirmada, o efeito imediato no armazenamento e o ajuste proporcional. Corrija o plano antes que a cota volte a bloquear novos envios.",
  "category": "account",
  "articleSlug": "plan-review-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/subscription.ts e apps/api/src/pages/api/billing/cancel.ts em 2026-10-14. As assinaturas em produção não foram alteradas.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "conferir redução de plano pendente",
    "detalhes da mudança de plano e armazenamento",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "30a56a0c9176cff0cf6a1649e596d3035e0fc04ee0384412939f4dfeed213467"
}
---
O dosya não tem uma fila de reduções de plano adiadas. Confirmar a mudança para um plano menor em **Mudar plano** atualiza a assinatura existente. Agendar para o fim do período é uma opção do cancelamento completo.


<figure class="help-screenshot"><a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp" alt="Estados de Billing: troca por Change plan já aplicada e assinatura em Cancelling com data de término." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Reduzir o plano gera Plan updated. Cancelar a assinatura inteira mostra Cancelling, Ends e Resume subscription. <a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** e confira se aparece o novo plano ou o estado de cancelamento em âmbar.
2. Para reduzir o plano, confira o aviso obrigatório: **This replaces your [current] plan ([capacity]) with [new] ([capacity]).** Envie a alteração só após essa confirmação explícita.
3. Se der certo, confira **Plano atualizado**, o novo plano e período de cobrança, **Próxima fatura** e **Limite total**. O Stripe cria ajustes proporcionais pela mudança do item.
4. No cancelamento, procure **Cancelando**, **Termina em [date]** e **Retomar assinatura**. O armazenamento pago permanece até a data de término, mais 14 dias de carência.
5. Compare o uso atual com o limite efetivo após a mudança e corrija o plano imediatamente se a conta tiver ficado acima da cota.

Itens personalizados de assinatura concedidos por administradores são preservados nas mudanças de plano por conta própria. As quantidades de adicionais vêm do carrinho enviado e podem mudar independentemente do plano base.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registro do armazenamento com a linha do novo plano base e Total limit após entrar em vigor um plano menor." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Compare o uso atual com o limite efetivo após a mudança. Restaure logo a capacidade se a conta ficou acima da cota. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A interface identifica claramente a troca de plano já aplicada ou o cancelamento agendado da assinatura inteira. Não há um estado ambíguo de “redução de plano pendente”.

Se o plano errado ficou ativo, reabra **Mudar plano** e restaure o plano desejado. Isso pode gerar um segundo ajuste proporcional. Guarde as duas versões do recibo para conferir os valores depois.

## Guias relacionados

- [Cancele ou reduza o plano](/account/cancel-or-downgrade)
- [Confira uma mudança de plano](/account/verify-plan-change)
