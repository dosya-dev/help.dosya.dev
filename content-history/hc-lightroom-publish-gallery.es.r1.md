---
{
  "articleId": "hc-lightroom-publish-gallery",
  "locale": "es",
  "revision": 1,
  "title": "Publica una colección de Lightroom como galería de dosya",
  "summary": "Publica una colección de Lightroom como carpeta y galería de cliente en dosya. Sigue el progreso en directo y contrasta el resumen final con las colas de reintento.",
  "category": "integrations",
  "articleSlug": "lightroom-publish-gallery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión frente a apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua y apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua el 14/10/2026. No se consultó el comportamiento de producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "publicar galería de Lightroom",
    "publicación de galerías de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "02bca18885d48a4ae9b753943861ae4ad24a83447e99847677596b10bdce4cb7"
}
---
Publicar renderiza JPEG, crea o reutiliza una carpeta de galería y un enlace para compartir, sube bytes nuevos o crea versiones de archivos y registra elementos en la galería. Una edición correcta crea una versión del archivo de dosya, no un duplicado, si el archivo remoto guardado sigue en la carpeta de la galería.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" alt="Cuatro pasos en Lightroom: revisa ambas colas de publicación y confirma el espacio de trabajo. Pulsa Publish y sigue el progreso, con 1 a 4 subidas simultáneas. Contrasta los totales publicados y pendientes de reintento. Conserva en cola las fotos fallidas. Abre la galería en una ventana privada y compara orden, portada y acceso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Revisa ambas colas de publicación de Lightroom y confirma el espacio de trabajo» y termina con «Abre la galería en una ventana privada y compara orden, portada y acceso». <a class="workflow-map-full" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Selecciona la colección publicada de dosya y revisa **New Photos to Publish** y **Modified Photos to Re-Publish**. Confirma que el servicio activo apunta al espacio de trabajo previsto.
2. Abre **Edit Gallery** y comprueba título, favoritos, descargas, caducidad, retirada de metadatos y contraseña. La primera publicación aplica estos ajustes al crear el enlace.
3. Pulsa **Publish**. Lightroom muestra **Publishing N photos to dosya** y actualiza `Uploading X of N (Y in flight)` mientras se ejecutan entre 1 y 4 subidas, según los ajustes.
4. Mantén Lightroom y el catálogo abiertos hasta que terminen el renderizado, la subida y el registro en la galería. Cancelar puede dejar archivos ya subidos en línea y fotos posteriores sin intentar.
5. Lee el resumen `Published N, failed N, not attempted N.`, si aparece, y sus motivos agrupados. Las fotos fallidas o sin intentar quedan en las colas de Lightroom para otro **Publish**.
6. Abre la galería en un navegador privado y compara título, orden, portada, total de fotos, acceso y descargas. El primer elemento activo se usa de portada si no había ninguna.

**Registro parcial.** Si los archivos subidos aún no se pudieron añadir a la galería, Lightroom informa de que están subidos y se añadirán al volver a publicar. Si se puede escribir en el catálogo, esas fotos se marcan en **Modified Photos to Re-Publish**.

**Recuperación tras un borrado.** Si el archivo recordado se borró o salió de la carpeta de galería, al publicar se sube uno nuevo a la carpeta correcta. No se crea una versión del registro ausente o movido.

## Resultado esperado

Las fotos correctas aparecen publicadas. La carpeta y la galería de dosya contienen los elementos activos previstos. Cada foto fallida o sin intentar queda visiblemente en cola para reintentar.

## Guías relacionadas

- [Conecta un catálogo de Lightroom](/integrations/lightroom-connect-catalog)
- [Crea un enlace para compartir](/sharing/create-link)
