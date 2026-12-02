---
{
  "articleId": "hc-store-plan-manage",
  "locale": "es",
  "revision": 2,
  "title": "Gestiona un plan comprado en el App Store o Google Play",
  "summary": "Cambia o cancela un plan de almacenamiento de dosya facturado por Apple o Google, o pide su reembolso, y comprueba cómo aparece en la página Facturación de la web.",
  "category": "account",
  "articleSlug": "store-plan-manage",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/web/src/pages/billing.tsx, apps/web/src/pages/billing.store.test.tsx, apps/web/src/components/billing/store-plan-card.tsx, apps/web/src/components/billing/store-conflict-card.tsx, apps/web/src/i18n/messages/en.json, apps/mobile/app/upgrade.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/delete-account.tsx, apps/mobile/src/i18n/messages/en.json, apps/api/src/lib/billing/store/guards.ts, apps/api/src/lib/billing/store/eligibility.ts, apps/api/src/lib/billing/store/status.ts, apps/api/src/lib/billing/store/conflicts.ts, apps/api/src/lib/billing/provider-entitlement.ts y apps/api/src/lib/email/billing-templates.ts. Para esta guía no se hizo ninguna compra, cancelación ni reembolso reales.",
  "related": [
    "hc-store-plan-buy-restore",
    "hc-plan-cancel-downgrade",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "cancelar suscripción del App Store",
    "cancelar suscripción de Google Play",
    "reembolso de suscripción en la aplicación",
    "gestionado en el App Store",
    "facturación de la tienda",
    "pasar a la facturación web"
  ],
  "sourceRevision": 2,
  "sourceHash": "50518d7e689a407c9b1b5bb1cbd5fdec1f5126cf7c1c50951e15d88b462010e1"
}
---
Un plan que compraste dentro de la aplicación móvil de dosya lo factura Apple o Google, no nosotros. Esa tienda gestiona el pago, la renovación y el reembolso. Esta guía indica dónde se hace cada cosa. Si pagas el plan en un navegador, usa la [guía para cancelar o reducir el plan](/account/cancel-or-downgrade).

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" alt="Cuatro paneles: encontrar un plan facturado por la tienda, abrir Manage subscription, cancelar en la tienda y pedir reembolsos a la tienda." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apple o Google facturan el plan, así que las cancelaciones, los reembolsos y los problemas con la tarjeta se resuelven en la tienda. <a class="workflow-map-full" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Dónde encontrar tu plan

**En la aplicación.** Abre la pestaña **Ajustes**. Si la tienda factura tu plan, aparece la fila **Manage subscription**, que abre la página de suscripciones de la tienda.

**En la web.** Abre **Facturación**. La tarjeta del plan lleva el título **Managed in App Store** o **Managed in Google Play**. Muestra:

- el nombre del plan y su tamaño de almacenamiento
- **Renews on** con la fecha del próximo cobro, o **Ends on** si la renovación está desactivada
- un enlace **Manage in App Store** o **Manage in Google Play**

Debajo de la tarjeta sigues viendo el registro de almacenamiento y la barra de uso. Los precios, las facturas, **Cambiar plan**, **Cancelar suscripción** y **Solicitar reembolso** quedan ocultos. De todo eso se encarga la tienda.

## Pasos: cancelar en iPhone o iPad

1. En dosya, abre **Ajustes** y toca **Manage subscription**. También puedes ir a la app **Ajustes** del iPhone, tocar tu nombre y después **Suscripciones**.
2. Elige la suscripción de dosya y toca **Cancelar suscripción**.

## Pasos: cancelar en Android

1. En dosya, abre **Ajustes** y toca **Manage subscription**. Google Play se abre en la suscripción de dosya.
2. Toca **Cancelar suscripción** y sigue las indicaciones de Google.

## Resultado esperado

