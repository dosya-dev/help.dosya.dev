---
{
  "articleId": "hc-billing-apply-coupon",
  "locale": "es",
  "revision": 2,
  "title": "Aplica una promoción o un cupón",
  "summary": "Valida el código promocional según el periodo elegido y los canjes disponibles. Comprueba la duración, la fila Descuento y el total final antes de comprar.",
  "category": "account",
  "articleSlug": "billing-apply-coupon",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "Revisión de apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/coupon/validate.ts, apps/api/src/lib/billing/promo-interval.ts y apps/api/src/lib/billing/promo-seats.ts. No se canjeó un código real ni se hicieron consultas de producción o Stripe.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "aplicar código promocional de dosya",
    "cupón de almacenamiento en la nube",
    "descuento de facturación",
    "código promocional anual"
  ],
  "sourceRevision": 7,
  "sourceHash": "a92a1437342e368bce0badbac3e060a8976732c66c8616d7093bae4b113dcf5d"
}
---
Se valida el código para el carrito **Mensual** o **Anual** activo antes del pago o cambio de suscripción. Si es válido, aparece **Código [CODE] aplicado**, se añade **Descuento** y se recalcula **Total**. Validarlo no cobra a la cuenta ni consume el código.

Puede haber límites por periodo, caducidad, activación, canjes totales, duración del descuento, moneda o productos. El servidor valida de nuevo al enviar el proceso de pago o cambio de suscripción. No te fíes de un descuento calculado a mano.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" alt="Selector de planes: elegir el periodo, aplicar Código promocional y comprobar Descuento y Total." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige el periodo antes de aplicar el código y verifica su duración y el total recalculado del carrito. <a class="workflow-map-full" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** y elige **Elegir un plan** o **Cambiar plan**.
2. Elige primero **Mensual** o **Anual**. Los códigos con restricción de periodo se evalúan según esa opción.
3. Elige el plan y los extras para que el carrito refleje la compra prevista.
4. Introduce el código en **Código promocional** y elige **Aplicar**.
5. Lee el aviso. El descuento de un uso dice **solo se aplica al primer pago**. Una promoción recurrente indica durante cuántos meses se aplica.
6. Confirma que aparece **Descuento** en verde y que **Total** muestra el periodo `/mo` o `/yr` previsto.
7. Si ya tienes una suscripción, revisa también la línea del ajuste proporcional: **Cargo de hoy (ajuste proporcional)** si el cambio sale más caro, o **Próxima factura estimada (con ajuste proporcional)** si sale más barato. El descuento de la promoción y el ajuste proporcional se calculan por separado.
8. Continúa solo si el resumen del proceso de pago o cambio sigue mostrando el plan, el periodo, el almacenamiento y el importe descontado previstos.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Vista de planes para elegir la suscripción de almacenamiento prevista antes de aplicar una promoción." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Identifica primero el plan de destino. El cupón cambia las condiciones de precio, sin cambiar por su cuenta el plan de almacenamiento elegido. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Errores y límites

- **Enter a promo code**: el campo enviado quedó vacío al quitar espacios exteriores.
- **That promo code is invalid or expired**: código desconocido o no disponible.
- **This code is for yearly billing only.**, o su equivalente mensual: el carrito usa otro periodo.
- **This code cannot be used with this billing period.**: la lista de periodos permitidos no incluye el elegido.
- **This code has no seats left.**: los canjes de Stripe y los manuales registrados alcanzaron el máximo de la campaña.
- **Too many promo code attempts. Try again in [n] minutes.**: bloqueo de cuenta por adivinar repetidamente códigos desconocidos. El límite por IP permite hasta 30 consultas por minuto.

Cambiar de Anual a Mensual, o al revés, quita automáticamente un código limitado al otro periodo y explica por qué. Aplica otro código válido o vuelve al periodo admitido.

## Resultado esperado

El código sigue asociado al periodo elegido, su duración está clara y las filas Descuento y Total coinciden antes de pagar o cambiar la suscripción.

## Guías relacionadas

- [Revisa facturas y pagos](/account/invoices-and-payment)
- [Elige o cambia un plan](/account/choose-plan)
