---
{
  "articleId": "hc-notifications-verify-email-delivery",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba la entrega de notificaciones por correo",
  "summary": "Revisa el canal Correo de dosya, las reglas de eventos, las carpetas del buzón y los avisos obligatorios. Distingue una desactivación de un fallo de entrega o retraso del proveedor.",
  "category": "account",
  "articleSlug": "notifications-verify-email-delivery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local mediante revisión de apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/notify.ts y apps/api/src/lib/email/notification-template.ts. No se envió ningún correo de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "comprobar entrega de notificaciones por correo",
    "diagnóstico de entrega de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "383f2f94a1ed2a1722643bf1d61edab4f6893594bf3c3998dec5fb9cb0808ceb"
}
---
dosya no tiene un control **Send test email**. Solo envía correo si el evento lo incluye en el catálogo y la cuenta permite ese canal. Algunos avisos de seguridad y cuenta son obligatorios: se envían aunque **Correo** o su grupo estén desactivados. Su pie indica que no puedes dejar de recibirlos.

<figure class="help-screenshot"><a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp" alt="Comprobación del correo: canal Correo, interruptores de grupos de eventos, bandeja de dosya y búsqueda en el buzón del destinatario." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La comprobación combina los canales de envío y los grupos compatibles con un evento seguro, su fila en dosya y el buzón actual de la cuenta. <a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Notificaciones → Canales de envío** y comprueba que **Correo** esté activado para el correo ordinario.
2. Busca el grupo del evento bajo los canales y actívalo. Una opción anidada solo surte efecto si su grupo está activado. Los grupos con **Siempre activo** no pueden desactivarse. Una nota identifica los que incluyen algunos eventos obligatorios.
3. Genera un evento seguro cuyos canales documentados incluyan el correo. No lo pruebes con un evento solo de notificaciones push del navegador o solo de la aplicación.
4. Revisa el buzón de la dirección de **Perfil → Identidad**. Busca en correo no deseado, promociones y cuarentena, y revisa las reglas de correo de tu organización. Los correos del catálogo usan el asunto del evento y el diseño de notificaciones de dosya.
5. Compara el aviso de dosya con el correo. Cada envío se intenta por separado. Puede haber una fila en la bandeja aunque el proveedor rechace o retrase el correo.
6. Si un aviso de seguridad obligatorio aparece en dosya pero no en el correo, anota la hora del evento, la dirección de la cuenta y el título de la notificación antes de contactar con soporte.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Página Identidad de dosya con la dirección de correo de la cuenta que debe recibir una notificación activada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa el correo que aparece en **Identidad** al buscar el asunto del evento en el buzón, correo no deseado, cuarentena y reglas de tu organización. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los interruptores se guardan al instante. Si no se pueden guardar, vuelven a su posición anterior y aparece **No se pudo guardar.** con el error del servidor o **No se pudo guardar tu preferencia de canal.**

## Resultado esperado

Un evento con correo llega a la dirección actual de la cuenta si su canal y grupo ordinarios están activados. Los avisos de seguridad o cuenta obligatorios pueden llegar aunque estén desactivados y no tienen enlace de baja. dosya no muestra al destinatario un acuse de entrega. Comprueba la bandeja de dosya y busca el mensaje en tu buzón.

## Guías relacionadas

- [Configura las preferencias de notificaciones](/account/notification-preferences)
- [Resuelve problemas con las notificaciones](/troubleshooting/notifications)
