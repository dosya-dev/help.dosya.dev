---
{
  "articleId": "hc-selection-verify-count",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba el recuento de una selección de archivos",
  "summary": "Antes de una acción por lotes, compara el indicador de selección con las filas resaltadas, los límites de página, los bloqueos y los archivos asociados a Fotos en directo.",
  "category": "files",
  "articleSlug": "selection-verify-count",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/web/src/lib/live-photos.ts y apps/web/src/lib/files-request.ts el 2026-10-14. No se consultó el comportamiento en producción; esta revisión está pendiente de publicación. Corrección puntual de clics comprobada el 2026-10-22 con apps/web/src/pages/files.tsx y apps/web/src/components/library/library-view.tsx: un clic sin modificador abre filas de carpetas normales; en bibliotecas, alterna filas desbloqueadas si ya hay selección. La carga de páginas adicionales se describe sin sustituir el botón de recuento dinámico por una etiqueta genérica. La fecha de revisión integral y las capturas conservan su alcance original. No se ejecutó ninguna acción por lotes en producción.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "comprobar recuento de selección",
    "operaciones con varios archivos seleccionados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ca2a8e2eeff682a622349eb7bc4e972e89c66c8fa99d6d942ce31ef264bc920"
}
---
**N seleccionados** cuenta las filas de archivos y carpetas seleccionadas en la vista actual. No significa que se hayan seleccionado todas las coincidencias de todas las páginas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: seleccionar filas, comparar los resaltados y el indicador, revisar la página y borrar errores." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El flujo de recuento muestra qué enviará la página actual de Archivos a una acción por lotes. <a class="workflow-map-full" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Alcance.** Las listas normales de carpetas y búsquedas tienen páginas. Pulsar **Anterior** o **Siguiente**, o cambiar de carpeta, búsqueda, filtro, espacio de trabajo o vista borra la selección. En una biblioteca, **Seleccionar todo** solo abarca los elementos cargados, no los de páginas aún sin cargar.

## Pasos

1. Abre la carpeta, el filtro o la biblioteca donde quieras ejecutar la acción. Si hay paginación, anota **Página X de Y**.
2. Marca casillas o usa Ctrl/Command-clic. En carpetas normales, un clic normal abre o navega en vez de ampliar la selección. En bibliotecas con selección activa, marca o desmarca una fila desbloqueada.
3. Compara cada fila resaltada con **N seleccionados**. El total suma archivos y carpetas, sin contar el contenido de las carpetas seleccionadas.
4. Si usas **Seleccionar todo**, revisa la página actual antes de continuar. Omite archivos con bloqueo completo aún sin desbloquear, pero incluye las carpetas de la página.
5. En una Foto en directo, el indicador cuenta la fila seleccionada. Eliminar o mover también puede incluir su vídeo asociado, indicado por separado en la confirmación.
6. Si el indicador o los resaltados no coinciden con lo previsto, pulsa **Borrar** y vuelve a seleccionar antes de **Mover**, **Eliminar**, **Restaurar** o **Eliminar permanentemente**.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Lista de Archivos con release-notes.txt y annual-report.pdf seleccionados y el indicador 2 seleccionados." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>En este ejemplo de Archivos, las dos filas resaltadas coinciden con el indicador visible 2 seleccionados. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Teclado.** Ctrl+A o Command+A selecciona los archivos y carpetas cargados en esta vista cuando el foco está fuera de un campo o editor. El editor de texto impide que sus pulsaciones lleguen a este atajo de página; seleccionar texto allí no selecciona archivos.

## Resultado esperado

El indicador coincide con las filas previstas en la página activa. Antes de confirmar, conoces cualquier efecto sobre medios asociados y puedes identificar cada fila que procesará la siguiente acción por lotes.

## Guías relacionadas

- [Crea una selección de varios archivos](/files/select-multiple-files)
- [Borra la selección de todas las filas](/files/clear-file-selection)
