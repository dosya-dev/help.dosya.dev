---
{
  "articleId": "hc-lightroom-delete-published-collection",
  "locale": "es",
  "revision": 1,
  "title": "Entiende qué ocurre al borrar una colección publicada de Lightroom",
  "summary": "Borra una colección publicada de Lightroom sabiendo qué queda en línea. Después, revoca o elimina por separado los recursos de dosya si hace falta.",
  "category": "integrations",
  "articleSlug": "lightroom-delete-published-collection",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado frente a apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/README.md, apps/web/src/pages/shared.tsx y apps/api/src/pages/api/shares/[id]/revoke.ts el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "borrar colección publicada de Lightroom",
    "ciclo de vida de galerías de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "96485e37cac7e9f6b8f6ad472e2c313c089afa9207d70a14e39e7231f3458bc4"
}
---
Borrar una colección publicada solo elimina la relación local de publicación de Lightroom. El complemento conserva en línea la galería de dosya, su carpeta, sus archivos y su enlace para compartir para que un error del catálogo no destruya la entrega al cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" alt="Cuatro pasos para borrar una colección publicada de Lightroom: anota el enlace de la galería, confirma que sigue en línea, revoca el enlace guardado desde Compartido → Míos y elimina aparte los archivos conservados si hace falta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa distingue borrar la colección de Lightroom, revocar su enlace guardado en <strong>Compartido → Míos</strong> y eliminar los archivos conservados en la nube. <a class="workflow-map-full" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Antes de borrar, selecciona la colección y usa **Library → Plug-in Extras → Copy gallery link**. Anota la URL, el nombre de la colección y la carpeta de dosya para identificar los recursos conservados.
2. Confirma si solo quieres quitar la colección de Lightroom. Esto no revoca el acceso de los destinatarios ni libera almacenamiento en la nube.
3. Borra la colección publicada en Lightroom. Lee **The dosya gallery stays online**: indica que la galería, fotos y enlace no cambian.
4. Abre la URL guardada en una ventana privada. Es normal que siga disponible, según la contraseña, caducidad o control de destinatarios existente.
5. Para finalizar el acceso, abre **Compartido → Míos** en dosya, identifica la URL o nombre de la galería guardada, pulsa **Revocar** y confirma la revocación irreversible. La página de integración de Lightroom solo informa del estado de la galería. No ofrece ese control.
6. Para liberar también almacenamiento, revisa y elimina o envía a la papelera los archivos conservados en dosya por separado. Revocar el enlace deja los bytes de la carpeta en la nube.

**Límite irreversible.** Borrar en Lightroom rompe la relación con la colección remota guardada en el catálogo. Crear otra con nombre parecido genera un objeto local nuevo. No des por hecho que adoptará la galería anterior.

**Quitar una foto es distinto.** Al quitar una foto de una colección publicada activa, se oculta en la galería. El ajuste del servicio decide si el archivo se conserva o va a la papelera recuperable de dosya. El complemento nunca lo elimina definitivamente.

## Resultado esperado

La colección de Lightroom ya no existe. La URL de dosya anotada y los archivos siguen disponibles hasta que revoques el enlace o elimines el contenido de la nube expresamente en dosya.

## Guías relacionadas

- [Publica una galería](/integrations/lightroom-publish-gallery)
- [Edita las opciones de la galería](/integrations/lightroom-edit-gallery-options)
