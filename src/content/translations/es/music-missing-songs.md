---
{
  "articleId": "hc-music-missing-songs",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona canciones que faltan o están mal agrupadas en Música",
  "summary": "Descubre por qué una canción no está en Música, aparece como Artista desconocido o acaba en el álbum equivocado, y arréglalo con la lista Faltan etiquetas y las etiquetas del archivo.",
  "category": "files",
  "articleSlug": "music-missing-songs",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts y apps/api/src/pages/api/upload/[sessionId]/complete.ts. No se confirmó si una versión sustituida de una canción vuelve a leerse para obtener las etiquetas.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-audio-troubleshoot-missing-metadata",
    "hc-restore-deleted"
  ],
  "keywords": [
    "canción que no aparece en Música",
    "Artista desconocido",
    "Álbum desconocido",
    "faltan etiquetas",
    "álbum equivocado",
    "la música no aparece",
    "no salen las canciones"
  ],
  "sourceRevision": 1,
  "sourceHash": "1ddb7a7eea39e3cd85eb6e7e4e8fc28de0dffe653f6942cca5749b1166c95ea0"
}
---
Música crea su biblioteca a partir de los archivos de Archivos y de las etiquetas que llevan dentro. Cuando falta una canción o está en el sitio equivocado, la causa casi siempre es una de las comprobaciones de abajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" alt="Cuatro paneles: comprobar el formato del archivo, abrir Faltan etiquetas, corregir las etiquetas y volver a subir, y buscar en Canciones." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mayoría de canciones que faltan o álbumes divididos vienen de las etiquetas de los archivos. <a class="workflow-map-full" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Una canción no aparece en Música

- **El formato no es compatible.** Música reproduce MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA y MKA. Los demás archivos de audio se quedan en Archivos.
- **Está en Eliminado.** Restáurala y vuelve, también a las listas. Consulta [Restaura archivos y carpetas eliminados](/files/restore-deleted).
- **No puedes abrirla.** Música respeta tu acceso en Archivos. Una carpeta restringida, una carpeta bloqueada o un archivo oculto dejan una canción fuera de tu biblioteca.
- **Acaba de llegar.** Las subidas desde dosya aparecen en segundos. Los archivos añadidos por sincronización, SFTP, WebDAV, S3 o una importación se detectan en unos minutos.
- **La biblioteca es muy grande.** Cada espacio de trabajo usa hasta 10.000 canciones, las más recientes primero.

## Pasos

1. Abre la canción en Archivos y comprueba su extensión con la lista de arriba.
2. En Música, abre **Canciones** y escribe parte de su título o de su nombre de archivo en **Buscar en tus canciones**.
3. Selecciona el filtro **Faltan etiquetas** para ver las canciones cuyas etiquetas no hemos encontrado o no hemos podido leer.
4. Corrige las etiquetas con un editor de etiquetas en tu ordenador, por ejemplo el de tu aplicación de música.
5. Vuelve a subir el archivo corregido para que Música lea las etiquetas nuevas.
6. Vuelve a buscar en **Canciones** y confirma que el título, el artista y el álbum son correctos.

Música nunca cambia las etiquetas de tus archivos, y **Editar álbum** tampoco.

## Artista desconocido o Álbum desconocido

Una canción sin etiqueta de artista aparece en **Canciones**, pero no en **Artistas**. Las tarjetas y páginas que necesitan un nombre muestran **Artista desconocido** o **Álbum desconocido**. Añade la etiqueta que falta al archivo para solucionarlo.

## Un álbum dividido en varios

Las canciones forman un mismo álbum solo cuando coinciden el nombre del álbum y el artista del álbum. Un artista invitado en una pista, o un nombre de álbum ligeramente distinto, crea un segundo álbum. Pon a todas las pistas la misma etiqueta de **artista del álbum**, por ejemplo el grupo principal, y el mismo nombre de álbum. Las mayúsculas y los espacios de más no importan.

## Sin portada o sin letra

Las portadas y las letras vienen de dentro del archivo. Incrusta la carátula o la letra con tu editor de etiquetas y vuelve a subir el archivo. Consulta [Soluciona la falta de metadatos de audio](/files/audio-troubleshoot-missing-metadata).

## Resultado esperado

La canción aparece en **Canciones**, está en el álbum y el artista correctos y ya no aparece en **Faltan etiquetas**.

## Guías relacionadas

- [Escucha tu música en dosya](/files/music-listen)
- [Crea un álbum en Música o usa los álbumes de tus etiquetas](/files/music-albums)
