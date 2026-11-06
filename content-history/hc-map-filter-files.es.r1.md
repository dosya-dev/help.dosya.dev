---
{
  "articleId": "hc-map-filter-files",
  "locale": "es",
  "revision": 1,
  "title": "Filtra archivos en el mapa",
  "summary": "Filtra el mapa web por carpeta, fechas UTC inclusivas o ubicaciones aproximadas sin cambiar metadatos ni el listado principal de Archivos.",
  "category": "files",
  "articleSlug": "map-filter-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/web/src/components/map-filter-panel.tsx, apps/web/src/pages/map.tsx, apps/api/src/pages/api/map/pins.ts y apps/api/src/lib/location/origin.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "filtrar archivos en el mapa",
    "Flujos del mapa de fotos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "983869d7744a6da7e03d75bffc408b90b290186cbe95b6d35a8f77461bbffbc3"
}
---
El mapa web permite filtrar marcadores por carpeta y fecha e incluir u ocultar ubicaciones aproximadas aparte. Los filtros solo afectan a la respuesta del mapa; no editan archivos ni la página **Archivos**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" alt="Flujo de cuatro pasos en tema claro: Mapa, filtro de fecha compatible, verificación de marcadores coincidentes y recarga." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El flujo abre Mapa, elige un filtro de fecha compatible, confirma cambios en los marcadores y vuelve a abrir la vista. <a class="workflow-map-full" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Comportamiento de los filtros**

Necesitas acceso a la página de archivos; si no, la API devuelve **You don't have access to the files page**. Un miembro confinado a una carpeta asignada solo puede filtrar en esa rama accesible. Elegir una carpeta incluye sus descendientes. **Desde** y **Fin** usan límites inclusivos del día UTC, que pueden diferir de la medianoche local.

## Pasos

1. Abre **Mapa** en la web y anota los contadores: **con ubicación**, **ubicaciones aproximadas** y **en análisis** si aparece.
2. Elige **Todas las carpetas** para abrir **Filtrar mapa por carpeta**. Elige una carpeta permitida y pulsa **Aplicar carpeta**. Incluye los descendientes anidados.
3. Indica **Desde** o **Fin** si hace falta. Usa ambos para acotar un periodo; el servidor evalúa fechas inclusivas en UTC.
4. Desactiva **Mostrar ubicaciones aproximadas** si solo quieres coordenadas GPS integradas. Los orígenes de subida son aproximados y pueden identificar una VPN o pasarela, no el punto de captura.
5. Espera la respuesta actualizada del mapa, sin caché, y compara el número de marcadores con la carpeta y el intervalo deseados.


**Borra filtros y diagnostica**

**Borrar** restablece la carpeta y los campos Desde y Fin. No restablece **Mostrar ubicaciones aproximadas**: compruébalo aparte. Si todas las ubicaciones son aproximadas y el interruptor está desactivado, el mapa muestra **No hay marcadores** y **Todas las ubicaciones son aproximadas. Activa el interruptor de arriba para verlas.**

Se omiten los marcadores de archivos eliminados, ocultos y bloqueados. Los de carpetas siguen otras reglas de visibilidad y no prueban que todos sus archivos sean accesibles. Un análisis pendiente puede mostrar **Aún no hay archivos ni carpetas con ubicación.** con **Buscando ubicaciones en tus archivos…**. Los filtros son reversibles; no modifican coordenadas, fechas de captura, carpeta de pertenencia ni bytes almacenados.

## Resultado esperado

El mapa web solo muestra marcadores de la rama accesible y el periodo UTC inclusivo elegidos. El interruptor independiente incluye o excluye las ubicaciones aproximadas.

## Guías relacionadas

- [Explora archivos en el mapa](/files/file-map)
- [Previsualiza archivos](/files/preview-files)
