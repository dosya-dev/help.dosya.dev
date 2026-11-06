---
{
  "articleId": "hc-billing-update-payment-method",
  "locale": "es",
  "revision": 1,
  "title": "Actualiza el método de pago en el portal de facturación",
  "summary": "Abre el portal protegido de Stripe desde Facturación de dosya, cambia el método de pago de la suscripción y comprueba la tarjeta con dígitos ocultos al volver.",
  "category": "account",
  "articleSlug": "billing-update-payment-method",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts y apps/api/src/pages/api/billing/receipt.ts el 14/10/2026. No se probó el portal de Stripe en producción.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "actualizar método de pago de facturación",
    "datos de facturas y pagos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8df5b2aa3595271ad3faa50607c1ff290ea8af93ad2984c120963c79e94bb76b"
}
---
Los datos de pago se gestionan en el portal de clientes de Stripe. dosya solo crea la sesión del portal para una cuenta con sesión iniciada que ya tenga un registro de cliente de Stripe.


<figure class="help-screenshot"><a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp" alt="Controles de facturación: Gestionar método de pago, autenticación de Stripe y tarjeta actualizada con dígitos ocultos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elige Gestionar método de pago, termina el cambio en Stripe y confirma la nueva marca y las cuatro últimas cifras al volver. <a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** y comprueba el plan, fecha de renovación y marca y cuatro últimas cifras de la tarjeta mostrada.
2. Elige **Gestionar método de pago**. El botón cambia a **Abriendo…** mientras dosya pide una URL de portal de corta duración.
3. En Stripe, añade o cambia el método de pago y establécelo como predeterminado para la suscripción cuando se pida. Completa la autenticación de Stripe si la exige el banco.
4. Usa la acción de retorno del portal para volver a Facturación de dosya. Recarga y comprueba la fila de tarjeta con dígitos ocultos.

El mismo portal se abre desde **Abrir portal de Stripe**, sobre Facturas. dosya configura el cambio y la cancelación de planes en sus propios flujos protegidos. Usa **Cambiar plan** o **Cancelar suscripción** en Facturación para esas acciones.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Estado del plan Free cuando no hay cliente de Stripe o método de pago de suscripción que gestionar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Una cuenta en este estado no puede gestionar métodos de pago hasta que tenga un cliente de facturación en Stripe. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Stripe guarda el nuevo método y dosya muestra después su marca y sus cuatro últimas cifras. La interfaz de dosya no muestra números de tarjeta completos.

**No billing account found. Subscribe to a plan first.** indica que no hay cliente de Stripe que gestionar. **Failed to create portal session** indica que no se devolvió una URL de portal válida. Recarga Facturación antes de reintentar. Si falta la fila de tarjeta, Stripe puede no haber devuelto una tarjeta predeterminada aunque exista la suscripción.

## Guías relacionadas

- [Busca facturas y datos de pago](/account/invoices-and-payment)
- [Revisa la identidad de la factura](/account/billing-review-invoice-identity)
