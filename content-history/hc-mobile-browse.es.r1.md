---
{
  "articleId": "hc-mobile-browse",
  "locale": "es",
  "revision": 1,
  "title": "Explora copias de seguridad de archivos en el móvil",
  "summary": "Cambia al espacio de trabajo correcto, explora o busca carpetas, carga más resultados y abre una copia de seguridad sin confundirla con el original del teléfono.",
  "category": "files",
  "articleSlug": "mobile-browse-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con implementaciones locales de apps/mobile/src/files/FileBrowser.tsx, WorkspaceHeader.tsx, api.ts, hooks.ts y apps/mobile/app/search.tsx y sus pruebas. No se comprobó contenido de producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-search-files",
    "hc-preview-files",
    "hc-switch-workspaces",
    "hc-mobile-rename-file",
    "hc-mobile-move-file"
  ],
  "keywords": [
    "explorar archivos en el móvil",
    "vista previa móvil de archivos",
    "fotos con copia de seguridad",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "1be2e36dc837713f527bb2341c81f6e3aad1a17fead4be642198b8fc2d73ba42"
}
---
La sección Archivos del móvil lista el espacio de trabajo activo según pertenencia, confinamiento a carpetas, visibilidad, carpeta actual y filtro. Un archivo de la nube es independiente del original que pueda seguir en la fototeca del teléfono.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" alt="Exploración móvil en la nube: elige espacio de trabajo, filtros de carpeta, búsqueda, paginación y vista previa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma el alcance del espacio de trabajo antes de filtrar, buscar o abrir un archivo del listado en la nube. <a class="workflow-map-full" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos**. Usa el nombre del espacio de trabajo de arriba para cambiar si la copia de seguridad está en otro.
2. Desde la raíz, entra en **Mobile Backup**, el nombre del dispositivo, **Camera Roll**, el año y el mes de dos dígitos. El motor organiza por mes de captura local del teléfono.
3. Elige **Todos**, **Documentos**, **Imágenes**, **Vídeos** u **Oculto**. Los ocultos siguen sujetos a visibilidad; el filtro no revela lo que tu cuenta no puede ver.
4. En **Todos**, elige **Más reciente**, **Más antiguo**, **Nombre A-Z**, **Nombre Z-A**, **Más grande** o **Más pequeño**. Alterna lista y cuadrícula. Las bibliotecas multimedia y de documentos tienen su presentación y no ofrecen todos los controles de orden de la raíz.
5. En **Archivos**, desliza hacia abajo para actualizar tras una subida. Al acercarte al final se carga la siguiente página de la API: la primera no siempre es toda la carpeta.
6. Toca un archivo para abrir su visor compatible. Anterior/siguiente recorre lo cargado de esta lista; carga más páginas antes de abrir si esperas llegar a un elemento posterior.
7. Si desconoces la ubicación, pulsa **Buscar** en la cabecera. Escribe un nombre en **Buscar archivos y carpetas**, elige **Todos**, **Archivos** o **Carpetas** y ordena por **Nombre A-Z**, **Nombre Z-A**, **Más recientes primero** o **Más antiguos primero**.

Búsqueda y carpetas permanecen en el espacio de trabajo activo. Un miembro confinado empieza en su raíz permitida y no puede salir de ella navegando. Los permisos del rol gobiernan acciones como **Crear carpeta**, renombrar, mover o subir; abrir no implica poder cambiar el archivo.

En Fotos en directo, la cuadrícula puede agrupar imagen y vídeo como un elemento visual. La lista puede mostrar el archivo emparejado debajo. Esa diferencia no crea ni elimina objetos guardados.

Si falla el listado, Archivos muestra **No se pudieron cargar los archivos.** y **Reintentar**. **Esta carpeta está vacía** indica que la carpeta y filtro actuales no devolvieron elementos visibles. La búsqueda usa **No hay resultados** si una consulta no vacía no encuentra archivos ni carpetas visibles. Revisa espacio de trabajo, carpeta, nombre buscado, filtro y alcance del rol antes de asumir que la copia de seguridad perdió el elemento.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de descarga de los clientes móviles con Archivos, cabecera del espacio de trabajo, búsqueda y visores." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Instala el cliente nativo correspondiente para explorar objetos de la nube y usar los visores de su plataforma. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Actualizar el espacio de trabajo y la carpeta correctos muestra el objeto de copia de seguridad en su ruta del mes de captura. Abrirlo usa el visor móvil sin cambiar el original de la fototeca ni los bytes de la nube.

Para verificar una copia reciente, compara nombre y destino con el estado de Copia de seguridad. Eliminar el original del teléfono no quita la copia en la nube; eliminar o cambiar el archivo de la nube es otra acción sujeta a permisos del espacio de trabajo.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Previsualiza archivos](/files/preview-files)
- [Cambia de espacio de trabajo](/account/switch-workspaces)
- [Renombra un archivo desde el móvil](/files/mobile-rename-file)
- [Mueve un archivo desde el móvil](/files/mobile-move-file)
