---
{
  "articleId": "hc-api-rename-file",
  "locale": "es",
  "revision": 1,
  "title": "Cambia el nombre de un archivo por API REST",
  "summary": "Cambia el nombre de un archivo por ID con validación exacta, conserva su carpeta superior e identidad y resuelve bloqueos, permisos o conflictos de nombre en la misma carpeta.",
  "category": "developers",
  "articleSlug": "api-rename-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/files/[id]/rename.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts, apps/api/src/middleware.ts y apps/api/src/lib/validation-policy.generated.ts. No se modificó el entorno de producción.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "cambiar nombre de archivo por API",
    "precauciones al cambiar datos por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "a609c8410611a80923f184e347d030da5f943f3887ebc056eb87b335639dc2da"
}
---
`PUT /api/files/:id/rename` cambia el nombre guardado y conserva ID de archivo, carpeta superior e historial de versiones. La extensión forma parte de `name`. Cambiarla puede alterar cómo los clientes clasifican o previsualizan el archivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" alt="Cuatro paneles: lee el archivo actual, prepara el nombre validado, interpreta el comprobante y vuelve a leer el mismo ID y la misma carpeta superior." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo leer el archivo actual, preparar el nombre validado, interpretar el comprobante y volver a leer el mismo ID y la misma carpeta superior. <a class="workflow-map-full" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa una clave de API de acceso completo y un rol del espacio de trabajo con `rename_files`.
- Lee el archivo actual para conocer ID, carpeta superior, bloqueo y nombre.
- Elige un nombre de 1–255 caracteres tras quitar espacios de los extremos. No puede contener `/`, `\` ni controles C0, ni ser solo `.` o `..`.

## Pasos

1. Obtén `GET /api/files/file_id` y guarda el ID de su carpeta superior. Si importa la extensión, inclúyela expresamente en el nombre nuevo.
2. Prepara el JSON exacto, por ejemplo `{"name":"Q4 forecast.pdf"}`. Se admiten comillas y signos de menor y mayor que. El cliente debe escapar el JSON correctamente.
3. Envía `PUT /api/files/file_id/rename` con autorización Bearer y `Content-Type: application/json`. Separa esta llamada de otras tareas por lotes.
4. Exige HTTP 200 y `{ "ok": true, "name": "Q4 forecast.pdf" }`. Trata 400 como entrada inválida, 403 como rechazo por ámbito, rol o bloqueo, 404 como no disponible y 409 como conflicto de nombre en la misma carpeta.
5. Lee otra vez el mismo ID de archivo. Confirma que cambió `name` y se mantuvo el ID de carpeta superior. Propaga el `X-D1-Bookmark` devuelto para comprobaciones en D1. No garantiza el orden del contenido en objetos de espacio de trabajo.
6. Abre o descarga el archivo si cambió la extensión. Esto detecta automatizaciones que cambian el sufijo por error aunque los bytes sigan intactos.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página de dosya para desarrolladores con accesos a API y SDK para cambiar nombres de archivo por API REST." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página general para desarrolladores ofrece los accesos a API y SDK citados en «Cambia el nombre de un archivo por API REST». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El comprobante correcto devuelve el nombre normalizado. Una nueva lectura de metadatos muestra el mismo ID de archivo y carpeta superior con el nombre nuevo. Las versiones siguen vinculadas a ese ID.

## Problemas

**El servidor devuelve 400.** Quita espacios de los extremos y revisa longitud, barras, barras inversas, controles y reglas de `.` y `..`.

**El servidor devuelve 409.** Otro archivo de la carpeta ya usa ese nombre. Elige otro o resuelve el conflicto con ese archivo antes de solicitarlo de nuevo.

**El servidor devuelve 403.** Confirma ámbito completo de la clave, `rename_files` y que el bloqueo del archivo no impida tu acceso.

## Guías relacionadas

- [Usa operaciones de carpeta](/developers/api-folder-operations)
- [Empieza con la API REST](/developers/rest-api-quickstart)
