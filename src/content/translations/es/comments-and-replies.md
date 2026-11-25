---
{
  "articleId": "hc-file-comments",
  "locale": "es",
  "revision": 2,
  "title": "Comenta un archivo y gestiona las respuestas",
  "summary": "Abre la conversación de un archivo, publica tu opinión y responde. Conoce quién puede leer, editar o eliminar cada comentario.",
  "category": "files",
  "articleSlug": "comments-and-replies",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Se verificaron la página actual de conversación sobre archivos en inglés, el código web y de API y las pruebas específicas de comentarios el 12/10/2026, y el 10/11/2026 se volvieron a comprobar las teclas de envío, los controles de respuesta y los permisos de comentarios con apps/web/src/pages/comments.tsx, apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx y apps/api/src/pages/api/comments/[id].ts. Las capturas usan un espacio de trabajo local aislado de propietario, datos controlados de la API actual y personas y comentarios ficticios. Se confirmaron el orden cronológico, las respuestas, el límite de 5.000 caracteres, la edición solo por el autor, la eliminación por autor, administrador o propietario a través de la API, las etiquetas de edición, la visibilidad y los bloqueos de carpetas para leer y publicar, y el texto sin formato. No se probaron notificaciones en producción ni tiempos entre usuarios.",
  "related": [
    "hc-lock-hide",
    "hc-version-history",
    "hc-organize-files",
    "hc-contact-support"
  ],
  "keywords": [
    "comentarios de archivos",
    "responder a comentario",
    "editar comentario",
    "eliminar comentario",
    "opiniones sobre archivos",
    "hilo de comentarios",
    "quién ve los comentarios"
  ],
  "sourceRevision": 2,
  "sourceHash": "ee110f95f26661984d264fd392665998cfb3c236117940d6edd339220ae3f012"
}
---
Abre la acción **Comentarios** de un archivo para iniciar una conversación del espacio de trabajo sobre él. Los comentarios aparecen en orden cronológico, las respuestas citan el comentario al que contestan y tus mensajes ofrecen opciones para editar y eliminar.

Los comentarios de archivos los ven los miembros del espacio de trabajo con acceso al elemento. Son independientes de las preguntas y respuestas de artículos públicos del centro de ayuda.

## Antes de empezar

- Elige el espacio de trabajo del archivo y confirma que tu rol permite acceder a **Archivos**.
- El archivo debe estar dentro de tu rama de carpetas permitida. Las reglas de elementos ocultos y carpetas bloqueadas también protegen la conversación.
- Usa los comentarios para dar tu opinión sobre el archivo. No pegues contraseñas, URL privadas para compartir, claves de API ni otros secretos.
- Un comentario admite hasta 5.000 caracteres. El campo muestra un contador al acercarte al límite.

## Pasos para abrir la conversación del archivo

1. Abre **Archivos** y busca el archivo deseado.
2. Abre su menú y elige **Comentarios**. Si ya tiene mensajes, el contador de comentarios también abre la conversación.
3. Comprueba el nombre del archivo arriba. En pantallas grandes, el panel derecho muestra detalles y acciones de vista previa o descarga.
4. Lee el hilo antes de añadir tu opinión. Los mensajes se agrupan por fecha y autor, con los más antiguos primero.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversación de dosya sobre el archivo PDF ficticio Launch review, con cuatro comentarios, respuestas citadas y panel de detalles." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La conversación sigue vinculada al archivo. Las citas conservan la relación de cada respuesta con su comentario original. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Publica un comentario o una respuesta

1. Escribe una nota breve con una acción concreta en **Escribe un mensaje…**.
2. Pulsa el botón de enviar o **Intro**. Pulsa **Mayús+Intro** para empezar una línea nueva. Mientras un método de entrada está componiendo texto, o con la lista de menciones abierta, **Intro** confirma esa elección en vez de enviar.
3. Para contestar a un comentario concreto, sitúa el puntero sobre él y elige **Responder**. En el panel de comentarios de la vista previa del archivo, **Responder** solo aparece en los comentarios de primer nivel.
4. Comprueba la barra **Respondiendo a** sobre el campo. En la página de comentarios muestra el autor y una vista previa del comentario elegido. El panel de vista previa solo muestra el nombre del autor.
5. Escribe y envía la respuesta. Cierra la barra de respuesta, o pulsa **Cancelar** en el panel de vista previa, si quieres volver a un comentario normal de primer nivel.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-reply-2026-10-12.webp"><img src="/screenshots/file-comment-reply-2026-10-12.webp" alt="Conversación de dosya con la barra Respondiendo a Maya Chen sobre el campo de mensaje." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Confirma que la barra de respuesta nombra a la persona adecuada antes de enviar. La respuesta incluye una cita breve del comentario original. <a href="/screenshots/file-comment-reply-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Edita o elimina un comentario

