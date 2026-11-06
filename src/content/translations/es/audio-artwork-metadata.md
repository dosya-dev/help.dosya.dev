---
{
  "articleId": "hc-audio-artwork-metadata",
  "locale": "es",
  "revision": 1,
  "title": "Revisa la carátula y los metadatos de audio",
  "summary": "Consulta título, artista, álbum, carátula, tasa de bits y frecuencia de muestreo del audio web. Conoce la lectura de 256 KiB y las alternativas según el formato.",
  "category": "files",
  "articleSlug": "audio-artwork-metadata",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/audio-player.tsx, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts y packages/audio-player/src/tags/mp4.ts. No se probó con contenido multimedia en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "carátula y metadatos de audio",
    "Reproducción avanzada de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "736e287fa587d9c4e7797e096acf69af7af479598d8cca20b4df172de4eb2c7a"
}
---
El reproductor web lee un intervalo de 256 KiB al principio del archivo de audio y analiza las etiquetas integradas reconocidas en el navegador. No vuelve a escribir esas etiquetas en dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" alt="Revisión de metadatos de audio: abre el reproductor web, compara título, artista, álbum y carátula, comprueba el límite de lectura inicial de 256 KiB y confirma las alternativas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisión de metadatos de audio: abre el reproductor web, compara título, artista, álbum y carátula, comprueba el límite de lectura inicial de 256 KiB y confirma las alternativas. <a class="workflow-map-full" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Fuentes de etiquetas compatibles

El análisis de MP3 reconoce en ID3v2.2, v2.3 y v2.4 título, artista, álbum, carátula integrada, letras, tasa de bits y frecuencia de muestreo. En MP4/M4A puede aportar título, artista, álbum, duración y carátula, pero no letras, tasa de bits ni frecuencia de muestreo en este reproductor. En el visor web, las etiquetas y la carátula completas deben estar en los primeros 256 KiB del archivo. El analizador compartido también rechaza una carátula JPEG o PNG individual de más de 2 MiB cuando recibe más datos.

## Pasos

1. Abre un archivo de audio en el visor web y espera a que acabe la solicitud del intervalo de metadatos.
2. Compara el título grande del reproductor con el nombre del archivo en dosya. Si dosya no encuentra un título integrado, quita la extensión y usa el nombre restante.
3. Comprueba las líneas de artista y álbum. Los valores ausentes se omiten; dosya no inventa etiquetas **Unknown artist** ni **Unknown album**.
4. Examina la zona de la carátula. Muestra la imagen integrada válida; si no, la tarjeta alternativa muestra un símbolo de audio y la extensión.
5. Lee las etiquetas bajo el título y el artista. La extensión y el tamaño siempre están disponibles; la tasa de bits y la frecuencia de muestreo solo aparecen si se han extraído.


### Por qué pueden faltar metadatos correctos

El visor web solo solicita los bytes `0–262143`. Una carátula grande al principio puede ocupar ese intervalo y dejar fuera una trama ID3 o un átomo `moov` de MP4 posterior. El límite independiente de 2 MiB para carátulas no amplía esta lectura web de 256 KiB. Los contenedores no compatibles también usan las alternativas sin aviso. El reproductor no muestra errores de análisis de metadatos porque la reproducción puede funcionar.

Para corregir las etiquetas del original, edita una copia local con un editor de etiquetas de confianza y sube el contenido corregido como el archivo o la versión deseados. La subida cambia el contenido en la nube y puede afectar a quienes usen la versión actual; comprueba el título y la carátula tras procesar los nuevos bytes.

## Resultado esperado

El reproductor muestra los campos compatibles que encuentra en el intervalo inicial analizado y usa el nombre del archivo y una carátula alternativa para el resto. Leer metadatos no crea objetos en la nube ni modifica el archivo de audio.

## Guías relacionadas

- [Previsualiza archivos multimedia](/files/media-preview-controls)
- [Soluciona la falta de metadatos de audio](/files/audio-troubleshoot-missing-metadata)
