---
{
  "articleId": "hc-preview-ebook",
  "locale": "es",
  "revision": 1,
  "title": "Vista previa de un EPUB o libro electrónico en dosya",
  "summary": "Lee libros electrónicos compatibles en la web con índice, búsqueda, marcadores, temas y progreso local. Recupera la lectura si no se abre el libro.",
  "category": "files",
  "articleSlug": "preview-ebook",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/web/src/components/book-viewer.tsx, apps/web/src/lib/reader/readingState.ts, apps/web/src/lib/helpers.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "vista previa de libro electrónico",
    "Vistas previas de documentos y datos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b302d1a0618681152a1c8a6835a034f7c4b3f7ad2685ec66d36d9d71d6ef492f"
}
---
El lector web abre EPUB, MOBI, AZW3, FB2 y CBZ con el motor de lectura incluido. Ofrece navegación por páginas, índice, búsqueda, marcadores, temas de lectura y controles de tamaño de texto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" alt="Vista previa de libros electrónicos: abre un libro compatible, comprueba la sección y el porcentaje, añade un marcador local y confirma que el mismo navegador retoma la lectura cerca de la posición guardada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vista previa de libros electrónicos: abre un libro compatible, comprueba la sección y el porcentaje, añade un marcador local y confirma que el mismo navegador retoma la lectura cerca de la posición guardada. <a class="workflow-map-full" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La línea de posición muestra la sección actual y el porcentaje. La posición se guarda tras una breve pausa al cambiar de página. Los marcadores y el progreso se guardan en este navegador para ese archivo; no se sincronizan con otro navegador ni con la aplicación móvil.

## Pasos

1. Abre un libro electrónico compatible en el visor web de Archivos y espera a que se pueda leer.
2. Usa **Contenido**, **Página anterior** o **Página siguiente** para ir a una sección conocida.
3. Confirma el título de la sección y el porcentaje de la línea de posición.
4. Usa **Buscar en el libro**, un tema de lectura o los controles para reducir o aumentar el texto según necesites.
5. Elige **Marcar esta página** y comprueba que su marcador local se conserva en **Marcadores**.
6. Cierra y vuelve a abrir el mismo libro en el mismo navegador. Confirma que retoma la lectura cerca de la posición guardada.

El lector conserva hasta 200 coincidencias acumuladas por sesión de búsqueda. Si falla la obtención del archivo original, el mensaje incluye **No se pudo descargar el libro (_status_)**; un error del lector puede indicar **No se ha podido abrir este libro.** Descarga el original para probarlo en otro lector. Borrar el almacenamiento del navegador también borra el progreso y los marcadores de este dispositivo.

## Resultado esperado

El libro se muestra con navegación y porcentaje de lectura visibles, y el mismo navegador retoma la posición guardada. Un fallo de descarga o análisis muestra un error en vez de un lector vacío.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Examina archivos comprimidos](/files/archive-preview)
