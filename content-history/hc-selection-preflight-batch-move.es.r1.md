---
{
  "articleId": "hc-selection-preflight-batch-move",
  "locale": "es",
  "revision": 1,
  "title": "Revisa la selección antes de mover por lotes",
  "summary": "Comprueba la selección de la página, el destino, los permisos, los bloqueos y los nombres antes de mover archivos o carpetas; verifica todos los resultados.",
  "category": "files",
  "articleSlug": "selection-preflight-batch-move",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/api/src/pages/api/files/[id]/move.ts y apps/api/src/pages/api/folders/[id]/move.ts el 2026-10-14. No se consultó producción; revisión pendiente de publicar.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "revisar selección antes de mover lote",
    "operaciones con varios archivos seleccionados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "dadfc34b13cc9fadd0c87ca65b4201929c14f9494c35e5aa26f6629b279f161a"
}
---
Mover por lotes usa las filas seleccionadas en la vista actual de Archivos. Revisa la página y el destino: cambiar de página, carpeta, filtro, búsqueda, tipo de biblioteca o espacio de trabajo borra la selección.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" alt="Mapa por tema: comprobar las filas, Mover, elegir un destino y revisar los elementos movidos u omitidos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa separa la selección de la página de las comprobaciones del destino y del resultado. <a class="workflow-map-full" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Permisos y bloqueos.** Mover un archivo exige `upload_files`; una carpeta, `rename_folders`. Un miembro con acceso limitado no puede mover fuera de la rama asignada. Un bloqueo completo propio, las carpetas superiores bloqueadas, un destino oculto o bloqueado o una copia de seguridad de WordPress bloqueada pueden impedir el movimiento.

## Pasos

1. En **Archivos**, abre la carpeta y la página de origen. Quita las búsquedas o los filtros que oculten una fila prevista.
2. Selecciona con las casillas, Ctrl-clic o Comando-clic. Lee **N seleccionados**: **Seleccionar todo** solo cubre la página cargada y omite los archivos con bloqueo completo que no hayas desbloqueado.
3. Revisa el destino. Un archivo o carpeta con el mismo nombre provoca un `409`; mover a la carpeta actual se rechaza porque el elemento ya está allí.
4. Pulsa **Mover** y usa **Buscar carpetas…**, el árbol o **Raíz**. Espera 250 ms tras escribir antes de buscar; el selector no cambia de espacio de trabajo.
5. Elige el destino y pulsa **Mover**. Los elementos se mueven en paralelo. Una Foto en directo lleva su vídeo asociado aunque no hayas seleccionado su fila.
6. Lee el aviso final: **Movido** cuenta los elementos seleccionados que se han movido; **Movimiento completado** indica los movidos y los omitidos. Vuelve a abrir el origen y el destino antes de reintentar un elemento omitido.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Archivos con dos filas, 2 seleccionados y Descargar ZIP, Compartir, Mover, Eliminar, Seleccionar todo y Borrar." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barra de Archivos muestra la cantidad y las acciones por lotes que usarán la selección actual. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Resuelve antes de repetir.** La API puede devolver `This file is locked and cannot be moved`, `Target folder is locked`, `A file with this name already exists in the target folder`, `Folder is already here` o `Cannot move a folder into its own subfolder`. Renombra o mueve el elemento del mismo nombre, desbloquea el origen o el destino correspondiente, o elige una ubicación de tu rama permitida.

## Resultado esperado

Cada elemento movido aparece una vez en la carpeta de destino y deja de aparecer en el origen. Los omitidos siguen donde estaban: corrige el bloqueo, el permiso, el ciclo o el nombre concretos sin volver a mover los que ya se han movido.

## Guías relacionadas

- [Selecciona varios archivos para una acción](/files/select-multiple-files)
- [Borra la selección sin cambiar los archivos](/files/clear-file-selection)
