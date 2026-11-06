---
{
  "articleId": "hc-move-folder",
  "locale": "es",
  "revision": 1,
  "title": "Mueve una carpeta con su contenido",
  "summary": "Mueve toda una carpeta sin copiar datos y resuelve rechazos por rol, copia de seguridad bloqueada, nombre, mismo lugar o ciclos.",
  "category": "files",
  "articleSlug": "move-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/move.ts y apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts. No se probó comportamiento de producción al actualizar documentación.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "mover carpeta",
    "gestión de carpetas",
    "ayuda de dosya",
    "almacenamiento en nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "00e804a57807032ce94577f46b3a268331ef2aadc14399b318fe23130d811bfc"
}
---
Mover cambia el padre de una carpeta y toda su rama activa dentro del mismo espacio de trabajo. No vuelve a subir, duplica ni vuelve a cifrar archivos bajo ella.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/move-folder-workflow-map-2026-10-14.webp" alt="Mover carpeta: ruta original, elegir destino, comprobar ciclos y actualizar ruta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El destino es el nuevo padre de la carpeta raíz. Archivos y carpetas anidados siguen asociados bajo ella. <a class="workflow-map-full" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa un rol con `rename_folders`: permite cambios estructurales de carpetas.
- Para un miembro limitado, la API exige el origen en su rama. Del destino solo comprueba carpeta activa y visible del mismo espacio de trabajo. El selector puede limitar opciones, pero el punto de conexión no aplica al destino la restricción de origen.
- No permite mover ni renombrar copia de seguridad WordPress bloqueada ni meter otra carpeta en su árbol protegido.
- Busca un hermano homónimo en destino: mover nunca fusiona árboles.

## Pasos

1. En **Archivos**, abre el menú de la carpeta de origen y elige **Mover a…** en web/escritorio o **Mover a…** en móvil.
2. En **Mover a carpeta** o **Mover a…**, navega al nuevo padre. El nivel superior la mueve a la raíz del espacio de trabajo.
3. Verifica que la ruta de destino no esté dentro del origen.
4. Pulsa **Mover** o **Mover aquí** y espera **Movido** o **Movido correctamente**.
5. Actualiza la carpeta superior original y confirma que ya no esté ahí.
6. Abre el destino, revisa la ruta nueva y muestras de archivos y subcarpetas anidados.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Selector Mover a carpeta para elegir padre activo de toda la rama." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Elige el padre de la raíz movida; no selecciones hijos aparte. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La carpeta conserva ID, nombre y relaciones descendientes. No cambia el almacenamiento del espacio de trabajo. Tras actualizar listado o instantánea de sincronización, los clientes por ruta ven desaparecer la ruta antigua y aparecer la nueva.

## Solución de problemas

- **«You don’t have permission to move folders.»** Pide `rename_folders` al administrador o pide que la mueva un miembro autorizado.
- **«Destination folder not found.»** Destino eliminado, oculto a tu rol, de otro espacio de trabajo o desactualizado. Actualiza y elige uno visible.
- **«Folder is already here.»** Ya es el padre actual: cancela sin repetir.
- **«Cannot move a folder into itself»** o **«Cannot move a folder into its own subfolder.»** Sube de nivel o elige otra rama. Nada cambió en el árbol.
- **«A folder with this name already exists in the target folder.»** Renombra uno de los hermanos antes. Conserva árboles separados, sin sobrescribir.
- **Cliente montado muestra ruta antigua.** Actualiza el directorio. La API invalida cachés web, sincronización, WebDAV y S3, pero el cliente puede mostrar brevemente su propia vista guardada.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
