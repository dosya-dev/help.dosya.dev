---
{
  "articleId": "hc-clear-file-filters",
  "locale": "es",
  "revision": 1,
  "title": "Quita los filtros que ocultan archivos",
  "summary": "Borra búsquedas, filtros laterales, vistas de grupo y filtros de fecha o carpeta del mapa para volver a ver la lista de archivos prevista en la web.",
  "category": "files",
  "articleSlug": "clear-file-filters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en código local: apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts, apps/web/src/components/files-sidebar.tsx y apps/web/src/components/map-filter-panel.tsx el 2026-10-14; no se modificaron filtros en producción.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "borrar filtros de archivo",
    "búsqueda, orden y vistas",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "8912fc2e24b1db55120b350e26b5a151cd11ff3e2b291a666a4c738a07d598d7"
}
---
Archivos en la web separa la búsqueda, la carpeta, el filtro lateral y el grupo. No hay un botón para borrarlo todo: quita lo que esté ocultando el elemento y conserva el ámbito que aún necesites.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" alt="Recuperar archivos filtrados: borrar la búsqueda, elegir Todos, navegar por carpetas, reiniciar la paginación y usar Borrar del Mapa por separado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quita cada restricción por separado y compara la carpeta actual y la URL antes de dar un archivo por perdido. <a class="workflow-map-full" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Revisa primero la ruta de navegación. Si estás en otra carpeta, pulsa la carpeta necesaria o **Carpeta raíz**. La navegación conserva la búsqueda y el filtro de tipo: sigue comprobando.
2. Vacía **Buscar archivos…**. Tras 300 milisegundos, la página aplica la consulta vacía y vuelve a la página 1.
3. En la barra lateral, elige **Todos** para salir de **Documentos**, **Vídeos**, **Imágenes**, **Compartido**, **Eliminado** o **Oculto** y cerrar el grupo activo. **Todos** conserva la carpeta y la búsqueda. Entrar o salir de **Eliminado** vuelve a la raíz de esa vista: los ID de carpetas eliminadas tienen otro significado.
4. Comprueba que la URL no tenga valores q, filter o group no deseados. La carpeta se indica aparte: consérvala o quítala según el ámbito previsto.
5. No cambies el diseño, el tamaño de las tarjetas, las columnas ni el orden salvo que quieras otra presentación: son preferencias de vista, no filtros.
6. Si el elemento estaba en **Mapa**, pulsa su botón **Borrar**. En el mapa, **Borrar** quita la carpeta seleccionada, **Desde** y **Fin**, pero conserva **Mostrar ubicaciones aproximadas**.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Resultados de búsqueda de Archivos: campo de búsqueda, lista actual y controles para quitar restricciones." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Borra la búsqueda por nombre en estos resultados y usa **All** y la ruta de navegación si aún queda un filtro lateral o de carpeta. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Archivos vuelve a la carpeta elegida sin búsqueda, grupo ni filtro lateral activos. Cambiar de consulta, filtro o carpeta reinicia la paginación en la primera página. Borrar controles es una operación de solo lectura: no restaura archivos eliminados, desbloquea archivos protegidos ni revela elementos fuera de la rama asignada al miembro.

## Solución de problemas

- **Siguen faltando archivos tras elegir Todos.** Vacía **Buscar archivos…**, revisa la ruta y comprueba si el elemento está eliminado, oculto o con bloqueo completo.
- **Siguen apareciendo carpetas durante una búsqueda.** Es normal: la consulta por nombre filtra los archivos directos; las carpetas se cargan aparte.
- **Aparece Ningún archivo coincide con tu búsqueda.** Borra o cambia la consulta. Si falló la carga, pulsa **Reintentar** bajo **No se pudo cargar esta carpeta**.
- **Un punto del mapa sigue oculto tras Borrar.** Activa **Mostrar ubicaciones aproximadas** si el elemento solo tiene coordenadas del origen de subida.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Organiza archivos](/files/organize-files)
