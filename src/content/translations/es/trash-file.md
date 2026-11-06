---
{
  "articleId": "hc-trash-file",
  "locale": "es",
  "revision": 1,
  "title": "Mueve un archivo a los elementos eliminados",
  "summary": "Mueve un archivo a los elementos eliminados, incluye o conserva el vídeo de una Foto en directo, conoce el efecto en el almacenamiento y verifica el borrado recuperable.",
  "category": "files",
  "articleSlug": "trash-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts y apps/api/src/lib/files/purge.ts el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "archivo a papelera",
    "papelera y restauración",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4301b5e2052ab8754fd82d0bda889f9dea8edbfdddd2cabbe0e8d71a5780e52c"
}
---
Eliminar un archivo activo es un borrado recuperable: sale de su carpeta normal y entra en **Eliminado**. Sus bytes siguen usando almacenamiento del espacio de trabajo hasta la eliminación definitiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-file-workflow-map-2026-10-14.webp" alt="Flujo claro y oscuro: elige Eliminar en un archivo, revisa el nombre y el vídeo opcional de una Foto en directo, confirma y abre los eliminados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa muestra el primer borrado, recuperable, antes de la eliminación definitiva posterior. <a class="workflow-map-full" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos**, localiza el archivo activo exacto y revisa su nombre, carpeta y detalles. Tu rol necesita `delete_any_file`, o `delete_own_files` si tú lo subiste.
2. Abre el menú de la fila o del visor y elige **Eliminar**. Se rechazan archivos bloqueados, archivos en carpetas que requieren desbloqueo y contenido de copias de seguridad de WordPress bloqueadas.
3. En **¿Eliminar archivo?**, verifica el nombre. dosya indica que pasa a la papelera y sigue usando almacenamiento hasta su eliminación definitiva.
4. Si es la imagen de una Foto en directo, decide si dejas marcado **También eliminar [nombre del vídeo]**. El vídeo es otro archivo en la nube aunque la biblioteca muestre la pareja junta.
5. Elige **Eliminar** una vez y espera a **Eliminado — Se ha eliminado [nombre].** El botón queda desactivado durante la solicitud para evitar que un segundo clic elimine definitivamente el archivo recién enviado a la papelera.
6. Abre **Eliminado** y busca la fila. Ya no debe aparecer en su carpeta original. Restaurar y Eliminar permanentemente pasan a ser las acciones disponibles en ese estado.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados de dosya: aviso de que la papelera sigue usando almacenamiento y tres entradas eliminadas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vista de eliminados permite recuperar un archivo tras el borrado normal. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Si no se puede eliminar.** La API puede indicar `This file is locked and cannot be deleted`, `This file is inside a locked folder. Unlock the folder to delete it.` o `You don't have permission to delete this file`. Corrige la restricción en vez de confirmar repetidamente.

## Resultado esperado

El archivo sale de la carpeta activa, aparece entre los elementos eliminados y sigue siendo recuperable. El uso de almacenamiento no baja todavía: se conservan los bytes del borrado recuperable.

## Guías relacionadas

- [Restaura un archivo eliminado](/files/restore-deleted)
- [Conoce la eliminación definitiva irreversible](/files/permanently-delete-files)
