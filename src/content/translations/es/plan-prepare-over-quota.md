---
{
  "articleId": "hc-plan-prepare-over-quota",
  "locale": "es",
  "revision": 1,
  "title": "Prepara un cambio de plan si la cuenta supera la cuota",
  "summary": "Si tu cuenta supera el futuro límite, calcula cuánto falta y decide si añadir capacidad o liberar espacio. Protege los archivos existentes para no perder datos.",
  "category": "account",
  "articleSlug": "plan-prepare-over-quota",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/subscription.ts y apps/api/src/pages/api/billing/cron.ts el 14/10/2026. No se cambió ninguna cuota en producción.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "preparar cambio de plan al superar la cuota",
    "cambios de plan y almacenamiento",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "0713a3cb32a893b2bad856473413d98aad122e5796da1c726bc82c4e3829f5e3"
}
---
El aviso de límite superado en Facturación indica que el uso de tus espacios de trabajo supera el límite efectivo de almacenamiento de la cuenta. dosya pausa las subidas en todos los espacios, sin borrar los archivos guardados.


<figure class="help-screenshot"><a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp" alt="Aviso Límite superado con almacenamiento usado, límite actual, exceso y acciones Añadir almacenamiento y Liberar espacio." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Resuelve el exceso indicado añadiendo capacidad o reduciendo los archivos contabilizados. Espera a que el almacenamiento usado quede dentro de Límite total. <a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Lee el almacenamiento usado, el límite y la cifra **[size] de exceso** del aviso.
2. Elige entre **Añadir almacenamiento** y **Liberar espacio**. Añade capacidad para cubrir el exceso y la próxima subida prevista. Liberar espacio debe reducir los bytes contabilizados en tus espacios de trabajo por debajo del límite.
3. Antes de bajar de plan o de que caduque un paquete, calcula el futuro límite: plan base de destino más extras que sigan activos.
4. Termina o detén las subidas activas antes de cambiar la facturación. Conserva los originales locales hasta confirmar el nuevo límite.
5. Tras liberar espacio o comprar, recarga Facturación y espera a que el uso no supere **Límite total** antes de probar una subida pequeña.

Cancelar conserva el almacenamiento de pago hasta el fin del periodo y durante 14 días más de gracia. Una bajada de plan confirmada puede aplicarse mediante el flujo de actualización de suscripción y generar ajustes proporcionales. No supongas que ese cambio de nivel incluye el periodo de gracia de una cancelación.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose de almacenamiento para prever qué filas de plan, extra, licencia y recomendación siguen tras el cambio." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Calcula el futuro límite con las aportaciones que sigan activas para evitar que las subidas queden pausadas tras cambiar la facturación. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El estado rojo **Límite superado** desaparece al aumentar la capacidad o reducir los datos contabilizados. Los archivos en la nube se conservan durante toda la restricción.

Si las subidas siguen pausadas, comprueba los límites del espacio de trabajo y el permiso del rol para subir, además del total de la cuenta. Evita duplicar el proceso de pago mientras se sincroniza Stripe.

## Guías relacionadas

- [Cancela o baja de plan](/account/cancel-or-downgrade)
- [Comprueba una mejora de almacenamiento](/account/plan-verify-storage-upgrade)
