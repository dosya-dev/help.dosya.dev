---
{
  "articleId": "hc-music-albums",
  "locale": "es",
  "revision": 1,
  "title": "Crea un álbum en Música o usa los álbumes de tus etiquetas",
  "summary": "Entiende los dos tipos de álbumes de Música, crea tu propio álbum con portada y detalles, y ten claro que editarlo nunca cambia tus archivos de canciones.",
  "category": "files",
  "articleSlug": "music-albums",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts y apps/api/src/pages/api/upload/[sessionId]/complete.ts. Las opciones para eliminar un álbum se leyeron en el código de escritorio y del móvil. No se abrieron los cuadros de diálogo de escritorio ni del móvil.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-music-missing-songs",
    "hc-audio-metadata"
  ],
  "keywords": [
    "álbum de música",
    "álbum según las etiquetas",
    "crear un álbum",
    "editar álbum",
    "portada del álbum",
    "EP",
    "sencillo",
    "Tus álbumes"
  ],
  "sourceRevision": 1,
  "sourceHash": "3348e9251e55f7e6996cdbc8ff037a600f075390de121dafdb5ff659d7ff0d44"
}
---
La pestaña **Álbumes** de Música tiene dos secciones. Se parecen, pero funcionan de forma distinta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-albums-help-workflow-2026-12-18.webp" alt="Cuatro paneles: la pestaña Álbumes, crear un álbum, añadir canciones y revisar los detalles del álbum." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Los álbumes de tus etiquetas se crean solos. Tus álbumes son los que creas y editas tú. <a class="workflow-map-full" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

- **De las etiquetas de tus canciones** se crean automáticamente a partir de las etiquetas de álbum y de artista del álbum de tus archivos. No puedes editarlos, compartirlos ni reordenarlos. Para cambiar uno, cambia las etiquetas en los propios archivos.
- **Tus álbumes** son álbumes que tú o alguien de tu equipo habéis creado con **Nuevo álbum**. Tú eliges la portada, los detalles, las canciones y quién puede verlo.

## Cómo se agrupan los álbumes de etiquetas

Las canciones forman un mismo álbum cuando comparten nombre de álbum y artista del álbum, o artista si no hay artista del álbum. No se tienen en cuenta las mayúsculas ni los espacios de más. Las pistas aparecen por orden de disco y de pista. Las canciones sin etiqueta de álbum no están en ningún álbum de etiquetas, pero siguen apareciendo en **Canciones**. Consulta [Soluciona canciones que faltan o están mal agrupadas en Música](/files/music-missing-songs).

## Pasos

1. En Música, abre **Escuchar ahora** o **Álbumes** y selecciona **Nuevo álbum**. Si está atenuado, tu rol no puede crear álbumes porque no puede crear carpetas.
2. Añade una portada, un título y un artista.
3. Elige un tipo: Álbum, EP, Sencillo, En directo, Mixtape o Recopilatorio, y añade si quieres una fecha de lanzamiento, un género y una descripción.
4. Añade canciones y elige quién puede verlo: solo tú, las personas que elijas o todo el espacio de trabajo.
5. Guarda y abre el álbum desde **Tus álbumes**.
6. Revisa el orden de las pistas y selecciona **Reproducir** para comprobar la primera canción.

## Qué cambia al editar

**Editar álbum** solo cambia el álbum en dosya. Las etiquetas de tus archivos de canciones no cambian, así que las canciones siguen agrupándose también en su álbum de etiquetas original. Cambiar el nombre de un álbum también cambia el nombre de su carpeta.

Cada álbum que creas tiene su propia carpeta en Archivos, dentro de **Music**, con el nombre del álbum.

## Eliminar un álbum

- **Aplicación web:** al eliminar un álbum se conservan su carpeta y las canciones que contiene.
- **Aplicaciones de escritorio y del móvil:** eliges **Eliminar álbum y conservar carpeta** o **Eliminar álbum y su carpeta**. La segunda opción mueve la carpeta y sus canciones a Eliminado, desde donde puedes restaurarlas.

## Resultado esperado

Tu álbum aparece en **Tus álbumes** con tu portada y tu orden, y los álbumes de etiquetas siguen coincidiendo con las etiquetas de los archivos.

## Guías relacionadas

- [Escucha tu música en dosya](/files/music-listen)
- [Crea, comparte y ordena listas](/files/music-playlists)
- [Consulta el título y el artista en los metadatos de audio](/files/audio-metadata)
