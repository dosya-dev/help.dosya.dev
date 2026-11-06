---
{
  "articleId": "hc-mobile-preview-ebook",
  "locale": "es",
  "revision": 1,
  "title": "Lee un libro electrónico en la aplicación móvil de dosya",
  "summary": "Lee libros electrónicos compatibles en el móvil. Retoma el progreso, usa índice, búsqueda, temas y marcadores y resuelve fallos de descarga o visualización.",
  "category": "files",
  "articleSlug": "mobile-preview-ebook",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/files/format.ts, apps/mobile/app/file/[id]/read.tsx, apps/mobile/src/reader/BookReader.tsx, apps/mobile/src/reader/ReaderMenu.tsx, apps/mobile/src/reader/TocSheet.tsx, apps/mobile/src/reader/SearchSheet.tsx, apps/mobile/src/reader/ThemesSheet.tsx, apps/mobile/src/reader/readerPrefs.ts, apps/mobile/src/reader/reader-page/main.js, apps/mobile/src/reader/bookCache.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "vista previa de libro electrónico en el móvil",
    "Vistas previas de documentos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9be71b3dcb8bb08fecffce07c696ee94195055af4f4939725a21e998730841ab"
}
---
El lector móvil de dosya admite EPUB, MOBI, AZW, AZW3, CBZ y FB2. No admite CBR: su contenedor RAR no puede abrirse con el lector incluido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" alt="Libro electrónico en el móvil: portada y Leer o Continuar leyendo, preparación de la descarga, navegación por páginas, herramientas del menú del lector y comprobación del progreso guardado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Libros electrónicos en el móvil: abre un libro compatible, elige **Read** o **Continue reading**, espera a la preparación, recorre páginas, usa las herramientas y verifica el progreso. <a class="workflow-map-full" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El visor de archivos muestra una portada generada y **Leer**. Cuando hay progreso guardado, muestra el porcentaje redondeado y cambia el botón a **Continuar leyendo**.

## Pasos

1. Abre un libro electrónico compatible y confirma el nombre, el formato, el tamaño y el distintivo de bloqueo.
2. Toca **Leer** o **Continuar leyendo** y espera a que se descargue el archivo y el lector lo prepare.
3. Con los controles ocultos, toca el cuarto exterior izquierdo o derecho de la zona central de la página para pasar de página. Toca el centro para mostrar los controles.
4. Abre el menú para usar **Contenido**, **Buscar**, **Temas y ajustes**, Compartir y Marcador.
5. Usa Contenido o un resultado de búsqueda para saltar y lee lo suficiente para guardar otra posición y porcentaje.
6. Cierra y vuelve a abrir el libro. Confirma que retoma la posición guardada y muestra el marcador o el progreso esperado.

### Funciones del lector

La búsqueda está disponible para formatos de libro y empieza tras escribir al menos dos caracteres; los modos PDF y texto sin formato no la ofrecen. Contenido incluye el índice y los marcadores guardados. Los temas y el tamaño de letra se conservan entre libros. Los controles **A** pequeña y grande avanzan en pasos de 10 puntos, del 70 % al 200 %, sin superar esos límites. Cada búsqueda completa devuelve hasta 100 posiciones coincidentes: concreta la consulta si el pasaje no aparece en esa lista limitada.

Los enlaces externos solo se pasan al navegador del sistema si su URL se considera segura. Compartir envía el archivo local en caché mediante el menú del sistema.

### Descarga, caché y errores

Los libros sin restricciones usan la caché compartida con límite y pueden volver a abrirse sin descargar otra vez la misma versión. Un libro de solo lectura sigue siendo legible, pero su ruta local temporal se libera al cerrar el lector. Un libro con bloqueo completo sin token de desbloqueo vuelve a los detalles del archivo.

Un error de descarga por red muestra su mensaje y **Reintentar**. Si el proceso WebView termina o el analizador rechaza el archivo, la capa indica **No se pudo abrir este libro.** y ofrece **Reintentar**, **Cerrar libro** y **Detalles del archivo**.

## Resultado esperado

El libro compatible se abre en la posición guardada, la navegación y las herramientas responden, y los marcadores y el progreso se conservan al cerrar. Los archivos restringidos respetan sus reglas de bloqueo y caché temporal.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga en el móvil](/files/mobile-download-file)
