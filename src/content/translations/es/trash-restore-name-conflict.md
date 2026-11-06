---
{
  "articleId": "hc-trash-restore-name-conflict",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un conflicto de nombre al restaurar",
  "summary": "Resuelve rechazos por nombre al restaurar archivos, conoce la numeración automática de la carpeta raíz y verifica el destino sin sobrescribir otro registro.",
  "category": "files",
  "articleSlug": "trash-restore-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts y apps/api/src/lib/files/purge.ts el 2026-10-14. No se consultó producción. Revisión pendiente de publicación. Comprobación específica el 23/10/2026: verificados el control previo de archivos y la respuesta alternativa a conflictos de unicidad en apps/api/src/pages/api/files/[id]/index.ts, el rechazo transaccional de ramas y los nombres de carpeta raíz en apps/api/src/pages/api/folders/[id]/index.ts, y las pruebas de conflictos al restaurar. Corregida la afirmación obsoleta de coexistencia con el mismo nombre. Se conserva la fecha de revisión original del artículo completo. Sin acciones en producción. Comprobación específica el 23/10/2026: nombres de carpeta raíz disponibles verificados en apps/api/src/lib/folder-trash.ts, apps/api/src/lib/workspace-do/repo/folders.ts y folder-trash.unit.test.ts. Los sufijos empiezan en (2), no en (1). Corregidos ambos ejemplos. Se conserva la fecha de revisión original del artículo completo. Sin acciones en producción.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "papelera restaurar conflicto de nombre",
    "Conservación y limpieza de elementos eliminados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "820fce3cfdc591cfccf171eea6a55fe5a5bff19d9d8e32016ed0f5a355a27190"
}
---
Depende del tipo de elemento. La restauración de un archivo se rechaza con `409 name_conflict` si ya hay otro archivo activo del mismo nombre en el destino. No sustituye ni renombra ninguno sin avisar. La carpeta raíz recibe un nombre disponible, como `Photos (2)`, pero un archivo con nombre conflictivo dentro de la rama puede impedir toda la restauración.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: identifica un archivo o carpeta eliminados, revisa el destino, restaura y lee el nombre resultante." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa distingue el cambio de nombre automático de carpetas del proceso de restaurar archivos. <a class="workflow-map-full" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Eliminado**, identifica si es archivo o carpeta. Compara fechas y detalles antes de actuar sobre un nombre repetido.
2. Revisa el destino original si lo conoces. Si ya hay allí una carpeta con ese nombre, espera que la restaurada reciba el siguiente nombre numerado disponible.
3. Elige **Restaurar** en una fila. Necesitas el permiso de borrar elementos propios o ajenos que corresponda. El punto de conexión reutiliza esas reglas de rol.
4. En carpetas, lee el nombre devuelto por el aviso. dosya usa el nombre final elegido por el servidor, no el antiguo de la fila de papelera.
5. Si el archivo no se restaura porque ya existe otro con ese nombre, déjalo en la papelera y revisa el registro activo del destino. Renombra o mueve el archivo activo en conflicto solo tras verificar su identidad. Después, vuelve a usar Restaurar. Restaurar una carpeta también puede dar un conflicto de archivo en su rama. Ese fallo deja la rama en la papelera.
6. Renombra o reubica un elemento restaurado solo tras confirmar cuál es cada registro. Los nombres de archivos admiten hasta 255 caracteres. Los de carpetas, hasta 100, y deben seguir siendo un único segmento de ruta.

**Otros impedimentos.** Si la carpeta que contiene el archivo sigue en la papelera, falla con `This file's folder is in the trash - restore the folder first`. Una carpeta eliminada con otra se restaura desde la raíz de papelera de ese padre.

## Resultado esperado

La carpeta raíz puede volver con un nombre disponible como `Name (2)`. Si un archivo activo tiene el mismo nombre, se informa del conflicto, sin duplicar nombres ni sobrescribir bytes. Resuelve el registro activo correcto antes de reintentar y verifica el destino final restaurado.

## Guías relacionadas

- [Revisa los eliminados antes de restaurar](/files/review-deleted-items)
- [Restaura archivos y carpetas eliminados](/files/restore-deleted)
