---
{
  "articleId": "hc-file-choose-move-or-copy",
  "locale": "es",
  "revision": 1,
  "title": "Elige entre mover o copiar un archivo",
  "summary": "Mueve para cambiar de carpeta el mismo archivo o copia para crear otro elemento almacenado. Comprueba los permisos, la cuota y la identidad.",
  "category": "files",
  "articleSlug": "file-choose-move-or-copy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/copy.ts y apps/api/src/lib/repo/file-copy.ts el 2026-10-14. No se ejecutaron cambios en producción.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "elegir mover o copiar archivo",
    "precauciones para mover y copiar archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "64857593ac1bc76630062cb380f9a95619549760ee1efbe361103c906c636b16"
}
---
Elige **Mover a…** para trasladar el mismo archivo a otra carpeta o **Copiar** si necesitas un segundo archivo independiente y tienes almacenamiento disponible para otro objeto completo.

<figure class="help-screenshot"><a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp"><img src="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp" alt="Cuatro pasos: Mover para cambiar de carpeta, Copiar para crear un segundo elemento y comprobar la cantidad final." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa distingue la identidad y la cantidad de elementos al mover o copiar. <a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Mover.** Conserva el ID del archivo, los bytes, las versiones y el almacenamiento; cambia la referencia de carpeta. El archivo deja de aparecer en la ruta antigua. En la web se abre **Mover a carpeta**: puedes buscar, desplegar el árbol, elegir **Raíz**, crear una carpeta o pulsar **Cancelar** o **Mover**.

**Copiar.** En la web, **Copiar** actúa al instante en la carpeta actual y usa `Copy of {filename}`. Crea un ID de archivo y un objeto de almacenamiento nuevos, registra al usuario y al cliente actuales como autor de la subida y origen, y reserva el tamaño completo. El original queda intacto.

## Pasos

1. Decide si los enlaces, los comentarios y las versiones deben seguir vinculados a la identidad de un único archivo. En ese caso, usa **Mover a…**; para poder renombrar, mover o borrar dos archivos por separado, usa **Copiar**.
2. Confirma que tienes `upload_files`. El destino debe pertenecer al mismo espacio de trabajo, ser visible, estar desbloqueado y encontrarse dentro del ámbito permitido.
3. Para mover, abre el menú contextual, elige **Mover a…**, selecciona una carpeta en **Mover a carpeta** y pulsa **Mover**. El aviso de éxito es **Movido — Se ha movido el archivo.**
4. Para copiar, permanece en la carpeta de origen y pulsa **Copiar**. El aviso de éxito es **Copiado — Se ha añadido una copia a esta carpeta.**
5. Al mover, comprueba que haya un archivo con el mismo ID en la nueva ruta; al copiar, dos identidades distintas y más almacenamiento ocupado.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Mover a carpeta sobre Archivos: Buscar carpetas, Raíz, Projects, Brand assets, Client contracts, Cancelar y Mover." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La captura muestra el selector de destino de Mover. Copiar en la web no abre este diálogo. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Restricciones.** Los archivos bloqueados o con carpetas superiores bloqueadas impiden ambas acciones. Mover a un destino bloqueado devuelve `Target folder is locked`. Puedes copiar desde una copia de seguridad de WordPress protegida, pero no a ella; no puedes mover archivos hacia una copia activa protegida ni desde ella. Ninguna acción sobrescribe un archivo del mismo nombre en el destino.

**Fotos en directo.** La web copia la foto y su vídeo asociado por separado. Si se copia la foto pero falla el vídeo, aparece **Copiado — Se ha copiado la foto, pero no se ha podido copiar su vídeo.** Revisa ambos antes de dar la pareja por completa.

## Resultado esperado

Mover deja un archivo con la misma identidad en otra carpeta, sin ocupar más almacenamiento. Copiar conserva el original y crea otro archivo independiente que consume la asignación correspondiente a su tamaño completo.

## Guías relacionadas

- [Mueve o renombra un elemento existente](/files/move-and-rename)
- [Crea una copia independiente de un archivo](/files/copy-file)
