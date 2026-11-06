---
{
  "articleId": "hc-webhook-acknowledge-promptly",
  "locale": "es",
  "revision": 1,
  "title": "Confirma la recepción de un webhook a tiempo",
  "summary": "Verifica la firma del webhook de dosya con el cuerpo original, guarda el evento de forma persistente y devuelve 2xx antes de que se agote el tiempo de espera de diez segundos.",
  "category": "developers",
  "articleSlug": "webhook-acknowledge-promptly",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/cron/src/index.ts, apps/help/src/content/articles/webhook-signature.md, apps/help/src/content/articles/webhook-create.md, apps/web/src/pages/integrations/webhooks.tsx. No se probó en producción «Confirma la recepción de un webhook a tiempo». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "confirmar recepción de webhook a tiempo",
    "fiabilidad del receptor de webhooks",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "01184590b80c5b7b8174fa2243e09f34225ce42089dab600d3a5378beeff2d16"
}
---
dosya considera correcta cualquier respuesta HTTP 2xx. El receptor tiene diez segundos para verificar y confirmar la solicitud. Guarda el evento de forma persistente al recibirla y deja las tareas lentas para después.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" alt="Cuatro paneles: comprobar la marca de tiempo con margen de 300 segundos y la firma del cuerpo original, guardar el trabajo, responder con 2xx en diez segundos y confirmar Correcto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: comprobar la marca de tiempo con margen de 300 segundos y la firma del cuerpo original, guardar el trabajo, responder con 2xx en diez segundos y confirmar Correcto. <a class="workflow-map-full" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Lee los bytes de la solicitud sin modificarlos y la cabecera `X-Dosya-Signature` antes de analizar el JSON. Separa sus valores `t=<unix-seconds>,v1=<hex>` y calcula HMAC-SHA256 de `${t}.${rawBody}` con la clave secreta de firma del punto de conexión.
2. Interpreta `t` como entero seguro y recházalo si difiere del reloj del receptor en más de 300 segundos. Compara el resumen calculado con `v1` en tiempo constante. No pongas los datos del evento en cola si la firma es antigua, tiene formato incorrecto o no coincide.
3. Recoge `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id` y `X-Dosya-Event-Type`. Confirma una escritura persistente del evento original verificado y de su registro de idempotencia por ID de evento.
4. Responde con un 2xx vacío o sin datos sensibles en cuanto se confirme la transacción. Ejecuta después en un proceso de trabajo las llamadas a otras API, el tratamiento multimedia, las notificaciones y demás tareas lentas.
5. Completa la solicitud en menos de diez segundos. Se registra un intento fallido si se agota la espera, hay un error de red, queda un 3xx tras la única redirección permitida o se recibe cualquier estado distinto de 2xx.
6. En **Integraciones → Webhooks**, abre **Envíos**. Verifica **Correcto**, el estado de respuesta y un intento. dosya guarda hasta 500 caracteres de respuesta. No devuelvas secretos ni datos privados del evento en la confirmación.

Tras el primer fallo, el siguiente intento puede hacerse a los 30 segundos. Siguen esperas de 2 minutos, 10 minutos, 1 hora y 6 horas. La tarea de reintentos se ejecuta cada diez minutos, así que un intento puede llegar más tarde de lo previsto.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia de «Confirma la recepción de un webhook a tiempo»: página de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Confirma la recepción de un webhook a tiempo»: página de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un envío válido se guarda de forma persistente una sola vez y recibe un 2xx antes de diez segundos. **Envíos recientes** muestra **Correcto**. El procesamiento lento sigue por separado sin provocar reintentos.

**Se agota la espera en solicitudes válidas.** Guarda el evento en la cola antes de procesarlo y revisa la espera del proxy o la plataforma. Añadir trabajo no cambia el límite de diez segundos de dosya.

**La firma no coincide.** Calcula el hash de los bytes exactos recibidos, incluidos los espacios. No vuelvas a serializar el JSON. Verifica con la clave secreta actual del punto de conexión.

## Guías relacionadas

- [Verifica firmas de webhooks](/developers/webhook-signatures)
- [Inspecciona los envíos](/developers/webhook-deliveries)
