---
{
  "articleId": "hc-plan-choose",
  "locale": "es",
  "revision": 1,
  "title": "Elige un plan para el almacenamiento que necesitas",
  "summary": "Compara capacidades, precios y límites operativos actuales de dosya. Elige el periodo de facturación con el catálogo vigente antes del proceso de pago.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local con apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts y apps/api/src/lib/addons.ts el 2026-10-14. No se probaron el catálogo ni el proceso de pago de producción.",
  "related": [
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade"
  ],
  "keywords": [
    "elegir plan",
    "plan de almacenamiento",
    "plan de facturación",
    "margen disponible de almacenamiento",
    "comparar planes",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "4d68ecc389eb481623b34ab46dbb4e0328229ad767a8c39f18d36582fea52960"
}
---
Usa el selector actual: dosya carga los planes y precios activos del catálogo de facturación. Las capacidades estáticas de respaldo son Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB y Business 2 TB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Selector de planes con tarjetas activas, periodo mensual o anual, almacenamiento incluido y revisión del carrito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Compara las tarjetas de planes actuales y los límites operativos. Revisa el periodo elegido y el importe antes de autorizar el pago en Stripe. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** y revisa el uso de tus espacios de trabajo y **Límite total**.
2. Pulsa **Elegir un plan** si no tienes suscripción o **Cambiar plan** si la tienes. Compara las tarjetas y el almacenamiento incluido.
3. Cambia entre mensual y anual solo si el elemento del catálogo admite ese periodo. El carrito lo aplica tanto al plan como a los extras.
4. Además del almacenamiento, ten en cuenta los límites operativos de cada plan. Los valores de respaldo actuales permiten 1/3/10/25/sin límite de sitios WordPress, de Free a Business. Los máximos de conservación de copias son 7/30/90/180/365 días.
5. Revisa el carrito, el resultado de la promoción y el importe actualizado antes de ir a Stripe o actualizar una suscripción existente.

Los precios mensuales de respaldo actuales son 3,99 $ Starter, 9,99 $ Plus, 19,99 $ Pro y 39,99 $ Business. Los anuales son 39,90 $, 99,90 $, 199,90 $ y 399,90 $. Prevalece el selector: los administradores pueden cambiar los valores activos del catálogo.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose de almacenamiento: plan base, extras, crédito por recomendaciones y Límite total para planificar la capacidad." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa el registro para calcular la capacidad base que debe aportar el plan nuevo tras contar todas las contribuciones por separado. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El plan elegido cubre el uso actual y el crecimiento previsto. El proceso de pago detalla el periodo y el cargo antes de autorizar el pago.

Un plan por debajo del uso actual no elimina datos, pero la cuenta que supera el límite no admite nuevas subidas. Usa **Añadir almacenamiento** si quieres conservar las funciones base.

## Guías relacionadas

- [Calcula el almacenamiento antes de ampliar](/account/plan-estimate-storage-upgrade)
- [Amplía el plan o añade almacenamiento](/account/upgrade-storage)
