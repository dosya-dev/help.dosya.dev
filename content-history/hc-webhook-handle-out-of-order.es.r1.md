---
{
  "articleId": "hc-webhook-handle-out-of-order",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona eventos de webhook que llegan desordenados",
  "summary": "Usa las fechas de los eventos de webhook y las versiones de archivo para rechazar tareas antiguas. Si no hay un campo de orden, contrasta el estado actual.",
  "category": "developers",
  "articleSlug": "webhook-handle-out-of-order",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/share/[token].ts. No se probó en producción «Gestiona eventos de webhook que llegan desordenados». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "eventos de webhook fuera de orden",
    "fiabilidad del receptor de webhooks",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "93399af806d441a81603b03a57e2f9c0ff58f63f6fdf4d15c7539ee16f64effa"
}
---
El orden de llegada de los webhooks no garantiza el orden de los estados. Los reintentos y reenvíos manuales pueden hacer que datos antiguos lleguen tras un evento nuevo. La fecha de creación del envío corresponde al intento, no al cambio original.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" alt="Cuatro paneles: comparar cuándo ocurrió el evento, rechazar una versión anterior del archivo, contrastar una eliminación sin versión y confirmar el estado más reciente aceptado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: comparar cuándo ocurrió el evento, rechazar una versión anterior del archivo, contrastar una eliminación sin versión y confirmar el estado más reciente aceptado. <a class="workflow-map-full" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Verifica la firma, elimina duplicados por `id` del nivel superior y analiza `type`, `created`, `workspace_id` y `data`. Los IDs de evento son opacos. No los ordenes.
2. Guarda `created` del nivel superior como instante del evento en segundos Unix, no como secuencia de orden total. Eventos distintos pueden ocurrir en el mismo segundo. Un reenvío conserva los datos antiguos y crea otra fila de envío.
3. Para `file.uploaded`, identifica el estado por `data.file_id` y compara el entero `data.version`. Aplica una versión mayor, trata el mismo ID de evento como duplicado e ignora una versión menor que llegue tras otra más reciente.
4. Para `share.accessed`, usa `data.accessed_at` como instante del acceso y conserva cada ID de evento distinto. Dos visitas al mismo enlace son eventos distintos aunque ocurran casi a la vez.
5. Para `file.deleted`, los datos actuales incluyen `file_id`, `name` y `permanent`, pero ninguna versión del recurso. Contrasta el estado actual de dosya mediante una lectura de API autorizada por separado antes de provocar una eliminación irreversible en el sistema receptor.
6. Prueba retrasando un evento de subida anterior, procesando primero una versión mayor del archivo y liberando después la solicitud antigua. Confirma que la versión guardada no retrocede y que ambos intentos reciben una confirmación deliberada.

El emisor no garantiza el orden entre eventos ni puntos de conexión. Mantén un estado que solo avance por recurso si hay un campo fiable. Si no lo hay, contrasta el estado actual.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia de «Gestiona eventos de webhook que llegan desordenados»: página de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Gestiona eventos de webhook que llegan desordenados»: página de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El receptor alcanza la versión de archivo más reciente conocida, conserva accesos distintos a enlaces y no deduce el orden de las eliminaciones a partir de IDs aleatorios ni de fechas de envío. Los reintentos tardíos no hacen retroceder su estado.

**Dos eventos tienen el mismo `created`.** Usa el campo específico del recurso o contrasta el estado actual. La marca de tiempo del evento tiene precisión de un segundo.

**No se puede contrastar una eliminación.** Aísla el evento para que lo revise la persona responsable y responde según la política de reintentos del receptor. No des por hecho que debas aplicar un cambio irreversible.

## Guías relacionadas

- [Verifica firmas de webhooks](/developers/webhook-signatures)
- [Inspecciona los envíos](/developers/webhook-deliveries)
