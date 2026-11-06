---
{
  "articleId": "hc-cloud-import-duplicate-names",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona nombres duplicados al importar de la nube",
  "summary": "Prevé fusiones de carpetas y conflictos de nombres de archivo durante una importación de la nube. Haz una prueba controlada y no borres ninguno de los originales sin revisarlos bien.",
  "category": "integrations",
  "articleSlug": "cloud-import-duplicate-names",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/lib/cloud-import/transfer.repo.unit.test.ts. No se probó en producción «Gestiona nombres duplicados al importar de la nube». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "nombres duplicados en importación de la nube",
    "operaciones de importación de la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "68af0b8b5d034b7917f16248c1777e82b41c6d41154cd51ea0ece5d45e98493e"
}
---
La importación de la nube no renombra siempre para «conservar ambos». Reutiliza una carpeta activa del mismo nombre en el destino. Si un nombre de archivo ya está ocupado allí, falla el elemento entrante en vez de reemplazar o renombrar el archivo existente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige una carpeta del proveedor con un nombre ya usado en dosya. Anota el tamaño o contenido de ambos archivos antes de importar. Revisa el recuento final de fallidos por el nombre duplicado. Abre el archivo existente en dosya y comprueba que no cambió." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Elige una carpeta del proveedor con un nombre ya usado en dosya» y termina con «Abre el archivo existente en dosya y comprueba que no cambió». <a class="workflow-map-full" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Elige una carpeta pequeña del proveedor con un nombre de archivo que ya exista en la raíz del espacio de trabajo de dosya o en la carpeta de destino correspondiente.
2. Anota el tamaño o el contenido de ambas versiones antes de importar. El nombre no basta para saber qué archivo está ya en dosya.
3. Selecciona la carpeta de prueba con el nombre duplicado, confirma la etiqueta de la raíz de importación e inicia la tarea.
4. Mira el aviso de finalización. Un nombre de archivo duplicado aumenta el recuento de fallidos aunque otros elementos se completen.
5. Abre la carpeta reutilizada en dosya y compara el archivo existente del mismo nombre con tus anotaciones: debe seguir igual.
6. Si necesitas ambos archivos en la misma carpeta de dosya, renombra uno antes de volver a importar solo los que faltan.

La exploración busca una carpeta activa del mismo nombre bajo el mismo padre y asigna la rama remota a ella. Al insertar archivos se exige un nombre único en el destino. Un conflicto hace fallar el elemento tras liberar la reserva de almacenamiento. El motor de importación no añade automáticamente el sufijo `(2)`.

## Resultado esperado

El contenido existente queda intacto. Los elementos hijos sin conflicto se importan a la carpeta creada o reutilizada. El archivo duplicado cuenta como fallido. Tras renombrar uno, otra importación puede crear un registro aparte sin sobrescribir ninguna versión.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Supervisa una importación](/integrations/import-progress)
