---
{
  "articleId": "hc-desktop-audio-lyrics",
  "locale": "es",
  "revision": 1,
  "title": "Muestra la letra en el reproductor de audio de escritorio",
  "summary": "Lee la letra incrustada en una vista previa de audio de escritorio, sigue las líneas con marcas de tiempo y averigua por qué puede no aparecer la pestaña Letras.",
  "category": "desktop",
  "articleSlug": "desktop-audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/LyricsPanel.tsx, apps/desktop/src/renderer/components/files/audio/useLyrics.ts, apps/desktop/src/renderer/components/files/audio/useAudioTags.ts, packages/audio-player/src/lyrics/lrc.ts, packages/audio-player/src/tags/parse.ts y apps/desktop/tests/e2e/audio-viewer.spec.ts. Se verificaron la lectura inicial de 256 KiB, extracción de letra solo de ID3, presentación con y sin marcas de tiempo, desplazamiento a la línea activa y ausencia de pestaña. No se repitieron pruebas de comportamiento en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "letra de audio en escritorio",
    "reproducción multimedia en escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "db1e6958d75fcfde8bcb6ffba1e0c376d18325fedbb3b492df56e8b53fa2aebe"
}
---
dosya muestra la letra de un bloque ID3 cercano al inicio del archivo de audio. No busca un archivo `.lrc` contiguo, ni descarga letras de servicios externos, ni las extrae de metadatos MP4/M4A.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp" alt="Pestaña Letras del reproductor con letra incrustada y tiempos que siguen la posición de reproducción." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La pestaña Letras lee la etiqueta de letra de la propia pista. Las líneas con marcas de tiempo se resaltan y se desplazan durante la reproducción. <a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Elige una pista ID3 cuya letra quepa en los primeros **256 KiB**. El reproductor hace una lectura por rango de esos bytes mediante la URL directa autorizada. Si el rango corta una etiqueta mayor, los metadatos pueden quedar incompletos o vacíos. El analizador MP4/M4A devuelve título, artista, álbum y carátula, pero no letra. No se escribe ninguna etiqueta analizada en el almacenamiento en la nube.

## Pasos

1. Abre la pista en **Archivos** y espera a los metadatos.
2. Selecciona la pestaña **Letras**, junto a **A continuación**. Solo aparece si se encuentra letra incrustada no vacía.
3. Inicia la reproducción. Las líneas con marcas de tiempo LRC dentro de la etiqueta se resaltan al llegar a su momento y se desplazan hacia el centro del panel.
4. Si no hay tiempos, lee las líneas en orden. El texto sin marcas de tiempo no sigue una línea activa.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Archivos de dosya en escritorio para elegir una pista con metadatos de letra incrustados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Elige aquí el original con etiquetas. El panel de audio no lee un archivo de letra asociado aparte. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La letra resaltada sigue el tiempo del elemento de audio. Al avanzar o retroceder, se recalcula la línea activa. El ajuste de movimiento reducido hace que el desplazamiento automático sea inmediato en vez de suave.

## Resultado esperado

La letra incrustada aparece sin cambiar el archivo de origen. Las líneas sincronizadas siguen la reproducción. Sin tiempos, se muestra una letra estática.

## Resolución de problemas

Si no aparece **Letras**, la lectura inicial de 256 KiB no encontró letra ID3 utilizable. Añádela a un archivo compatible con ID3 mediante otro editor de etiquetas, sube la versión revisada según corresponda y ábrela de nuevo. Una letra MP4/M4A o un archivo `.lrc` contiguo no llenan este panel.

Un fallo de decodificación es distinto del análisis de letra. Si dosya muestra **«Esta aplicación no puede reproducir este formato de audio. Descarga el archivo para escucharlo en otra aplicación.»**, descarga la pista y reprodúcela en una aplicación compatible con su códec.

## Guías relacionadas

- [Usa las vistas previas multimedia](/files/media-preview-controls)
- [Gestiona la cola de reproducción](/files/audio-queue)
