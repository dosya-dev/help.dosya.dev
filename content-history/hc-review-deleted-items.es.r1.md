---
{
  "articleId": "hc-review-deleted-items",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los elementos eliminados antes de limpiar",
  "summary": "Revisa nombres, fechas de borrado, carpetas, permisos y uso de almacenamiento entre los eliminados antes de elegir restauración recuperable o limpieza definitiva.",
  "category": "files",
  "articleSlug": "review-deleted-items",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas el 14/10/2026: apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts y apps/web/src/lib/folder-purge.ts. Verificados: visibilidad de eliminados, páginas solo de archivos de 100 por defecto y 500 como máximo, carpetas consultadas aparte, fecha de borrado, navegación de raíces de papelera, menús, permisos y resultados de restauración y eliminación definitiva, aviso de cuota, confirmaciones exactas y borrado limitado de carpetas. Solo revisión local de fuentes e interfaz. No se modificó la papelera en producción.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "revisar elementos eliminados",
    "papelera y restauración",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "ed5ceff04228481100f1fa2499247073d4d2feb05e24b416563bfe9869bcbe04"
}
---
Usa **Eliminado** para decidir antes de restaurar o eliminar definitivamente. Los bytes de la papelera siguen contando en el almacenamiento del espacio de trabajo. Una vez eliminado definitivamente un archivo o carpeta, ya no se recupera.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" alt="Revisión de eliminados: elige el espacio de trabajo, revisa las fechas de borrado, navega por las carpetas de papelera y distingue restaurar de eliminar definitivamente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa el espacio de trabajo y la raíz de papelera correctos. Muestra las fechas exactas si hace falta y distingue la restauración recuperable de la eliminación definitiva irreversible. <a class="workflow-map-full" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Elige el espacio de trabajo, abre **Archivos** y selecciona **Eliminado** en la barra lateral. Solo aparece con **Eliminar archivos propios** o **Eliminar cualquier archivo**, los mismos permisos que rigen la restauración y la eliminación definitiva.
2. Usa la vista de lista si importa la fecha. En los eliminados, **Modificado** pasa a ser la columna obligatoria **Eliminado** y muestra `deleted_at`. Abre **Columnas** y activa **Fechas exactas** para ver fecha y hora locales completas, no relativas.
3. Usa **Buscar archivos…** y ordena por **Más reciente** o **Más antiguo** para acotar la lista actual. Las 100 entradas por defecto y 500 máximas solo limitan los archivos. Las carpetas de papelera se consultan aparte, fuera de ese límite. Revisa más páginas antes de dar un archivo por ausente.
4. Abre una carpeta eliminada para revisar descendientes. Todas ofrecen **Abrir** e **Información**. Solo las raíces de papelera de nivel superior sobre las que tu rol puede actuar ofrecen además **Restaurar** y **Eliminar permanentemente**. Los descendientes eliminados con una carpeta se gestionan desde esa raíz.
5. Haz clic derecho en un archivo eliminado. Si puedes restaurarlo o eliminarlo definitivamente, solo ofrece **Restaurar** y **Eliminar permanentemente**. Si no puedes actuar, solo muestra **Información**. Esas filas no abren el visor ni los detalles normales. Nunca ofrecen renombrar, mover, compartir, descargar, bloquear ni ocultar.
6. Para recuperar, elige **Restaurar**. Si la carpeta que contiene el archivo sigue en la papelera, devuelve `This file's folder is in the trash - restore the folder first`. Una carpeta restaurada vuelve a su carpeta superior anterior si aún existe y está activa. Si también ha desaparecido, el mensaje web explica que vuelve a la raíz del espacio de trabajo.
7. Para limpiar, selecciona solo filas verificadas y elige **Eliminar permanentemente**. Lee **No se puede deshacer.** Elegir una carpeta incluye todos sus archivos y subcarpetas.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados de dosya con archivos y carpetas para revisar fechas y elegir restauración o eliminación definitiva." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vista de eliminados limita las acciones sobre archivos a inspeccionar, restaurar o eliminar definitivamente según los permisos. Las carpetas siguen siendo navegables. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Con **Eliminar archivos propios**, un rol solo puede actuar sobre los archivos que subió y las carpetas que creó. **Eliminar cualquier archivo** cubre elementos de otros miembros. El contenido oculto sigue sujeto a su visibilidad. Un miembro limitado a una carpeta no puede abrir los eliminados y recibe `Trash is not available to a folder-confined member`. `You don't have permission to restore this file` o el mensaje equivalente de carpeta indica un problema de rol o propiedad.

La eliminación definitiva de archivos borra objetos almacenados y metadatos y libera los bytes contabilizados. Las carpetas grandes se vacían con solicitudes repetidas limitadas. El diálogo informa de los archivos retirados. Cancelar impide iniciar más solicitudes tras resolverse las que están en curso. Una carpeta vaciada a medias sigue en la papelera y puede necesitar otra pasada. Un paso de progreso completado no demuestra que haya desaparecido todo el árbol.

El aviso indica: **Los elementos de la papelera siguen ocupando espacio. Elimínalos permanentemente para liberar espacio.** Restaurar no exige cuota extra: los bytes ya contaban durante su estancia en la papelera. Los archivos restaurados conservan su estado oculto y sus bloqueos. No se recrean los enlaces para compartir revocados al borrarlos.

Sin elementos, se muestra exactamente **Papelera vacía**. Si falta una fila esperada, comprueba el espacio de trabajo, el permiso según la propiedad, la restricción de carpetas, la visibilidad de los ocultos, la búsqueda, la página y si la conservación programada ya la eliminó definitivamente.

## Resultado esperado

Antes de limpiar puedes identificar cada candidato por nombre, fecha de borrado, carpeta de papelera y acción permitida. Los registros restaurados vuelven a una ubicación activa. Los eliminados definitivamente y sus bytes desaparecen sin recuperación.

## Guías relacionadas

- [Restaura elementos eliminados](/files/restore-deleted)
- [Elimina archivos definitivamente](/files/permanently-delete-files)
