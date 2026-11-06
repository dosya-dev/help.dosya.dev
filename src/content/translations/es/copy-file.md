---
{
  "articleId": "hc-copy-file",
  "locale": "es",
  "revision": 1,
  "title": "Copia un archivo en otra carpeta",
  "summary": "Copia un archivo en otra carpeta, comprueba el almacenamiento de la copia y resuelve problemas de nombre, permisos, bloqueo, cuota o Foto en directo.",
  "category": "files",
  "articleSlug": "copy-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/copy.ts y pruebas de conflicto, cuota, destino y metadatos. No se probó el comportamiento en producción al actualizar la documentación.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "copiar archivo",
    "detalles y copia de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4572b08a139be1e58006cfb0d21c60a44ae55868f4b24647ac6afc4510af8e13"
}
---
Al copiar se crea un ID de archivo nuevo y un segundo objeto almacenado en el mismo espacio de trabajo. El original no cambia; el uso aumenta en el tamaño completo del archivo en bytes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-file-workflow-map-2026-10-14.webp" alt="Copiar en dosya: archivo original, destino, reserva de almacenamiento y dos filas independientes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Una copia correcta reserva almacenamiento para otro archivo antes de añadir una fila independiente en el destino. <a class="workflow-map-full" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Necesitas `upload_files`, pertenecer al espacio de trabajo de origen y tener acceso a ambos destinos según las restricciones de carpetas.
- No puedes copiar un archivo con bloqueo propio; un bloqueo completo en una carpeta superior puede impedir el acceso al origen. Puedes copiar desde una copia de seguridad de WordPress bloqueada, pero no a ella.
- Revisa la cuota y el tamaño máximo por archivo de la credencial. La copia se trata como un archivo nuevo y puede rechazarse antes de transferir bytes.
- Elige un destino donde no exista el nombre que tendrá la copia: nunca se sobrescribe un archivo existente.

## Pasos

1. Según la plataforma:
   - Móvil: abre las acciones, elige **Hacer una copia**, navega por **Copiar en…** y pulsa **Copiar aquí**.
   - Escritorio: elige **Copiar en…**, selecciona una carpeta en **Copiar «nombre de archivo»** y pulsa **Copiar aquí**.
   - Web: **Copiar** añade la copia al instante en la carpeta abierta. Para copiarla a otra, usa **Mover a…** en la fila nueva.
2. Si eliges otra carpeta, confirma que el destino esté activo y pertenezca al mismo espacio de trabajo.
3. Solicita una copia y espera a ver **Copiado**, **Copiado correctamente** o **Se ha añadido una copia a esta carpeta.**
4. Abre el destino y compara el nombre, el tamaño y el contenido con el original.
5. Comprueba que el original siga ahí: puedes renombrar, mover, compartir, versionar y eliminar cada archivo por separado.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista previa para comparar los detalles del original con el archivo recién copiado en el destino." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Compara el contenido y los bytes; distingue la copia del original por sus distintos ID y ubicaciones. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

En el destino hay otra fila y otro objeto. Si copias a otra carpeta, se conserva el nombre; en la misma, sin un nombre explícito, se usa **Copy of filename**. Se conservan el hash y las fechas del original, pero los enlaces y los cambios posteriores no vinculan los dos archivos.

## Solución de problemas

- **«You don’t have permission to copy files.»** Al rol le falta `upload_files`.
- **«A file with this name already exists in the target folder.»** Renombra o mueve el archivo existente o cambia de destino. Repetir en el mismo lugar puede causar un conflicto con **Copy of …**.
- **«Target folder not found.»** Actualiza el selector: la carpeta se ha eliminado, está oculta o desactualizada, o pertenece a otro espacio.
- **Rechazo de almacenamiento o tamaño máximo.** Libera espacio, aumenta la asignación del espacio de trabajo si puedes o usa una credencial que admita el tamaño del original.
- **Foto en directo avisa de que solo se ha copiado la foto.** La web y el escritorio solicitan el vídeo por separado. Si falla el vídeo, la foto ya se ha copiado: borra la copia incompleta o copia el vídeo aparte antes de repetir.
- **«Source file not found in storage.»** Hay metadatos, pero no se puede leer el objeto. Reintentar no recupera los bytes ausentes: restaura una versión intacta o contacta con soporte.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Organiza archivos](/files/organize-files)
