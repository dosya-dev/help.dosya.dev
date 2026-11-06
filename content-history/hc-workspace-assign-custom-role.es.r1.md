---
{
  "articleId": "hc-workspace-assign-custom-role",
  "locale": "es",
  "revision": 1,
  "title": "Asigna un rol personalizado a un miembro del espacio de trabajo",
  "summary": "Asigna un rol personalizado existente a otro miembro del espacio de trabajo, respeta el límite de permisos y comprueba el acceso tras actualizarse las cachés.",
  "category": "workspaces",
  "articleSlug": "workspace-assign-custom-role",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/teams.tsx, apps/web/src/lib/role-grant.ts, apps/api/src/pages/api/team/members/[id].ts y packages/test-harness/tests/roles-enforcement.int.test.ts. No se cambió ningún miembro en producción.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "asignar rol personalizado del espacio de trabajo",
    "roles personalizados del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "d76ebfc99d27bf174ae1a9bc334750068a738d4526dd2180ec3e811ac0ca42ab"
}
---
Asignar un rol personalizado sustituye los permisos del miembro y conserva cualquier límite de carpeta existente. Necesitas **Gestionar roles** y todos los permisos que conceda el nuevo rol.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" alt="Asignación de rol personalizado en cuatro pasos: miembro apto, revisión de permisos y condiciones, aviso de rol actualizado y prueba en su sesión de una tarea permitida y otra sin el permiso necesario." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Asigna solo roles que respeten el límite de permisos del editor. Desde la sesión del miembro, prueba una operación permitida y otra para la que hayas decidido no conceder permiso. <a class="workflow-map-full" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre **Equipo** en el espacio de trabajo previsto e identifica al miembro por nombre y correo.
- Revisa antes el rol personalizado en **Roles existentes**. El nombre por sí solo no describe sus permisos.
- Asegúrate de que otra persona de confianza conserve **Gestionar roles** si la asignación retira acceso administrativo.

## Pasos

1. Busca a la persona en **Miembros** y comprueba que no sea el propietario actual ni la fila marcada **tú**.
2. Revisa los permisos, condiciones de acceso y límites de uso del rol en **Ver permisos del rol**.
3. Abre **Rol de _nombre del miembro_** y elige el rol personalizado. No están disponibles los que concedan más permisos de los que tienes.
4. Espera **Rol actualizado**, que confirma que el miembro indicado tiene el rol elegido.
5. Pide al miembro que recargue dosya. Las cachés distribuidas de pertenencia y permisos pueden tardar unos 60 segundos en actualizarse.
6. En su sesión, realiza una tarea permitida e intenta otra para la que hayas decidido no conceder permiso, sin usar datos reales de clientes.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referencia de la asignación de un rol personalizado a un miembro: editor de dosya con los permisos del espacio de trabajo antes de asignarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de la asignación de un rol personalizado a un miembro: editor de dosya con los permisos del espacio de trabajo antes de asignarlo. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Efectos de la asignación

El cambio de rol no puede asignar **Propietario**, modificar tu propia fila ni degradar al propietario actual. La propiedad se cambia con su control de transferencia aparte. Actualizar solo el rol conserva **Limitar a una carpeta**, por lo que se aplican juntos los permisos y la rama de carpetas.

El miembro afectado recibe un aviso con el rol anterior, el nuevo y los permisos perdidos. Otro gestor que siga cumpliendo el mismo límite de concesión de permisos puede revertirlo.

## Resultado esperado

La fila de Equipo muestra el rol personalizado y conserva el límite de carpeta previo. Los controles permitidos funcionan y la operación cuyo permiso se decidió no conceder no está disponible o se rechaza.

## Resolución de problemas

**You don’t have permission to manage this member.** Tu rol no tiene **Gestionar roles**.

**You don’t have permission to assign this role.** Algún permiso activo supera los tuyos. Usa un rol más limitado o pide ayuda al propietario.

**El acceso anterior sigue funcionando.** Espera un minuto aproximadamente, recarga la sesión del miembro y repite la comprobación controlada.

## Guías relacionadas

- [Entiende los roles](/workspaces/roles)
- [Cambia el rol de un miembro](/workspaces/workspace-change-role)
