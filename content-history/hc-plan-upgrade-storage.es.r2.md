---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "es",
  "revision": 2,
  "title": "Mejora tu plan o añade almacenamiento",
  "summary": "Elige un tamaño de plan mayor, hasta 20 TB. Revisa los precios actuales y verifica la capacidad de la cuenta cuando Stripe complete el cambio. Los extras de almacenamiento ya no se venden.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Verificado localmente con apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts y apps/api/src/pages/api/billing/subscription.ts el 14/10/2026. No se probó el proceso de pago en producción. Los precios, los tamaños de plan y el fin de la venta de extras de almacenamiento a nuevos clientes se revisaron en el código el 02/11/2026 con apps/api/src/lib/plans.ts y apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "mejorar plan",
    "añadir almacenamiento",
    "extra de almacenamiento",
    "proceso de pago de facturación",
    "aumentar cuota",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "a3fb3d0842e6f2aaaf225e091521d998361152a76925be8b6f7ad2b90bd69de3"
}
---
Usa **Cambiar plan** y elige un tamaño mayor, hasta 20 TB, cuando necesites más espacio. Los extras de almacenamiento ya no se venden a nuevos clientes. Si ya pagas uno, se mantiene en tu cuenta y se factura como hasta ahora.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Facturación: Cambiar plan, Añadir almacenamiento, cantidades del catálogo actual, revisión Stripe y Límite total sincronizado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige el tamaño de plan mayor. Autoriza una vez y espera su fila en el registro. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Anota el uso, plan base, extras y **Límite total** de Facturación.
2. Usa **Cambiar plan** para otra capacidad base o límite de funciones. **Añadir almacenamiento** ya no muestra extras de almacenamiento.
3. Elige el periodo y el tamaño del catálogo actual. Los tamaños van de 100 GB, 500 GB, 1 TB y 2 TB a 4 TB, 6 TB, 8 TB, 10 TB y 20 TB.
4. Revisa el importe de Stripe o el ajuste proporcional de la suscripción existente. Envía una sola vez.
5. Espera **Compra completada** o **Plan actualizado**. Verifica la fila y el total antes de reanudar subidas grandes.

El selector muestra el catálogo de planes y los precios actuales. Cambiar de plan conserva paquetes personalizados activos. Si el plan elegido es inferior al actual, dosya exige confirmar la bajada por separado.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Error de cuota de almacenamiento si la subida supera la capacidad disponible de la cuenta o del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tras mejorar, reintenta solo si Facturación muestra suficiente Límite total para la subida y cualquier límite del espacio de trabajo. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Facturación muestra el plan base previsto y el límite efectivo de almacenamiento aumenta lo esperado.

Si aún aparece **Añadiendo tu almacenamiento**, espera los ocho reintentos de estado cada 2,5 segundos y usa **Volver a comprobar** si se ofrece. Si pagaste y Facturación no se actualiza, comunícalo con la referencia de factura. No vuelvas a comprar.

## Guías relacionadas

- [Elige un plan](/account/choose-plan)
- [Verifica un cambio de plan](/account/verify-plan-change)
