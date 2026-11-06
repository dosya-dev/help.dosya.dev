---
{
  "articleId": "hc-mobile-preview-csv",
  "locale": "es",
  "revision": 1,
  "title": "Consulta datos CSV en el móvil",
  "summary": "Consulta CSV o TSV en el móvil con el límite de 200 KiB. Conoce la detección de separadores y el máximo de 300 filas mostradas y verifica los datos completos con seguridad.",
  "category": "files",
  "articleSlug": "mobile-preview-csv",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/CsvStage.tsx, apps/mobile/src/viewer/csvTable.ts, apps/mobile/src/viewer/stages/TextStage.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "vista previa CSV en el móvil",
    "Vistas previas de documentos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa3db83b41319682226bc7a9f6534f70098fbb60315b5c58ce0ca23b4c80d204"
}
---
Los archivos CSV y TSV solo usan la tabla integrada si su tamaño declarado no supera 200 × 1024 bytes y el contenido tiene al menos dos filas y dos columnas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" alt="Vista previa CSV: tamaño permitido, detección del separador, total de filas y columnas, desplazamiento en ambos ejes, límite de 300 filas y comprobación externa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vista previa CSV: confirma que el archivo cumple los requisitos, lee el total de filas y columnas, desplázate en ambos ejes, revisa los avisos de recorte o vista alternativa y verifica los datos fuera de dosya. <a class="workflow-map-full" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

dosya detecta comas, punto y coma o tabulaciones en la primera línea, fuera del texto entre comillas. Admite campos entre comillas, comillas dobles escapadas, separadores y saltos de línea dentro de campos entre comillas.

## Pasos

1. Abre el CSV o TSV y confirma el nombre, el tamaño, el distintivo de bloqueo y la cabecera de la tabla.
2. Lee **_N_ filas × _M_ columnas** en la cabecera. El total no cuenta la fila de cabecera.
3. Desplázate en horizontal para ver más columnas y en vertical para recorrer las filas mostradas.
4. Compara la cabecera y varios valores distintivos con el origen que generó el archivo.
5. Si aparece **+ _N_ filas más. Guarda el archivo para verlo completo.**, trata la vista integrada como una muestra.
6. Guarda el archivo si está permitido y ábrelo en una hoja de cálculo antes de decidir sobre datos que requieran todas las filas o celdas largas sin recortar.

### Límites de visualización

La tabla muestra hasta 300 filas de datos tras la cabecera. Indica el total de filas analizadas y cuántas se omiten. El ancho de las columnas se calcula con la cabecera y las primeras 20 filas mostradas, entre 72 y 208 píxeles. Cada celda muestra una línea.

Un archivo sin separador detectable, con un solo registro o una sola columna se muestra como texto con líneas numeradas. Antes del análisis se quita la marca de orden de bytes de Excel al inicio.

Los archivos de más de 200 KiB no se leen en JavaScript. Si se permite descargar, la acción principal pasa a ser **Guardar en el móvil**. Un CSV de solo lectura demasiado grande no se puede exportar: debes pedirlo al propietario con otro acceso.

## Resultado esperado

Los datos estructurados que cumplen los requisitos aparecen en una tabla desplazable en ambos ejes, con el total real de filas y columnas. Los datos sin forma de tabla aparecen como texto. Las filas después de la 300 o las celdas largas recortadas requieren el archivo original.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga en el móvil](/files/mobile-download-file)
