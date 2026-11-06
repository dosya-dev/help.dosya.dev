---
{
  "articleId": "hc-notifications-delivery-channels",
  "locale": "es",
  "revision": 1,
  "title": "Elige los canales de notificaciones",
  "summary": "Configura por separado la entrega en la app, por correo y mediante push. Conoce qué ajustes afectan a la cuenta o al dispositivo y evita desactivar todas las vías.",
  "category": "account",
  "articleSlug": "notifications-delivery-channels",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local de código el 14/10/2026 en apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/groups.ts, apps/mobile/src/notifications/push.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts y pruebas de controles de entrega. No se probó la entrega en producción.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "canales de entrega de notificaciones",
    "Ajustes de entrega de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c349c355d196b572c4d862da583ed06119bbf9e2fa0c200b09f81c2faf3bbda7"
}
---
dosya ofrece tres canales de la cuenta: **En la app**, **Correo** y **Notificaciones push** en el móvil (**Notificaciones del navegador** en la web). Cada vía tiene su interruptor general.

<figure class="help-screenshot"><a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp" alt="Entrega por En la app, Correo, push móvil y del navegador, con sus capas de permisos independientes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Configura primero las vías de la cuenta y concede después el permiso push del dispositivo o navegador. <a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre los ajustes de notificaciones y espera a que carguen los valores actuales del servidor.
2. Usa **En la app** para controlar si se ve la bandeja. El móvil advierte **Si desactivas la entrega en la bandeja de entrada, no recibirás ninguna notificación, ni siquiera por correo o mediante notificaciones push.** El código tiene un efecto más limitado: Correo y push se deciden aparte y pueden llegar si sus interruptores y su grupo lo permiten.
3. Configura **Correo** para mensajes al correo de la cuenta. Los obligatorios pueden enviarse aunque desactives ese interruptor.
4. Configura **Notificaciones push** en el móvil. El valor de la cuenta se aplica a la lógica de entrega. Activarlo también registra este dispositivo tras el permiso del sistema. En la web, usa **Notificaciones del navegador** y **Activar notificaciones del navegador** para la suscripción de ese navegador.
5. Recarga la página o pantalla y confirma que conserva los valores del servidor antes de probar un evento.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil de dosya: referencia para las preferencias de los canales En la app, Correo y push." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Los ajustes de los interruptores generales pertenecen a la cuenta, aunque el permiso push sea de un dispositivo o navegador. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los canales están activados por defecto si nunca guardaste una elección. Cada grupo de eventos tiene valores iniciales por canal: todos están activos en la app, pero solo algunos por correo o push. Una elección guardada del grupo prevalece, salvo entradas obligatorias y las dos opciones explícitas de archivos.

Los ajustes push no sustituyen al permiso del sistema o del navegador. Desactivar push móvil intenta quitar el registro del dispositivo. Otro dispositivo ya registrado puede seguir recibiendo push de la cuenta cuando el canal vuelva a estar activo.

## Resultado esperado

Las notificaciones opcionales nuevas solo usan la combinación de vías activadas que permita su grupo de eventos. La bandeja, el correo y los avisos del dispositivo o navegador pueden diferir sin que haya archivos de la nube duplicados o perdidos.

## Solución de problemas

**La bandeja dejó de recibir avisos, pero llegaron por correo o push.** Coincide con el servidor, aunque el aviso móvil diga lo contrario. Activa En la app para volver a mostrar las filas que correspondan.

**Se denegó el permiso del navegador.** La web muestra **Permiso denegado** y **Permite las notificaciones en los ajustes de tu navegador**. Si el navegador no es compatible, muestra **No compatible** y **Este navegador no puede recibir notificaciones web**.

**Push móvil está activo, pero no avisa.** Revisa el permiso del sistema y el registro en un dispositivo físico. El canal guardado de la cuenta no crea por sí solo un token de plataforma.

## Guías relacionadas

- [Elige las vías de entrega de la cuenta](/account/notification-preferences)
- [Revisa las notificaciones de seguridad](/account/security-notifications)
