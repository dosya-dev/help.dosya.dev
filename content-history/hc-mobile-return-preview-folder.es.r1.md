---
{
  "articleId": "hc-mobile-return-preview-folder",
  "locale": "es",
  "revision": 1,
  "title": "Vuelve de una vista previa móvil a la misma carpeta",
  "summary": "Vuelve de una vista previa con Volver, verifica el título de carpeta o Buscar y recupérate con seguridad si no hay una ruta de carpeta en el historial.",
  "category": "files",
  "articleSlug": "mobile-return-preview-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/FileBrowser.tsx y apps/mobile/app/search.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "volver de vista previa móvil a carpeta",
    "Navegación y búsqueda en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a16da1c53949830eb75299cf5657db5f439709e727254076aebb292981c0c8b"
}
---
**Volver**, arriba a la izquierda del visor, usa el historial. Solo vuelve a la carpeta si esta abrió el archivo; si vino de **Buscar**, vuelve a Buscar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" alt="Vuelta desde vista previa móvil: anota la carpeta o Buscar, abre un archivo, usa Volver y comprueba ruta y espacio de trabajo recuperados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El flujo usa el título de carpeta y el historial nativo para volver porque la sección Archivos del móvil no muestra una ruta de navegación. <a class="workflow-map-full" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los controles pueden ocultarse al ver multimedia en modo inmersivo. Toca una vez para mostrarlos y usa la flecha **Volver**. Deslizar entre archivos cambia la vista previa, sin crear una entrada de navegación por archivo.

## Pasos

1. Antes de abrir, anota el espacio de trabajo activo y título de carpeta o confirma que esté visible **Buscar**.
2. Abre el archivo desde esa lista y desliza al vecino que quieras examinar si hace falta.
3. Toca una vez si los controles están ocultos y pulsa la flecha **Volver** de arriba a la izquierda.
4. Confirma que desde una carpeta vuelvas a ella y desde búsqueda, a los resultados de Buscar.
5. Al volver, comprueba el espacio de trabajo antes de cambiar un archivo; Volver no cambia de espacio de trabajo deliberadamente.
6. Si no es el destino correcto, abre **Archivos**, elige el espacio de trabajo deseado y entra de nuevo siguiendo las carpetas desde su raíz actual.

Volver del sistema Android usa el mismo historial. El visor no garantiza conservar un desplazamiento concreto si la lista se ha actualizado; un enlace directo puede no tener una carpeta previa en el historial. FileBrowser recibe rutas internamente para otras funciones, pero no muestra una ruta de navegación: oriéntate por el título visible y el historial nativo para volver.

## Resultado esperado

Volver cierra el visor y muestra la ruta que lo abrió. El título de carpeta o Buscar confirma el destino; un enlace directo sigue su historial nativo real, sin inventar una ruta de carpeta.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Cambia de cuenta móvil](/account/mobile-switch-account)
