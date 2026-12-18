---
{
  "articleId": "hc-music-get-started",
  "locale": "es",
  "revision": 1,
  "title": "Escucha tu música en dosya",
  "summary": "Abre Música para reproducir las canciones que guardas en Archivos, con álbumes y artistas creados a partir de sus etiquetas, y descubre qué formatos y carpetas cuentan.",
  "category": "files",
  "articleSlug": "music-listen",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts y apps/api/src/pages/api/upload/[sessionId]/complete.ts. No se midió en producción cuánto tarda en aparecer una biblioteca grande ya existente la primera vez que se abre Música.",
  "related": [
    "hc-music-playlists",
    "hc-music-albums",
    "hc-music-player",
    "hc-music-missing-songs",
    "hc-carplay-browse-library"
  ],
  "keywords": [
    "Música de dosya",
    "biblioteca de música",
    "reproducir mi música",
    "escuchar música en dosya",
    "reproductor de música",
    "Escuchar ahora",
    "formatos de audio compatibles"
  ],
  "sourceRevision": 1,
  "sourceHash": "ae090654d5ebcf165d87b3b1ee2c9f5ba3886860c8de5d1f837b6dba7e044b1a"
}
---
Música es un reproductor creado a partir de tus archivos. Encontramos las canciones que guardas en dosya y formamos álbumes y artistas con sus etiquetas, así que no hay nada que ordenar a mano. Las canciones se quedan donde están en Archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-listen-help-workflow-2026-12-18.webp" alt="Cuatro paneles: abrir Música desde la barra lateral de Archivos, leer la introducción, recorrer Escuchar ahora y reproducir una canción." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Música encuentra las canciones que ya guardas en Archivos y las agrupa por sus etiquetas. <a class="workflow-map-full" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Música forma parte de todos los espacios de trabajo que no tienen cifrado de extremo a extremo. Si ves **La música no está disponible en este espacio de trabajo.**, está desactivada ahí. Escribe a soporte y lo revisamos.
- Tu rol necesita **Acceso a Música**. Los roles integrados Propietario, Administrador, Miembro y Lector lo tienen.
- Música funciona en la aplicación web, en la aplicación de escritorio y en la aplicación del móvil. Tus listas te siguen entre ellas, y también al coche con CarPlay.

## Qué canciones aparecen

- **Formatos:** MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA y MKA.
- **Carpetas:** todos los archivos de audio del espacio de trabajo que no están en Eliminado, en cualquier carpeta. Solo ves las canciones que puedes abrir en Archivos.
- **Etiquetas:** leemos el título, el artista, el álbum, el artista del álbum, el número de pista y de disco, el año, el género y la portada incrustada. Una canción sin etiqueta de título muestra su nombre de archivo.
- **Tamaño de la biblioteca:** hasta 10.000 canciones por espacio de trabajo. Por encima de esa cifra, se usan las subidas más recientes.

## Pasos

1. En la barra lateral de Archivos, selecciona **Música**. Está justo debajo de Álbum.
2. En la introducción, **Toda tu música en un solo lugar**, selecciona **Escuchar ahora**. Si aún no tienes música, selecciona antes **Añadir canciones**.
3. Usa las pestañas: **Escuchar ahora**, **Listas**, **Álbumes**, **Artistas** y **Canciones**.
4. Selecciona una canción, un álbum o una lista para empezar a reproducir.
5. Mira la barra del reproductor en la parte inferior. La fila de Música de la barra lateral muestra un pequeño ecualizador mientras suena algo.
6. Revisa **Volver a escuchar** en Escuchar ahora. La canción que has reproducido debería aparecer la primera.

**Añadir canciones** solo sube archivos de audio y los guarda en una carpeta **Music** de nivel superior si tienes permiso para crear carpetas. Los demás archivos se omiten con el aviso **Dejamos fuera los archivos que no son canciones.** Las subidas nuevas se leen en segundos. Las canciones que llegan de otra forma, por ejemplo por sincronización o SFTP, aparecen en unos minutos.

## Escuchar ahora

- **Volver a escuchar:** las últimas seis cosas que has reproducido.
- **Hecho para ti:** **Favoritos**, **Añadidas hace poco** (últimos 30 días), **Más escuchadas** (tus últimos 30 días) y **Faltan etiquetas**.
- **Listas**, **Tus álbumes** y **De las etiquetas de tus canciones**, cada una con **Ver todo**.

Una reproducción cuenta después de 30 segundos de escucha, o al final de una canción más corta.

## Resultado esperado

Tus canciones aparecen en **Canciones**, agrupadas en álbumes y artistas según sus etiquetas, y se reproducen desde cualquier página de Música.

## Guías relacionadas

- [Crea, comparte y ordena listas](/files/music-playlists)
- [Usa el reproductor de Música y la pantalla En reproducción](/files/music-player)
- [Soluciona canciones que faltan o están mal agrupadas en Música](/files/music-missing-songs)
- [Explora tu biblioteca de audio de dosya en el coche](/files/carplay-browse-library)
