---
{
  "articleId": "hc-copy-name-conflict",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un conflicto de nombre de archivo al copiar",
  "summary": "Resuelve un conflicto al copiar sin sobrescribir el destino, entiende los nombres Copy of y vuelve a intentarlo con un nombre o una carpeta únicos.",
  "category": "files",
  "articleSlug": "copy-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/api/src/pages/api/files/[id]/copy.ts, apps/api/src/lib/repo/file-copy.ts y apps/web/src/pages/files.tsx el 2026-10-14. No se intentó copiar en producción.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "conflicto de nombre de copia",
    "detalles y copia de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "ca2cde9e053c2fe5fc2fad639d3f296223a05c761f15a1fabc78e1f80342cff8"
}
---
dosya nunca sustituye un archivo existente al copiar sin avisar. En la web, Archivos copia al instante en la carpeta actual: no pide un destino ni abre un diálogo para resolver conflictos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" alt="Mapa en modo claro y oscuro: abrir Archivos, copiar, revisar el conflicto de nombre y confirmar el destino sin sobrescribir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa de cada tema muestra cómo comprobar los conflictos y la necesidad de usar nombres distintos para conservar ambos archivos. <a class="workflow-map-full" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Nombre automático.** En la carpeta de origen se usa `Copy of {filename}`. Si copias desde otro cliente o la API a otra carpeta, se usa el nombre original. Si ya existe, la API devuelve `A file with this name already exists in the target folder`, con estado 409.

## Pasos

1. En **Archivos**, abre la carpeta del original. Busca `Copy of {filename}` antes de elegir **Copiar** en su menú.
2. Si no hay conflicto, pulsa **Copiar**. La web confirma **Copiado — Se ha añadido una copia a esta carpeta.**
3. Si aparece **No se copió — No se pudo copiar el archivo.**, actualiza la carpeta y busca el nombre automático. La web no muestra el detalle del conflicto que devuelve la API.
4. Para conservar ambos archivos, renombra o mueve el `Copy of …` existente y vuelve a intentarlo. En un cliente que permita indicar el nombre o el destino, puedes elegir un nombre único.
5. Comprueba que el ID y el contenido del archivo que ya estaba en el destino sigan intactos. Abre la copia aparte y confirma que tenga una identidad nueva.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista de Campaign overview.png con Detalles de tamaño, tipo, región, remitente, fechas y origen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Los metadatos del visor permiten distinguir el archivo que ya existía en el destino de la copia nueva. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Permisos y almacenamiento.** Necesitas `upload_files`, acceso al origen y al destino y cuota en el espacio de trabajo para el tamaño completo del archivo. Un bloqueo propio o de una carpeta superior puede impedir el acceso al origen; una copia de seguridad de WordPress protegida rechaza contenido nuevo. Si hay una restricción de carpeta, ambos deben estar dentro de su ámbito.

**Otros fallos.** La API puede devolver `This file is locked and cannot be copied`, `This file is inside a locked folder. Unlock the folder to copy it.`, `You don't have permission to copy files`, `Target folder not found`, errores de cuota/tamaño de credencial, `Source file not found in storage` o `Could not copy file in storage`. Corrige la causa y conserva el archivo existente en el destino.

## Resultado esperado

El archivo original del destino se conserva byte por byte. Si el reintento funciona, se crea una copia con identidad propia y nombre único que consume almacenamiento equivalente al tamaño del objeto copiado.

## Guías relacionadas

- [Previsualiza ambos antes de resolver el conflicto](/files/preview-files)
- [Renombra o mueve el archivo existente en el destino](/files/organize-files)
