---
{
  "articleId": "hc-lightroom-set-gallery-cover",
  "locale": "es",
  "revision": 1,
  "title": "Elige la portada de una galería de Lightroom",
  "summary": "Elige una foto ya publicada, ejecuta Set as gallery cover y confirma el diálogo de éxito. Comprueba que la galería pública se abre con esa portada.",
  "category": "integrations",
  "articleSlug": "lightroom-set-gallery-cover",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/api/src/pages/api/galleries/[id].ts y apps/api/src/lib/galleries/store.ts. No se probó en producción «Elige la portada de una galería de Lightroom». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "elegir portada de la galería Lightroom",
    "ciclo de vida de galería Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "aa99c762c3b3bba43ca17177af073e68e450f46ae8e35cb96f5c99a5787c4480"
}
---
El comando de portada solo acepta la foto objetivo actual de Lightroom si ya está publicada en la colección de dosya elegida. No admite una foto sin publicar ni una publicada en otra galería.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige una colección publicada y una foto, usa Set as gallery cover y distingue la confirmación del error de foto sin publicar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: elige una colección publicada y una foto, usa Set as gallery cover y distingue la confirmación del error de foto sin publicar. <a class="workflow-map-full" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el módulo **Library**, elige la colección publicada de dosya deseada en el panel **Publish Services**.
2. Publica la colección al menos una vez. Sin ID de galería remota, el complemento indica **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.**
3. Pon como foto objetivo una ya publicada. No basta con resaltar una imagen local sin publicar.
4. Elige **Library → Plug-in Extras → Set as gallery cover**.
5. Espera **Gallery cover updated**. **This photo is not published in this gallery yet. Publish first.** indica que no se encontró su registro de foto publicada en esa colección.
6. Abre el enlace de la galería en un navegador sin sesión iniciada. Confirma que la imagen deseada es la portada, sin cambiar el orden de los elementos.

La API solo acepta `cover_file_id` si ese archivo está registrado en la misma galería. Cambiar la portada actualiza los metadatos de la galería. No copia ni vuelve a renderizar la foto, no crea una versión ni la borra.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Elige la portada de una galería de Lightroom»: tarjeta de título de la integración Lightroom Classic con una ilustración de diafragma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Elige la portada de una galería de Lightroom»: tarjeta de título de la integración Lightroom Classic con una ilustración de diafragma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Aparece el diálogo de éxito y la galería pública usa la foto publicada elegida como portada. El archivo sigue en la misma carpeta de dosya. No se crea ningún elemento adicional en la galería.

Un aviso de conexión indica que el complemento no tiene una credencial de cuenta utilizable. El rechazo de API puede indicar que la galería queda fuera del espacio de trabajo de la clave, pertenece a otro miembro sin `view_all_shares` o ya no contiene la foto.

## Guías relacionadas

- [Publica una galería](/integrations/lightroom-publish-gallery)
- [Edita opciones de galería](/integrations/lightroom-edit-gallery-options)
