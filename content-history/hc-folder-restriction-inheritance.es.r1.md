---
{
  "articleId": "hc-folder-restriction-inheritance",
  "locale": "es",
  "revision": 1,
  "title": "Comprende las restricciones heredadas de carpetas",
  "summary": "Sigue las reglas de contraseña, solo lectura, ocultación y ámbito de carpetas de padres a hijos para explicar el acceso efectivo sin debilitarlo.",
  "category": "files",
  "articleSlug": "folder-restriction-inheritance",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 2026-10-14: apps/web/src/lib/lock-mode.ts, apps/web/src/components/lock-modal.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/lib/download-guard.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts, apps/api/src/lib/sync/exclusions.ts, apps/api/src/lib/access/scope.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts y apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Verificados efectos de contraseña y solo lectura de carpetas superiores, ocultación heredada, desbloqueo por persona, sincronización, enlaces y confinamiento del miembro. Solo código y pruebas locales; no se usaron identidades de producción.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "herencia de restricciones de carpeta",
    "protección de archivos y carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "995d13cda9d7e1d9bc55dfd3398725b60b8f3efd0d9bac4925ce6fbffe11a340"
}
---
El indicador propio del hijo solo explica parte del acceso efectivo. dosya evalúa el elemento, todas las carpetas superiores, el rol del miembro solicitante y cualquier límite de carpeta asociado a su pertenencia. Revisa de arriba abajo la ruta antes de cambiar el hijo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" alt="Mapa de herencia: archivo hijo, reglas de ocultación, carpetas superiores de solo lectura o con contraseña, ámbito del miembro y acceso final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Evalúa toda la cadena de carpetas y la identidad antes de dar por efectivo el estado propio **Unlocked** o **Visible** del hijo. <a class="workflow-map-full" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Anota el miembro afectado, el espacio de trabajo y la ruta completa. Prueba con su cuenta: los tokens de desbloqueo y la ocultación dirigida a usuarios dependen de la identidad.
2. Revisa la carpeta raíz asignada al miembro. Si está confinado, solo puede usar esa raíz y sus descendientes. Una contraseña no autoriza rutas superiores ni laterales a la rama.
3. Revisa cada carpeta desde la raíz hasta el hijo. El diálogo ofrece **Desbloqueado**, **Solo lectura** y **Contraseña** para cada una.
4. Ante una carpeta superior en **Contraseña**, ábrela e introduce su contraseña. La correcta da acceso a este miembro durante una hora. No vale el token de un compañero y un enlace público nunca usa el del miembro.
5. Con **Solo lectura**, confirma que puedas navegar y previsualizar, pero que se deniegue la descarga de adjuntos. La sincronización excluye ramas de solo lectura y con contraseña aunque la vista previa web permita expresamente solo lectura.
6. Revisa la ocultación con una cuenta que tenga **Ocultar archivos y carpetas**. **Visible** en el hijo no anula una carpeta superior oculta. Las reglas para todos, usuarios o roles concretos se aplican a toda la descendencia.
7. Repite la acción real: listar, previsualizar, descargar, subir, mover, eliminar, compartir o sincronizar. Cada vía de acceso usa controles distintos; previsualizar no demuestra que descargar o modificar deba funcionar.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Opciones de bloqueo de dosya para comprobar si la carpeta superior está Desbloqueada, en Solo lectura o protegida con Contraseña." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La carpeta superior puede ser más restrictiva que el hijo: usa la jerarquía de la ruta para localizar el límite que controla el acceso. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Una carpeta superior con contraseña impide añadir archivos y subcarpetas en su rama hasta que ese miembro la desbloquee. También bloquea metadatos normales, descarga, copia, movimiento y eliminación de descendientes. Crear o usar enlaces para compartir evalúa bloqueos completos sin respetar tokens personales: entrar temporalmente en la zona protegida no permite publicar una vía para eludirla.

Solo lectura tiene un alcance menor: bloquea bytes descargables y permite navegación y vistas previas compatibles. No usa un punto de conexión de contraseña. Poner **Desbloqueado** en un hijo no recupera la descarga si una carpeta superior sigue en **Solo lectura**.

La ocultación filtra la visibilidad; no pide contraseñas. Sin **Ocultar archivos y carpetas**, el miembro recibe una respuesta de elemento no encontrado si una regla para su usuario, rol o todos se aplica al elemento o a una carpeta superior. Quien tiene ese permiso puede ver y configurar contenido oculto: prueba con una cuenta sin privilegios para comprobar la experiencia del público. Cada configuración por usuarios o roles admite hasta 200 destinos guardados.

Cambiar o quitar un bloqueo invalida las cachés de instantáneas de sincronización para reevaluar la rama. El cliente puede necesitar su actualización normal. Quitar una regla de ocultación invalida la visibilidad del espacio de trabajo; otra regla superior vigente sigue ocultando al hijo.

No soluciones una denegación heredada moviendo contenido sensible a la raíz del espacio de trabajo salvo que ese traslado esté autorizado. Cambia o quita la regla superior responsable, o concede el rol o ámbito correcto, y prueba con la identidad afectada.

## Resultado esperado

El hijo obedece a la regla más restrictiva de las carpetas superiores y de la identidad que se aplique a esa vía de acceso. Tras cambiar deliberadamente una carpeta superior, solo desaparece ese control; siguen los demás permisos del espacio de trabajo, las reglas de ocultación y las restricciones de acceso a carpetas.

## Guías relacionadas

- [Bloquea y oculta archivos](/files/lock-and-hide)
- [Políticas del espacio de trabajo](/workspaces/policies)
