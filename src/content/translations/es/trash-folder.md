---
{
  "articleId": "hc-trash-folder",
  "locale": "es",
  "revision": 1,
  "title": "Mueve una carpeta a los elementos eliminados",
  "summary": "Mueve una rama de carpetas a los elementos eliminados. Conoce los permisos, bloqueos, enlaces revocados, almacenamiento retenido y límites de la eliminación definitiva.",
  "category": "files",
  "articleSlug": "trash-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/folder-trash.ts y pruebas de papelera de carpetas. No se probó en producción en esta actualización. Comprobación específica el 23/10/2026: limpieza de archivos según el plan y de carpetas desde las hojas en apps/api/src/pages/api/internal/files/purge-trash.ts y sus pruebas unitarias. Corregida la afirmación obsoleta de ausencia de caducidad automática. Se conserva la fecha de revisión original del artículo completo. Sin acciones en producción.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "carpeta a papelera",
    "papelera y restauración",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "e6c324e9f5148344a870af213f64c5dec2af2b352ae74fddce967043dc348bb1"
}
---
Eliminar una carpeta activa suele mover su rama autorizada a **Eliminado**. Se puede recuperar hasta la eliminación definitiva manual o automática. La limpieza diaria de la papelera aplica el plan efectivo del propietario: el contenido puede eliminarse tras siete días en Free o 30 en planes de pago. Las carpetas hoja vacías se eliminan después de su contenido. Un árbol puede desaparecer en varias ejecuciones.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-folder-workflow-map-2026-10-14.webp" alt="Borrado de carpetas: revisa la rama, localiza la raíz recuperable en los eliminados y distingue la eliminación definitiva posterior." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El primer borrado registra una raíz de papelera para toda la rama autorizada y mantiene sus bytes recuperables. <a class="workflow-map-full" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Para una carpeta creada por ti, necesitas `delete_own_files`. Si la creó otro miembro, `delete_any_file`. Cada descendiente activo debe cumplir las reglas de propiedad y bloqueos.
- Un bloqueo directo `view_only` o `full_lock`, un antecesor sin desbloquear, un archivo descendiente bloqueado o una copia de seguridad de WordPress protegida pueden impedir el borrado.
- Los miembros limitados a una carpeta solo pueden borrar dentro de su rama asignada.
- Se revocan los enlaces para compartir activos de la raíz, subcarpetas y archivos descendientes. Restaurar el árbol no los reactiva.

## Pasos

1. Abre el menú de la carpeta y elige **Eliminar**.
2. Lee **¿Eliminar carpeta?** y verifica el nombre de la raíz. En una selección en lote, lee **¿Eliminar los elementos seleccionados?** y el aviso de que incluye todo el contenido de las carpetas seleccionadas.
3. Pulsa **Eliminar** una vez. No repitas la acción de API fuera de la interfaz: otro DELETE sin opciones sobre una raíz ya en la papelera inicia la eliminación definitiva.
4. Espera a **Eliminado** y abre **Eliminado** desde la navegación de Archivos.
5. Localiza la raíz por su nombre visible original. Los descendientes siguen ligados a ella y quizá no aparezcan por separado en la vista plana de eliminados.
6. Si necesitas la rama, elige **Restaurar** antes de que venza el plazo de conservación. Si no, espera a la limpieza automática según el plan o usa **Eliminar permanentemente** tras confirmar que ya no la necesitas.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados de dosya con una carpeta raíz en la papelera y acciones de restaurar y eliminar permanentemente." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La entrada de eliminados representa todo el árbol incluido. La eliminación definitiva actúa sobre sus archivos descendientes y filas de carpetas. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La raíz y sus descendientes autorizados desaparecen de la navegación activa y las instantáneas de sincronización. Se conservan las relaciones entre elementos, los bytes y su consumo de almacenamiento para poder restaurarlos. Los enlaces para compartir existentes figuran revocados y dejan de mostrar el contenido eliminado.

## Solución de problemas

- **«This folder is locked and cannot be deleted.»** Quita o cambia el bloqueo directo de la carpeta antes de reintentar.
- **«This folder is inside a locked folder. Unlock the folder to delete it.»** Desbloquea la cadena de antecesores con la misma cuenta.
- **«This folder contains a locked file and cannot be deleted.»** Busca ese descendiente y resuelve su bloqueo. dosya no lo dejará atrás sin avisar.
- **«This folder contains items you don’t have permission to delete.»** Un descendiente pertenece a otro miembro y tu rol carece de `delete_any_file`. Pide a un miembro autorizado que elimine el árbol.
- **La raíz no aparece en los eliminados.** Actualiza el espacio de trabajo actual y verifica que la primera solicitud haya tenido éxito. Una raíz oculta o no autorizada puede omitirse en un lote.
- **El almacenamiento no ha bajado.** Es normal con la papelera recuperable. Solo la eliminación definitiva completada libera los bytes almacenados.

## Guías relacionadas

- [Restaura elementos eliminados](/files/restore-deleted)
- [Elimina archivos definitivamente](/files/permanently-delete-files)
