---
{
  "articleId": "hc-api-list-files-pagination",
  "locale": "es",
  "revision": 1,
  "title": "Recorre los resultados de archivos por páginas en la API REST",
  "summary": "Recorre las páginas REST de archivos desde 1 hasta total_pages, usa páginas de 10–500 archivos y evita procesar duplicados mientras hay cambios.",
  "category": "developers",
  "articleSlug": "api-list-files-pagination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/files/index.ts, apps/api/src/lib/paging.ts, apps/api/src/lib/listing/folder-listing-core.ts y src/pages/developer/api.astro. Estado en producción: aún no se han muestreado respuestas reales de paginación numérica tras esta reescritura.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "paginación al listar archivos por API",
    "flujos de lectura de API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "722da09bba46cefd9876ca24d82b2c08bd50888cf0bf0f086459b594e6eaffbc"
}
---
El listado de archivos usa desplazamientos. `GET /api/files` no devuelve token de continuación, cursor de paginación ni valor de página siguiente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" alt="Cuatro paneles: fija la consulta de listado, lee metadatos de paginación numérica, recorre hasta total_pages y coteja IDs de archivo únicos al acabar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: fija la consulta de listado, lee metadatos de paginación numérica, recorre hasta total_pages y coteja IDs de archivo únicos al acabar. <a class="workflow-map-full" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Solicitud y respuesta

Llama a `GET /api/files?workspace_id=wks_…&folder_id=fld_…&page=1&per_page=100`. Omite `folder_id` para la raíz del espacio de trabajo. `page` vale 1 por defecto. `per_page` vale 100 y se limita a 10–500. El máximo de páginas es 10.000.000, las fracciones se redondean hacia abajo y los valores mal formados usan valores de respaldo seguros.

La respuesta contiene `folders`, `files` paginados, `breadcrumbs`, `workspace_id` y `folder_id` resueltos, `can_lock`, `can_hide`, `folder_view_only` y `pagination`.

## Pasos

1. Fija espacio de trabajo, carpeta, filtro, búsqueda y orden para el recorrido. Elige `per_page` entre 10 y 500.
2. Solicita `page=1`, comprueba que recibes `ok:true` y registra `pagination.page`, `per_page`, `total_files` y `total_pages`.
3. Procesa cada elemento de `files` por su `id` estable. Usa el array `folders` como contexto de directorio, fuera del recuento de páginas de archivos.
4. Incrementa la página numérica y repite la consulta idéntica hasta que la página devuelta coincida con `pagination.total_pages`.
5. Elimina IDs de archivo duplicados y evita subidas, movimientos o eliminaciones simultáneos si la ejecución debe representar una exportación estable.
6. Coteja el número de IDs únicos procesados con los resultados visibles y conserva fallos de página 403, 404, 429 o 503 para recuperarlos.

## Detalles de paginación

`pagination.total_files` cuenta archivos, no carpetas. `total_pages` vale al menos 1 aunque no haya archivos coincidentes. Al paginar por límite y desplazamiento, los cambios durante la ejecución pueden mover filas entre páginas. Quitar duplicados por ID evita procesarlos dos veces, pero no recrea una instantánea histórica.

El punto de conexión admite ETags de respuesta. Una solicitud condicional puede devolver HTTP 304 si el listado serializado no ha cambiado.

Usa una clave **Solo lectura** o **Acceso completo** con REST habilitado y un rol con `access_files`. El ámbito de solo subida se rechaza con `This credential's scope is 'upload' and cannot perform GET /api/files`. Las claves ancladas a carpetas no pueden usar esta ruta REST.

## Resultado esperado

El cliente recorre las páginas de 1 a `total_pages`, procesa una vez cada ID de archivo visible para la consulta elegida y nunca espera un campo de continuación que la API no devuelve.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia sobre paginación de archivos REST: página general de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia sobre paginación de archivos REST: página general de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Lista archivos con la API](/developers/api-list-files)
- [Gestiona errores de API](/developers/api-errors-pagination)
