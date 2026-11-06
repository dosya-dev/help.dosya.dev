---
{
  "articleId": "hc-cloud-import-reconnect-expired",
  "locale": "es",
  "revision": 1,
  "title": "Reconecta una cuenta de importación en la nube caducada",
  "summary": "Recupera una conexión rechazada por el servicio remoto, completa otra autorización OAuth y verifica que puedes explorar de nuevo con la misma identidad.",
  "category": "integrations",
  "articleSlug": "cloud-import-reconnect-expired",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/tokens.ts, apps/api/src/pages/api/cloud/callback/[provider].ts. No se probó en producción «Reconecta una cuenta de importación en la nube caducada». Esta revisión está pendiente de publicación. Comprobación puntual de etiquetas de importación el 22/10/2026 frente a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx y apps/web/src/pages/integrations/dropbox.tsx: las páginas de los proveedores usan botones de importación específicos. No cambia lastReviewed de la revisión integral.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "reconectar cuenta de importación caducada",
    "operaciones de importación de la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "fd35f3d0f0d9c53b7f27e612cfa9e2f6ae891c4defe892f47873d7f62ae3b3d0"
}
---
dosya solo muestra el estado de reconexión si la exploración recibe un 401 con `RECONNECT_REQUIRED`. Un límite de solicitudes del proveedor muestra un reintento automático con espera. Un error transitorio al listar ofrece **Reintentar**. Ninguno de estos dos casos debe iniciar OAuth.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" alt="Cuatro pasos: confirma «Vuelve a conectar esta cuenta para poder importar». Pulsa Volver a conectar e inicia otra autorización del proveedor. Verifica que el correo aparece una sola vez en Cuentas conectadas. Explora un elemento conocido para probar el token renovado de principio a fin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Confirma Vuelve a conectar esta cuenta para poder importar» y termina con «Explora un elemento conocido para probar el token renovado de principio a fin». <a class="workflow-map-full" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre el selector de importación con el botón específico del proveedor y confirma el mensaje exacto **Vuelve a conectar esta cuenta para poder importar.**
2. Pulsa **Volver a conectar**. Inicia el mismo proceso OAuth firmado que una conexión nueva.
3. En el proveedor, elige el correo de la fila caducada de dosya y autoriza la lectura.
4. Vuelve a la página del proveedor y verifica que ese correo aparece una sola vez en **Cuentas conectadas**. No des por hecho que basta con volver de la autorización.
5. Pulsa **Importar** en esa fila y espera a que cargue el listado **Carpeta raíz** sin el aviso de reconexión.
6. Explora un elemento remoto conocido. Cancela el selector o haz una importación pequeña para confirmar que el token renovado funciona de principio a fin.

La cuenta se guarda según la identidad estable del proveedor y se actualizan los tokens de acceso y renovación. Reconectar la misma cuenta actualiza su fila, sin crear deliberadamente un duplicado. Otra identidad del proveedor crea una fila de cuenta conectada aparte.

## Resultado esperado

El selector lista la raíz de la cuenta autorizada de nuevo y ya no muestra **Volver a conectar**. El correo sigue siendo el de la identidad prevista. Puedes explorar o completar una importación de prueba.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Supervisa una importación](/integrations/import-progress)
