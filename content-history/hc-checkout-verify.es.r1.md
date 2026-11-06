---
{
  "articleId": "hc-checkout-verify",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba el cambio de plan o almacenamiento tras pagar",
  "summary": "Comprueba la compra de plan o almacenamiento en la página de éxito, el recibo y el registro de Facturación sin iniciar un proceso de pago duplicado.",
  "category": "account",
  "articleSlug": "verify-plan-change",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local con apps/web/src/pages/checkout-success.tsx, apps/web/src/lib/checkout-return.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/status.ts y apps/api/src/pages/api/billing/receipt.ts el 2026-10-14. No se probó el proceso de pago en producción.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot",
    "hc-storage-usage"
  ],
  "keywords": [
    "proceso de pago completado",
    "comprobar ampliación",
    "almacenamiento pendiente",
    "sincronización de facturación",
    "recibo de compra",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a772641e252eb3a05420c05ce21c9299bd2f1ddb0c4315f1e5d9cc838a12be9"
}
---
La pantalla de éxito del proceso de pago sincroniza Stripe de inmediato y distingue el recibo de compra de la capacidad que corresponde a la cuenta y que aplica **Facturación**.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" alt="Página de éxito: Compra completada o Plan actualizado, detalles del recibo de Stripe, sincronización y comprobación en Facturación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Compara la insignia de éxito, el recibo, el periodo del plan y la capacidad con **Facturación** antes de dar por aplicado todo el proceso de pago. <a class="workflow-map-full" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma la insignia **Compra completada** tras el proceso de pago o **Plan actualizado** tras cambiar la suscripción en la aplicación.
2. Revisa la cifra de capacidad, la barra de almacenamiento total, el nombre del plan y la etiqueta mensual o anual.
3. En **Recibo del pedido · Stripe** o **Cambio de plan · Stripe**, compara los detalles de factura o próxima factura, importe, tarjeta, correo y almacenamiento.
4. Si Stripe indica que está sin pagar, aparece **Procesando pago**. Espera a que se confirmen el pago y el almacenamiento.
5. Abre **Facturación** y confirma el estado, registro de almacenamiento, **Límite total** y factura correspondiente. No inicies otro pago mientras la sincronización esté pendiente.

La pantalla sincroniza una vez de inmediato. Si la suscripción no aparece, la pantalla comprueba el estado cada 2,5 segundos, hasta ocho reintentos. Una URL de éxito escrita a mano o antigua sin sesión del proceso de pago válida ni marca de cambio reciente redirige a **Facturación**.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Error de cuota de almacenamiento para la última comprobación tras aparecer la capacidad comprada en Límite total." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Reintenta la operación bloqueada con el límite nuevo. Otro rechazo por cuota puede indicar un límite aparte del espacio de trabajo. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El recibo, el estado de la suscripción y la capacidad efectiva cuadran. Puedes reintentar con el nuevo límite las operaciones antes bloqueadas por cuota.

Si no se carga el recibo, **Facturación** sigue dando acceso a las facturas. Si se agotan los reintentos, sincroniza desde la página o recarga **Facturación**. Conserva el número de factura de Stripe para soporte.

## Guías relacionadas

- [Comprueba el almacenamiento tras ampliar](/account/plan-verify-storage-upgrade)
- [Busca facturas y detalles de pago](/account/invoices-and-payment)
