---
{
  "articleId": "hc-workspace-role-sharing-access",
  "locale": "es",
  "revision": 1,
  "title": "Concede permisos para compartir en un rol personalizado",
  "summary": "Configura un rol personalizado para crear, ver, gestionar y analizar enlaces. Prueba exactamente qué controles recibe el miembro.",
  "category": "workspaces",
  "articleSlug": "workspace-role-sharing-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con el código local el 14/10/2026: controles para compartir de role-create, permisos de Archivos y Compartido, autorización del propietario del enlace, pruebas de estadísticas y revocación y avisos de cambio de rol. No se cambió ningún enlace activo.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "acceso a compartir según el rol del espacio de trabajo",
    "permisos para compartir del rol personalizado",
    "acceso a estadísticas de enlace para compartir",
    "compartir archivos en equipo"
  ],
  "sourceRevision": 5,
  "sourceHash": "7b2110e18332c44c3dd9357c6fc5d372c53650b1e649fc5aa2d48d6832f4d9c8"
}
---
Los permisos para compartir se dividen en cuatro interruptores. Un rol puede crear enlaces sin ver los de sus compañeros o auditar los de todo el espacio de trabajo sin recibir otros permisos de gestión de archivos. Configúralos en conjunto y pruébalos con una cuenta de miembro.

<figure class="help-screenshot"><a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp" alt="Configuración de permisos para compartir de un rol personalizado: cuatro interruptores regulan acciones en Archivos, visibilidad en Compartido, gestión y estadísticas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Combina los permisos para compartir con el acceso a Compartido según si el rol crea enlaces, gestiona los propios o audita los de todos. <a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Elige los permisos

En **Crear rol personalizado** o **Editar rol personalizado**, los interruptores pertinentes son:

- **Crear enlaces para compartir** muestra las acciones para compartir y permite crear enlaces públicos o privados de archivos y carpetas accesibles.
- **Ver enlaces compartidos propios** permite ver las estadísticas de los enlaces propios, editarlos o revocarlos.
- **Ver todos los enlaces compartidos** muestra los enlaces de cualquier miembro del espacio de trabajo y permite gestionar y analizar los de otros creadores.
- **Acceder a Compartido** abre la página Compartido. Sin él, se deniega la página aunque haya otro permiso para compartir activo.

El acceso a páginas y acciones es independiente. Con **Acceder a Archivos** y **Crear enlaces para compartir** puedes usar **Compartir** desde Archivos aunque **Acceder a Compartido** esté desactivado. En cambio, **Acceder a Compartido** por sí solo no muestra filas de enlaces. El rol también necesita **Ver enlaces compartidos propios** o **Ver todos los enlaces compartidos**.

Usa **Ver enlaces compartidos propios** para creadores habituales. Añade **Ver todos los enlaces compartidos** solo a quienes revisen enlaces de toda la organización. Ocultar un destino puede quitar su enlace de la vista de ese miembro. Un bloqueo completo puede impedir abrir la URL del destinatario. La visibilidad amplia no evita estos controles.

## Pasos

1. Abre **Ajustes del espacio de trabajo**, busca el rol personalizado en **Roles existentes** y pulsa **Editar**.
2. En el grupo **Compartir**, activa **Crear enlaces para compartir**, **Ver enlaces compartidos propios** o **Ver todos los enlaces compartidos** según las responsabilidades anteriores.
3. En **Acceso a páginas**, activa **Acceder a Compartido** si el miembro debe usar el panel de enlaces del espacio de trabajo.
4. Revisa **Acceder a Archivos** y **Descargar archivos** aparte. Los permisos para compartir no conceden automáticamente permiso para ver archivos ni descargarlos.
5. Pulsa **Guardar cambios** y comprueba **Rol actualizado — Se han guardado el rol y sus permisos.**
6. En una sesión de un miembro con ese rol, recarga dosya y abre **Archivos** y **Compartido**.
7. Crea un enlace de prueba solo si debe permitirse **Crear enlaces para compartir**. Comprueba si la sesión puede ver sus estadísticas, editarlo y revocarlo.
8. Si debe tener **Ver todos los enlaces compartidos**, verifica un enlace controlado creado por otro miembro. En caso contrario, comprueba que no aparezca o se deniegue.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Editor de permisos de rol personalizado con Compartir y Acceso a páginas para conceder creación y visibilidad de enlaces y entrada a Compartido." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Los permisos para compartir regulan las operaciones de enlaces. Acceder a Compartido controla la entrada a la página que los muestra. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas y efectos administrativos

Editar un rol personalizado requiere **Gestionar roles**. Los permisos nuevos no pueden superar los del editor. Si se rechaza guardar, aparece **You can't grant permissions you don't hold yourself: ...**, se identifican las filas rechazadas y esos permisos no se aplican.

Cambiar la definición del rol afecta a todos sus titulares actuales, no solo a un miembro. Si cambia algún permiso, reciben el aviso de la aplicación **Your permissions in _workspace_ changed** con el editor, rol y capacidades añadidas y retiradas. Perder un permiso para compartir puede interrumpir el trabajo. Pide a los miembros que recarguen antes de comprobar los controles.

Otro gestor de roles autorizado puede revertir el cambio, pero el acceso se aplica durante ese intervalo. Revocar un enlace para compartir en la prueba es irreversible: no se puede restaurar la misma URL pública. Crea un enlace de prueba en vez de usar uno activo para destinatarios.

## Resuelve los problemas de la prueba

- Si falta **Compartir**, suele estar desactivado **Crear enlaces para compartir** o no estar disponible Archivos.
- Si **Compartido** está vacío o se deniega, puede faltar **Acceder a Compartido** o no haber ninguno de los dos permisos de visualización.
- Ver las estadísticas de enlaces propios requiere **Ver enlaces compartidos propios** o el permiso más amplio **Ver todos los enlaces compartidos**.
- Editar, analizar o revocar el enlace de otro miembro requiere **Ver todos los enlaces compartidos**. La propiedad junto con **Ver enlaces compartidos propios** solo cubre los registros del creador.
- Si siguen los controles anteriores tras guardar, recarga la sesión del miembro y reinténtalo al actualizarse la caché de permisos.

## Resultado esperado

El miembro de prueba solo puede crear enlaces, abrir Compartido, ver estadísticas y gestionar registros según los cuatro controles elegidos. Los enlaces de otros miembros no aparecen salvo que se haya concedido visibilidad de todo el espacio de trabajo.

## Guías relacionadas

- [Entiende los roles](/workspaces/roles)
- [Cambia el rol de un miembro](/workspaces/workspace-change-role)
