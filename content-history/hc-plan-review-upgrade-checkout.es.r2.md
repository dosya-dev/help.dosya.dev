---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "es",
  "revision": 2,
  "title": "Revisa una ampliación de almacenamiento antes de pagar",
  "summary": "Revisa el plan, periodo, unidades de extras, promoción y total actualizado de Stripe antes de autorizar y pagar una ampliación de almacenamiento.",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Verificado en local con apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/pages/api/billing/preview.ts, apps/api/src/pages/api/billing/checkout.ts y apps/api/src/pages/api/billing/subscription.ts el 14/10/2026. No se probó el proceso de pago en producción. Los precios, los tamaños de plan y el fin de la venta de extras de almacenamiento a nuevos clientes se revisaron en el código el 02/11/2026 con apps/api/src/lib/plans.ts y apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "revisar ampliación antes del proceso de pago",
    "detalles de cambios de plan y almacenamiento",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "290e15be94901d721d0151b2e67788e506f1e811418f05b3f7f49593502b0699"
}
---
Revisa el carrito antes de salir de dosya hacia Stripe, sobre todo el tamaño del plan, el periodo y las filas de extras.


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="Carrito de ampliación: plan, periodo, unidades del extra de 100 GB, resultado de la promoción y total actualizado de Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba las unidades del carrito y el ajuste proporcional o importe del proceso de pago antes de salir de dosya para autorizar la compra de almacenamiento. <a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** y elige **Cambiar plan**. Ahora el espacio adicional se obtiene con un tamaño de plan mayor, porque los extras de almacenamiento ya no se venden a nuevos clientes.
2. Confirma el plan, el periodo mensual o anual y las unidades de cada extra. Los tamaños llegan hasta 20 TB.
3. Aplica una promoción solo tras revisar su importe o porcentaje, duración, restricción de periodo y disponibilidad. El servidor vuelve a validarla.
4. Compara el importe actualizado del proceso de pago y la capacidad resultante con el uso actual. Si ya tienes suscripción, revisa la estimación del ajuste proporcional en lugar de esperar un cargo de un nuevo proceso de pago.
5. Continúa una sola vez. Mantén abierta la pestaña de Stripe durante la autenticación y el regreso a dosya.

Prevalece el catálogo que carga el selector. Las capacidades de reserva actuales van de 100 GB de Starter a 20 TB. Los precios activos y la disponibilidad pueden cambiarse en el servidor.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose del almacenamiento para comparar la capacidad actual con el total previsto tras el proceso de pago revisado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El plan base y las unidades de extras previstos deben cuadrar con este registro cuando Stripe finalice y dosya se sincronice. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La compra autorizada contiene el plan, periodo y cantidad de almacenamiento previstos. El navegador vuelve a dosya con un estado de éxito, sin un segundo proceso de pago.

Un rechazo del servidor que nombra el plan anterior y el nuevo protege ante una reducción de plan. No es un fallo de ampliación. Si la promoción no es válida, quita el código o elige un periodo compatible antes de volver a enviarlo.

## Guías relacionadas

- [Calcula el almacenamiento necesario](/account/plan-estimate-storage-upgrade)
- [Comprueba el cambio completado](/account/verify-plan-change)
