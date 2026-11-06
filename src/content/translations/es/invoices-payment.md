---
{
  "articleId": "hc-billing-invoices",
  "locale": "es",
  "revision": 1,
  "title": "Busca facturas y actualiza los datos de pago",
  "summary": "Busca facturas recientes y próximas de Stripe, descarga los PDF disponibles con seguridad, revisa la tarjeta del cargo y abre el portal para cambiar el pago.",
  "category": "account",
  "articleSlug": "invoices-and-payment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts y apps/api/src/pages/api/billing/receipt.ts el 14/10/2026. No se abrieron registros de Stripe de producción.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot",
    "hc-profile-settings",
    "hc-contact-support"
  ],
  "keywords": [
    "factura de facturación",
    "descargar factura",
    "método de pago",
    "portal Stripe",
    "próxima factura",
    "datos de facturación",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "908f13a7f23c41f98bdc6166d585f50e924fb75ec3d8c0a03e5e11daaf35e8e5"
}
---
Facturación reúne la suscripción activa, la indicación de tarjeta predeterminada, las facturas recientes y los enlaces al portal protegido de Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" alt="Facturación: Suscripción, Próxima factura, Facturas, Abrir portal de Stripe y Gestionar método de pago." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reúne la estimación de la suscripción actual, facturas recientes finalizadas y accesos seguros a las herramientas de facturación de Stripe. <a class="workflow-map-full" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** y consulta el precio, el periodo, la fecha de renovación o fin, el estado y los datos parcialmente ocultos de la tarjeta en **Suscripción**, si aparecen.
2. Si no estás cancelando, revisa **Próxima factura de [amount] el [date]**. Es una estimación de Stripe y puede cambiar.
3. En **Facturas**, comprueba periodo, importe y estado. dosya pide 12 facturas a Stripe, excluye borradores y anuladas y ofrece **Descargar PDF** solo si Stripe devuelve una URL de PDF.
4. Abre **Abrir portal de Stripe** para ver los registros de Stripe o **Gestionar método de pago** para sustituir la tarjeta predeterminada.
5. Vuelve a Facturación y recarga antes de dar por actualizada una tarjeta o finalizada una factura.

El acceso a Facturación depende de la cuenta con sesión, no del rol en un espacio de trabajo. Se rechaza la autenticación con clave de API. La URL del portal es una credencial de acceso: no la compartas ni la pegues en mensajes de soporte.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Cuenta gratuita sin suscripción, tarjeta predeterminada, próximo cargo ni filas de facturas descargables." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ver este estado al buscar un cargo de pago suele indicar que has abierto otra cuenta. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La factura prevista se descarga desde Stripe. El próximo importe se trata como estimación. Los cambios de método de pago se ven en la marca de la tarjeta y sus últimos cuatro dígitos.

**No se pudo cargar la información de facturación.** indica que falló la petición de estado. Si solo falla la consulta de facturas, el resto puede cargar con el historial vacío. Prueba el portal de Stripe antes de concluir que no hay facturas.

## Guías relacionadas

- [Localiza el periodo de una factura](/account/billing-locate-invoice-period)
- [Actualiza un método de pago](/account/billing-update-payment-method)
