---
{
  "articleId": "hc-media-troubleshoot-missing-artwork",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona la falta de carátula del álbum",
  "summary": "Recupera la carátula del álbum en el móvil: comprueba el análisis al reproducir, los contenedores de etiquetas compatibles, el límite de archivo de 50 MiB y el de imagen de 2 MiB.",
  "category": "files",
  "articleSlug": "media-troubleshoot-missing-artwork",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts y apps/mobile/src/player/InfoSheet.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "solucionar carátula ausente",
    "Consultar metadatos multimedia",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "975d1b153b783dde83c3b2daeec5ce66dbf747ca6da5ab487c7c3e292184c979"
}
---
La carátula solo aparece si el reproductor móvil extrae una imagen integrada compatible y la escribe en su caché local de metadatos. No hay un comando de actualización de carátulas en el servidor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" alt="Flujo en tema claro: reproducción de la pista actual, consulta de Info de pista, validación de carátula integrada y comprobación de la versión corregida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El flujo comprueba la pista actual, consulta Info de pista, valida la carátula integrada y verifica la versión corregida sin instrucciones recortadas. <a class="workflow-map-full" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Requisitos de la carátula**

Inicia la reproducción para que la aplicación guarde el audio en caché y active el análisis. Admite carátulas ID3 en MP3 y carátulas de contenedores de la familia MP4. El archivo de audio completo no puede superar 50 MiB para analizar etiquetas; ambos analizadores omiten las carátulas integradas de más de 2 MiB.

## Pasos

1. Reproduce la pista deseada en la aplicación móvil de dosya. Confirma que el nombre, el tamaño y la fecha de modificación corresponden a la versión esperada.
2. Abre **Info de pista**. Si aparecen título, artista o álbum sin carátula, puede que la imagen falte, sea demasiado grande, esté mal formada o no se pueda escribir en la caché local.
3. Examina el audio original con un editor de etiquetas de confianza. Integra una carátula JPEG o PNG en un contenedor compatible y limita la imagen a 2 MiB.
4. Sube el audio corregido como nueva versión o como sustitución de la que quieras reemplazar. Reproducir la antigua no repara bytes que nunca tuvieron una carátula utilizable.
5. Reproduce la versión actual y vuelve a abrir **Info de pista**. La clave de caché incluye ID del archivo, tamaño en bytes, fecha de modificación y versión del analizador: un archivo cambiado se analiza de nuevo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png en la vista previa web con Detalles del archivo abierto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El panel web de la imagen ayuda a confirmar la identidad y versión del archivo; el analizador móvil produce la carátula tras la reproducción. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Si sigue apareciendo la nota musical**

Los archivos de más de 50 MiB omiten deliberadamente la lectura completa de etiquetas. Los contenedores no compatibles pueden reproducirse sin aportar carátula. Si falla la escritura local de la imagen, se conservan las etiquetas de texto: pueden aparecer título y artista junto al icono alternativo. Desinstalar y reinstalar puede borrar la caché local, pero no crear una carátula ausente del original.

La captura del visor web no muestra un procesador de carátulas. Úsala solo para identificar el archivo y la versión actuales antes de volver al reproductor móvil.

## Resultado esperado

Una pista compatible de hasta 50 MiB muestra su carátula integrada JPEG o PNG de hasta 2 MiB después de que la reproducción active un análisis local correcto.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Detalles del archivo](/files/file-details)
