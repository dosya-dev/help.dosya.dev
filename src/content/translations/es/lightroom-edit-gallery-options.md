---
{
  "articleId": "hc-lightroom-edit-gallery-options",
  "locale": "es",
  "revision": 1,
  "title": "Edita las opciones de una galería de Lightroom para clientes",
  "summary": "Cambia título, favoritos, descargas, caducidad, metadatos o contraseña de una galería de Lightroom existente. Comprueba el enlace activo justo después de guardar.",
  "category": "integrations",
  "articleSlug": "lightroom-edit-gallery-options",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "editar opciones de galería de Lightroom",
    "opciones de galería de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "bac00c1d022e38f5b69e87c5da23e24df477094af037a327332a2e30aff5ff90"
}
---
**Edit Gallery** permite actualizar una galería publicada sin volver a publicar sus fotos. Al guardar una colección existente, se solicita actualizar la galería de inmediato. Los ajustes de una colección sin publicar se aplican en su primera publicación.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" alt="Cuatro pasos para las opciones de una galería de Lightroom: abre Edit Gallery de la colección y verifica el enlace activo. Elige descargas completas o solo lectura y si se eliminan metadatos. Establece o quita la contraseña: mínimo ocho caracteres tras recortar espacios. Guarda, prueba el enlace del cliente y lee cualquier error al actualizar ajustes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza en «Abre Edit Gallery de la colección y verifica el enlace activo» y termina en «Guarda, prueba el enlace del cliente y lee cualquier error al actualizar ajustes». <a class="workflow-map-full" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En Publish Services, haz clic derecho en la colección de dosya deseada y elige **Edit Gallery**. Confirma que ya tiene el enlace del cliente que quieres cambiar.
2. Edita **Gallery title** o activa/desactiva **Let clients pick favourites**. Un título vacío usa el nombre de la colección de Lightroom. Activar favoritos permite las selecciones del cliente.
3. Elige **Clients can download full size** o **View only, no downloads** y decide si activar **Remove photo metadata from downloads**.
4. Introduce en **Link expires after** un entero de 0 a 365. El 0 solicita que el enlace no caduque. Un máximo de caducidad del espacio de trabajo o plan puede acortarlo.
5. Usa **Set password...** para una contraseña de al menos ocho caracteres tras recortar espacios, o **Remove password**. Confirma ambos campos de contraseña antes de guardar.
6. Guarda el diálogo y abre el enlace del cliente en privado. Si Lightroom indica `Gallery settings were not updated: ...`, la publicación de fotos puede continuar, pero no todos estos cambios de opciones se aplicaron en dosya.

**Continuidad del enlace.** Los cambios habituales de opciones actualizan el registro existente sin generar otra URL. Si ese registro se revocó o caducó, la siguiente publicación puede volver a enlazar la galería e indicar la nueva URL.

**Prevalecen las reglas del espacio de trabajo.** Puede exigir contraseñas o limitar la caducidad. Lightroom avisa cuando dosya adelanta la fecha. El rechazo de un ajuste es un aviso, no prueba de que haya cambiado la política de acceso anterior.

## Resultado esperado

En una actualización habitual, la galería activa conserva la URL y aplica título, selecciones, descarga, metadatos, caducidad y contraseña guardados que permita la política del espacio de trabajo.

## Guías relacionadas

- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
- [Protege un enlace para compartir con contraseña](/sharing/password-link)
