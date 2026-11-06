---
{
  "articleId": "hc-audio-troubleshoot-no-playback",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona el audio que no empieza a reproducirse",
  "summary": "Diagnostica el audio web que no se inicia: distingue reproducción automática, acceso, transferencia, decodificación, cola y problemas del archivo original con comprobaciones precisas.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-no-playback",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/use-audio-keys.ts, apps/mobile/src/player/controller.ts y pruebas específicas del reproductor. No se repitieron pruebas de reproducción ni entrega por red en producción.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "solucionar audio que no se reproduce",
    "Solucionar problemas de reproducción de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "823a715fa87531a2282a5ce192a947b85642f553c5e0cef56edf2b05080117b3"
}
---
El navegador puede rechazar el audio antes de conceder permiso de reproducción, al obtener bytes o al decodificarlo. dosya muestra un mensaje específico de decodificación, pero no clasifica cada promesa `play()` rechazada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" alt="Diagnóstico de audio: pulsa Reproducir, comprueba silencio y tiempo transcurrido, lee el error de decodificación web, compara un MP3 válido y verifica la fila activa de la cola." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagnóstico de audio: pulsa Reproducir, comprueba silencio y tiempo transcurrido, lee el error de decodificación web, compara un MP3 válido y verifica la fila activa de la cola. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-no-playback-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Baja el volumen del dispositivo y usa una pista de prueba sin contenido sensible.
- Confirma que puedes abrir el archivo y todas sus carpetas superiores en el espacio de trabajo deseado.
- Ten un MP3 pequeño y válido en la misma ubicación para comparar.

## Pasos

1. Abre el audio afectado en el visor web y pulsa una vez el control visible **Reproducir**. El navegador puede exigir una acción directa del usuario antes de emitir sonido.
2. Comprueba que avance el tiempo y que **Silenciar** esté desactivado, con volumen mayor que cero. Pulsa M una vez solo si el icono indica silencio.
3. Busca en el reproductor **Este navegador no puede decodificar este formato de audio. Descarga el archivo para reproducirlo en otra aplicación.** Indica que el navegador ha rechazado el formato o los bytes recibidos.
4. Abre el MP3 válido con la misma cuenta y carpeta. Si se reproduce, descarga el original afectado y examínalo localmente; si fallan ambos, revisa la sesión del navegador y la conexión de red.
5. Si **A continuación** resalta otra fila, elige directamente la pista deseada. El nombre, el título integrado y el contenido audible pueden no coincidir si se copiaron etiquetas de otro archivo.
6. Compara con un cliente móvil compatible si te ayuda; sus decodificadores y la construcción de la cola son distintos.


### Recuperación y efectos en el archivo

Si se rechaza la decodificación, usa **Descargar** y reproduce la copia local en una aplicación compatible o convierte otra copia a un formato compatible con el navegador. Subir un reemplazo cambia el contenido en la nube; conserva el original hasta acabar la verificación. Probar los controles no repara ni reescribe el audio.

Si también falla la descarga, investiga el acceso o la entrega del archivo, no los metadatos del códec. La web no tiene un mensaje específico de tiempo de espera para cada fallo de red; un archivo válido y una sesión actualizada permiten comparar con claridad.

## Resultado esperado

El fallo queda acotado: autorización de reproducción, silencio o volumen, fila incorrecta de la cola, acceso o transferencia, decodificación web o bytes originales. Verifica primero cualquier reparación correcta en una copia de prueba aparte.

## Guías relacionadas

- [Previsualiza archivos multimedia](/files/media-preview-controls)
- [Corrige la pista de la cola de reproducción](/files/audio-queue-wrong-track)
