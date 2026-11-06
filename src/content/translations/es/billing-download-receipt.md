---
{
  "articleId": "hc-billing-download-receipt",
  "locale": "es",
  "revision": 1,
  "title": "Descarga un recibo de pago",
  "summary": "Descarga el PDF de la factura de Stripe de un pago completado y compara periodo, importe y estado con la fila de dosya correspondiente antes de guardarlo.",
  "category": "account",
  "articleSlug": "billing-download-receipt",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado y contrastado localmente con apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts y apps/web/src/pages/checkout-success.tsx. No se obtuvieron facturas de Stripe ni de cuentas de producción.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "descargar recibo de pago",
    "PDF de factura de Stripe",
    "factura de dosya",
    "recibo de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "97dfe2b1bb491d6fea248fea1d2257a33e73938101bdfa34cbc3699ccda8c11e"
}
---
La tarjeta **Facturas** obtiene las **12** facturas más recientes de Stripe de la cuenta con sesión iniciada y omite borradores y anuladas. Cada fila restante muestra inicio y fin del periodo, importe, estado e icono de descarga si Stripe facilitó una URL de PDF.

Una fila **upcoming** es una previsión sin enlace PDF. Usa una completada, normalmente marcada **paid**, si necesitas un documento de pago. El archivo descargado es el PDF de factura del proveedor. dosya no genera ni modifica su contenido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" alt="Tarjeta Facturas: elegir un periodo pagado y abrir la descarga del PDF disponible de Stripe." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige una fila completada con icono de descarga. La estimación <strong>upcoming</strong> no genera un recibo PDF. <a class="workflow-map-full" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** con la cuenta que hizo el pago.
2. Baja a **Facturas** y busca la fila cuyo periodo e importe coincidan con el cargo.
3. Comprueba el estado. No uses **upcoming** como prueba de pago.
4. Si hay una URL de PDF, elige el icono cuyo texto de ayuda es **Descargar PDF**. Se abre en otra pestaña o sigue la preferencia del navegador para descargar PDF.
5. Guarda el PDF en un lugar autorizado si contiene datos de facturación.
6. Compáralo con la fila de dosya: fechas del periodo, importe cobrado, moneda del documento, estado y datos del cliente facturado deben corresponder al pago previsto.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Plan de facturación de dosya para identificar la cuenta y suscripción antes de elegir una factura completada." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Confirma la suscripción en Facturación antes de buscar su factura completada. El acceso a facturas pertenece a la cuenta con sesión iniciada, no a un rol del espacio de trabajo. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si falta el icono PDF

dosya deja vacío el espacio del icono si Stripe no facilita una URL `invoice_pdf`. Es normal en la estimación **upcoming** generada. Los borradores y facturas anuladas se omiten por completo.

Elige **Abrir portal de Stripe** en la cabecera de **Facturas** para revisar el historial de facturas del proveedor. Es también la alternativa admitida si existe el pago completado, pero falta su enlace PDF en dosya.

La confirmación del proceso de pago puede mostrar importe, moneda, número de factura, hora del pago, correo de facturación y marca y cuatro últimas cifras de la tarjeta, si Stripe los devuelve. Son datos de confirmación. El documento que puedes guardar sigue siendo el PDF o la factura alojada en Stripe.

## Resolución de problemas

Si Facturación indica **No se pudo cargar la información de facturación.**, confirma el correo y recarga. La consulta al proveedor tiene un máximo de 10 segundos. Un fallo temporal puede dejar vacía la lista sin alterar la suscripción.

Si aparece otro cliente o importe, detente y vuelve a dosya sin editar datos del proveedor. Comprueba la cuenta con sesión iniciada: Facturación no cambia al cambiar el espacio de trabajo activo.

## Resultado esperado

Tienes el PDF del pago completado previsto. Periodo, importe, estado, moneda y datos del cliente coinciden con el registro de facturación.

## Guías relacionadas

- [Revisa facturas y pagos](/account/invoices-and-payment)
- [Elige o cambia de plan](/account/choose-plan)
