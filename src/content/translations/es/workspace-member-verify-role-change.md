---
{
  "articleId": "hc-workspace-member-verify-role-change",
  "locale": "es",
  "revision": 1,
  "title": "Revisa el acceso tras cambiar el rol de un miembro",
  "summary": "Revisa el acceso efectivo de un miembro tras cambiar su rol, ten en cuenta el plazo de la caché de permisos y comprueba las capacidades conservadas y retiradas.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-role-change",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/team/role-copy.ts y packages/test-harness/tests/roles-enforcement.int.test.ts. No se cambiaron roles en producción.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "comprobar cambio de rol de miembro del espacio de trabajo",
    "ciclo de pertenencia del miembro del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "6c4936f8c3a9388a47c81990b87efd638d34130319980662f353dd0a5dfb7fae"
}
---
Al cambiar un rol correctamente se actualiza la pertenencia de inmediato, se conserva su carpeta de referencia y se envía a la persona afectada un aviso con el rol anterior, el nuevo y los permisos perdidos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" alt="Cambio de rol en cuatro pasos: rol guardado, límite de carpeta conservado, actualización de caché de un minuto y una acción recién retirada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba que cambiar solo el rol conserve el alcance. Espera a que se propaguen los cambios y anota una denegación exacta del permiso retirado. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Obtén el rol anterior, el nuevo y la lista de permisos que deban añadirse o retirarse.
- Usa una sesión de miembro controlada. No deduzcas el acceso solo por los elementos de navegación visibles.
- Espera unos 60 segundos a que se actualicen las cachés distribuidas de permisos y pertenencia.

## Pasos

1. Abre **Equipo** y comprueba que la fila del miembro muestre el nuevo rol previsto.
2. Bajo el rol, comprueba que siga **Todo el espacio de trabajo** o la carpeta existente. Actualizar solo el rol no debe borrar ese dato.
3. Pide al miembro que abra el aviso de cambio de rol y compare el rol anterior, el nuevo y el resumen del acceso perdido con el cambio previsto.
4. Espera hasta un minuto y recarga todas las pestañas abiertas de dosya o reconecta el cliente de protocolo que pruebes.
5. Realiza una acción que se acabe de permitir o cuyo permiso se haya conservado a propósito. Usa un archivo o enlace de prueba si tiene efectos secundarios.
6. Intenta una acción cuyo permiso deba haberse retirado. Anota el control ausente o el rechazo exacto en vez de reintentar acciones destructivas.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referencia del acceso tras cambiar un rol: vista del equipo del espacio de trabajo de dosya con miembros, roles y estados de invitación." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia del acceso tras cambiar un rol: vista del equipo del espacio de trabajo de dosya con miembros, roles y estados de invitación. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Interpreta el resultado

El nombre del rol no demuestra una capacidad. La API consulta los permisos reales. Los rangos de IP, horario activo, límites de uso y restricción a una carpeta pueden limitarla más. Los permisos de página controlan la entrada por separado de los de acción.

Otro gestor autorizado puede revertir el rol después, pero las acciones realizadas mientras estuvo activo un rol más amplio no se deshacen automáticamente.

## Resultado esperado

La fila de Equipo, el aviso y las pruebas con la sesión del miembro coinciden: se permiten las acciones previstas, se rechazan las retiradas y se mantiene el límite de carpeta anterior.

## Resolución de problemas

**Se sigue rechazando una acción permitida.** Revisa el permiso de página, la carpeta de referencia, las condiciones del rol y los límites de uso antes de volver a editar permisos.

**Una acción retirada sigue funcionando.** Espera a que se actualicen las cachés, recarga o reconecta y comprueba que la solicitud use el espacio de trabajo previsto.

**El miembro no puede recuperar el acceso.** No puede cambiar su propio rol. Otro gestor debe asignarle un rol permitido distinto.

## Guías relacionadas

- [Invita a un miembro del equipo](/workspaces/invite-team)
- [Quita a un miembro](/workspaces/member-removal)
