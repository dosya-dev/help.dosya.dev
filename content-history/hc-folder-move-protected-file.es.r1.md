---
{
  "articleId": "hc-folder-move-protected-file",
  "locale": "es",
  "revision": 1,
  "title": "Mueve un archivo protegido entre carpetas",
  "summary": "Mueve un archivo protegido solo tras revisar su bloqueo y el de las carpetas superiores, el destino, la raíz asignada, los permisos y los conflictos de nombre.",
  "category": "files",
  "articleSlug": "folder-move-protected-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/api/src/pages/api/files/[id]/move.ts, apps/web/src/pages/files.tsx y apps/api/src/lib/folder-lock-write-gate.unit.test.ts. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "mover archivo protegido entre carpetas",
    "protección y acceso de carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "49dd1f0cfe1305c23eba2c7322df731052eb3716480767318abaa5cff0bed008"
}
---
Mover un archivo cambia su carpeta superior sin copiar bytes ni crear una versión. Evalúa la protección en el origen y el destino: prueba el resultado como miembro afectado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" alt="Mapa en modo claro: origen y destino, mover un archivo, probar el acceso heredado y confirmar el resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Anota los estados de las carpetas de origen y destino, mueve una vez, prueba el acceso como miembro y confirma que haya una sola copia. <a class="workflow-map-full" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de mover el archivo**

El miembro necesita permiso del espacio de trabajo para mover archivos. Si su acceso está limitado a una carpeta, debe poder acceder a la actual y al destino. El archivo no puede tener bloqueo propio; las carpetas superiores del origen no pueden seguir en bloqueo completo para ese usuario, ni el destino tener bloqueo completo. Para renombrar también necesita el permiso correspondiente.

## Pasos

1. En **Archivos**, anota el nombre del archivo, la carpeta actual, el bloqueo y la ruta de destino. Confirma que no haya otro archivo con el mismo nombre allí.
2. Si el origen tiene contraseña, desbloquea la carpeta superior correspondiente en la sesión actual. El desbloqueo dura una hora para ese usuario y mantiene la protección para los demás.
3. Abre el menú, elige mover, selecciona un destino permitido y confirma. Si la web muestra **No se pudo mover** y **No se pudo mover el archivo.**, revisa los motivos de rechazo de la API que figuran abajo.
4. Actualiza ambas carpetas. Confirma que el archivo ya no esté en el origen y que haya uno en el destino con el mismo tamaño y la misma versión.
5. Inicia sesión como el miembro previsto y prueba el listado, la vista previa, la descarga y la subida con las reglas heredadas del destino.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Bloqueo del archivo Launch review.pdf con Desbloqueado, Solo lectura y Contraseña." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El diálogo de archivo muestra los tres modos que identifican la protección de las carpetas de origen y destino antes de mover. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Motivos exactos de rechazo**

Mover el archivo entre carpetas puede dar **This file is locked and cannot be moved**, **This file is inside a locked folder. Unlock the folder to move it.**, **Target folder is locked**, **File is already in this folder** o **A file with this name already exists in the target folder**. Los límites de acceso pueden dar **This file is outside the folder you're confined to**, **You cannot move a file outside the folder you're confined to**, **You don't have permission to move files** o **Target folder not found**.

No quites el bloqueo del destino solo para mover el archivo salvo que quieras ampliar el acceso de escritura. Si el movimiento funciona, cambia la carpeta superior y la actividad; no deja una copia recuperable en la carpeta antigua. Devuelve el archivo si el resultado es incorrecto.

## Resultado esperado

El archivo solo existe en el destino elegido, con los mismos bytes y el mismo historial de versiones. Se le aplican al instante el bloqueo heredado, la ocultación, el rol y la raíz asignada del destino.

## Guías relacionadas

- [Bloquea una carpeta](/files/lock-folder)
- [Comprende las restricciones heredadas de carpeta](/files/folder-restriction-inheritance)
