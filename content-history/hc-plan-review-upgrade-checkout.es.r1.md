---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "es",
  "revision": 1,
  "title": "Revisa una ampliación de almacenamiento antes de pagar",
  "summary": "Revisa el plan, periodo, unidades de extras, promoción y total actualizado de Stripe antes de autorizar y pagar una ampliación de almacenamiento.",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local con apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/pages/api/billing/preview.ts, apps/api/src/pages/api/billing/checkout.ts y apps/api/src/pages/api/billing/subscription.ts el 14/10/2026. No se probó el proceso de pago en producción.",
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
  "sourceRevision": 5,
  "sourceHash": "b80c5570e316bbd9a23948f42e0679f0e3f1ff15b46f031bee7a4d29b0081a27"
}
---
Revisa el carrito antes de salir de dosya hacia Stripe, sobre todo cuando el almacenamiento del plan y el extra de 100 GB aparecen juntos.


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="Carrito de ampliación: plan, periodo, unidades del extra de 100 GB, resultado de la promoción y total actualizado de Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba las unidades del carrito y el ajuste proporcional o importe del proceso de pago antes de salir de dosya para autorizar la compra de almacenamiento. <a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación**. Elige **Cambiar plan** para sustituir el plan base o **Añadir almacenamiento** para mantener ocultas las tarjetas de planes.
2. Confirma el plan, el periodo mensual o anual y las unidades de cada extra. Esta guía usa la opción inicial `+100 GB`, que permite hasta 50 unidades. El catálogo vigente puede ofrecer otras de mayor capacidad.
3. Aplica una promoción solo tras revisar su importe o porcentaje, duración, restricción de periodo y disponibilidad. El servidor vuelve a validarla.
4. Compara el importe actualizado del proceso de pago y la capacidad resultante con el uso actual. Si ya tienes suscripción, revisa la estimación del ajuste proporcional en lugar de esperar un cargo de un nuevo proceso de pago.
5. Continúa una sola vez. Mantén abierta la pestaña de Stripe durante la autenticación y el regreso a dosya.

Prevalece el catálogo que carga el selector. Las capacidades de reserva actuales van de 100 GB de Starter a 2 TB de Business. Los precios activos y la disponibilidad pueden cambiarse en el servidor.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose del almacenamiento para comparar la capacidad actual con el total previsto tras el proceso de pago revisado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El plan base y las unidades de extras previstos deben cuadrar con este registro cuando Stripe finalice y dosya se sincronice. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La compra autorizada contiene el plan, periodo y cantidad de almacenamiento previstos. El navegador vuelve a dosya con un estado de éxito, sin un segundo proceso de pago.

Un rechazo del servidor que nombra el plan anterior y el nuevo protege ante una reducción de plan. No es un fallo de ampliación. Si la promoción no es válida, quita el código o elige un periodo compatible antes de volver a enviarlo.

## Guías relacionadas

- [Calcula el almacenamiento necesario](/account/plan-estimate-storage-upgrade)
- [Comprueba el cambio completado](/account/verify-plan-change)
