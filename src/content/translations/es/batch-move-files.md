---
{
  "articleId": "hc-batch-move-files",
  "locale": "es",
  "revision": 1,
  "title": "Mueve varios archivos juntos",
  "summary": "Mueve una selección mixta de archivos y carpetas, entiende los resultados parciales y las parejas de Foto en directo, y resuelve problemas de permisos o conflictos de destino.",
  "category": "files",
  "articleSlug": "batch-move-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/move.ts y apps/api/src/pages/api/folders/[id]/move.ts. No se probó el comportamiento en producción al actualizar la documentación.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "mover archivos por lotes",
    "acciones de archivo por lotes",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "de32d9ef2c222d99500b7b60d9c1a54c05261c46a87afa24413b19adbbede757"
}
---
Mover una selección cambia la carpeta superior de cada elemento dentro del mismo espacio de trabajo. No copia los bytes de los archivos, pero cada elemento se procesa por separado: rechazar uno no deshace los movimientos completados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" alt="Mover un lote: selección mixta, destino y recuentos de elementos movidos y omitidos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Se ejecuta un movimiento por fila y se cuentan los elementos movidos y omitidos al resolverse todas las solicitudes. <a class="workflow-map-full" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre **Archivos** en el espacio de trabajo previsto. El selector no sale de él: no transfiere entre espacios.
- Mover archivos exige el permiso de rol `upload_files`; mover carpetas, `rename_folders`. **Mover** aparece si tienes cualquiera de los dos: una selección mixta puede incluir filas que no puedas mover.
- Desbloquea el archivo, las carpetas superiores y el destino si hace falta. No puedes mover hacia una copia de seguridad de WordPress bloqueada, desde ella ni dentro de ella.
- Busca nombres repetidos en el destino: no se fusionan ni se sobrescriben elementos.

## Pasos

1. Marca los archivos y las carpetas. Usa **Seleccionar todo** solo tras revisar la carpeta, los filtros y la página.
2. Lee el recuento de la barra de acciones múltiples y pulsa **Mover**.
3. En **Mover a carpeta**, abre el destino o deja la raíz del espacio de trabajo. El selector omite la propia carpeta si solo mueves una, pero permite navegar a sus descendientes: el servidor rechaza ese ciclo.
4. Pulsa **Mover**. La web mantiene hasta seis solicitudes a la vez. Una Foto en directo seleccionada lleva su vídeo, sin añadirlo al recuento visible.
5. Lee el aviso final: **Movido** si todo va bien; **Movimiento completado** con «Movidos: N; omitidos: M» si el resultado es parcial. El recuento no incluye la solicitud adicional del vídeo: puede indicar **Movido** aunque falle el vídeo.
6. Abre el origen y el destino. Confirma que cada elemento previsto aparezca una vez, que la foto y el vídeo estén juntos y que los omitidos sigan en el origen.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Archivos de dosya para comparar el origen del lote con el destino elegido." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verifica la ubicación en la lista de archivos actualizada: omitir un elemento no revierte los movimientos completados. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un archivo movido conserva el ID, los bytes, las versiones y el almacenamiento; cambia de carpeta. Una carpeta movida lleva su rama completa a la nueva carpeta superior. Los enlaces siguen usando los mismos ID; la sincronización o WebDAV actualizan los listados de ambas ubicaciones.

## Solución de problemas

- **«File is already in this folder»** o **«Folder is already here.»** Elige otro destino: ese elemento sigue donde estaba.
- **Un nombre repetido bloquea el movimiento.** Un archivo devuelve **A file with this name already exists in the target folder**; carpeta, **A folder with this name already exists in the target folder**. Renombra antes de repetir.
- **Carpeta omitida.** No elijas la propia carpeta ni una de sus descendientes. Errores: **Cannot move a folder into itself** y **Cannot move a folder into its own subfolder**.
- **Solo se ha movido una parte.** Evalúa los permisos, el ámbito, la ocultación, los bloqueos y los conflictos de cada elemento. Corrige los omitidos, selecciona los restantes en el origen y vuelve a moverlos.
- **Foto en directo separada pese a «Movido».** El resultado de la web ignora la solicitud adicional del vídeo. Localiza ambos, mueve la mitad pendiente al destino y verifica la pareja allí.
- **Escritorio indica que se han movido tras errores individuales.** La app registra los fallos de cada elemento y sigue con el lote. Usa listados actualizados de origen y destino como prueba.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
