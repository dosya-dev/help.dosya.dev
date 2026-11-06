---
{
  "articleId": "hc-mobile-backup-live-media",
  "locale": "es",
  "revision": 1,
  "title": "Haz copias de seguridad de fotos en directo y fotos con movimiento",
  "summary": "Copia fotos en directo y fotos con movimiento. Distingue la detección de la pareja del error al subir el vídeo asociado y conoce el límite actual de 25 fotos antiguas por ejecución.",
  "category": "files",
  "articleSlug": "mobile-backup-live-media",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026: apps/mobile/src/backup/livePhoto.ts, apps/mobile/src/backup/motionPhoto.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts y apps/mobile/src/backup/transport/backgroundTransport.ts. No se probó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "copia de seguridad móvil contenido con movimiento",
    "controles de copia de seguridad móvil",
    "ayuda de dosya",
    "transferencia de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "39c70667f3816e475c61d31507e9e83800b1d6a52fa72a1aebdcb943fdf60789"
}
---
dosya detecta las parejas compatibles al hacer la copia de seguridad móvil. No hay interruptor de Foto en directo ni de foto con movimiento. Mantén activada la copia normal de fotos y distingue una pareja no detectada de un vídeo asociado detectado cuya subida ha fallado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" alt="Copia de seguridad de contenido con movimiento: mantén activadas las fotos, sin interruptor de parejas. dosya detecta el vídeo asociado. Verifica ambos archivos y elige la recuperación según el estado de la fila del vídeo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Copia de seguridad de contenido con movimiento: mantén activadas las fotos sin interruptor de parejas, deja que dosya detecte el vídeo asociado, verifica la imagen y el vídeo y elige la recuperación según el estado de la fila del vídeo. <a class="workflow-map-full" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Cómo se forman las parejas**

En iOS, el módulo nativo usa el identificador de Fotos para obtener el vídeo asociado. En Android, dosya lee los primeros 256 KiB de la foto con movimiento para buscar metadatos XMP compatibles de posición o elementos del contenedor y copia el vídeo del final. Sin pareja detectada, con formato incompatible o si falla la extracción, se sigue procesando la imagen, se marca como comprobada y no se crea una fila `#video` que reintentar. Si se alcanza temporalmente el límite de preparación en segundo plano o falta espacio, el resultado no es concluyente y la imagen puede volver a comprobarse después.

## Pasos

1. En **Ajustes de copia de seguridad**, activa Fotos y elige las carpetas y el destino previstos. Permite al sistema acceder a los originales y mantén los permisos de subida y de carpeta de destino.
2. Inicia una copia de seguridad con una Foto en directo o foto con movimiento compatible. No debe aparecer una opción aparte para las parejas.
3. En **Archivos** en la nube, busca la imagen y, si la detección y preparación fueron correctas, el vídeo asociado en la misma carpeta. Comparten nombre base. iOS en el propio proceso crea un nombre `.MOV`; la preparación nativa en segundo plano conserva el nombre exportado. Android crea `.MP4`.
4. Abre ambos archivos si existe el vídeo. Tras detectarlo y prepararlo correctamente, este recibe una fila propia con el ID de la imagen más `#video`. Solo esa fila puede evitar duplicados, registrar errores de subida y reintentarse por separado.
5. Si las imágenes antiguas se subieron sin comprobar sus parejas, ejecuta otra copia. Se comprueban como máximo 25 imágenes ya subidas sin pareja por ejecución. El resto espera a ejecuciones posteriores.


**Recuentos y recuperación**

La cobertura protegida del panel cuenta el elemento multimedia original, sin contar el vídeo asociado como un segundo elemento de la fototeca. Tras prepararlo correctamente, el vídeo tiene una fila `#video`. Los errores posteriores no siempre le asignan el mismo estado:

- Un error de transferencia o registro nativo en segundo plano suele devolver la fila a `pending` y sumar un intento. El planificador puede reintentar con menos de cinco intentos. Mientras esté pendiente, no aparece en **Elementos con errores**.
- Un error de subida dentro del proceso deja la fila en `error` y suma un intento. Otro análisis en ese proceso puede reintentar con menos de cinco intentos. También puede aparecer en **Elementos con errores**.
- Un rechazo al iniciar la subida directa deja `error` de inmediato. Corrige la causa y usa el reintento en lote. No hay reintento por fila.

Una fila `#video` existente se planifica independientemente de la imagen. Si no se puede leer al prepararla de nuevo de forma nativa, sigue pendiente y suma un intento. Alcanzar el límite de preparación o quedarse sin espacio deja la comprobación sin resolver y no consume ese intento.

Si no se detecta ni extrae el vídeo antes de crear la fila, dosya marca la imagen como comprobada sin crear un error que restablecer. Solo queda la imagen en el destino. No borres el original hasta que ambos archivos esperados se abran bien. Son archivos independientes en la nube: eliminar o mover uno no cambia automáticamente el otro.

## Resultado esperado

Una pareja detectada y subida correctamente produce una imagen legible y un vídeo MOV o MP4. Si se rechaza antes de crear la fila del vídeo, solo queda la imagen, sin fila que reintentar. Con una fila `#video`, un error nativo en segundo plano puede dejarla reintentable en `pending`. Un error en el propio proceso o rechazo de inicio directo puede dejarla en `error`.

## Guías relacionadas

- [Configura la copia de seguridad móvil](/files/mobile-photo-backup)
- [Cambia los ajustes de copia](/files/mobile-backup-settings)
