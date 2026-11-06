---
{
  "articleId": "hc-file-list-grid",
  "locale": "es",
  "revision": 1,
  "title": "Cambia entre cuadrícula y lista",
  "summary": "Cambia Archivos entre cuadrícula y lista, conoce las diferencias de Fotos en directo y columnas y confirma que se conservan la carpeta, los filtros, la selección y los datos.",
  "category": "files",
  "articleSlug": "file-list-grid",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx y apps/web/src/pages/files.test.tsx el 2026-10-14. No se modificó el almacenamiento del navegador de producción.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "lista y cuadrícula de archivos",
    "búsqueda, orden y vistas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "482652cb325758104d7f60fc9d745f5483bbdb3e9c78ccb6d01330398ba050af"
}
---
Cuadrícula y lista cambian la presentación del resultado actual de Archivos. La preferencia se guarda en este navegador con `dosya_files_view`; no cambia el espacio de trabajo ni la preferencia de otro dispositivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos en modo claro y oscuro: abrir Archivos, cambiar de vista, comparar nombres y acciones y confirmar que solo cambia la presentación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa adaptado al tema muestra el cambio visual y la comprobación de que se conserva el conjunto de archivos. <a class="workflow-map-full" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Diferencias de vista.** La cuadrícula separa **Carpetas** y **Archivos** en tarjetas y reúne la foto fija y el vídeo de una Foto en directo. La lista usa una tabla y puede mostrar el vídeo asociado aparte. Por defecto tiene **Nombre**, **Tamaño**, **Creado** y **Origen**; puedes añadir metadatos con el selector, pero **Nombre** es obligatorio.

## Pasos

1. Abre **Archivos** en el espacio de trabajo, carpeta y filtros previstos. Anota algunos nombres y el recuento.
2. Usa los dos iconos de la barra para elegir cuadrícula o lista. En carpetas normales no tienen texto ni descripción emergente: identifícalos por los símbolos de tarjetas y filas.
3. En la lista, abre el selector de columnas si necesitas más metadatos. El orden y la paginación siguen aplicándose a la misma consulta.
4. Vuelve a cambiar y confirma que la carpeta, los filtros, la selección, el orden y el resultado de la API no cambian. Una Foto en directo puede parecer un elemento en cuadrícula y varias filas en lista por su asociación.
5. Recarga. El último modo elegido debe restaurarse en el mismo perfil de navegador.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Resultados de Archivos en tabla: casilla, nombre, tamaño, fecha de creación, origen, botones de vista y Columnas." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La captura muestra la lista más densa y los controles de barra para comparar metadatos de archivos. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué puede reiniciar la preferencia.** Borrar datos del sitio, usar una ventana privada o cambiar de navegador o perfil elimina o aísla el ajuste local. El espacio de trabajo no sincroniza esta preferencia entre personas.

**Si parecen conjuntos distintos.** Vacía la búsqueda y los filtros, compara la URL de carpeta y ten en cuenta las Fotos en directo antes de comunicar datos ausentes. Cambiar de vista no sube, copia, mueve, renombra ni elimina nada. Un elemento realmente ausente tampoco aparecerá tras actualizar la misma carpeta en ambos modos.

## Resultado esperado

El diseño elegido se conserva localmente; la consulta de carpeta y los archivos guardados no cambian. La cuadrícula destaca tarjetas visuales; la lista muestra filas más densas y metadatos configurables.

## Guías relacionadas

- [Busca en la vista activa de Archivos](/files/search-files)
- [Organiza elementos tras elegir un diseño](/files/organize-files)
