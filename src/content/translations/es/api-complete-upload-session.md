---
{
  "articleId": "hc-api-complete-upload-session",
  "locale": "es",
  "revision": 1,
  "title": "Completa y verifica una subida por API",
  "summary": "Sube todas las partes, completa la sesión de subida una vez, recupera una respuesta perdida mediante el estado y confirma con seguridad el registro de archivo devuelto.",
  "category": "developers",
  "articleSlug": "api-complete-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/lib/upload/stale-multiparts.ts y apps/api/src/pages/api/billing/cron.ts. Estado en producción: aún no se ha vuelto a probar el flujo de finalización revisado.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "completar sesión de subida por API",
    "sesiones de subida por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "5d2c18d1e0ec1d6cd4a7b2f4bfd9d54f4696d0c8cab27bc4484864716ccc500e"
}
---
La finalización multiparte convierte las partes subidas en un registro de archivo. Solo se aplica si al crear la sesión se devolvió un objeto `resumable` no nulo. Una subida pequeña con un solo PUT finaliza en su propia URL de subida.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" alt="Cuatro paneles: comprueba números de partes, envía la finalización multiparte, recupera un comprobante perdido mediante el estado y valida ID y bytes del archivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: comprueba números de partes, envía la finalización multiparte, recupera un comprobante perdido mediante el estado y valida ID y bytes del archivo. <a class="workflow-map-full" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de completar

Sube partes a `PUT /api/upload/:sessionId/part/:partNumber`. Los números empiezan en 1 y no pueden superar `total_parts`. El cuerpo de cada parte no final debe tener exactamente el `part_size` devuelto. El último debe tener contenido y puede ser menor. El tamaño actual es 10 MiB y ningún cuerpo puede superarlo. Repetir un número ya aceptado devuelve `already_uploaded:true` con el ETag guardado, sin enviar los bytes de nuevo.

`GET /api/upload/:sessionId/status` informa de `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, el array numérico `uploaded_parts` y `has_multipart`. Su `file_id` sigue nulo hasta que se completa con éxito.

## Pasos

1. Obtén el estado de la sesión y compara `uploaded_parts` con todos los números de 1 a `total_parts`.
2. Reenvía solo las partes ausentes, conserva el `part_size` exacto en las no finales y acepta `already_uploaded:true` como éxito de un reintento previo.
3. Llama a `POST /api/upload/:sessionId/complete` sin cuerpo JSON cuando estén todas las partes necesarias.
4. Guarda `file.id`, `size_bytes` real, `version`, `etag`, nombre, extensión, tipo MIME, región y fecha de creación de la respuesta HTTP 201.
5. Si pierdes la respuesta, consulta el punto de conexión de estado antes de reintentar. `status:"complete"` y su `file_id` no nulo recuperan el resultado.
6. Obtén `GET /api/files/:fileId` con una credencial que permita leer o confírmalo en dosya. Compara destino, nombre de archivo y bytes reales.

## Respuestas de finalización

Una finalización multiparte correcta devuelve `content_hash:null` y `hash_verified:false`. Ese booleano indica que las partes ensambladas no se contrastaron con un resumen del cliente. No indica una discrepancia de suma de comprobación.

dosya rechaza una sesión desconocida con `Upload session not found`. Devuelve `No multipart upload in progress - upload at least one part first` si no existe una subida multiparte en el almacenamiento y `Only X of Y parts uploaded. Upload remaining parts before completing.` si faltan partes. Repetir la finalización devuelve 409 `Upload session is already complete`. Si la reserva quedó obsoleta, puede devolver `Upload session is no longer active - start the upload again`.

Una sesión multiparte pendiente, en subida o fallida queda sujeta a depuración tras 24 horas sin actividad. No se garantiza cuándo se ejecuta. Iniciar otra subida puede programarla. La tarea horaria de facturación recorre un lote limitado de sesiones en D1. Las alojadas en Durable Objects dependen de actividad posterior de miembros. Como respaldo, el ciclo de vida del almacenamiento aborta subidas multiparte sin acabar siete días después de iniciarlas.

En espacios de trabajo alojados en D1, la tarea de facturación quita filas de sesiones de subida completadas y fallidas tras siete días. Recuperar por estado una respuesta perdida queda limitado a ese periodo de conservación. La ruta de depuración citada no establece el mismo plazo para sesiones en Durable Objects. Recupera pronto el comprobante mientras la ruta de estado siga devolviendo el resultado. En las rutas de depuración, las filas pendientes se consideran obsoletas tras 600 segundos. Una reserva de transferencia de la credencial se libera por sí sola tras 15 minutos si no se renueva. Completar la sesión la libera. La escritura final en almacenamiento y base de datos no se puede revertir mediante la sesión. Quitar el archivo después sigue el flujo normal de papelera y purgado.

Un archivo activo del mismo nombre puede recibir una versión nueva. Usa un nombre de destino único si necesitas un archivo independiente.

## Resultado esperado

Una respuesta HTTP 201 identifica el archivo completado e informa de los bytes contados de sus partes. Una consulta posterior de estado devuelve `status:"complete"` y el mismo ID de archivo.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para completar y verificar una subida por API: página de API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para completar y verificar una subida por API: página de API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Sube mediante la API](/developers/api-upload-file)
- [Empieza con la API REST](/developers/rest-api-quickstart)
