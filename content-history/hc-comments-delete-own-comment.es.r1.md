---
{
  "articleId": "hc-comments-delete-own-comment",
  "locale": "es",
  "revision": 1,
  "title": "Elimina tu propio comentario de archivo",
  "summary": "Elimina un comentario tuyo, comprueba el control exclusivo del autor y el efecto sobre las respuestas y verifica que el archivo y otras conversaciones sigan intactos.",
  "category": "files",
  "articleSlug": "comments-delete-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx y apps/api/src/pages/api/comments/[id].ts el 2026-10-14. No se ejecutó ninguna eliminación en producción.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "eliminar comentario propio",
    "comentarios y respuestas de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "576d30a4423d122d36d6d78d96b4d71376e8f237379c1ab183c023655b1a6edd"
}
---
Puedes eliminar un comentario tuyo mientras siga accesible en el espacio de trabajo. La acción afecta al registro de la conversación, no al archivo.

<figure class="help-screenshot"><a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre Comentarios, busca los controles del autor, elige Eliminar y comprueba que el archivo sigue tras quitar el comentario." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa se centra en comprobar la autoría y distinguir los resultados para el comentario y su archivo. <a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de eliminar.** Inicia sesión en la cuenta que escribió el mensaje. La interfaz oculta **Eliminar** en comentarios ajenos. La pertenencia actual, `access_files`, el límite de carpetas y el desbloqueo de las carpetas superiores con bloqueo completo siguen controlando el acceso al hilo.

## Pasos

1. Abre la vista previa y elige **Comentarios**, o la página independiente de Comentarios desde la acción **Comentarios** del menú de Archivos.
2. Busca tu mensaje por autor y hora. Lee sus respuestas antes de seguir: eliminar un comentario raíz también borra sus respuestas.
3. Abre el menú del mensaje y pulsa **Eliminar**. La web publicada no pide confirmación.
4. Confirma que desaparece. Reabre la vista previa y comprueba que el archivo carga y siguen los mensajes ajenos a esa rama.
5. Actualiza una vez. Si vuelve el texto eliminado, la solicitud no se completó. No elimines repetidamente los mensajes cercanos.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Comentarios de Launch review.pdf con conversación por fecha, propiedades, Ver archivo y Descargar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La imagen muestra el hilo del archivo donde el autor actual puede distinguir su comentario de los mensajes cercanos. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Errores y recuperación.** El visor usa **No se pudo eliminar** si falla la solicitud. La página independiente muestra **No se pudo eliminar — No se pudo eliminar tu comentario.** Perder la pertenencia o la visibilidad del archivo puede impedir la operación aunque escribieras el texto. Una eliminación correcta no se puede deshacer. Publicarlo otra vez crea otro comentario con una hora nueva y no restaura las respuestas eliminadas.

**Permisos administrativos.** La API permite a propietarios y administradores eliminar comentarios ajenos, pero la web actual no muestra esa opción en esos mensajes. Esta guía trata el control visible para el autor.

## Resultado esperado

El comentario elegido no aparece tras recargar. Si era raíz del hilo, tampoco sus respuestas descendientes. El archivo, las versiones, los enlaces para compartir y otras ramas de comentarios siguen disponibles.

## Guías relacionadas

- [Conoce qué comentarios de archivos puedes eliminar](/files/comments-and-replies)
- [Comprueba el archivo en la vista previa](/files/preview-files)
