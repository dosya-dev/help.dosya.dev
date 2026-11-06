---
{
  "articleId": "hc-folder-test-inherited-restriction",
  "locale": "es",
  "revision": 1,
  "title": "Prueba una restricción heredada de carpeta",
  "summary": "Prueba un elemento hijo como miembro afectado para determinar qué bloqueo superior, ocultación, rol del espacio de trabajo o raíz asignada controla el acceso.",
  "category": "files",
  "articleSlug": "folder-test-inherited-restriction",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/api/src/lib/folder-lock-gate.unit.test.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/lib/hidden/rest-gate.ts y apps/api/src/lib/download-guard.ts. No se probó producción; revisión pendiente de publicación. Comprobación puntual el 2026-10-23: desbloqueo de carpetas por persona en folderBlocksNewContent/filesBlockedByFolderLock de apps/api/src/lib/workspace-do/repo/gates.ts y apps/api/src/lib/repo/file-move.ts. La prueba de escritura rechazada se acota al estado anterior a que esa persona desbloquee la carpeta superior. Se conserva la fecha original de revisión integral; no se cambió acceso en producción.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "probar restricción heredada de carpeta",
    "detalles de protección y acceso a carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ae7eafcc6ff71003cb18efc1024a9da3e68e21237c66afbb57a9974e77c0c4c"
}
---
El menú de un elemento hijo puede indicar que no está protegido aunque lo controle una carpeta superior. Prueba la regla efectiva con otra cuenta de miembro, no solo el ajuste propio del hijo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" alt="Mapa de prueba en modo claro: revisar carpetas superiores, probar contraseña, solo lectura y escritura, y comprobar enlaces y sincronización aparte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa mantiene visibles las pruebas: identificar carpetas superiores, probar contraseñas, solo lectura y escrituras, y comprobar enlaces y sincronización por separado. <a class="workflow-map-full" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Prepara una prueba segura**

Elige un archivo hijo no sensible y anota todas las carpetas de su ruta. Registra el rol del espacio de trabajo, la raíz asignada y si alguna carpeta superior está oculta o protegida con **Solo lectura** o **Contraseña**. Propietarios y miembros con permisos elevados de ocultación ven más que los usuarios normales: no son adecuados para esta prueba.

## Pasos

1. Inicia sesión como el miembro afectado en un navegador privado o perfil aparte. Desde su raíz visible, llega al hijo sin usar la caché de un propietario.
2. Con una carpeta superior en **Contraseña**, confirma que el hijo no está disponible antes de desbloquear. Introduce allí la contraseña correcta y reintenta: el acceso personal dura una hora para ese miembro.
3. Con una carpeta superior en **Solo lectura**, comprueba que puedas navegar y previsualizar, pero que se rechace la descarga. Un hijo **Desbloqueado** no debe eludirla.
4. Prueba una escritura, como subir o mover, antes de desbloquear la carpeta superior con contraseña. El bloqueo la rechaza aunque el rol la permita normalmente. Repite tras introducir la contraseña: la concesión de acceso personal puede superar ese control, pero siguen aplicándose el bloqueo propio, el estado del destino, los bloqueos de otras carpetas superiores y los permisos del rol.
5. Prueba el enlace para compartir y la sincronización por separado. Los enlaces no usan el token personal del miembro; las ramas con bloqueo completo o de solo lectura quedan excluidas de la sincronización.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Bloqueo del archivo Launch review.pdf en dosya: Desbloqueado, Solo lectura y Contraseña." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El ejemplo de archivo muestra los mismos tres modos de carpeta. Revisa también las carpetas superiores: Desbloqueado en un hijo no las anula. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Interpreta un elemento ausente**

Que falte un hijo no prueba que lo cause solo el bloqueo. La ocultación se hereda aparte y puede devolver **Folder not found** u omitir filas. La raíz asignada puede impedir llegar a una ruta; al miembro también puede faltarle un permiso del espacio de trabajo, como acceder a Archivos o descargar. Cambia un control cada vez, actualiza y repite la misma prueba.

Si deja de funcionar una contraseña correcta, comprueba si caducó la hora de acceso o un gestor la cambió. No pruebes repetidamente: cinco errores pueden causar un bloqueo persistente de 15 minutos; otro límite por instancia aislada puede devolver **Too many requests** con `Retry-After`.

## Resultado esperado

La prueba identifica la carpeta superior o el límite del espacio de trabajo que controla al hijo. La regla se aplica de forma coherente a navegar, previsualizar, descargar, escribir, compartir y sincronizar.

## Guías relacionadas

- [Bloquea una carpeta](/files/lock-folder)
- [Entiende las restricciones heredadas](/files/folder-restriction-inheritance)
