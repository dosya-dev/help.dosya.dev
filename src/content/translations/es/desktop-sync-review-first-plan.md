---
{
  "articleId": "hc-desktop-sync-review-first-plan",
  "locale": "es",
  "revision": 1,
  "title": "Revisa el plan inicial de sincronización de escritorio",
  "summary": "Revisa carpetas, modo, conflictos, exclusiones y estimación de carpetas grandes antes de empezar. dosya no tiene una lista de operaciones en simulación.",
  "category": "desktop",
  "articleSlug": "desktop-sync-review-first-plan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026: apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/folder-estimate.ts y apps/desktop/src/main/sync/planner.ts. No se volvió a ejecutar el asistente publicado de producción.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "revisar el primer plan de sincronización de escritorio",
    "planificación de sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4162c94e71b965f3f206e55bfd12db0a064716ac47a38612e9c5f78f7a3670f"
}
---
dosya no tiene una pantalla de simulación con cada subida, descarga, conflicto o eliminación previstos. Revisa los ajustes con seguridad en el asistente **Añadir carpeta** y haz después una primera transferencia pequeña y controlada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" alt="Primera sincronización en cuatro pasos: confirma rutas de ambas carpetas, repasa las eliminaciones del modo, revisa exclusiones e inspecciona las primeras operaciones en Actividad." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma rutas, eliminaciones y exclusiones antes de que Sincronizar empiece el trabajo. Después, revisa las primeras operaciones en Actividad. <a class="workflow-map-full" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Guarda una copia de seguridad de tus datos locales y usa un destino en la nube cuyo contenido conozcas. Prueba con una carpeta pequeña si el emparejamiento puede generar transferencias o eliminaciones costosas.

El recuento estimado de archivos y carpetas es orientativo: no calcula bytes. Avisa desde 50.000 archivos o si se trunca el análisis, y exige **Sincronizar aun así**. Se detiene tras 200.000 entradas o cinco segundos, omite enlaces simbólicos y no cuenta directorios ilegibles; los recuentos pueden ser incompletos.

## Pasos

1. En **Añadir carpeta**, confirma la **Carpeta en la nube** y la **Carpeta local** exactas, y si el destino en la nube es **Raíz (todo el espacio de trabajo)**.
2. Elige un modo y repasa sus eliminaciones antes de seguir: Completa, Subir a la nube, Proteger y subir, Descargar de la nube o Guardar en el equipo.
3. Con **Completa**, elige **Conservar ambas copias** para archivos independientes en la misma ruta, o **Prevalece el último cambio** solo si las marcas de tiempo son fiables.
4. Revisa **Archivos y carpetas excluidos** y añade patrones para datos generados, secretos, cachés u otras rutas que deban quedar fuera.
5. Lee la estimación de archivos y carpetas. Si el análisis es grande o se trunca, comprueba el árbol local antes de marcar **Sincronizar aun así**.
6. Pulsa **Sincronizar** solo para el conjunto controlado y usa **Actividad** y **Problemas** para revisar las primeras operaciones reales.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Referencia de «Revisa el plan inicial de sincronización de escritorio»: selección del modo para una carpeta local y un destino de espacio de trabajo." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Revisa el plan inicial de sincronización de escritorio»: modo de sincronización para una carpeta local y un destino de espacio de trabajo. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El botón crea el emparejamiento y empieza a trabajar de inmediato. No hay una lista intermedia que aprobar. Una muestra desechable es la única forma fiable de observar el modo elegido antes de aplicarlo a contenido valioso.

## Resultado esperado

La muestra inicial sigue la dirección, eliminaciones, conflictos y exclusiones elegidos. Actividad da constancia de lo que ocurre tras empezar y Problemas identifica las tareas que necesitan intervención.

Si la estimación parece demasiado pequeña, comprueba directorios inaccesibles y enlaces simbólicos: no la tomes por un inventario. Cancela el asistente y reduce la raíz seleccionada antes de transferir.

## Guías relacionadas

- [Elige el modo de sincronización](/desktop/sync-modes)
- [Configura una carpeta](/desktop/sync-folder)
