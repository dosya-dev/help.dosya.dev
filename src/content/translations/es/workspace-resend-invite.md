---
{
  "articleId": "hc-workspace-resend-invite",
  "locale": "es",
  "revision": 1,
  "title": "Reenvía una invitación al espacio de trabajo",
  "summary": "Reenvía una invitación activa al espacio de trabajo, conoce el tiempo de espera de cinco minutos y comprueba qué recibe el destinatario sin ampliar la caducidad.",
  "category": "workspaces",
  "articleSlug": "workspace-resend-invite",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión del código el 14/10/2026 de apps/web/src/pages/teams.tsx, las API de Equipo, reenvío y aceptación, apps/api/src/lib/workspace.ts y las pruebas de espera entre reenvíos. Confirmado en local, sin solicitudes en producción ni correos reales.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "reenviar invitación al espacio de trabajo",
    "reenviar invitación al equipo",
    "caducidad de invitación",
    "equipo de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "372a7c941bb7a210d489dfe30e86a6aa392283ae869be78ad5ae2ad5baaf0a0c"
}
---
Reenvía una invitación si el correo y el rol siguen siendo correctos, pero el destinatario no encuentra el primer mensaje. dosya reutiliza la invitación vinculada al mismo correo y conserva su caducidad original. Reenviar es distinto de revocar y crear otra.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" alt="Reenvío de una invitación desde Equipo sin cambiar destinatario, rol, enlace ni caducidad de la invitación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reenviar vuelve a enviar la invitación por correo sin cambiar su destinatario, rol asignado, enlace de aceptación ni plazo. <a class="workflow-map-full" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de reenviar

Abre el espacio de trabajo previsto y elige **Equipo**. Para cargar esta página necesitas **Acceder a Equipo** y **Ver miembros del equipo**. Reenviar requiere **Invitar miembros**. Un rol personalizado puede hacerlo si tiene ese permiso.

La fila de **Invitaciones pendientes** muestra el correo del destinatario, quién lo invitó, la cuenta atrás de caducidad y el rol. No muestra cuándo se envió por última vez. Solo aparecen invitaciones activas. Las aceptadas, revocadas o caducadas se retiran de la lista.

Comprueba el correo y el rol antes de enviar. El destinatario debe iniciar sesión con el mismo correo para aceptar. Si el correo o el rol son incorrectos, pulsa **Revocar** y crea otra invitación, ya que **Reenviar** no permite cambiarlos.

## Pasos

1. En **Equipo**, busca el correo en **Invitaciones pendientes**.
2. Lee el rol y la cuenta atrás **caduca en** de esa fila.
3. Pulsa **Reenviar** una vez. Durante la solicitud, el botón se desactiva y muestra un indicador de carga.
4. Busca el aviso **Invitación reenviada**, que indica que se ha vuelto a enviar la invitación a ese correo.
5. Pide al destinatario que abra el correo de invitación más reciente de dosya y pulse **Accept invitation** antes del plazo indicado.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Fila de invitación pendiente en Equipo con correo, persona que invita, cuenta atrás de caducidad, rol y controles para copiar el enlace, reenviar y revocar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Revisa la fila pendiente antes de pulsar Reenviar. Copiar enlace permite enviar manualmente la misma URL de aceptación. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué recibe el destinatario

dosya envía otra invitación por correo con el nombre del espacio de trabajo, el rol, enlaces para aceptar o rechazar y la caducidad vigente. Si el correo ya pertenece a una cuenta de dosya, su titular también recibió la invitación original en la aplicación con **Accept invitation** y una notificación push si estaba activada.

El reenvío no reinicia los siete días de validez de la primera invitación. También conserva el token y el rol. El tiempo de espera es de cinco minutos entre envíos de la misma invitación, desde el envío original o el último reenvío correcto.

Reenviar no reserva una plaza de miembro. El plan gratuito admite hasta cinco miembros que no sean propietarios. dosya comprueba de nuevo el límite al aceptar. Si el espacio se llena antes, devuelve **Free plan workspaces can have at most 5 members. Upgrade to add more.**

## Si falla el reenvío

- **This invite was just re-sent. Try again in N minutes.** Espera a que pasen los cinco minutos. Pulsar varias veces no acorta el plazo.
- **This invite has expired. Send a new one.** Abre **Invitar al espacio de trabajo**, usa **Invitación por correo** y crea otra. No se puede reactivar el enlace caducado.
- **This invite was already accepted** o **This invite was revoked** indica que ya no se puede reenviar. Recarga **Equipo** para ver la pertenencia y las filas pendientes actuales.
- **You don't have permission to resend invites** indica que tu rol no tiene **Invitar miembros**. Un gestor de roles debe añadirlo o hacer el reenvío.
- **Email is not configured on this server** o **The email could not be sent. Try again later.** No se registró un reenvío correcto. Reinténtalo más tarde o usa **Copiar enlace** para entregar la URL activa por otro medio.

Revocar es inmediato e irreversible. El enlace revocado deja de aceptar usuarios. Si la persona invitada ya tiene cuenta de dosya, recibe un aviso de retirada en la aplicación. Después hace falta una nueva invitación.

## Resultado esperado

El remitente ve **Invitación reenviada**, el destinatario recibe un correo nuevo con la misma invitación pendiente y la fila conserva su rol y cuenta atrás de caducidad originales. El reenvío también se registra como actividad de invitación.

## Guías relacionadas

- [Roles del espacio de trabajo](/workspaces/roles)
- [Invita a miembros del equipo](/workspaces/invite-team)
