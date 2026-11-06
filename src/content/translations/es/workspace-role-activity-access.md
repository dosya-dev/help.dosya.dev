---
{
  "articleId": "hc-workspace-role-activity-access",
  "locale": "es",
  "revision": 1,
  "title": "Concede acceso al registro de actividad en un rol personalizado",
  "summary": "Concede a un rol personalizado acceso a toda la actividad del espacio de trabajo. Comprueba la página, los campos forenses y la privacidad de los recursos ocultos.",
  "category": "workspaces",
  "articleSlug": "workspace-role-activity-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/role-create.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/team.ts y packages/test-harness/tests/activity.int.test.ts. No se editó ningún rol en producción.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "acceso a actividad según el rol del espacio de trabajo",
    "roles personalizados del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "9489c6e903aac10a16cd6f3824be44763a6b1d76e335a4dd5fb14b2a505e09e9"
}
---
**Ver registro de actividad** permite ver la auditoría de todo el espacio de trabajo. Sin él, el punto de conexión de Actividad devuelve 403 y la barra lateral de Equipo solo muestra los eventos propios del miembro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" alt="Rol de actividad en cuatro pasos: permiso de entrada, aviso de rol actualizado, acceso distinto a los filtros Acción y Miembro y protección de nombres ocultos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ver registro de actividad controla la entrada. Acción funciona sin acceso a la lista del equipo. Las opciones de Miembro también requieren Ver miembros del equipo. <a class="workflow-map-full" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Quien edite el rol necesita **Gestionar roles** y debe tener **Ver registro de actividad** antes de concederlo.
- **Ver registro de actividad** controla la ruta de Actividad. Un miembro limitado a una carpeta sigue sin poder abrir esta página de todo el espacio de trabajo.
- La actividad puede contener IP, dispositivos, sesiones y metadatos operativos que deben mantenerse privados.

## Pasos

1. Abre **Ajustes del espacio de trabajo → Roles y permisos** y pulsa **Editar** en el rol personalizado previsto.
2. En **General del espacio de trabajo**, activa **Ver registro de actividad** y revisa si el rol tiene otros permisos sensibles ajenos al propósito.
3. Pulsa **Guardar cambios** y espera **Rol actualizado — Se han guardado el rol y sus permisos.**
4. Asigna el rol a un miembro cuya cuenta controles si hace falta, espera unos 60 segundos y recarga su sesión.
5. Abre **Registro de actividad** y aplica un filtro de **Acción**. Usa **Miembro** solo si el rol también tiene **Ver miembros del equipo**.
6. Despliega un evento conocido y comprueba que aparezca el contexto permitido y se sigan omitiendo nombres de recursos ocultos o bloqueados.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referencia de acceso a actividad en un rol personalizado: editor de dosya con los permisos del espacio de trabajo antes de asignarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de acceso a actividad en un rol personalizado: editor de dosya con los permisos del espacio de trabajo antes de asignarlo. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Efectos sobre el acceso

Cambiar la definición del rol personalizado afecta a todos los miembros que lo tengan. Los cambios de permisos generan avisos con las capacidades añadidas y retiradas. Actividad solicita 30 registros cada vez y ofrece filtros de Categoría, Miembro y Acción.

El permiso de actividad no evita los controles de visibilidad de archivos, bloqueos o alcance de carpetas. Aporta contexto de auditoría, no permiso para abrir o restaurar el recurso. **Ver miembros del equipo** solo rellena el filtro Miembro. Acción sigue disponible sin ese permiso.

## Resultado esperado

El miembro de prueba puede cargar y filtrar toda la página Actividad y ver los detalles permitidos. Sigue sin poder obtener los nombres o contenido excluidos por otros controles.

## Resolución de problemas

**You don’t have permission to view workspace activity.** El nuevo rol aún no se ha propagado, no se guardó el interruptor o está activo otro espacio de trabajo.

**Actividad sigue sin estar disponible.** Comprueba que se haya guardado **Ver registro de actividad**. Quita la restricción a una carpeta solo si el miembro necesita auditar todo el espacio de trabajo.

**Miembro no ofrece opciones.** Añade **Ver miembros del equipo** solo si quien investiga necesita la lista de miembros del espacio de trabajo. Usa Categoría y Acción sin ese permiso.

**Falta un campo.** No todos los eventos registran todos los valores forenses. El servidor puede omitirlo a propósito por privacidad.

## Guías relacionadas

- [Entiende los roles](/workspaces/roles)
- [Cambia el rol de un miembro](/workspaces/workspace-change-role)
