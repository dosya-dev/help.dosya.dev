---
{
  "articleId": "hc-comments-start-clear-review-thread",
  "locale": "es",
  "revision": 1,
  "title": "Inicia un hilo claro para revisar un archivo",
  "summary": "Inicia la revisión de un archivo con una petición precisa, una página o un momento, menciones a personas con permiso y comprueba que las respuestas siguen en el mismo hilo.",
  "category": "files",
  "articleSlug": "comments-start-clear-review-thread",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/comments/mention-composer.tsx, apps/web/src/components/comments/comments-panel.tsx y apps/api/src/pages/api/comments/mentionable.ts el 2026-10-14. No se probó la entrega en producción.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "iniciar hilo claro de revisión",
    "colaboración con comentarios de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "45f6a301e57680d3feb208ab65b48b74247de0b002000170baca8270b7209366"
}
---
Empieza la revisión con un comentario de primer nivel que pida una acción concreta. Una petición precisa da a las respuestas una referencia estable y mantiene la decisión vinculada al archivo, sin dispersarla en mensajes separados.

<figure class="help-screenshot"><a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige el archivo correcto, añade una sección o un momento, indica el cambio solicitado y comprueba que los revisores pueden responder." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra la información que debe dejar clara el primer comentario de revisión. <a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Prepara el contexto.** Abre el archivo exacto y su versión actual. En un PDF, muestra la página deseada. En audio o vídeo, ve al momento relevante. No incluyas contraseñas, códigos de recuperación, datos de pago ni otros secretos en comentarios o capturas.

## Pasos

1. En la vista previa, elige **Comentarios** y confirma el nombre del archivo y el espacio de trabajo. Usa el campo general, no **Responder**, para iniciar un hilo de primer nivel.
2. Indica la ubicación, el problema observado, el cambio solicitado y cómo comprobar su aceptación. Ejemplo: «Página 4, tabla de precios: alinea el total anual con la columna mensual. Responde tras sustituir la exportación PDF».
3. Añade `@mentions` solo para quienes deban actuar. La búsqueda empieza tras 150 ms sin escribir, evalúa hasta 50 candidatos aptos del espacio de trabajo y muestra un máximo de 10 coincidencias. La consulta admite hasta 64 caracteres.
4. Limita el texto completo a 5.000 caracteres y 20 menciones. Pulsa **Enviar** una vez.
5. Confirma tu identidad, la hora y la referencia opcional de página o reproducción. Pide a los revisores que usen **Responder** bajo el mensaje para mantener agrupada la conversación.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Comentarios de Launch review.pdf con conversación cronológica y panel Detalles del archivo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra el contexto compartido del archivo, los mensajes con fecha y el campo para iniciar un hilo de revisión concreto. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Visibilidad y entrega.** Solo se aceptan menciones de miembros que puedan ver el elemento. Los candidatos sin acceso se omiten sin indicarlo. Las personas mencionadas, el propietario del archivo si no es el autor y los participantes aptos pueden recibir avisos sin duplicados por roles coincidentes.

**Si no puedes iniciar el hilo.** Un texto vacío produce `Comment body is required`; uno demasiado largo, `Comment too long (max 5000 characters)`; demasiados destinatarios, `Too many mentions (max 20)`. Un elemento oculto o fuera de tus carpetas permitidas, la falta de `access_files` o una carpeta superior bloqueada pueden impedir el acceso antes de escribir. Resuelve esa condición en vez de trasladar la conversación a otro archivo ajeno.

## Resultado esperado

Un comentario de primer nivel identifica el archivo, la ubicación que revisar, el resultado solicitado y las personas responsables. Las respuestas pueden ir debajo. Las versiones posteriores conservan el contexto de versión del mensaje original.

## Guías relacionadas

- [Estructura una revisión completa de archivo](/files/comments-and-replies)
- [Abre el hilo correcto antes de invitar a revisores](/files/comments-open-file-thread)
