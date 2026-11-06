---
{
  "articleId": "hc-trash-restore-original-location",
  "locale": "es",
  "revision": 1,
  "title": "Restaura un elemento en su ubicación original",
  "summary": "Restaura archivos y carpetas en su carpeta superior registrada, conoce cuándo se usa la raíz del espacio de trabajo y resuelve el caso de un archivo cuya carpeta sigue en la papelera.",
  "category": "files",
  "articleSlug": "trash-restore-original-location",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts y apps/api/src/lib/files/purge.ts el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "papelera restaurar ubicación original",
    "Conservación y limpieza de elementos eliminados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "27b3742cf1c36e9064f781c08d81febe734fe2491e450e7d53f36b9285d58f59"
}
---
Restaurar suele reactivar el elemento en su carpeta superior registrada. Si la carpeta superior anterior ya no está activa, una carpeta puede volver a la raíz del espacio de trabajo. Los archivos individuales no usan ese destino alternativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: elige un eliminado, restáuralo, lee el aviso de destino en la raíz y verifica su ubicación activa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La restauración distingue las reglas de destino para archivos y carpetas. <a class="workflow-map-full" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Eliminado** e identifica la raíz de papelera correcta. Un hijo eliminado con una carpeta se restaura desde esa carpeta, no como raíz independiente.
2. Elige **Restaurar** en una fila o selecciona varias raíces y usa **Restaurar** en lote.
3. Para un archivo, espera a **Restaurado — Se ha restaurado «[nombre]».** Si su carpeta sigue eliminada, restaúrala primero. El punto de conexión del archivo devuelve 409 en vez de crear una fila activa invisible.
4. Para una carpeta, lee bien el resultado. Si su carpeta superior original no está activa, dosya la restaura en **Raíz** y dice expresamente que la carpeta original también está en la papelera.
5. Ve al destino indicado. Si hay un nombre de carpeta repetido, puede recibir uno numerado disponible. Usa el nombre del aviso.
6. Actualiza una vez si la lista en caché no cambió. Verifica que el elemento se abra y ya no aparezca como entrada superior de eliminados.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados con archivos y carpetas recuperables bajo el aviso de almacenamiento retenido." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La restauración empieza en la fila eliminada, pero el resultado puede indicar la raíz del espacio de trabajo o un nombre de carpeta ajustado por conflicto. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Almacenamiento y tiempos.** Restaurar no suma bytes contabilizados: el borrado recuperable nunca los liberó. La interfaz desactiva la restauración de la fila mientras está en curso para evitar intentos solapados que alteren la contabilidad.

## Resultado esperado

El elemento vuelve a estar activo en su carpeta superior registrada si es posible. Sin carpeta superior activa, una carpeta aparece en la raíz del espacio de trabajo con aviso explícito. Un archivo espera a que se restaure su carpeta superior eliminada.

## Guías relacionadas

- [Revisa los eliminados recuperables](/files/review-deleted-items)
- [Usa el proceso habitual de restauración](/files/restore-deleted)
