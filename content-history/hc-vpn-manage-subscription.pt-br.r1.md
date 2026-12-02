---
{
  "articleId": "hc-vpn-manage-subscription",
  "locale": "pt-br",
  "revision": 1,
  "title": "Gerenciar ou cancelar uma assinatura da VPN",
  "summary": "Encontre sua assinatura do dosya VPN, mude a duração, cancele na App Store ou no Google Play e restaure uma compra em um novo dispositivo.",
  "category": "vpn",
  "articleSlug": "manage-subscription",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/PurchaseStore.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Billing.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/api/src/lib/vpn/entitlement.ts e apps/api/migrations/0519_vpn_store_subscription.sql. Nenhuma compra, cancelamento ou reembolso real foi feito para este guia.",
  "related": [
    "hc-vpn-plans",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "cancelar assinatura da VPN",
    "restaurar compras",
    "assinatura da App Store",
    "assinatura do Google Play",
    "reembolso"
  ],
  "sourceRevision": 1,
  "sourceHash": "09f1c33da2f78b9f35ff35015b2cd7772bb855c5156f94b26f5e643e8fe523c5"
}
---
Este guia trata de uma assinatura da VPN comprada dentro do app dosya VPN. Se sua VPN vem de um plano pago do dosya, gerencie esse plano em **Cobrança** no app web. O [guia para cancelar ou reduzir o plano](/account/cancel-or-downgrade) explica como.

## Veja o que você tem

Abra **Settings** no app dosya VPN. A seção **VPN subscription** aparece quando a conta tem uma assinatura de loja. Ela mostra a duração, como **12 months**, e **Renews** com a próxima data de cobrança ou **Ends** com o último dia de acesso.

Se a seção não aparecer e a linha **Plan** disser **VPN included**, sua VPN vem de um plano do dosya.

## Etapas: cancelar no iPhone, iPad ou Mac

1. Abra **Settings** no dosya VPN e selecione **Manage subscription**. A tela de assinaturas da Apple é aberta.
2. Selecione **Cancel Subscription** e confirme.

Você pode chegar à mesma tela pela App Store: toque na sua foto de perfil e depois em **Subscriptions**.

## Etapas: cancelar no Android

1. Abra **Settings** no dosya VPN e toque em **Manage subscription**. A página de assinaturas do Google Play é aberta.
2. Toque em **dosya VPN**, depois em **Cancel subscription**, e siga as instruções.

## Resultado esperado

A VPN continua funcionando até o fim do período que você pagou. Em **Settings**, **Renews** muda para **Ends**, com essa data. Cancele pelo menos 24 horas antes da data de renovação para evitar a próxima cobrança.

Apagar o app não cancela a assinatura.

## Assinatura feita em outra loja de apps

Uma assinatura só pode ser gerenciada na loja em que foi comprada. O app informa qual é:

- No Android: **Manage it from the Apple device you subscribed on.**
- No iPhone, iPad ou Mac: **Bought on Google Play. Manage it in the Play Store on your Android device.**

A VPN em si continua funcionando em todos os dispositivos em que você entrou na mesma conta do dosya.

## Mudar a duração

Abra a tela de assinaturas da loja como descrito acima e escolha outra duração. A Apple e o Google decidem quando a mudança passa a valer e como a diferença é cobrada.

## Restaurar uma compra

Faça isso depois de reinstalar o app ou trocar de celular, se o app mostrar **Get dosya VPN** mesmo que você tenha uma assinatura.

1. Entre no dosya VPN com a mesma conta do dosya de antes.
2. Confira se o dispositivo usa a Conta Apple ou a Conta do Google que comprou a assinatura.
3. Em **Get dosya VPN**, selecione **Restore purchases**.

Se nada for encontrado, o app avisa. Confira se as duas contas são as certas e tente de novo.

## Paguei, mas a VPN não está ativa

A ativação costuma levar alguns segundos. Se a tela não mudar, selecione **Check again** no iPhone, iPad ou Mac, ou **I've upgraded, check again** no Android. Uma compra que precisa de aprovação, por exemplo com o recurso Pedir para Comprar do Compartilhamento Familiar, ativa a VPN assim que é aprovada.

## Reembolsos

A Apple e o Google cuidam dos reembolsos de compras feitas nas lojas deles. Peça o seu à Apple em reportaproblem.apple.com ou ao Google pelo histórico de pedidos do Google Play.

## Guias relacionados

- [Quem pode usar o dosya VPN e como obtê-lo](/vpn/plans-and-subscriptions)
- [Cancelar ou reduzir o plano sem perder o controle dos arquivos](/account/cancel-or-downgrade)
- [Resolver uma falha no pagamento ou uma cobrança inesperada](/troubleshooting/billing)
