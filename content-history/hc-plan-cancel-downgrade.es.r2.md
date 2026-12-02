---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "es",
  "revision": 2,
  "title": "Cancela o reduce el plan sin perder de vista tus archivos",
  "summary": "Programa la cancelación o confirma un plan menor. Conoce el ajuste proporcional y sus efectos en el almacenamiento para actuar antes de que vuelvan a pausarse las subidas.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificado en local con apps/web/src/components/billing/cancel-dialog.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/cancel.ts, apps/api/src/pages/api/billing/subscription.ts y apps/api/src/pages/api/billing/cron.ts el 2026-10-14. No se cambió la facturación en producción.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "cancelar suscripción",
    "reducir plan",
    "fecha de fin de facturación",
    "superar límite de almacenamiento",
    "reanudar suscripción",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "929bc3a82636a0bc3235e4b9cff8924884e78bf023604412553512d5a96b7f04"
}
---
Cancelar y pasar a un plan menor son operaciones distintas. **Cancelar suscripción** programa el fin de todos los elementos de la suscripción. **Cambiar plan** aplica al instante el nuevo plan, con el ajuste proporcional de Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Decisión de facturación: Cancelar suscripción al final del periodo o Cambiar plan con actualización inmediata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La cancelación muestra Cancelando y una fecha de fin; un plan inferior confirmado sustituye al plan activo mediante el flujo de actualización de la suscripción. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Facturación**, compara el uso de los espacios de trabajo de los que eres propietario con el **Límite total** y con la capacidad del plan de destino.
2. Para detener la renovación, pulsa **Cancelar suscripción**, revisa el diálogo **¿Cancelar suscripción?** y confirma. **Mantener suscripción** cierra el diálogo sin cambiar la facturación.
3. El plan y todos los extras siguen activos hasta la fecha de fin mostrada. Después, el límite anterior se conserva durante 14 días de gracia antes de que se apliquen los 5 GB del plan gratuito.
4. Para elegir un plan de pago menor, pulsa **Cambiar plan**. dosya pide una segunda confirmación que indica el plan y la capacidad actuales que se sustituirán y cuáles serán los nuevos.
5. Después de cualquiera de las dos, recarga **Facturación**. Si has cancelado, verás **Cancelando**, **Acaba el [date]** y **Reanudar suscripción**. Si has cambiado de plan, se abren la página de éxito y el recibo.

Nunca se eliminan archivos automáticamente por cancelar o superar la cuota. Si el uso supera el límite efectivo, se pausan las subidas en todos los espacios de trabajo de los que eres propietario hasta que liberes espacio o recuperes capacidad.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registro de almacenamiento y Límite total para comparar el uso propio con la capacidad que quedará tras cancelar o reducir el plan." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Antes de elegir una capacidad menor que podría pausar las próximas subidas, anota cada aportación de capacidad y el total en negrita. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La suscripción queda cancelada al final del periodo, algo que aún puedes deshacer, o pasa al plan menor confirmado. Puedes seguir consultando tus archivos con los permisos de siempre.

Pulsa **Reanudar suscripción** antes de la fecha de fin para deshacer la cancelación. Si elegiste un plan menor por error, vuelve a **Cambiar plan** y elige el previsto. Corregirlo puede generar otro ajuste proporcional de Stripe.

¿Compraste tu plan en el App Store o Google Play? Cancélalo allí, como explica la guía para [gestionar un plan de tienda](/account/store-plan-manage). Para saber qué pasa con tus archivos cuando termina un plan, lee [qué pasa con una cuenta inactiva o con un plan que termina](/account/inactive-account-ended-plan).

## Guías relacionadas

- [Prepara una cuenta que supera la cuota](/account/plan-prepare-over-quota)
- [Revisa una reducción de plan pendiente](/account/plan-review-pending-downgrade)
