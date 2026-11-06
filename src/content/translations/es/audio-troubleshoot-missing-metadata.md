---
{
  "articleId": "hc-audio-troubleshoot-missing-metadata",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona la falta de metadatos de audio",
  "summary": "Comprueba los campos compatibles de MP3 y M4A, el intervalo inicial de 256 KiB y el límite de carátulas de 2 MiB. Corrige las etiquetas con seguridad en una copia local.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-missing-metadata",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts y apps/web/src/components/audio/use-audio-tags.ts. No se repitieron pruebas de análisis de metadatos en producción.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "solucionar metadatos de audio ausentes",
    "Solucionar problemas de reproducción de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "592a07120f989013ea56f0b4cc2b7eae9b56d773d706b76afadb595f8138bfe6"
}
---
Que falten título, artista, álbum o carátula no impide necesariamente reproducir el audio. El analizador web tolera los fallos y usa el nombre del archivo en la nube como título alternativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" alt="Metadatos de audio ausentes: compara el nombre alternativo, examina las etiquetas compatibles del original y su posición, reetiqueta una copia de prueba y vuelve a abrir el archivo actual." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Metadatos de audio ausentes: compara el nombre alternativo, examina las etiquetas compatibles del original y su posición, reetiqueta una copia de prueba y vuelve a abrir el archivo actual. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Campos que lee dosya

MP3 con ID3v2.2–v2.4 puede aportar título, artista, álbum, carátula, letras, tasa de bits y frecuencia de muestreo. El análisis de MP4/M4A aporta título, artista, álbum, duración y carátula. La implementación actual de M4A no expone letras, tasa de bits ni frecuencia de muestreo. Otros contenedores pueden reproducirse en el navegador sin aportar etiquetas compatibles.

## Pasos

1. Abre el archivo en el visor web y compara el título grande con el nombre en la nube. Un nombre sin extensión indica que se usa la alternativa.
2. Anota qué elementos opcionales faltan: artista, álbum, tasa de bits, frecuencia de muestreo o carátula. No asumas que han fallado todos los metadatos.
3. Examina el original descargado con una herramienta de etiquetas de confianza. Confirma que los valores esperados estén en una etiqueta ID3 o un átomo de metadatos MP4 compatibles.
4. Comprueba posición y tamaño. El visor web solicita los bytes `0–262143`: la trama de carátula y las cabeceras de etiquetas deben caber en esa lectura inicial; no ve átomos MP4 ni tramas ID3 posteriores. El analizador compartido también rechaza carátulas de más de 2 MiB si otro componente le aporta más bytes.
5. Reetiqueta una copia con una carátula pequeña y metadatos al principio; súbela con un nombre temporal y vuelve a abrirla en dosya.


### Recuperación segura

El reproductor web de dosya no permite editar metadatos. La única reparación es sustituir el audio en la nube o crear una versión con los bytes modificados localmente; puede cambiar lo que reciben colaboradores o destinatarios de enlaces. Conserva el original hasta que la prueba corregida se muestre y reproduzca como esperabas.

Los fallos de solicitud de intervalos o de análisis no muestran un error específico de etiquetas. Si un MP3 con etiquetas válidas también usa el nombre como título, actualiza el acceso y el estado de la red antes de cambiar los originales.

## Resultado esperado

Las etiquetas compatibles del intervalo inicial aparecen; los campos ausentes o no compatibles usan el nombre o una carátula alternativa sin impedir el audio. El diagnóstico no modifica nada.

## Guías relacionadas

- [Revisa la carátula y los metadatos de audio](/files/audio-artwork-metadata)
- [Previsualiza archivos multimedia](/files/media-preview-controls)
