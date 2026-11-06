---
{
  "articleId": "hc-plan-verify-storage-upgrade",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba el almacenamiento tras una ampliación",
  "summary": "Confirma la ampliación con el estado final, registro de almacenamiento, límite total, periodo de suscripción y recibo de Stripe antes de reintentar subidas.",
  "category": "account",
  "articleSlug": "plan-verify-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/status.ts y apps/api/src/pages/api/billing/receipt.ts el 14/10/2026. No se probó el proceso de pago en producción.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "comprobar almacenamiento tras mejorar el plan",
    "cambios de plan y almacenamiento",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9aa88eeb5cf53cce6527a9214bca752accb86a8965c941f2d0635f65342ac0a5"
}
---
Comprueba la capacidad en Facturación cuando Stripe confirme el pago. La confirmación de compra por sí sola no prueba que se haya sincronizado la capacidad de la cuenta.


<figure class="help-screenshot"><a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp" alt="Confirmación con Compra completada o Plan actualizado antes de que Facturación muestre la nueva capacidad de almacenamiento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Espera a la sincronización y compara la franja de capacidad de la confirmación con la nueva fila del registro y Límite total en Facturación. <a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Espera a que aparezca **Compra completada** o **Plan actualizado** en la confirmación.
2. Confirma la cantidad añadida y el total de la franja de capacidad. Lee el plan, el periodo y las filas del recibo.
3. La página sincroniza la facturación de inmediato. Mientras no aparezca la suscripción, la página reintenta hasta ocho veces cada 2,5 segundos.
4. Abre Facturación y comprueba la nueva fila del plan base o extra en **Registro de almacenamiento** y **Límite total** en negrita.
5. Compara el importe del recibo, número de factura si lo hay, tarjeta con dígitos ocultos y correo de facturación. Reintenta una subida bloqueada solo cuando aparezca el nuevo límite.

Una licencia o recomendación activa puede hacer que el total supere el producto comprado. Los límites de cada espacio de trabajo aún pueden impedir subir aunque haya capacidad suficiente en la cuenta.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose de almacenamiento con el plan base o extra comprado, licencias, recomendaciones y el total resultante." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Este registro permite comprobar la capacidad efectiva antes de reintentar una subida que falló por cuota. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La confirmación y Facturación coinciden en plan, periodo y almacenamiento total. La factura o recibo identifica la operación que causó el cambio.

Si se agotan las consultas de estado, usa el control para reintentar o vuelve a Facturación y recarga. Si sigue **Procesando pago**, espera a Stripe en lugar de iniciar otro proceso de pago.

## Guías relacionadas

- [Revisa el proceso de pago de una mejora](/account/plan-review-upgrade-checkout)
- [Comprueba que la factura corresponde al plan](/account/billing-reconcile-invoice-plan)
