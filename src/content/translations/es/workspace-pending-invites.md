---
{
  "articleId": "hc-workspace-pending-invites",
  "locale": "es",
  "revision": 1,
  "title": "Revisa las invitaciones pendientes al espacio de trabajo",
  "summary": "Revisa el destinatario, quién invita, el rol y la caducidad de las invitaciones activas al espacio de trabajo. Reenvía, copia o revoca sin duplicarlas.",
  "category": "workspaces",
  "articleSlug": "workspace-pending-invites",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en código local el 14/10/2026: interfaz Equipo y punto de conexión de listado, controladores de creación, reenvío, revocación y aceptación, lógica del límite de miembros del espacio de trabajo y pruebas de invitaciones. No se consultaron invitaciones de producción.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "invitaciones pendientes al espacio de trabajo",
    "revisar invitaciones al equipo",
    "revocar invitación al espacio de trabajo",
    "miembros del almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "2cc886f78f3ee8286164c0d8e7163147335e5fd15c606a23ac60a51fc2bc1d6e"
}
---
La sección **Invitaciones pendientes** reúne las invitaciones por correo que requieren atención. Solo contiene registros sin aceptar, revocar ni caducar. Úsala para entregar un enlace no recibido, retirar un acceso incorrecto o decidir cuándo hace falta otra invitación.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" alt="Revisión de invitaciones pendientes al espacio de trabajo: destinatario, quién invita, rol, caducidad y decisión de copiar, reenviar o revocar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cada fila activa permite decidir si conservar, entregar, reenviar o cancelar esa invitación por correo concreta. <a class="workflow-map-full" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué contiene la lista

Abre el espacio de trabajo correcto y selecciona **Equipo**. El título **Invitaciones pendientes · N** indica cuántas invitaciones por correo están activas. Cada fila contiene:

- la dirección de correo normalizada del destinatario;
- **Invitado por**, seguido del nombre de quien invita, o **Desconocido** si no está disponible;
- **caduca en**, seguido de días, horas o minutos;
- el rol integrado o personalizado asignado al crearla;
- las acciones **Copiar enlace**, **Reenviar** y **Revocar**.

La página muestra una cuenta atrás hasta la caducidad, no la fecha de envío. Las invitaciones por correo duran siete días. Cuando caducan, la API de Equipo las omite. Al aceptarlas, el destinatario pasa a **Miembros**.

Para ver esta lista necesitas **Acceder a Equipo** y **Ver miembros del equipo**. Enviar, reenviar y revocar requieren por separado **Invitar miembros**. Que un botón esté visible no sustituye la comprobación de permisos del servidor.

## Pasos

1. Confirma el distintivo del espacio de trabajo junto al título **Equipo**.
2. Coteja cada correo de **Invitaciones pendientes** con la persona que debe recibir acceso al espacio de trabajo.
3. Comprueba que el distintivo de rol corresponda al acceso necesario. No se puede editar el rol de una fila pendiente.
4. Lee **Invitado por** y **caduca en** para decidir si el acceso sigue siendo necesario.
5. Si la invitación es correcta, déjala pendiente, usa **Copiar enlace** o selecciona **Reenviar** tras el tiempo de espera de cinco minutos.
6. Si la dirección o el rol son incorrectos, selecciona **Revocar**, revisa **Revocar invitación** y confirma **Revocar**.
7. Usa **Invitar al espacio de trabajo** solo cuando la fila anterior se haya revocado o haya caducado.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Zona Pending invites de Team con destinatarios activos, distintivos de rol, cuenta atrás de caducidad y tres acciones por invitación." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa **Copiar enlace** para entregar la invitación manualmente, **Reenviar** para enviar otro correo y **Revocar** para invalidarla de inmediato. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Elige la acción correcta

**Copiar enlace** copia al portapapeles la misma URL para aceptar la invitación. Cualquiera puede abrirla, pero solo puede aceptarla la cuenta con el correo invitado. Si alguien inicia sesión con otra dirección, un mensaje identifica ambas cuentas y le indica que use la correcta.

**Reenviar** envía de nuevo la invitación existente. Conserva el token, el correo, el rol y la caducidad originales. La misma invitación no se puede enviar por correo más de una vez cada cinco minutos.

**Revocar** registra una fecha y hora de retirada permanente de la invitación. El enlace deja de funcionar al instante y después devuelve **This invite has been revoked**. Si el correo pertenece a una cuenta de dosya, recibe un aviso de retirada en la aplicación. Quien no tiene cuenta no recibe un correo adicional de revocación.

Crear un segundo registro activo para el mismo espacio de trabajo y correo se bloquea con **An invite is already pending for this email**. Invitar a una dirección que ya está en **Miembros** devuelve **This person is already a member**. Las invitaciones caducadas, revocadas o aceptadas se pueden sustituir por otras con un token nuevo cuando la persona ya no sea miembro.

Una fila pendiente no reserva una plaza. Los espacios de trabajo del plan gratuito admiten cinco miembros añadidos, sin contar al propietario. Al aceptar, ese límite se comprueba en una operación atómica. Revisa las invitaciones innecesarias, pero debes cambiar de plan o quitar a un miembro si un destinatario autorizado recibe **Free plan workspaces can have at most 5 members. Upgrade to add more.**

## Resultado esperado

Cada fila pendiente restante tiene un destinatario válido y un rol adecuado. Su plazo está claro y los enlaces no deseados se han revocado antes de aceptarse. Las invitaciones correctas se mantienen sin duplicados.

## Guías relacionadas

- [Roles del espacio de trabajo](/workspaces/roles)
- [Invita a miembros del equipo](/workspaces/invite-team)
