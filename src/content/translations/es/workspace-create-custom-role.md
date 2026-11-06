---
{
  "articleId": "hc-workspace-create-custom-role",
  "locale": "es",
  "revision": 1,
  "title": "Crea un rol personalizado del espacio de trabajo",
  "summary": "Crea un rol personalizado del espacio de trabajo con permisos, condiciones de acceso y límites de uso precisos. Confirma que esté disponible para asignarlo.",
  "category": "workspaces",
  "articleSlug": "workspace-create-custom-role",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local el 14/10/2026: editor de roles personalizados, registro de permisos, API de creación y actualización, límite de concesión, validadores de entrada y pruebas de integración de roles. No se creó ningún rol de producción.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "crear rol personalizado del espacio de trabajo",
    "permisos de roles personalizados",
    "condiciones de acceso al espacio de trabajo",
    "roles de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "f8c6b874040d41c4d8ea7924ca8b436a99f948a5974df466014ecd194f65d3eb"
}
---
Un rol personalizado combina permisos del espacio de trabajo con restricciones opcionales de red, horario y uso. Créalo si los roles integrados Propietario, Administrador, Miembro y Lector conceden más o menos acceso del necesario.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" alt="Creación de rol personalizado del espacio de trabajo: nombre, permisos, condiciones de acceso, límites de uso y comprobación antes de asignarlo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Define el conjunto mínimo de permisos necesario, añade los límites operativos y guarda el rol antes de asignarlo a alguien. <a class="workflow-map-full" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos y límites

Quien crea el rol debe pertenecer al espacio de trabajo y tener **Gestionar roles**. Solo puede activar permisos que ya tenga. Los demás se desactivan con **No tienes este permiso, así que no puedes concederlo.** Si una solicitud antigua o manipulada elude la interfaz, el servidor indica las claves no permitidas.

Elige un nombre de rol de entre 1 y 50 caracteres. El rol personalizado nuevo empieza con todos los permisos desactivados y es propio del espacio de trabajo. Guardarlo no se lo asigna a ningún miembro actual ni invitado.

El editor agrupa 36 controles en **Archivos**, **Carpetas**, **Compartir**, **Equipo**, **Identidad del espacio de trabajo**, **Límites del espacio de trabajo**, **General del espacio de trabajo**, **Gestión de archivos**, **Acceso a páginas** y **Acceso mediante protocolos**. Los permisos para una función y para la página que la ofrece son independientes: **Crear enlaces para compartir** y **Acceder a Compartido** resuelven partes diferentes del proceso.

## Pasos

1. Abre **Equipo** y selecciona **Crear rol personalizado** en **Guía de roles**, o abre **Ajustes del espacio de trabajo** y la sección de roles.
2. En **Identidad del rol**, introduce un **Nombre del rol** concreto, como `External reviewer`.
3. En **Permisos**, activa solo acciones y páginas necesarias. Revisa especialmente **Eliminar cualquier archivo**, **Gestionar roles**, **Bloquear archivos y carpetas** y **Ocultar archivos y carpetas**.
4. Si necesitas límites de red, añade CIDR separados por comas a **Rangos de IP permitidos**. REST y sincronización evalúan la dirección de la solicitud. WebDAV y S3 aplican lo mismo en sus pasarelas. SFTP rechaza roles con lista de IP permitidas: no puede verificar la dirección original del miembro.
5. Si quieres, activa **Restringir al horario activo** y elige zona horaria, días y horario de inicio y fin.
6. En **Límites de uso**, deja los campos vacíos para no limitar el uso o introduce valores positivos en **Solicitudes por minuto**, **Salida de datos al día (GB)**, **Tamaño máximo de archivo (MB)** y **Máx. transferencias simultáneas**.
7. Selecciona **Crear rol** y espera a **Rol creado — Tu rol nuevo ya se puede asignar.**
8. En **Roles existentes**, confirma la marca **personalizado** y que el recuento de permisos activados coincida con tu revisión.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Editor de roles personalizados con identidad, permisos por categorías, condiciones de acceso opcionales y límites de uso." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El editor guarda permisos y restricciones juntos. Un campo de uso vacío significa que esa métrica no tiene límite en el rol. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo se combinan las restricciones

Las condiciones del rol se aplican a todos sus miembros. Las restricciones de cada clave de API se combinan con las del rol: ninguna capa amplía la otra. Los cuatro límites de uso cubren todos los protocolos. La lista de IP permitidas afecta a REST, sincronización, WebDAV y S3, e impide usar SFTP porque no puede verificar la dirección original del cliente.

Crear la definición no avisa a nadie porque aún no tiene miembros. Si luego un administrador edita los permisos de un rol personalizado asignado, todos sus miembros reciben un aviso en la aplicación con los permisos añadidos y retirados. Cambiar condiciones o límites de uso aún no genera ese aviso.

## Corrige un error de creación

- **El nombre del rol es obligatorio.** El nombre queda vacío al quitar los espacios del principio y del final.
- **Role name too long (max 50)** requiere un nombre más corto.
- **You don't have permission to manage roles** indica que tu rol no tiene **Gestionar roles**.
- **You can't grant permissions you don't hold yourself: ...** enumera permisos que no puedes conceder. Desactívalos o pide al propietario que cree el rol.
- **No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.** No se confirmó nada. Reconecta y envía una vez más.

Solo se puede eliminar el rol personalizado después de reasignar a todos sus miembros y revocar cada invitación pendiente o enlace de invitación activo que lo use. La eliminación quita la definición permanentemente. Reasigna los miembros antes de eliminar el rol.

## Resultado esperado

El rol personalizado aparece en **Roles existentes**, indica el recuento de permisos previsto, conserva las condiciones de acceso y límites numéricos y está disponible en los selectores de miembros e invitaciones que puedan concederlo.

## Guías relacionadas

- [Entiende los roles](/workspaces/roles)
- [Cambia el rol de un miembro](/workspaces/workspace-change-role)
