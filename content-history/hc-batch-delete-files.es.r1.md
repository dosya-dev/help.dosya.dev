---
{
  "articleId": "hc-batch-delete-files",
  "locale": "es",
  "revision": 1,
  "title": "Elimina varios elementos a la vez",
  "summary": "Elimina archivos y carpetas de dosya con seguridad. Conoce los límites de lote, rechazos por bloqueo y resultados parciales y verifica cada elemento eliminado.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts y sus pruebas unitarias, y apps/desktop/src/renderer/pages/FileBrowserPage.tsx. La limpieza diaria de la papelera aplica el plan efectivo del propietario del espacio de trabajo para la conservación: 7 días en Free y 30 en los demás. No se probó en producción en esta actualización.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "eliminar archivos en lote",
    "acciones de archivos en lote",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "a67bef9bf12ae5a6747839871162828a7f4dfce54678f2b713944228d39c1443"
}
---
El borrado normal en lote es recuperable: mueve los archivos y las ramas de carpetas completas seleccionados a **Eliminado**. Sus bytes siguen contando en el almacenamiento del espacio de trabajo hasta la eliminación definitiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Borrado en lote de dosya: recuentos seleccionados, confirmación, avance por lotes y verificación de los eliminados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El borrado recuperable confirma la selección visible, procesa lotes limitados y deja raíces de papelera recuperables para revisarlas. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- `delete_any_file` permite borrar sin importar el creador. `delete_own_files` solo cubre elementos del usuario conectado y ramas cuyo contenido cumple esa misma regla de propiedad.
- Un archivo seleccionado bloqueado o un archivo activo bajo un antecesor bloqueado provoca el rechazo de todo el lote de API. Las filas ocultas se omiten.
- Las copias de seguridad de WordPress activas bloqueadas tienen una comprobación previa aparte. Si alguno de los archivos o carpetas seleccionados afecta al árbol protegido, la API devuelve HTTP 423 con `error: backup_locked` y rechaza toda la solicitud mixta antes de escribir ninguna de las dos partes. Tras esa comprobación, se omiten las carpetas que incumplen la propiedad, sus bloqueos, los de antecesores o la autorización de la rama. Las aptas continúan.
- Elegir una carpeta incluye todos los archivos y subcarpetas activos de la instantánea autorizada. La confirmación nombra las raíces, no cada descendiente.
- La API admite hasta 500 ID de archivos por solicitud. La web divide la selección en lotes secuenciales de 20 ID combinados de archivos y carpetas para mostrar el progreso.

## Pasos

1. En **Archivos**, selecciona las filas. Elegir la imagen de una Foto en directo incluye automáticamente su vídeo en la solicitud. La confirmación indica cuántos vídeos extra incluye.
2. Elige **Eliminar** en la barra de selección.
3. Lee **¿Eliminar los elementos seleccionados?** y verifica los recuentos separados de archivos y carpetas. Si hay carpetas, lee el aviso de que también se elimina todo su contenido.
4. Pulsa **Eliminar**. El borrado recuperable no se puede cancelar una vez iniciado. Espera a que se resuelvan todos los lotes.
5. Lee **Eliminado** si todo sale bien o **No se pudieron eliminar algunos elementos.** con los recuentos de eliminados y errores por lote.
6. Abre **Eliminado** y confirma cada archivo o carpeta raíz previstos. Los descendientes siguen ligados a esa raíz de la papelera y se restauran con ella. No se muestran como raíces independientes.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Lista Archivos de dosya con casillas por fila y acciones en lote antes de un borrado recuperable." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Compara las filas seleccionadas con los eliminados después de la operación, sobre todo si el rol solo puede borrar sus propias subidas. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Los elementos borrados correctamente salen de la lista activa y se pueden recuperar durante el plazo de conservación en la papelera del plan efectivo del propietario: 7 días en Free o 30 en los demás. Una tarea diaria elimina definitivamente los datos aptos tras ese plazo. La acumulación puede retrasar un elemento. Hasta entonces, los bytes siguen contando en el almacenamiento del espacio de trabajo. Al enviarlos a la papelera se revocan los enlaces para compartir de archivos y carpetas. Puedes usar antes **Eliminar permanentemente**: esa acción aparte borra los bytes y no se puede deshacer.

## Solución de problemas

- **«This file is locked and cannot be deleted.»** Un archivo visible del lote tiene `view_only` o `full_lock`. Quítalo de la selección o pide al propietario que cambie el bloqueo.
- **«This file is inside a locked folder. Unlock the folder to delete it.»** Desbloquea el antecesor y vuelve a seleccionar las filas restantes.
- **La respuesta es HTTP 423 con `error: backup_locked`.** Algún archivo o carpeta toca una copia de seguridad de WordPress protegida activa. No se ha borrado nada de esa solicitud mixta. Espera hasta la hora `locked_until` devuelta antes de volver a elegir el lote.
- **Una carpeta sigue activa aunque la solicitud acabó.** El borrado en lote continúa con las carpetas que puede borrar. Omite una raíz si el rol carece de derechos sobre algún descendiente requerido, el árbol está bloqueado o la carpeta está oculta. Elimínala por separado para recibir el rechazo específico.
- **El recuento de éxito supera los eliminados.** La web cuenta cada solicitud correcta de 20 elementos como el tamaño del lote. El punto de conexión puede omitir filas ocultas, ausentes, ya eliminadas o no autorizadas. Verifica las raíces reales de la papelera y reintenta solo con los elementos visibles que sigan activos.
- **Necesitas almacenamiento de inmediato.** Abre **Eliminado**, selecciona los elementos confirmados y elige **Eliminar permanentemente**. Es irreversible. Las carpetas grandes pueden requerir varias pasadas limitadas de eliminación definitiva.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
