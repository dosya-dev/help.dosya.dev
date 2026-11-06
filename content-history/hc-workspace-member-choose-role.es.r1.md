---
{
  "articleId": "hc-workspace-member-choose-role",
  "locale": "es",
  "revision": 1,
  "title": "Elige un rol del espacio de trabajo antes de invitar a alguien",
  "summary": "Elige un rol integrado o personalizado antes de invitar, respeta los permisos de quien invita y prueba el acceso mínimo necesario para el trabajo.",
  "category": "workspaces",
  "articleSlug": "workspace-member-choose-role",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/invite/[token].ts y apps/api/src/lib/role-rank.ts. No se creó ninguna invitación en producción.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "elegir rol de miembro del espacio de trabajo",
    "ciclo de vida de los miembros del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "15673f53a307bd8f9011b34cd12dbc8cb5a7e34bb2b01d1ffe4bb5ca907faf26"
}
---
El rol guardado en la invitación se convierte en el conjunto de permisos del nuevo miembro cuando la acepta. Elige por los permisos que concede. El nombre de un rol personalizado no aporta por sí solo ninguna garantía de seguridad.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" alt="Elección de rol en cuatro pasos: necesidades, revisión de permisos y restricciones, correo exacto y comprobaciones definitivas en Pending invites y Team." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba el rol personalizado en **Invitaciones pendientes** y **Equipo**. La página pública de aceptación puede mostrar **Member** aunque aplique el rol personalizado guardado. <a class="workflow-map-full" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Tu cuenta necesita **Invitar miembros**. Solo puedes ofrecer roles cuyos permisos activados estén incluidos en los tuyos.
- No se puede asignar **Propietario** mediante una invitación. La propiedad se transfiere por otro procedimiento.
- Una invitación directa por correo dura siete días y está vinculada a su dirección destinataria.

## Pasos

1. Enumera las páginas, acciones con archivos, tareas de equipo y accesos por protocolo que necesita la persona.
2. Abre **Ver permisos del rol** para cada rol candidato. Revisa los 36 interruptores y las restricciones de IP, horario activo o uso.
3. Elige el rol más limitado que permita el trabajo. El acceso a páginas y los permisos de acciones son distintos.
4. Abre **Equipo → Invitar al espacio de trabajo → Invitación por correo** y añade la dirección exacta del destinatario.
5. Elige el valor revisado en **Rol** y selecciona **Invitar**.
6. Confirma **Invitaciones enviadas**, comprueba el rol exacto en la nueva fila de **Invitaciones pendientes** y, tras la aceptación, verifica el rol del miembro en **Equipo**.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referencia de «Elige un rol antes de invitar»: equipo del espacio de trabajo de dosya con miembros, roles y estados de invitación." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Elige un rol del espacio de trabajo antes de invitar a alguien»: vista del equipo de dosya con miembros, roles y estados de invitación. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites de los roles

El rol integrado **Lector** se orienta a la lectura, **Miembro** al trabajo habitual con archivos y **Administrador** a gestionar miembros y contenido del espacio de trabajo. Comprueba los permisos reales. Los roles personalizados pueden combinar las entradas del registro sin superar los permisos que puede conceder quien los crea.

El destinatario no puede cambiar el rol al aceptar. La respuesta GET de la página pública muestra **Member** para cualquier rol personalizado, aunque la solicitud POST de aceptación aplica el ID guardado. Comprueba el rol en **Invitaciones pendientes** antes de aceptar y en la fila del miembro de **Equipo** después. Si la fila pendiente es incorrecta, revócala y crea otra invitación. El reenvío conserva el rol original.

## Resultado esperado

La invitación pendiente y la fila del miembro en **Equipo** muestran el rol previsto, sus permisos no superan los de quien invita y el miembro puede trabajar sin acceso administrativo ajeno a su tarea.

## Solución de problemas

**You don’t have permission to invite this role.** Elige un rol con permisos incluidos en los tuyos o pide ayuda a un administrador con más permisos.

**Invalid role.** Recarga **Equipo**. El rol personalizado puede haberse eliminado o pertenecer a otro espacio de trabajo.

**An invite is already pending for this email.** Revisa esa fila y reenvíala o revócala, sin duplicarla.

**La página de aceptación muestra Member para un rol personalizado.** Es una limitación del GET público. Acepta solo tras revisar **Invitaciones pendientes** y confirma el rol guardado en **Equipo**.

## Guías relacionadas

- [Invita a un miembro del equipo](/workspaces/invite-team)
- [Quita a un miembro](/workspaces/member-removal)
