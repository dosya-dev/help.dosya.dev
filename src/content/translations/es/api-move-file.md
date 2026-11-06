---
{
  "articleId": "hc-api-move-file",
  "locale": "es",
  "revision": 1,
  "title": "Mueve un archivo por API REST con seguridad",
  "summary": "Mueve un archivo de forma atómica por API REST, resuelve rechazos de ámbito, bloqueos y conflictos de nombre y verifica su ID estable y carpeta superior con lecturas específicas.",
  "category": "developers",
  "articleSlug": "api-move-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts y apps/api/src/middleware.ts. No se modificó ni se probó el entorno de producción.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "mover archivo por API",
    "precauciones al cambiar datos por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d8ce1789748e20f356d4711bd1da0c897ba89f2bf61225ae28b8aabdc882882"
}
---
`PUT /api/files/:id/move` cambia la carpeta superior de un archivo y conserva su ID y versiones. Envía `folder_id` con el ID de destino o `null` para la raíz del espacio de trabajo. Añade `name` solo si la misma solicitud atómica también debe cambiar el nombre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-move-file-help-workflow-2026-10-14.webp" alt="Cuatro paneles: anota IDs de archivo y destino, prepara la solicitud, interpreta el 200 o rechazo y verifica la carpeta superior devuelta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo anotar IDs de archivo y destino, preparar la solicitud, interpretar el 200 o rechazo y verificar el mismo ID de archivo bajo la carpeta superior devuelta. <a class="workflow-map-full" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa una clave de API REST de acceso completo. Las de solo lectura o subida no pueden mover archivos.
- Tu rol del espacio de trabajo debe incluir `upload_files`. Si la solicitud también lleva `name`, necesita `rename_files`.
- Anota ID de archivo, carpeta actual y carpeta de destino. Usa un archivo desechable para probar la automatización.
- El destino debe pertenecer al mismo espacio de trabajo y ser visible para quien solicita.

## Pasos

1. Lee primero el archivo y el destino. Anota ID de archivo, carpeta actual e ID exacto de destino antes de enviar el cambio.
2. Prepara el JSON con destino: `{"folder_id":"folder_destination"}`. Usa `{"folder_id":null}` para la raíz o añade `"name":"renamed.pdf"` para mover y cambiar el nombre a la vez.
3. Envía `PUT /api/files/file_id/move` con `Authorization: Bearer $DOSYA_API_KEY` y `Content-Type: application/json`. No reintentes a ciegas si se pierde la respuesta.
4. Exige HTTP 200 y lee `{ "ok": true, "name": "…" }`. Un 400 puede indicar que el archivo ya está ahí, 403 un rechazo de permiso o bloqueo, 404 un recurso no disponible y 409 un conflicto de nombre en la misma carpeta.
5. Envía `GET /api/files/file_id`. Confirma que el mismo ID muestra el `folder_id` previsto y el nombre opcional nuevo. Propaga `X-D1-Bookmark` si se devolvió. Solo ordena lecturas en D1. Los metadatos del contenido pueden venir del repositorio del espacio de trabajo.
6. Lista la carpeta anterior y la de destino si el trabajo posterior depende de su contenido. Sigue solo si la anterior omite el ID y el destino lo contiene.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página de dosya para desarrolladores con accesos a API y SDK para mover un archivo por API REST con seguridad." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página general para desarrolladores ofrece los accesos a API y SDK citados en «Mueve un archivo por API REST con seguridad». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La API devuelve 200 con `ok: true`. Una lectura específica de metadatos muestra el ID original del archivo bajo la carpeta superior elegida. Si también se cambió el nombre, el resultado verificado muestra el indicado.

## Problemas

**La solicitud devuelve 409.** Elige otro `name` o resuelve el elemento existente en el destino antes de reintentar.

**La solicitud devuelve 403.** Revisa `upload_files`, añade `rename_files` si cambias el nombre y comprueba bloqueos. Cambiar el ámbito de la clave de API no evita controles de rol ni bloqueo del espacio de trabajo.

**Se perdió la respuesta.** Lee el archivo antes de enviar otro cambio. Esta ruta no tiene clave de idempotencia. Un destino verificado indica que la primera solicitud ya se confirmó.

## Guías relacionadas

- [Usa operaciones de carpeta](/developers/api-folder-operations)
- [Empieza con la API REST](/developers/rest-api-quickstart)
