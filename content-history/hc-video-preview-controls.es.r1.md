---
{
  "articleId": "hc-video-preview-controls",
  "locale": "es",
  "revision": 1,
  "title": "Usa los controles de vista previa de vídeo",
  "summary": "Reproduce un vídeo y desplázate por él, conoce las diferencias de decodificación web y móvil y recupera con seguridad la reproducción bloqueada o no compatible.",
  "category": "files",
  "articleSlug": "video-preview-controls",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/mobile/src/viewer/stages/VideoStage.tsx y apps/mobile/src/viewer/videoSupport.ts. No se probó la transmisión ni se hizo ninguna acción en producción. Comprobación concreta del código el 23/10/2026 con apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts y packages/video-player/src/player.ts: el vídeo web usa controles de dosya, saltos de diez segundos, velocidad y marcadores de comentarios, en vez de controles nativos del navegador. Descargar en la cabecera sigue apuntando a la versión actual; las anteriores usan enlaces de sus filas. Se conserva la fecha original de revisión completa; no se actuó sobre multimedia en producción.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "controles de vista previa de vídeo",
    "vistas previas de multimedia y documentos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "4c38cde2d79244f780b07506b654d5e832a10711ab7f1def0b873b485033fc71"
}
---
El visor web reproduce el vídeo almacenado con controles de dosya y la decodificación multimedia del navegador. Reconoce MP4, MOV, AVI, MKV, WebM, WMV y FLV por extensión, pero la reproducción depende del navegador, el sistema operativo y el códec del contenedor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" alt="Vista previa de vídeo: abre un archivo identificado, desplázate, comprueba duración y descarga si falla el decodificador." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma que carguen un fotograma real y la duración antes de usar la barra de reproducción o comentarios con tiempo. <a class="workflow-map-full" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Verifica nombre y versión en la cabecera. Previsualizar una versión anterior transmite esa versión, sin cambiar a la actual sin avisar.
- Ten ancho de banda suficiente para solicitudes de intervalos. El móvil pide una URL de transmisión válida durante 3.600 segundos para que un archivo grande no pierda autorización tras los cinco minutos normales.
- Desbloquea primero un archivo con bloqueo completo. Uno de solo lectura se puede previsualizar por la ruta raw autenticada, pero no guardar si su política prohíbe descargar.

## Pasos

1. Abre el vídeo desde **Archivos**. En la web, dosya intenta reproducir automáticamente y ofrece reproducción/pausa, barra de posición, volumen, velocidad y pantalla completa. Los botones de diez segundos atrás y adelante permiten repetir tramos.
2. Reproduce o pausa, arrastra la barra a una escena conocida y ajusta volumen o pantalla completa. Espera a que carguen los metadatos de duración antes de usar la barra.
3. Si hay un marcador de comentario en la barra web, elígelo para ir a ese tiempo, pausar y abrir el comentario correspondiente.
4. En el móvil, espera al primer fotograma. Tras 15 segundos sin él, el reproductor nativo indica **Sigue cargando** y ofrece reintentar o guardar.
5. Si falla, usa **Descargar** en la web o **Guardar en el móvil** en el móvil y abre la copia local permitida en un reproductor compatible. Descargar en la cabecera web apunta a la versión actual aunque previsualices una anterior; para los bytes históricos, usa el icono de descarga de la fila de versión en los detalles de Archivos.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visor de archivos de dosya con cabecera e inspector disponibles alrededor de la vista previa multimedia." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La cabecera común identifica el archivo y permite descargarlo como alternativa aunque el decodificador de vídeo rechace el contenido. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Plataformas y errores

La web muestra **Este navegador no puede decodificar este vídeo. Descárgalo y ábrelo en un reproductor como VLC, que lo decodifica todo.** Significa que el navegador ha rechazado el contenedor o el códec; no demuestra que los bytes almacenados estén dañados.

En iOS, la vía nativa considera MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB y TS incompatibles con AVPlayer. Una compilación con el módulo VLC de dosya puede enviar archivos con URL prefirmada compatibles a VLC; una transmisión raw de solo lectura no puede usarlo porque VLC no adjunta la cabecera de autorización requerida. Android prueba primero su reproductor nativo.

Reproducir y desplazarse no cambian el almacenamiento ni suben versiones. Guardar el archivo crea una copia en el dispositivo que dosya no puede eliminar después.

## Resultado esperado

Un archivo compatible muestra fotograma, duración definida, barra de reproducción que responde y controles de sonido funcionales. Un fallo del decodificador o del primer fotograma ofrece una alternativa identificada sin cambiar el objeto en la nube.

## Guías relacionadas

- [Controles de vista previa multimedia](/files/media-preview-controls)
- [Previsualiza archivos](/files/preview-files)
