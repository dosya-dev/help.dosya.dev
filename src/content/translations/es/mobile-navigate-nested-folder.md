---
{
  "articleId": "hc-mobile-navigate-nested-folder",
  "locale": "es",
  "revision": 1,
  "title": "Navega hasta una carpeta muy anidada en el móvil",
  "summary": "Llega a una carpeta muy anidada con la cabecera del espacio de trabajo, el título actual y la navegación para volver. Ten en cuenta que la búsqueda abarca todo el espacio de trabajo.",
  "category": "files",
  "articleSlug": "mobile-navigate-nested-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/(tabs)/(files)/index.tsx, apps/mobile/app/(tabs)/(files)/folder/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/src/files/FolderRow.tsx y apps/mobile/app/search.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "navegar a carpeta anidada en el móvil",
    "Navegación y búsqueda en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccb30b4b7a0faad110bb2f3a3b833585e125e695eee962521cc89de2537e30a4"
}
---
Las carpetas móviles se abren en una pila de pantallas. Cada una crea una ruta con su nombre como título nativo. El navegador Archivos actual no muestra una ruta de navegación completa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" alt="Carpetas anidadas: confirma espacio de trabajo, abre filas en orden, comprueba el título nativo actual, vuelve si hace falta y verifica la lista final de archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Carpetas anidadas: confirma el espacio de trabajo, abre carpetas en orden, revisa título y recuento, vuelve si te equivocas y verifica la lista final. <a class="workflow-map-full" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Las filas muestran nombre, recuento, bloqueo, ocultación si corresponde y una flecha. Buscar desde la cabecera de una carpeta busca en todo el espacio de trabajo activo, no solo en esa carpeta.

## Pasos

1. Confirma el espacio de trabajo activo en la cabecera de Archivos antes de entrar en la ruta.
2. Abre la primera carpeta y comprueba que su nombre sea el título.
3. Sigue una a una y compara nombre y recuento de cada fila con la ruta deseada.
4. Usa la flecha nativa para volver en cuanto te equivoques; no hay selector de tramos de ruta.
5. En el nivel final, verifica título, archivos esperados, filtro, orden y lista o cuadrícula.
6. Abre el archivo deseado y confirma nombre y vista previa antes de guardar, compartir, mover o eliminar.

### Búsqueda dentro de una carpeta

La lupa de la cabecera abre **Buscar**, pero la consulta API solo se limita al espacio de trabajo activo. Los resultados pueden proceder de otras carpetas. Las filas no muestran ruta; usa tamaño, fecha de incorporación, vista previa y detalles para distinguir nombres iguales.

### Estados de carga y acceso

**No se pudieron cargar los archivos.** ofrece **Reintentar**; no es una carpeta vacía. **Esta carpeta está vacía** indica que se cargó la lista sin filas visibles. Un candado indica restricciones; un rol confinado puede no poder navegar por encima o fuera de su raíz asignada.

Deslizar para actualizar recarga la carpeta actual. La paginación carga más páginas al acercarte al final; no des por completa una carpeta grande hasta que acabe la carga al pie.

## Resultado esperado

La cabecera nativa nombra la carpeta en cada nivel, volver retrocede una pantalla y la lista final de archivos pertenece al espacio de trabajo y ruta de carpeta elegidos. La búsqueda sigue abarcando todo el espacio de trabajo.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Cambia de cuenta móvil](/account/mobile-switch-account)
