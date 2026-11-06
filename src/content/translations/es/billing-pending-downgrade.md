---
{
  "articleId": "hc-billing-pending-downgrade",
  "locale": "es",
  "revision": 1,
  "title": "Entiende una bajada de plan pendiente",
  "summary": "Entiende el estado Cancelando, confirma la fecha de fin del periodo pagado y los 14 días de gracia de almacenamiento y cuándo se aplican los límites Free.",
  "category": "account",
  "articleSlug": "billing-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/cancel.ts y apps/api/src/pages/api/billing/status.ts. No se crearon sesiones de Stripe, suscripciones de producción ni solicitudes externas.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "bajada de plan pendiente",
    "suscripción de dosya cancelándose",
    "límite de almacenamiento del plan Free",
    "facturación de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "95481dab64a8b1c664e820199f31731ba52dece08cf551acd147488a5dcaefb5"
}
---
En Facturación de dosya, una bajada pendiente es una suscripción programada para finalizar al acabar su periodo pagado actual. Aparece como **Cancelando** y **Acaba el [date]**. El plan y todos los extras de la suscripción siguen activos hasta esa fecha. No es una reducción inmediata.

Tras finalizar el periodo pagado, dosya conserva el límite antiguo durante **14 días de gracia**. Después se aplica el límite Free de **5 GB**. Los archivos no se borran automáticamente. Si el uso supera el límite disponible, se bloquean nuevas subidas hasta reducir el almacenamiento o recuperar capacidad de pago.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" alt="Cancelación en Facturación: fin del plan de pago, 14 días de gracia de almacenamiento y límite del plan Free." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lee primero la fecha indicada junto a <strong>Acaba el</strong>. Prevé después los 14 días de gracia de almacenamiento antes del límite Free. <a class="workflow-map-full" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación** con la cuenta titular de la suscripción. La facturación es de toda la cuenta: cambiar de espacio de trabajo activo no elige otro cliente de facturación.
2. Busca el panel ámbar. Confirma **Acaba el [date]** y la insignia **Cancelando**.
3. Lee la cifra de almacenamiento bajo la fecha de fin y compárala con **Registro de almacenamiento → Límite total** y el uso.
4. Anota la fecha de fin del periodo pagado. Hasta entonces siguen activos el plan, los extras y la capacidad de almacenamiento actuales.
5. Añade 14 días a esa fecha para el plazo de gracia del almacenamiento. Usa la fecha indicada como inicio válido: los intervalos y fechas de renovación varían por cuenta.
6. Para conservar la suscripción, elige **Reanudar suscripción** antes de la fecha de fin. Facturación debería volver a **Activa** y mostrar una fecha de renovación.
7. Para seguir con Free, reduce el uso hasta 5 GB y vacía la papelera si hace falta antes de que termine el periodo de gracia.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Almacenamiento del plan Free para comparar los futuros 5 GB con el uso actual de la cuenta." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>La capacidad Free futura es de <strong>5 GB</strong>. Compárala con el uso de toda la cuenta antes del fin programado de la suscripción. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué se mantiene y qué cambia

La cancelación programada incluye el plan, los extras y los paquetes personalizados de la misma suscripción. No borra archivos guardados. Los paquetes externos canjeados y otras aportaciones de capacidad aparecen por separado en el registro de almacenamiento y pueden continuar según su propio estado.

La página solo muestra **Próxima factura** si hay una factura próxima y no está programada la cancelación. Es normal que no aparezca durante **Cancelando**.

## Resolución de problemas

Si falla **Reanudar suscripción**, aparece el error de facturación devuelto. Recarga Facturación antes de reintentar para que el estado local coincida con el proveedor. Si indica **Sin suscripción**, no hay cancelación a fin de periodo que reanudar.

Si el uso supera el futuro límite, descargar archivos no libera almacenamiento en la nube. Elimina los que no necesites y vacía la papelera, o recupera capacidad de pago antes de intentar nuevas subidas.

## Resultado esperado

Identificas el último día del plan de pago, los 14 días siguientes de gracia de almacenamiento, los futuros 5 GB y si aún puedes reanudar la suscripción.

## Guías relacionadas

- [Revisa facturas y pagos](/account/invoices-and-payment)
- [Elige o cambia de plan](/account/choose-plan)
