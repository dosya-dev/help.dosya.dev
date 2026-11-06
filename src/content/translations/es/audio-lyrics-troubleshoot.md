---
{
  "articleId": "hc-audio-lyrics-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona la falta de letras de audio",
  "summary": "Recupera Letras: comprueba tramas ID3 de MP3, posición en los primeros 256 KiB, codificación y falta de letras en MP4/M4A, sin editar archivos en dosya.",
  "category": "files",
  "articleSlug": "audio-lyrics-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts y packages/audio-player/src/lyrics/lrc.ts. No se probaron etiquetas en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "solucionar letras de audio ausentes",
    "Reproducción avanzada de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c63137cff10462c3e91772a5af787c35047f4ac6d5f4df72db35ac992241ff67"
}
---
El reproductor web solo muestra **Letras** si el analizador encuentra texto de letras no vacío. No puedes abrir Letras manualmente si no se ha leído una trama compatible.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" alt="Diagnóstico de letras ausentes: examina una trama compatible de letras MP3, mantenla en los primeros 256 KiB, sube una copia de prueba aparte y vuelve a abrir Letras." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagnóstico de letras ausentes: examina una trama compatible de letras MP3, mantenla en los primeros 256 KiB, sube una copia de prueba aparte y vuelve a abrir Letras. <a class="workflow-map-full" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Usa el reproductor del navegador para esta prueba. Las funciones pueden variar según el cliente.
- dosya solo lee los primeros 256 KiB del archivo de audio para obtener etiquetas.
- Las letras se extraen de tramas ID3 de MP3. El analizador actual de MP4/M4A no devuelve letras y el reproductor no busca archivos `.lrc` vecinos.

## Pasos

1. Abre el MP3 afectado en dosya y comprueba si aparece **Letras** junto a **A continuación** y otras secciones.
2. Examina una copia local con un editor de etiquetas de confianza. Busca ID3 `USLT`/`ULT`, o un campo `TXXX`/`TXX` descrito como `USLT`, `LYRICS` o `UNSYNCEDLYRICS`.
3. Confirma que la trama y su texto quepan en las etiquetas accesibles en los primeros 262.144 bytes. Una carátula grande al principio puede desplazar las tramas posteriores fuera del intervalo de dosya.
4. Guarda una copia pequeña de prueba con texto UTF y una trama de letras compatible. Súbela con un nombre claramente distinto antes de sustituir una versión existente.
5. Vuelve a abrir el archivo de prueba. Si aparece **Letras**, reetiqueta el original localmente y sube los bytes corregidos solo después de conservar el original que necesites.


### Cómo se interpreta el texto con tiempos

Las líneas que empiezan por `[mm:ss]`, `[mm:ss.xx]` o `[mm:ss:xx]` pueden generar marcas de tiempo; se aceptan de uno a tres dígitos para minutos y exactamente dos para segundos. Si se interpreta alguna marca, dosya devuelve solo las marcas válidas: omite texto sin tiempos, tiempos mal formados y cabeceras de metadatos. Si no se interpreta ninguna, cada línea original no vacía se muestra como texto sin tiempos, incluidas las que parecen cabeceras.

dosya no tiene un editor de etiquetas de audio integrado. Volver a subir un archivo o una versión corregidos cambia el contenido en la nube y puede afectar a destinatarios de enlaces; eliminar después el original es otra acción.

## Resultado esperado

Una trama ID3 de letras compatible y accesible habilita **Letras** en el navegador. El texto ausente o no compatible mantiene oculta la sección, aunque el audio y el título alternativo basado en el nombre pueden funcionar.

## Guías relacionadas

- [Muestra letras sincronizadas](/files/audio-lyrics)
- [Revisa la carátula y los metadatos de audio](/files/audio-artwork-metadata)
