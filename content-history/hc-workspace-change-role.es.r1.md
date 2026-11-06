---
{
  "articleId": "hc-workspace-change-role",
  "locale": "es",
  "revision": 1,
  "title": "Cambia el rol de un miembro del espacio de trabajo",
  "summary": "Cambia el rol de otro miembro del espacio de trabajo, respeta el límite de permisos y comprueba cuándo se aplican el nuevo acceso y los avisos de cambio.",
  "category": "workspaces",
  "articleSlug": "workspace-change-role",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 14/10/2026 con el selector de rol de Equipo, role-grant, la API de miembros, el catálogo de avisos y las pruebas del límite de permisos y avisos de rol. No se cambió ningún miembro ni espacio de trabajo en producción.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "cambiar rol del espacio de trabajo",
    "cambiar permisos del equipo",
    "rol de acceso del miembro",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 6,
  "sourceHash": "3e292b5eee03108872a239b978c7caddca09924776a400d0328e994b9a9bea46"
}
---
Cambiar un rol sustituye los permisos del miembro en el espacio de trabajo. Ascenderlo puede mostrarle más archivos o controles administrativos. Degradarlo puede retirar de inmediato el acceso a subidas, uso compartido, descargas, páginas o protocolos. Revisa los permisos reales de un rol personalizado en vez de fiarte de su nombre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" alt="Cambio de rol de miembro: elección de persona, comprobación del rol asignable, acceso guardado y aviso al destinatario." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un gestor de roles elige un rol permitido para otro miembro y comprueba los permisos cambiados desde su sesión. <a class="workflow-map-full" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Quién puede cambiar un rol

La cuenta que hace el cambio necesita **Gestionar roles** en el espacio de trabajo. La página **Equipo** requiere también **Acceder a Equipo** y **Ver miembros del equipo**. El selector de rol solo aparece para otro miembro no propietario. Tu fila y la del propietario actual muestran etiquetas en lugar de un selector.

dosya aplica un límite de concesión: quien asigna el rol debe tener todos los permisos activados en él. Abarca roles integrados y personalizados. **Propietario** nunca aparece como opción asignable porque la propiedad se cambia con su control de transferencia aparte.

Antes de degradar un rol, confirma que otra persona de confianza conserve **Gestionar roles**. No puedes cambiar tu propio rol. Quien pierda el acceso administrativo no puede restaurarlo desde la misma cuenta.

## Pasos

1. Cambia al espacio de trabajo correcto y abre **Equipo**.
2. En **Miembros**, busca a la persona por nombre y correo. No uses la fila marcada **tú**.
3. Abre el selector **Rol de _nombre del miembro_** en la columna **Rol**.
4. Elige el rol integrado o personalizado previsto. Los que superen tus permisos se omiten o desactivan.
5. Espera el mensaje **Rol actualizado**, que nombra al miembro y su rol nuevo.
6. Pide al miembro que recargue las pestañas abiertas de dosya y pruebe una acción que deba conservar y otra que ya no deba tener.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Tabla de Equipo con selector de rol junto a un miembro no propietario y estado de acceso a todo el espacio de trabajo debajo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El selector de rol cambia los permisos sin eliminar la pertenencia ni borrar un límite de carpeta existente. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cambia para el miembro

El rol nuevo se guarda de inmediato. El miembro afectado recibe un aviso importante en la aplicación, por correo y por notificación push si está activada. Nombra los roles anterior y nuevo, al autor, el acceso ahora disponible y los permisos perdidos. Los administradores del espacio de trabajo reciben un registro aparte en la aplicación.

Cambiar solo `role_id` conserva el ajuste **Limitar a una carpeta** del miembro. Los permisos del rol y la restricción de carpeta se aplican juntos. Elegir un rol más amplio no permite salir de la carpeta asignada.

Los clientes abiertos pueden conservar brevemente permisos antiguos. El aviso al miembro pide recargar. Las cachés distribuidas pueden tardar unos 60 segundos en actualizarse. Si el rol correcto sigue funcionando como el anterior, espera un minuto, recarga y repite una sola acción representativa.

## Si se rechaza el cambio

- **You don't have permission to manage this member** indica que no tienes **Gestionar roles**.
- **You don't have permission to assign this role** indica que el rol elegido tiene al menos un permiso que no tienes. Pide al propietario que haga el cambio o elige un rol más limitado.
- **You cannot change your own role** evita que aumentes tus privilegios o pierdas tu propio acceso por error. Usa otra cuenta autorizada.
- **Ownership is transferred, not assigned. Use the transfer control.** Usa la transferencia de propiedad del espacio de trabajo en vez de esta lista.
- **Cannot change the workspace owner's role. Transfer ownership first.** Completa la transferencia y cambia después el rol del antiguo propietario si hace falta.
- **Invalid role** puede indicar un rol eliminado o uno personalizado de otro espacio de trabajo. Recarga **Equipo** y elige uno de la lista actual.

Otro miembro que conserve **Gestionar roles** y cumpla el límite de concesión de permisos puede revertir el cambio. El acceso retirado en ese intervalo sigue sin estar disponible hasta asignar otro rol permitido.

## Resultado esperado

La fila del miembro muestra el rol elegido. Los controles permitidos corresponden a sus permisos actuales, se conserva el límite de carpeta configurado y el miembro recibe un aviso que describe el cambio de acceso.

## Guías relacionadas

- [Roles del espacio de trabajo](/workspaces/roles)
- [Invita a miembros del equipo](/workspaces/invite-team)
