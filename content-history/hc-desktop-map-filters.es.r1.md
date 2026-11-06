---
{
  "articleId": "hc-desktop-map-filters",
  "locale": "es",
  "revision": 1,
  "title": "Filtra el mapa de fotos del escritorio",
  "summary": "Filtra el mapa por una rama de carpetas o un intervalo de fechas locales inclusivo, observa los marcadores al instante y restablece la consulta con Borrar.",
  "category": "desktop",
  "articleSlug": "desktop-map-filters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 14/10/2026 con apps/desktop/src/renderer/components/map/MapFilterPanel.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts y apps/desktop/tests/e2e/map.spec.ts. Se verificaron Todo, los controles de carpeta, la inclusión de descendientes, los límites locales de día incluidos, la fecha alternativa, las consultas inmediatas, Borrar y la independencia de las ubicaciones aproximadas. No se volvió a probar en producción.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "filtros del mapa de escritorio",
    "mapa, duplicados y multimedia de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "4258fc5e2ec132db0ce48be460a97e5ecd66f37eaa8f63e78ed43d4a052834da"
}
---
El mapa de escritorio admite una carpeta y un intervalo **Desde**/**Hasta**. No hay filtro por tipo de archivo ni botón Apply. Cambiar un control solicita y encuadra de inmediato los marcadores correspondientes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" alt="Filtros del Mapa de escritorio: Todo o una rama permitida de carpetas y fechas Desde y Hasta, ambas incluidas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Borrar quita la carpeta y las fechas elegidas. Un rol limitado a una carpeta sigue dentro de su rama asignada. <a class="workflow-map-full" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre **Mapa** en el espacio de trabajo deseado. El selector enumera carpetas de tu zona accesible. **Todo** quita la selección opcional de una carpeta más concreta. Si eres un miembro limitado a una carpeta, la API sigue vinculando la consulta a ella y sus descendientes. Los filtros solo cambian la consulta actual del mapa.

## Pasos

1. Abre el selector y elige una carpeta. Se incluyen todos sus descendientes, también los elementos anidados con ubicación.
2. Define **Desde** para incluir registros desde las 00:00:00 de ese día local.
3. Define **Hasta** para incluirlos hasta las 23:59:59 del día local elegido. Se usa la hora de captura de la foto si existe. Si no, se usa la de subida.
4. Observa los marcadores tras cada cambio. Usa **Mostrar ubicaciones aproximadas** por separado si quieres incluir marcadores por IP de subida.
5. Pulsa **Borrar** para quitar la carpeta y ambas fechas. Solo aparece si al menos uno de esos tres controles está activo. Si eres un miembro limitado a una carpeta, vuelves a la rama asignada sin obtener acceso a todo el espacio de trabajo.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Contexto del espacio de trabajo de dosya de escritorio al elegir la rama de carpetas que consultar en el Mapa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El espacio de trabajo activo determina las carpetas disponibles y los resultados de ubicación filtrados. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Filtrar no reescribe metadatos guardados. Con límites de día locales, elegir la misma fecha puede representar marcas de tiempo Unix distintas según la zona horaria del sistema.

## Resultado esperado

Solo quedan marcadores de la rama elegida y del intervalo de fechas incluido. Borrar restaura la consulta más amplia que permita tu rol y mantiene el ajuste actual de ubicaciones aproximadas. El acceso limitado a carpetas sigue vinculado a su carpeta asignada.

## Solución de problemas

Si una foto aparece fuera de la fecha esperada, comprueba si tiene hora de captura. Sin ella, se usa la de subida. Confirma también la zona horaria del ordenador antes de comparar límites de día.

Si falta un elemento anidado al elegir la carpeta superior, borra las fechas y confirma que tiene ubicación GPS o aproximada válida. **No hay marcadores** también puede indicar que todos los marcadores restantes son aproximados y el interruptor está desactivado.

## Guías relacionadas

- [Explora el mapa](/files/file-map)
- [Revisa duplicados](/files/review-duplicates)
