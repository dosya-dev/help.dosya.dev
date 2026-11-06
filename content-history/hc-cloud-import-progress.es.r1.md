---
{
  "articleId": "hc-cloud-import-progress",
  "locale": "es",
  "revision": 1,
  "title": "Supervisa y verifica una importación de la nube",
  "summary": "Interpreta exploración, bytes, velocidad, tiempo estimado y avisos finales. Verifica el destino: las tarjetas activas desaparecen y no quedan como historial.",
  "category": "integrations",
  "articleSlug": "import-progress",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/components/layout/cloud-import-indicator.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/lib/import-rate.ts. No se probó en producción «Supervisa y verifica una importación de la nube». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-destination",
    "hc-cloud-import-troubleshoot",
    "hc-review-duplicates",
    "hc-storage-usage"
  ],
  "keywords": [
    "progreso de importación",
    "tarea de importación de la nube",
    "verificar importación",
    "elemento de importación fallido",
    "importación completada",
    "importación duplicada",
    "transferencia de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9901adc85651c515f0435588a2c25fd6707fd135788b9402958f188abd04b85d"
}
---
dosya consulta las importaciones cada 5 segundos mientras haya alguna activa. Archivos muestra todos los proveedores activos. Cada página de configuración filtra su tarjeta por proveedor. El anillo lateral sigue las importaciones al cambiar de página.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-progress-workflow-map-2026-10-14.webp" alt="Cuatro pasos: identifica la tarjeta por proveedor y correo de origen. Durante la exploración, lee Preparando importación y los archivos encontrados hasta ahora. Durante la transferencia, sigue recuentos, bytes, velocidad y tiempo restante. Guarda los totales del aviso final: completados, fallidos y omitidos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Identifica la tarjeta por proveedor y correo de origen» y termina con «Guarda los totales del aviso final: completados, fallidos y omitidos». <a class="workflow-map-full" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Identifica la tarjeta por proveedor y por la línea de origen **- desde account@example.com** antes de interpretar los recuentos.
2. Durante la exploración, lee **Preparando importación: N archivos encontrados hasta ahora** y la barra indeterminada. Totales y porcentajes aún no son definitivos.
3. Durante la transferencia, usa **Importando X de Y archivos** y los bytes. La velocidad y el tiempo restante necesitan dos muestras válidas y desaparecen si la transferencia se estanca.
4. Mantén dosya abierto para consultar el progreso cada 5 segundos. Integraciones en la barra lateral combina los porcentajes de tareas activas con tamaño conocido.
5. Lee el aviso final. **Importación completada** incluye completados, omitidos y fallidos. **No se pudo importar** muestra el error de la tarea. La cancelación identifica la cuenta.
6. Abre la raíz del espacio de trabajo tras el aviso y verifica carpetas y archivos representativos. La tarjeta activa desaparece al alcanzar un estado final.

La web publicada no tiene historial persistente de importaciones ni muestra la lista de problemas por elemento de la API. Los bytes de exploración son los encontrados hasta ahora, no el total final. Al completar, se invalidan las cachés de Archivos y Fotos. Aun así, compara origen y destino antes de borrar datos del proveedor.

## Resultado esperado

Distingues exploración de transferencia, evitas dar por definitivo un recuento inicial y conservas los números del aviso final hasta anotarlos. Las muestras del destino se abren y coinciden con el árbol del origen.

## Guías relacionadas

- [Elige el destino de una importación](/integrations/import-destination)
- [Resuelve problemas de importación de la nube](/troubleshooting/cloud-imports)
- [Revisa duplicados exactos](/files/review-duplicates)
- [Comprende el uso de almacenamiento](/uploading/storage-usage)
