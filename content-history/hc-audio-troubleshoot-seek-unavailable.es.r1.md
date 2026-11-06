---
{
  "articleId": "hc-audio-troubleshoot-seek-unavailable",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve problemas para moverse por el audio",
  "summary": "Recupera la búsqueda de posiciones en el audio sin análisis de forma de onda: usa el control deslizante y comprueba el límite de 80 MiB y la duración necesaria.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-seek-unavailable",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/audio-player.tsx y packages/audio-player/src/peaks/extract.ts. No se repitieron pruebas para moverse por el audio en producción.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "solucionar búsqueda de posiciones de audio",
    "Solucionar problemas de reproducción de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "59308074c3c0b3f2feafd45d22b2fbd08952f68b69201eefa05544da99b243c9"
}
---
Generar la forma de onda y moverse por el audio son procesos distintos. Sin análisis de picos, dosya muestra un control deslizante **Ir a** si el reproductor puede obtener una duración útil.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" alt="Recupera el avance de audio: distingue la forma de onda y el control Ir a, confirma la duración, prueba un archivo pequeño y detecta si falla por el límite de 80 MiB o por la decodificación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recupera el avance de audio: distingue la forma de onda y el control Ir a, confirma la duración, prueba un archivo pequeño y detecta si falla por el límite de 80 MiB o por la decodificación. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Por qué puede desaparecer la forma de onda

El navegador descarga todo el archivo original para analizar picos solo si el tamaño almacenado no supera 80 MiB. Decodifica a 8 kHz, reduce a 900 picos y los guarda en caché por ID de archivo y versión. Un archivo mayor o un fallo de obtención o decodificación hacen que aparezca el control alternativo.

## Pasos

1. Abre el archivo y espera a los metadatos. Comprueba si ves la forma de onda o un control deslizante **Ir a**.
2. Si aparece el control normal, arrástralo cuando se muestre la duración. Flecha izquierda o derecha sin modificadores mueve 5 segundos si el reproductor atiende la tecla.
3. Confirma que cambia el tiempo. La posición se limita entre cero y la duración conocida: una transmisión con duración `0` no puede avanzar.
4. Prueba un archivo de audio pequeño y válido. Si tiene forma de onda, hay análisis disponible y el original probablemente superó 80 MiB o falló al decodificar.
5. Si indica **Este navegador no puede decodificar este formato de audio. Descarga el archivo para reproducirlo en otra aplicación.**, usa un reproductor local compatible o sube una copia de prueba transcodificada aparte.


### Qué cambia al reintentar

La extracción de picos se hace en el navegador: no hay que esperar a una cola de procesamiento del servidor. Reabrir la misma versión puede resolver un fallo temporal de obtención; los picos correctos en caché deberían recuperarse para ese archivo y versión. Subir bytes distintos crea otro objeto de análisis.

El control alternativo puede existir sin picos de forma de onda. Si sigue en cero, comprueba la compatibilidad del navegador y la duración del origen, sin esperar una tarea de fondo inexistente. Ni los controles ni el análisis editan bytes en la nube.

## Resultado esperado

La forma de onda se dibuja con 900 valores de pico o el control **Ir a** mueve la reproducción a un tiempo válido. Un límite documentado de tamaño o decodificación explica por qué no se puede visualizar o buscar una posición.

## Guías relacionadas

- [Recorre audio con la forma de onda](/files/audio-waveform-seek)
- [Soluciona problemas de reproducción de audio](/files/audio-troubleshoot-no-playback)
