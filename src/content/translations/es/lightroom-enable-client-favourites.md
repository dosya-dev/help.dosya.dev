---
{
  "articleId": "hc-lightroom-enable-client-favourites",
  "locale": "es",
  "revision": 1,
  "title": "Activa favoritos del cliente en una galería Lightroom",
  "summary": "Activa favoritos del cliente en una galería Lightroom. Comprueba los controles de los visitantes y prepara los ajustes del catálogo para importar las selecciones después.",
  "category": "integrations",
  "articleSlug": "lightroom-enable-client-favourites",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "activar favoritos del cliente en Lightroom",
    "opciones de galería Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc7011f50d61fea20bf0e4bcfc61924dd2ac1f41d34748d2d901a7c93be8150b"
}
---
Los favoritos se activan para cada galería con **Let clients pick favourites**. Activarlo cambia la página del cliente. No importa automáticamente sus elecciones a Lightroom, ni pone marcas Pick ni asigna etiquetas de color.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" alt="Cuatro pasos para activar favoritos del cliente en una galería Lightroom: abre Edit Gallery de la colección deseada y confirma el título. Guarda el ajuste y comprueba si se rechaza. Elige marcas Pick o etiquetas de color opcionales para aplicarlas al sincronizar. Ejecuta Sync client selections y verifica la colección de cada cliente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Abre Edit Gallery de la colección deseada y confirma el título» y termina en «Ejecuta Sync client selections y verifica la colección de cada cliente». <a class="workflow-map-full" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En Publish Services, haz clic derecho en la colección de dosya deseada y elige **Edit Gallery**. Comprueba el título para no cambiar por error la galería de otro cliente.
2. Activa **Let clients pick favourites**. Si la colección aún no se ha publicado, se aplica al publicarla por primera vez. Si la galería ya existe, guardar inicia un cambio inmediato.
3. Guarda el diálogo. Si el servidor rechaza el cambio, Lightroom indica `Gallery settings were not updated: <error>` y mantiene el comportamiento anterior en línea.
4. Abre la galería en un navegador privado e identifícate como cliente de prueba. Marca al menos una foto. Deja las elecciones en curso o envíalas para probar ambos estados.
5. En Lightroom, puedes editar las opciones **Client selections** del servicio de publicación. **Set the Pick flag** y **Set color label** controlan las marcas del catálogo al sincronizar.
6. Selecciona la colección y ejecuta **Library > Plug-in Extras > Sync client selections from dosya**. Confirma el comprobante y la nueva colección de cada cliente.

**Clientes existentes.** Desactivarlo quita la interfaz de selección. No lo trates como una limpieza del catálogo. Completa una sincronización mientras aún puedas verificar el estado deseado. Quita a mano las marcas Pick o las etiquetas de color locales que ya no quieras.

**Qué significa el envío.** Lightroom escribe `in progress` para un cliente que aún no ha enviado la selección y `submitted` cuando existe `submitted_at`. Las fotos elegidas en ambos estados pueden incorporarse a la colección de cada cliente.

## Resultado esperado

La página del cliente permite a visitantes identificados marcar fotos como favoritas. Al sincronizar después, Lightroom recupera las elecciones de prueba con el cliente y el estado de envío correctos.

## Guías relacionadas

- [Publica una galería Lightroom](/integrations/lightroom-publish-gallery)
- [Protege un enlace para compartir con contraseña](/sharing/password-link)
