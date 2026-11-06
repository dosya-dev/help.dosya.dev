---
{
  "articleId": "hc-workspace-roles",
  "locale": "es",
  "revision": 1,
  "title": "Elige roles integrados y personalizados del espacio de trabajo",
  "summary": "Compara el acceso de Propietario, Administrador, Miembro y Lector. Crea y asigna roles personalizados sin conceder más acceso del previsto.",
  "category": "workspaces",
  "articleSlug": "roles",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados los controles de roles de Equipo, la guía, el editor de roles personalizados y el límite de concesión de permisos con la web local y la API el 12/10/2026. Las capturas usan datos aislados representativos. No se cambió ningún rol en producción.",
  "related": [
    "hc-invite-team",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "rol del espacio de trabajo",
    "rol personalizado",
    "permisos",
    "propietario",
    "administrador",
    "miembro",
    "lector"
  ],
  "sourceRevision": 1,
  "sourceHash": "5b036554159ae6229d88797de5ce33bbc73c4514078043a9d594b6e1c9f6caae"
}
---
El rol del espacio de trabajo determina qué páginas y acciones puede usar un miembro. Empieza por el rol integrado con menos privilegios que encaje. Crea uno personalizado si los integrados incluyen permisos que la persona no necesita o carecen de alguno que sí necesita.

El acceso a carpetas es un límite aparte. El rol determina qué puedes hacer. La restricción a una carpeta determina qué parte del espacio de trabajo puedes ver.

## Antes de empezar

- Selecciona el espacio de trabajo correcto y abre **Equipo**.
- Necesitas **Gestionar roles** para crear roles personalizados, cambiar el rol de otro miembro o fijar su acceso a carpetas.
- Solo puedes conceder permisos que tengas. También se aplica a roles personalizados y enlaces de invitación.
- No puedes cambiar tu propio rol ni asignar **Propietario** desde el selector de rol. Si hace falta, transfiere la propiedad desde los ajustes del espacio de trabajo.
- Revisa qué necesita la persona en archivos, carpetas, uso compartido, Equipo, ajustes y protocolos.

## Roles integrados

La **Guía de roles** de Equipo resume los roles integrados:

- **Propietario** tiene control total, responsabilidad de facturación y puede eliminar el espacio de trabajo. Solo hay un propietario.
- **Administrador** puede gestionar miembros y archivos del espacio de trabajo. Es un rol operativo con amplios permisos.
- **Miembro** puede subir, compartir y gestionar su propio trabajo según las políticas del espacio de trabajo.
- **Lector** sirve para ver y descargar sin acceso de escritura.

La matriz de permisos de **Ajustes → Roles y permisos** es la referencia autorizada del espacio de trabajo actual. Revísala si una decisión depende de una acción concreta.

## Pasos: cambia el rol de un miembro

1. Abre **Equipo** y busca a la persona en **Miembros**.
2. Abre el selector de rol de su fila.
3. Elige el nuevo rol integrado o personalizado.
4. Espera la confirmación **Rol actualizado**.
5. Comprueba que la fila del miembro muestre el nuevo rol.
6. Pide al miembro que actualice o reabra la página pertinente. Las cachés de permisos pueden tardar un poco en actualizarse entre sesiones activas.

No están disponibles los roles con permisos que superen los tuyos. La fila del propietario muestra una insignia, ya que la propiedad se cambia mediante transferencia.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Equipo de dosya con roles integrados y personalizados en las filas y la guía de roles Propietario, Administrador, Miembro y Lector." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Usa el selector de rol de otro miembro. La Guía de roles de la derecha resume las opciones integradas y enlaza al editor de roles personalizados. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: crea un rol personalizado

