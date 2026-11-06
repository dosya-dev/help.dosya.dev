---
{
  "articleId": "hc-api-get-file-metadata",
  "locale": "es",
  "revision": 1,
  "title": "Obtén metadatos de un archivo por su identificador de API",
  "summary": "Obtén un registro de archivo por ID, interpreta sus metadatos y valores nulos y distingue respuestas por ausencia, ocultación, bloqueo o acceso denegado.",
  "category": "developers",
  "articleSlug": "api-get-file-metadata",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/types.ts, apps/api/src/pages/api/files/[id]/index.content-hash.unit.test.ts y apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts. Estado en producción: la lista de campos actualizada aún no se ha contrastado de nuevo con una respuesta real.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "obtener metadatos de archivo por API",
    "flujos de lectura de API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "32b5ec8a47882ca7033034815847aeef766bf5b6a097d87faa2dd905894358ae"
}
---
El punto de conexión de un archivo devuelve identidad, almacenamiento, ubicación, versión, visibilidad y recuentos de colaboración en un registro. Los campos nulos son datos válidos, no siempre un fallo de consulta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" alt="Cuatro paneles: ID de archivo fiable, llamada al punto de conexión de metadatos, identidad y tamaño en bytes y resultados nulos, bloqueados, ocultos o denegados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: ID de archivo fiable, llamada al punto de conexión de metadatos, identidad y tamaño en bytes y resultados nulos, bloqueados, ocultos o denegados. <a class="workflow-map-full" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos de acceso

Llama a `GET https://api.dosya.dev/api/files/:id` con una clave **Solo lectura** o **Acceso completo** permitida en **API REST**. Puedes fijarla a un espacio de trabajo, pero una carpeta de referencia impide usar REST. El rol actual del miembro necesita `access_files`.

## Pasos

1. Obtén un ID `file_…` conocido de un listado fiable, respuesta de subida o webhook. Guarda también el espacio de trabajo esperado.
2. Envía `GET /api/files/:id` con la cabecera Bearer y comprueba que recibes JSON, no un valor con formato de interfaz.
3. Contrasta `file.id`, `workspace_id`, `folder_id` y `name` con el registro elegido por la integración.
4. Compara `size_bytes`, `mime_type`, `extension`, `region`, `current_version`, `etag` y `content_hash` con la operación verificada.
5. Interpreta `created_at` y `updated_at` como segundos Unix y admite nulos como `uploader_name` o `content_hash`.
6. Registra los metadatos necesarios, omite visibilidad e identidad en registros públicos y distingue 403/404 por el cuerpo exacto.

## Campos de archivo devueltos

Un cuerpo correcto es `{ok:true,file:{…}}`. El objeto de archivo incluye `id`, `name`, `size_bytes`, `mime_type`, `extension`, `region`, `uploaded_by`, `uploader_name`, `created_at`, `updated_at`, `deleted_at`, `lock_mode`, `is_hidden`, `hidden_mode`, `current_version`, `workspace_id`, `folder_id`, `content_hash`, `etag`, `share_count` y `comment_count`.

`content_hash:null` es normal si aún no hay un hash verificado o calculado bajo demanda. Si no existe la fila de quien subió el archivo, `uploader_name` puede ser nulo aunque siga presente `uploaded_by`.

## Resultado esperado

HTTP 200 devuelve los ID de archivo y de espacio de trabajo esperados, con tamaño en bytes y metadatos de versión adecuados para decidir sobre integridad o sincronización.

## Problemas

`Missing file ID` es un error 400 de entrada de la ruta. `File not found` puede indicar ausencia o una decisión de ocultación/restricción que protege la privacidad. Un 403 puede nombrar pertenencia, permiso de página de archivos, restricción de carpeta del miembro, bloqueo completo de carpeta, ámbito, protocolo o espacio de trabajo fijado. No los conviertas en un bucle genérico de reintentos.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para obtener metadatos de archivos por ID: página general de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para obtener metadatos de archivos por ID: página general de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Lista archivos con la API](/developers/api-list-files)
- [Gestiona errores de API](/developers/api-errors-pagination)
