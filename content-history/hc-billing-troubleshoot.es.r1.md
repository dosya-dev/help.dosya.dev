---
{
  "articleId": "hc-billing-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un fallo de pago o un cargo inesperado",
  "summary": "Contrasta la suscripción, el registro de almacenamiento, la próxima factura y el estado del pago antes de repetir el proceso de pago o comunicar en privado un cargo inesperado.",
  "category": "troubleshooting",
  "articleSlug": "billing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de código del 2026-10-14: apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts, apps/api/src/pages/api/billing/checkout.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/receipt.ts, apps/api/src/lib/billing/cart.ts, apps/api/src/lib/billing/sync-items.ts. No se probó en producción el comportamiento de «Resuelve un fallo de pago o un cargo inesperado». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade",
    "hc-contact-support"
  ],
  "keywords": [
    "fallo de pago",
    "factura inesperada",
    "error de facturación",
    "cargo duplicado",
    "proceso de pago pendiente",
    "problema con la suscripción",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "f030d88340ee3545b152277156cdbcf2fb81550d6e73537cc6eada13c5ceb1dc"
}
---
Facturación separa el estado de suscripción, el almacenamiento asignado, la próxima factura y las facturas emitidas. Contrasta esos registros antes de reintentar un proceso de pago o comunicar un cargo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-workflow-map-2026-10-14.webp" alt="Cuatro paneles: estado de carga de Facturación, Registro de almacenamiento, Próxima factura frente a Facturas y consulta a soporte con referencias seguras." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Identifica el almacenamiento o la factura afectados en los registros de Facturación antes de actualizar los datos de pago o contactar con soporte privado. <a class="workflow-map-full" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación**. Si aparece **No se pudo cargar la información de facturación.**, recarga una vez y anota la hora. No deduzcas que la suscripción ha desaparecido.
2. Revisa **Suscripción**, su estado, periodo, fecha de cancelación y **Límite total**. **Límite superado** indica que las subidas están pausadas en todos los espacios de trabajo. No que se hayan eliminado archivos.
3. Contrasta las líneas de **Registro de almacenamiento**: plan base, extras de suscripción o almacenamiento personalizado, paquetes activos de licencias externas y **Bonificación por recomendaciones**. Una línea puede tardar unos segundos en reflejar el último cambio.
4. Compara **Próxima factura** con la lista de **Facturas**. El historial incluye como máximo 12 facturas que no sean borradores ni estén anuladas. Que falten datos de la próxima factura no prueba que no vaya a haber un cargo.
5. Si la tarjeta requiere atención, elige **Gestionar método de pago** y espera mientras indique **Abriendo…**. Resuelve allí una suscripción con pago vencido. Se rechaza iniciar otro proceso de pago para evitar un segundo intento de suscripción.
6. Si los registros no coinciden, contacta con soporte privado e indica el ID de factura, el importe, la fecha, el estado mostrado, el cambio esperado y solo la marca y los últimos cuatro dígitos de la tarjeta. No facilites el número completo ni la URL privada del portal.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Almacenamiento de dosya: plan y aportaciones de almacenamiento adicional por separado." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Comprueba en el registro de Facturación el origen de cada asignación de almacenamiento antes de interpretar el total como un cargo inesperado. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El problema queda acotado a carga de página, retraso del almacenamiento asignado, factura próxima o emitida, suscripción impagada o error del portal del proveedor, con un registro seguro para resolverlo.

Iniciar un proceso de pago con una suscripción activa devuelve **You already have an active subscription. Use 'Update subscription' to change it.** Con un pago vencido, devuelve **Your subscription has an unpaid invoice. Fix the payment via 'Manage billing' instead of starting a new subscription.**

El retorno antiguo del proceso de pago con `?success` sincroniza y comprueba de nuevo tras unos 2,5 segundos. Ese plazo no garantiza que todos los cambios del proveedor queden reflejados en 2,5 segundos.

## Guías relacionadas

- [Busca facturas y datos de pago](/account/invoices-and-payment)
- [Mejora el plan o añade almacenamiento](/account/upgrade-storage)
- [Cancela o cambia a un plan inferior](/account/cancel-or-downgrade)
- [Contacta con soporte privado](/troubleshooting/contact-support)
