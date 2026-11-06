---
{
  "articleId": "hc-notifications-enable-browser-push",
  "locale": "es",
  "revision": 1,
  "title": "Activa las notificaciones push del navegador",
  "summary": "Concede permiso al navegador, registra una suscripción push segura, ajusta los canales de dosya y diagnostica estados de permiso denegado o falta de compatibilidad.",
  "category": "account",
  "articleSlug": "notifications-enable-browser-push",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 2026-10-14 con apps/web/src/pages/profile/notifications.tsx, apps/web/src/lib/web-push.ts, apps/web/public/sw.js, apps/api/src/pages/api/notifications/push/subscribe.ts, apps/api/src/lib/notifications/push.ts y apps/api/src/lib/notifications/logic.ts. No se pidió permiso al navegador ni se creó ninguna suscripción o envío push de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "activar notificaciones push del navegador",
    "ajustes de entrega de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "10d114bf7b91ece70fa4aee9f0aca4787bc9cea11f977077a8c3d4a3b5616030"
}
---
Las notificaciones push requieren dos autorizaciones independientes: permiso del navegador y registro de ese navegador en la cuenta conectada de dosya. La entrega exige además el interruptor general **Notificaciones del navegador**, un grupo de eventos habilitado y una entrada del catálogo compatible con push.

<figure class="help-screenshot"><a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp" alt="Configuración push del navegador: compatibilidad, permiso, registro de la suscripción en dosya y entrega de eventos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El permiso no basta. El registro y las condiciones de envío de dosya también deben seguir activos. <a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos

Usa la web con sesión iniciada en un navegador que admita un script de servicio y **PushManager**. Los scripts de servicio exigen un contexto seguro durante el uso normal. El plan de la cuenta y el rol del espacio de trabajo no afectan al registro.

Si el navegador ya bloqueó las notificaciones de dosya, puede que no vuelva a pedir permiso. Cambia primero el permiso del sitio en los ajustes del navegador y vuelve a la web.

## Pasos

1. Abre **Perfil → Notificaciones** con el navegador y la cuenta que deban recibir avisos.
2. En **Canales de envío**, activa **Notificaciones del navegador**. Controla el envío, pero no crea una suscripción del navegador.
3. Pulsa **Activar notificaciones del navegador**.
4. En la solicitud del navegador, elige **Allow**.
5. Espera a que dosya obtenga su llave de aplicación, cree una suscripción push visible para el usuario y registre el punto de conexión en tu cuenta.
6. Confirma el aviso **Notificaciones del navegador activadas**.
7. Mantén activado el grupo de eventos necesario y provoca un evento inocuo cuya entrada del catálogo admita push.

El registro guarda el punto de conexión, las llaves de cifrado y hasta los primeros 80 caracteres del agente de usuario como nombre del dispositivo. Registrarlo otra vez en la misma cuenta actualiza las llaves y anula una revocación anterior. Si ya pertenece a otra cuenta, se rechaza en lugar de reasignarlo.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad de cuenta de dosya para comprobar que el punto de conexión push del navegador se registra para el usuario previsto." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Los puntos de conexión push pertenecen a un usuario. Cierra sesión si no es la cuenta prevista antes de conceder permiso. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Fallos de permisos y entrega

- **Permiso denegado** con «Permite las notificaciones en los ajustes de tu navegador» indica que el resultado del permiso no fue `granted`.
- **No compatible** con «Este navegador no puede recibir notificaciones web» indica que faltan scripts de servicio o PushManager.
- Un servidor sin llave pública push configurada devuelve **Push not configured**. El registro también puede fallar por campos ausentes, un servidor de punto de conexión no compatible o un punto vinculado a otra cuenta.

dosya envía las notificaciones push con una vigencia de 60 segundos. La entrega no está garantizada. Puedes cerrar la aplicación, pero el servicio push puede agotar ese plazo, al igual que un dispositivo sin conexión. Si el proveedor responde 404 o 410, se revoca la suscripción guardada. Vuelve a activarla para crear o actualizar el registro activo.

Pulsar una notificación del sistema la cierra y activa la primera ventana de dosya abierta para ir a la ruta del evento, o abre una nueva. Si no incluye ruta, abre `/notifications`.

Desactivar **Notificaciones del navegador** detiene los envíos correspondientes sin revocar el permiso del navegador ni dar de baja el punto de conexión. Para quitar el permiso, usa los ajustes del navegador. Puedes volver a concederlo.

## Resultado esperado

El navegador concede acceso a las notificaciones, dosya confirma el registro y un evento de prueba compatible con push genera una notificación del sistema para esta cuenta. Al pulsarla, abre el destino guardado o, si no lo hay, la bandeja de notificaciones.

## Guías relacionadas

- [Configura las preferencias de notificaciones](/account/notification-preferences)
- [Elige qué grupos de eventos te avisan](/account/notifications-event-groups)
- [Revisa las notificaciones de seguridad](/account/security-notifications)
