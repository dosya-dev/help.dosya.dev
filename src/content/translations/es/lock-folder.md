---
{
  "articleId": "hc-lock-folder",
  "locale": "es",
  "revision": 1,
  "title": "Bloquea una carpeta con contraseña",
  "summary": "Configura una contraseña de carpeta de al menos ocho caracteres, conoce los bloqueos heredados y prueba el acceso personal de una hora sin compartir el secreto.",
  "category": "files",
  "articleSlug": "lock-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 2026-10-14: apps/web/src/components/lock-modal.tsx, apps/web/src/lib/lock-mode.ts, apps/web/src/pages/files.tsx, apps/web/src/components/folder-locked-panel.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts y apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Verificados etiquetas, mínimo de ocho caracteres tras recortar espacios exteriores, permiso lock_files, límites separados por instancia aislada y persistentes, bloqueo completo heredado, token de una hora por persona y efectos en enlaces y sincronización. Solo código local y pruebas específicas; no se bloqueó ninguna carpeta en producción.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "bloquear carpeta",
    "protección de archivos y carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ddf1a0899ca82d02e91934f0d25ea591ad780cc07c2b95cfaf63cc53fabccb6"
}
---
Una contraseña protege la carpeta y sus descendientes frente a miembros que no hayan desbloqueado esa carpeta superior. Se suma a la pertenencia al espacio de trabajo, los permisos del rol, las restricciones de acceso a carpetas y la ocultación: conocerla no te hace miembro ni añade permisos que falten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lock-folder-workflow-map-2026-10-14.webp" alt="Contraseña de carpeta: menú Bloquear, modo Contraseña, mínimo de ocho caracteres y desbloqueo de una hora para el miembro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aplica **Password** a una carpeta conocida y prueba tanto el bloqueo como el acceso personal del miembro durante una hora antes de confiar en ese límite. <a class="workflow-map-full" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos**, haz clic derecho en la carpeta y elige **Bloquear**. El menú solo aparece si la lista indica que tu rol puede bloquear; la API exige **Bloquear archivos y carpetas** o devuelve `You don't have permission to lock folders`.
2. Revisa la ficha de carpeta en **Bloquear carpeta**: nombre, número de archivos y tamaño total conocido. Un bloqueo existente puede mostrar **Bloqueado con contraseña** o quién lo configuró y cuándo, en tiempo relativo.
3. Elige **Contraseña**. La descripción indica que solo se abre con contraseña, no admite contenido nuevo mientras esté bloqueada, los enlaces a su contenido dejan de funcionar y el acceso dura una hora.
4. Introduce al menos ocho caracteres tras quitar espacios iniciales y finales; los interiores sí cuentan. El cliente indica **Usa al menos 8 caracteres.** y el servidor rechaza valores recortados más cortos con `Password must be at least 8 characters`.
5. Guarda el secreto en un gestor de contraseñas autorizado y pulsa **Bloquear con contraseña**. El éxito muestra **Bloqueado con contraseña** e indica que la carpeta exige contraseña para abrirse.
6. Sal y vuelve a abrirla. Aparece **«_Carpeta_» está bloqueada** o **Esta carpeta está bloqueada**, el campo **Contraseña de la carpeta**, **Desbloquear** y **Volver**.
7. Introduce la contraseña correcta. Ese miembro obtiene un token personal de 3.600 segundos. Prueba con otro por separado: el token de una persona no abre la carpeta para otra.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Diálogo Bloquear carpeta de dosya: Desbloqueado, Solo lectura y Contraseña, con controles para introducirla." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El diálogo también ofrece **View only**, que permite navegar y previsualizar pero impide descargar, y **Unlocked**, que quita el bloqueo. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El bloqueo completo se hereda en todas las subcarpetas. Hasta desbloquear la carpeta superior, se controlan lecturas normales de archivos, operaciones de metadatos, movimientos, eliminaciones y contenido nuevo de la rama. Las instantáneas de sincronización omiten ramas con contraseña y de solo lectura. Los enlaces públicos nuevos o existentes no usan el token personal del miembro: los enlaces a descendientes protegidos siguen bloqueados mientras la carpeta superior tenga contraseña.

Un miembro que ya tiene **Bloquear archivos y carpetas** no necesita la contraseña para cambiar la protección en el diálogo. Volver a elegir **Contraseña** en un bloqueo existente exige **Contraseña nueva** y **Cambiar contraseña**: el valor nuevo sustituye al anterior. **Quitar bloqueo** cambia el modo guardado a **Desbloqueado**; no equivale a introducir la contraseña para acceder temporalmente.

El punto de conexión de desbloqueo limita primero a cinco solicitudes por carpeta e IP en 900 segundos dentro de cada instancia aislada. Esa primera capa puede devolver `Too many requests`, HTTP 429 y la cabecera `Retry-After`. Sus contadores no se comparten entre instancias de Worker; es independiente del bloqueo persistente descrito abajo.

Cada contraseña errónea aumenta además el contador guardado de la carpeta, sin importar el intervalo ni la IP. La quinta activa un bloqueo de 900 segundos, pero esa respuesta sigue siendo `Incorrect password`; las solicitudes posteriores que alcanzan la comprobación guardada devuelven `Too many attempts, try again later.` Una contraseña correcta, sustituirla o quitar el bloqueo reinicia el contador persistente. `Folder not found` también puede significar que la carpeta queda fuera de tu rama asignada o está oculta para ti.

## Resultado esperado

La carpeta conserva el modo **Contraseña**; los miembros que no la hayan desbloqueado no pueden entrar en su árbol. Una credencial correcta lo abre solo al miembro solicitante durante una hora. Quitar o sustituir el bloqueo sigue siendo una acción explícita aparte.

## Guías relacionadas

- [Bloquea y oculta archivos](/files/lock-and-hide)
- [Políticas del espacio de trabajo](/workspaces/policies)
