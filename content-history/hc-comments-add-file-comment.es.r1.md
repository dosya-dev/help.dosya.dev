---
{
  "articleId": "hc-comments-add-file-comment",
  "locale": "es",
  "revision": 1,
  "title": "Añade un comentario a un archivo de dosya",
  "summary": "Añade comentarios con referencias de página o reproducción, menciones y contexto de revisión. Confirma el autor, la hora y el estado de entrega a los destinatarios.",
  "category": "files",
  "articleSlug": "comments-add-file-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx y apps/api/src/pages/api/comments/index.ts el 2026-10-14. Estas instrucciones basadas en el código no son una prueba básica en producción.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "añadir comentario a archivo",
    "comentarios y respuestas de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "520ac4ee0721d3e944da22e97d4c74c1c2be0e61ec02b4098be1c5c2682864d0"
}
---
Los comentarios conservan las decisiones de revisión junto al archivo. En el visor web también pueden recoger la página del PDF o la posición de reproducción activa al poner el foco en el campo.

<figure class="help-screenshot"><a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp" alt="Cuatro pasos para comentar un archivo: abre Comentarios, escribe una prueba breve, confirma el autor y la hora y actualiza el hilo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra cómo publicar un comentario de archivo y comprobar que sigue en el hilo. <a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar.** Inicia sesión en el espacio de trabajo del archivo. Necesitas pertenencia, acceso al archivo y el permiso `access_files`. Desbloquea primero las carpetas con bloqueo completo. El bloqueo de descarga del propio archivo no impide la conversación.

## Pasos

1. Abre **Archivos**, elige el archivo y abre su vista previa. Pulsa **Comentarios** en el inspector. El número junto a la pestaña cuenta los mensajes del archivo.
2. En un PDF, muestra la página deseada antes de enfocar el campo. En audio o vídeo, ve antes al momento correspondiente. dosya guarda páginas desde 1 o posiciones de reproducción en milisegundos enteros desde 0.
3. En **Escribe un comentario… Usa @ para mencionar**, escribe la decisión, el cambio solicitado y detalles de ubicación suficientes para reconocerlo después. Se quitan espacios de los extremos y debe quedar texto. El máximo son 5.000 caracteres y el contador aparece al superar 4.500.
4. Escribe `@` para elegir a un compañero que pueda ver el archivo. El selector espera 150 ms tras escribir, busca entre un máximo de 50 miembros aptos y muestra hasta 10 opciones. Un comentario puede mencionar como máximo a 20 personas.
5. Pulsa **Enviar** o Enter. Usa Shift+Enter para un salto de línea. Enter no envía durante la composición de un método de entrada.
6. Confirma tu nombre y la hora en el mensaje. Si añadiste una página o un punto de reproducción, usa su referencia para volver al contexto.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Comentarios de dosya para Launch review.pdf con mensajes por fecha, panel de detalles del archivo y campo para escribir." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La imagen muestra la conversación de Launch review.pdf junto a las propiedades del archivo, Ver archivo, Descargar y el campo de mensaje. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué reciben los demás.** Cada miembro mencionado con permiso recibe un aviso. Si no eres el propietario del archivo, también se le avisa. Los demás participantes pueden recibir un aviso si no se les incluyó ya como propietario o persona mencionada. Las notificaciones de comentarios de carpetas son distintas y no se usan en este flujo.

**Si no se publica.** `Comment body is required` indica que no quedó texto al quitar espacios. Acorta el texto ante `Comment too long (max 5000 characters)`. `Too many mentions (max 20)` exige quitar destinatarios. En los demás casos, el visor muestra **No se pudo publicar el comentario** y la página independiente, **No se pudo publicar el comentario. — No se pudo publicar tu comentario.** Actualiza antes de reintentar para no duplicar un éxito tardío.

## Resultado esperado

El comentario aparece una sola vez por orden de antigüedad, con tu identidad y la hora. Las referencias opcionales de página, reproducción y versión siguen vinculadas al mensaje. Se omiten, sin revelar sus identidades, los candidatos a menciones que no tienen acceso.

## Guías relacionadas

- [Revisa el flujo completo de comentarios de archivos](/files/comments-and-replies)
- [Abre un archivo en el visor de vista previa](/files/preview-files)
