---
{
  "articleId": "hc-folder-choose-lock-or-restriction",
  "locale": "es",
  "revision": 1,
  "title": "Elige entre un bloqueo y una restricción de rol",
  "summary": "Para proteger una carpeta, elige una contraseña, solo lectura, un rol del espacio de trabajo o una raíz asignada según quién necesite acceso y qué pueda hacer.",
  "category": "files",
  "articleSlug": "folder-choose-lock-or-restriction",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/components/lock-modal.tsx, apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx y apps/api/src/lib/folder-lock-gate.unit.test.ts. No se probó producción; revisión pendiente de publicación. Comprobación puntual el 2026-10-23: filesBlockedByFolderLock y blockedDownloadFileIds en apps/api/src/lib/workspace-do/repo/gates.ts y apps/api/src/lib/download-guard.ts evalúan todas las carpetas superiores bloqueadas aplicables, no solo la más cercana. Se conserva la fecha original de revisión integral; no se cambió acceso en producción.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "elegir bloqueo o restricción de carpeta",
    "detalles de protección y acceso a carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "637f103cdab2bbcda2b9a15f3e194d8a49a1e2d6adc84a50f10522d1e8afd834"
}
---
Bloquear una carpeta, asignar un rol del espacio de trabajo y asignar una raíz resuelven problemas de acceso distintos. Decide qué límite necesitas antes de cambiar una carpeta activa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" alt="Mapa de decisión en modo claro: identificar la carpeta, elegir el límite de acceso, probar con un miembro y confirmar la regla guardada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa separa la ruta de carpeta, el control de acceso, la prueba con un miembro y la comprobación de la regla guardada sin ocultar instrucciones en tarjetas recortadas. <a class="workflow-map-full" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Elige el límite correcto**

- **Solo lectura** es un modo de bloqueo de carpeta. Los miembros autorizados pueden navegar y previsualizar la rama, pero no descargar. No pide contraseña.
- **Contraseña** bloquea por completo la rama. Los miembros no pueden navegar, añadir contenido ni usar enlaces existentes hasta desbloquear la carpeta. Un desbloqueo correcto dura una hora para ese usuario.
- Un **rol del espacio de trabajo** concede capacidades como subir, descargar, mover, ocultar o bloquear archivos en ese espacio. No desbloquea por sí mismo una carpeta con contraseña.
- Una **carpeta raíz asignada** confina al miembro a una rama. Limita qué parte del espacio puede alcanzar; los bloqueos de esa rama siguen aplicándose.

Puedes combinarlos: un colaborador puede estar confinado a Client A, sin permiso de descarga por su rol, y encontrar además una contraseña en Client A/Legal.

## Pasos

1. Identifica las personas afectadas y la rama de carpetas mínima. No pruebes con un propietario del espacio de trabajo: sus permisos elevados pueden ocultar la experiencia del miembro.
2. Si todas las personas con acceso deben previsualizar sin descargar, abre el menú de la carpeta, elige bloquear, selecciona **Solo lectura** y aplícalo.
3. Para cerrar la rama hasta introducir un secreto, elige **Contraseña**, escribe al menos ocho caracteres tras quitar espacios exteriores y guarda. Los interiores cuentan.
4. Si se trata de capacidades o un límite permanente del miembro, cambia su rol o raíz asignada en los ajustes del espacio de trabajo. Solo deben hacerlo administradores que puedan gestionar miembros y roles.
5. Inicia sesión como un miembro representativo. Prueba a listar la carpeta, previsualizar un archivo, descargarlo, subir a la carpeta y abrir los enlaces para compartir existentes que importen.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Ejemplo de bloqueo del archivo Launch review.pdf: Desbloqueado, Solo lectura y Contraseña." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Este ejemplo de archivo muestra los tres modos también disponibles para carpetas; sus descripciones aplican el modo a toda la rama. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Interacciones importantes**

Un hijo **Desbloqueado** no anula los bloqueos superiores. Cada carpeta superior protegida aplicable sigue controlando la acción; desbloquear o quitar la más cercana no elude otra restricción superior. Quitar el bloqueo tampoco elimina la ocultación, los permisos del rol ni la raíz asignada. Los enlaces no reutilizan el token personal de una hora; las ramas con bloqueo completo o de solo lectura quedan fuera de la sincronización.

Cambiar el acceso puede exponer o bloquear una rama entera al instante. Anota el ajuste original y prueba con archivos no sensibles antes de aplicarlo a una carpeta de producción.

## Resultado esperado

El control corresponde al ámbito previsto: el bloqueo protege una rama, el rol define acciones del espacio de trabajo y la raíz asignada limita la rama accesible. El miembro de prueba ve el mismo límite tras actualizar y volver a iniciar sesión.

## Guías relacionadas

- [Bloquea una carpeta](/files/lock-folder)
- [Entiende las restricciones heredadas](/files/folder-restriction-inheritance)
