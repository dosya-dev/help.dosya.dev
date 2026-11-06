---
{
  "articleId": "hc-lightroom-catalog-busy",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta cuando el catálogo de Lightroom está ocupado",
  "summary": "Resuelve conflictos de escritura del catálogo de Lightroom sin repetir subidas correctas ni perder las actualizaciones locales que el complemento ha aplazado.",
  "category": "integrations",
  "articleSlug": "lightroom-catalog-busy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua. No se probó en producción «Reintenta cuando el catálogo de Lightroom está ocupado». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "catálogo de Lightroom ocupado",
    "problemas de conexión y publicación de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "e81253f8bc85dde325561b6272e54ae8e21c4b7007ee938a58dd54491d61020c"
}
---
«Catalog busy» indica que Lightroom Classic rechaza un acceso de escritura al agotarse el tiempo de espera. Puede afectar a sincronizar selecciones del cliente o marcar fotos ya subidas para republicar. No implica necesariamente que fallara la subida de red.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" alt="Cuatro pasos: lee el aviso completo de catálogo ocupado e identifica la operación aplazada. Acaba la tarea de Lightroom que impide escribir. Vuelve a sincronizar las selecciones para volver a obtener las de la galería. Comprueba las marcas o el registro en la galería y que se vacía la cola." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Lee el aviso completo de catálogo ocupado e identifica la operación aplazada» y termina en «Comprueba las marcas o el registro en la galería y que se vacía la cola». <a class="workflow-map-full" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Lee el aviso completo de catálogo ocupado. Identifica si no se escribieron las selecciones del cliente o no se marcaron fotos subidas para republicar.
2. Acaba otra operación de Lightroom que pueda retener acceso de escritura: guardar metadatos, importar, publicar o tareas de otro complemento.
3. Espera un momento sin cerrar el catálogo. Elige la misma colección de dosya o contexto de comando de la operación fallida.
4. Para sincronizar selecciones, ejecuta otra vez **Sync client selections from dosya**. El complemento vuelve a obtener las selecciones de la galería antes de una escritura nueva del catálogo.
5. Si es un aviso al publicar, revisa **Modified Photos to Re-Publish** y **New Photos to Publish**, y pulsa **Publish** otra vez como indica el mensaje.
6. Verifica la actualización aplazada del catálogo: aparecen las marcas del cliente o las fotos subidas se registran en la galería y salen de la cola de republicación.

El error exacto de sincronización es **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** Al publicar puede avisar de que no se marcaron fotos subidas para republicar. Esos bytes pueden estar ya en dosya. Borrarlos o resubirlos a mano puede causar confusión. Reintenta el comando de Lightroom indicado.

## Resultado esperado

La escritura aplazada se completa al cesar el conflicto. Los campos y las colecciones reflejan las selecciones del cliente guardadas en el servidor, o la siguiente publicación registra las fotos ya subidas y elimina su estado de republicación.

## Guías relacionadas

- [Conecta Lightroom](/integrations/lightroom-connect-catalog)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
