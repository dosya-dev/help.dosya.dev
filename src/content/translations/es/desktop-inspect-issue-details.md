---
{
  "articleId": "hc-desktop-inspect-issue-details",
  "locale": "es",
  "revision": 1,
  "title": "Inspecciona un problema de sincronización de escritorio con seguridad",
  "summary": "Lee errores de emparejamientos de sincronización, pérdida de permisos de macOS, conflictos y registros de errores por archivo sin exponer contenido ni credenciales.",
  "category": "desktop",
  "articleSlug": "desktop-inspect-issue-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente frente a apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/status-assembly.ts, apps/desktop/src/main/sync/status-assembly.test.ts y apps/desktop/src/renderer/lib/report-problem-store.ts. No se reintentó ni borró ningún emparejamiento de producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "inspeccionar detalles de problemas de escritorio",
    "diagnóstico y recuperación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "db8ef50c9ffc811e28669ff85c6dc4fd48c6544229b2d9e5cbfc0c8f54d47f24"
}
---
Puedes revisar los errores de sincronización de escritorio en dos lugares. **Problemas** muestra errores del emparejamiento, permisos perdidos, avisos y conflictos pendientes. **Resumen** despliega el registro por archivo desde `N archivos sin sincronizar`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" alt="Cuatro paneles: lee la tarjeta de Problemas, vuelve a elegir una carpeta de macOS, despliega archivos sin sincronizar y reintenta solo tras corregir la causa indicada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la vista exacta del error y su botón de reintento: tarjetas, recuperación de permisos y registro de archivos tienen distintos controles. <a class="workflow-map-full" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Elige el espacio de trabajo del emparejamiento de sincronización y abre **Sincronización**.
- No copies contenido de archivos ni credenciales. Rutas y nombres también pueden ser privados: comparte solo lo que necesite soporte.

## Pasos

1. Abre **Problemas** y busca la carpeta remota afectada. La tarjeta muestra nombre de carpeta, error exacto, ruta local, **Reintentar** y **Informar**. No hay un panel de detalles aparte.
2. Ante `macOS necesita permiso para acceder de nuevo a esta carpeta.`, elige **Elegir otra carpeta**. Este estado de Mac App Store necesita renovar el permiso del entorno aislado y no ofrece **Reintentar** a propósito.
3. Lee los avisos no fatales antes de actuar. El de copia por conflicto ofrece **Mostrar ambas versiones**. La vigilancia degradada, archivos omitidos o eliminaciones retenidas describen condiciones que un reintento normal no repara.
4. Vuelve a **Resumen** si la fila muestra `N archivos sin sincronizar` y despliega esa etiqueta. El recuento real sigue visible aunque solo se listen los 200 intentos más recientes.
5. Anota ruta, mensaje, hora del texto emergente y etiqueta **Se reintentará** o **Sin reintento** de cada archivo. Distinguen intentos transitorios de entradas que el motor dejó de reintentar automáticamente.
6. Tras corregir la causa, usa **Reintentar** para restablecer todos los archivos con error del emparejamiento, incluidos los permanentes y los no mostrados. **Borrar** solo descarta el registro: análisis posteriores pueden probarlos otra vez.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Área de estado y Actividad de Sincronización de escritorio, junto a Problemas, para relacionar un error con la hora en que ocurrió." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Relaciona el error exacto del emparejamiento con la actividad de sincronización cercana, sin incluir datos privados de archivos en el informe. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Las pruebas identifican si el fallo afecta al emparejamiento completo, un permiso perdido de macOS, un conflicto/aviso o archivos concretos. **Informar** abre el formulario con el error del emparejamiento ya escrito.

Tras un reintento correcto, las filas siguen listadas hasta sincronizarse sus archivos. Si el emparejamiento sigue en **Error**, conserva el mensaje exacto y envía un informe, sin deducir causas genéricas de permisos o almacenamiento.

## Guías relacionadas

- [Resuelve problemas de sincronización](/desktop/sync-issues)
- [Crea un informe de problema](/desktop/desktop-problem-report)
