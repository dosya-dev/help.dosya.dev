---
{
  "articleId": "hc-audio-metadata",
  "locale": "es",
  "revision": 1,
  "title": "Consulta el título y el artista en los metadatos de audio",
  "summary": "Conoce las etiquetas de audio que lee dosya en web, escritorio y móvil, por qué muestra el nombre del archivo como alternativa y cómo resolver metadatos ausentes.",
  "category": "files",
  "articleSlug": "audio-metadata",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/use-audio-tags.ts, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts, apps/mobile/src/player/metadata/extract.ts y apps/mobile/src/player/metadata/metadataStore.ts el 14/10/2026. No se probó reproducción en producción para esta revisión.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "metadatos de audio",
    "vistas previas multimedia y documentos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "013d33fbd81c62ae7e7ac336b1ef7c46bff92fee970d590471b1c89d51256d3c"
}
---
dosya lee las etiquetas de audio integradas en el cliente que abre el archivo. Leer metadatos no cambia el archivo, ni escribe etiquetas corregidas ni envía sus valores al registro del archivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" alt="Metadatos de audio: pista abierta, etiquetas integradas, nombre de archivo como alternativa y límites de lectura por plataforma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Compara título, artista, álbum y carátula integrados con la información alternativa que muestra dosya si no puede leer una etiqueta. <a class="workflow-map-full" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué puede leer dosya

La web y la aplicación de escritorio piden solo los primeros 262.144 bytes (256 KiB). Reconocen etiquetas MP3 ID3v2.2, ID3v2.3 e ID3v2.4 y metadatos MP4 de archivos `.m4a`, `.mp4` o `.m4b`. MP3 puede aportar título, artista, álbum, carátula, letra, duración, tasa de bits y frecuencia de muestreo. MP4 puede aportar título, artista, álbum, duración y carátula. Ambos ignoran carátulas de más de 2 MiB.

El móvil lee la copia local en caché, sin solicitar etiquetas por red. Admite la familia MP4 más `.aac` y `.alac`, pero omite el análisis si el archivo supera 50 MiB. Guarda los datos por ID, tamaño y fecha de modificación: una versión modificada o subida de nuevo se lee otra vez.

Todos los clientes usan el nombre del archivo sin extensión si falta el título integrado. La web y la aplicación de escritorio omiten filas de artista o álbum ausentes. El móvil puede usar la carpeta o nombre de origen como artista alternativo en la cola de reproducción. La vista previa móvil solo muestra carátula y etiquetas en caché cuando el reproductor las ha extraído.

## Pasos

1. Abre **Archivos**, elige un audio que tu rol pueda leer y desbloquéalo antes si tiene bloqueo completo.
2. Abre la vista previa o el reproductor. Compara título, artista y álbum con las etiquetas del archivo de origen, no solo con su nombre.
3. En web o escritorio, revisa los distintivos bajo el título: pueden mostrar extensión en mayúsculas, tamaño y tasa de bits o frecuencia de muestreo de la etiqueta MP3.
4. En el móvil, reproduce una vez el archivo en caché si la vista previa solo muestra nombre o carátula genérica. Vuelve cuando concluya la extracción.
5. Si falta un campo, revisa los límites anteriores. Un bloque ID3 grande, metadatos MP4 tras los primeros 256 KiB, una carátula de más de 2 MiB o un archivo móvil de más de 50 MiB pueden hacer que se muestre el nombre del archivo como alternativa.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Referencia de vista previa de dosya para localizar el visor y detalles del archivo antes de comparar los metadatos de audio." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Abre el visor de archivos como muestra la referencia y compara las etiquetas del reproductor con los metadatos conocidos del origen. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El reproductor muestra los valores integrados compatibles si existen y se pueden leer. Las etiquetas ausentes o ilegibles usan alternativas sin cambiar el archivo de audio almacenado. Un fallo de decodificación es distinto: la web indica `Este navegador no puede decodificar este formato de audio. Descarga el archivo para reproducirlo en otra aplicación.` y el escritorio `Esta aplicación no puede reproducir este formato de audio. Descarga el archivo para escucharlo en otra aplicación.`

## Solución de problemas

- **Aparece el nombre del archivo en vez del título.** Confirma que el origen tiene una etiqueta de título compatible dentro del límite de lectura.
- **Falta la carátula, pero hay texto.** Revisa la imagen integrada y que no supere 2 MiB en MP3 con ID3 o archivos MP4.
- **El móvil sigue mostrando metadatos antiguos.** Confirma que cambió el tamaño o la fecha de modificación del archivo subido: esos valores invalidan la caché.
- **El archivo no se reproduce.** Descarga y usa otra aplicación si aparece el error exacto anterior. Cambiar etiquetas no añade compatibilidad con códecs.

## Guías relacionadas

- [Controles de vista previa multimedia](/files/media-preview-controls)
- [Vista previa de archivos](/files/preview-files)
