---
{
  "articleId": "hc-billing-intervals",
  "locale": "es",
  "revision": 4,
  "title": "Compara la facturación mensual y anual",
  "summary": "Compara los carritos Mensual y Anual: total exacto, planes, extras, reglas promocionales y ajuste proporcional estimado de una suscripción existente.",
  "category": "account",
  "articleSlug": "billing-intervals",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "Revisados apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/components/billing/plan-selector.tsx, apps/web/src/lib/billing/cart-math.ts y apps/api/src/lib/billing/cart.ts. La comparación usó solo datos del repositorio. No se envió nada a producción ni a Stripe. La indicación anual se revisó en el código el 2026-11-02 con apps/web/src/components/billing/plan-chooser.tsx y apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "facturación mensual frente a anual",
    "plan anual de dosya",
    "precio de plan de almacenamiento en la nube",
    "intervalo de facturación"
  ],
  "sourceRevision": 8,
  "sourceHash": "9f93dfed1bfc5be5d71ff17494f923d84666c923252439d79c66845cf014a6dc"
}
---
**Mensual** y **Anual** controlan todo el carrito: plan base, extras, promociones y total. Si hay precios anuales, **Anual** muestra en porcentaje cuánto menos cuesta un año para el tamaño elegido: un 16 % en la mayoría de los tamaños y un 22 % en Business. Aun así, compara el total exacto del carrito.

Un plan o extra puede estar disponible solo para un intervalo de facturación. Cambiar de intervalo puede excluir extras no disponibles, invalidar un código limitado a otro periodo o hacer que el plan deje de estar disponible. Lee los mensajes antes de confirmar el cambio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" alt="Selector de planes: totales Mensual y Anual, almacenamiento, extras disponibles y ajuste proporcional estimado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cambia el intervalo con el mismo plan y compara <strong>Total</strong>, <strong>Nuevo almacenamiento</strong> y los avisos de extras o promociones. <a class="workflow-map-full" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** y pulsa **Elegir un plan** o **Cambiar plan**.
2. Elige **Mensual** y el plan que te interesa.
3. Anota el precio de cada elemento, el **Descuento** si aparece, el **Total …/mes**, el almacenamiento total que tendrás y, si ya tienes una suscripción, la línea del ajuste proporcional: **Cargo de hoy (ajuste proporcional)** si el cambio sale más caro o si pasas de Mensual a Anual o al revés, o **Próxima factura estimada (con ajuste proporcional)** si sale más barato.
4. Pulsa **Anual** sin cambiar de plan. Anota **Total …/año** y los datos de las mismas filas.
5. Revisa cada extra. Si no se vende en ese periodo, el selector indica **no está disponible con facturación anual** o **no está disponible con facturación mensual** y excluye el extra.
6. Si el cambio retira un código promocional, vuelve a aplicarlo o revisa sus requisitos.
7. Si ya tienes una suscripción, compara el importe del ajuste proporcional con lo que pagas en cada periodo. Si cambias entre Mensual y Anual, hoy se te cobra el precio del nuevo periodo menos un saldo a favor por la parte no usada del actual, así que ese importe no coincide con el precio anual o mensual habitual.
8. Confirma el cambio solo cuando el intervalo, el almacenamiento y el carrito final correspondan a tu elección.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Resumen del plan antes de abrir el carrito y comparar los precios mensuales y anuales de la suscripción." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Parte del plan actual de Facturación y compara los precios de los intervalos disponibles en el selector. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo hacer una comparación equivalente

Los precios anuales se cobran por año y los mensuales por mes. Divide el total anual entre 12 para obtener el coste mensual medio o multiplica el mensual por 12 para proyectar un año. Los impuestos y los ajustes del proveedor pueden alterar el cargo final. Usa el carrito y el resumen del proceso de pago como referencia definitiva.

Elegir un plan base menor sustituye al actual aunque los extras mantengan alto el total. Debes marcar **Sí, cambiar al plan [plan]** para bajarlo. Los extras y paquetes canjeados se conservan salvo que el selector avise de un extra no disponible en el nuevo intervalo.

## Solución de problemas

Si un plan dice **no está disponible con facturación anual** o mensual, vuelve al intervalo anterior o elige otro. Si se retira un código, el mensaje indica cuál y su periodo permitido. **Invalid billing interval** indica que no se envió ni month ni year.

## Resultado esperado

Puedes explicar el total recurrente exacto, el almacenamiento asignado, los extras, el estado de las promociones y el ajuste proporcional inmediato del intervalo elegido.

## Guías relacionadas

- [Revisa facturas y pagos](/account/invoices-and-payment)
- [Elige o cambia de plan](/account/choose-plan)
