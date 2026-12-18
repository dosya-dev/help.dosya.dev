---
{
  "articleId": "hc-album-create",
  "locale": "es",
  "revision": 1,
  "title": "Crea y gestiona álbumes",
  "summary": "Crea un álbum de tipo galería, viaje, historia o tablero, añade o sube fotos, quita fotos sin riesgo y elimina un álbum sin perder archivos.",
  "category": "files",
  "articleSlug": "album-create",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* y apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. Lo que ven otros miembros en Archivos de la carpeta de un álbum privado se confirmó solo en el código, no en un espacio de trabajo real.",
  "related": [
    "hc-album-get-started",
    "hc-album-share",
    "hc-album-places",
    "hc-restore-deleted"
  ],
  "keywords": [
    "crear álbum",
    "álbum nuevo",
    "álbum de fotos",
    "eliminar álbum",
    "quitar foto del álbum",
    "tipo de álbum",
    "álbum de viaje",
    "álbum de historia",
    "álbum de tablero"
  ],
  "sourceRevision": 1,
  "sourceHash": "fffb39a32e12dd3db7d46fb52afb69abb8f76dedbfb4314e125e0e23be200497"
}
---
Un álbum reúne fotos y vídeos de cualquier parte del espacio de trabajo sin moverlos. Puedes crear uno para un viaje, un evento o un proyecto, cambiar su aspecto más adelante y compartirlo cuando quieras.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-create-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-create-help-workflow-2026-12-18.webp" alt="Cuatro paneles: elegir el tipo de álbum, ponerle nombre, añadir fotos de la biblioteca y revisar el álbum terminado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Añadir fotos solo las enlaza. Subir fotos a un álbum guarda el archivo en la carpeta del álbum. <a class="workflow-map-full" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Elegir un tipo

Cuando seleccionas **Álbum nuevo**, el cuadro de diálogo te pregunta qué aspecto debe tener el álbum. Puedes cambiarlo cuando quieras con **Cambiar tipo**, y tus fotos no cambian.

- **Galería:** todas las fotos en una cuadrícula por fecha.
- **Viaje:** un mapa de la ruta con las fotos por lugar. Las fotos sin ubicación quedan al final, en «Sin ubicación».
- **Historia:** fotos grandes con pies de foto, día a día. Los propietarios y editores pueden añadir a cada foto un pie de hasta 280 caracteres.
- **Tablero:** un mosaico de ideas sin fechas, con lo último que se ha subido primero.

Para crear un álbum necesitas el permiso para crear carpetas, porque cada álbum tiene su propia carpeta (lo verás más abajo).

## Pasos

1. En Álbum, abre la pestaña **Álbumes** y selecciona **Álbum nuevo**.
2. Elige Galería, Viaje, Historia o Tablero.
3. Escribe un **Nombre** (hasta 120 caracteres) y, si quieres, una descripción.
4. Selecciona el botón de crear, por ejemplo **Crear galería**, y el álbum se abre.
5. Selecciona **Añadir fotos** para elegirlas de tu biblioteca, o **Subir** para enviar fotos nuevas desde este ordenador.
6. Comprueba el número de fotos en la cabecera y abre una foto para confirmar que es la que querías.

Los álbumes nuevos son privados. El cuadro de diálogo dice **Solo tú ves este álbum hasta que lo compartas**. Para compartirlo, consulta [Comparte un álbum con tu equipo o mediante un enlace](/files/album-share).

## La carpeta del álbum

Cada álbum tiene una carpeta en Archivos, dentro de **Álbumes**. Mientras el álbum es privado, la carpeta se llama simplemente «Album», para que su título no se vea. La primera vez que compartes el álbum, la carpeta toma el nombre del álbum.

- **Añadir fotos** nunca mueve ni copia un archivo. El álbum apunta a la foto donde ya está.
- **Subir** guarda las fotos nuevas en la carpeta del álbum.
- La carpeta es una carpeta normal. Los miembros que pueden abrir la carpeta de álbumes en Archivos ven las fotos que subes a ella, aunque el álbum en sí sea privado. Guarda las fotos privadas en una carpeta restringida y añádelas al álbum desde ahí.

## Quitar fotos

Selecciona fotos en el álbum y elige **Quitar del álbum**. Los archivos se quedan en Archivos. Las fotos que están en la propia carpeta del álbum no se pueden quitar sin más. Un cuadro de diálogo titulado **Guardadas en la carpeta de este álbum** ofrece **Sacar de este álbum**, que las mueve a la carpeta que elijas, o **Eliminar**, que las mueve a Eliminado.

## Eliminar un álbum

Solo el propietario del álbum puede eliminarlo. Selecciona el icono de la papelera y después **Eliminar álbum**. La opción **Conservar la carpeta del álbum y sus archivos** viene marcada de forma predeterminada, así que no se elimina ninguna foto. Desmárcala para mover también la carpeta a Eliminado. Los enlaces para compartir del álbum dejan de funcionar.

## Cuando un miembro se va

Un propietario o administrador ve **Álbumes de personas que se fueron** en la pestaña Álbumes. Selecciona **Hacerme cargo** para convertirte en el propietario del álbum y que alguien pueda volver a cambiarle el nombre, compartirlo o eliminarlo.

## Resultado esperado

El álbum muestra las fotos que elegiste, cada foto sigue abriéndose desde su carpeta original y la tarjeta en la pestaña Álbumes indica **Solo tú ves este álbum** hasta que lo compartas.

## Guías relacionadas

- [Explora tus fotos y vídeos en Álbum](/files/album-photos)
- [Ve tus fotos por lugar y viaje](/files/album-places)
- [Restaura archivos y carpetas eliminados](/files/restore-deleted)
