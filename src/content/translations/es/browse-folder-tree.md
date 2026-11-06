---
{
  "articleId": "hc-browse-folder-tree",
  "locale": "es",
  "revision": 1,
  "title": "Recorre una estructura profunda de carpetas",
  "summary": "Usa la ruta de navegación en carpetas anidadas y los selectores de destino: expansión por niveles, búsqueda tras 250 ms, máximo 50 resultados, alcance del rol y confirmación.",
  "category": "files",
  "articleSlug": "browse-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/components/folder-tree.tsx y apps/web/src/lib/folders.ts. No se volvió a probar la navegación de producción. Corrección puntual del estado vacío comprobada el 2026-10-22 con apps/web/src/components/folder-tree.tsx: la raíz vacía muestra un indicador mientras rootsLoading es true; Aún no hay carpetas aparece después de esa comprobación de carga. La fecha de revisión integral y las capturas conservan su alcance original. No se navegó en producción.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "recorrer árbol de carpetas",
    "gestión de carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5f49b5fc682cc963a8326f317280332b9b1e8c5b68fdeec22108df23e4af87a"
}
---
dosya presenta carpetas en dos interfaces relacionadas: **Archivos** abre una ubicación cada vez con su ruta de navegación; los diálogos de mover y guardar muestran un árbol de destinos cargado por niveles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" alt="Navegación: sigue la ruta de navegación de Archivos, despliega carpetas por niveles, espera 250 ms al buscar, elige el destino exacto y confirma una vez." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sigue la ruta de navegación de Archivos, despliega carpetas por niveles, espera 250 ms al buscar, elige el destino exacto y confirma una vez. <a class="workflow-map-full" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Confirma el espacio de trabajo activo. **Raíz** es la ubicación más alta accesible para tu rol; los miembros con acceso limitado a una carpeta no salen de su carpeta asignada.
- Las ramas bloqueadas, ocultas o inaccesibles pueden no aparecer o rechazar el acceso.
- Abrir y seleccionar carpetas es de solo lectura hasta confirmar una acción como **Mover aquí** o **Guardar aquí**.

## Pasos

1. En **Archivos**, abre una carpeta. El panel muestra su contenido y la ruta añade su nombre.
2. Recorre los segmentos. Usa la ruta para volver a una carpeta superior conocida y comprueba que el panel corresponda al camino previsto.
3. En un selector de mover o guardar, despliega **Raíz** o una carpeta visible. Los hijos se cargan por nivel, sin descargar todo el árbol del espacio de trabajo.
4. Para estructuras largas, escribe en **Buscar carpetas…**. Tras 250 ms devuelve hasta 50 coincidencias del servidor con su contexto de carpetas superiores.
5. Elige la fila de destino exacta. Si se permite crear, usa **Nueva carpeta en «nombre»** o **Nueva carpeta en la raíz**; el éxito indica **Carpeta creada** y **«nombre» ya está lista para usar.**
6. Confirma la operación solo tras revisar la carpeta resaltada y su ruta. Cerrar antes de confirmar deja los archivos intactos.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Mover a carpeta: Buscar carpetas, Raíz, Projects seleccionado, dos carpetas del mismo nivel, Nueva carpeta en Projects, Cancelar y Mover." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>El selector mostrado resalta **Projects** bajo **Root**; nada se mueve hasta pulsar **Move**. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Estados vacíos y errores

Una raíz vacía tras cargar indica **Aún no hay carpetas**. La búsqueda puede indicar **Ninguna carpeta coincide con «consulta»**. Crear una carpeta puede fallar con **No se pudo crear la carpeta**. Si cambió el rol o el bloqueo con el selector abierto, actualiza el espacio de trabajo y reconstruye la ruta; no des por hecho que puedes escribir en la fila anterior.

Elegir en el selector no cambia la ubicación de Archivos. Navegar por el panel tampoco confirma un movimiento ni un guardado pendiente desde un archivo comprimido.

## Resultado esperado

La ruta de Archivos identifica el contenido abierto y el selector resalta el destino accesible previsto. Ningún objeto cambia de ubicación hasta que su confirmación independiente tiene éxito.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos o carpetas](/files/move-and-rename)
