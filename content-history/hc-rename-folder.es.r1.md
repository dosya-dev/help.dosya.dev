---
{
  "articleId": "hc-rename-folder",
  "locale": "es",
  "revision": 1,
  "title": "Renombra una carpeta sin perder contenido",
  "summary": "Renombra una carpeta de dosya sin mover ni resubir contenido, con límites exactos y solución de conflictos de nombre o permisos.",
  "category": "files",
  "articleSlug": "rename-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/rename.ts, packages/shared/src/validation/policy.ts y pruebas de conflictos al renombrar. No se probó comportamiento de producción al actualizar documentación.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "renombrar carpeta",
    "gestión de carpetas",
    "ayuda de dosya",
    "almacenamiento en nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "47f2ec9de66b02a2d2d2779163851f64e174d1844004d321e8529a5292b7c4da"
}
---
Renombrar cambia el nombre bajo el mismo padre. El ID de carpeta, descendientes, bytes de archivos almacenados y uso del espacio de trabajo no cambian.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-folder-workflow-map-2026-10-14.webp" alt="Diálogo Renombrar para cambiar nombre manteniendo carpeta superior y árbol descendiente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escribe el nombre nuevo en la misma fila de carpeta y actualiza listados por ruta de su padre. <a class="workflow-map-full" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Tu rol necesita `rename_folders`. Web, móvil y escritorio ocultan **Renombrar** si falta.
- Un solo tramo de 1 a 100 caracteres tras recortar espacios. No admite `/`, `\`, controles, `.` ni `..`.
- Comprueba que no haya otra carpeta activa del mismo padre con ese nombre: rechaza colisión, no fusiona.
- No permite renombrar dentro de copia de seguridad WordPress bloqueada ni si contiene relación de copia protegida hasta que ese bloqueo lo permita.

## Pasos

1. Abre el menú contextual o las acciones y pulsa **Renombrar**.
2. En **Renombrar**, cambia el nombre. No uses ruta anidada; para cambiar padre usa **Mover a…**.
3. Pulsa **Renombrar** o Intro.
4. Espera **Renombrado** o **Se ha cambiado el nombre (carpeta).**
5. Actualiza la carpeta superior y abre la carpeta renombrada.
6. Revisa la ruta y un archivo anidado para confirmar árbol disponible.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Árbol con carpeta renombrada en la misma ubicación superior." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Sigue en el mismo nivel del árbol; solo cambia su tramo de ruta para sincronización y protocolos. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El mismo ID bajo el mismo padre con un nombre nuevo, sin reescribir carpetas ni archivos hijos. Compartir por ID sigue apuntando ahí. WebDAV, S3, sincronización de escritorio o marcadores con ruta antigua deben actualizarla.

## Solución de problemas

- **«Name is required.»** Pon al menos un carácter que no sea espacio.
- **«El nombre supera 100 caracteres.»** Acorta: cuenta tras recortar espacios.
- **«El nombre contiene caracteres no válidos.»** Quita separadores, controles o nombre completo `.` o `..`.
- **«A folder with this name already exists in this folder.»** Elige un nombre único entre hermanos. El rechazo deja el nombre y el contenido intactos.
- **«You don’t have permission to rename folders.»** Pide `rename_folders` al administrador del espacio de trabajo.
- **Otro dispositivo muestra antiguo.** Actualiza el directorio o espera la próxima instantánea de sincronización. No crees una segunda carpeta por un listado desactualizado.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
