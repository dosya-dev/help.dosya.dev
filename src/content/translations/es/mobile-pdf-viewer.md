---
{
  "articleId": "hc-mobile-pdf-viewer",
  "locale": "es",
  "revision": 1,
  "title": "Lee un PDF en el móvil",
  "summary": "Previsualiza y lee PDF en el móvil, retoma una página guardada, usa el índice y los marcadores, comparte una copia local y resuelve fallos de apertura.",
  "category": "files",
  "articleSlug": "mobile-pdf-viewer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/viewer/stages/PdfStage.tsx, apps/mobile/src/reader/PdfReader.tsx, apps/mobile/src/viewer/useFilePreview.ts y apps/mobile/src/reader/PdfReader.test.tsx. No se probó la entrega móvil en producción ni se realizó ninguna acción en producción.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "visor PDF en el móvil",
    "Contenido multimedia en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "59f980449c370b35bbaace152eff5d425563c8d2bce254381d57de447b94c9bf"
}
---
El visor móvil muestra primero una vista PDF nativa con **Página _n_ de _total_**. **Leer** abre el lector dedicado, que guarda en el dispositivo el progreso de página y los marcadores para ese ID de archivo.

<figure class="help-screenshot"><a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp" alt="PDF en el móvil: contador de páginas, Leer, posición guardada, índice y controles de marcadores." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confirma el contador y entra en Leer para retomar la lectura, usar el índice y los marcadores. <a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Inicia sesión en la cuenta y el espacio de trabajo del PDF. Un archivo con bloqueo completo requiere contraseña antes de obtener los bytes de vista previa.
- El móvil guarda PDF normales en el dispositivo tras abrirlos por primera vez por red. Un archivo de solo lectura usa la ruta original autenticada y no entra en la caché de descargas.
- La primera apertura puede consumir tantos datos móviles como bytes necesite la biblioteca PDF nativa. Usa Wi-Fi para documentos grandes y deja espacio local para la caché.

## Pasos

1. Abre el PDF en el visor móvil. Espera al indicador de carga y comprueba **Página 1 de _total_** o la página donde quede la vista previa.
2. Pellizca para ampliar y desliza o desplázate hasta una página posterior conocida. Un toque muestra u oculta los controles.
3. Elige **Leer** para abrir el lector completo. Tras cargar el estado guardado, dosya vuelve a la última posición salvo que ya hayas cambiado de página en esta apertura.
4. Pasa una página y deja que se oculten los controles. dosya espera 2 segundos tras el último cambio antes de guardar la posición. Toca para mostrar los controles y abre el menú.
5. Usa **Contenido** para el índice PDF si el archivo lo incluye. Activa o desactiva el marcador de **Página _n_** y abre la pestaña aparte **Marcadores** para volver a páginas guardadas o quitarlas. **Contenido** solo lista entradas del índice.
6. Comparte desde el lector solo si una copia local puede salir de dosya. Este lector móvil omite deliberadamente la búsqueda y los temas para PDF.
7. Cierra el lector de forma normal. Al cerrarse, se guarda la posición que estuviera pendiente.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Aplicación móvil de dosya: clientes de iPhone y Android con el lector PDF nativo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El lector nativo usa la misma identidad de archivo guardada en los clientes compatibles de iPhone y Android. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Errores, almacenamiento y recuperación

Si no se puede obtener la URL o el contenido, usa **Reintentar** en el visor. El lector completo indica **No se pudo abrir este libro.** y ofrece **Cerrar** y **Ver los detalles del archivo** si está disponible esa acción. Confirma la versión del archivo y reintenta con una conexión estable antes de descargar otra copia.

La caché PDF mejora la siguiente apertura sin cambiar el objeto en la nube. Compartir o guardar crea una copia local regida por el móvil y la aplicación receptora; borrar el archivo de dosya no la retira. Marcadores y posición son datos de lectura locales, no anotaciones integradas en el PDF.

## Resultado esperado

El contador coincide con el documento, Leer retoma la posición guardada y los marcadores vuelven a sus páginas. Previsualizar y leer no modifica el PDF en la nube.

## Guías relacionadas

- [Usa vistas previas multimedia](/files/media-preview-controls)
- [Descarga en el móvil](/files/mobile-download-file)
