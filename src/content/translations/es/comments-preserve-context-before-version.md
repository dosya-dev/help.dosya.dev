---
{
  "articleId": "hc-comments-preserve-context-before-version",
  "locale": "es",
  "revision": 1,
  "title": "Conserva el contexto de revisión antes de sustituir un archivo",
  "summary": "Registra el contexto antes de subir una versión nueva del archivo, conserva referencias de página o reproducción y distingue después los comentarios de versiones anteriores.",
  "category": "files",
  "articleSlug": "comments-preserve-context-before-version",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/file-viewer.tsx y apps/api/src/lib/comments/anchor.ts el 2026-10-14. No se probaron subidas de versiones en producción.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "conservar contexto antes de versión",
    "colaboración con comentarios de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "79d67a8af01c4ebdb65d3cfcd08a99655eb70e243c738af30f9dffd719ff3f91"
}
---
Los comentarios se conservan al subir una versión nueva, pero los que tienen referencia siguen describiendo la versión vigente al publicarse el comentario. Registra la decisión antes de sustituir el contenido para que se distingan las opiniones anteriores del archivo nuevo.

<figure class="help-screenshot"><a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp" alt="Cuatro pasos: resume la revisión, anota la versión, sube el contenido sustituto y distingue los comentarios anteriores del archivo actual." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra el paso de una conversación vinculada a una versión a una subida posterior. <a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué guarda una referencia.** Un comentario de primer nivel de un PDF puede guardar una página desde 1. Los de audio y vídeo pueden guardar una posición en milisegundos enteros desde 0. dosya también guarda el número de versión actual con la referencia. Las respuestas no tienen referencias propias.

## Pasos

1. Abre la versión actual y elige **Comentarios**. Ve a la página o al momento deseado antes de enfocar el campo del nuevo comentario. En contenido multimedia, enfocarlo pausa la reproducción y recoge la posición.
2. Resume lo aprobado, lo pendiente y los cambios que debe incorporar la versión sustituta. Menciona a un revisor con permiso si el traspaso requiere atención.
3. Envía el comentario y usa su control de página o tiempo para comprobar la ubicación. Mantén el texto por debajo de 5.000 caracteres y no superes 20 menciones.
4. Usa el proceso de versiones del archivo para subir el sustituto solo cuando el contexto sea visible en el hilo.
5. Reabre **Comentarios** en la versión nueva. Si un comentario con referencia es de una versión anterior, dosya muestra `vN`. Al seleccionarlo indica **El comentario se dejó en la versión vN**, sin dar a entender que la posición antigua corresponde a los datos actuales.
6. Añade un comentario de la versión actual si el documento o contenido multimedia necesita otra referencia. Editar el mensaje antiguo no cambia su referencia original de versión.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Hilo de Launch review.pdf junto a Detalles del archivo para conservar decisiones antes de subir una versión sustituta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra dónde dejar un contexto duradero al comprobar la identidad y las propiedades del archivo. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué se conserva y qué cambia.** Subir una versión no borra la conversación. Se conservan el texto, el autor, la hora y la referencia de versión de los comentarios anteriores. Las páginas y posiciones multimedia pueden dejar de señalar el mismo contenido visual. Sigue la marca `vN` en vez de suponer que son equivalentes.

**Si falta el contexto.** Comprueba que publicaste en el ID de archivo correcto antes de subir. Un comentario eliminado no se puede restaurar desde un historial. Escribe otro mensaje que identifique expresamente la versión anterior y el origen de la información recuperada.

## Resultado esperado

El sustituto pasa a ser la versión actual del archivo. La revisión anterior sigue legible y vinculada de forma visible a su contexto `vN` original. Las nuevas opiniones pueden usar otra referencia de la versión actual.

## Guías relacionadas

- [Entiende las referencias en conversaciones de archivos](/files/comments-and-replies)
- [Reabre el mismo hilo tras cambiar de versión](/files/comments-open-file-thread)
