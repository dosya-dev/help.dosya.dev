---
{
  "articleId": "hc-api-resume-upload-session",
  "locale": "es",
  "revision": 1,
  "title": "Reanuda una subida por API interrumpida",
  "summary": "Reanuda subidas multiparte por API según los números de parte guardados, reintenta partes ausentes con seguridad y completa solo cuando estén todas las partes de 10 MiB previstas.",
  "category": "developers",
  "articleSlug": "api-resume-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/lib/upload/session-id.ts, apps/api/src/lib/upload/stale-multiparts.ts, apps/api/src/pages/api/billing/cron.ts y apps/api/src/middleware.ts. No se probó en producción.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "reanudar sesión de subida por API",
    "sesiones de subida por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "777de161380dbd335869eb669a81f937c8acbe93b1faa7b2e882b985891e9179"
}
---
dosya usa la subida multiparte por encima de 50 MiB. El cliente puede pedirla para un archivo menor no vacío con `force_multipart: true`. Las sesiones usan partes de 10 MiB y se reanudan por número de parte subida, no por desplazamiento de bytes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" alt="Cuatro paneles: carga el estado de sesión, sube las partes que faltan, acepta una parte repetida con seguridad y completa tras recibir todas las previstas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo cargar el estado de sesión, subir las partes que faltan, aceptar una parte repetida con seguridad y completar tras recibir todas las previstas. <a class="workflow-map-full" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Conserva `session_id`, archivo de origen, `file_size` declarado y cualquier hash de contenido hasta completar con éxito.
- Reanuda con el mismo usuario de dosya en el mismo espacio de trabajo, con la sesión original y archivo sin cambios. Puedes usar una clave de API de sustitución autorizada. No tiene que ser la que inició la sesión.
- Una sesión pendiente sin iniciar queda sujeta a depuración tras 10 minutos. El trabajo multiparte puede retirarse tras 24 horas sin que llegue una parte. El ciclo de siete días del contenedor es un respaldo. Las filas de sesiones completadas o fallidas pueden depurarse tras siete días. El estado es la referencia, sin plazo de caducidad garantizado.

## Pasos

1. Llama a `GET /api/upload/session_id/status`. Lee `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, `uploaded_parts`, `has_multipart` y `file_id` si al completar ya se generó uno.
2. Si el estado ya indica finalización y existe `file_id`, verifica ese archivo en vez de subir más. Para una sesión activa, identifica los números que faltan entre 1 y `total_parts`.
3. Sitúa la lectura del origen local en `(partNumber - 1) × part_size` y sube solo cada parte ausente a `PUT /api/upload/session_id/part/partNumber`. La final puede ser menor de 10 MiB.
4. Trata una respuesta correcta de parte repetida con `already_uploaded: true` como una confirmación, no como una duplicación. Vuelve a leer el estado tras fallos de transporte. El servidor puede haber guardado la parte antes de cortarse la conexión.
5. Envía `POST /api/upload/session_id/complete` solo cuando el estado liste todas las partes previstas. Si dice `Only N of M parts uploaded. Upload remaining parts before completing.`, vuelve a calcular las ausentes.
6. Exige el ID de archivo del comprobante final y obtén sus metadatos. Compara tamaño final medido o hash configurado. Borra el registro local de reanudación solo tras verificarlo.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página de dosya para desarrolladores con accesos a API y SDK para reanudar una subida por API interrumpida." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página general para desarrolladores ofrece los accesos a API y SDK citados en «Reanuda una subida por API interrumpida». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada número de parte previsto aparece en el estado. Completar devuelve el comprobante de archivo guardado y una lectura de metadatos muestra el objeto final. Reenviar una parte registrada no añade otra.

## Problemas

**El estado no existe o caducó.** Inicia otra sesión solo tras confirmar que la anterior ya no se puede reanudar.

**El archivo de origen cambió en local.** Cancela la reanudación. Los números de parte de unos bytes no sirven para completar otros con seguridad.

**La finalización informa de partes ausentes.** Usa `uploaded_parts` como referencia, sube solo las partes que faltan y completa otra vez. No conviertas `bytes_uploaded` en reanudación por desplazamiento de bytes.

## Guías relacionadas

- [Sube mediante la API](/developers/api-upload-file)
- [Empieza con la API REST](/developers/rest-api-quickstart)
