---
{
  "articleId": "hc-audio-keyboard-controls",
  "locale": "es",
  "revision": 1,
  "title": "Usa atajos de teclado para reproducir audio",
  "summary": "Controla el audio web con Espacio, K, J, L, M y flechas. Conoce los saltos exactos, el movimiento por la cola y las excepciones al enfocar campos de entrada.",
  "category": "files",
  "articleSlug": "audio-keyboard-controls",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/use-audio-keys.ts, apps/web/src/components/audio/audio-player.tsx y apps/web/src/components/audio/audio-player.test.tsx. No se repitieron pruebas de teclado en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "atajos de teclado de audio",
    "Reproducción avanzada de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "196dd68c30b2038e337251464d09381ebec05d69407811513e59fdcaa5e3a5c6"
}
---
El visor de audio web activa atajos mientras está abierto. Ignora las pulsaciones de campos de texto, selectores y controles editables para que escribir no cambie la reproducción.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" alt="Atajos de audio: autoriza la reproducción, quita el foco de controles editables, prueba teclas de avance y silencio y verifica una respuesta por pulsación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Atajos de audio: autoriza la reproducción, quita el foco de controles editables, prueba teclas de avance y silencio y verifica una respuesta por pulsación. <a class="workflow-map-full" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Referencia de atajos

- Espacio o K alterna la reproducción y la pausa.
- J retrocede 15 segundos; L avanza 15 segundos.
- Flecha izquierda y derecha mueven 5 segundos.
- Mayús+Flecha izquierda elige la pista anterior; Mayús+Flecha derecha, la siguiente.
- M activa o desactiva el silencio.

## Pasos

1. Abre un audio reproducible en el visor web y elige **Reproducir** una vez para que el navegador autorice la reproducción.
2. Quita el foco de campos de texto, selectores o campos de comentario editables.
3. Pulsa Espacio o K y confirma que responden tanto el icono de reproducción/pausa como el tiempo transcurrido.
4. Pulsa J y L para probar saltos de 15 segundos. Cerca de los extremos, se limitan entre 0 y la duración conocida.
5. Prueba las flechas sin modificadores para moverte 5 segundos. dosya impide que esas flechas controlen la navegación externa entre archivos.
6. Si **A continuación** tiene pistas vecinas, usa Mayús+Flecha izquierda y derecha. El atajo izquierdo siempre pide la fila anterior; a diferencia de **Pista anterior**, no reinicia primero una pista que lleve más de 3 segundos.
7. Pulsa M y verifica que el icono de volumen indique silencio o sonido restaurado.


### Si un atajo no hace nada

Se ignoran las teclas con Meta, Control o Alt. También se ignoran si el foco está en un campo de entrada, área de texto, selector o elemento editable. Haz clic en el fondo del reproductor y reintenta. Los saltos de cola se detienen en los límites de la lista.

Si aparece **Este navegador no puede decodificar este formato de audio. Descarga el archivo para reproducirlo en otra aplicación.**, los atajos no hacen que el navegador decodifique el origen. Descargar crea una copia local; no repara el archivo en la nube.

## Resultado esperado

El tiempo, la reproducción, el silencio o la fila activa cambian una sola vez por atajo compatible. El archivo y el orden de la cola no cambian.

## Guías relacionadas

- [Gestiona la cola de reproducción de audio](/files/audio-queue)
- [Recorre audio con la forma de onda](/files/audio-waveform-seek)