Conservas el espacio hasta la fecha que ya pagaste. En **Facturación**, en la web, la tarjeta muestra entonces **Ends on** con esa fecha. Pasada esa fecha, la cuenta vuelve al plan Free con 5 GB.

No se borra nada cuando termina un plan. Si tienes más de 5 GB guardados, las subidas se detienen hasta que liberes espacio o vuelvas a comprar un plan. Lee [cómo preparar una cuenta que supera la cuota](/account/plan-prepare-over-quota) antes de la fecha de fin.

Desinstalar la aplicación no detiene los cobros. Eliminar tu cuenta de dosya tampoco. La pantalla de eliminación te avisa: **Cancel your App Store subscription first, or it keeps renewing after the account is gone.**

## Cambiar a un tamaño mayor o menor

Mientras haya una suscripción de tienda en curso, no puedes cambiar de tamaño desde la aplicación. Si ya tienes una suscripción en esta tienda, **Get more space** muestra **Manage subscription** en lugar de los tamaños.

- En iPhone o iPad, abre la página de suscripciones de Apple desde **Manage subscription**. Apple muestra ahí los demás tamaños de almacenamiento de dosya. Apple decide cuándo empieza el cambio y cómo se trata la diferencia de precio.
- En Android, Google Play no permite cambiar entre tamaños de dosya. Escríbenos y te ayudaremos a pasar al tamaño que necesitas.

## Reembolsos

El reembolso de 14 días de la web no cubre las compras hechas en las tiendas. Pídeselo a la tienda que te cobró:

- Apple: ve a reportaproblem.apple.com y elige el cobro de dosya.
- Google: abre tu historial de pedidos de Google Play o la página de ayuda de reembolsos de Google.

Si Apple o Google reembolsan la compra, tu plan termina en cuanto la tienda nos informa del reembolso.

## Problemas con el pago

Si la tienda no puede cobrar en tu tarjeta, lo sigue intentando durante un tiempo breve. Mientras tanto, **Facturación** en la web muestra **Payment problem: update your payment method in App Store by** y una fecha (o Google Play). Tu espacio sigue funcionando hasta entonces. Actualiza la tarjeta en tu cuenta de Apple o de Google, no en dosya.

## Pasar de la facturación de la tienda a la facturación web

No puedes pagar de las dos formas a la vez. Mientras un plan de tienda está activo, **Facturación** en la web no te deja empezar un plan web. Para cambiar:

1. Cancela la suscripción de la tienda como se indica arriba.
2. Espera a que pase su fecha **Ends on**.
3. Abre **Facturación** en la web y selecciona **Elegir un plan**.

La regla también se aplica al revés. Si pagas en la web, la aplicación dice **Your plan is managed on the web.** y no ofrece precios.

## Si se te cobra dos veces

En casos poco frecuentes, una cuenta acaba con un plan web y un plan de tienda a la vez. **Facturación** muestra entonces **Two subscriptions on this account** o **Two subscriptions are active**, con los dos planes uno junto al otro. Mientras los dos están activos, el plan web aporta tu espacio y su tarjeta conserva **Cancelar suscripción**.

- Si el plan web llegó después, lo cancelamos y reembolsamos su último pago. Te avisamos por correo.
- Si el plan de tienda llegó después, te enviamos un correo con los pasos para cancelarlo. Solo Apple o Google pueden reembolsarlo.

## Planes familiares

El plan familiar es un plan web. Cuando la tienda factura tu plan, **Facturación** no muestra la tarjeta del plan familiar. Para compartir espacio con tu familia, pasa antes a la facturación web y después sigue la [guía del plan familiar](/account/family-plan).

## Guías relacionadas

- [Compra o restaura un plan de almacenamiento en la aplicación móvil](/account/store-plan-buy-restore)
- [Cancela o reduce el plan sin perder de vista tus archivos](/account/cancel-or-downgrade)
- [Solicita un reembolso y conoce sus consecuencias](/account/request-refund)
