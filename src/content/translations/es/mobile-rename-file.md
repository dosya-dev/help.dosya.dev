---
{
  "articleId": "hc-mobile-rename-file",
  "locale": "es",
  "revision": 1,
  "title": "Cambia el nombre de un archivo en el móvil",
  "summary": "Renombra un archivo en la nube con las reglas del móvil, entiende los rechazos por rol y bloqueo y verifica que el mismo objeto conserva su contenido y carpeta.",
  "category": "files",
  "articleSlug": "mobile-rename-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente en el código en apps/mobile/src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts, packages/shared/src/validation/policy.ts y apps/api/src/pages/api/files/[id]/rename.ts, y con pruebas de rutas. La revisión 6 no se ha publicado en producción.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "renombrar archivo en el móvil",
    "acciones de archivos en el móvil",
    "renombrar archivo en la nube",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9aaef4f4b7f40712746b2094cc548eb81ce4f1e606b654ad415792b9a6012d9e"
}
---
Renombrar cambia el nombre guardado de un archivo en su carpeta de la nube. Conserva la identidad y el contenido del archivo, sin renombrar un original independiente en la fototeca del móvil.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" alt="Secuencia para renombrar en el móvil: acciones del archivo, validación del nombre, permisos del servidor y confirmación en la carpeta actualizada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre las acciones del objeto en la nube, envía un nombre válido y único y verifica el mismo objeto tras actualizar. <a class="workflow-map-full" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos**, elige el espacio de trabajo y abre la carpeta del archivo. Si tu acceso está limitado a una carpeta, solo puedes actuar dentro de la rama asignada.
2. Abre sus acciones y elige **Renombrar**. La lista móvil oculta esta acción si el rol cargado carece explícitamente de `rename_files`; si faltan permisos o están desactualizados, decide el servidor.
3. En **Cambiar nombre del archivo**, sustituye el nombre precargado y pulsa **Renombrar**. Conserva la extensión si debe seguir reconociéndose el mismo formato.
4. Usa entre 1 y 255 caracteres tras quitar los espacios exteriores. Se rechazan `/`, `\`, caracteres de control, `.` y `..` como nombre completo. Se permiten comillas, apóstrofos, corchetes angulares y espacios.
5. Espera el aviso **Renombrado**, actualiza la carpeta o busca el nombre nuevo. Abre el resultado para comprobar el contenido.

La validación del cliente usa estos mensajes exactos:

- **Falta el nombre.** si está vacío o solo contiene espacios.
- **Nombre supera 255 caracteres.** si supera el límite del nombre de archivo.
- **El nombre contiene caracteres no válidos.** si hay un separador de ruta, carácter de control, `.` o `..`.

La API puede rechazar el cambio con **You don't have permission to rename files**, **This file is locked and cannot be renamed** o **A file with this name already exists in this folder**. Un objeto oculto o no disponible devuelve **File not found**. Si un miembro con acceso limitado a una carpeta actúa fuera de ella, indica **This file is outside the folder you're confined to**. Un archivo de una copia de seguridad de WordPress con bloqueo de conservación devuelve el mensaje de bloqueo con la hora de desbloqueo.

El móvil muestra los errores de solicitud en un aviso y conserva el nombre anterior. La interfaz guarda los permisos en caché 60 segundos: un cambio reciente de rol puede mostrar u ocultar la acción por error brevemente. La API no depende de esa caché.

Si se renombra con éxito, se actualizan los metadatos y el estado modificado de la carpeta, se invalidan las cachés de rutas y listados y se registra la actividad `file_renamed` con ambos nombres. No se crea otro archivo ni se sube una versión. Al cambiar metadatos compartidos de la nube, los demás clientes ven el nombre nuevo cuando actualizan sus listados.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de instalación de dosya móvil para acceder al panel de acciones de Archivos y renombrar objetos en la nube." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>El diálogo para renombrar forma parte de Archivos nativo en las versiones compatibles para iPhone y Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La carpeta actualizada contiene un objeto con el nombre enviado, en el mismo directorio y con sus bytes previos legibles. El nombre anterior ya no permite encontrarlo en esa carpeta.

Si hay un nombre igual, elige otro o renombra primero el archivo existente. Si el rechazo se debe al rol, límite de carpeta, ocultación o bloqueo, un administrador autorizado del espacio de trabajo debe cambiar esa condición. Repetir la solicitud no permite eludirla.

## Guías relacionadas

- [Encuentra el objeto en la nube desde el móvil](/files/mobile-browse-files)
- [Revisa los permisos de la aplicación y del rol](/account/mobile-permissions)
