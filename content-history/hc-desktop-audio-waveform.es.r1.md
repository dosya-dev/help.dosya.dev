---
{
  "articleId": "hc-desktop-audio-waveform",
  "locale": "es",
  "revision": 1,
  "title": "Desplázate por la forma de onda del audio en escritorio",
  "summary": "Busca un punto preciso del audio en escritorio, usa saltos de teclado y consulta cuándo una pista grande o no compatible usa el control de desplazamiento básico.",
  "category": "desktop",
  "articleSlug": "desktop-audio-waveform",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/Waveform.tsx, apps/desktop/src/renderer/components/files/audio/usePeaks.ts, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, packages/audio-player/src/peaks/extract.ts y apps/desktop/tests/e2e/audio-viewer.spec.ts. Se verificaron el tope de análisis de 80 MiB, saltos de teclado de cinco y quince segundos, picos en caché, control alternativo de desplazamiento y error de decodificación. No se repitieron pruebas de comportamiento en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "forma de onda de audio en escritorio",
    "reproducción multimedia en escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "1206ac3e97dcc1062c6026f8a1f99c3739998b1ad3013b84c6d2c4f668c45a4b"
}
---
La vista previa de escritorio dibuja una forma de onda interactiva si puede analizar la pista. Desplazarte solo cambia la posición del reproductor. No edita el archivo de audio ni sus metadatos en la nube.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp" alt="Vista previa de audio con forma de onda interactiva, tiempo transcurrido y condiciones del control alternativo Ir a." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa las barras para desplazarte con precisión. Si el archivo supera 80 MiB o falla el análisis, se usa el control accesible Ir a. <a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre un archivo de audio que puedas ver en el espacio de trabajo activo. dosya envía MP3, WAV, OGG/OGA, Opus, FLAC, AAC, M4A, MKA y WMA a este reproductor. La reproducción depende de que Chromium tenga el códec necesario. El límite de análisis de la forma de onda es **80 MiB**.

## Pasos

1. En **Archivos**, abre un archivo de audio y espera a ver su duración.
2. Pasa el puntero por la forma de onda para consultar el tiempo. Haz clic o arrastra hasta el punto deseado. La parte sólida indica audio reproducido y el cursor de reproducción vertical marca la posición actual.
3. Enfoca la forma de onda y pulsa **Flecha izquierda** o **Flecha derecha** para saltar cinco segundos. Durante la reproducción normal, **J** y **L** saltan 15 segundos. **Espacio** o **K** alternan reproducción/pausa. Los atajos se ignoran en campos de formulario.
4. Compara el tiempo transcurrido a la izquierda con la duración total a la derecha.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista Archivos de dosya en escritorio para abrir el audio exacto antes de probar el desplazamiento." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Abre desde Archivos de escritorio la pista prevista en la nube antes de comparar el cursor de reproducción con los tiempos. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los picos calculados se guardan en caché por ID de archivo y versión. Si la pista supera 80 MiB, falla la descarga para el análisis o no se decodifica, se usa el control estándar **Ir a**. Esa alternativa no detiene por sí sola la reproducción.

## Resultado esperado

El cursor de reproducción va al tiempo elegido y el audio continúa desde ahí. No se crea ningún archivo, ninguna versión ni ningún evento de actividad: es un estado local del reproductor.

## Resolución de problemas

Si aparece **«Esta aplicación no puede reproducir este formato de audio. Descarga el archivo para escucharlo en otra aplicación.»**, descarga el archivo y ábrelo en un reproductor compatible. Es habitual con WMA o extensiones que oculten un códec no admitido.

Si sigue el control básico, comprueba que el archivo no supera 80 MiB y reintenta con una conexión estable. El control permite desplazarte aunque no se puedan generar picos.

## Guías relacionadas

- [Usa las vistas previas multimedia](/files/media-preview-controls)
- [Gestiona la cola de reproducción](/files/audio-queue)
