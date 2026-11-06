---
{
  "articleId": "hc-preview-image-load-failure",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona una vista previa de imagen que no carga",
  "summary": "Diagnostica fallos de miniatura, original o decodificación HEIC en la web. Conserva y prueba el archivo de origen descargado sin editarlo.",
  "category": "files",
  "articleSlug": "preview-image-load-failure",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/web/src/components/file-preview-image.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/thumb.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "fallo de carga de vista previa de imagen",
    "Solucionar problemas de vista previa de archivos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb96dda868c2907bf50946c0e03fe4384b0e419c695eb97cd96e790957029c93"
}
---
El visor de imágenes de la web prueba varias vías antes de desistir. Para imágenes normales pide una miniatura al servidor y después el original sin procesar; para HEIC pide primero una miniatura WebP y puede pasar a decodificar en el navegador.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" alt="Recuperar una vista previa de imagen: verifica el archivo y la versión, vuelve a abrirla una vez, prueba el original descargado en una aplicación de confianza e indica los datos exactos del fallo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recuperar una vista previa de imagen: verifica el archivo y la versión, vuelve a abrirla una vez, prueba el original descargado en una aplicación de confianza e indica los datos exactos del fallo. <a class="workflow-map-full" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si fallan todas las vías, el visor sustituye la imagen por el icono del tipo de archivo. No muestra un botón específico para reintentar ni un error de imagen detallado. Abrir otro archivo o versión restablece el estado de fallo de la vista previa.

## Pasos

1. En la vista previa, confirma el nombre del archivo, la versión elegida y el tamaño mostrado en los detalles del visor.
2. Deja que terminen las vías alternativas de carga: convertir un HEIC o cargar un original grande puede tardar más que una miniatura normal.
3. Confirma que la red y la sesión estén activas. Cierra y vuelve a abrir una vez la misma versión de la imagen.
4. Si vuelve a aparecer el icono del archivo en vez de la imagen, elige **Descargar** en la cabecera para conservar los bytes originales.
5. Abre la descarga en una aplicación de imágenes de confianza y comprueba si se decodifica a resolución completa.
6. Indica el nombre, la versión, el formato y el tamaño, y si se abre el original descargado. Durante el diagnóstico, no guardes cambios sobre el origen.

Si la descarga funciona y la vista previa no, el fallo apunta a la miniatura o a la decodificación del navegador. Si también falla la descarga o no se decodifica, apunta al acceso, a bytes incompletos, a una extensión engañosa o a daños en el origen. El límite de memoria del Worker de 128 MB puede llevar las HEIC muy grandes a decodificarse en el navegador: es una alternativa prevista, no pérdida de datos.

## Resultado esperado

La vista previa se muestra mediante la miniatura, el original sin procesar o la decodificación HEIC, o se descarga el original intacto y se aísla el fallo con suficientes datos de versión y formato para investigarlo.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Gestiona las vistas previas no compatibles](/files/preview-unsupported-download)
