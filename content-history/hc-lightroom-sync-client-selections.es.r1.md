---
{
  "articleId": "hc-lightroom-sync-client-selections",
  "locale": "es",
  "revision": 1,
  "title": "Sincroniza selecciones de clientes de dosya con Lightroom",
  "summary": "Importa favoritos de clientes a metadatos de solo lectura y colecciones por cliente. Añade marcas Pick o etiquetas de color si quieres y comprueba el resumen de sincronización.",
  "category": "integrations",
  "articleSlug": "lightroom-sync-client-selections",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/tests/selections_test.lua y apps/api/src/lib/galleries/limits.ts. No se probó en producción «Sincroniza selecciones de clientes de dosya con Lightroom». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "sincronizar selecciones de clientes de Lightroom",
    "Selecciones de clientes en Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "5bb0924ceef3857ef87fe7350cda33c193b303ad9598df780c82ec739b3bb351"
}
---
El comando de sincronización lee los favoritos de dosya y hace una única escritura en el catálogo de Lightroom. Actualiza metadatos del complemento, renueva una colección por cliente y, si quieres, añade marcas Pick o una etiqueta de color elegida.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige los ajustes de marcas, ejecuta Sync client selections from dosya, lee los recuentos y revisa las colecciones de clientes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: elige los ajustes de marcas, ejecuta Sync client selections from dosya, lee los recuentos y revisa las colecciones de clientes. <a class="workflow-map-full" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre los ajustes del servicio de publicación. Elige si **Set the Pick flag** o **Set color label** deben cambiar los metadatos en la próxima sincronización de selecciones.
2. Para sincronizar una galería, selecciona su colección publicada de dosya. Sin ninguna seleccionada, el comando recorre todas las colecciones publicadas del complemento.
3. Usa **Library → Plug-in Extras → Sync client selections from dosya**.
4. Espera mientras lee los clientes y los ID de archivo de cada galería. Un fallo de autenticación que detenga el lote no escribe nada. Los fallos no fatales de galerías aparecen en el resumen final.
5. Lee **Client selections synced** y los recuentos de galerías, clientes, fotos seleccionadas y desmarcadas. Las notas de clientes se añaden una vez, con un máximo de 500 unidades UTF-16.
6. Revisa **dosya client selections** y sus colecciones `_gallery_ - _client_`. Comprueba **Selected by (dosya)** y **Selection status (dosya)** en fotos representativas.

El servidor admite hasta 200 clientes con nombre por galería. El complemento guarda nombres que introduce el cliente, no identidades de cuenta verificadas. **Selection status (dosya)** es global para cada foto: muestra `submitted` si algún cliente que la eligió ha enviado su selección, y `in progress` solo si ninguno lo ha hecho. Mira en qué colección de cliente está la foto para saber quién la eligió; el estado global no atribuye el envío a un cliente. Desmarcar y sincronizar elimina metadatos obsoletos y retira la foto de las colecciones correspondientes.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Sincroniza selecciones de clientes de dosya con Lightroom»: tarjeta de Lightroom Classic con la ilustración de un diafragma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Sincroniza selecciones de clientes de dosya con Lightroom»: tarjeta de Lightroom Classic con la ilustración de un diafragma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada colección de cliente contiene exactamente su selección actual. Las fotos afectadas muestran metadatos de dosya precisos y de solo lectura. Los cambios opcionales de marcas Pick y etiquetas de color siguen los ajustes guardados del servicio; el resumen incluye selecciones desmarcadas y fallos parciales al leer galerías.

Si aparece **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.**, termina otras escrituras en el catálogo y reintenta. Un mensaje de reconexión tras un 401 exige autorizar Lightroom de nuevo; sincronizar repetidamente no reactiva una clave revocada.

## Guías relacionadas

- [Activa los favoritos de clientes](/integrations/lightroom-enable-client-favourites)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
