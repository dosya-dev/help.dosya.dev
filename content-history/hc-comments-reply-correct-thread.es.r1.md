---
{
  "articleId": "hc-comments-reply-correct-thread",
  "locale": "es",
  "revision": 1,
  "title": "Responde al comentario de archivo correcto",
  "summary": "Responde bajo el comentario adecuado, confirma el archivo y el contexto y entiende las referencias, los permisos y las notificaciones de respuestas.",
  "category": "files",
  "articleSlug": "comments-reply-correct-thread",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx, apps/api/src/pages/api/comments/index.ts y apps/api/src/lib/notifications/comments.ts el 2026-10-14. No se enviaron notificaciones en producción.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "responder al hilo correcto",
    "colaboración con comentarios de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae171c57e64b72bfec08c052ea5320c83791b79d16e79d0761fda6eb4aca28a9"
}
---
La respuesta debe quedar bajo el mensaje al que contesta. Verifica el comentario original y el archivo antes de escribir, sobre todo si varios archivos tienen revisiones parecidas.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre el hilo del archivo correcto, elige Responder, escribe una respuesta concreta y comprueba que queda bajo el comentario adecuado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra cómo elegir el comentario original y comprobar dónde queda la respuesta de archivo. <a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de responder.** Necesitas pertenencia actual al espacio de trabajo, `access_files`, visibilidad y acceso dentro del límite de carpetas. El comentario original debe ser del mismo archivo. La API rechaza uno ausente o de otro archivo con `Parent comment not found`.

## Pasos

1. Abre el archivo y elige **Comentarios**. Identifica el comentario original por autor, hora, texto y contexto `vN`, de página PDF o tiempo multimedia.
2. Elige **Responder** en ese mensaje. En la vista previa, confirma **Respondiendo a {name}** sobre el campo inferior. En la página de Comentarios, comprueba que la barra **Respondiendo a**, sobre su único campo inferior, nombra y cita el comentario deseado.
3. Escribe una respuesta concreta. El texto, sin espacios en los extremos, debe tener contenido y no superar 5.000 caracteres. Puedes mencionar hasta 20 personas con permiso.
4. Pulsa **Enviar** o Enter. Usa Shift+Enter para un salto de línea.
5. Confirma que la vista previa anida la respuesta bajo el comentario correcto o que la página independiente muestra su cita en el nuevo mensaje. Actualiza y comprueba la relación otra vez.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversación cronológica de Launch review.pdf con detalles del archivo para elegir el comentario al que responder." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El hilo muestra cómo autor, hora, mensajes cercanos y panel del archivo permiten identificar la ubicación correcta para responder. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Referencias de respuestas.** Las respuestas heredan el contexto del comentario original. No pueden llevar una referencia propia de página, reproducción o versión. La API devuelve `Replies cannot carry an anchor` si un cliente intenta añadirla. Para tratar otra página, momento o versión, crea un comentario de primer nivel desde esa ubicación.

**Quién recibe avisos.** Cada persona mencionada con permiso recibe un aviso. El propietario puede recibirlo si responde otra persona. Los participantes del hilo pueden recibirlo si no están ya incluidos como propietario o persona mencionada. El selector de menciones no revela participantes que ya no puedan ver el archivo.

**Si respondes en el lugar equivocado.** Elimina tu respuesta y publícala bajo el comentario correcto. La eliminación es inmediata y no se puede deshacer. Si la respuesta ya tiene descendientes, también se elimina esa rama. `Comment body is required`, `Comment too long (max 5000 characters)` y `Too many mentions (max 20)` describen directamente la acción correctora.

## Resultado esperado

El mensaje aparece una vez vinculado al comentario elegido: anidado en la vista previa o con su cita en la página independiente. No tiene una referencia de contenido propia. Solo los destinatarios con permiso pueden recibir sus notificaciones.

## Guías relacionadas

- [Compara comentarios de primer nivel y respuestas](/files/comments-and-replies)
- [Confirma el hilo del archivo antes de responder](/files/comments-open-file-thread)
