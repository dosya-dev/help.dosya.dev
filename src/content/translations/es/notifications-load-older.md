---
{
  "articleId": "hc-notifications-load-older",
  "locale": "es",
  "revision": 1,
  "title": "Carga notificaciones anteriores de dosya",
  "summary": "Añade la siguiente página de 30 avisos. Conoce cuándo desaparece Cargar más y qué comprobar si no aparecen las notificaciones anteriores de la cuenta.",
  "category": "account",
  "articleSlug": "notifications-load-older",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 2026-10-14 con apps/web/src/pages/notifications.tsx, apps/web/src/api/notifications.ts, apps/web/src/lib/notifications.ts, apps/api/src/pages/api/notifications/index.ts y apps/api/src/lib/notifications/query.ts. La revisión de paginación no llamó a la API de producción ni marcó o descartó notificaciones de usuarios.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "cargar notificaciones anteriores",
    "bandeja de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c1beea49de8a79e2da3651744321b4bd11417ecbe60cb2b8276c646761d89a7d"
}
---
La página completa carga 30 avisos cada vez. **Cargar más** pide entradas con fecha y hora estrictamente anteriores a las de la última entrada de la página actual. Combina avisos personales y generales, primero los más recientes, y añade la página recibida a lo que ya ves.

<figure class="help-screenshot"><a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp" alt="Paginación: última notificación visible, estado Cargando y página anterior añadida." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La solicitud de avisos anteriores mantiene la lista actual mientras sigue el cursor de paginación del servidor. <a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre `/notifications` en la cuenta correcta. La lista abarca sus avisos disponibles de todos los espacios de trabajo. Cambiar el espacio activo no crea otro historial. Ningún plan ni permiso del espacio de trabajo controla esta página de cuenta.

El servidor omite los avisos descartados, los personales caducados y los ocultos por la preferencia del canal **En la app**. Los avisos generales también respetan el grupo de eventos silenciado. Estos filtros pueden acortar el historial disponible.

## Pasos

1. Pulsa la campana **Notificaciones** y elige **Ver todo**.
2. Espera a que cargue la primera página. Los avisos más recientes aparecen primero bajo **Hoy** y **Antes**, según la medianoche local del navegador.
3. Desplázate hasta el final de la lista y pulsa **Cargar más**.
4. Durante la solicitud, comprueba que el botón indique **Cargando…** y esté desactivado.
5. Espera a que se añadan las entradas anteriores bajo las actuales.
6. Repite hasta que desaparezca el control. Se quita cuando el servidor ya no devuelve un cursor de paginación siguiente.

La web no permite elegir el tamaño de página. Aunque la API admite hasta 50 avisos, esta pantalla siempre pide el lote predeterminado de 30. Cargar otra página es de solo lectura: no marca avisos como leídos ni los descarta.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad conectada de dosya para comprobar a qué cuenta pertenece el historial anterior de la bandeja." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El historial pertenece al usuario autenticado. Comprueba la cuenta si los avisos que esperas pertenecen a otra. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si falta la página siguiente

Si no aparece **Cargar más**, el resultado actual no tiene un cursor de paginación siguiente. Si esperabas un aviso anterior, comprueba si fue descartado, caducó, lo bloquea **En la app** o su grupo está silenciado. Si tras un fallo de conexión el botón vuelve a su estado anterior sin añadir avisos, recupera la conexión y púlsalo de nuevo. La página actual sigue visible. Recargar vuelve a empezar por los 30 avisos más recientes.

El cursor de paginación compara fechas y horas. Solo pide registros anteriores al último recibido. Si omite o repite un aviso identificable varias veces, anota su hora y título antes de contactar con soporte.

## Resultado esperado

Cada pulsación que se completa correctamente añade una página cronológica anterior bajo los avisos actuales, sin cambiar su estado de lectura. Tras el resultado más antiguo disponible, deja de aparecer **Cargar más**.

## Guías relacionadas

- [Abre la bandeja de notificaciones de dosya](/account/notifications-open-inbox)
- [Configura las preferencias de notificaciones](/account/notification-preferences)
- [Resuelve problemas con las notificaciones](/troubleshooting/notifications)
