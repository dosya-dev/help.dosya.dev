---
{
  "articleId": "hc-lightroom-client-selection-collections",
  "locale": "es",
  "revision": 1,
  "title": "Revisa las colecciones de selecciones por cliente en Lightroom",
  "summary": "Revisa la colección exacta por cliente creada al sincronizar dosya, sus fotos y metadatos. Entiende cómo las siguientes sincronizaciones retiran selecciones obsoletas.",
  "category": "integrations",
  "articleSlug": "lightroom-client-selection-collections",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua y apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "colecciones de selecciones de clientes de Lightroom",
    "Selecciones de clientes en Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3287a52e3232aa8f5571fc1d63da1175d1aa1bbef1eaa7bb4fbecabd881e248"
}
---
Una sincronización de selecciones crea el conjunto de colecciones **dosya client selections**. El complemento mantiene dentro una colección normal de Lightroom por cada combinación de galería y cliente, con el título de la galería y el nombre del cliente. Refleja exactamente sus elecciones: la siguiente sincronización añade favoritos nuevos y retira las fotos que haya desmarcado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" alt="Cuatro pasos para revisar una colección por cliente en Lightroom: selecciona una galería de dosya, coteja los recuentos de sincronización, compara la colección del cliente e interpreta los metadatos globales de la foto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por limitar la sincronización a una colección publicada de dosya y acaba leyendo los metadatos globales por separado de la colección por cliente. <a class="workflow-map-full" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En Publish Services, selecciona la colección publicada de dosya cuyos clientes quieras revisar. Limita la sincronización a esa galería; si no hay ninguna colección de dosya activa, el comando recorre todas sus colecciones publicadas en el catálogo.
2. Usa **Library → Plug-in Extras → Sync client selections from dosya**. Si Lightroom indica `Connect your dosya account in File > Plug-in Manager.`, vuelve a conectar antes de reintentar.
3. Espera a **Client selections synced**. Lee los recuentos de galerías, clientes, fotos marcadas y desmarcadas. También recoge fallos de lectura de galerías y notas de clientes.
4. En Collections, despliega **dosya client selections** y abre `<gallery title> - <client name>`. Los nombres repetidos en una ejecución reciben `(2)`, `(3)` y sufijos posteriores.
5. Compara las fotos con las elecciones actuales de ese cliente en la galería. El complemento usa primero los ID de archivos remotos publicados; si dispone del UUID de la foto original de Lightroom, lo usa como alternativa.
6. Revisa **Selected by (dosya)**, **Selection status (dosya)** y **dosya gallery**. Estos campos reúnen los datos de cada foto: el estado es `submitted` si alguno de los clientes que la eligieron ha enviado su selección; es `in progress` solo si ninguno lo ha hecho. Usa la colección por cliente para interpretar por separado las selecciones de varios clientes.

**Cambios del catálogo.** El complemento actualiza metadatos y colecciones en una única escritura con 10 segundos de tiempo de espera. Si indica `Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.`, cierra otra tarea que escriba en el catálogo y repite el comando. No des por válida una actualización parcial de la colección.

**Marcas opcionales.** **Set the Pick flag** y **Set color label** son opciones del servicio de publicación. Al sincronizar pueden añadir una marca Pick y una etiqueta de color Red, Yellow, Green, Blue o Purple. Desactivarlas después no deshace las marcas ya escritas.

## Resultado esperado

La colección del cliente contiene exactamente las fotos devueltas para ese par de galería y cliente, sin favoritos obsoletos. Cada foto elegida enumera los clientes que la eligieron y sus galerías, con un estado de envío global.

## Guías relacionadas

- [Activa los favoritos de clientes](/integrations/lightroom-enable-client-favourites)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
