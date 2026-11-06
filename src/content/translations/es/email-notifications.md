---
{
  "articleId": "hc-email-notifications",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona las notificaciones por correo",
  "summary": "Configura el canal Correo y los grupos de eventos. Conoce qué avisos siguen siendo obligatorios y diagnostica el envío sin exponer datos de archivos ni secretos.",
  "category": "account",
  "articleSlug": "email-notifications",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 2026-10-14 con apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/notify.ts y apps/api/src/lib/email/notification-template.ts. No se generaron correos reales, no se editaron ajustes de cuenta ni se contactó con servicios de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-profile-settings"
  ],
  "keywords": [
    "notificaciones por correo",
    "correo de notificación",
    "aviso que no llega",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a42760394571bcb8c0b345504e682404402cd244484b1aad00be651d3b1d537"
}
---
Las notificaciones por correo de dosya usan la dirección de la cuenta conectada. El envío depende de los canales compatibles con el evento, la preferencia de su grupo y el interruptor general **Correo**. La entrega no está garantizada. La bandeja de dosya es la referencia para revisar la actividad y el acceso actuales de la cuenta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/email-notifications-workflow-map-2026-10-14.webp" alt="Avisos por correo: dirección de cuenta, canal y evento compatibles y comprobación del buzón." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba primero la dirección de la cuenta. Ajusta el canal **Correo** y el grupo del evento antes de probar la entrega. <a class="workflow-map-full" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué se puede enviar por correo

En una cuenta nueva sin preferencias guardadas, el correo está activado para **Security and sign-in**, **Account**, **Team and permissions**, **Billing and storage**, **File requests**, **Sync and backup**, **Support and legal** y **System**. Está desactivado para **File activity**, **Share links**, **Comments**, **Imports and transfers**, **Integrations and API** y **Product updates**. El catálogo sigue determinando qué eventos pueden enviarse: activar un grupo no añade correo a un evento que no tenga versión por correo.

Los ajustes guardan un interruptor cada vez. No hay botón de envío de prueba. Cambiar expresamente un grupo guarda una preferencia para la cuenta. La fila **Correo** sigue siendo un control general aparte.

Algunos mensajes de seguridad, cuenta, facturación, asuntos legales y servicio son obligatorios. Ignoran la preferencia del grupo y el interruptor general Correo. Su pie indica que se envían independientemente de los ajustes y omite el enlace de baja. Los avisos normales incluyen un enlace de ajustes a dosya cuando hay un destino de baja disponible.

## Pasos

1. Abre **Perfil** y comprueba el correo de la cuenta. Si es incorrecto, corrige la identidad antes de probar los avisos.
2. Ve a **Perfil → Notificaciones** y activa **Correo** en **Canales de envío**.
3. Activa el grupo del evento que necesitas. Lee cualquier nota de envío obligatorio junto al grupo.
4. Provoca una vez un evento compatible de bajo riesgo. Evita nombres de archivo confidenciales o datos personales en comentarios o solicitudes de prueba.
5. Revisa la bandeja principal, el correo no deseado, las reglas, las cuarentenas y los destinos de reenvío de esa dirección.
6. Compara asunto y acción con el evento de dosya. Abre la web directamente si el mensaje trata de permisos, facturación o un archivo compartido.
7. Recarga los ajustes de notificaciones para comprobar que se guardaron el canal y el grupo.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Datos de identidad del perfil para confirmar el correo de destino de los mensajes de dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La dirección del perfil identifica el buzón que recibe las notificaciones de cuenta del catálogo. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si no llega el correo

Si el interruptor Correo vuelve de inmediato a su estado anterior, aparece **No se pudo guardar.** y «No se pudo guardar tu preferencia de canal.». Recupera la conexión y reintenta. Si el ajuste se conserva, comprueba que el evento admita correo, su grupo esté activado y los filtros del buzón no lo hayan desviado. Que exista un aviso en dosya no demuestra que el envío independiente por correo funcionase.

No reenvíes un aviso sensible para sustituir el uso compartido en dosya. El estado del archivo, rol, enlace o facturación puede cambiar después de enviar el mensaje.

## Resultado esperado

Los ajustes elegidos para Correo y el grupo se conservan al recargar. Un evento de prueba compatible llega al buzón con contenido y acción correspondientes a la actividad de dosya. Los avisos obligatorios pueden seguir llegando aunque desactives el correo opcional.

## Guías relacionadas

- [Configura las preferencias de notificaciones](/account/notification-preferences)
- [Abre la bandeja de notificaciones de dosya](/account/notifications-open-inbox)
- [Actualiza los ajustes del perfil](/account/profile-settings)
