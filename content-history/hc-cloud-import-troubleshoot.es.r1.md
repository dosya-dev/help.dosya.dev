---
{
  "articleId": "hc-cloud-import-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve problemas de importación desde la nube",
  "summary": "Aísla un fallo de importación con un elemento compatible, el destino exacto y el resultado de la tarea. Resuelve la reconexión, la cuota o la finalización parcial con seguridad.",
  "category": "troubleshooting",
  "articleSlug": "cloud-imports",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026: apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/sweep.ts. No se probó en producción «Resuelve problemas de importación desde la nube»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-destination",
    "hc-cloud-import-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "importación desde la nube fallida",
    "error de importación de Google Drive",
    "error de importación de OneDrive",
    "error de importación de Dropbox",
    "importación parcial",
    "problemas de importación",
    "problemas de almacenamiento en la nube",
    "ayuda de dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "e325398a238fc93f2916c83952976a3a4b4b8f583d551acba0678995763cb5da"
}
---
La importación separa navegación por el proveedor, autorización del destino, descubrimiento y transferencia. Prueba un elemento compatible para identificar qué fase falló.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" alt="Cuatro paneles muestran la cuenta del proveedor, el destino de importación, los recuentos de la tarea activa y el reintento con una selección de origen limitada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa una importación controlada, sus recuentos activos y el aviso final para aislar fallos de cuenta, destino, cuota o transferencia. <a class="workflow-map-full" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la importación de Google Drive, OneDrive o Dropbox y confirma el correo conectado. Usa **Conectar una cuenta** ante **Aún no hay ninguna cuenta conectada.** o **Volver a conectar** solo si el selector pide volver a conectar la cuenta.
2. En **Carpeta raíz**, elige un archivo normal compatible. Las filas **No se puede importar** están desactivadas. Un documento nativo puede indicar **Se importará como `.ext`**. Si el proveedor limita las solicitudes, el selector muestra la cuenta atrás y reintenta automáticamente.
3. Antes de **Importar**, lee el pie `<count> seleccionados. Importando en <destination>`. El destino se elige fuera del navegador del proveedor y exige pertenencia al espacio de trabajo y `upload_files`.
4. Inicia la prueba. Respeta **Select at least one file or folder** y el máximo de 500 raíces seleccionadas. Si no se crea la tarea, conserva **No se pudo iniciar la importación** y el mensaje exacto de la API.
5. Sigue la tarjeta activa, actualizada cada cinco segundos, por **Preparando importación** e **Importando X de Y archivos**. Cuando llega a un estado final, desaparece: **Importación completada** indica completados, omitidos y fallidos; **No se pudo importar** muestra el error de la tarea; **Importación cancelada** identifica el proveedor o la cuenta de origen. La espera por límite de solicitudes del selector usa 30 segundos si el proveedor no da un plazo válido.
6. Verifica los archivos completados en dosya antes de borrar los originales del proveedor. Si el aviso final indica fallos u omisiones, elige otra selección limitada desde tu inventario de origen. La web no muestra los nombres que devuelve la respuesta de detalles de la tarea.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Selector de Google Drive con una selección controlada y el destino dosya indicado al pie." width="1429" height="799" loading="lazy" decoding="async" /></a><figcaption>El pie confirma la cantidad seleccionada y el destino antes de crear la tarea de importación. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El archivo de prueba llega al destino indicado o la tarea muestra un resultado concreto de reconexión, tipo incompatible, pertenencia, **No upload permission**, **Destination folder not found**, cuota o transferencia.

Se transfieren bloques de 10 MiB, con un máximo de 32 MiB por flujo almacenado en memoria y tres intentos por elemento. El límite de solicitudes del proveedor no consume intentos. Una tarea completada aún puede tener elementos fallidos u omitidos.

Cancelar omite lo pendiente o en proceso y aborta el estado multiparte activo. Los archivos completados se conservan. Una tarea finalizada rechaza la cancelación con **Job is already `<status>`**. Cancelar no revierte archivos ya importados.

## Guías relacionadas

- [Conecta una cuenta de la nube](/integrations/connect-cloud-account)
- [Elige el destino de importación](/integrations/import-destination)
- [Sigue y verifica una importación](/integrations/import-progress)
- [Consulta el uso de almacenamiento](/uploading/storage-usage)
