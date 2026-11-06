---
{
  "articleId": "hc-billing-locate-invoice-period",
  "locale": "es",
  "revision": 1,
  "title": "Localiza una factura por periodo de facturación",
  "summary": "Relaciona un cargo de dosya con su periodo, importe y estado de Stripe. Descarga el PDF correcto del historial de 12 facturas.",
  "category": "account",
  "articleSlug": "billing-locate-invoice-period",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local con apps/web/src/pages/billing.tsx y apps/api/src/pages/api/billing/status.ts el 2026-10-14: límite de 12 facturas, filtro de estados, PDF, próxima factura y espera máxima de 10 segundos. No se abrieron registros de Stripe de producción.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "localizar factura por periodo",
    "detalles de facturas y pagos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d4fcd4b2d14a9d3458feeaaddfb8ed2eef57569454528ffc5103e199337d3806"
}
---
La tarjeta **Facturas** de **Facturación** muestra los periodos de Stripe con el formato fecha inicial **hasta el** fecha final, el importe, el estado y, si Stripe lo facilita, el PDF.


<figure class="help-screenshot"><a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp" alt="Lista de Facturas con fechas del periodo, importe, estado y Descargar PDF para un registro finalizado de Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba el periodo e importe del cargo antes de pulsar **Descargar PDF** en la factura finalizada correcta. <a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** en la cuenta titular de la suscripción. Los roles del espacio de trabajo no dan acceso a la facturación de otra persona.
2. Anota la fecha del cargo, importe, moneda y referencia del extracto de tarjeta que estás comprobando.
3. En **Facturas**, compara el periodo y el importe. La API pide como máximo 12 facturas y quita los registros de borrador y anulados.
4. No elijas **upcoming** para un cargo anterior. Es una estimación sin PDF que puede cambiar antes de que Stripe la finalice.
5. Abre **Descargar PDF** en la fila finalizada correspondiente. Comprueba el número de factura y el estado paid/open en el documento de Stripe.

El importe de la lista es `amount_paid` de Stripe o, si falta, `amount_due`. No se reconstruye con el precio actual del catálogo. Es relevante para descuentos, precios antiguos, impuestos, abonos y ajustes proporcionales.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Facturación del plan gratuito para detectar que la cuenta conectada no tiene filas de facturas disponibles." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Si aparece este plan Free en vez del historial esperado, comprueba que has abierto **Facturación** en la cuenta titular de la suscripción. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El PDF guardado cubre el periodo previsto y cuadra con el cargo de la cuenta. Abrirlo o descargarlo es de solo lectura.

Si el periodo es anterior a los 12 registros visibles, pulsa **Abrir portal de Stripe** y usa el historial más amplio de Stripe. **Aún no hay facturas** indica que la API no devolvió entradas disponibles. Comprueba la cuenta conectada antes de contactar con soporte de facturación.

## Guías relacionadas

- [Revisa la identidad de la factura](/account/billing-review-invoice-identity)
- [Comprueba que la factura cuadre con el plan](/account/billing-reconcile-invoice-plan)
