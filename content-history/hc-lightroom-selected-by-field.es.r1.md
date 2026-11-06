---
{
  "articleId": "hc-lightroom-selected-by-field",
  "locale": "es",
  "revision": 1,
  "title": "Averigua quién seleccionó una foto en Lightroom",
  "summary": "Sincroniza selecciones de galería, filtra por Selected by (dosya), lee los nombres y el estado de envío, y confirma que desaparecen las selecciones borradas al resincronizar.",
  "category": "integrations",
  "articleSlug": "lightroom-selected-by-field",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua y apps/lightroom/tests/selections_test.lua. No se probó el filtro Library de Lightroom en un catálogo de producción. Comprobación puntual del 23/10/2026: apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua combina nombres y estado de envío de los clientes que aún seleccionan la foto y borra los metadatos solo si no queda ninguno. Solo se corrigió el paso de verificación al deseleccionar. No se cambió ningún catálogo ni galería de producción.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "campo de selección en Lightroom",
    "selecciones de clientes en Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "871ee4f863d3f2042a5cbe15b96a67bc526cc0d1ae61f82d082a45ed766734c5"
}
---
**Selected by (dosya)** es un metadato de solo lectura que escribe **Sync client selections from dosya**. Se puede buscar y explorar en Library de Lightroom. Puede contener varios nombres de clientes ordenados y separados por comas.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" alt="Cuatro pasos: sincroniza una selección conocida, filtra por Selected by (dosya), lee el estado agregado y la identidad por colección de cliente, y confirma que se borra al deseleccionar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: sincroniza una selección conocida, filtra por Selected by (dosya), lee el estado agregado y la identidad por colección de cliente, y confirma que se borra al deseleccionar. <a class="workflow-map-full" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Publica la colección con favoritos activados y deja que el cliente seleccione fotos. Elige **Library → Plug-in Extras → Sync client selections from dosya**.
2. Espera **Client selections synced** y confirma que el resumen incluye los recuentos de galerías y clientes deseados.
3. En **Library** de Lightroom Classic, muestra los metadatos del complemento y elige **Selected by (dosya)** en el filtro Metadata o en la lista de campos de búsqueda.
4. Selecciona un valor de cliente. Una foto elegida por Anna y Ben se guarda como `Anna, Ben`. Usa el nombre exacto mostrado para acotar el resultado.
5. Lee **Selection status (dosya)** como agregado de la foto: `submitted` significa que al menos un cliente que la selecciona envió su selección. `in progress` significa que ninguno la envió. No atribuyas `submitted` a todos los nombres mostrados. Mira la pertenencia a cada colección **dosya client selections → _gallery_ - _client_** para identificar quién la seleccionó y verifica su valor **dosya gallery**.
6. Si un cliente deselecciona una foto, sincroniza otra vez y comprueba que sale de su colección. Los nombres y el estado agregados reflejan a quienes aún la seleccionan. Solo se borran si no queda ninguno.

El complemento relaciona IDs de archivo remotos con fotos publicadas y, como alternativa, usa el UUID de la foto de Lightroom guardado en `source_ref`. Los nombres son los que introduce cada visitante, no identidades autenticadas de cuentas de dosya. Las colecciones por cliente conservan la pertenencia individual aunque **Selection status (dosya)** agrupe en un único valor a todos los clientes que seleccionan la foto.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Averigua quién seleccionó una foto en Lightroom»: tarjeta de Lightroom Classic e ilustración de un diafragma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Averigua quién seleccionó una foto en Lightroom»: tarjeta de Lightroom Classic e ilustración de un diafragma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El filtro Library devuelve las fotos que el cliente indicado tiene seleccionadas. Las colecciones por cliente identifican a cada persona. El estado de la foto refleja si alguien envió su selección. Una sincronización posterior borra metadatos de selecciones que ya no existen.

Si el campo está vacío tras sincronizar correctamente, confirma que la foto pertenece a la colección publicada sincronizada. Los fallos al leer galerías aparecen en el resumen. **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** significa que no cambió nada.

## Guías relacionadas

- [Activa los favoritos del cliente](/integrations/lightroom-enable-client-favourites)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
