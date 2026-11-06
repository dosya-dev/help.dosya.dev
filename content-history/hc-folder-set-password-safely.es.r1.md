---
{
  "articleId": "hc-folder-set-password-safely",
  "locale": "es",
  "revision": 1,
  "title": "Configura una contraseña de carpeta con seguridad",
  "summary": "Configura una contraseña de carpeta de al menos ocho caracteres, conoce el acceso personal de una hora y prueba los descendientes, los enlaces, la sincronización y los reintentos.",
  "category": "files",
  "articleSlug": "folder-set-password-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts y apps/api/src/lib/folder-lock-gate.unit.test.ts. No se probó producción; revisión pendiente de publicación. Comprobación puntual el 2026-10-23: concesión de acceso personal vigente a carpetas en filesBlockedByFolderLock/folderBlocksNewContent de apps/api/src/lib/download-guard.ts y apps/api/src/lib/workspace-do/repo/gates.ts, incluida folder-lock-write-gate.unit.test.ts. Se precisó la escritura tras desbloquear: el permiso supera ese control superior; siguen aplicándose los demás bloqueos y permisos. Los enlaces públicos y la sincronización no heredan el acceso personal. Se conserva la fecha original de revisión integral; no se cambiaron bloqueos en producción.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "configurar contraseña de carpeta con seguridad",
    "detalles de protección y acceso a carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "ae18c83a81e124f78067bf663d6c21457fe1a508dcc5a997b6d0466c29ed1ca2"
}
---
Una contraseña cierra la carpeta y sus descendientes hasta que una persona autorizada la introduce. Trátala como una credencial de acceso compartida y distribúyela fuera de dosya.

<figure class="help-screenshot"><a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp" alt="Cuatro pasos para una contraseña de carpeta segura: abrir ajustes, elegir una contraseña fuerte, probarla y actualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La imagen muestra cómo elegir una contraseña autorizada, guardarla, probarla desde otra cuenta y volver a abrir la carpeta. <a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Reglas que debes conocer**

Necesitas **Bloquear archivos y carpetas** en el espacio de trabajo para configurar o sustituir la contraseña. La contraseña exige al menos ocho caracteres tras quitar espacios exteriores; los interiores cuentan. La web indica **Usa al menos 8 caracteres.** y la API puede devolver **Password must be at least 8 characters**.

## Pasos

1. Abre la carpeta prevista y verifica toda su ruta. Comprueba que ninguna subida, movimiento, entrega compartida o sincronización dependa ahora de la rama.
2. Abre el diálogo de bloqueo, elige **Contraseña** e introduce un secreto único de al menos ocho caracteres tras recortar espacios exteriores. Guárdalo en el gestor autorizado, no en comentarios, nombres, capturas ni mensajes compartidos.
3. Aplica el bloqueo. Uno nuevo muestra **Bloqueado con contraseña**; sustituir la contraseña muestra **Contraseña cambiada**. La nueva controla de inmediato los intentos futuros.
4. Actualiza y abre la carpeta como un miembro normal. Introduce la contraseña nueva y confirma que se abre. El acceso correcto queda vinculado al usuario durante 3.600 segundos.
5. Prueba un archivo descendiente y una escritura permitida tras desbloquear. Tu concesión de acceso personal puede superar el control de navegación y contenido nuevo de esa carpeta superior; siguen aplicándose los bloqueos propios, los de otras carpetas superiores y los permisos de cada operación. Sin concesión de acceso válida, el miembro no puede navegar ni escribir en esa rama bloqueada. Prueba aparte los enlaces y la sincronización: los enlaces existentes no heredan tu acceso personal y las ramas bloqueadas siguen excluidas de la sincronización.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Ejemplo de bloqueo del archivo Launch review.pdf: Contraseña junto a Desbloqueado y Solo lectura." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El diálogo de archivo distingue Contraseña de los otros modos; el de carpeta usa la misma opción para toda su rama. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Límites de contraseñas erróneas**

Cinco contraseñas erróneas bloquean de forma persistente nuevos intentos durante 15 minutos. La quinta aún devuelve **Incorrect password**; las siguientes, **Too many attempts, try again later.** Otro límite por instancia aislada permite cinco solicitudes por carpeta e IP en 900 segundos y después devuelve **Too many requests** con la cabecera `Retry-After`. Espera el plazo indicado sin probar repetidamente.

Cambiar la contraseña no borra archivos, pero puede interrumpir todas las vías de acceso a la rama. Ten disponible a un propietario para recuperar el acceso. Un gestor autorizado puede elegir **Desbloqueado** sin la contraseña antigua; asignar roles forma parte del límite de seguridad.

## Resultado esperado

La carpeta y sus descendientes exigen la contraseña nueva. Introducirla bien concede a esa persona una hora de acceso web; siguen bloqueados los enlaces, las escrituras, las descargas y los recorridos de sincronización no autorizados.

## Guías relacionadas

- [Bloquea una carpeta](/files/lock-folder)
- [Entiende las restricciones heredadas](/files/folder-restriction-inheritance)
