---
{
  "articleId": "hc-webhook-redeliver-event",
  "locale": "es",
  "revision": 1,
  "title": "Reenvía un evento de webhook fallido",
  "summary": "Pon en cola otro envío de un evento de webhook guardado. Distingue su nuevo ID de envío del ID de evento conservado y verifica el resultado del receptor.",
  "category": "developers",
  "articleSlug": "webhook-redeliver-event",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts. No se probó en producción «Reenvía un evento de webhook fallido». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "reenviar evento de webhook",
    "gestión de puntos de conexión de webhooks",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "4928fb85a9322b276ba9f50063f1aae54a3022025aa1d1d060ba745c8d3d96f3"
}
---
El reenvío manual crea otro registro de intento para el evento guardado. Copia los datos del evento sin cambios y su ID, asigna otro ID de envío e inicia un nuevo ciclo normal de reintentos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" alt="Cuatro paneles: elegir un envío fallido, pulsar Reenviar, distinguir el ID de evento conservado del nuevo ID de envío y verificar la nueva fila." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: elegir un envío fallido, pulsar Reenviar, distinguir el ID de evento conservado del nuevo ID de envío y verificar la nueva fila. <a class="workflow-map-full" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Repara el receptor y confirma la idempotencia por ID de evento antes de reenviar nada. Si solo eliminas duplicados por ID de envío, el reenvío puede repetir un efecto en el sistema receptor.
2. Abre **Integraciones → Webhooks**, elige el punto de conexión y despliega **Envíos**. Localiza la fila **Con error** por tipo de evento, fecha de creación, respuesta o error y número de intentos.
3. Comprueba si el evento ya cambió el estado del sistema receptor pese al fallo de confirmación. Si lo hizo, conserva ese estado y deja que el registro de idempotencia absorba el reenvío.
4. Selecciona **Reenviar** en esa fila. La interfaz lo permite en cualquier estado, pero no reenvíes una fila **Correcto** salvo que un segundo envío deliberado sea seguro.
5. Interpreta **Reenvío en cola — Se ha programado un nuevo intento de envío.** como aviso de programación. La ruta crea otro envío `whd_…` con cero intentos y conserva el ID `evt_…` y el cuerpo originales.
6. Actualiza la página 1 de **Envíos recientes**. Inspecciona la nueva fila hasta que muestre **Correcto** o un reintento programado. Localiza su nuevo ID de envío en el receptor y confirma que el ID de evento no produjo un efecto duplicado.

Cada reenvío manual puede tener seis intentos con las esperas habituales. dosya limita esta acción a 20 solicitudes por usuario en cinco minutos para evitar que el punto de conexión se use para inundar un servidor con solicitudes.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Reenvía un evento de webhook fallido»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Reenvía un evento de webhook fallido»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Otro registro de envío lleva el evento original al receptor reparado. El ID de envío cambia para permitir su seguimiento, el ID de evento se conserva para la idempotencia y el resultado posterior existe una sola vez.

**No se pudo reenviar.** indica que no se recibió un comprobante fiable de reenvío. Recarga la lista antes de pulsar otra vez para que una solicitud retrasada no ponga en cola un duplicado innecesario.

**La nueva fila sigue Pendiente.** Consulta **Próximo reintento**. Una respuesta distinta de 2xx o un tiempo de espera de diez segundos agotado sigue su programación. No se convierte en éxito inmediato.

## Guías relacionadas

- [Crea un webhook](/developers/webhook-create)
- [Inspecciona los envíos](/developers/webhook-deliveries)
