---
{
  "articleId": "hc-plan-review-pending-downgrade",
  "locale": "es",
  "revision": 1,
  "title": "Revisa una bajada de plan pendiente",
  "summary": "Revisa una bajada confirmada, su efecto inmediato en el almacenamiento y el ajuste proporcional. Corrígela antes de que la cuota vuelva a bloquear subidas.",
  "category": "account",
  "articleSlug": "plan-review-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/subscription.ts y apps/api/src/pages/api/billing/cancel.ts el 14/10/2026. No se cambiaron suscripciones de producción.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "revisar bajada de plan pendiente",
    "cambios de plan y almacenamiento",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "30a56a0c9176cff0cf6a1649e596d3035e0fc04ee0384412939f4dfeed213467"
}
---
dosya no ofrece una cola de bajadas de nivel aplazadas. Elegir un plan inferior con **Cambiar plan** actualiza la suscripción existente. Programar al fin del periodo corresponde a cancelar toda la suscripción.


<figure class="help-screenshot"><a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp" alt="Facturación: sustitución aplicada con Cambiar plan frente a una suscripción Cancelando y su fecha de fin." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Una bajada de nivel muestra Plan actualizado. Cancelar toda la suscripción muestra Cancelando, Acaba el y Reanudar suscripción. <a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre Facturación y comprueba si aparece el nuevo plan o el estado ámbar de cancelación.
2. Para bajar de nivel, revisa el aviso obligatorio: **This replaces your [current] plan ([capacity]) with [new] ([capacity]).** Envía solo tras esa confirmación explícita.
3. Si funciona, revisa **Plan actualizado**, el nuevo plan y el periodo, **Próxima factura** y **Límite total**. Stripe genera ajustes proporcionales por el cambio de elementos.
4. Para cancelar, busca **Cancelando**, **Acaba el [date]** y **Reanudar suscripción**. El almacenamiento de pago se conserva hasta la fecha de fin y 14 días más de gracia.
5. Compara el uso actual con el límite efectivo tras el cambio. Corrige el plan de inmediato si ahora superas la cuota.

Los elementos personalizados de suscripción concedidos por administradores se conservan al cambiar tú el plan. Las cantidades de extras proceden del carrito enviado y pueden cambiar por separado del nivel base.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registro de almacenamiento con el nuevo plan base y Límite total tras aplicarse un nivel inferior." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Compara el uso actual con el límite efectivo tras el cambio. Recupera capacidad cuanto antes si la cuenta supera la cuota. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La interfaz distingue una sustitución de plan ya aplicada de una cancelación programada de toda la suscripción. No hay un estado ambiguo de «bajada pendiente».

Si se activó otro nivel, reabre **Cambiar plan** y recupera el plan previsto. Puede generarse un segundo ajuste proporcional: conserva ambos estados del recibo para contrastarlos.

## Guías relacionadas

- [Cancela o baja de plan](/account/cancel-or-downgrade)
- [Comprueba un cambio de plan](/account/verify-plan-change)
