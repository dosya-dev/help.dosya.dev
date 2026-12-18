---
{
  "articleId": "hc-album-get-started",
  "locale": "es",
  "revision": 1,
  "title": "Explora tus fotos y vídeos en Álbum",
  "summary": "Abre Álbum, ve todas las fotos y vídeos del espacio de trabajo por mes y día, filtra la cronología y añade las fotos seleccionadas a un álbum.",
  "category": "files",
  "articleSlug": "album-photos",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* y apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. No se probaron la velocidad de carga de la cronología en espacios de trabajo muy grandes ni el diseño web en pantallas de móvil.",
  "related": [
    "hc-album-create",
    "hc-album-search",
    "hc-album-archive",
    "hc-live-photos",
    "hc-google-takeout-import"
  ],
  "keywords": [
    "Álbum de dosya",
    "cronología de fotos",
    "ver todas mis fotos",
    "fotos por fecha",
    "pestaña Fotos",
    "filtrar capturas de pantalla",
    "filtrar vídeos",
    "galería de fotos"
  ],
  "sourceRevision": 1,
  "sourceHash": "788b56b1aed2e86c3cd04a55110ac2762c89a158f954dd9a0e073609a8453c0f"
}
---
Álbum muestra todas las fotos y vídeos de un espacio de trabajo en un solo sitio, por fecha, persona y lugar. Lee los archivos que ya guardas en Archivos. Tus carpetas se quedan tal como están y no se copia nada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-photos-help-workflow-2026-12-18.webp" alt="Cuatro paneles: abrir Álbum desde la barra lateral de Archivos, pasar a Fotos, filtrar la cronología y añadir una selección a un álbum." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Álbum lee las fotos que ya están en tus carpetas. No se mueve ni se copia nada. <a class="workflow-map-full" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Álbum forma parte de todos los espacios de trabajo que no tienen cifrado de extremo a extremo. Si ves **Álbum no está disponible en este espacio de trabajo.**, el espacio de trabajo lo tiene desactivado. Escribe a soporte y lo revisamos.
- Tu rol en el espacio de trabajo necesita el permiso **Acceder a Álbum**. Propietario, Administrador, Miembro y Lector lo tienen de forma predeterminada. Consulta [Elige roles integrados y personalizados del espacio de trabajo](/workspaces/roles).
- Ves las fotos que puedes abrir en Archivos. Las restricciones de carpeta, las carpetas bloqueadas y los elementos ocultos siguen aplicándose, así que dos miembros pueden ver cronologías distintas.

## Dónde encontrar Álbum

- **Web y aplicación de escritorio:** en la barra lateral de Archivos, selecciona **Álbum**. Está debajo de Imágenes y Personas. Las pestañas son Álbumes, Fotos, Personas, Lugares y Archivo.
- **Aplicación del móvil:** abre el menú de Archivos y toca **Álbum**. En el móvil, Fotos es la primera pestaña.

La primera vez que abres Álbum en un navegador, una pantalla de bienvenida dice **Tus fotos tienen un hogar** y cuenta las fotos que hemos encontrado. Selecciona **Ver mis fotos** para ir a la cronología. Desde esa misma pantalla puedes subir fotos, conseguir la aplicación del móvil para la copia de seguridad de fotos o empezar a traerte las fotos de Google Fotos.

## Qué aparece en Fotos

Fotos muestra fotos y vídeos del más reciente al más antiguo, agrupados por mes y después por día. En una pantalla ancha, un selector de año y mes a la derecha te lleva de una fecha a otra.

- **Fotos:** JPG, PNG, HEIC, HEIF, WebP, AVIF, GIF, SVG, BMP y TIFF.
- **Vídeos:** MP4, MOV, M4V, WebM, MKV, AVI, 3GP, MPG y WMV.
- Los archivos RAW de cámara, como DNG o CR2, no aparecen en la cronología. Se quedan en Archivos.
- Una Foto en directo aparece como un solo elemento cuando la imagen fija y su vídeo corto comparten nombre y carpeta. Consulta [Gestiona Fotos en directo y archivos emparejados](/files/live-photos).

Usa los filtros que hay encima de la cronología para acotarla: **Todos**, **Favoritos**, **Vídeos**, **Live** y **Capturas**. Las capturas son archivos PNG cuyo nombre empieza por «screenshot» o «screen shot».

## Pasos

1. Selecciona **Álbum** en la barra lateral de Archivos y abre la pestaña **Fotos**.
2. Desplázate por la cronología o usa el selector de año y mes para llegar al día que buscas.
3. Elige un filtro como **Vídeos** o **Favoritos** si solo quieres ver algunos elementos.
4. Selecciona una o varias fotos. Una barra en la parte inferior indica cuántas hay seleccionadas.
5. Elige **Añadir al álbum** y después elige un álbum, o escribe un nombre en **Álbum nuevo** y selecciona **Crear**.
6. Comprueba el aviso con el nombre del álbum y abre ese álbum para confirmar que las fotos están ahí.

La misma barra también ofrece **Archivar**, **Añadir a favoritos** y **Borrar**. Haz clic derecho en una foto para ver el menú habitual de Archivos, con **Añadir al álbum** y **Archivar**.

## Resultado esperado

La cronología coincide con lo que puedes abrir en Archivos, salvo lo que hayas archivado. Las fotos que añades a un álbum se quedan en sus carpetas originales. El álbum solo apunta a ellas.

## Guías relacionadas

- [Crea y gestiona álbumes](/files/album-create)
- [Busca tus fotos por persona, lugar o fecha](/files/album-search)
- [Archiva fotos para ordenar tu cronología](/files/album-archive)
- [Importar archivos de Google Takeout](/integrations/google-takeout-import)
