---
{
  "articleId": "hc-mobile-video-playback",
  "locale": "es",
  "revision": 1,
  "title": "Reproduce un vídeo en el visor móvil",
  "summary": "Reproduce y recorre vídeos con controles nativos en el móvil. Conoce la URL de una hora y el aviso tras 15 segundos sin primer fotograma, y resuelve códecs no compatibles.",
  "category": "files",
  "articleSlug": "mobile-video-playback",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/videoSupport.ts, apps/mobile/src/viewer/useFilePreview.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "reproducción de vídeo en el móvil",
    "Contenido multimedia en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "91b9c7fddcb1e96efdc7127a4528551dd3c49bc344a632a413e4ac9a5bab59d2"
}
---
El visor móvil de vídeo usa controles nativos si se admite el contenedor y libVLC integrado para contenedores no compatibles con iOS si el módulo está disponible. Pide una URL de reproducción de una hora para continuar más allá del antiguo límite de cinco minutos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" alt="Vídeo móvil: abre y espera al primer fotograma, avanza con libVLC si se usa, guarda un formato no decodificable si está permitido y verifica imagen y sonido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vídeo móvil: abre y espera al primer fotograma, avanza con libVLC si se usa, guarda un formato no decodificable si está permitido y verifica imagen y sonido. <a class="workflow-map-full" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La vista nativa admite pantalla completa y Picture in Picture. En iOS, MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB y TS se derivan fuera de AVPlayer; Android deja que su reproductor lo intente primero. Un origen de solo lectura no se puede pasar a libVLC porque no admite la cabecera de autenticación.

## Pasos

1. Abre el vídeo desde **Archivos** y espera al primer fotograma: no lo juzgues por la pantalla negra inicial.
2. Usa los controles nativos de reproducir, pausar, avanzar, pantalla completa o Picture in Picture cuando aparezcan.
3. En libVLC, usa reproducir y toca la barra de avance tras detectarse una duración.
4. Si aparece **Sigue cargando** tras 15 segundos sin fotograma, elige **Reintentar** con una conexión estable.
5. Si el móvil no decodifica el formato, elige **Guardar en el móvil** y ábrelo en un reproductor compatible. Los archivos de solo lectura pueden no ofrecer Guardar.
6. Comprueba que reproduce más allá del punto elegido y escucha el audio antes de considerar el archivo utilizable en este dispositivo.

El mensaje de 15 segundos no demuestra daños en el archivo: puede deberse a mala conexión o a un decodificador sin fotogramas. Los fallos de libVLC indican **No se pudo reproducir el vídeo.** y ofrecen Reintentar o Guardar si se permite. Guardar crea una copia local sin cambiar el original en la nube.

## Resultado esperado

Un archivo compatible reproduce vídeo y audio, permite ir al punto elegido y entrar en los modos nativos. Si no es compatible o se queda cargando, ofrece Reintentar o Guardar en vez de una pantalla negra indefinida.

## Guías relacionadas

- [Usa vistas previas multimedia](/files/media-preview-controls)
- [Descarga en el móvil](/files/mobile-download-file)
