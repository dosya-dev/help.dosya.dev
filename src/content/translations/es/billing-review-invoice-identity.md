---
{
  "articleId": "hc-billing-review-invoice-identity",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los datos de facturación de una factura",
  "summary": "Comprueba el cliente, la dirección de facturación, los datos fiscales, la moneda y el número en la factura de Stripe antes de guardarla para contabilidad o reembolso.",
  "category": "account",
  "articleSlug": "billing-review-invoice-identity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local de apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts y apps/api/src/pages/api/billing/portal.ts el 14/10/2026. No se abrieron facturas de producción.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "revisar identidad de facturación en factura",
    "Facturas y datos de pago",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f5d6389f6b5f2f83efc38e6c71a3dcb3f55fa4cc1f1193dea20eaace40487e7"
}
---
Revisa los datos de facturación en la factura de Stripe. La lista de Facturación de dosya muestra el periodo, el importe y el estado, sin dirección del cliente ni datos fiscales.


<figure class="help-screenshot"><a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp" alt="De Facturación y Descargar PDF a los campos de cliente, dirección, impuestos, moneda y número de factura de Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abre el documento definitivo de Stripe y verifica la identidad del cliente y los datos fiscales antes de archivarlo para contabilidad. <a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación → Facturas** y descarga el PDF del periodo correcto, o usa **Ver factura** tras completar el proceso de pago.
2. Comprueba el número, la fecha de emisión o pago, la moneda, el nombre, el correo y la dirección de facturación del cliente y cualquier identificador fiscal que muestre Stripe.
3. Compara la descripción y la cantidad del plan o extra con **Registro de almacenamiento** de dosya. Confirma el importe frente a la fila de Facturación.
4. Usa la tarjeta enmascarada solo como pista adicional. dosya muestra la marca y los cuatro últimos dígitos si Stripe devuelve una tarjeta predeterminada.
5. Si los datos de identidad son incorrectos, anota el número y contacta con soporte de facturación antes de la próxima factura. Este proceso permite acceder a métodos de pago y facturas, pero no ofrece un editor de datos de facturación.

Cambiar datos del portal no reescribe automáticamente una factura ya definitiva. Conserva el registro original y el corregido que exija tu contabilidad y pregunta a soporte de facturación por correcciones de facturas anteriores.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Facturación del plan Free sin dirección del cliente ni datos fiscales en la interfaz de dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Esta página de dosya no muestra la identidad de la factura. Compruébala en la factura de Stripe alojada o descargada. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La factura identifica al cliente y la transacción previstos. Puedes archivarla y vincularla claramente al periodo de suscripción de dosya. Revisarla no cambia la cuenta.

Si no hay icono PDF, la fila puede ser **upcoming** o Stripe no devolvió `invoice_pdf`. Abre el portal para ver la factura alojada o espera a que la estimación sea definitiva.

## Guías relacionadas

- [Distingue recibos y facturas](/account/billing-distinguish-receipt-invoice)
- [Actualiza un método de pago](/account/billing-update-payment-method)
