---
{
  "articleId": "hc-preview-csv-table",
  "locale": "es",
  "revision": 1,
  "title": "Vista previa de un archivo CSV como tabla",
  "summary": "Consulta datos separados por comas, punto y coma o tabulaciones en una tabla. Conoce los límites de 2 MB y 300 filas y descarga el archivo original completo.",
  "category": "files",
  "articleSlug": "preview-csv-table",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/web/src/components/file-viewer.tsx, apps/web/src/lib/csv-table.ts, apps/web/src/lib/helpers.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "vista previa de tabla CSV",
    "Vistas previas de documentos y datos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "14fd6f2ea23cc13e2643b771c6d1d5ebc9cfb8ef2f9eea1f35126116aae75b46"
}
---
El visor web reconoce los archivos `.csv` y `.tsv` antes de tratarlos como texto genérico. Muestra una tabla si identifica filas separadas por comas, punto y coma o tabulaciones. Usa la primera fila como cabecera.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" alt="Vista previa CSV: abre un CSV o TSV, revisa las filas iniciales y finales, descarga si se alcanza el límite de 2 MB o de filas y confirma los totales en una hoja de cálculo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vista previa CSV: abre un CSV o TSV, revisa las filas iniciales y finales, descarga si se alcanza el límite de 2 MB o de filas y confirma los totales en una hoja de cálculo. <a class="workflow-map-full" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La vista previa de texto tiene un límite de 2 MB. La tabla muestra hasta 300 filas de datos y avisa del resto con **+ _N_ filas más. Descarga el archivo para verlo completo.** Las celdas ocupan una línea y pueden verse recortadas en columnas estrechas sin cambiar los bytes descargados.

## Pasos

1. Abre el archivo `.csv` o `.tsv` en el visor web de Archivos.
2. Espera a la tabla y compara su cabecera en negrita con la primera fila del formato de origen.
3. Revisa las filas iniciales y finales, sobre todo comas o punto y coma entre comillas, tabulaciones, saltos de línea y celdas vacías.
4. Lee el total sobre la tabla y el aviso inferior de filas adicionales si hay más de 300 filas de datos.
5. Elige **Descargar** si el archivo supera 2 MB, se muestra como texto o la vista previa avisa de filas no mostradas.
6. Usa **Descargar** para abrir el CSV en una hoja de cálculo y confirmar el total de filas y columnas antes de analizarlo.

El analizador admite campos entre comillas y datos separados por comas, punto y coma o tabulaciones. Examina la primera línea: en caso de empate prefiere tabulaciones, luego punto y coma y por último comas. Si no puede formar una tabla útil, muestra texto sin formato. El recorte de la vista previa solo afecta a lo mostrado: nunca reescribe ni descarta filas del almacenamiento en la nube.

## Resultado esperado

Un CSV o TSV adecuado muestra una cabecera y hasta 300 filas de datos en una tabla. Si la vista previa no puede mostrar todo el archivo, la interfaz avisa de que hay más filas y el original descargado sigue completo.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Examina archivos comprimidos](/files/archive-preview)
