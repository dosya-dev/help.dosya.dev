---
{
  "articleId": "hc-preview-pdf-load-failure",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona problemas de vista previa de un PDF",
  "summary": "Diagnostica fallos de vista previa de PDF con el error exacto y Descargar. Distingue problemas de acceso o red de daños en la estructura del PDF.",
  "category": "files",
  "articleSlug": "preview-pdf-load-failure",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/raw.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "fallo de carga de vista previa PDF",
    "Solucionar problemas de vista previa de archivos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b86367bbc7ca3ef505247aebd3b4db866e7d63fd90579dec0b3bfbaedf870ceb"
}
---
El visor PDF de la web lee el archivo en bloques de 1 MiB y solo dibuja las páginas cercanas a la actual. Así puede abrir PDF grandes sin descargar todo el documento antes de mostrar la primera página.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" alt="Recuperar la vista previa PDF: verifica la versión, reintenta con una sesión estable, usa Descargar en la tarjeta de error y prueba los mismos bytes en un lector PDF de confianza." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recuperar la vista previa PDF: verifica la versión, reintenta con una sesión estable, usa Descargar en la tarjeta de error y prueba los mismos bytes en un lector PDF de confianza. <a class="workflow-map-full" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si pdf.js no puede cargar el documento, el visor muestra **No se pudo mostrar este PDF** y **Puede que el archivo esté dañado o use funciones no compatibles.** La misma tarjeta ofrece **Descargar**. Ese mensaje por sí solo no indica si el fallo se debe a los bytes, la red, el acceso o la estructura del PDF.

## Pasos

1. Comprueba el nombre del archivo y la versión activa para no confundir una revisión anterior con el PDF más reciente.
2. Tras un fallo de carga, vuelve a cargar el visor una vez con una sesión activa y conexión estable.
3. Si aparece la primera página, ve a la página del problema y espera a que se dibujen las páginas cercanas.
4. Cuando aparezca **No se pudo mostrar este PDF**, elige **Descargar** en esa tarjeta.
5. Usa **Descargar**, abre el PDF descargado en un lector de confianza para ordenador y prueba la misma página.
6. Indica el ID o nombre del archivo, la versión, el tamaño, la página que falla y si se abre la descarga. Conserva el original sin cambios.

Si la descarga se abre bien, el problema queda limitado al navegador, la entrega por rangos o una función PDF que pdf.js no admite. Si otro lector rechaza la misma descarga, consigue otra copia del origen o repárala fuera de dosya. Súbela como nueva versión solo tras conservar el original.

## Resultado esperado

El PDF se muestra y permite ir a la página probada, o la tarjeta de error ofrece una descarga intacta para comparar. El diagnóstico distingue la vista previa de los daños en el origen almacenado.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Gestiona las vistas previas no compatibles](/files/preview-unsupported-download)
