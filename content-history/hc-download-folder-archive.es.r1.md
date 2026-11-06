---
{
  "articleId": "hc-download-folder-archive",
  "locale": "es",
  "revision": 1,
  "title": "Descarga una carpeta de la nube como archivo comprimido ZIP",
  "summary": "Descarga una carpeta de dosya con sus rutas anidadas, identifica contenido protegido o vacío y resuelve los límites exactos de tamaño y número de archivos del archivo comprimido.",
  "category": "uploading",
  "articleSlug": "download-folder-archive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron la acción contextual de carpeta, las reglas de entradas recursivas y los rechazos en apps/web/src/pages/files.tsx, apps/api/src/lib/archive-entries.ts y apps/api/src/pages/api/files/download-archive.ts. Solo pruebas del repositorio local; sin solicitudes en producción. Comprobación puntual el 23/10/2026 con apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts y apps/api/src/lib/workspace-do/repo/gates.ts: ZIP respeta accesos personales a carpetas antecesoras, pero excluye siempre archivos con modo propio view_only/full_lock. Desbloquear la vista previa no altera ese modo guardado. Se conserva la fecha de revisión completa; sin descarga en producción.",
  "related": [
    "hc-large-folder-download",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "descargar carpeta de la nube",
    "archivo comprimido ZIP de carpeta",
    "descargar árbol de carpetas",
    "descarga de almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "6856187d640c8a639baf43eb78bfc5cdeabca80049f851e4a86e73e0bc9c6705"
}
---
Descargar una carpeta crea un ZIP por transmisión con los archivos descargables de esa carpeta y sus subcarpetas. Conserva las rutas hasta cada archivo incluido. Las carpetas descendientes vacías no aparecen: el ZIP contiene entradas de archivos, no entradas independientes de carpetas.

Necesitas un rol del espacio de trabajo con **download_files**. La acción **Descargar** de la carpeta no aparece sin ese permiso. El archivo comprimido no revela contenido tras límites ocultos o bloqueados. Antes de descargar, desbloquea las carpetas antecesoras con contraseña a las que tengas acceso. Para incluir un archivo, un gestor con permiso debe quitar expresamente su modo propio **Solo lectura** o **Contraseña**. Desbloquear su vista previa para ti no basta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" alt="Acción Download del menú de carpeta y descarga ZIP por transmisión que conserva las rutas de archivos anidadas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inicia el archivo comprimido desde la fila de carpeta, espera la descarga y compara la jerarquía extraída con dosya. <a class="workflow-map-full" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos**, confirma el espacio de trabajo y ve a la carpeta superior.
2. Abre primero la carpeta que vas a descargar si necesitas revisar su contenido. Vuelve a la superior cuando la lista sea correcta.
3. Abre el menú de acciones de la fila y elige **Descargar**. En el menú que se abre al hacer clic derecho, aparece entre **Abrir** y **Compartir**.
4. El navegador abre la solicitud de archivo comprimido y empieza a guardar `dosya-download.zip`. Si se acepta el adjunto, la pestaña temporal suele cerrarse al pasar a la lista de descargas.
5. Espera a que el navegador marque el archivo como completado antes de abrirlo, moverlo o renombrarlo.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Fila de carpeta de dosya lista para descargar un archivo comprimido desde Archivos." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Una sola carpeta seleccionada sigue siendo una solicitud de archivo comprimido, aunque su árbol tenga muchos descendientes. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Nombres incluidos y elementos protegidos

En el ZIP, la ruta de cada archivo incluido empieza con el nombre de la carpeta elegida y conserva los segmentos hasta ese archivo. dosya normaliza cada segmento para que pueda extraerse de forma segura. Las rutas coincidentes se conservan con nombres numerados, sin sobrescribirse.

Se excluyen archivos en **Solo lectura**, archivos bloqueados con contraseña y contenido oculto fuera de tu vista disponible. Así el archivo comprimido no revela que existe un nombre protegido. Si esperabas uno, revisa su bloqueo y cada antecesora. Desbloquear una carpeta para ti puede permitir descendientes aptos, pero un archivo con modo propio **Solo lectura** o **Contraseña** sigue excluido aunque desbloquees su vista previa. Pide a un gestor con permiso que quite su bloqueo solo si se pretende permitir descargas y solicita otro archivo comprimido.

## Límites de descarga de carpetas

La preparación del archivo comprimido rechaza árboles con más de **10.000 archivos descargables** con **«Too many files to archive at once (max 10000)»**. El tamaño de origen total no puede superar **5 GiB**; el rechazo es **«Archive too large (max 5 GiB)»**. Son límites por ZIP, independientes del espacio libre en tu ordenador.

Una carpeta realmente vacía devuelve **«This folder is empty - there's nothing to download.»**. Si seleccionaste varias carpetas vacías con la acción en lote, devuelve **«These folders are empty - there's nothing to download.»**. Una carpeta protegida o no disponible puede devolver **«No items found»**, sin explicar qué se ocultó.

## Resultado esperado

Extrae el ZIP en un directorio local nuevo. Compara el nombre de la carpeta superior, las rutas descendientes y una muestra de tamaños de archivos con Archivos. No borres la carpeta de la nube hasta que el archivo comprimido se abra, estén las ramas previstas y se lean archivos representativos.

Si un archivo del ZIP desapareció del almacén de objetos pero seguía en la base de datos, dosya añade el aviso `MISSING - <original filename>.txt` en su ruta. Por ejemplo, `report.pdf` pasa a `MISSING - report.pdf.txt`. El aviso indica que faltan los bytes originales en este ZIP. Prueba **Descargar** del archivo individual; si también falla, indica a soporte el nombre visible del archivo.

## Guías relacionadas

- [Gestiona una descarga de carpeta grande](/uploading/large-folder-download)
- [Verifica el ZIP descargado](/uploading/verify-downloaded-archive)
