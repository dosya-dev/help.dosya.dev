---
{
  "articleId": "hc-album-places",
  "locale": "es",
  "revision": 1,
  "title": "Ve tus fotos por lugar y viaje",
  "summary": "Usa la pestaña Lugares para ver las fotos con ubicación agrupadas en viajes, abre un viaje en su mapa de ruta y entiende por qué falta una foto.",
  "category": "files",
  "articleSlug": "album-places",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* y apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. La agrupación en viajes se contrastó con el código de agrupación, no con una biblioteca de fotos real y grande.",
  "related": [
    "hc-album-get-started",
    "hc-album-search",
    "hc-map-missing-photo",
    "hc-album-create"
  ],
  "keywords": [
    "Lugares de Álbum",
    "viajes con fotos",
    "fotos en un mapa",
    "fotos con GPS",
    "álbum de viaje",
    "fotos por ubicación",
    "foto sin ubicación"
  ],
  "sourceRevision": 1,
  "sourceHash": "942386f5fdbc7d3910c2707ad79a276c28824c514da3f6a9388135d6ab787024"
}
---
Lugares agrupa tus fotos y vídeos en viajes según la ubicación que tu cámara o tu móvil guardó en cada archivo. La tarjeta de un viaje muestra algunas portadas, un pequeño mapa de la ruta, las fechas y el número de elementos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-places-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-places-help-workflow-2026-12-18.webp" alt="Cuatro paneles: abrir Lugares, elegir la tarjeta de un viaje, seguir el mapa de la ruta y revisar una foto sin lugar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Solo aparecen en Lugares las fotos y vídeos que llevan una ubicación real. <a class="workflow-map-full" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo se forman los viajes

- Solo cuentan los elementos con datos GPS reales en sus datos EXIF. Las fotos sin ubicación nunca aparecen aquí.
- Los elementos forman parte del mismo viaje mientras no haya más de dos días entre uno y otro, y un viaje dura como mucho alrededor de un mes.
- Cada viaje lleva el nombre de las localidades más cercanas, por ejemplo «Kaş · Kalkan +2».
- Las fotos archivadas quedan fuera. Consulta [Archiva fotos para ordenar tu cronología](/files/album-archive).
- Si más de 20.000 de tus elementos tienen lugar, solo se agrupan los 20.000 más recientes, y la página lo indica.

## Pasos

1. En Álbum, abre la pestaña **Lugares**.
2. Recorre las tarjetas de los viajes. El encabezado indica cuántos viajes hemos encontrado.
3. Selecciona un viaje para abrir su mapa de ruta, con una sección numerada por cada lugar.
4. Abre una foto, o haz clic derecho en ella para **Añadir al álbum** o **Archivar**.
5. Para conservar un viaje, selecciona sus fotos en la cronología y añádelas a un álbum de tipo **Viaje**, que muestra el mismo tipo de mapa de ruta.
6. Busca la foto que esperabas. Si falta, abre sus detalles en Archivos y comprueba si tiene ubicación.

## Cuando una foto no está en Lugares

- **El archivo no tiene ubicación.** Muchas aplicaciones eliminan la ubicación al compartir o exportar una foto. Sube el original.
- **Está archivada.** Desarchívala desde la pestaña **Archivo**.
- **No puedes abrirla.** Lugares sigue las mismas reglas de acceso que Archivos.

Si un viaje que abres dice **Este viaje ya no está aquí.**, sus fotos se han movido, archivado o eliminado desde que se creó la lista. Vuelve a **Lugares** para ver los viajes actuales.

## Resultado esperado

Cada foto con ubicación que puedes abrir pertenece a un viaje, y los viajes aparecen del más reciente al más antiguo.

## Guías relacionadas

- [Busca tus fotos por persona, lugar o fecha](/files/album-search)
- [Crea y gestiona álbumes](/files/album-create)
