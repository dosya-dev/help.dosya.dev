---
{
  "articleId": "hc-lightroom-republish-edits",
  "locale": "es",
  "revision": 1,
  "title": "Publica de nuevo los cambios de Lightroom sin duplicar elementos de la galería",
  "summary": "Publica de nuevo una foto modificada de Lightroom como nueva versión del archivo de dosya. Conserva su posición en la galería y comprueba que no se duplica.",
  "category": "integrations",
  "articleSlug": "lightroom-republish-edits",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 14/10/2026 con apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua y apps/lightroom/tests/publish_test.lua. La republicación se verificó en las pruebas del repositorio. No se publicó en producción.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "volver a publicar cambios Lightroom",
    "publicación de galerías de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "373b43e4e0cc2d760d49df796b2cc519d01d5b182dddb97628fdd6dcd5cc62ae"
}
---
Al volver a publicar desde Lightroom, la imagen con los cambios se envía al archivo `file_id` existente de dosya. Se registra otra versión, se conserva el nombre del servidor y el elemento sigue en su posición en la galería sin duplicarse.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre la colección, publica la foto modificada, comprueba que hay un solo elemento en la galería y lee el resumen de publicación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: abre la colección, publica la foto modificada, comprueba que hay un solo elemento en la galería y lee el resumen de publicación. <a class="workflow-map-full" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En Lightroom Classic, abre la colección publicada y confirma que la foto editada aparece en **Modified Photos to Re-Publish**.
2. Comprueba que la colección conserva el ID remoto de la galería y la foto apunta a su archivo remoto publicado. Si falta o se ha movido, se recupera mediante una nueva subida.
3. Selecciona la foto modificada y elige **Publish**. Deja Lightroom abierto mientras **Publishing … photos to dosya** indica las imágenes generadas y los envíos en curso.
4. Espera a que la foto salga de **Modified Photos to Re-Publish**. Si tres fotos consecutivas agotan los reintentos de red, se detienen las siguientes y se indica que no se intentaron.
5. Abre la galería y confirma que la foto ocupa su posición anterior una sola vez. En dosya, consulta **Versiones** del mismo ID de archivo y comprueba que los bytes más recientes incluyen el cambio.
6. Lee cualquier resumen **dosya**. Las fotos fallidas o no intentadas siguen en **Modified Photos to Re-Publish** o **New Photos to Publish**. Puedes reintentarlas pulsando Publish de nuevo.

Volver a publicar no sobrescribe sin historial. El archivo recibe una versión nueva y conserva el nombre guardado aunque la plantilla de exportación proponga otro. Si el original de dosya se eliminó o se movió fuera de la carpeta de la galería, el complemento sube un archivo nuevo a la galería y sustituye la referencia obsoleta.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Publica de nuevo los cambios de Lightroom sin duplicar elementos de la galería»: tarjeta de Lightroom Classic e ilustración de un diafragma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Publica de nuevo los cambios de Lightroom sin duplicar elementos de la galería»: tarjeta de Lightroom Classic e ilustración de un diafragma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La foto de Lightroom aparece una sola vez en la galería. Su archivo de dosya conserva el ID si sigue disponible y la versión actual contiene la nueva imagen generada. Las versiones anteriores conservadas siguen sujetas a la política de historial del espacio de trabajo y consumen almacenamiento.

Ante **A file with this name already exists in this folder**, comprueba si otro archivo visible u oculto tiene ese nombre. El complemento evita convertir una foto nueva en una versión de un archivo ajeno. Solo puede usar un nombre con sufijo para una subida realmente nueva.

## Guías relacionadas

- [Conecta un catálogo de Lightroom](/integrations/lightroom-connect-catalog)
- [Crea un enlace para compartir](/sharing/create-link)
