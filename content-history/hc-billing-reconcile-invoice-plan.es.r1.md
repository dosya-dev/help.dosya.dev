---
{
  "articleId": "hc-billing-reconcile-invoice-plan",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba que la factura cuadre con el plan activo",
  "summary": "Compara el elemento de suscripción cobrado, el periodo, el registro de almacenamiento y los ajustes proporcionales con la factura del mismo periodo.",
  "category": "account",
  "articleSlug": "billing-reconcile-invoice-plan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local con apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts y apps/api/src/pages/api/billing/receipt.ts el 2026-10-14. No se abrieron registros de Stripe de producción.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "cuadrar factura y plan",
    "detalles de facturas y pagos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "73337a0d33d10f0d7e7badaa07e3cfae53c9629880019f40a28aeefddf9f9f77"
}
---
Compara la factura con el estado de la suscripción que la generó. El catálogo público actual puede diferir de un cargo antiguo, promocional o con ajuste proporcional.


<figure class="help-screenshot"><a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp" alt="Comprobación de facturación: valores de Suscripción y Registro de almacenamiento, periodo de factura y ajuste proporcional correspondiente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Compara el periodo de suscripción y el registro con cada línea de factura, descuento, impuesto, abono y ajuste proporcional de ese periodo. <a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** y anota el precio de **Suscripción**, el periodo `/mo` o `/yr`, el nombre del plan, la fecha de renovación y los datos parcialmente ocultos de la tarjeta.
2. En **Registro de almacenamiento**, anota la fila del plan base, cada extra y paquete canjeado activo y la **Bonificación por recomendaciones**. **Límite total**, en negrita, es el máximo efectivo de la cuenta.
3. Elige la factura cuyo periodo mostrado incluya el cargo. Descarga el PDF y compara descripciones, unidades, descuentos, impuestos, abonos y total final.
4. Si cambiaste de plan, revisa las filas **Próxima factura** y **Fecha de factura** del recibo del proceso de pago. Los cambios de suscripciones existentes usan ajustes proporcionales de Stripe. Pueden aparecer en la próxima factura en vez de generar un cargo inmediato.
5. Si el importe unitario del elemento del plan, copiado de Stripe, difiere del precio actual del catálogo, prevalece el primero.

Se suma el uso de tus espacios de trabajo en toda la cuenta. Los extras, licencias activas y crédito por recomendaciones se añaden al plan base. Una línea de factura no explica por sí sola todos los bytes de **Límite total**.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Vista del plan gratuito sin suscripción como referencia para comparar el plan de pago y los registros de facturas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Esta referencia no tiene un elemento de suscripción de pago. Un cargo aquí apunta a otra cuenta o a un registro de Stripe sin correspondencia. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada línea facturada tiene una explicación por elemento de suscripción, ajuste proporcional, impuesto o descuento. El registro de **Facturación** explica la asignación de almacenamiento resultante.

Si el registro y el total difieren brevemente, recarga tras unos segundos. La interfaz da prioridad explícita a **Límite total**. Conserva el número de factura y la referencia del proceso de pago antes de informar de una diferencia sin explicación.

## Guías relacionadas

- [Localiza el periodo de una factura](/account/billing-locate-invoice-period)
- [Comprueba un cambio de plan](/account/verify-plan-change)
