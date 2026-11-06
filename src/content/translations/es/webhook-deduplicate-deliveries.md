---
{
  "articleId": "hc-webhook-deduplicate-deliveries",
  "locale": "es",
  "revision": 1,
  "title": "Evita procesar envíos duplicados de webhooks",
  "summary": "Usa el ID de evento de dosya como clave de idempotencia en una transacción para evitar efectos duplicados por reintentos automáticos o reenvíos manuales.",
  "category": "developers",
  "articleSlug": "webhook-deduplicate-deliveries",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/emit.ts, apps/web/src/pages/integrations/webhooks.tsx. No se probó en producción «Evita procesar envíos duplicados de webhooks». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "evitar envíos duplicados de webhooks",
    "fiabilidad del receptor de webhooks",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "e07eb19ec2efe5a15b4d9219b916e9bce21bd3d9961b8c042ccda8b485a9d1fe"
}
---
Usa el ID de evento para la idempotencia de las operaciones. Los reintentos automáticos conservan ambos IDs. El reenvío manual crea otro ID de envío, pero mantiene el ID de evento y los datos exactos del evento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" alt="Cuatro paneles: leer los IDs de evento y envío, registrar el ID de evento en una transacción, omitir el evento repetido y seguir cada intento de envío por separado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: leer los IDs de evento y envío, registrar el ID de evento en una transacción, omitir el evento repetido y seguir cada intento de envío por separado. <a class="workflow-map-full" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Verifica `X-Dosya-Signature` con el cuerpo original. Lee `X-Dosya-Event-Id` y confirma que coincide con `id` en el nivel superior del cuerpo. Si falta o no coincide, trata la entrada como incorrecta.
2. Inicia una transacción en la base de datos e inserta el ID de evento en una tabla que impida duplicarlo. Guarda el tipo de evento, el primer ID de envío, la hora de recepción y el estado del procesamiento. No expongas los datos del evento en registros normales.
3. Si la inserción entra en conflicto, confirma que el registro existente ya se ha guardado y devuelve un 2xx. No repitas el cambio posterior solo porque `X-Dosya-Delivery-Id` sea distinto.
4. Si se inserta, aplica el cambio de estado y confirma el registro de idempotencia en la misma transacción o flujo atómico. Así evitas el intervalo en el que un fallo entre el efecto y su marca permitiría duplicarlo.
5. Guarda cada ID de envío en un registro de intentos para el diagnóstico. El reintento automático conserva el ID de envío original. **Reenviar** crea otro valor `whd_…`, pero copia el ID de evento `evt_…` original.
6. Provoca un fallo controlado del receptor, deja que se reintente y usa **Reenviar** en esa fila. Verifica que puedes seguir todas las solicitudes, pero la tabla de la aplicación cambia una sola vez para ese ID de evento.

dosya genera un ID por cada evento emitido. Un evento puede enviarse a varios puntos de conexión suscritos. Evitar duplicados por evento también protege al receptor registrado más de una vez por error.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia de «Evita procesar envíos duplicados de webhooks»: página de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Evita procesar envíos duplicados de webhooks»: página de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El primer evento verificado produce un único efecto posterior. Los intentos automáticos y reenvíos manuales reciben confirmaciones 2xx sin duplicarlo. Los IDs de envío siguen disponibles para el seguimiento operativo.

**Siguen apareciendo duplicados.** Comprueba que registrar el ID único de evento y modificar los datos comparten una transacción. Guardar «procesado» después, por separado, puede fallar tras modificar los datos.

**Se ha ignorado un reenvío manual.** Es lo correcto si el evento ya se completó. Crea una nueva orden para la operación si la persona responsable quiere producir un segundo efecto.

## Guías relacionadas

- [Verifica firmas de webhooks](/developers/webhook-signatures)
- [Inspecciona los envíos](/developers/webhook-deliveries)
