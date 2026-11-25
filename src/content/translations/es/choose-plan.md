---
{
  "articleId": "hc-plan-choose",
  "locale": "es",
  "revision": 3,
  "title": "Elige un plan para el almacenamiento que necesitas",
  "summary": "Compara capacidades, precios y límites operativos actuales de dosya. Elige el periodo de facturación con el catálogo vigente antes del proceso de pago.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Verificado en local con apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts y apps/api/src/lib/addons.ts el 2026-10-14. No se probaron el catálogo ni el proceso de pago de producción. Los precios, los tamaños de plan y el fin de la venta de extras de almacenamiento a nuevos clientes se revisaron en el código el 2026-11-02 con apps/api/src/lib/plans.ts y apps/api/migrations/0495_pricing_2026_11.sql.",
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
  "sourceRevision": 7,
  "sourceHash": "e8874c33cafacf0f33ddd6f60e57b3b260b9594ddb5d28a10a244d6eea68885d"
}
---
Usa el selector actual: dosya carga los planes y precios activos del catálogo de facturación. Las capacidades predefinidas que se usan como alternativa son Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB y, después, 4 TB, 6 TB, 8 TB, 10 TB y 20 TB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Selector de planes con tarjetas activas, periodo mensual o anual, almacenamiento incluido y revisión del carrito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Compara las tarjetas de planes actuales y los límites operativos. Revisa el periodo elegido y el importe antes de autorizar el pago en Stripe. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** y revisa el uso de tus espacios de trabajo y **Límite total**.
2. Pulsa **Elegir un plan** si no tienes suscripción o **Cambiar plan** si la tienes. Compara las tarjetas y el almacenamiento incluido.
3. Cambia entre mensual y anual solo si el elemento del catálogo admite ese periodo. El carrito lo aplica tanto al plan como a los extras.
4. Además del almacenamiento, ten en cuenta los límites operativos de cada plan. Los valores predefinidos que se usan como alternativa establecen estos límites para sitios WordPress, de Free a Business: 1/3/10/25/sin límite. Los máximos de conservación de copias son 7/30/90/180/365 días. Los tamaños de 4 TB a 20 TB tienen los mismos límites que Business.
5. Revisa el carrito, el resultado de la promoción y el importe actualizado antes de ir a Stripe o actualizar una suscripción existente.

Los precios mensuales predefinidos que se usan como alternativa son 1,49 $ para Starter, 2,49 $ para Plus, 4,49 $ para Pro, 6,99 $ para Business, 12,99 $ para 4 TB, 19,49 $ para 6 TB, 25,99 $ para 8 TB, 32,49 $ para 10 TB y 64,99 $ para 20 TB. Los anuales son 14,99 $, 24,99 $, 44,99 $, 64,99 $, 129,99 $, 194,99 $, 259,99 $, 324,99 $ y 649,99 $. En la UE se cobra en euros: 1,49 €, 2,49 €, 3,99 €, 6,49 €, 11,99 €, 17,99 €, 23,99 €, 29,99 € y 59,99 € al mes, o 14,99 €, 24,99 €, 39,99 €, 59,99 €, 119,99 €, 179,99 €, 239,99 €, 299,99 € y 599,99 € al año. La facturación anual ahorra un 16 % frente al pago mensual, y un 22 % en Business. Las suscripciones existentes pasan al nuevo precio, más bajo, en su próxima renovación, sin ajuste proporcional. Prevalece el selector: los administradores pueden cambiar los valores activos del catálogo.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose de almacenamiento: plan base, extras, crédito por recomendaciones y Límite total para planificar la capacidad." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa el registro para calcular la capacidad base que debe aportar el plan nuevo tras contar todas las contribuciones por separado. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El plan elegido cubre el uso actual y el crecimiento previsto. El proceso de pago detalla el periodo y el cargo antes de autorizar el pago.

Un plan por debajo del uso actual no elimina datos, pero la cuenta que supera el límite no admite nuevas subidas. Los extras de almacenamiento ya no se venden a nuevos clientes, así que elige un tamaño mayor si necesitas más espacio.

## Guías relacionadas

- [Calcula el almacenamiento antes de ampliar](/account/plan-estimate-storage-upgrade)
- [Amplía el plan o añade almacenamiento](/account/upgrade-storage)