1. Sitúa el puntero sobre uno de tus mensajes.
2. Elige **Editar**, cambia el texto y pulsa **Guardar**. El hilo marca el mensaje como **(editado)**.
3. Elige **Eliminar** para quitar tu comentario.
4. La página de comentarios y el panel de vista previa solo muestran **Editar** y **Eliminar** en tus propios comentarios. Los propietarios y administradores del espacio de trabajo también pueden eliminar comentarios ajenos con una solicitud directa a la API, `DELETE /api/comments/{id}`, pero ninguna de las dos pantallas ofrece un control para ello. Los demás miembros no pueden editar ni eliminar textos ajenos.
5. Revisa las respuestas antes de eliminar el comentario original. Eliminarlo también borra las respuestas vinculadas.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-author-controls-2026-10-12.webp"><img src="/screenshots/file-comment-author-controls-2026-10-12.webp" alt="Conversación de archivo de dosya con Responder, Editar y Eliminar junto al comentario ficticio del usuario actual." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>En la página de comentarios puedes responder a cualquier comentario visible. Editar y Eliminar solo aparecen en tus mensajes. <a href="/screenshots/file-comment-author-controls-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Límites de visibilidad y permisos

Leer y publicar comentarios depende del acceso al archivo o a la carpeta en el espacio de trabajo. El miembro debe seguir perteneciendo a él, tener acceso a Archivos, respetar el límite de carpetas y superar los controles de elementos ocultos y de bloqueo de carpetas superiores.

Cambiar un comentario que ya has escrito sigue su propia regla: debes ser su autor y seguir siendo miembro del espacio de trabajo. Un miembro que después quedó limitado a una carpeta o sin acceso puede seguir corrigiendo o eliminando sus propios comentarios, pero añadir una mención nueva repite todas las comprobaciones de acceso. Un propietario o administrador que elimina el comentario de otra persona solo necesita ese rol en el espacio de trabajo.

La contraseña propia de un archivo no convierte los comentarios en públicos. Siguen requiriendo autenticación en el espacio de trabajo. Los destinatarios de enlaces públicos no reciben esta conversación a través del enlace.

Los comentarios muestran texto sin formato con saltos de línea. Escribir una URL no es una forma especial de compartir ni cambia el acceso al destino.

## Resultado esperado

El mensaje nuevo aparece en la conversación del archivo elegido. Las respuestas indican a qué comentario responden y los mensajes editados llevan **(editado)**. **Editar** y **Eliminar** solo aparecen en tus mensajes. Los demás miembros con permiso ven el mismo hilo cuando se actualiza.

## Solución de problemas

**Falta Comentarios.** Confirma que estás en Archivos activos y que tu rol permite acceder a Archivos. Abre el menú o el contador de comentarios del archivo.

**El hilo indica que no se encuentra el archivo.** Puede haberse movido fuera de tu rama de carpetas permitida, haberse ocultado para ti o haberse eliminado. Pide al propietario que confirme su ubicación y visibilidad actuales.

**El hilo indica una carpeta bloqueada.** Desbloquea la carpeta superior protegida y reabre la conversación. Los hilos pueden contener detalles del archivo, por lo que también se aplica ese control.

**Falta Editar o Eliminar.** Ambos controles solo aparecen en tus propios comentarios. Para eliminar mensajes ajenos, tienes que ser propietario o administrador y enviar una solicitud directa a la API.

**Un comentario largo no se envía.** Redúcelo a 5.000 caracteres o menos. Incluye el trabajo detallado en el propio archivo y usa el comentario para explicar la acción solicitada.

**Un mensaje no aparece.** Comprueba la conexión y recarga el hilo. Evita enviar el mismo texto varias veces hasta saber si la primera solicitud se completó correctamente.

## Preguntas frecuentes

### ¿Puedo editar o eliminar mi comentario?

Sí. Sitúa el puntero sobre tu mensaje para ver **Editar** y **Eliminar**. Las ediciones se etiquetan. Eliminar un comentario original borra sus respuestas.

### ¿Quién puede ver un comentario de archivo?

Los miembros del espacio de trabajo con acceso al elemento pueden leer su hilo. Los elementos ocultos, el límite de carpetas y las carpetas superiores bloqueadas pueden impedirlo.

### ¿Las preguntas del centro de ayuda forman parte del hilo?

No. Los comentarios de archivos sirven para colaborar en el espacio de trabajo. Las preguntas del centro de ayuda son soporte aparte y moderado.

## Guías relacionadas

- [Bloquea u oculta archivos y entiende el acceso](/files/lock-and-hide)
- [Usa el historial de versiones y restaura una versión anterior](/files/version-history)
- [Organiza archivos con carpetas, favoritos y grupos](/files/organize-files)
- [Contacta con soporte y aporta información útil](/troubleshooting/contact-support)
