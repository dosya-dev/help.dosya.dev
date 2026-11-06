---
{
  "articleId": "hc-lightroom-export-create-gallery",
  "locale": "es",
  "revision": 1,
  "title": "Crea una galería de cliente al exportar desde Lightroom",
  "summary": "Crea una galería al exportar desde Lightroom. Comprueba su carpeta por fecha, las reglas de conflicto y el enlace mostrado al acabar la subida.",
  "category": "integrations",
  "articleSlug": "lightroom-export-create-gallery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión frente a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua y apps/lightroom/README.md el 14/10/2026. No se consultó el comportamiento de producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "crear galería al exportar desde Lightroom",
    "exportar y archivar desde Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "672776fbe7ff20b4d83b33838baf3746dfd2789bfd0cc1391a287c6f8055aa95"
}
---
El servicio normal de exportación **dosya.dev** puede crear una galería puntual para un cliente sin una colección publicada. Con el destino predeterminado, sube a `Lightroom Exports/<date>/<title>` y devuelve el enlace público al final.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige el servicio dosya.dev de Lightroom para exportar y verifica el espacio de trabajo. Activa Create a client gallery e indica un título distintivo. Exporta las fotos renderizadas y admite sufijos si hay conflictos de carpeta. Abre Your dosya link y verifica título y total de fotos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Elige el servicio dosya.dev para exportar y verifica el espacio de trabajo» y termina con «Abre Your dosya link y verifica título y total de fotos». <a class="workflow-map-full" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre el diálogo Export de Lightroom, elige el servicio **dosya.dev** y confirma que su sección de cuenta indica el espacio de trabajo previsto.
2. Deja **Upload to folder** en `Lightroom Exports/<date>` o introduce otra ruta. `<date>` se sustituye por la fecha actual en formato `YYYY-MM-DD`.
3. Activa **Create a client gallery from this export, titled:** e indica el título que verá el cliente. Si está vacío, será `Gallery YYYY-MM-DD`.
4. Revisa el renderizado JPEG y elige de 1 a 4 en **Uploads at once**. Crear la galería activa por defecto selecciones del cliente y descargas a tamaño completo.
5. Pulsa **Export** y mantén Lightroom abierto durante el renderizado y la subida. Si la carpeta del título predeterminado ya respalda otra galería, dosya prueba sufijos de `(2)` a `(5)`.
6. Lee **Your dosya link**, ábrelo en una ventana privada y comprueba título, total de fotos, orden y descargas antes de enviarlo al cliente.

**Límite de conflictos.** La exportación de galería prueba como máximo cinco carpetas candidatas. Si persiste `folder_in_use`, se detiene la creación. Elige un título o destino más distintivo y vuelve a exportar.

**Recuento de resultados.** Si hay problemas, se muestra `Uploaded N, failed N, not attempted N.` Tres fallos de red consecutivos detienen el trabajo restante. Comprueba el enlace y la carpeta en la nube antes de dar por hecho que llegó toda la selección.

## Resultado esperado

dosya crea una galería en la carpeta de exportación resuelta. Lightroom sube las fotos renderizadas y el diálogo final proporciona un enlace de cliente que abre esa galería.

## Guías relacionadas

- [Configura la publicación desde Lightroom](/integrations/lightroom-configure-publish-service)
- [Reanuda una subida interrumpida](/uploading/progress-and-states)
