---
{
  "articleId": "hc-workspace-invite-revoke-stale",
  "locale": "es",
  "revision": 1,
  "title": "Revoca una invitación al espacio de trabajo que ya no sea necesaria",
  "summary": "Revoca una invitación pendiente por correo, comprueba que su URL indica que se ha revocado y entiende qué notificaciones y pertenencias no cambian.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-revoke-stale",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/revoke.ts, apps/api/src/pages/api/invite/[token].ts y packages/test-harness/tests/team.int.test.ts. No se revocó ninguna invitación en producción.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "revocar invitación antigua al espacio de trabajo",
    "seguridad de las invitaciones al espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c5796e2778a68c75863088887866adb1f3122cfde490f71d4eb8354bdeb8bc3"
}
---
La revocación invalida de inmediato una invitación pendiente por correo. No elimina a un miembro que ya la haya aceptado. Si la persona ya se ha unido, sigue el procedimiento para quitar miembros.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" alt="Esquema de revocación en cuatro pasos: identificación de la fila, confirmación, aviso Invite revoked y respuesta de revocación de la URL antigua." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revoca la invitación pendiente exacta y confirma que su antigua URL devuelve This invite has been revoked. <a class="workflow-map-full" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- El rol con el que actúas necesita **Invitar miembros** en el espacio de trabajo de la invitación.
- Guarda la URL antigua solo si necesitas una prueba controlada tras revocarla. Trátala como una credencial hasta que la acción se complete.
- Confirma que la persona aún no la ha aceptado.

## Pasos

1. Abre **Equipo** en el espacio de trabajo indicado en la invitación.
2. En **Invitaciones pendientes**, coteja el correo del destinatario, el rol, quién lo invitó y el tiempo hasta la caducidad.
3. Selecciona **Revocar** en esa fila y relee la dirección en **Revocar invitación**.
4. Confirma **Revocar** y espera a **Invitación revocada — La invitación ya no es válida.**
5. Comprueba que la fila desaparece de **Invitaciones pendientes** al recargarse los datos del equipo.
6. Abre la URL guardada en una sesión privada y confirma que devuelve **This invite has been revoked** en lugar de la pantalla para unirse.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Referencia de «Revoca una invitación al espacio de trabajo que ya no sea necesaria»: lista de invitaciones de dosya con destinatario, rol y controles." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Revoca una invitación al espacio de trabajo que ya no sea necesaria»: lista de invitaciones pendientes de dosya con destinatario, rol y controles. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Efectos y reversibilidad

La API guarda la fecha y hora de revocación. Las consultas posteriores de la invitación devuelven HTTP 410. Si existe una cuenta de dosya con el correo invitado, recibe un aviso de revocación en la aplicación. Las direcciones sin cuenta no reciben otro correo.

Una vez revocada, la invitación no se puede restaurar. Una invitación posterior a esa dirección recibe un identificador, un token y un rol nuevos, y caduca a los siete días. La pertenencia existente no se ve afectada.

## Resultado esperado

La fila antigua ya no aparece, su URL se rechaza por estar revocada y ningún miembro que ya haya aceptado pierde acceso al espacio de trabajo como efecto secundario.

## Solución de problemas

**Already revoked.** Recarga **Equipo**. Otro administrador ha completado la acción.

**Invite not found.** El registro se ha sustituido o eliminado, o pertenece a otro espacio de trabajo.

**La persona sigue apareciendo en Miembros.** Ya había aceptado la invitación. Revisa sus enlaces para compartir y solicitudes de archivos activos antes de usar el control para quitar miembros.

## Guías relacionadas

- [Revisa las invitaciones pendientes](/workspaces/workspace-pending-invites)
- [Usa enlaces de invitación](/workspaces/invite-links)
