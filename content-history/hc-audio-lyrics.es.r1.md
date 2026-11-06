---
{
  "articleId": "hc-audio-lyrics",
  "locale": "es",
  "revision": 1,
  "title": "Muestra letras sincronizadas o integradas",
  "summary": "Muestra letras integradas en MP3, distingue marcas LRC de líneas sin tiempos y diagnostica la ausencia de la pestaña Letras sin modificar el archivo de audio.",
  "category": "files",
  "articleSlug": "audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx y packages/audio-player/src/tags/id3.ts. No se cambiaron etiquetas de audio ni se realizó ninguna acción en producción.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "letras de audio",
    "vistas previas de multimedia y documentos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "feee6348c42ad140f27efec00dc51234bcacce4e51269d6235d4a66420826579"
}
---
El reproductor web lee los primeros 262.144 bytes del audio almacenado con una solicitud de intervalo. En MP3 puede extraer una trama ID3 USLT o TXXX etiquetada como letras; dosya no busca un archivo LRC aparte en la carpeta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" alt="Flujo de letras integradas: lectura de etiquetas de 256 KiB, pestaña Letras condicional, resaltado por tiempos y alternativa de texto sin formato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la pestaña Letras solo si aparece para el archivo actual; dosya la oculta si no encuentra una etiqueta de letras compatible. <a class="workflow-map-full" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa un MP3 con letras integradas en los metadatos. El analizador compartido reconoce ID3 al principio del archivo o por la extensión MP3; el análisis de MP4 y M4A devuelve título, artista, álbum, duración y carátula, pero no letras.
- El bloque de letras debe estar en la cabecera de etiquetas del propio archivo. El visor web no carga archivos vecinos como song.lrc.
- Abrir letras no modifica nada. El texto no se sube, edita ni envía a un servicio externo de búsqueda.

## Pasos

1. Abre el MP3 en **Archivos** y espera a que acabe la solicitud de etiquetas. Si falta el título en los metadatos, el reproductor sigue usando el nombre del archivo.
2. Busca **Letras** junto a **A continuación**. Solo aparece si la etiqueta analizada contiene alguna línea de letras no vacía.
3. Elige **Letras** e inicia la reproducción. Los tiempos aceptan marcas iniciales **[mm:ss]**, **[mm:ss.xx]** o **[mm:ss:xxx]**, incluso varias para una misma línea.
4. Confirma que la línea actual se ponga en negrita al llegar a su marca. El panel la centra con suavidad o sin animación si está activado el movimiento reducido.
5. Si el texto no tiene tiempos, comprueba que las líneas no vacías del original aparezcan en orden. Permanecen estáticas porque no tienen marcas de reproducción utilizables.
6. Cambia de pista y comprueba la pestaña. Letras se cierra automáticamente si la pista nueva no contiene letras.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Marco del visor de dosya para verificar el nombre del archivo de audio activo antes de leer sus letras integradas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comprueba que las letras correspondan al nombre del archivo activo: las etiquetas de cada pista se obtienen y analizan por separado. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si no aparecen letras

Si no aparece la pestaña, los primeros 256 KiB no contenían letras compatibles no vacías, falló la solicitud o el analizador del contenedor no expone letras. Se descartan cabeceras como **[ar:...]** y líneas con tiempo vacías; los tiempos tras texto normal se tratan como texto, no como marcas.

El panel tiene el estado **No hay letras en este archivo**, pero el reproductor suele ocultar Letras si el análisis no devuelve líneas. El audio y la cola continúan sin letras. Descarga el original y examina sus etiquetas con un editor específico para confirmar o añadir metadatos; los cambios externos deben subirse como versión nueva para aparecer aquí.

## Resultado esperado

Una etiqueta integrada compatible genera la pestaña Letras para esa pista. Las líneas con tiempos siguen la reproducción, las demás se pueden leer y la falta de metadatos no interrumpe el audio ni cambia el archivo almacenado.

## Guías relacionadas

- [Controles de vista previa multimedia](/files/media-preview-controls)
- [Previsualiza archivos](/files/preview-files)
