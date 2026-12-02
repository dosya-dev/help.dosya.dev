---
{
  "articleId": "hc-vpn-plans",
  "locale": "es",
  "revision": 1,
  "title": "Quién puede usar dosya VPN y cómo conseguirla",
  "summary": "Consulta qué planes de dosya incluyen la VPN, en qué se diferencia la suscripción comprada en la aplicación y qué pasa con el acceso cuando termina un plan o falla un pago.",
  "category": "vpn",
  "articleSlug": "plans-and-subscriptions",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Comprobado en local el 2026-11-27 con el código de apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/store-products.ts, apps/api/migrations/0519_vpn_store_subscription.sql, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt y apps/vpn-android/app/src/main/res/values/strings.xml. No se ha hecho ninguna compra para esta guía.",
  "related": [
    "hc-vpn-manage-subscription",
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "plan con VPN",
    "suscripción de VPN",
    "VPN en plan de pago",
    "VPN en plan gratuito",
    "compra dentro de la aplicación"
  ],
  "sourceRevision": 1,
  "sourceHash": "4d35a66b9e27fa8667227ec020bf75cc8b7a754210538fceeb87aada039b6cc8"
}
---
Puedes usar dosya VPN de dos formas: con cualquier plan de pago de dosya o con una suscripción de VPN comprada dentro de la aplicación. El plan gratuito no incluye la VPN.

## Pasos: usa un plan de pago de dosya

Todos los planes de pago de dosya incluyen la VPN sin coste adicional. No hay que activar nada. Inicia sesión en una aplicación de la VPN con la misma cuenta y la fila **Plan** de **Settings** mostrará **VPN included** (VPN incluida).

Si tienes el plan gratuito, mejóralo en la aplicación web, en **Facturación**. La [guía para mejorar el plan](/account/upgrade-storage) explica el proceso de pago. Después de mejorarlo, vuelve a la aplicación de la VPN y selecciona **I've upgraded, check again**. En iPhone, iPad y Mac, el botón se llama **Check again**.

## Pasos: suscríbete en la aplicación

Si solo quieres la VPN, puedes suscribirte dentro de la aplicación en iPhone, iPad, la versión del Mac App Store y Android. La pantalla se titula **Get dosya VPN** y ofrece cuatro duraciones: **1 month**, **3 months**, **6 months** y **12 months** (1, 3, 6 y 12 meses). Todas incluyen la misma VPN. Las duraciones más largas cuestan menos al mes, y la aplicación muestra el precio en tu moneda antes de que confirmes.

Lo que debes saber sobre esta suscripción:

- Te la cobra Apple o Google, y se renueva automáticamente por la misma duración hasta que la canceles.
- Pertenece a la cuenta de dosya con la que tenías la sesión iniciada al comprarla, así que la VPN también funciona en tus otros dispositivos con esa cuenta, incluidos Windows y Linux.
- Solo añade la VPN. Tu almacenamiento de archivos se queda como estaba.

La aplicación de Windows, la de Linux y la de Mac descargada de dosya.dev no tienen pantalla de compra. En ellas, usa un plan de pago de dosya o suscríbete una vez desde un móvil.

## Resultado esperado

Elijas la vía que elijas, la fila **Plan** de **Settings** muestra **VPN included** y **Connect** funciona en la pantalla de inicio.

## No pagues dos veces

Un plan de pago de dosya ya incluye la VPN. Si mejoras tu plan mientras sigue activa una suscripción de VPN del App Store o de Google Play, la suscripción de tienda se seguirá renovando hasta que la canceles tú. En [Gestiona o cancela una suscripción de VPN](/vpn/manage-subscription) se indica dónde.

## Cuándo se acaba el acceso

- **Plan cancelado o cambiado al plan gratuito:** la VPN deja de funcionar cuando acaba el periodo pagado. Un dispositivo que esté conectado en ese momento se desconecta en unos dos minutos.
- **Pago fallido en un plan de dosya:** la VPN queda en pausa de inmediato y la aplicación indica **Your last payment didn't go through**. Actualiza tus datos de pago en **Facturación**, en la aplicación web, y luego selecciona **I've upgraded, check again**. En iPhone, iPad y Mac, el botón se llama **Check again**.
- **Suscripción de tienda cancelada:** la VPN sigue funcionando hasta la fecha que aparece junto a **Ends** en **Settings**.

Tus dispositivos y sus claves siguen en la cuenta mientras el acceso está en pausa, así que no tendrás que volver a configurar nada cuando vuelvas.

## Guías relacionadas

- [Gestiona o cancela una suscripción de VPN](/vpn/manage-subscription)
- [Mejora tu plan o añade almacenamiento](/account/upgrade-storage)
- [Resuelve un fallo de pago o un cargo inesperado](/troubleshooting/billing)
