---
{
  "articleId": "hc-desktop-system-tray",
  "locale": "es",
  "revision": 1,
  "title": "Usa la bandeja del sistema de dosya",
  "summary": "Revisa los emparejamientos en la bandeja de dosya. Pausa, reanuda, sincroniza, abre carpetas, sube archivos o muestra la ventana y confirma el resultado en la aplicación.",
  "category": "desktop",
  "articleSlug": "desktop-system-tray",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026 frente a apps/desktop/src/main/tray.ts, apps/desktop/src/main/sync-status-summary.ts y sus pruebas. No se volvieron a comprobar las acciones de bandeja en versiones de producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "bandeja del sistema de escritorio",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "87524cc9f0a510a2cd0330c764ae97f591cb83a1a290fe5bad7e01393fea5921"
}
---
El icono de dosya en la bandeja del sistema o la barra de menús resume todos los emparejamientos de sincronización. Ofrece controles globales del motor y de carpetas. No selecciona un espacio de trabajo activo ni una sesión de escritorio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" alt="Cuatro pasos en la bandeja de dosya: lee el resumen, identifica la etiqueta y el estado del emparejamiento, usa un control de sincronización y confirma el estado en la aplicación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa el resumen y las etiquetas de emparejamientos para elegir el control de sincronización previsto. Confirma después el estado en Sincronización. <a class="workflow-map-full" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Busca el icono de dosya en el área de notificaciones de Windows, la barra de menús de macOS o la bandeja del entorno de escritorio Linux. Un clic abre la ventana principal; Windows también admite doble clic.

## Pasos

1. Abre el menú de la bandeja del sistema y lee la línea desactivada **Sincronización: {summary}** antes de actuar.
2. Revisa cada entrada **workspaceName/remoteFolderName - {status}** para identificar el emparejamiento que necesita atención.
3. Elige **Pausar** o **Reanudar** para el motor, o **Sincronizar todo ya** para pedir una pasada inmediata.
4. Usa **Abrir carpeta de sincronización** para una ruta local emparejada o **Subir archivo…** para abrir la sección **Subir** y elegir allí un archivo.
5. Elige **Abrir dosya** o pulsa el icono para traer la ventana principal al frente.
6. Abre **Sincronización** en la aplicación y confirma el estado del mismo emparejamiento, los archivos con error o la actividad reanudada.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Referencia de «Usa la bandeja del sistema de dosya»: aplicación de escritorio con espacio de trabajo activo y navegación." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Usa la bandeja del sistema de dosya»: aplicación de escritorio con espacio de trabajo activo y navegación. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Las etiquetas incluyen **Sincronizado**, **Sincronizando…**, **En pausa**, **Error**, **En espera**, **Desconectado**, **Requiere atención** y **Requiere permiso**. El resumen global puede indicar pausa por mantenimiento, errores, desconexión, carpetas que requieren atención, archivos sincronizándose o sin sincronizar, pausas o **Sincronizado**. El texto emergente usa `dosya · {summary}`.

El menú se reconstruye como máximo una vez por segundo: un recuento que cambia rápido puede ir algo por detrás de Sincronización. **Salir de dosya** detiene el cliente; cerrar u ocultar su ventana es otra acción.

## Resultado esperado

La acción de la bandeja del sistema afecta al emparejamiento o al motor global previsto. Al actualizar, Sincronización confirma el mismo estado subyacente.

Si el recuento difiere brevemente de Sincronización, espera al menos un segundo y reabre el menú. Los cambios de estado se limitan a una reconstrucción por segundo y la programada usa el estado más reciente.

## Guías relacionadas

- [Instala la aplicación de escritorio](/desktop/install-and-sign-in)
- [Diagnostica la sincronización](/desktop/sync-issues)
