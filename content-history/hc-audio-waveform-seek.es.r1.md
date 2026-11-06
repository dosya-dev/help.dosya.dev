---
{
  "articleId": "hc-audio-waveform-seek",
  "locale": "es",
  "revision": 1,
  "title": "Recorre el audio con la forma de onda",
  "summary": "Recorre la forma de onda web con clics, arrastres y saltos de cinco segundos con el teclado. Consulta el tiempo al pasar el puntero y la alternativa al límite de análisis de 80 MiB.",
  "category": "files",
  "articleSlug": "audio-waveform-seek",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/audio-player.tsx y packages/audio-player/src/peaks/extract.ts. No se repitieron pruebas de interacción con la forma de onda en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "buscar posiciones en la forma de onda",
    "Reproducción avanzada de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "27f0079a8e0f2b1e664f6a33411d1d30e1be6276ffa01b4465c71eb8f84e0d6d"
}
---
La forma de onda web relaciona la posición horizontal con la duración de la pista. El análisis genera 900 picos y el lienzo los remuestrea al número de barras que cabe en su ancho. Los botones de comentarios con tiempo van en una fila aparte sobre el lienzo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" alt="Forma de onda: pasa el puntero para ver el tiempo, haz clic o arrastra, prueba saltos de cinco segundos con las flechas y verifica el tiempo en el nuevo cursor de reproducción." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Forma de onda: pasa el puntero para ver el tiempo, haz clic o arrastra, prueba saltos de cinco segundos con las flechas y verifica el tiempo en el nuevo cursor de reproducción. <a class="workflow-map-full" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Espera a que el navegador conozca la duración.
- El análisis de forma de onda solo obtiene el archivo original completo si no supera 80 MiB.
- Baja el volumen antes de ir a un tramo desconocido.

## Pasos

1. Abre un archivo de audio compatible y busca la forma de onda bajo la identidad del reproductor.
2. Mueve el puntero por ella. La etiqueta flotante anticipa el tiempo de ese punto horizontal.
3. Haz clic en una ubicación controlada y compara el nuevo cursor de reproducción con el tiempo transcurrido `mm:ss`.
4. Pulsa y arrastra para cambiar continuamente de posición. Suelta en el momento deseado.
5. Da el foco a la forma de onda y usa Flecha izquierda o derecha para moverte 5 segundos. La posición se limita entre cero y la duración.
6. Si hay un botón de comentario con tiempo encima, elígelo para ir al milisegundo guardado y abrir el comentario.


### Visualización y alternativa

La extracción decodifica a 8 kHz y reduce el resultado a 900 valores. Al dibujar, el lienzo toma el máximo de cada grupo remuestreado para ajustarse al número de barras que cabe en el área visible. Los datos correctos se guardan en caché por ID de archivo y versión. La forma de onda crece durante 620 ms; con movimiento reducido aparece de inmediato.

Si el archivo supera 80 MiB o falla la obtención o decodificación, dosya muestra el control normal **Ir a**, que permite moverse cuando se conoce la duración. No significa que espere un análisis del servidor: todo el análisis de la forma de onda se hace en el navegador.

Mover el cursor de reproducción, elegir comentarios y guardar picos en caché no crea versiones ni cambia bytes. Una versión subida después tiene su propia clave de caché.

## Resultado esperado

El cursor de reproducción y el tiempo saltan al punto elegido por clic, arrastre, tecla o comentario. Sin picos disponibles, el control deslizante alternativo permite ir a una posición.

## Guías relacionadas

- [Previsualiza archivos multimedia](/files/media-preview-controls)
- [Resuelve problemas para moverse por el audio](/files/audio-troubleshoot-seek-unavailable)
