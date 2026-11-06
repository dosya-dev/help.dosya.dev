---
{
  "articleId": "hc-selection-nonadjacent-files",
  "locale": "es",
  "revision": 1,
  "title": "Selecciona archivos no contiguos",
  "summary": "Selecciona archivos separados con casillas o Command/Ctrl-clic, conoce los límites de bloqueo y tipos mezclados y comprueba el recuento exacto del lote.",
  "category": "files",
  "articleSlug": "selection-nonadjacent-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 2026-10-14: apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/components/library/library-view.tsx. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "selección de archivos no contiguos",
    "operaciones con varios archivos seleccionados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "87a5109ca59e0d835133cf17d2d4a8b31b9d3e27fabda34e64cda281c668ecd2"
}
---
La selección de archivos no contiguos en Archivos en la web es acumulativa. Marca la casilla de cada fila o usa Command-clic en macOS y Ctrl-clic en Windows o Linux para marcar o desmarcar elementos separados sin abrirlos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" alt="Selección no contigua: elige un archivo, comprueba los resaltados y el recuento total y elige una acción compatible o pulsa Borrar sin modificar los archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige un archivo, comprueba todos los resaltados y el recuento total y elige una acción compatible o pulsa Borrar sin modificar los archivos. <a class="workflow-map-full" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

En una carpeta normal, hacer clic en una fila sin la tecla modificadora abre los detalles en vez de añadirla. En la biblioteca de imágenes, vídeos o documentos, un clic normal alterna la selección de la fila una vez iniciado ese modo. Un archivo con bloqueo completo solo puede seleccionarse tras desbloquearlo.

## Pasos

1. Empieza con la casilla del primer archivo o con Command/Ctrl-clic, según tu plataforma.
2. Marca cada archivo separado y deja sin seleccionar las filas intermedias.
3. Lee el recuento combinado `_N_ selected` y revisa cada nombre resaltado.
4. Corrige errores desmarcando una casilla o repitiendo Command/Ctrl-clic en el elemento añadido por error.
5. Comprueba que la acción admite la selección: Compartir permite un conjunto de archivos, pero no mezclarlos con carpetas.
6. Ejecuta la acción tras revisarlo o pulsa **Borrar** para descartar la selección sin cambiar ningún archivo.

La selección pertenece a la vista y se borra al cambiar de carpeta, biblioteca, búsqueda o espacio de trabajo. Command/Ctrl+A ejecuta **Seleccionar todo** en la vista cargada; no añade solo una fila más. Eliminar sigue requiriendo su propia confirmación.

## Resultado esperado

Solo se resaltan los archivos elegidos individualmente, el recuento coincide y las filas intermedias siguen intactas. Borrar la selección no cambia el contenido en la nube.

## Guías relacionadas

- [Selecciona varios archivos](/files/select-multiple-files)
- [Borra una selección de archivos](/files/clear-file-selection)
