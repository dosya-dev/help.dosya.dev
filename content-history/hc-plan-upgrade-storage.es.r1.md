---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "es",
  "revision": 1,
  "title": "Mejora tu plan o añade almacenamiento",
  "summary": "Elige un plan o extras de almacenamiento de 100 GB, 1 TB o 5 TB. Revisa los precios actuales y verifica la capacidad de la cuenta cuando Stripe complete el cambio.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts y apps/api/src/pages/api/billing/subscription.ts el 14/10/2026. No se probó el proceso de pago en producción.",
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
  "sourceRevision": 6,
  "sourceHash": "017bfbc1c727d4894710c777712f82855a2c6f29347227e56c96a48270992604"
}
---
Usa **Cambiar plan** para sustituir el nivel base y **Añadir almacenamiento** para conservarlo y ajustar la capacidad por separado.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Facturación: Cambiar plan, Añadir almacenamiento, cantidades del catálogo actual, revisión Stripe y Límite total sincronizado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige sustituir el nivel base o añadir un extra del catálogo de la base de datos. Autoriza una vez y espera su fila en el registro. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Anota el uso, plan base, extras y **Límite total** de Facturación.
2. Usa **Cambiar plan** para otra capacidad base o límite de funciones. **Añadir almacenamiento** abre el selector exclusivo de extras.
3. Elige el periodo y la cantidad del catálogo actual. Los valores iniciales son `+100 GB`, hasta 50 unidades; `+1 TB`, hasta 20; y `+5 TB`, hasta 10.
4. Revisa el importe de Stripe o el ajuste proporcional de la suscripción existente. Envía una sola vez.
5. Espera **Compra completada** o **Plan actualizado**. Verifica la fila y el total antes de reanudar subidas grandes.

Las definiciones y precios de extras vienen de la base de datos y una caché de cinco minutos, sin alternativas estáticas. Cambiar de plan conserva paquetes personalizados activos. Los extras se sustituyen por las cantidades del carrito enviado. Si el plan elegido es inferior al actual, dosya exige confirmar la bajada por separado.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Error de cuota de almacenamiento si la subida supera la capacidad disponible de la cuenta o del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tras mejorar, reintenta solo si Facturación muestra suficiente Límite total para la subida y cualquier límite del espacio de trabajo. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Facturación muestra el plan base o la cantidad de extras previstos y el límite efectivo de almacenamiento aumenta lo esperado.

Si aún aparece **Añadiendo tu almacenamiento**, espera los ocho reintentos de estado cada 2,5 segundos y usa **Volver a comprobar** si se ofrece. Si pagaste y Facturación no se actualiza, comunícalo con la referencia de factura. No vuelvas a comprar.

## Guías relacionadas

- [Elige un plan](/account/choose-plan)
- [Verifica un cambio de plan](/account/verify-plan-change)
