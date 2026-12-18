---
{
  "articleId": "hc-block-people",
  "locale": "es",
  "revision": 1,
  "title": "Bloquea o desbloquea a alguien",
  "summary": "Deja de ver los comentarios, los enlaces compartidos y las invitaciones a espacios de trabajo de una persona en dosya, y deshazlo más tarde desde Personas bloqueadas.",
  "category": "account",
  "articleSlug": "block-people",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/api/migrations/0542_user_blocks.sql, apps/api/src/lib/blocks.ts, apps/api/src/pages/api/me/blocks.ts, apps/api/src/pages/api/me/blocks/[id].ts, apps/api/src/lib/notifications/notify-event.ts, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/shares/with-me.ts, apps/api/src/pages/api/comments/index.ts, apps/mobile/src/moderation/useBlockPerson.tsx, apps/mobile/app/{blocked-people,comments,notifications}.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/desktop/src/renderer/components/safety/BlockConfirmDialog.tsx, apps/desktop/src/renderer/components/settings/BlockedPeopleSection.tsx, apps/desktop/src/renderer/pages/{ProfilePage,SharedLinksPage,NotificationsPage}.tsx y the mobile and desktop en.json catalogs. La aplicación web no tiene la acción Bloquear ni la página Personas bloqueadas. No se probó en producción.",
  "related": [
    "hc-report-content",
    "hc-invite-team",
    "hc-notification-troubleshoot",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "bloquear a alguien",
    "bloquear a una persona",
    "desbloquear",
    "personas bloqueadas",
    "bloquear al remitente",
    "dejar de recibir invitaciones",
    "ocultar comentarios de alguien",
    "bloquear invitación a un espacio de trabajo"
  ],
  "sourceRevision": 1,
  "sourceHash": "6b5a3bddce45a52ee5a9c8a9b5a381ab249d4da97f93eeed20d973fba5c2dc92"
}
---
Bloquear impide que una persona llegue a ti en dosya. Dejas de ver sus comentarios, los enlaces que comparte contigo y sus invitaciones a espacios de trabajo, y no recibes notificaciones ni correos por lo que haga. No se le avisa. Puedes bloquear y desbloquear en la aplicación del móvil y en la aplicación de escritorio de dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/block-people-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/block-people-help-workflow-2026-12-18.webp" alt="Cuatro paneles: la opción Bloquear en un comentario, el cuadro de confirmación, la lista Personas bloqueadas y el botón Desbloquear." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un bloqueo es unilateral y silencioso, y se deshace desde la lista Personas bloqueadas. <a class="workflow-map-full" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Dónde encontrar Bloquear

- **En un comentario:** en la aplicación del móvil, toca **Más acciones** junto al comentario de otra persona y elige **Bloquear a** seguido de su nombre. En la aplicación de escritorio, usa el icono de bloqueo junto a su comentario en el panel de detalles del archivo.
- **En un enlace compartido:** elige **Bloquear al remitente** en el menú del enlace en **Compartidos conmigo** (móvil), o con el icono de la pestaña **Conmigo** de la página **Compartido** (escritorio).
- **En una invitación a un espacio de trabajo:** selecciona **Bloquear a esta persona** en la invitación, dentro de tus notificaciones.

## Qué cambia un bloqueo

- Sus comentarios desaparecen de los hilos de los archivos para ti, junto con las respuestas que tengan debajo.
- Los enlaces que ha compartido contigo salen de tu lista de compartidos contigo.
- Sus invitaciones a espacios de trabajo dejan de llegarte. Esa persona sigue viendo la invitación como enviada.
- No te llegan las notificaciones ni los correos que generen sus acciones, como subidas o archivos compartidos.

Un bloqueo no expulsa a nadie de un espacio de trabajo del que ambos seáis miembros, y sus archivos siguen visibles en Archivos. Para que lo quiten, pídeselo al propietario o a un administrador del espacio de trabajo. Si algo es dañino, además [denúncialo](/account/report-content).

## Pasos

1. Abre el comentario, el enlace compartido o la invitación de la persona que quieres bloquear.
2. Elige **Bloquear a** seguido de su nombre, **Bloquear al remitente** o **Bloquear a esta persona**.
3. Lee el cuadro de diálogo **¿Lo confirmas?**, que explica que no verás sus comentarios, archivos compartidos ni invitaciones, y selecciona **Bloquear**.
4. Para deshacerlo en el móvil, abre **Ajustes** y selecciona **Personas bloqueadas** en **Preferencias**. En la aplicación de escritorio, selecciona tu nombre en la parte inferior de la barra lateral y abre la pestaña **Personas bloqueadas**.
5. Selecciona **Desbloquear** junto a la persona y confirma con **Desbloquear** en el cuadro de diálogo.
6. Comprueba que aparece el mensaje **Desbloqueado** y que la persona ya no está en la lista.

## Resultado esperado

Tras un bloqueo, la aplicación muestra **Bloqueado** y los comentarios o enlaces de esa persona desaparecen de la pantalla en la que estabas. Tras un desbloqueo, sus comentarios, archivos compartidos e invitaciones vuelven a aparecer. Cuando no hay nadie bloqueado, la lista dice **No hay nadie bloqueado** en el móvil o **No has bloqueado a nadie.** en la aplicación de escritorio.

## Guías relacionadas

- [Denuncia un archivo, un comentario o un enlace compartido](/account/report-content)
- [Invita a otras personas a un espacio de trabajo](/workspaces/invite-team)
- [Abre el hilo de comentarios de un archivo](/files/comments-open-file-thread)
