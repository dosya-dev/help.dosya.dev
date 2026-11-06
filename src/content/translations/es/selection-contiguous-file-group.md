---
{
  "articleId": "hc-selection-contiguous-file-group",
  "locale": "es",
  "revision": 1,
  "title": "Selecciona un grupo contiguo de archivos",
  "summary": "Selecciona una serie contigua con casillas o con Seleccionar todo y desmarcando lo que sobra. No hay atajo de rango con Mayús. Comprueba todos los elementos incluidos.",
  "category": "files",
  "articleSlug": "selection-contiguous-file-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 2026-10-14: apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/components/library/library-view.tsx. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "selección de grupo contiguo de archivos",
    "operaciones con varios archivos seleccionados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "a9d3e82df7db05878580d0d0b742ab1cc46a38397a89b9323a3bbd6dda767032"
}
---
La lista de Archivos en la web no admite seleccionar rangos con Mayús-clic. Para elegir una serie contigua, marca sus casillas o pulsa **Seleccionar todo** y desmarca todas las filas que queden fuera de la serie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" alt="Selección contigua: ordena la serie, usa Seleccionar todo solo si facilita la tarea, revisa ambos extremos y ejecuta la acción cuando coincidan el recuento y los resaltados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordena la serie, usa Seleccionar todo solo si facilita la tarea, revisa ambos extremos y ejecuta la acción cuando coincidan el recuento y los resaltados. <a class="workflow-map-full" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Las casillas aparecen al pasar el puntero y siguen visibles mientras hay una selección. Ctrl-clic en Windows/Linux o Command-clic en macOS alterna una fila; Mayús-clic no selecciona un rango. Los archivos con bloqueo completo se excluyen hasta desbloquearlos.

## Pasos

1. Ordena los archivos para que formen una serie contigua visible y anota el primer nombre y el último.
2. Marca la casilla de la primera fila y las de cada fila siguiente hasta el extremo final.
3. Si quieres casi toda la página, pulsa **Seleccionar todo** y desmarca cada archivo o carpeta ajeno a la serie.
4. Compara `_N_ selected` con el número de filas previstas, incluidas las carpetas seleccionadas.
5. Revisa los dos extremos y busca elementos resaltados fuera de ellos.
6. Elige una acción por lotes solo si coinciden el recuento y todos los resaltados; si no, pulsa **Borrar** para empezar de nuevo.

**Seleccionar todo** abarca los elementos cargados en la vista y excluye archivos bloqueados aún sin desbloquear. Puede incluir carpetas y archivos. Compartir por lotes admite una carpeta o un conjunto de archivos, pero no mezclarlos, aunque parezcan contiguos.

## Resultado esperado

Cada fila prevista entre ambos extremos está seleccionada una sola vez, ninguna fila externa aparece resaltada y el recuento coincide con lo revisado, sin recurrir a la selección con Mayús, que no está disponible.

## Guías relacionadas

- [Selecciona varios archivos](/files/select-multiple-files)
- [Borra una selección de archivos](/files/clear-file-selection)
