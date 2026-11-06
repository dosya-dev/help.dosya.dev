---
{
  "articleId": "hc-comments-open-file-thread",
  "locale": "es",
  "revision": 1,
  "title": "Abre el hilo de comentarios de un archivo",
  "summary": "Abre la conversación del archivo correcto desde la vista previa o Archivos, comprueba el espacio de trabajo y el nombre y resuelve errores de carga o acceso.",
  "category": "files",
  "articleSlug": "comments-open-file-thread",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/pages/comments.tsx y apps/api/src/pages/api/comments/index.ts el 2026-10-14. No se ejecutó el enrutamiento en producción.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "abrir hilo de comentarios de archivo",
    "comentarios y respuestas de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "90e6956a0506d1d6b56760b2b35f8695fd8d2706811595b410949d7f7479d153"
}
---
dosya muestra la misma conversación del archivo en el inspector de vista previa y en la página independiente de Comentarios. Comprueba el nombre y el espacio de trabajo para no responder en el hilo de otro archivo con nombre parecido.

<figure class="help-screenshot"><a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre la vista previa, elige Comentarios, confirma el archivo y comprueba el hilo tras actualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra cómo abrir la conversación y confirmar que pertenece al archivo deseado. <a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Reglas de acceso.** Debes ser miembro del espacio de trabajo con `access_files`. Se aplican el límite de carpetas y la visibilidad de elementos ocultos. Una carpeta superior con bloqueo completo impide el acceso mientras siga bloqueada. El bloqueo del propio archivo no oculta sus comentarios por sí solo.

## Pasos

1. En **Archivos**, identifica el archivo por nombre y carpeta superior. Abre la vista previa y elige la pestaña **Comentarios** del inspector, que también muestra el número actual de mensajes.
2. También puedes abrir el menú contextual del archivo y elegir **Comentarios**. dosya abre `/comments` con el ID del archivo, el ID del espacio de trabajo y el nombre visible en la consulta.
3. En la página independiente, confirma el título y los valores de **Detalles del archivo** a la derecha antes de leer o responder. Los mensajes van por orden cronológico, agrupados en **Hoy**, **Ayer** o una fecha.
4. Si recibes una URL directa de comentario, cambia al espacio de trabajo del enlace antes de dar el hilo por vacío.
5. Actualiza y confirma que vuelve la misma conversación para el mismo ID de archivo. El nombre no es un identificador único: distintas carpetas pueden contener archivos con el mismo nombre.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Página de Comentarios de Launch review.pdf con mensajes por fecha y panel derecho Detalles del archivo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra el nombre del archivo, el hilo cronológico, Ver archivo, Descargar y las propiedades que identifican el archivo de la conversación. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Si no se carga el hilo.** Vuelve a Archivos y confirma que ves el elemento. La pertenencia, `access_files`, el límite de carpetas, los elementos ocultos o el bloqueo completo de una carpeta superior pueden impedir el acceso. Si tienes autorización, desbloquea la carpeta por su proceso habitual. Si el archivo se movió, ábrelo desde su nueva carpeta: los comentarios siguen el ID del archivo.

**Diferencias entre campos.** El visor dice **Escribe un comentario… Usa @ para mencionar** y la página independiente, **Escribe un mensaje…**. Ambos vinculan el texto al archivo elegido. Un hilo vacío no demuestra que hayas abierto el archivo correcto si hay nombres parecidos. Revisa primero sus detalles.

## Resultado esperado

La página o el inspector muestra los mensajes del archivo deseado, del más antiguo al más reciente, con el espacio de trabajo y los metadatos correctos. Actualizar conserva esa relación.

## Guías relacionadas

- [Usa los controles de una conversación de archivo](/files/comments-and-replies)
- [Inspecciona el archivo elegido antes de comentar](/files/preview-files)
