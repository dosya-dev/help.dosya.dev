---
{
  "articleId": "hc-download-selection-archive",
  "locale": "es",
  "revision": 1,
  "title": "Descarga archivos seleccionados como archivos comprimidos ZIP",
  "summary": "Usa Descargar ZIP en una selección mixta, comprende cuándo dosya crea varios archivos comprimidos y resuelve errores de tamaño, número o permisos.",
  "category": "uploading",
  "articleSlug": "download-selection-archive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron selección, división, mensajes y transmisión en apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts y apps/api/src/pages/api/files/download-archive.ts. Solo pruebas del repositorio local; sin solicitudes en producción. Comprobación puntual el 23/10/2026 con apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts y apps/api/src/lib/workspace-do/repo/gates.ts: ZIP respeta accesos personales a carpetas antecesoras, pero siempre excluye archivos con modo propio view_only/full_lock. Desbloquear la vista previa no altera ese modo guardado. Se conserva la fecha de revisión completa; sin descarga en producción.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "descargar archivos seleccionados",
    "descargar ZIP",
    "varias descargas ZIP",
    "descarga de archivo de la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "c2c552bd418a37fdb38a8d07639e679570ff45859331eb335528f218053470f5"
}
---
Usa **Descargar ZIP** para una descarga local de varios archivos o carpetas seleccionados. dosya transmite cada archivo comprimido al navegador sin construir el ZIP entero en la memoria de la página.

El control solo aparece si tu rol del espacio de trabajo tiene **download_files**. La creación del archivo comprimido protege contenido bloqueado u oculto: omite archivos o ramas que no puedas descargar sin revelar su nombre. Desbloquea las carpetas antecesoras con contraseña permitidas antes de elegir su contenido apto. Un archivo con modo propio **Contraseña** o **Solo lectura** sigue excluido aunque desbloquees su vista previa para ti. Un gestor con permiso debe quitar expresamente ese bloqueo si se pretende incluirlo en ZIP.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" alt="Selección de archivos de dosya, Download ZIP, descarga del archivo comprimido y revisión de cada entrada prevista." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige las filas previstas, inicia Descargar ZIP y revisa el archivo comprimido antes de compartir o borrar las copias de la nube. <a class="workflow-map-full" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos** y entra en el espacio de trabajo y la carpeta con los elementos.
2. Selecciona cada archivo o carpeta. La barra de acciones en lote indica cuántos hay.
3. Revisa los nombres destacados y elige **Descargar ZIP**.
4. Lee la confirmación. Al solicitar un archivo comprimido aparece **Descarga iniciada** con «El navegador está preparando tu ZIP.». Una selección mayor puede indicar «Hay demasiados elementos para un solo archivo. Se descargarán en *N* archivos ZIP.».
5. Confirma en la lista del navegador que cada ZIP previsto se complete.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Vista Files de dosya con varias filas seleccionadas y la descarga Download ZIP disponible en la barra de acciones en lote." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barra de acciones en lote envía los ID de archivos y carpetas seleccionados a la descarga de archivo comprimido. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cuándo se crean varios ZIP

Caben hasta **300 ID seleccionados** en una solicitud de descarga. Una selección mayor se divide en partes de hasta 300 ID, separando partes de carpetas y de archivos. Una acción inicia como máximo **20 descargas**.

Si hacen falta más de 20 partes, no empieza ninguna descarga. **Problema con la descarga** indica cuántas se necesitan y que 20 es el máximo. Quita parte de la selección, descarga lo que queda y repite con los elementos quitados.

Cada archivo comprimido ZIP sigue sujeto a los límites del servidor: hasta **10.000 archivos incluidos** y **5 GiB** de bytes de origen. Una carpeta cuenta por todos sus archivos descargables: puede superar cualquiera de los límites aunque solo ocupe una fila seleccionada.

## Contenido del ZIP

Los archivos elegidos directamente aparecen en la raíz del archivo comprimido. Las rutas de una carpeta seleccionada conservan su nombre. Las carpetas descendientes vacías no tienen entrada. Si coinciden dos rutas, la posterior recibe un número, como `report (2).pdf`, sin sustituir la primera copia. dosya usa el nombre de adjunto `dosya-download.zip`.

## Resuelve una selección rechazada o incompleta

- **«Too many files to archive at once (max 10000)»**: elige menos carpetas o descarga una rama grande aparte.
- **«Archive too large (max 5 GiB)»**: divide en grupos con tamaño de origen total inferior a 5 GiB.
- **«You don't have download permission»**: pide al administrador del espacio de trabajo un rol que permita descargar archivos. Reintentar no elude el rol.
- **«No items found»**: actualiza Archivos. Los ID pueden no resolverse ya o todo el contenido puede estar oculto o bloqueado para tu vista.
- **«This folder/file is outside the folder you're confined to»**: vuelve a la carpeta asignada a tu acceso de miembro y elige contenido dentro de ese límite.
- **«Nothing to download - the selection contains no files»**: elige filas con archivos descargables.
- **Solo empezaron algunas descargas por partes**: **Problema con la descarga** indica cantidades, no ID fallidos. Usa tu lista de origen para repetir grupos conocidos menores y verificar rutas, evitando duplicados locales.

## Resultado esperado

Cada ZIP previsto se completa en el navegador. Ábrelos con una herramienta de archivos comprimidos de confianza, compara rutas con los archivos descargables previstos y abre al menos un archivo de cada carpeta anidada incluida. Si un objeto desapareció del almacenamiento durante la transmisión, el ZIP contiene `MISSING - <original filename>.txt` en su lugar. Descarga el original por separado y contacta con soporte si también falla.

## Guías relacionadas

- [Descarga archivos individuales](/uploading/download-files)
- [Revisa un archivo comprimido antes de compartirlo](/uploading/verify-downloaded-archive)
