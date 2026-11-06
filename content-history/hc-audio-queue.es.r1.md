---
{
  "articleId": "hc-audio-queue",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona la cola de reproducción de audio",
  "summary": "Usa las colas de reproducción web y móvil de dosya. Conoce su orden y el límite móvil de 500 pistas y resuelve fallos de decodificación o carga.",
  "category": "files",
  "articleSlug": "audio-queue",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/mobile/src/player/queue.ts y apps/mobile/src/player/controller.ts. No se probó la reproducción en producción ni se realizó ninguna acción en producción.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "cola de reproducción de audio",
    "vistas previas multimedia y documentos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "b63a223d0885d06aff148ec93e8551f5669c31b4c62733a314c50abc106ac9de"
}
---
El visor web crea **A continuación** con el audio de su lista de archivos ya cargada. El móvil puede obtener las páginas restantes con la misma carpeta, filtro y orden, pero se detiene en 500 pistas reproducibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-workflow-map-2026-10-14.webp" alt="Cola de reproducción: orden de A continuación, pista activa, elección directa de fila, controles de salto y límite móvil." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lee primero el orden y elige una fila o usa Pista anterior y Siguiente pista para probar el movimiento por la cola. <a class="workflow-map-full" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre un audio sin restricciones de la carpeta prevista. El móvil excluye archivos cuyo bloqueo no sea **none**; el audio bloqueado puede tener reproducción integrada aparte tras desbloquearlo.
- Revisa el orden y el filtro de Archivos en el móvil: la cola conserva ese orden al cargar más páginas.
- La web no carga páginas no vistas para **A continuación**. Una pista fuera del conjunto del visor no aparece solo por existir en otra parte de la carpeta.

## Pasos

1. Inicia una vista previa de audio y busca **A continuación**. El total cuenta los audios vecinos disponibles en el visor actual.
2. Busca la fila activa: su número cambia a tres barras. Se animan al reproducir y quedan quietas en pausa.
3. Elige otra fila para ir a esa pista. Se actualizan el origen del reproductor, las etiquetas, la forma de onda, el bucle y el índice activo del archivo elegido.
4. Usa **Siguiente pista** para avanzar una fila. La web también avanza al acabar la pista; el control se desactiva en la última.
5. Usa **Pista anterior**. Pasados más de 3 segundos, reinicia la pista en 0; con 3 segundos o menos, elige la fila anterior y se desactiva al inicio de la cola.
6. En el móvil, **Aleatorio** mezcla solo las pistas posteriores a la actual y puede restaurar el orden original. **Repetir** alterna entre desactivado, cola y pista. Si la carpeta supera 500 pistas aptas, indica **La cola está limitada a 500 pistas.**

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visor multimedia de dosya: lista de archivos de la que la cola de reproducción web toma las pistas vecinas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La cola web sigue los audios vecinos del visor abierto sin mover ni duplicar sus objetos en la nube. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites actuales de la web y recuperación

La lista **A continuación** de la web es de solo lectura: elegir una fila cambia la reproducción, pero no se puede arrastrar para reordenar ni quitar pistas. Los botones **Mezclar la cola** y **Repetir la cola** no ejecutan cambios actualmente: verifica el orden con filas y saltos, sin asumir que esos botones lo hayan cambiado.

Si la web indica **Este navegador no puede decodificar este formato de audio. Descarga el archivo para reproducirlo en otra aplicación.**, la cola sigue intacta, pero esa pista no se reproduce en el navegador. Descargar crea una copia local aparte. La cola no mueve, copia, renombra ni borra archivos en la nube y, en la web, se reconstruye: no se conserva como lista de reproducción.

## Resultado esperado

La fila resaltada coincide con el audio, la elección directa y los saltos siguen el orden visible, y el móvil se detiene en 500 elementos. Los archivos de la nube siguen en sus carpetas originales.

## Guías relacionadas

- [Controles de vista previa multimedia](/files/media-preview-controls)
- [Previsualiza archivos](/files/preview-files)
