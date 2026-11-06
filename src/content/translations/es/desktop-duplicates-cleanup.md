---
{
  "articleId": "hc-desktop-duplicates-cleanup",
  "locale": "es",
  "revision": 1,
  "title": "Limpia duplicados desde la aplicación de escritorio",
  "summary": "Selecciona copias revisadas, entiende fallos de permisos y bloqueos, muévelas a la papelera en lotes de 500 archivos y comprueba la copia conservada.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-cleanup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron los controles con `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` y `files/batch-delete.ts` de la API el 2026-10-14. No se eliminó en producción. Comprobación puntual del código el 23/10/2026: apps/api/src/pages/api/files/batch-delete.ts rechaza antes de escribir cualquier archivo activo visible con bloqueo propio guardado, con independencia de un token personal de lectura. Su control de carpetas superiores respeta las concesiones de acceso por usuario. Se distinguió quitar la protección del archivo de desbloquear temporalmente su vista previa. Se conserva la fecha original de revisión completa. No se eliminó en producción.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "limpiar duplicados en escritorio",
    "mapa, duplicados y multimedia de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ba192a58b787d58bfe446b3d3615616516675950dd175fb51221c991ec31ca5"
}
---
Usa **Duplicados** solo tras revisar rutas y elegir una copia que conservar. Eliminar mueve los archivos de la nube elegidos a la papelera. Siguen consumiendo almacenamiento hasta eliminarlos definitivamente y se revocan sus enlaces para compartir activos.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp" alt="Limpieza de duplicados: elige copias revisadas, lee el aviso de todas las copias y mueve archivos a la papelera de la nube." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Comprueba el recuento y la estimación de espacio que liberar, conserva una copia y confirma Mover a la papelera. <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Antes de empezar

- Acaba la revisión cuando no aparezca **Aún se están analizando N archivos** o acepta que puedan aparecer más grupos después.
- Abre cada copia que vayas a conservar desde su ruta y confirma que es accesible donde esperan los colaboradores.
- **Eliminar** solo aparece si el miembro tiene `delete_any_file` o `delete_own_files`. El servidor limita el permiso de archivos propios a los subidos por ese miembro.
- Los archivos bloqueados o que estén dentro de carpetas bloqueadas o de copias de seguridad de WordPress bloqueadas pueden provocar el rechazo de todo el lote. Un gestor con permiso debe quitar deliberadamente el bloqueo propio del archivo. Desbloquear su vista previa no permite eliminar. En cambio, puedes desbloquear para tu cuenta una carpeta superior con su contraseña válida. Resuelve la protección correspondiente o quita esas selecciones antes de reintentar.

## Pasos

1. Abre **Duplicados** en el espacio de trabajo previsto. Elige copias individuales o **Seleccionar todos salvo el más reciente** y revisa las casillas.
2. Lee los bytes seleccionados del resumen: suma el tamaño completo de cada copia marcada. Estima el contenido que deja de estar activo. La cuota no se libera en la papelera.
3. Pulsa **Eliminar N**. El título es **¿Mover N archivos a la papelera?** y la explicación dice **Irán a la papelera; no se eliminarán definitivamente.**
4. Si avisa de grupos con todas sus copias elegidas, pulsa **Cancelar** y deja una, salvo que quieras quitar todo el contenido. El escritorio permite elegirlas todas, pero avisa de la consecuencia.
5. Pulsa **Mover a la papelera**. Se envían hasta **500 ID de archivo por solicitud**, dividiendo selecciones mayores en grupos sucesivos.
6. Espera a **Movido a la papelera** y **Se han movido N archivos a la papelera.** Se quita la selección y se actualizan Duplicados y Archivos.
7. Abre la copia conservada en su carpeta prevista. Revisa Eliminados si necesitas confirmar o restaurar una copia movida. Solo puedes restaurarla mientras siga en la papelera.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interfaz del espacio de trabajo de dosya de escritorio para volver a Archivos y verificar la copia conservada." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Tras limpiar, comprueba el archivo conservado desde Archivos y usa Eliminados para recuperarlo si hace falta. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Las copias autorizadas dejan los grupos activos y aparecen en la papelera de la nube. Se revocan sus enlaces para compartir activos. La copia conservada sigue en la carpeta revisada. El almacenamiento contabilizado no cambia hasta una eliminación definitiva posterior: el espacio por liberar de la confirmación no significa que la cuota se libere de inmediato.

Con más de 500 archivos, la limpieza no es una única operación indivisible. Cada grupo es una solicitud. Si falla uno posterior, los anteriores pueden estar ya en la papelera. La actualización muestra lo ocurrido. En una solicitud, un archivo visible bloqueado o un ID fuera del límite permitido rechaza todo el lote antes de eliminar.

## Solución de problemas

**Falta Eliminar.** Tu rol no tiene ninguno de los dos permisos de eliminación. Pide a un administrador del espacio de trabajo que quite las copias o te asigne la capacidad adecuada.

**«No se pudo eliminar» indica «No delete permission».** Tu rol no tiene ninguna capacidad de eliminación. Pide a un administrador del espacio de trabajo que limpie o cambie el rol.

**El error indica «This file is locked and cannot be deleted».** Pide a un gestor con permiso que quite el bloqueo propio solo si quieres eliminar el archivo, o exclúyelo. Desbloquear la vista previa no cambia el modo guardado ni permite eliminarlo. Ante **This file is inside a locked folder. Unlock the folder to delete it.**, introduce antes la contraseña válida de la carpeta superior: esa concesión personal puede superar su control de acceso.

**El aviso no coincide con lo movido.** Si solo tienes `delete_own_files`, el servidor filtra tus subidas, pero el aviso de éxito usa el recuento seleccionado. Da prioridad a las vistas actualizadas de Duplicados y Archivos.

**Se movieron archivos antes del error.** Puede pasar entre grupos de 500. Actualiza, compara los duplicados actuales con Eliminados y reintenta solo las copias revisadas restantes.

**Elegí todas las copias por error.** Si siguen en la papelera de la nube, restaura la necesaria antes de su eliminación definitiva. Esta es irreversible y no se puede recuperar desde esta página.

## Guías relacionadas

- [Revisa duplicados exactos](/files/review-duplicates)
- [Restaura archivos eliminados](/files/restore-deleted)
