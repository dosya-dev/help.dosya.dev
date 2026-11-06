---
{
  "articleId": "hc-file-breadcrumbs",
  "locale": "es",
  "revision": 1,
  "title": "Confirma la ubicación de archivos con la ruta de navegación",
  "summary": "Usa la ruta de navegación desde una carpeta anidada, vuelve a la raíz con seguridad, conserva el filtro actual y resuelve rutas ausentes o bloqueadas.",
  "category": "files",
  "articleSlug": "file-breadcrumbs",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts y apps/web/src/pages/files.test.tsx el 2026-10-14. No se probó la navegación en producción.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ruta de navegación de archivos",
    "detalles y copia de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "52b7e066aa3bfe0d8fbdb48dc589d12d5188aac3c8940db50c3939966b7ef6ef"
}
---
La ruta de navegación muestra las carpetas superiores de la ubicación actual de Archivos. Cada segmento permite navegar; el icono de inicio vuelve a la raíz del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos en modo claro y oscuro: abrir Archivos, recorrer cada nivel, confirmar la ruta completa de carpetas superiores y actualizar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa adaptado al tema muestra cómo la ruta identifica la jerarquía actual de carpetas. <a class="workflow-map-full" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Dónde aparece la ruta de navegación.** El explorador normal muestra el control de inicio y las carpetas superiores de `listing.breadcrumbs`. Las bibliotecas de Fotos, Vídeos y Documentos muestran su título y el ámbito de todas las carpetas en lugar de esa ruta.

## Pasos

1. Abre **Archivos** en el espacio de trabajo previsto y entra en la carpeta más profunda que necesites.
2. Lee la ruta de izquierda a derecha. Los nombres largos pueden truncarse y no hay descripción emergente: abre un segmento y comprueba el título del navegador y el contenido si dos niveles se parecen.
3. Pulsa un segmento superior para ir directamente a esa carpeta. dosya borra la selección y actualiza la carpeta y la página en la URL.
4. Pulsa inicio para volver a la raíz. El filtro actual sigue activo al navegar: una carpeta superior aparentemente vacía puede estar filtrada.
5. Comprueba el título y el contenido para confirmar que el segmento elegido es la ubicación actual.

**Acceso y bloqueos.** El servidor devuelve la ruta de navegación solo de carpetas visibles para el miembro conectado. La restricción a una carpeta puede impedir acceder a niveles superiores; una carpeta con bloqueo completo puede exigir que la desbloquees antes de mostrar su contenido. Una carpeta oculta o eliminada también puede impedir que se abra una URL guardada.

**La ruta parece incorrecta.** Quita el filtro de archivos, vuelve al inicio y sigue los nombres conocidos. Mover un archivo cambia su referencia de carpeta: una ruta anotada puede estar anticuada aunque el archivo siga existiendo en otro lugar. La ruta de navegación identifica la ubicación; no registra movimientos anteriores.

**Qué cambia al navegar.** Abrir un segmento cambia la lista actual y reinicia la selección. No mueve, copia, renombra ni elimina elementos ni altera el almacenamiento del espacio de trabajo.

## Resultado esperado

Archivos muestra la carpeta superior o raíz elegida, la URL refleja esa carpeta y la ruta coincide con la jerarquía visible. Navegar no cambia los datos de los archivos.

## Guías relacionadas

- [Abre un archivo tras seguir su ruta de carpetas](/files/preview-files)
- [Gestiona carpetas desde la ubicación encontrada](/files/organize-files)
