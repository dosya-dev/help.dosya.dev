---
{
  "articleId": "hc-archive-browse",
  "locale": "es",
  "revision": 1,
  "title": "Explora carpetas dentro de un archivo comprimido",
  "summary": "Explora carpetas y filtra entradas de archivos comprimidos ZIP, ISO e IMG sin extraerlos. Conoce los límites y resultados incompletos del listado en dosya.",
  "category": "files",
  "articleSlug": "archive-browse",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts y apps/api/src/lib/container/iso/directory.ts. No se repitieron pruebas en producción.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "explorar archivo comprimido",
    "herramientas de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ba601d1236cda44ffd910a5e068d8b24677f7bda14235e593831853e1053669"
}
---
El árbol del archivo comprimido permite examinar rutas anidadas sin crear carpetas en dosya ni copiar bytes de entradas. La web y el escritorio usan un árbol desplegable; el móvil muestra un nivel de directorio cada vez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-browse-workflow-map-2026-10-14.webp" alt="Explora archivos comprimidos: directorios cerrados, filtro de nombres, resultados anidados y aviso de listado incompleto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Despliega solo las carpetas necesarias y usa el filtro para mostrar descendientes coincidentes sin extraer el archivo comprimido. <a class="workflow-map-full" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo funciona el árbol

El servicio lee registros del directorio central ZIP o de directorios ISO 9660 y devuelve entradas seguras para mostrar. Identifica cada entrada por su índice en el directorio, no por una ruta de extracción del solicitante. La interfaz construye carpetas con esos nombres normalizados. Explorar solo cambia el estado local de la interfaz; no descomprime el contenedor en el almacenamiento.

Cada directorio empieza cerrado y muestra el total de archivos descendientes. Los archivos que se pueden abrir muestran su tamaño sin comprimir. Las entradas con contraseña llevan candado; la compresión no compatible tiene otro indicador de no disponible. Esas filas desactivadas pueden recibir el foco para que quienes usan teclado y lector de pantalla puedan oír el motivo.

## Pasos

1. Abre el archivo comprimido y espera a que **Contenido del archivo comprimido** sustituya las filas de carga.
2. Elige una fila de carpeta, o pulsa Intro o Espacio con el foco en ella, para desplegarla. Repite con los directorios inferiores.
3. Elige de nuevo la fila para cerrar esa rama. Al cerrar una carpeta no pierdes ni modificas datos del archivo comprimido.
4. Escribe un fragmento del nombre en **Filtrar entradas**; no distingue mayúsculas. Los archivos coincidentes siguen visibles y sus carpetas superiores se abren para la búsqueda.
5. Vacía el campo para volver a las carpetas que habías abierto manualmente. El filtro no busca dentro de los archivos.
6. Si al pie del árbol aparece **Se muestran las primeras X de Y entradas**, el resultado está incompleto. Examina nombres conocidos en la parte devuelta o descarga todo el archivo comprimido para obtener un listado local completo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Ejemplo de imagen que ilustra el contenido al seguir una ruta anidada en el árbol del archivo comprimido." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Tras seguir una ruta anidada, elige un archivo final y compara el contenido visible con el nombre mostrado en esa rama. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites y archivos comprimidos inusuales

Cada respuesta contiene hasta 20.000 entradas. Los directorios ZIP e ISO tienen un límite de procesamiento de 16 MiB; los nombres decodificados suman como máximo 2 MiB y el recorrido ISO, 400 lecturas de directorio. Superar el límite de nombres o entradas puede devolver un listado recortado. Un directorio mayor puede devolver 413 y pedir que descargues el archivo comprimido.

Un resultado vacío muestra **Este archivo comprimido está vacío.** Puede ser un contenedor vacío o uno cuyos nombres no utilizables se quitaron al crear el árbol seguro. No crea una carpeta vacía en dosya.

Si falta una ruta conocida, vacía primero el campo **Filtrar entradas**, abre sus carpetas superiores y mira el aviso de listado incompleto. Verifica después la versión del archivo. Descarga el original para examinarlo localmente si los límites del servidor impiden deliberadamente un listado completo.

## Resultado esperado

El visor muestra el árbol devuelto y permite llegar a la entrada segura deseada. No mueve los bytes de las entradas hasta que abras una vista previa, descargues o guardes un archivo. Explorar no cambia el almacenamiento en la nube.

## Guías relacionadas

- [Examina archivos comprimidos](/files/archive-preview)
- [Previsualiza archivos](/files/preview-files)
