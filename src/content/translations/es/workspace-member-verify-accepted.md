---
{
  "articleId": "hc-workspace-member-verify-accepted",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba la incorporación de un nuevo miembro al espacio de trabajo",
  "summary": "Confirma que la invitación crea una pertenencia activa al espacio de trabajo, comprueba el rol y el alcance de carpetas y prueba el acceso en la sesión del destinatario.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-accepted",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/web/src/pages/teams.tsx, apps/api/src/pages/api/invite/[token].ts, apps/api/src/pages/api/team.ts, apps/api/src/lib/notifications/catalog.ts y packages/test-harness/tests/team.int.test.ts. Ninguna cuenta de producción se unió a un espacio de trabajo.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "comprobar miembro incorporado al espacio de trabajo",
    "ciclo de vida de los miembros del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "bb6b2c246fd0b3f4aa13369abdedbf0d8e2e959f5c064c5df324a5f799545747"
}
---
Solo puede aceptar la cuenta que haya iniciado sesión y cuyo correo coincida con la invitación. El servidor crea la pertenencia y marca la invitación como aceptada en la misma operación. Después redirige al panel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" alt="Esquema en cuatro pasos: recuentos antes de aceptar, retirada de la fila pendiente, fila completa del miembro y pruebas de acceso permitido y denegado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma la aceptación en **Equipo** y en la sesión del destinatario. Que desaparezca la fila pendiente no demuestra por sí solo los permisos efectivos. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Pide al destinatario el correo de la cuenta que ha usado, sin solicitar sus credenciales.
- Anota el espacio de trabajo, el rol y cualquier límite de carpetas previsto.
- Para consultar Equipo necesitas **Acceder a Equipo** y **Ver miembros del equipo**.

## Pasos

1. Abre **Equipo** en el espacio de trabajo de la invitación y anota los recuentos de **Miembros** y **Invitaciones pendientes**.
2. Pide al destinatario que abra la invitación con la sesión iniciada en la cuenta de la dirección exacta invitada y seleccione el control para aceptar.
3. Recarga **Equipo** y comprueba que el correo ya no aparece en **Invitaciones pendientes**.
4. Busca al miembro en **Miembros**. Confirma su nombre, correo, rol y la etiqueta **Todo el espacio de trabajo** o de carpeta.
5. Abre su perfil y revisa **Se unió** y **Última actividad**. Es normal ver **Aún no hay actividad** antes de su primera acción registrada.
6. En la sesión del destinatario, recarga el cliente y prueba una acción permitida y otra denegada.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referencia de «Comprueba al nuevo miembro»: equipo del espacio de trabajo de dosya con miembros, roles y estados de invitación." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Comprueba la incorporación de un nuevo miembro al espacio de trabajo»: vista del equipo de dosya con miembros, roles y estados de invitación. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cambia al aceptar

Una aceptación válida crea un registro de pertenencia, marca la invitación como aceptada, registra `member_joined` y redirige a `/dashboard`. Los propietarios y administradores reciben un aviso con la persona, el espacio de trabajo, el rol y un resumen de permisos.

Una política de dominios o el límite de miembros del espacio de trabajo pueden impedir la incorporación sin consumir la invitación. Si la persona ya era miembro, dosya marca la invitación como aceptada y redirige sin duplicar la pertenencia.

## Resultado esperado

**Equipo** muestra un miembro activo con el rol y el alcance previstos. La fila pendiente ha desaparecido y las pruebas de acceso permitido y denegado coinciden con la configuración efectiva.

## Solución de problemas

**This invite was sent to … You’re logged in as ….** Cierra sesión y usa la cuenta destinataria. La invitación no se puede reasignar.

**This invite has expired, been revoked, or already been accepted.** Pide a quien invita que revise **Equipo** antes de emitir otra invitación.

**La fila aparece, pero el acceso no se ha actualizado.** Espera unos 60 segundos, recarga y repite la prueba antes de cambiar el rol.

## Guías relacionadas

- [Invita a un miembro del equipo](/workspaces/invite-team)
- [Quita a un miembro](/workspaces/member-removal)
