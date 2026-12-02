---
{
  "articleId": "hc-vpn-manage-subscription",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona o cancela una suscripción de VPN",
  "summary": "Consulta tu suscripción de dosya VPN, cambia su duración, cancélala en el App Store o en Google Play y restaura una compra en un dispositivo nuevo.",
  "category": "vpn",
  "articleSlug": "manage-subscription",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/PurchaseStore.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Billing.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/api/src/lib/vpn/entitlement.ts y apps/api/migrations/0519_vpn_store_subscription.sql. No se hizo ninguna compra, cancelación ni reembolso reales para esta guía.",
  "related": [
    "hc-vpn-plans",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "cancelar suscripción de VPN",
    "restaurar compras",
    "suscripción del App Store",
    "suscripción de Google Play",
    "reembolso"
  ],
  "sourceRevision": 1,
  "sourceHash": "09f1c33da2f78b9f35ff35015b2cd7772bb855c5156f94b26f5e643e8fe523c5"
}
---
Esta guía trata de una suscripción de VPN comprada dentro de la aplicación dosya VPN. Si tu VPN viene de un plan de pago de dosya, gestiona ese plan en **Facturación**, en la aplicación web. Lo explica la [guía para cancelar o reducir el plan](/account/cancel-or-downgrade).

## Consulta lo que tienes

Abre **Settings** en la aplicación dosya VPN. Cuando la cuenta tiene una suscripción de tienda aparece una sección **VPN subscription**. Muestra la duración, por ejemplo **12 months**, y **Renews** con la próxima fecha de cobro o **Ends** con el último día de acceso.

Si la sección no aparece y la fila **Plan** dice **VPN included**, tu VPN viene de un plan de dosya.

## Pasos: cancela en iPhone, iPad o Mac

1. Abre **Settings** en dosya VPN y selecciona **Manage subscription**. Se abre la pantalla de suscripciones de Apple.
2. Selecciona **Cancel Subscription** y confirma.

Puedes llegar a la misma pantalla desde el App Store: toca tu foto de perfil y luego **Subscriptions**.

## Pasos: cancela en Android

1. Abre **Settings** en dosya VPN y toca **Manage subscription**. Se abre la página de suscripciones de Google Play.
2. Toca **dosya VPN**, luego **Cancel subscription** y sigue las indicaciones.

## Resultado esperado

La VPN sigue funcionando hasta el final del periodo que has pagado. En **Settings**, **Renews** cambia a **Ends** con esa fecha. Cancela al menos 24 horas antes de la fecha de renovación para evitar el siguiente cobro.

Borrar la aplicación no cancela la suscripción.

## Si te suscribiste en otra tienda de aplicaciones

Una suscripción solo se puede gestionar en la tienda donde se compró. La aplicación te indica cuál:

- En Android: **Manage it from the Apple device you subscribed on.**
- En iPhone, iPad o Mac: **Bought on Google Play. Manage it in the Play Store on your Android device.**

La VPN sigue funcionando en cualquier dispositivo con la sesión iniciada en la misma cuenta de dosya.

## Cambia la duración

Abre la pantalla de suscripciones de la tienda como se indica arriba y elige otra duración. Apple y Google deciden cuándo se aplica el cambio y cómo se cobra la diferencia, si la hay.

## Restaura una compra

Hazlo después de reinstalar la aplicación o cambiar de móvil, si la aplicación muestra **Get dosya VPN** aunque estés suscrito.

1. Inicia sesión en dosya VPN con la misma cuenta de dosya que antes.
2. Comprueba que el dispositivo usa la cuenta de Apple o de Google con la que se compró la suscripción.
3. En **Get dosya VPN**, selecciona **Restore purchases**.

Si no se encuentra nada, la aplicación te lo indica. Comprueba que las dos cuentas son las correctas y vuelve a intentarlo.

## He pagado, pero la VPN no está activa

La activación suele tardar unos segundos. Si la pantalla no cambia, selecciona **Check again** en iPhone, iPad o Mac, o **I've upgraded, check again** en Android. Una compra que necesita aprobación, por ejemplo con Ask to Buy (Solicitar la compra) de Family Sharing (En Familia), activa la VPN en cuanto se aprueba.

## Reembolsos

Apple y Google gestionan los reembolsos de las compras hechas en sus tiendas. Pide el reembolso a Apple en reportaproblem.apple.com o a Google desde tu historial de pedidos de Google Play.

## Guías relacionadas

- [Quién puede usar dosya VPN y cómo conseguirla](/vpn/plans-and-subscriptions)
- [Cancela o reduce el plan sin perder de vista tus archivos](/account/cancel-or-downgrade)
- [Resuelve un fallo de pago o un cargo inesperado](/troubleshooting/billing)
