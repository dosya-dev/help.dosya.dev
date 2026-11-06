---
{
  "articleId": "hc-cloud-import-review-duplicates",
  "locale": "es",
  "revision": 1,
  "title": "Revisa nombres duplicados tras importar de la nube",
  "summary": "Revisa qué ocurrió con nombres repetidos tras importar. Distingue carpetas fusionadas de archivos fallidos y conserva ambos orígenes hasta probar que el contenido es idéntico.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/types.ts, apps/web/src/lib/cloud-import-toasts.ts. No se probó en producción «Revisa nombres duplicados tras importar de la nube». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "revisar duplicados tras importación de la nube",
    "verificar resultado de importación de la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "e3ea9d05c4ef86ae5038563da95e92a97dc5e40526218647a0fccb7d567ede9b"
}
---
Aplica las dos reglas reales del motor: las carpetas activas del mismo nombre bajo una carpeta superior se fusionan. Un archivo del mismo nombre en la carpeta de destino bloquea el importado. El aviso de finalización muestra recuentos, no los nombres en conflicto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" alt="Cuatro pasos: guarda el recuento final de fallidos antes de salir. Compara los elementos del proveedor con la carpeta fusionada de dosya. Revisa tamaño, fecha y contenido de cada archivo del mismo nombre en destino. Renombra de forma deliberada, importa solo el origen que falta y verifícalo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Guarda el recuento final de fallidos antes de salir» y termina en «Renombra de forma deliberada, importa solo el origen que falta y verifícalo». <a class="workflow-map-full" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Guarda los recuentos del aviso final, sobre todo fallidos, antes de salir del resultado de importación.
2. Abre la carpeta superior importada e identifica dónde una carpeta remota tenía el mismo nombre que otra ya existente en dosya.
3. Compara la lista de hijos del proveedor con la carpeta fusionada. Revisa los nombres y abre los archivos, sin depender solo de totales.
4. Por cada archivo esperado que falte, busca una fila del mismo nombre en esa carpeta exacta de dosya. Revisa tamaño, fecha y contenido.
5. Conserva el origen del proveedor y el archivo existente de dosya hasta decidir si renombras origen o destino o conservas solo uno.
6. Tras dar un nombre único, importa solo el origen ausente. Comprueba que puedes abrir la segunda fila antes de borrar nada en otro sitio.

Un conflicto de archivo es un fallo de elemento, no un comprobante de sobrescritura. No se genera copia de conflicto. Las carpetas reutilizadas conservan identidad y fechas. Solo las carpetas importadas nuevas reciben fechas del origen cuando las facilita el proveedor. Dropbox no ofrece fechas de carpetas.

## Resultado esperado

Cada archivo de origen esperado está como copia verificada en dosya o tiene un fallo de nombre repetido que lo explica. No se sustituyó ningún archivo existente. Se revisó conscientemente el contenido combinado de cada carpeta fusionada.

## Guías relacionadas

- [Sigue el progreso de la importación](/integrations/import-progress)
- [Verifica la estructura de carpetas](/integrations/cloud-import-verify-folders)
