---
{
  "articleId": "hc-mobile-notifications-inbox",
  "locale": "es",
  "revision": 1,
  "title": "Abre la bandeja de notificaciones del móvil",
  "summary": "Lee y gestiona las notificaciones móviles de toda la cuenta: páginas de 30 elementos, estado de lectura, descarte, rutas y recuperación tras perder la conexión.",
  "category": "account",
  "articleSlug": "mobile-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 14/10/2026 con apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/api.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/NotificationBell.tsx, apps/api/src/pages/api/notifications/index.ts y pruebas de consulta de notificaciones. No se leyeron bandejas de producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "bandeja de notificaciones del móvil",
    "actividad y notificaciones del móvil",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa2e5ae6e77cdb4306b835a064390c0f7fd0eba11d507f1e20b19f9bda60979b"
}
---
La bandeja móvil combina notificaciones personales y comunicaciones generales activas, de la más reciente a la más antigua. Abarca toda la cuenta: cambiar el espacio de trabajo activo no filtra las filas.

<figure class="help-screenshot"><a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp" alt="Bandeja móvil: insignias de no leído, Hoy y Antes, páginas de 30 elementos, lectura y descarte." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La bandeja combina las notificaciones de la cuenta actual de más nuevas a más antiguas. <a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Toca la campana junto a la búsqueda del espacio de trabajo. La insignia cuenta las no leídas hasta 99 y muestra **99+** por encima. El resumen se actualiza al volver a la app y se considera vigente durante **30 segundos**.
2. En **Notificaciones**, lee las filas de **Hoy** y **Antes**, agrupadas según la medianoche local del dispositivo. El tiempo relativo indica ahora mismo, minutos, horas o días.
3. Toca una fila para marcarla como leída y abrir un destino compatible. El punto de color indica que está sin leer.
4. Usa el botón de cierre de una fila para descartarla. La oculta para esta cuenta sin cambiar el recurso del mensaje.
5. Si quedan filas sin leer, elige **Marcar todas como leídas** en la cabecera. Cambia el estado de lectura, pero conserva las filas.
6. Desplázate al final para cargar automáticamente páginas anteriores. El móvil pide **30 elementos** cada vez. El servidor admite como máximo **50** y usa la fecha de creación de la página anterior como cursor de paginación.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia móvil de dosya para la bandeja de notificaciones de toda la cuenta." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa una versión actual del cliente para disponer de la paginación, el estado de lectura y las rutas descritos. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La API combina filas personales y comunicaciones generales antes de limitar la página. No aparecen avisos personales caducados, filas descartadas, comunicaciones desactivadas ni contenido oculto por **En la app**. El móvil elimina duplicados por ID de notificación y vuelve a ordenar las páginas.

## Resultado esperado

La lista muestra los mensajes permitidos y no descartados de la cuenta actual, de más nuevos a más antiguos. Si no se devuelven filas, indica **Estás al día.**

## Resolución de problemas

**Todo vuelve a estar sin leer.** El móvil aplica el cambio provisionalmente. Si falla el guardado, restaura o consulta el estado y muestra **No se pudieron marcar todas como leídas.**. Recupera la conexión y reintenta una vez.

**Reaparece un elemento descartado.** El descarte también es provisional. Si falla la petición, se revierte el estado local y se vuelve a consultar la lista del servidor.

**La campana no muestra insignia durante un error.** Si falla el resumen, la campana sigue funcionando sin inventar un número. Abre la bandeja al recuperar la conexión.

## Guías relacionadas

- [Revisa los permisos de notificación de este móvil](/account/mobile-permissions)
- [Diagnostica una bandeja móvil incompleta](/troubleshooting/notifications)
