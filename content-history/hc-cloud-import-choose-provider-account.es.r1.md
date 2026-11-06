---
{
  "articleId": "hc-cloud-import-choose-provider-account",
  "locale": "es",
  "revision": 1,
  "title": "Elige la cuenta correcta del proveedor en la nube",
  "summary": "Identifica por correo la cuenta conectada del proveedor, cambia sin conservar selecciones antiguas y confirma el origen previsto antes de iniciar la importación.",
  "category": "integrations",
  "articleSlug": "cloud-import-choose-provider-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/api/cloud-import.ts, apps/api/src/pages/api/cloud/accounts/index.ts. No se probó en producción el comportamiento de «Elige la cuenta correcta del proveedor en la nube». Esta revisión está pendiente de publicación. Se revisaron solo las etiquetas de importación el 22/10/2026 frente a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx y apps/web/src/components/cloud-import/connected-accounts-card.tsx: las páginas usan etiquetas específicas del proveedor y las filas de cuentas, Importar. No cambia lastReviewed del artículo completo.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "elegir cuenta del proveedor para importación",
    "controles del proveedor de importación",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "c85a235d2f45d78181b51de580f78fa9146a2bbe942fbdcfbb9fc248f68ff8ce"
}
---
dosya guarda cada identidad vinculada de Google Drive, OneDrive o Dropbox en una fila de cuenta independiente. El selector solo muestra una lista de correos cuando hay más de una cuenta conectada de ese proveedor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" alt="Cuatro pasos para elegir la cuenta del proveedor: revisa Cuentas conectadas y el correo previsto. Elige ese correo en el selector de cuentas. Confirma que vuelve a Carpeta raíz y borra las selecciones anteriores. Inicia la importación y comprueba que el aviso indica el correo revisado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Revisa Cuentas conectadas y el correo previsto» y acaba en «Inicia la importación y comprueba que el aviso indica el correo revisado». <a class="workflow-map-full" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la página del proveedor y revisa **Cuentas conectadas**. Cada fila muestra el correo del proveedor y hace cuánto se conectó.
2. Usa **Importar** en la fila prevista si está disponible. Su ID de cuenta queda preseleccionado.
3. Si usaste el botón general de la página en vez de **Importar** en una fila, elige el correo correspondiente en el selector de cuentas.
4. Tras cambiar, confirma que la ruta de navegación vuelve a **Carpeta raíz**, se recarga la lista y se reinicia el recuento de selección, sin conservar IDs de carpetas de otra cuenta.
5. En la cuenta elegida del proveedor, busca una carpeta o un nombre de archivo que la identifique. Selecciona solo las raíces que necesitas importar.
6. Pulsa **Importar** y confirma que el aviso **Importación iniciada** dice **Desde** seguido del mismo correo que revisaste.

El nombre facilitado por el proveedor se guarda, pero el selector actual usa `account_email`. Identifica la cuenta por ese correo. Las cuentas pertenecen al usuario, no a un espacio de trabajo. La importación se guarda en el espacio de trabajo activo en dosya. Cambiar de cuenta descarta la ruta de navegación y las casillas marcadas anteriores.

## Resultado esperado

El correo de origen del aviso inicial y de la tarjeta de progreso coincide con el elegido en la página de integración. Los nombres remotos proceden de esa identidad y no queda ninguna selección de otra cuenta vinculada.

## Guías relacionadas

- [Conecta una cuenta de nube](/integrations/connect-cloud-account)
- [Explora archivos del proveedor](/integrations/cloud-import-browse-provider)
