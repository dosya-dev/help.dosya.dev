---
{
  "articleId": "hc-api-list-folder-children",
  "locale": "es",
  "revision": 1,
  "title": "Lista subcarpetas directas con la API REST",
  "summary": "Lista solo las subcarpetas directas de una carpeta, interpreta cada fila y usa el punto de conexión de listado de archivos si también los necesitas.",
  "category": "developers",
  "articleSlug": "api-list-folder-children",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts, apps/api/src/lib/repo/types.ts y apps/api/src/pages/api/folders/hidden-gate.routes.unit.test.ts. Estado en producción: falta volver a comprobar la salida real de subcarpetas directas tras este cambio.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "listar subcarpetas por API",
    "flujos de lectura de API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8cd12fb74f2196fc76a17287a4593b159205b7de9ffdbeabde5c9675ea3921cb"
}
---
El punto de conexión de subcarpetas devuelve solo directorios. Úsalo para cargar un nivel del árbol. Usa el listado de archivos si el cliente también necesita archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" alt="Cuatro paneles: elige una carpeta, solicita sus hijas directas, usa has_children para expandir y cambia a GET files si necesitas filas de archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: elige una carpeta, solicita sus hijas directas, usa has_children para expandir y cambia a GET files si necesitas filas de archivos. <a class="workflow-map-full" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Contrato del punto de conexión

Llama a `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`. Si omites `parent_id`, solicita las carpetas de la raíz. La respuesta es `{ok:true,folders:[…]}`, solo con subcarpetas directas y sin paginación.

Cada fila contiene `id`, `name`, `parent_id`, `file_count` y `has_children`. Las columnas internas de ocultación se quitan antes de serializar.

## Pasos

1. Usa una clave **Solo lectura** o **Acceso completo** que permita REST, sin carpeta de referencia y vinculada a un rol con `access_files`.
2. Elige el ID conocido de una carpeta superior de una respuesta fiable u omite el parámetro para la raíz del espacio de trabajo.
3. Envía la solicitud de subcarpetas con `workspace_id` y `parent_id` opcional. Exige HTTP 200 y `ok:true`.
4. Confirma que cada fila devuelta tenga el `parent_id` solicitado. Usa `has_children` para decidir si la interfaz debe permitir expandir.
5. Trata `file_count` como metadatos de fila de carpeta. No esperes objetos de archivo ni un campo de continuación.
6. Si necesitas archivos, llama a `GET /api/files?workspace_id=wks_…&folder_id=fld_…` y coteja sus `folders`, `files` y datos de paginación separados.

## Acceso y privacidad

Si falta `workspace_id`, devuelve `workspace_id is required`. La falta de pertenencia devuelve `Not a member`. Una carpeta superior oculta a quien solicita devuelve 404 `Folder not found`. Una situada fuera de la rama permitida del miembro humano devuelve `This folder is outside the folder you're confined to`.

Para un miembro humano limitado a una carpeta, omitir `parent_id` fija la raíz del listado en su carpeta de referencia. Es distinto de anclar una clave de API: una credencial normal anclada se rechaza en REST y debe usar WebDAV o S3.

El punto de conexión no devuelve descendientes de forma recursiva. Vuelve a llamarlo con un ID devuelto cuyo `has_children` sea verdadero.

## Resultado esperado

El cuerpo solo contiene las carpetas visibles inmediatamente bajo la elegida. Para obtener archivos, gestionar su paginación o explorar más niveles, envía solicitudes específicas.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para listar subcarpetas directas: página general de API REST de dosya con enlaces para obtener una clave de API y abrir la documentación del SDK." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página general de API REST ofrece los accesos a credenciales y SDK que se usan antes de solicitar subcarpetas directas. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Lista archivos con la API](/developers/api-list-files)
- [Gestiona errores de API](/developers/api-errors-pagination)
