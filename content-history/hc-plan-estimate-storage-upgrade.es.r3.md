---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "es",
  "revision": 3,
  "title": "Calcula cuánto almacenamiento necesitas antes de ampliar el plan",
  "summary": "Calcula la capacidad según el uso de tus espacios de trabajo, plan base, extras, licencias y recomendaciones antes de elegir un plan o una cantidad de almacenamiento.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Verificado localmente con apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts y apps/api/migrations/0062_billing_v2_seed.sql el 14/10/2026. No se cambió capacidad en producción. Los precios, los tamaños de plan y el fin de la venta de extras de almacenamiento a nuevos clientes se revisaron en el código el 02/11/2026 con apps/api/src/lib/plans.ts y apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "calcular mejora de almacenamiento del plan",
    "detalles de cambios de plan y almacenamiento",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "fed3c3aedea16ecd361ec8657a4d6af2e9270db5b9b1c2c8a0f215e19f6686ca"
}
---
Calcula sobre el uso de todos los espacios de trabajo que posees: Facturación suma el almacenamiento de cada uno para mostrar el uso de la cuenta.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Estimación de capacidad con almacenamiento usado, Límite total, crecimiento previsto y catálogo de Añadir almacenamiento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Resta el límite actual al uso previsto, añade margen disponible y compara los tamaños de plan del catálogo actual. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Anota **[used] usados** y **Límite total** en Facturación. Resta el límite a los bytes usados para calcular el déficit actual.
2. Suma subidas previstas y margen de trabajo al uso actual. Los espacios de trabajo de otras personas cuentan para su propietario, no para tu total.
3. Revisa el registro: plan base, cantidad de cada extra, paquetes canjeados activos y bonificación por recomendaciones.
4. Compara la previsión con el catálogo actual. Las capacidades estáticas son Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB y, después, 4 TB, 6 TB, 8 TB, 10 TB y 20 TB.
5. Si solo falta capacidad, usa **Cambiar plan** y elige el tamaño más pequeño que cubra la previsión y tu margen. Los extras de almacenamiento ya no se venden a nuevos clientes. Si ya tienes uno, se mantiene en tu cuenta.

El selector usa gigabytes binarios: 1 GB = 1.073.741.824 bytes. El catálogo mostrado determina disponibilidad y precios. Deja margen disponible para subidas activas y retención de copias de seguridad. Evita elegir un total igual al valor redondeado de hoy.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose de almacenamiento: plan base, cantidades de extras, paquetes canjeados, recomendaciones y total efectivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Revisa cada componente del registro antes de calcular la capacidad extra para todos los espacios de trabajo de la cuenta. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El plan y los extras superan el uso propio actual y previsto, con un margen documentado que evita superar la cuota de inmediato.

Si la suma de filas difiere brevemente de **Límite total**, usa ese total como límite efectivo y recarga tras la sincronización. Verifica aparte los límites de cada espacio de trabajo.

## Guías relacionadas

- [Elige un plan](/account/choose-plan)
- [Revisa el proceso de pago de una mejora](/account/plan-review-upgrade-checkout)
