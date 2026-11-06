---
{
  "articleId": "hc-pdf-preview",
  "locale": "es",
  "revision": 1,
  "title": "Vista previa de un PDF en dosya",
  "summary": "Abre un PDF con carga por rangos, recorre páginas, ajusta el zoom, busca, imprime y resuelve fallos por daños o incompatibilidad sin editar el archivo.",
  "category": "files",
  "articleSlug": "pdf-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/pdf-viewer/pdf-toolbar.tsx, apps/web/src/lib/use-pdf-find.ts y apps/web/src/components/pdf-viewer/pdf-viewer.test.tsx. No se probó la entrega de PDF en producción ni se realizó ninguna acción en producción.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "vista previa PDF",
    "vistas previas de contenido multimedia y documentos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2816d9a27e8ce4e171b909a34d17706a9a1fb764a533a54c4e2e9fd1ec74248d"
}
---
El visor PDF de la web de dosya lee el archivo PDF almacenado con solicitudes autenticadas por rangos. Pide bloques de 1 MiB y desactiva la precarga completa: puede mostrar la primera página de un documento grande sin descargar antes todos sus bytes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" alt="Vista previa PDF en la web: barra de miniaturas, campo de página, menú de zoom, búsqueda, impresión y recuperación con descarga." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba el total de páginas y una página posterior para confirmar que el documento se ha cargado más allá de la portada. <a class="workflow-map-full" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre un archivo PDF en **Archivos** y confirma su nombre, tamaño y versión elegida. El componente PDF restablece la página y el zoom al cambiar de archivo o versión.
- Desbloquea un archivo con bloqueo completo antes de solicitar bytes. Siguen vigentes la pertenencia al espacio de trabajo, el confinamiento a carpetas, las reglas de archivos ocultos y el permiso de lectura.
- Los formularios interactivos, scripts, firmas y colores exactos de impresión pueden variar respecto a una aplicación PDF dedicada. Descarga el original si esas funciones son decisivas.

## Pasos

1. Espera a que desaparezca el indicador de carga y confirma que la barra indica la página **1 / _total_**.
2. Introduce un número en **Número de página** y pulsa Intro o sal del campo. dosya lee el entero inicial: `2.9` lleva a la página 2. Luego limita el resultado entre la página 1 y la última. Sin entero inicial, vuelve a la página actual.
3. Elige **Mostrar u ocultar barra lateral** para mostrar miniaturas. El navegador guarda esa preferencia en **dosya:pdf-sidebar** para otras vistas previas PDF.
4. Usa **Alejar**, **Opciones de zoom** o **Acercar**. El menú ofrece **Ajustar al ancho**, **Ajustar a la página**, 50 %, 75 %, 100 %, 125 %, 150 % y 200 %; los pasos de zoom llegan al 300 %.
5. Elige **Buscar** para buscar texto y recorre las coincidencias. Al desplazarte se actualiza el campo de página. Para limitar la memoria, solo se mantienen activos los lienzos de la página actual y de las dos a cada lado.
6. Elige **Imprimir** tras guardar los demás trabajos. dosya dibuja todas las páginas a escala 2 en imágenes temporales antes de abrir el diálogo de impresión del navegador. En documentos largos puede llevar tiempo y memoria.
7. Usa **Descargar** en la cabecera del visor para guardar el PDF original si la fidelidad de la vista previa no basta.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Distribución del visor de dosya: identidad del archivo PDF e inspector visibles durante la revisión del documento." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El visor compartido mantiene el nombre, la información de versión y el acceso a la descarga junto a los controles PDF. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Solución de problemas

**No se pudo mostrar este PDF** seguido de **Puede que el archivo esté dañado o use funciones no compatibles.** indica que PDF.js no pudo abrir el documento. Elige **Descargar** y prueba el original sin cambios en otro lector. Si la primera página tarda, puede deberse a la latencia de red y no a daños: los bloques posteriores se obtienen bajo demanda.

La impresión se genera en el dispositivo y no actualiza el archivo en la nube. La búsqueda, los saltos de página, el estado de la barra lateral y el zoom tampoco cambian el PDF almacenado ni su historial de versiones.

## Resultado esperado

La barra indica el total correcto de páginas, permite ir a la página solicitada y el zoom o la búsqueda solo actualizan el visor. Los fallos ofrecen la descarga del archivo original sin crear ni sustituir datos en la nube.

## Guías relacionadas

- [Controles de vista previa multimedia](/files/media-preview-controls)
- [Vista previa de archivos](/files/preview-files)