1. En **Equipo**, pulsa **Crear rol personalizado** en la Guía de roles. También puedes abrir **Ajustes → Roles y permisos** y pulsar **Añadir rol**.
2. Introduce un **Nombre del rol** claro, como «Revisor externo» o «Coordinador de subidas». Nombra la responsabilidad, no a una persona.
3. Revisa cada grupo de permisos y activa solo las acciones necesarias.
4. Incluye los permisos de **Acceso a páginas** necesarios. Un permiso de archivo no permite abrir Archivos automáticamente.
5. Revisa el acceso por WebDAV, S3 y SFTP. Deja cada protocolo desactivado salvo que el rol lo necesite.
6. Si hace falta, fija condiciones de acceso del rol, como IP permitidas u horario activo.
7. Si hace falta, fija límites de uso, como solicitudes por minuto, salida de datos diaria, tamaño máximo de archivo o transferencias simultáneas.
8. Pulsa **Crear rol**.
9. Vuelve a **Equipo** y asigna el rol a un miembro, invitación por correo o enlace de invitación.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">
    <img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Página Crear rol personalizado de dosya con el nombre External reviewer e interruptores de permisos de archivos y carpetas agrupados." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nombra la responsabilidad y activa los permisos por grupos. Recorre todo el formulario antes de crear el rol. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La fila del miembro muestra el nuevo rol asignado. El rol personalizado nuevo aparece en la matriz de roles del espacio de trabajo y en los selectores de asignación e invitación permitidos.

El miembro recibe la intersección de los permisos del rol, políticas del espacio de trabajo, restricción de carpeta y condiciones de acceso que se apliquen. Un rol no anula esos límites adicionales.

## Límites y reglas de permisos

- **Propietario** se transfiere. No se asigna con un selector de rol o invitación.
- No puedes cambiar tu rol desde Equipo.
- Un rol personalizado pertenece al espacio de trabajo donde se creó.
- No puedes conceder permisos que no tengas.
- Los roles integrados se pueden revisar, pero no se editan como los personalizados.
- Se puede impedir borrar un rol personalizado si lo usan miembros o invitaciones. Reasígnalos antes.
- Retirar un permiso puede interrumpir de inmediato el trabajo de un miembro. Revisa las transferencias e integraciones activas antes de un cambio amplio.

## Resolución de problemas

**Faltan los controles de gestión de roles.** Tu rol no tiene **Gestionar roles** o la página está restringida. Pide al propietario que haga el cambio.

**Un interruptor de permiso está desactivado.** No tienes ese permiso y no puedes concederlo. Debe crear el rol un propietario o administrador con privilegios suficientes.

**El rol se guarda, pero no puedes abrir una página.** Revisa **Acceso a páginas** y el permiso de acción. Comprueba también el acceso a carpetas, las políticas del espacio de trabajo y las condiciones del rol.

**El miembro parece conservar el acceso anterior.** Comprueba que su fila muestre el rol nuevo y pídele que actualice la aplicación o reconecte el cliente. Si persiste, anota la página, la acción y el rechazo exacto para soporte privado.

**No se puede eliminar el rol.** Reasigna los miembros, invitaciones pendientes y enlaces de invitación activos que lo usen y reinténtalo.

## Preguntas frecuentes

### ¿Puede un rol personalizado tener más privilegios que su creador?

No. El servidor comprueba los permisos de quien crea o asigna el rol y rechaza los que superen ese límite.

### ¿Un Lector ve automáticamente todos los archivos?

El rol por sí solo no define el árbol visible. Los elementos ocultos, bloqueos, políticas del espacio de trabajo y una restricción opcional a una carpeta pueden limitar más el acceso.

### ¿Puedo reutilizar un rol personalizado en otro espacio de trabajo?

No. Crea y revisa el rol por separado en cada espacio de trabajo.

## Guías relacionadas

- [Invita a personas a un espacio de trabajo](/workspaces/invite-team)
- [Usa enlaces de invitación con seguridad](/workspaces/invite-links)
- [Limita a un miembro del espacio de trabajo a una carpeta](/workspaces/folder-access)
