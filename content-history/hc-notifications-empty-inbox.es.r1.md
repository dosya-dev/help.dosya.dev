---
{
  "articleId": "hc-notifications-empty-inbox",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve una bandeja de notificaciones vacía",
  "summary": "Comprueba la cuenta, el envío en la app, los avisos descartados, la caducidad, la paginación y la conexión para saber por qué la bandeja está vacía antes de probar otra vez.",
  "category": "account",
  "articleSlug": "notifications-empty-inbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 14/10/2026 con apps/mobile/app/notifications.tsx, apps/api/src/pages/api/notifications/index.ts, apps/api/src/lib/notifications/query.ts, apps/mobile/src/notifications/inbox.ts y pruebas de bandeja y consultas. No se inspeccionaron ni descartaron notificaciones de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "bandeja de notificaciones vacía",
    "bandeja de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e8609a37a140670ff37a7079b87e223f0b3af6b71db8e04941198ae362ee16f"
}
---
La bandeja vacía puede indicar que no hay mensajes visibles, que todos se descartaron, que **En la app** está desactivado o que la cuenta no tiene avisos que cumplan los requisitos. No demuestra que no haya actividad en ningún espacio de trabajo.

<figure class="help-screenshot"><a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp" alt="Diagnóstico de bandeja vacía: cuenta con sesión, canal En la app, grupos, descartes, caducidad y recarga." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Los resultados vacíos dependen de visibilidad y envío, no solo del espacio de trabajo elegido. <a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma el correo en la tarjeta de Ajustes del móvil o en el perfil web. El historial es de la cuenta y nunca se transfiere a otra.
2. En el móvil, pulsa la campana. Aparece **Estás al día.** si la lista combinada no tiene filas. La página web usa **Aún no hay nada aquí.**
3. Abre los ajustes de notificaciones y revisa **En la app**. Desactivarlo excluye filas personales y generales de la consulta. Pueden seguir existiendo el registro guardado y envíos separados por correo o push activados.
4. Revisa los grupos de eventos. Se omiten los avisos generales silenciados. Los personales opcionales pueden no haberse guardado nunca.
5. Recupera la conexión y reabre la bandeja. El móvil pide las 30 filas más recientes y carga páginas anteriores al acercarte al final. La web ofrece **Cargar más**.
6. Genera un evento inocuo que cumpla los requisitos desde otra cuenta o miembro y recarga o vuelve al cliente.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil de dosya para confirmar a qué cuenta pertenece la bandeja vacía." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Si faltan notificaciones, comprueba primero el correo de la cuenta. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El servidor excluye avisos personales caducados y filas con fecha de descarte. Los avisos generales activos se filtran por grupo silenciado y descarte de la cuenta. Marcar una fila como leída no la quita. El control de cerrar o descartar sí.

## Resultado esperado

La bandeja recibe el evento controlado o las comprobaciones identifican la causa: cuenta, canal, grupo, caducidad, descarte o conexión.

## Solución de problemas

**La campana marca cero, pero hay filas.** Las leídas siguen visibles y no cuentan como pendientes. **Marcar todas como leídas** cambia el recuento, no la conservación.

**Cambiar de espacio no hizo nada.** La bandeja pertenece al usuario, no al espacio de trabajo activo. Al abrir un aviso, su recurso aún puede exigir cambiar de contexto.

**La prueba solo llega por correo.** Los correos obligatorios pueden ignorar la preferencia de correo aunque En la app o push estén desactivados. Prueba un evento opcional para comprobar los canales normales.

## Guías relacionadas

- [Restaura las preferencias que llenan la bandeja](/account/notification-preferences)
- [Comprueba por qué la lista de notificaciones está vacía](/troubleshooting/notifications)
