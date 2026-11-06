---
{
  "articleId": "hc-desktop-sync-offline",
  "locale": "es",
  "revision": 1,
  "title": "Entiende el estado Desconectado de sincronización de escritorio",
  "summary": "Entiende Desconectado, la comprobación de recuperación cada 30 segundos y la actividad que prueba que un emparejamiento de sincronización existente se reanudó al reconectar.",
  "category": "desktop",
  "articleSlug": "desktop-sync-offline",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026 frente a apps/desktop/src/main/sync/network-errors.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/tray.ts y apps/desktop/src/main/sync-status-summary.ts. No se provocó ninguna caída en producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "sincronización de escritorio sin conexión",
    "sincronización avanzada de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "a5fdeed2190ea38e44997286902711a47e64fb85632089d84a9689a82ea04949"
}
---
**Desconectado** indica que el motor de sincronización no puede conectar ahora con dosya. Se conserva el emparejamiento y los archivos locales. El cliente vuelve a comprobar si hay una sesión utilizable, sin pedir una nueva configuración.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" alt="Cuatro pasos si la sincronización indica Desconectado: confirma el estado y el mensaje de actividad, restablece la conexión, espera la comprobación de recuperación y verifica que se reanuda." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reconecta el emparejamiento existente y usa su actividad y el resultado del archivo para confirmar la recuperación automática sin recrearlo. <a class="workflow-map-full" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre **Sincronización** e identifica el emparejamiento afectado por espacio de trabajo, carpeta en la nube y raíz local. Puede indicar **No se puede conectar con dosya.dev ahora mismo. La sincronización se reanudará automáticamente cuando vuelva la conexión.** El resumen de la bandeja del sistema muestra **Desconectado** si todos están desconectados o **N sin conexión** si solo lo están algunos.

## Pasos

1. Anota el nombre del emparejamiento, su estado **Desconectado** y la última entrada de **Actividad**.
2. Confirma que hay internet y que cortafuegos, VPN, portal cautivo o proxy no bloquean dosya.
3. Restablece la conexión de escritorio sin quitar el emparejamiento, cambiar sus carpetas ni duplicar el trabajo local.
4. Reconecta dosya o reactiva el equipo para pedir una comprobación inmediata. Si no, espera hasta 30 segundos a la comprobación periódica.
5. Espera a que la comprobación de región del espacio de trabajo tenga éxito y restablezca el análisis y el sondeo normales.
6. Verifica que un cambio pendiente conocido llega al otro lado y que el estado se recupera. La entrada anterior de pérdida de conexión queda en **Actividad** como historial.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Referencia de «Entiende el estado Desconectado de escritorio»: vista Actividad de Sincronización de dosya verificada con estado de transferencias y conexión." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Entiende el estado Desconectado de escritorio»: vista Actividad de Sincronización de dosya verificada con estado de transferencias y conexión. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La prueba de actividad de esta transición es **Lost the connection to dosya.dev - sync will resume by itself when it is back**. Puede pasar por inactivo o sincronizando antes de **Sincronizado**: el estado no tiene por qué pasar directamente de Desconectado a Sincronizado.

## Resultado esperado

El emparejamiento existente reconecta y reanuda el trabajo en cola o recién detectado. No se recrea la relación de carpetas. Un cambio pendiente conocido sirve como comprobación final.

Un emparejamiento pausado por ti, limitado por solicitudes, bloqueado por permisos o pendiente de confirmación conserva esa condición: no pasa a Desconectado. Resuelve el estado mostrado si la conexión ya funciona.

## Guías relacionadas

- [Diagnostica la sincronización](/desktop/sync-issues)
- [Elige modo](/desktop/sync-modes)
