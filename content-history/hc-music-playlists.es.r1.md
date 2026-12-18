---
{
  "articleId": "hc-music-playlists",
  "locale": "es",
  "revision": 1,
  "title": "Crea, comparte y ordena listas",
  "summary": "Crea una lista en Música, añade canciones de Archivos, reordénalas o quítalas, compártela con miembros del espacio de trabajo y elimínala sin perder canciones.",
  "category": "files",
  "articleSlug": "music-playlists",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts y apps/api/src/pages/api/upload/[sessionId]/complete.ts. Que una canción restaurada desde Eliminado vuelva a su lista se dedujo de las consultas, no se probó.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-music-player",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "lista de reproducción",
    "crear lista",
    "compartir lista",
    "reordenar lista",
    "eliminar lista",
    "añadir canciones a una lista",
    "lista colaborativa"
  ],
  "sourceRevision": 1,
  "sourceHash": "ce51ff5a5ba80608db2e18a73d348ead50ccdd21b9c7b7d0f42810a3e4088d3d"
}
---
Una lista es tu propia selección de canciones de cualquier parte del espacio de trabajo. Las canciones se quedan donde están en Archivos. La lista solo apunta a ellas, así que mover o renombrar un archivo no la estropea.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-playlists-help-workflow-2026-12-18.webp" alt="Cuatro paneles: crear una lista, añadir canciones desde Archivos, compartirla con un rol y revisar el orden de las canciones." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Una lista solo apunta a las canciones. Los archivos se quedan donde están en Archivos. <a class="workflow-map-full" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En Música, selecciona **Nueva lista** en Escuchar ahora o en la pestaña Listas.
2. Escribe un nombre (hasta 120 caracteres) y, si quieres, una descripción, y selecciona **Crear**. Se abre la lista nueva.
3. Selecciona **Añadir canciones**. Busca en la lista **Audio en Archivos**, marca canciones o usa **Seleccionar todo**, y selecciona el botón de añadir.
4. Arrastra las filas para cambiar el orden, o usa **Mover arriba** y **Mover abajo** en el menú de una fila.
5. Para quitar una canción, abre el menú de su fila y elige **Quitar de la lista**.
6. Selecciona **Reproducir** o **Aleatorio** y comprueba que la primera canción es la que esperabas.

Las canciones que ya están en la lista aparecen marcadas como «En la lista» y no se pueden añadir dos veces. Una lista admite hasta 5000 canciones. Si se llena, verás **La lista está llena**.

## Compartir una lista

Las listas nuevas son privadas. El cuadro de diálogo dice **Solo tú ves esta lista hasta que la compartas.** Los propietarios y administradores del espacio de trabajo tampoco pueden ver tus listas privadas.

1. Abre la lista y selecciona **Compartir**. Solo su propietario puede compartirla.
2. Añade personas por nombre o correo, o activa **Todos en este espacio de trabajo**.
3. Da a cada persona **Puede escuchar**, **Puede añadir canciones** o **Puede editar**.

Una lista se puede compartir con hasta 100 personas. Las listas no tienen enlaces públicos. Quien no puede abrir una canción en Archivos no la ve, y la lista le indica cuántas canciones están ocultas.

Si dos personas cambian la misma lista a la vez, puede aparecer **La lista ha cambiado. La hemos recargado, así que inténtalo de nuevo.** Repite tu cambio sobre la versión actualizada.

## Renombrar o eliminar

Abre **Más acciones** en la lista. **Renombrar** está disponible para el propietario y los editores. **Eliminar lista** es solo para el propietario, y antes pregunta **¿Lo confirmas?**. Eliminar una lista nunca elimina los archivos de las canciones.

## En el móvil y en el escritorio

- **Aplicación del móvil:** reordena con Mover arriba y Mover abajo, y usa **Guardar sin conexión** para tener una lista en el móvil.
- **Aplicación de escritorio:** activa **Mantener en este Mac** en una lista para reproducirla sin conexión. Las canciones guardadas aparecen en **En este Mac**.

## Resultado esperado

La lista muestra las canciones en tu orden, las personas con las que la compartiste ven los controles adecuados y los archivos de las canciones no se tocan.

## Guías relacionadas

- [Escucha tu música en dosya](/files/music-listen)
- [Crea un álbum en Música o usa los álbumes de tus etiquetas](/files/music-albums)
