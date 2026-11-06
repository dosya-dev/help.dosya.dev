---
{
  "articleId": "hc-selection-clear-after-action",
  "locale": "es",
  "revision": 1,
  "title": "Borra la selección tras una acción por lotes",
  "summary": "Borra la selección web de archivos y carpetas, conoce qué acciones la quitan automáticamente y evita arrastrar ID antiguos entre vistas.",
  "category": "files",
  "articleSlug": "selection-clear-after-action",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx y apps/web/src/lib/bulk-run.ts. No se probó el comportamiento en producción; revisión pendiente de publicar.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "borrar selección tras acción",
    "operaciones con varios archivos seleccionados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1844f133d4710147599fe69077290f8e7c8befc278670c54433b7b756d0b6f61"
}
---
La web guarda por separado la selección de archivos y la de carpetas; la barra suma ambas. Usa **Borrar** para salir del modo de selección sin iniciar otra acción.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" alt="Borrar selección: revisar la cantidad total, pulsar Borrar, salir del contexto y comprobar una selección nueva con un elemento sin riesgo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa la cantidad total, pulsa Borrar, sal del contexto anterior y comprueba una selección nueva con un único elemento sin riesgo. <a class="workflow-map-full" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Mover, eliminar de forma recuperable o definitiva, restaurar y otras acciones por lotes completadas con éxito borran la selección al finalizar. También se borra al cambiar de carpeta o vista, tipo de biblioteca, búsqueda o espacio de trabajo. Cancelar un diálogo puede dejar las filas seleccionadas para que revises tu decisión.

## Pasos

1. Lee la cantidad `_N_ selected` e inspecciona los archivos y las carpetas resaltados.
2. Completa o cancela la confirmación con el modo de selección visible. No supongas que Cancelar ha cambiado los ID elegidos.
3. Pulsa **Borrar** a la derecha de la barra para vaciar ambas selecciones.
4. Confirma que la barra se contraiga y desaparezcan las marcas de las casillas y los resaltados.
5. Borra la selección antes de navegar o buscar si necesitas empezar con un contexto nuevo.
6. Selecciona una fila sin riesgo y confirma que el recuento empiece en 1 antes del siguiente lote.

Un lote en curso puede no admitir la cancelación aunque la selección se borre automáticamente después. Borrarla en la interfaz no deshace las solicitudes enviadas. Eliminar pide confirmación y puede haber cambiado elementos antes de mostrar el estado final. Usa **Restaurar** desde Eliminado para deshacer una eliminación recuperable; la eliminación definitiva es irreversible.

## Resultado esperado

No quedan archivos ni carpetas anteriores resaltados, la barra está contraída y la siguiente fila inicia un recuento nuevo, independiente de la acción completada o cancelada.

## Guías relacionadas

- [Selecciona varios archivos](/files/select-multiple-files)
- [Borra una selección de archivos](/files/clear-file-selection)
