---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "es",
  "revision": 1,
  "title": "Cancela o reduce el plan sin perder de vista tus archivos",
  "summary": "Programa la cancelación o confirma un plan menor. Conoce el ajuste proporcional y sus efectos en el almacenamiento para actuar antes de que vuelvan a pausarse las subidas.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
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
  "sourceRevision": 6,
  "sourceHash": "962e14e231a155be0772ac8f64f875acc4038b1ca7759e45e8b6850e9f670170"
}
---
Cancelar y pasar a un plan menor son operaciones distintas. **Cancelar suscripción** programa el fin de todos los elementos de la suscripción. **Cambiar plan** envía al instante otra selección con ajustes proporcionales de Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Decisión de facturación: Cancelar suscripción al final del periodo o Cambiar plan con actualización inmediata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La cancelación muestra **Cancelando** y la fecha de fin. Confirmar un plan menor sustituye el activo mediante la actualización de la suscripción. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Facturación**, compara el uso de tus espacios de trabajo con **Límite total** y la capacidad del plan de destino.
2. Para detener la renovación, pulsa **Cancelar suscripción**, lee **¿Cancelar suscripción?** y confirma. **Mantener suscripción** cierra el diálogo sin cambiar la facturación.
3. El plan y todos los extras siguen activos hasta la fecha de fin mostrada. Después, el límite anterior se conserva durante 14 días de gracia antes de aplicar los 5 GB del plan gratuito.
4. Para elegir un plan de pago menor, pulsa **Cambiar plan**. dosya exige una segunda confirmación que detalla qué plan y capacidad actuales se sustituirán y cuáles serán los nuevos.
5. Tras cualquiera de las acciones, recarga **Facturación**. La cancelación muestra **Cancelando**, **Acaba el [date]** y **Reanudar suscripción**. Un cambio de plan abre la página de éxito y el recibo.

Nunca se eliminan archivos automáticamente por cancelar o superar la cuota. Si el uso supera el límite efectivo, se pausan las subidas en todos tus espacios de trabajo hasta que liberes espacio o recuperes capacidad.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registro de almacenamiento y Límite total para comparar el uso propio con la capacidad que quedará tras cancelar o reducir el plan." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Anota cada aportación de capacidad y el total en negrita antes de elegir una asignación menor que pueda pausar futuras subidas. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La suscripción tiene una cancelación reversible al final del periodo o refleja el plan menor confirmado. Puedes seguir consultando los archivos existentes según sus permisos habituales.

Pulsa **Reanudar suscripción** antes de la fecha de fin para deshacer la cancelación. Si elegiste un plan menor por error, vuelve a **Cambiar plan** y elige el previsto. Corregirlo puede generar otro ajuste proporcional de Stripe.

## Guías relacionadas

- [Prepara una cuenta que supera la cuota](/account/plan-prepare-over-quota)
- [Revisa una reducción de plan pendiente](/account/plan-review-pending-downgrade)
