---
{
  "articleId": "hc-billing-distinguish-receipt-invoice",
  "locale": "es",
  "revision": 1,
  "title": "Distingue un recibo de una factura",
  "summary": "Usa el recibo del proceso de pago de dosya para confirmar el pago y la factura PDF de Stripe para revisar datos fiscales, fechas, estado e importes antes de archivarla.",
  "category": "account",
  "articleSlug": "billing-distinguish-receipt-invoice",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local de apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/receipt.ts y apps/api/src/pages/api/billing/status.ts el 14/10/2026. No se abrieron registros de Stripe de producción.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "distinguir recibo de factura",
    "Facturación, facturas y pagos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "06e76308029297cdfc3abad46f285ccb43d46fa14e29e5923eee69383fa90ad5"
}
---
Tras el proceso de pago de Stripe, dosya muestra dos registros relacionados. **Recibo del pedido · Stripe** confirma la transacción completada. La factura enlazada de Stripe es el documento de facturación que puedes conservar.


<figure class="help-screenshot"><a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp" alt="Recibo del proceso de pago con Pago recibido y Ver factura junto a los datos de la transacción de Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confirma el proceso de pago con el recibo y abre la factura de Stripe para ver el número, la identidad, los impuestos, la moneda y los importes definitivos. <a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la página de compra completada, revisa **Recibo del pedido · Stripe**. Puede mostrar Factura, Fecha, Plan, Importe, Tarjeta, Correo y Almacenamiento.
2. Confirma **Pago recibido**. **Procesando pago** significa que Stripe aún no ha marcado el proceso de pago como pagado. La capacidad aparece al liquidarse el pago.
3. Elige **Ver factura** si hay una URL de factura. Usa ese documento en línea o en PDF si contabilidad necesita el número de factura, la identidad del proveedor y del cliente, los datos fiscales, la moneda, las partidas y el estado formal del pago.
4. Para una transacción anterior, abre **Facturación → Facturas**, compara el periodo y el importe y usa el icono **Descargar PDF**.

El recibo resume la compra en pantalla y puede omitir datos que Stripe no haya devuelto. La lista de Facturación excluye borradores y facturas anuladas, incluye hasta 12 facturas de Stripe y puede anteponer una estimación **upcoming** sin PDF.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Facturación con el plan Free, sin historial de facturas de pago ni recibos de Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Una cuenta Free sin registros de facturación de Stripe no ofrece el PDF de una factura pagada para contabilidad. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Conservas la factura PDF para contabilidad y verificas en el recibo el proceso de pago que la originó. Descargar cualquiera de los documentos no cambia la suscripción ni el almacenamiento asignado.

Si no se pudieron cargar los datos del recibo, abre Facturación y usa la lista de facturas o **Abrir portal de Stripe**. Una estimación futura no prueba el pago. Espera una factura pagada que cubra el periodo completado.

## Guías relacionadas

- [Busca facturas y datos de pago](/account/invoices-and-payment)
- [Localiza un periodo de facturación](/account/billing-locate-invoice-period)
