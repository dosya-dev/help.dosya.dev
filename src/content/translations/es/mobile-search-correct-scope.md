---
{
  "articleId": "hc-mobile-search-correct-scope",
  "locale": "es",
  "revision": 1,
  "title": "Busca en el alcance correcto en el móvil",
  "summary": "Busca en el espacio de trabajo activo, separa archivos y carpetas, usa uno de cuatro órdenes locales y evita asumir que solo se busca en una carpeta.",
  "category": "files",
  "articleSlug": "mobile-search-correct-scope",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/api.ts y apps/api/src/lib/listing/file-search-core.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "alcance correcto de búsqueda móvil",
    "Navegación y búsqueda en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac9d29a50e13e4fb0d1ae993a55abf95d3ca5266d0b1d3ae8e155e61734987d0"
}
---
**Buscar** móvil consulta el espacio de trabajo activo, no solo la carpeta anterior. Elegir el espacio de trabajo correcto determina el alcance de búsqueda.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" alt="Alcance de búsqueda móvil: confirma el espacio de trabajo, escribe el nombre del archivo o carpeta, filtra con Todos, Archivos o Carpetas y comprueba los datos de la fila antes de abrir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Alcance de búsqueda móvil: confirma el espacio de trabajo, escribe el nombre del archivo o carpeta, filtra con Todos, Archivos o Carpetas y comprueba los datos antes de abrir. <a class="workflow-map-full" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Ofrece **Todos**, **Archivos** y **Carpetas**. Se puede ordenar por **Nombre A-Z**, **Nombre Z-A**, **Más recientes primero** o **Más antiguos primero**. El orden se aplica a la página devuelta, con carpetas antes que archivos. La API busca fragmentos de nombre y respeta pertenencia, acceso a archivos, ocultación, carpetas superiores bloqueadas y confinamiento.

## Pasos

1. Vuelve a una pestaña principal y verifica el nombre del espacio de trabajo antes de abrir **Buscar**.
2. Escribe una parte distintiva del nombre de archivo o carpeta en **Buscar archivos y carpetas**.
3. Elige **Archivos** o **Carpetas** si la lista mixta **Todos** es ambigua.
4. Abre **Ordenar resultados** y aplica uno de sus cuatro órdenes a la página actual.
5. Lee nombre y metadatos antes de abrir; los resultados móviles no muestran la ruta completa de carpeta.
6. Si falta, cambia al espacio de trabajo que lo contiene y busca otra vez; las pestañas y el orden no amplían ese alcance.

Un miembro confinado solo ve su rama permitida aunque Buscar abarque todo el espacio de trabajo. Los descendientes ocultos y elementos tras una carpeta superior bloqueada no se muestran salvo que pueda verlos. El móvil no tiene un filtro aparte para limitar la búsqueda a una carpeta.

## Resultado esperado

El resultado procede del espacio de trabajo de la cabecera y respeta la rama accesible del miembro. Pestañas y orden aclaran la página devuelta sin implicar que se haya buscado en otro espacio de trabajo o solo en la carpeta anterior.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Cambia de cuenta móvil](/account/mobile-switch-account)
