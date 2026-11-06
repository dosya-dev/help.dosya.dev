---
{
  "articleId": "hc-comments-delete-accidental-comment",
  "locale": "es",
  "revision": 1,
  "title": "Elimina un comentario publicado por error",
  "summary": "Elimina un comentario publicado por error tras verificar el archivo, el autor y las respuestas. Entiende el borrado inmediato de la rama y la ausencia de recuperación.",
  "category": "files",
  "articleSlug": "comments-delete-accidental-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/comments/comments-panel.tsx y apps/api/src/pages/api/comments/[id].ts el 2026-10-14. No se ha vuelto a probar el proceso de eliminación en producción.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "eliminar comentario accidental",
    "colaboración con comentarios de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9e5aa6f898107a95b3cc9ef63424c63763453a58b87412703b20a6a4276ea3cc"
}
---
Elimina una publicación accidental solo tras comprobar el archivo y el mensaje. El control web actual elimina de inmediato: no hay diálogo de confirmación ni papelera de comentarios.

**Entiende primero el efecto.** Eliminar un comentario de primer nivel borra todas sus respuestas. Es irreversible desde la interfaz y la API de dosya. El archivo, sus versiones y otros comentarios permanecen.

## Pasos

1. Abre el archivo mencionado en el mensaje publicado por error y elige **Comentarios**. Comprueba el texto, tu identidad como autor, la hora y las referencias de página o reproducción.
2. Mira si tiene respuestas. Copia el contexto que el equipo siga necesitando en otro comentario antes de eliminar: borrar la raíz también borra la cadena de respuestas.
3. Abre el menú de tu comentario y pulsa **Eliminar** una vez. No esperes una confirmación adicional.
4. Espera a que desaparezca del hilo. Actualiza y confirma que el mismo mensaje sigue ausente, mientras la conversación cercana y el archivo permanecen.
5. Si parece fallar el clic, actualiza antes de reintentar. Una eliminación tardía seguida de otro clic puede dificultar identificar el mensaje elegido.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Hilo de Launch review.pdf con horas de mensajes y detalles del archivo para verificar un comentario accidental antes de eliminarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vista muestra el nombre del archivo, la conversación cronológica y el contexto de autor para distinguir el comentario accidental. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Permisos.** La web ofrece eliminar tus mensajes. La API también permite a un propietario o administrador del espacio de trabajo eliminar comentarios ajenos, pero el menú actual no ofrece esa acción administrativa. Un autor que ya no sea miembro actual no puede eliminar el mensaje antiguo por este proceso.

**Si no se elimina.** La página independiente muestra **No se pudo eliminar — No se pudo eliminar tu comentario.** El visor puede mostrar **No se pudo eliminar**. Revisa el espacio de trabajo activo, la visibilidad del archivo y la autoría. Tras una eliminación correcta no hay botón para restaurar: reconstruir el mensaje exige publicarlo de nuevo, con otra hora y registro de identidad.

## Resultado esperado

Solo desaparece el comentario elegido, salvo si era la raíz con respuestas: en ese caso desaparece toda la rama. No cambian los datos del archivo, las versiones ni otras ramas de la conversación.

## Guías relacionadas

- [Revisa la estructura de respuestas antes de eliminar](/files/comments-and-replies)
- [Localiza el hilo del archivo que quieras limpiar](/files/comments-open-file-thread)
