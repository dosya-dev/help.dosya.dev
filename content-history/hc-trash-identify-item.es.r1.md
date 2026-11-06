---
{
  "articleId": "hc-trash-identify-item",
  "locale": "es",
  "revision": 1,
  "title": "Identifica el elemento eliminado correcto",
  "summary": "Identifica una fila eliminada por su tipo, tamaño, fecha de borrado, quién la subió, origen y contexto de carpeta antes de restaurarla o eliminarla definitivamente.",
  "category": "files",
  "articleSlug": "trash-identify-item",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts y apps/api/src/lib/files/purge.ts el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "identificar elemento de papelera",
    "Conservación y limpieza de elementos eliminados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "413ea96e5029635e00a06fb790efa1a55156682621dfda28dba46debe1cd69ea"
}
---
Puede haber nombres repetidos entre los eliminados. Revisa los metadatos actuales y el contexto de la raíz de papelera antes de actuar. La lista web actual no muestra un campo específico de «ruta original» por cada archivo eliminado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: abre los eliminados, filtra por nombre, compara metadatos visibles y selecciona una fila verificada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La identificación usa los campos que la tabla actual de eliminados realmente muestra. <a class="workflow-map-full" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Elige **Eliminado** en Archivos. La lista usa el orden activo. La columna obligatoria **Eliminado** muestra `deleted_at`, no la fecha de modificación normal.
2. Busca el nombre y cambia a vista de lista. Usa **Columnas** para mostrar Tamaño, Tipo, Extensión, Subido por, Región, Origen, Versión, Enlaces o Comentarios según necesites.
3. Compara primero la fecha **Eliminado** y el tamaño. En carpetas, compara el número de archivos. Sus descendientes están representados por esa raíz de la papelera.
4. Toma la identidad de quien lo subió y el campo Origen solo como indicios. Origen identifica el cliente que incorporó el archivo, no su antigua carpeta ni una cadena de custodia completa.
5. Si es la imagen de una Foto en directo, comprueba si también está el vídeo asociado. Restaurar o eliminar definitivamente una fila puede tener efectos distintos sobre la pareja que actuar sobre ambas.
6. Selecciona solo cuando los metadatos correspondan al elemento esperado. Relee **N seleccionados** antes de **Restaurar** o **Eliminar permanentemente**.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tabla de eliminados con Nombre, Tamaño, Creado, Eliminado y Origen para una carpeta, un archivo ZIP y otro PNG." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La fecha de borrado visible, el icono de tipo, el tamaño y el origen ayudan a distinguir entradas similares de la papelera. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Si no bastan los metadatos.** Restaura el archivo dudoso cuando sea seguro, revísalo en su carpeta activa y elimínalo de nuevo si hace falta. No lo elimines definitivamente solo por un nombre repetido: no se puede deshacer.

## Resultado esperado

Tienes una fila de papelera verificada cuyo tipo, tamaño, fecha de borrado y metadatos de apoyo coinciden con el elemento previsto, sin suponer que la tabla de eliminados muestra su ruta original.

## Guías relacionadas

- [Revisa los elementos eliminados](/files/review-deleted-items)
- [Restaura contenido verificado con seguridad](/files/restore-deleted)
