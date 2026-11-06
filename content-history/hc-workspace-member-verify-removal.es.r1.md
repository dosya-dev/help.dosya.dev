---
{
  "articleId": "hc-workspace-member-verify-removal",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba la retirada de acceso de un antiguo miembro",
  "summary": "Comprueba que un antiguo miembro haya perdido el acceso al espacio de trabajo, revisa los enlaces que siguen activos y los efectos irreversibles en la pertenencia y las solicitudes.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-removal",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/upload-request/departure.ts y packages/test-harness/tests/team.int.test.ts. No se quitó a ningún miembro en producción.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "comprobar baja de miembro del espacio de trabajo",
    "ciclo de pertenencia de un miembro del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "64fef70408fb546522ac776dbe382fc7ee55df60a40fc2c8007432bc29658920"
}
---
Al quitar a un miembro se elimina su pertenencia y se invalida su caché. Sus enlaces para compartir siguen activos. Los favoritos, grupos y solicitudes de archivos abiertas se limpian por separado sin garantía de éxito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" alt="Mapa de baja en cuatro pasos: miembro no propietario, enlaces y solicitudes restantes, confirmación, sesión sin acceso y comprobación de limpieza." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La baja pone fin a la pertenencia de inmediato. Comprueba la limpieza de solicitudes de archivos, que puede fallar, y revoca aparte las URL de solicitudes o enlaces para compartir que sigan activas. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Necesitas **Gestionar roles** para quitar a otra persona. Un miembro puede darse de baja a sí mismo.
- No se puede quitar al propietario actual sin transferir antes la propiedad.
- Anota los enlaces para compartir y las solicitudes de archivos importantes. Eliminar la pertenencia no es reversible.

## Pasos

1. Abre **Equipo**, identifica a la persona por nombre y correo y comprueba que no sea el propietario.
2. Revisa sus enlaces para compartir activos y solicitudes de archivos abiertas antes de quitarla.
3. Pulsa el botón de baja y relee el nombre en el diálogo **Quitar miembro**.
4. Confirma con **Quitar** y espera **Miembro quitado — Ya no tiene acceso a este espacio de trabajo.**
5. Recarga Equipo y comprueba que no aparezca en **Miembros** y que los administradores pertinentes reciban la actividad o el aviso de baja.
6. En la sesión del antiguo miembro, comprueba que no pueda acceder al espacio de trabajo. Verifica que se hayan revocado sus solicitudes de archivos y revoca manualmente toda URL de solicitud o enlace para compartir restante.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referencia de la baja de un antiguo miembro: vista del equipo del espacio de trabajo de dosya con miembros, roles y estados de invitación." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de la baja de un antiguo miembro: vista del equipo del espacio de trabajo de dosya con miembros, roles y estados de invitación. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Efectos permanentes y elementos que se conservan

La pertenencia se elimina de inmediato y no se puede restaurar. Para volver hay que aceptar una nueva invitación o unirse mediante un enlace. Después se limpian los favoritos, grupos de carpetas y solicitudes de archivos de esa persona. Los errores de limpieza se omiten porque la baja ya es definitiva. Un administrador debe comprobar que no quede ninguna solicitud abierta.

Los archivos existentes siguen en el espacio de trabajo. Los enlaces para compartir de la persona siguen activos y el aviso a administradores indica cuántos hay. Darla de baja no revoca esos enlaces.

## Resultado esperado

La persona ya no aparece en Equipo ni puede reabrir el espacio de trabajo. Se revisa y revoca cada solicitud de archivos restante y se documentan los enlaces para compartir que se conservan a propósito.

## Resolución de problemas

**Cannot remove the workspace owner. Transfer ownership first.** Completa la transferencia de propiedad antes de reintentarlo.

**You don’t have permission to remove members.** Pide ayuda a alguien con **Gestionar roles**.

**Una URL pública sigue abriéndose.** La baja conserva los enlaces para compartir. Revoca el enlace concreto desde Compartido si quieres impedir que se siga accediendo.

**Una solicitud del antiguo miembro sigue aceptando subidas.** La limpieza tras la baja puede fallar. Abre **Solicitudes de archivos**, identifica los registros creados por esa cuenta y revoca cada URL restante.

## Guías relacionadas

- [Invita a un miembro del equipo](/workspaces/invite-team)
- [Quita a un miembro](/workspaces/member-removal)
