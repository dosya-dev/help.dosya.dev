---
{
  "articleId": "hc-billing-portal",
  "locale": "es",
  "revision": 1,
  "title": "Abre el portal de gestión de facturación",
  "summary": "Abre el portal de clientes de Stripe desde dosya para gestionar el método de pago guardado o el historial de facturas. Vuelve a Facturación sin cambiar de plan.",
  "category": "account",
  "articleSlug": "billing-portal",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts y apps/api/src/lib/stripe.ts. No se abrió ninguna sesión del portal ni cliente de Stripe de producción durante la verificación.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "portal de facturación de Stripe",
    "gestionar método de pago",
    "facturas de dosya",
    "facturación del almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea1138b8afae486f3a871af2a0d427f81aa89a98152e34dbeee1aaafb2a1a333"
}
---
dosya abre el portal de Stripe para el cliente de facturación vinculado a la cuenta conectada. Úsalo para gestionar el método de pago guardado y el historial de facturas del proveedor. Los cambios de plan y cancelaciones se hacen en **Facturación** de dosya, donde se comprueban el almacenamiento, los extras y las reducciones de plan.

Dos controles crean el mismo tipo de sesión del portal: **Gestionar método de pago** en **Suscripción** y **Abrir portal de Stripe** en la cabecera de **Facturas**. La sesión es temporal y vuelve a `/billing` cuando sales.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-portal-workflow-map-2026-10-14.webp" alt="Flujo de Facturación en dosya: abre el portal de Stripe para gestionar pagos o facturas y vuelve a Facturación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre el portal desde **Facturación** de la cuenta, comprueba los datos del cliente y vuelve a dosya cuando acabes. <a class="workflow-map-full" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión en la cuenta de dosya cuya suscripción quieras gestionar y abre **Facturación**. Cambiar de espacio de trabajo no cambia el cliente de facturación.
2. Revisa el plan, el estado y la fecha de renovación o fin y, si aparece, la marca de tarjeta y sus últimos cuatro dígitos en **Suscripción**.
3. Para gestionar el método de pago, pulsa **Gestionar método de pago**. Para ver el historial de facturas del proveedor, pulsa **Abrir portal de Stripe** sobre **Facturas**.
4. Espera mientras aparece **Abriendo…**. dosya solicita la URL del portal y redirige el navegador.
5. En Stripe, confirma el cliente o correo de facturación y la suscripción antes de cambiar datos de pago o descargar un documento.
6. Completa la acción en Stripe y usa su control de regreso para volver a **Facturación** de dosya.
7. Recarga **Facturación** y comprueba el resumen de tarjeta o las facturas. Los cambios del proveedor pueden tardar un poco en aparecer en los datos de estado que guarda dosya.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Resumen de suscripción de dosya para comprobar cuenta y plan antes de abrir el portal externo de facturación." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Usa el resumen del plan y pago en dosya como referencia antes de entrar en el portal externo de clientes. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Acceso y alcance

El portal exige una sesión autenticada y un ID de cliente de Stripe existente. Las claves de API dan acceso a archivos y no pueden crear sesiones del portal. Los roles del espacio de trabajo no dan acceso al cliente de facturación de otro usuario.

Si la cuenta nunca se ha suscrito, el servidor devuelve **No billing account found. Subscribe to a plan first.** Usa **Elegir un plan** para iniciar una suscripción.

La URL del portal da acceso a quien la posea. No la pegues en mensajes a soporte, capturas ni documentos compartidos. Si caduca un enlace, abre una sesión nueva desde **Facturación**.

## Resolución de problemas

Si dosya muestra un error del portal, sigue en **Facturación**, recarga y reintenta. **Failed to create portal session** significa que no se recibió una URL utilizable. Si Stripe muestra otro cliente, cierra el portal sin cambiar nada, cierra sesión en la cuenta incorrecta de dosya y empieza desde la correcta.

Para cambiar de plan, añadir extras o cancelar, vuelve a dosya. Estas acciones requieren **Cambiar plan**, **Añadir almacenamiento** o **Cancelar suscripción**, en lugar del flujo del método de pago.

## Resultado esperado

El portal muestra el cliente de facturación correcto de dosya. Completas la acción de pago o factura prevista y el navegador vuelve a **Facturación**.

## Guías relacionadas

- [Revisa facturas y pagos](/account/invoices-and-payment)
- [Elige o cambia de plan](/account/choose-plan)
