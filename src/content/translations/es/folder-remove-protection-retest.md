---
{
  "articleId": "hc-folder-remove-protection-retest",
  "locale": "es",
  "revision": 1,
  "title": "Quita la protección de carpeta y vuelve a probar el acceso",
  "summary": "Quita solo el bloqueo de carpeta previsto y prueba de nuevo el acceso heredado, la ocultación, los permisos del rol, la raíz asignada, los enlaces y la sincronización.",
  "category": "files",
  "articleSlug": "folder-remove-protection-retest",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts y apps/api/src/lib/folder-lock-gate.unit.test.ts. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "quitar protección de carpeta y probar acceso",
    "detalles de protección y acceso a carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "85ccd72b08b143ebf905179ed232240c073e65c10ba5739b7c10e0cb87bd1112"
}
---
Elegir **Desbloqueado** quita el bloqueo de la carpeta, pero no otros controles de acceso. Comprueba cada vía que realmente utilice la persona afectada.

<figure class="help-screenshot"><a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp" alt="Cuatro pasos para quitar la protección de una carpeta: anotar, quitar, volver a probar y actualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La imagen muestra cómo anotar el acceso actual, quitar un control, volver a probar con el miembro afectado y reabrir la vista. <a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué cambia**

Quitar **Solo lectura** permite descargar de nuevo a los miembros cuyo rol lo permita. Quitar **Contraseña** permite volver a navegar y escribir con los permisos necesarios. Los descendientes dejan de heredar ese bloqueo salvo que siga aplicándose otra carpeta superior protegida. Se mantienen la ocultación, la restricción a la raíz asignada, los bloqueos de archivo y los permisos del rol del espacio de trabajo.

## Pasos

1. Anota la ruta, el modo de bloqueo y la ocultación de la carpeta, y el rol y la raíz asignada de un miembro representativo.
2. Abre el diálogo de bloqueo, elige **Desbloqueado** y aplica el cambio. El éxito indica **Sin bloqueo** y que cualquiera del espacio de trabajo puede abrir la carpeta, sujeto a las demás reglas de acceso.
3. Actualiza **Archivos** y reabre la carpeta. Prueba la vista previa, la descarga, la subida y el movimiento con ese miembro, no como propietario.
4. Si tenía contraseña, abre un enlace para compartir existente por separado. Nunca heredó el token personal de una hora; tras quitar el bloqueo debe respetar sus ajustes de caducidad, revocación, destinatarios y descarga.
5. Si hay sincronización de esta rama, inicia una prueba controlada con un archivo inocuo. Las ramas bloqueadas se omiten de la sincronización; quitar el bloqueo puede habilitar contenido antes ausente.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Ejemplo de bloqueo del archivo Launch review.pdf en dosya: Desbloqueado, Solo lectura y Contraseña." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El ejemplo de archivo muestra los mismos modos que las carpetas: elige Desbloqueado en el diálogo de la carpeta real para quitar su bloqueo. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Si el acceso sigue bloqueado**

Busca otra carpeta superior en **Contraseña** o **Solo lectura**. Revisa después si el elemento tiene bloqueo propio, está oculto para el miembro, fuera de su raíz asignada o prohibido por su rol del espacio de trabajo. Un destino oculto puede devolver **Folder not found** para no revelar su existencia.

Quitar la protección amplía el acceso al instante y no envía nada a la papelera. No hay entrada para restaurar el ajuste anterior; un gestor autorizado puede aplicar otro bloqueo. Volver a poner una contraseña supone una nueva decisión sobre el acceso: no supongas que siga siendo adecuado un secreto o desbloqueo web anterior.

## Resultado esperado

El bloqueo quitado ya no impide la acción probada. Siguen aplicándose todas las restricciones independientes de rol, ocultación, raíz asignada, enlaces y carpetas superiores.

## Guías relacionadas

- [Bloquea una carpeta](/files/lock-folder)
- [Entiende las restricciones heredadas](/files/folder-restriction-inheritance)
