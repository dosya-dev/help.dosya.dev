---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "es",
  "revision": 1,
  "title": "Calcula cuánto almacenamiento necesitas antes de mejorar",
  "summary": "Calcula la capacidad según el uso de tus espacios de trabajo, plan base, extras, licencias y recomendaciones antes de elegir un plan o una cantidad de almacenamiento.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts y apps/api/migrations/0062_billing_v2_seed.sql el 14/10/2026. No se cambió capacidad en producción.",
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
  "sourceRevision": 5,
  "sourceHash": "fff1a24f275138e466698ba8a290ff23d38e51dd203f11c47665bb46590d895c"
}
---
Calcula sobre el uso de todos los espacios de trabajo que posees: Facturación suma el almacenamiento de cada uno para mostrar el uso de la cuenta.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Estimación de capacidad con almacenamiento usado, Límite total, crecimiento previsto y catálogo de Añadir almacenamiento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Resta el límite actual al uso previsto, añade margen disponible y prueba las opciones actuales de 100 GB, 1 TB y 5 TB. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Anota **[used] usados** y **Límite total** en Facturación. Resta el límite a los bytes usados para calcular el déficit actual.
2. Suma subidas previstas y margen de trabajo al uso actual. Los espacios de trabajo de otras personas cuentan para su propietario, no para tu total.
3. Revisa el registro: plan base, cantidad de cada extra, paquetes canjeados activos y bonificación por recomendaciones.
4. Compara la previsión con el catálogo actual. Las capacidades estáticas son Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB y Business 2 TB.
5. Si solo falta capacidad, compara **Añadir almacenamiento**. El catálogo inicial define `+100 GB`, hasta 50 unidades; `+1 TB`, hasta 20; y `+5 TB`, hasta 10. Usa **Cambiar plan** para cambiar funciones del plan o almacenamiento base.

El selector usa gigabytes binarios: 1 GB = 1.073.741.824 bytes. Los extras activos vienen de la base de datos con caché de cinco minutos. El catálogo mostrado determina disponibilidad y precios, sin alternativas estáticas. Deja margen disponible para subidas activas y retención de copias de seguridad. Evita elegir un total igual al valor redondeado de hoy.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose de almacenamiento: plan base, cantidades de extras, paquetes canjeados, recomendaciones y total efectivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Revisa cada componente del registro antes de calcular la capacidad extra para todos los espacios de trabajo de la cuenta. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El plan y los extras superan el uso propio actual y previsto, con un margen documentado que evita superar la cuota de inmediato.

Si la suma de filas difiere brevemente de **Límite total**, usa ese total como límite efectivo y recarga tras la sincronización. Verifica aparte los límites de cada espacio de trabajo.

## Guías relacionadas

- [Elige un plan](/account/choose-plan)
- [Revisa el proceso de pago de una mejora](/account/plan-review-upgrade-checkout)
