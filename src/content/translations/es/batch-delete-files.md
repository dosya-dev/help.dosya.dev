---
{
  "articleId": "hc-batch-delete-files",
  "locale": "es",
  "revision": 2,
  "title": "Elimina varios elementos a la vez",
  "summary": "Elimina archivos y carpetas de dosya con seguridad. Conoce los límites de lote, rechazos por bloqueo y resultados parciales y verifica cada elemento eliminado.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisado localmente el 10/11/2026 con apps/web/src/pages/files.tsx (runBulkDelete), apps/web/src/lib/folder-trash.ts, apps/web/src/lib/folder-purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/pages/api/folders/[id].ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts y sus pruebas unitarias, y apps/desktop/src/renderer/pages/FileBrowserPage.tsx. La limpieza diaria de la papelera conserva los elementos según el plan vigente del propietario del espacio de trabajo: 7 días en Free y 30 en los demás. No se probó en producción en esta actualización.",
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
  "sourceRevision": 8,
  "sourceHash": "5b9d42d8872502b99579448d7213dc34ae308c1594c2cfbb57554f1cc6707ae3"
}
---
El borrado normal en lote es recuperable: mueve los archivos y las ramas de carpetas completas seleccionados a **Eliminado**. Sus bytes siguen contando en el almacenamiento del espacio de trabajo hasta la eliminación definitiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Borrado en lote de dosya: recuentos seleccionados, confirmación, avance por lotes y verificación de los eliminados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El borrado recuperable confirma la selección visible, procesa lotes limitados y deja raíces de papelera recuperables para revisarlas. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- `delete_any_file` permite borrar sin importar el creador. `delete_own_files` solo cubre elementos del usuario conectado y ramas cuyo contenido cumple esa misma regla de propiedad.
- Si un archivo seleccionado está bloqueado o un archivo activo está dentro de una carpeta superior bloqueada, se rechaza todo su grupo de hasta 20 archivos, así que los demás archivos de ese grupo también siguen activos. Las filas ocultas se omiten.
- El bloqueo activo de una copia de seguridad de WordPress es una comprobación previa aparte. Un grupo de archivos o una carpeta que afecte al árbol protegido devuelve HTTP 423 con `error: backup_locked` y se rechaza por completo. La aplicación de escritorio envía los archivos y carpetas seleccionados en una sola solicitud, así que allí un solo elemento protegido provoca el rechazo de toda la solicitud mixta antes de escribir ninguna de las dos partes. Superada esa comprobación, en una solicitud mixta de ese tipo se omite toda carpeta que no pase el control de propiedad, de bloqueo (propio o de una carpeta superior) o de autorización sobre su rama. Las demás carpetas se siguen procesando.
- Elegir una carpeta incluye todos los archivos y subcarpetas activos de la instantánea autorizada. La confirmación nombra las raíces, no cada descendiente.
- La API admite hasta 500 ID de archivos por solicitud. La aplicación web envía los archivos seleccionados en grupos secuenciales de 20 ID de archivos y después mueve cada carpeta seleccionada por separado en pasadas limitadas, para que el progreso siga avanzando en selecciones grandes.

## Pasos

1. En **Archivos**, selecciona las filas. Elegir la imagen de una Foto en directo incluye automáticamente su vídeo en la solicitud. La confirmación indica cuántos vídeos extra incluye.
2. Elige **Eliminar** en la barra de selección.
3. Lee **¿Eliminar los elementos seleccionados?** y verifica los recuentos separados de archivos y carpetas. Si hay carpetas, lee el aviso de que también se elimina todo su contenido.
4. Pulsa **Eliminar**. El borrado recuperable no se puede cancelar una vez iniciado. Espera a que terminen todos los grupos de archivos y todas las carpetas.
5. Si todo sale bien, verás **Eliminado**. Si no, verás **No se pudieron eliminar algunos elementos.** con los recuentos de eliminados y errores. Ese mensaje solo da recuentos. No indica por qué falló cada elemento.
6. Abre **Eliminado** y confirma cada archivo o carpeta raíz previstos. Los descendientes siguen ligados a esa raíz de la papelera y se restauran con ella. No se muestran como raíces independientes.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Lista Archivos de dosya con casillas por fila y acciones en lote antes de un borrado recuperable." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Compara las filas seleccionadas con los eliminados después de la operación, sobre todo si el rol solo puede borrar sus propias subidas. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Los elementos borrados correctamente salen de la lista activa y se pueden recuperar durante el plazo de conservación en la papelera del plan efectivo del propietario: 7 días en Free o 30 en los demás. Una tarea diaria elimina definitivamente los datos aptos tras ese plazo. La acumulación puede retrasar un elemento. Hasta entonces, los bytes siguen contando en el almacenamiento del espacio de trabajo. Al enviarlos a la papelera se revocan los enlaces para compartir de archivos y carpetas. Puedes usar antes **Eliminar permanentemente**: esa acción aparte borra los bytes y no se puede deshacer.

## Solución de problemas

- **Algunos archivos siguen activos tras un fallo parcial.** Un archivo visible con `view_only` o `full_lock`, o un archivo dentro de una carpeta bloqueada, provoca el rechazo de todos los archivos de su grupo de hasta 20. Quita el archivo bloqueado de la selección, pide al propietario que cambie el bloqueo o desbloquea la carpeta superior, y vuelve a seleccionar las filas restantes. Los clientes de la API reciben el motivo directamente: «This file is locked and cannot be deleted» o «This file is inside a locked folder. Unlock the folder to delete it.»
- **La respuesta es HTTP 423 con `error: backup_locked`.** Algún archivo o carpeta afecta a una copia de seguridad protegida activa de WordPress. No se ha borrado nada de ese grupo o solicitud. Espera hasta la hora indicada en `locked_until` antes de volver a seleccionar esos elementos.
- **Una carpeta sigue activa.** La aplicación web cuenta esa carpeta como fallida si el rol carece de derechos sobre algún elemento interior necesario, el árbol está bloqueado o la carpeta está oculta. Elimínala por separado para ver el motivo concreto del rechazo. Una solicitud que incluye carpetas en `folder_ids`, como hace la aplicación de escritorio, continúa con las que puede borrar: omite esa carpeta raíz sin que fallen las demás.
- **Parte de una carpeta grande sigue activa.** El mensaje de error indica cuántos archivos se habían quitado ya. Esos archivos están en **Eliminado**. Vuelve a eliminar la carpeta para continuar con el resto.
- **El recuento de éxito supera los eliminados.** La web cuenta cada solicitud de archivos correcta como el tamaño completo de su grupo. El punto de conexión puede omitir filas ocultas, ausentes, ya eliminadas o no autorizadas. Verifica las raíces reales de la papelera y reintenta solo con los elementos visibles que sigan activos.
- **Necesitas almacenamiento de inmediato.** Abre **Eliminado**, selecciona los elementos confirmados y elige **Eliminar permanentemente**. Es irreversible. Las carpetas grandes pueden requerir varias pasadas limitadas de eliminación definitiva.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
