---
{
  "articleId": "hc-cloud-import-destination",
  "locale": "es",
  "revision": 1,
  "title": "Elige un destino de importación desde la nube",
  "summary": "Confirma dónde se guardan las importaciones de proveedores en la versión publicada. Elige antes el espacio de trabajo activo y verifica el destino raíz antes de transferir.",
  "category": "integrations",
  "articleSlug": "import-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts. No se probó «Elige un destino de importación desde la nube» en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-organize-files"
  ],
  "keywords": [
    "destino de importación",
    "carpeta de importación de la nube",
    "seleccionar archivos para la importación",
    "destino Google Drive",
    "destino OneDrive",
    "destino Dropbox",
    "integración de almacenamiento en la nube",
    "ayuda de dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "3305fdca181d23a54c24fccf72e766fbba780d7310bd44a8d5bb77591525d79d"
}
---
Las páginas publicadas de Google Drive, OneDrive y Dropbox pasan `destFolderId=null`. Por eso, su selector importa a la raíz del espacio de trabajo activo. El pie es la etiqueta que confirma el destino e indica **Importando en raíz del espacio**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-destination-help-workflow-2026-10-14.webp" alt="Cuatro pasos: cambia al espacio de trabajo receptor de dosya antes de abrir la importación de la nube. Confirma pertenencia y permiso para subir ahí. Exige que el destino del pie del selector indique Importando en raíz del espacio. Al completarse, localiza el elemento importado en la raíz del espacio de trabajo activo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza en «Cambia al espacio de trabajo receptor de dosya antes de abrir la importación de la nube» y termina en «Al completarse, localiza el elemento importado en la raíz del espacio de trabajo activo». <a class="workflow-map-full" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Cambia en dosya al espacio de trabajo que recibirá los archivos antes de abrir la página del proveedor.
2. Confirma que tu rol permite subir ahí. La API rechaza a quien no pertenece al espacio de trabajo con **Not a member of this workspace** y al rol restringido con **No upload permission**.
3. Elige **Importar** en la cuenta, selecciona un archivo o una carpeta que hayas revisado y lee el pie antes de enviar.
4. Exige que muestre el número deseado seguido de **Importando en raíz del espacio**. Detente si esperabas un selector de carpeta anidada.
5. Elige **Importar** y espera **Importación iniciada**. Esto fija en la tarea el espacio de trabajo y el destino raíz nulo.
6. Al completarse, abre la raíz del espacio de trabajo activo y localiza el archivo de primer nivel o la carpeta seleccionada importados.

El componente del diálogo admite un ID de carpeta y la API valida que el destino exista y esté activo. Ninguna página de proveedor publicada lo pasa. Que esa función se haya probado en el componente no garantiza que puedas elegir un destino anidado. Al seleccionar una carpeta remota, se crea o reutiliza en la raíz del espacio de trabajo y sus descendientes se sitúan dentro.

## Resultado esperado

La importación aparece en la raíz del espacio de trabajo activo. Un archivo remoto seleccionado llega directamente ahí. Una carpeta remota seleccionada aparece en primer nivel y su rama se descubre en segundo plano.

## Guías relacionadas

- [Conecta una cuenta de la nube](/integrations/connect-cloud-account)
- [Sigue el progreso de importación de la nube](/integrations/import-progress)
- [Importa desde Google Drive](/integrations/google-drive)
- [Organiza archivos tras importar](/files/organize-files)
