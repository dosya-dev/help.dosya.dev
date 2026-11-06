---
{
  "articleId": "hc-clear-file-selection",
  "locale": "es",
  "revision": 1,
  "title": "Borra una selección de varios archivos",
  "summary": "Quita la selección de archivos y carpetas desde la barra de Archivos, conoce cuándo se borra automáticamente y evita actuar sobre elementos anteriores.",
  "category": "files",
  "articleSlug": "clear-file-selection",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts y apps/web/src/lib/library-request.ts. No se probó el flujo de selección en Archivos de producción.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "borrar selección de archivos",
    "acciones de archivo por lotes",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2096885fd11a1cba87f47c0703f116210778ac6ad14a475b1497f28ac8c4f9cc"
}
---
Archivos en la web guarda los ID seleccionados de archivos y carpetas en la memoria del cliente. **Borrar** vacía ambos conjuntos sin llamar a la API: no cambia objetos guardados ni tareas del servidor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" alt="Barra de acciones de Archivos con recuento y botón Borrar, que quita todos los resaltados de archivos y carpetas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Pulsa Borrar en la barra de acciones y comprueba que desaparezcan el indicador y todos los resaltados. <a class="workflow-map-full" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa Archivos en el navegador; esta barra pertenece a la web.
- Antes de borrar, revisa el indicador, por ejemplo **3 seleccionados**, para comprobar después el reinicio completo.
- Si hay una confirmación de Eliminar u otra operación abierta, cancélala primero. Borrar la selección no revierte solicitudes ya iniciadas.

## Pasos

1. Localiza las filas o tarjetas resaltadas. Los archivos y las carpetas suman en el mismo recuento.
2. Pulsa **Borrar** junto a **Seleccionar todo** en la barra de acciones.
3. Espera los 140 ms de animación de cierre, o el cierre inmediato con movimiento reducido.
4. Comprueba que desaparezca el indicador y que las casillas, los contornos y las filas resaltadas vuelvan a su estado normal.
5. Empieza la siguiente selección desde cero.

Cambiar de espacio de trabajo, carpeta, filtro, grupo, búsqueda, orden, página de lista, tipo de biblioteca u orden de biblioteca también borra la selección. Una actualización de datos en segundo plano no la borra solo porque cambien las filas.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Vista de Archivos para comprobar que no quedan tarjetas ni filas de archivos o carpetas marcadas tras borrar la selección." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Una selección vacía conserva la vista de Archivos y desactiva la barra de acciones por lotes. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El recuento pasa a cero, la barra queda plegada e inactiva y ningún punto de conexión por lotes recibe solicitudes. Archivos, carpetas, favoritos, grupos, versiones y totales de almacenamiento no cambian.

No hay registro para deshacer: borrar la selección solo reinicia la interfaz local. Si fue un error, vuelve a seleccionar los elementos necesarios.

## Solución de problemas

**Borrar no aparece.** La barra solo aparece al seleccionar mediante una casilla o un clic con modificador. Si no hay elementos resaltados, no queda nada por borrar.

**El recuento anterior parpadea al cerrarse la barra.** La barra conserva el último recuento durante los 140 ms de cierre para no mostrar cero un instante. El botón no se puede pulsar con la selección vacía.

**Una acción por lotes continuó.** Borrar no cancela movimientos, eliminaciones, restauraciones ni tareas de archivo comprimido ya enviadas. Lee el aviso de resultado y actualiza la carpeta afectada.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
