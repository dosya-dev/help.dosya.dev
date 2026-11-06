---
{
  "articleId": "hc-lightroom-gallery-downloads",
  "locale": "es",
  "revision": 1,
  "title": "Controla las descargas a resolución completa de una galería de Lightroom",
  "summary": "Alterna entre descargas a tamaño completo y acceso de solo lectura en una galería de Lightroom, verifica los metadatos y prueba toda la experiencia del destinatario.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-downloads",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado frente a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/visibility.ts el 14/10/2026. No se consultó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "descargas de galerías de Lightroom",
    "opciones de galería de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "5353921e2e10ee33043933ab792a5684c70927d568512eeda8a957a3d7195a01"
}
---
El menú **Downloads** controla el modo de bloqueo del enlace para compartir de la galería. **Clients can download full size** usa `none`; **View only, no downloads** usa `view_only`, que permite la vista previa pública pero bloquea las acciones de descarga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" alt="Cuatro pasos para controlar descargas de galerías de Lightroom: abre Edit Gallery de la colección y anota su enlace. Elige quitar metadatos solo de descargas compatibles. Prueba la galería en privado y distingue vista previa de descarga. Lee los errores al guardar ajustes y reintenta solo tras resolver la causa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Abre Edit Gallery de la colección prevista y anota su enlace para clientes» y acaba en «Lee los errores al guardar ajustes y reintenta solo tras resolver la causa». <a class="workflow-map-full" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Haz clic derecho en la colección publicada prevista y elige **Edit Gallery**. Confirma el título y el enlace actual para clientes.
2. En **Downloads**, elige **Clients can download full size** si los destinatarios pueden guardar originales o **View only, no downloads** para entregar solo vistas previas.
3. Si mantienes las descargas, decide si marcar **Remove photo metadata from downloads**. Cambia el resultado descargable cuando el servidor puede reescribir el formato de forma segura.
4. Guarda los ajustes de galería. Las galerías existentes se actualizan al momento; en una colección sin publicar, la opción se aplica en su primera publicación.
5. Abre el enlace en un navegador privado y prueba los controles visibles del destinatario. El modo de solo lectura debe mantener las vistas previas y bloquear las acciones de descarga de archivos.
6. Si no cambió el comportamiento, busca `Gallery settings were not updated: <error>` en Lightroom, resuelve el rechazo del espacio de trabajo o la conexión y guarda otra vez.

**Qué significa tamaño completo.** Se descarga el archivo completo guardado para la galería. Con los valores por defecto del servicio de publicación es un JPEG renderizado con calidad 85 y hasta 2560 píxeles en el lado largo, no el original de la cámara.

**Sin bloqueo completo.** Este menú de dos opciones de Lightroom no fija `full_lock`. La contraseña de galería se configura aparte con **Set password...**. La comparación habitual del modo de descarga no rebaja la protección de enlaces con bloqueo completo.

**Alcance de los metadatos.** Quitarlos afecta a las descargas, no al catálogo de Lightroom ni al registro en la nube ya renderizado. Los formatos que el servicio no puede reescribir de forma segura pueden rechazarse para no prometer una privacidad engañosa.

## Resultado esperado

La galería en línea sigue mostrando vistas previas y ofrece descargas a tamaño completo o impone acceso de solo lectura. La regla de metadatos elegida se aplica a las descargas compatibles.

## Guías relacionadas

- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
- [Protege un enlace para compartir con contraseña](/sharing/password-link)
