---
{
  "articleId": "hc-comments-correct-own-comment",
  "locale": "es",
  "revision": 1,
  "title": "Corrige tu propio comentario de archivo",
  "summary": "Edita un comentario tuyo, conserva su referencia original al archivo, actualiza las menciones con seguridad y comprueba el texto corregido sin duplicar el hilo.",
  "category": "files",
  "articleSlug": "comments-correct-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/comments/comments-panel.tsx, apps/api/src/pages/api/comments/[id].ts y apps/api/src/lib/notifications/comments.ts el 2026-10-14. No se probó el funcionamiento en producción.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "corregir comentario propio",
    "colaboración con comentarios de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "cda1066da731cf6d4039d3a640236ab2e57c060c79e0d94668e9dd98b853c2fc"
}
---
Edita un mensaje existente si su significado necesita una pequeña corrección. Se conserva su lugar en el hilo y la referencia a la página, la posición de reproducción y la versión del archivo recogida al publicarlo.

<figure class="help-screenshot"><a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre el hilo del archivo, corrige un pequeño error, guarda y relee el comentario corregido tras actualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra los controles y las comprobaciones para corregir un comentario sin crear otro mensaje. <a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Quién puede editar.** La web actual solo muestra **Editar** en comentarios tuyos. Debes seguir siendo miembro con acceso al archivo. La API rechaza mensajes de otro autor con `You can only edit your own comments`.

## Pasos

1. Abre el archivo afectado, elige **Comentarios** y busca tu mensaje por texto, autor y hora. En la página de Comentarios, las entradas editadas llevan `(editado)`.
2. Abre el menú del comentario y elige **Editar**. El campo pasa a **Guardar** y ofrece **Cancelar**.
3. Corrige solo la parte necesaria. El texto guardado debe tener contenido tras quitar espacios de los extremos y no superar 5.000 caracteres.
4. Revisa las `@mentions`. Pueden quedar hasta 20 miembros con permiso. Cada persona debe seguir pudiendo ver el archivo para aceptarse como mención.
5. Pulsa **Guardar**. Confirma que cambia el propio mensaje y no aparece otro comentario de primer nivel.
6. Reabre la referencia de página o multimedia. Editar no mueve la referencia original a otra página PDF, momento o versión. Publica otro comentario si cambió el contexto de revisión.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversación de Launch review.pdf con mensajes cronológicos y panel de detalles del archivo para identificar el comentario que editar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra el hilo vinculado al archivo, donde el autor identifica el mensaje correcto antes de editarlo. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Notificaciones.** Corregir solo el texto no repite los avisos normales al propietario y los participantes. Las nuevas menciones con permiso sí reciben aviso, algo útil si la corrección asigna otro revisor.

**Si no se guarda.** `Comment body is required` indica una edición vacía. `Comment too long (max 5000 characters)` exige acortar el texto. `Too many mentions (max 20)` exige reducir los destinatarios. Si cambiaron el acceso o la pertenencia, vuelve al espacio de trabajo correcto y confirma que ves el archivo antes de reintentar. Pulsa **Cancelar** si no puedes confirmar el cambio deseado: el comentario guardado sigue como estaba.

## Resultado esperado

El mensaje existente muestra el texto corregido y conserva su posición y referencia de contexto originales. Solo las nuevas menciones válidas pueden generar nuevas notificaciones de mención.

## Guías relacionadas

- [Entiende la autoría y las respuestas de comentarios de archivos](/files/comments-and-replies)
- [Busca la conversación exacta antes de editar](/files/comments-open-file-thread)
