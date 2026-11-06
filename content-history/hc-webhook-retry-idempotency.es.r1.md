---
{
  "articleId": "hc-webhook-retry-idempotency",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta envíos de webhooks con seguridad",
  "summary": "Aplica idempotencia por ID de evento en una transacción para gestionar seis intentos de dosya. Las solicitudes repetidas deben cambiar una sola vez el estado del sistema receptor.",
  "category": "developers",
  "articleSlug": "webhook-retry-idempotency",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/health.ts. No se probó en producción «Reintenta envíos de webhooks con seguridad». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "reintentos e idempotencia de webhooks",
    "operaciones para desarrolladores",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "3858bd66015c64ab553cf58ef56cde34bd9bd2e41c841e013b099279e8a3e588"
}
---
Los reintentos son normales. El receptor debe poder ejecutar un evento más de una vez con seguridad. El ID de evento es el identificador estable de la operación en dosya. El ID de envío identifica un registro de intento y puede cambiar en un reenvío manual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" alt="Cuatro paneles: registrar el ID de evento en una transacción, aplicar un solo efecto, confirmar recepción tras guardar y resistir los seis intentos de dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: registrar el ID de evento en una transacción, aplicar un solo efecto, confirmar recepción tras guardar y resistir los seis intentos de dosya. <a class="workflow-map-full" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Verifica `X-Dosya-Signature` con el cuerpo original. Exige que `X-Dosya-Event-Id` coincida con `id` del cuerpo antes de iniciar la transacción de la operación.
2. Inserta el ID de evento en una tabla de idempotencia que impida duplicarlo, dentro de la misma transacción que aplica el cambio posterior. Guarda el estado del procesamiento y una referencia al resultado sin datos sensibles para recuperarlo.
3. Si hay un conflicto de clave única, lee el resultado confirmado y devuelve 2xx sin repetir el cambio. No uses solo `X-Dosya-Delivery-Id` como clave: **Reenviar** asigna otro valor.
4. Guarda el trabajo de forma persistente antes de confirmar la recepción. Un fallo del receptor antes de confirmar la transacción permite reintentar con seguridad. Guardar el efecto y su marca por separado deja un intervalo en el que el siguiente intento puede duplicar el estado.
5. Prueba una vez el flujo de fallo. dosya hace un intento inicial y, si sigue fallando, programa cinco más tras 30 segundos, 2 minutos, 10 minutos, 1 hora y 6 horas. La tarea puede ejecutarse después del momento previsto.
6. Deja que el reintento funcione y abre **Envíos**. Confirma un único resultado, el ID de evento compartido, el número de intentos y **Correcto**, sin próximo reintento.

Un 2xx detiene los reintentos. Un estado distinto de 2xx, error de red, redirección no permitida o tiempo de espera de diez segundos agotado suma un fallo al contador de fallos consecutivos. 15 fallos seguidos desactivan el punto de conexión.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Reintenta envíos de webhooks con seguridad»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Reintenta envíos de webhooks con seguridad»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Las solicitudes repetidas del mismo evento crean el único resultado posterior previsto o devuelven el ya confirmado. Puedes seguir observando los intentos sin que se conviertan en operaciones adicionales.

**El efecto ocurrió dos veces.** Une el registro de idempotencia y el cambio en una operación atómica. Repara los duplicados existentes antes de reenviar el evento.

**Un evento problemático se reintenta una y otra vez.** Guarda de forma persistente y aislada los datos verificados del evento y decide cómo confirmar su recepción. Responder con un fallo consume los seis intentos y contribuye a la desactivación automática.

## Guías relacionadas

- [Primeros pasos con la API REST](/developers/rest-api-quickstart)
- [Inspecciona los envíos de webhooks](/developers/webhook-deliveries)
