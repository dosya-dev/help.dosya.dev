---
{
  "articleId": "hc-media-inspect-audio-tags",
  "locale": "es",
  "revision": 1,
  "title": "Inspecciona las etiquetas de título y artista del audio en el móvil",
  "summary": "Consulta título, artista, álbum, duración, tasa de bits y frecuencia de muestreo del audio en el móvil. Revisa los formatos compatibles, el límite de 50 MiB y las alternativas.",
  "category": "files",
  "articleSlug": "media-inspect-audio-tags",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts y apps/mobile/src/player/InfoSheet.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "consultar etiquetas de audio",
    "Consultar metadatos multimedia",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1e7da2ee0b2a0215164bc4814351f1219b18187a9d1f85b2a28b88e9a849f3b3"
}
---
dosya extrae las etiquetas de audio en el dispositivo a partir de los bytes de la caché local. Inicia la reproducción antes de consultarlas: abrir solo los detalles generales del archivo no ejecuta el analizador de audio.

<figure class="help-screenshot"><a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp"><img src="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp" alt="Flujo en modo oscuro de cuatro pasos: archivo de audio, detalles del visor, comprobación de etiquetas y recarga." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La secuencia abre un archivo de audio, examina los detalles del visor, comprueba el título y el artista y vuelve a abrir el resultado. <a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Metadatos compatibles**

El analizador móvil reconoce MP3 con etiquetas ID3 y archivos de la familia MP4 como M4A, M4B, MP4, AAC y ALAC; examina los bytes como alternativa si la extensión es incorrecta. Solo lee el archivo completo si el tamaño almacenado no supera 50 MiB. Las pistas mayores se marcan como analizadas sin etiquetas integradas para no cargar en memoria una gran copia en base64.

## Pasos

1. Reproduce el archivo de audio desbloqueado deseado en el reproductor móvil de dosya y espera a que empiece. Los metadatos se extraen de la caché local; las etiquetas no se envían a otro analizador en un servidor.
2. Pulsa **Info de pista**. El panel siempre muestra **Tamaño**, **Tipo** y **Modificado**.
3. Si aparecen, compara **Artista**, **Álbum** y **Duración** con el original. El análisis de MP3 puede añadir **Tasa de bits** en kbps y **Frecuencia de muestreo** en kHz.
4. Compara el encabezado del reproductor. Si no hay título integrado, dosya usa el nombre sin extensión; si no hay artista integrado, la cola usa el nombre de la carpeta de origen.
5. Tras sustituir una pista, reproduce de nuevo la versión actual. Los metadatos en caché solo se aceptan si siguen coincidiendo el ID del archivo, el tamaño en bytes, la fecha de modificación y la versión del analizador.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista previa web de Campaign overview.png con el panel Detalles del archivo visible." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La imagen solo muestra el visor web; las etiquetas de audio integradas se consultan con el control Info de pista del reproductor móvil. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Etiquetas ausentes o incompletas**

Un contenedor no compatible, etiquetas mal formadas o un archivo de más de 50 MiB pueden dejar solo las propiedades del archivo en el panel. La reproducción puede aportar una duración aunque el analizador no reconozca el formato. El MP3 con ID3 aporta más datos técnicos; el análisis de la familia MP4 no garantiza la tasa de bits ni la frecuencia de muestreo.

La captura web ilustra el visor común y Detalles, no el panel móvil **Info de pista**. No esperes encontrar campos de audio integrados en ese panel web.

## Resultado esperado

El panel Info de pista muestra las etiquetas compatibles que encuentra en los bytes de audio en caché y usa el nombre del archivo o la carpeta como alternativa, sin cambiar la pista almacenada.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Detalles del archivo](/files/file-details)
