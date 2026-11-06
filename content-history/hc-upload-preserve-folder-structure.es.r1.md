---
{
  "articleId": "hc-upload-preserve-folder-structure",
  "locale": "es",
  "revision": 1,
  "title": "Conserva la estructura de carpetas al subirlas",
  "summary": "Usa Seleccionar carpeta o arrastra una carpeta, deja que dosya cree primero las carpetas superiores y revisa las ramas omitidas para conservar la estructura.",
  "category": "uploading",
  "articleSlug": "upload-preserve-folder-structure",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-15; no se probó el comportamiento en producción para esta revisión. Verificado con: apps/web/src/pages/uploads.tsx; apps/web/src/lib/upload-drop.ts; apps/web/src/lib/dropped-entries.ts; apps/web/src/lib/folder-upload.ts; apps/api/src/pages/api/folders/index.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "conservar estructura de carpetas al subir",
    "preparación y comprobaciones antes de subir",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4bb39c624cea4ceb963010f513774cff38bdfb13a9821f8025a274614e9c674"
}
---
Usa **Seleccionar carpeta** o arrastra una carpeta hasta **Suelta aquí archivos o carpetas para subirlos**. El navegador da la ruta relativa de cada archivo. dosya crea las carpetas superiores antes que sus subcarpetas y envía cada archivo a su carpeta. Elegir archivos sueltos no incluye un árbol de carpetas.

Cada operación con una carpeta acepta los primeros 2.000 archivos. Arrastrar o soltar un directorio permite conservar carpetas vacías mediante la FileSystem Entry API. **Seleccionar carpeta** reconstruye directorios solo a partir de las rutas relativas de los archivos, así que omite los directorios completamente vacíos. Se omiten `.DS_Store`, `Thumbs.db`, `desktop.ini` y las entradas AppleDouble `._`. Necesitas `access_upload`, `upload_files` y `create_folders`. Sin permiso para crear carpetas, dosya omite los archivos de las ramas afectadas en lugar de agruparlos sin estructura en el destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" alt="Mapa de subida en cuatro pasos: destino, selección o arrastre que conserva carpetas vacías, revisión de filas anidadas y comparación de rutas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa <strong>Seleccionar carpeta</strong> para las rutas que contienen archivos, o arrastra y suelta si necesitas conservar directorios completamente vacíos. Después, revisa las filas anidadas y las rutas resultantes. <a class="workflow-map-full" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Subidas** y usa **Carpeta**, en **Opciones de subida**, para elegir la carpeta que contendrá la carpeta superior que vas a subir.
2. Elige **Seleccionar carpeta** para reconstruir los directorios presentes en las rutas de los archivos, o arrastra el directorio si también necesitas conservar las carpetas completamente vacías. No uses **Elegir archivos** si necesitas rutas relativas.
3. Acepta la solicitud de acceso a la carpeta del navegador y mantén la pestaña abierta mientras dosya indica **Recreating N folders, then uploading**.
4. Despliega **Cola de subida** para revisar las filas de carpetas anidadas, el número de archivos, los bytes totales y los fallos. Los árboles de más de 50 filas visibles muestran al principio solo el nivel superior.
5. Si dosya indica **No se pudieron crear algunas carpetas**, anota cuántas carpetas han fallado y cuántos archivos se han omitido, corrige el problema de permisos, bloqueo o nombre indicado y vuelve a intentar subir esa rama.
6. Cuando todos los archivos previstos indiquen **Hecho**, elige **Ir a la ubicación** en algunas filas representativas y compara las rutas de carpetas y subcarpetas con el árbol de origen.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vista de archivos de dosya con una carpeta Client delivery y la acción de subida resaltada antes de elegir un árbol de carpetas." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Abre el destino previsto en Archivos antes de iniciar la subida de carpetas para que el árbol reconstruido quede en la carpeta superior correcta. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El destino elegido contiene la jerarquía compatible que representa la selección. Los archivos aceptados siguen sus rutas relativas. Los directorios vacíos se conservan solo cuando el navegador los proporciona al arrastrar o soltar un directorio. Los archivos de origen del dispositivo no se mueven ni se eliminan.

**Demasiados archivos a la vez** significa que solo se han puesto en cola los primeros 2.000 archivos. El aviso indica cuántos se han omitido y debes añadirlos por separado. **You don't have permission to create folders** requiere que un propietario o administrador cambie el rol. Si falla una carpeta superior, también fallan sus descendientes y sus archivos quedan fuera de la cola, lo que evita perder la estructura sin aviso.

## Guías relacionadas

- [Subir archivos y carpetas a dosya](/uploading/files-and-folders)
- [Sigue las filas de carpetas anidadas en la cola de subida](/uploading/progress-and-states)
