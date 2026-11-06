---
{
  "articleId": "hc-comments-reply-to-thread",
  "locale": "es",
  "revision": 1,
  "title": "Responde a un comentario de archivo",
  "summary": "Responde bajo un comentario de primer nivel, usa menciones dentro de los límites actuales y resuelve con seguridad cambios de acceso o errores al publicar.",
  "category": "files",
  "articleSlug": "comments-reply-to-thread",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en el código local el 14/10/2026 con apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, api.ts, apps/mobile/app/comments.tsx, apps/mobile/src/comments/api.ts, apps/api/src/pages/api/comments/index.ts, apps/api/src/lib/comments/gate.ts y pruebas de rutas de comentarios. No se publicaron comentarios en producción. Revisión puntual de confirmaciones el 22/10/2026: apps/mobile/app/comments.tsx muestra ConfirmDialog con el aviso de que se borran las respuestas. apps/web/src/components/comments/comments-panel.tsx y apps/web/src/pages/comments.tsx eliminan directamente sin confirmar. No cambia lastReviewed de la revisión completa.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "responder a hilo de comentarios",
    "comentarios y respuestas de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab721659967687e79abd9257358f2f94fc0aabca33885553bfd167c006a910a5"
}
---
La respuesta pertenece al mismo hilo de archivo que su comentario original. El navegador anida respuestas bajo el primer nivel. El móvil usa una conversación plana y cita el comentario original.

Necesitas pertenencia actual al espacio de trabajo, acceso a Archivos y visibilidad del archivo. El límite de carpetas, los elementos ocultos o una carpeta superior con bloqueo completo sin abrir pueden impedir el acceso.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp" alt="Responde a un comentario: del control Responder y la barra «Respondiendo a» al resultado anidado en el navegador." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vincula el borrador al comentario correcto, envía una vez y comprueba el contexto anidado o citado. <a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre la vista previa y elige **Comentarios**, o abre **Comentarios** desde el menú de acciones del archivo en el móvil.
- Confirma el nombre del archivo y el autor del comentario original antes de escribir.
- El máximo son 5.000 caracteres. El contador aparece al superar 4.500. Enviar se desactiva si el texto está vacío o supera el límite.

## Pasos

1. En el navegador, elige **Responder** bajo el comentario de primer nivel. Allí las propias respuestas no ofrecen otro botón Responder.
2. En el móvil, pulsa responder en el mensaje deseado. Puedes elegir como original cualquier comentario visible.
3. Confirma que el campo indica **Respondiendo a NOMBRE**. Usa **Cancelar** en el navegador o **Cancelar respuesta** en el móvil si nombra a otra persona.
4. Escribe la respuesta. En el navegador, @ busca personas aptas tras 150 ms sin escribir. Puedes mencionar a un máximo de 20 usuarios distintos, sin contarte.
5. En el navegador, pulsa **Enviar** o Enter. Shift+Enter añade un salto de línea. En el móvil, pulsa **Enviar comentario**.
6. Espera a que se confirme el envío antes de salir del archivo. El navegador añade el comentario devuelto al hilo. El móvil solo borra el campo y recarga tras aceptarlo el servidor.

Las respuestas no pueden llevar referencias de tiempo o página PDF. El servidor quita espacios de los extremos, comprueba que el original siga en el mismo archivo y devuelve «Parent comment not found» con 404 si se borró o pertenece a otro. Omite sin indicarlo destinatarios mencionados sin acceso al archivo, para no revelar pertenencias restringidas.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Panel de comentarios de archivo con una respuesta sangrada bajo el comentario de primer nivel elegido." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La sangría del navegador identifica el comentario original. El móvil inserta un fragmento citado dentro del mensaje de respuesta. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La respuesta aceptada aparece una vez con el autor de la sesión y la relación con el original. En el navegador queda bajo el comentario raíz. En el móvil cita al autor y un fragmento del original.

Puedes deshacer la publicación eliminando tu respuesta. Cuidado al eliminar el comentario de primer nivel: el móvil avisa de que también se borran sus respuestas, pero la web no pide confirmación. El servidor elimina esa rama.

## Solución de problemas

**No se carga la conversación.** El navegador muestra «No se pudieron cargar los comentarios» y el móvil, «No se pudo cargar esta conversación.». Confirma el espacio de trabajo, el acceso a Archivos, la visibilidad y el desbloqueo de carpetas y reintenta.

**Enviar no se activa.** Añade texto o reduce la respuesta a 5.000 caracteres, sin contar los espacios de los extremos.

**No se publicó.** Ambos clientes conservan el texto y el comentario elegido para responder. Lee el aviso de error, corrige el acceso o la conexión y envía una vez, sin duplicar el borrador.

## Guías relacionadas

- [Comenta un archivo](/files/comments-and-replies)
- [Previsualiza archivos](/files/preview-files)
