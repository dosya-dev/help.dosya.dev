---
{
  "articleId": "hc-notifications-recover-browser-permission",
  "locale": "es",
  "revision": 1,
  "title": "Recupera las notificaciones del navegador tras denegar el permiso",
  "summary": "Recupera las notificaciones push de dosya: cambia el permiso del sitio, registra de nuevo el navegador y comprueba ambos interruptores de envío.",
  "category": "account",
  "articleSlug": "notifications-recover-browser-permission",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local mediante revisión de apps/web/src/lib/web-push.ts, apps/web/src/pages/profile/notifications.tsx y apps/api/src/pages/api/notifications/push/subscribe.ts. No se probó la entrega en producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "recuperar permiso de notificaciones del navegador",
    "diagnóstico de entrega de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb67d7cbed329742ea875b1d6c88b65edf359a9bf5542d1c1b1ab44732f7bc26"
}
---
Las notificaciones push requieren a la vez scripts de servicio y PushManager en el navegador, permiso para el sitio de dosya y el canal **Notificaciones del navegador** de dosya. Una denegación anterior bloquea la solicitud de permiso antes de crear la suscripción.

<figure class="help-screenshot"><a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp" alt="Recuperación push: permiso Notifications de app.dosya.dev en Allow hasta el aviso Notificaciones del navegador activadas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La recuperación revisa el permiso **Notifications** del sitio, el canal **Notificaciones del navegador**, el botón **Activar notificaciones del navegador** y la confirmación de activación. <a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En los ajustes del navegador para app.dosya.dev, cambia **Notifications** de **Block** a **Allow**. El texto varía según el navegador. Usa el permiso del sitio, no un ajuste general para todas las webs.
2. Recarga dosya. Abre **Perfil → Notificaciones** y deja activado **Notificaciones del navegador** en **Canales de envío**.
3. Pulsa **Activar notificaciones del navegador**. Si se registra correctamente, aparece **Notificaciones del navegador activadas**.
4. Si aparece **Permiso denegado — Permite las notificaciones en los ajustes de tu navegador**, revisa el permiso del sitio y recarga. **No compatible — Este navegador no puede recibir notificaciones web** indica que faltan las API necesarias. Usa el correo o la entrega en la aplicación.
5. Provoca un evento inocuo que el catálogo envíe por push. Mantén disponibles la pestaña y los ajustes de notificaciones del sistema durante la prueba.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Navegación de Perfil en dosya con el destino Notificaciones tras cambiar el permiso del sitio en el navegador." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Abre **Notificaciones** desde **Perfil** con sesión iniciada. Tras recargar el sitio, registra de nuevo el navegador. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Cambiar el canal de dosya no corrige un permiso denegado por el navegador. Conceder permiso al sitio tampoco activa un canal de dosya que hayas desactivado. Activarlo de nuevo crea o actualiza la suscripción para la cuenta conectada. Se rechaza un punto de conexión que ya pertenezca a otra cuenta.

## Resultado esperado

El permiso del sitio muestra **Allow**, **Notificaciones del navegador** sigue activado y **Activar notificaciones del navegador** finaliza sin errores. Un evento posterior compatible con push puede llegar al navegador. La entrega no está garantizada. Si el sistema oculta el aviso, comprueba el mismo evento en la bandeja de notificaciones de dosya.

## Guías relacionadas

- [Configura las preferencias de notificaciones](/account/notification-preferences)
- [Resuelve problemas con las notificaciones](/troubleshooting/notifications)
