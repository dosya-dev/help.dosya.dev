---
{
  "articleId": "hc-comments-edit-own-comment",
  "locale": "es",
  "revision": 1,
  "title": "Edita tu propio comentario de archivo",
  "summary": "Edita un comentario tuyo, conserva o cambia sus menciones y conoce los límites al guardar, los controles de acceso, los errores y la ausencia de deshacer.",
  "category": "files",
  "articleSlug": "comments-edit-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 14/10/2026 con apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, apps/web/src/pages/comments.tsx, apps/mobile/app/comments.tsx, apps/mobile/src/comments/thread.ts, apps/api/src/pages/api/comments/[id].ts, apps/api/src/lib/comments/gate.ts y pruebas unitarias de rutas. No se editó ningún comentario en producción.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "editar comentario propio",
    "comentarios y respuestas de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8f208fadc683beadb101606ab6361e9db4cc3808e09a1521c621734a7881b977"
}
---
Editar sustituye el texto guardado de un comentario tuyo. No crea un historial visible de revisiones, no cambia su comentario original ni mueve su referencia de tiempo o página PDF. El editor disponible depende de dónde abras la conversación.

<figure class="help-screenshot"><a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp" alt="Edita un comentario propio: control Editar, campo con texto existente, Guardar y texto corregido tras actualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abre solo tu comentario, corrige el texto existente y comprueba el hilo actualizado cuando Guardar se complete correctamente. <a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre la conversación del archivo correcto y busca un comentario publicado por la cuenta actual.
- Solo el autor ve **Editar**. Los propietarios y administradores pueden eliminar comentarios ajenos, pero no editarlos. El autor también debe seguir siendo miembro del espacio de trabajo.
- Guarda antes las palabras originales importantes en otro lugar. El producto conserva el texto sustituto y no ofrece un visor de revisiones de comentarios.

## Pasos

1. Usa la interfaz donde ya estés viendo la conversación:
   - En la página web de **Comentarios**, sitúa el puntero sobre tu mensaje y elige **Editar**. Su campo de texto solo cambia el contenido. Usa **Guardar** o **Cancelar**.
   - En el panel de comentarios de la vista previa web, pulsa **Editar** bajo tu comentario. Se abre el campo con menciones, el texto existente y las identidades mencionadas actuales.
   - En el móvil, pulsa **Editar** bajo tu mensaje. El campo de sustitución, **Cancelar** y **Guardar** permanecen dentro del mensaje.
2. Corrige el texto existente. El texto guardado, sin espacios en los extremos, debe tener entre 1 y 5.000 caracteres en todas las interfaces.
3. Solo en el panel de vista previa, revisa las @menciones. Su contador aparece al superar 4.500 caracteres. Escape cancela si el selector está cerrado. Guardar envía la lista activa de menciones. Se admiten hasta 20 destinatarios distintos. Las nuevas personas mencionadas deben poder ver el archivo.
4. En la página de Comentarios o el móvil, guarda la edición solo de texto. Como esos clientes omiten `mention_user_ids`, la API conserva las menciones guardadas sin borrarlas ni validarlas de nuevo.
5. Espera a que se recargue el hilo y compara el texto con la corrección deseada. La página web de Comentarios muestra **(editado)**; el móvil, **Editado**. El panel de vista previa actualiza el texto sin esa marca.

La API devuelve «You can only edit your own comments» si no eres el autor, «Comment not found» si falta el ID, «Comment body is required» si el texto está vacío y «Comment too long (max 5000 characters)» si supera el límite. Toda edición exige autoría y pertenencia actual al espacio de trabajo. Solo la solicitud con menciones del panel de vista previa vuelve a comprobar acceso a Archivos, límite de carpetas, estado oculto y bloqueos de carpetas superiores.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Hilo de comentarios de archivo para comparar el texto corregido con el autor y las respuestas cercanas tras recargar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Recargar conserva el lugar del comentario en la conversación y muestra el texto recién guardado. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El comentario conserva su ID y su lugar y muestra el texto sustituto sin espacios en los extremos. Se conservan la fecha de creación, la relación con el original y la referencia. Cambian la hora de actualización y el estado editado.

No hay una acción para deshacerlo con un clic. Para recuperar una versión anterior, edita otra vez y pega el texto que guardaste aparte.

## Solución de problemas

**Falta Editar.** Comprueba que la cuenta actual sea la autora del comentario. Los administradores no pueden saltarse esta regla para reescribir palabras ajenas.

**Guardar falló tras cambiar el acceso.** Confirma que sigues siendo miembro del espacio de trabajo. Una edición con menciones desde la vista previa también debe superar los controles de visibilidad del archivo. Recupera el acceso legítimo o quita el cambio de menciones antes de reintentar desde una interfaz que solo edite texto.

**La corrección sigue en el campo.** La solicitud no se completó correctamente. El navegador conserva el modo de edición y el móvil, el texto. Resuelve el error mostrado antes de reintentar.

## Guías relacionadas

- [Comenta un archivo](/files/comments-and-replies)
- [Previsualiza archivos](/files/preview-files)
