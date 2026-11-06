---
{
  "articleId": "hc-cloud-import-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta una cuenta en la nube para importaciones",
  "summary": "Conecta Google Drive, OneDrive o Dropbox con el flujo OAuth publicado, verifica la identidad devuelta y resuelve los errores exactos de la redirección de vuelta.",
  "category": "integrations",
  "articleSlug": "connect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026 frente a apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/cloud-connect-notice.tsx, apps/api/src/pages/api/cloud/connect/[provider].ts, apps/api/src/pages/api/cloud/callback/[provider].ts, apps/api/src/pages/api/cloud/providers.ts. No se probó en producción «Conecta una cuenta en la nube para importaciones»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-import-google-drive",
    "hc-import-onedrive",
    "hc-import-dropbox",
    "hc-cloud-import-disconnect"
  ],
  "keywords": [
    "conectar cuenta en la nube",
    "conexión de Google Drive",
    "conexión de OneDrive",
    "conexión de Dropbox",
    "importación OAuth",
    "cuentas conectadas",
    "transferencia de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "e79c134b45df8f4ccaa4195a007bda1f9bdb028a93b89367ea66e6dc0eff2a19"
}
---
Conecta desde la página de integraciones de dosya para que el servidor cree una solicitud OAuth firmada y vinculada a la sesión. El proveedor concede acceso de lectura para importar. dosya nunca te pide pegar una contraseña ni un token de acceso del proveedor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" alt="Cuatro pasos para conectar una cuenta en la nube: elige Conectar cuenta del proveedor previsto. Verifica el correo y el acceso de lectura solicitado antes de autorizar. Busca el mismo correo en Cuentas conectadas como comprobante. Abre Importar de esa cuenta y comprueba que el selector lista un elemento conocido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Elige Conectar cuenta del proveedor en la nube previsto» y acaba en «Abre Importar de esa cuenta y comprueba que el selector lista un elemento conocido». <a class="workflow-map-full" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión en dosya desde el navegador, abre **Integraciones** y elige **Conectar cuenta** de un proveedor configurado.
2. En la pantalla de autorización de Google Drive, OneDrive o Dropbox, verifica el correo de la sesión y el acceso de lectura solicitado antes de autorizar a dosya.
3. Vuelve a la página de configuración del proveedor y busca ese correo en **Cuentas conectadas**: la fila de cuenta confirma el éxito.
4. Si indica **Conexión cancelada**, **El intento de inicio de sesión ha caducado**, **El proveedor no ha aceptado el inicio de sesión** o **No se pudo conectar al guardar**, inicia una conexión nueva desde dosya.
5. Elige **Importar** junto a la nueva cuenta, busca un archivo o carpeta de prueba sin importancia y verifica que el selector puede listarlo.
6. Cierra el selector sin importar si solo querías probar la conexión, o selecciona contenido revisado y sigue la guía de importación.

Solo se listan proveedores configurados en la API desplegada. Los registrados son Google Drive, OneDrive y Dropbox. El estado OAuth es de un solo uso y está vinculado a la sesión iniciada. La conexión pertenece al usuario de dosya: puede usarla después para importar a un espacio de trabajo donde tenga permiso `upload_files`.

## Resultado esperado

La página del proveedor muestra una fila en **Cuentas conectadas** con el correo autorizado y el tiempo transcurrido desde la conexión. Su acción **Importar** abre la raíz remota. Los parámetros de la redirección se quitan después de que la página los procese, por lo que actualizarla no repite un aviso antiguo.

## Guías relacionadas

- [Importa desde Google Drive](/integrations/google-drive)
- [Importa desde OneDrive](/integrations/onedrive)
- [Importa desde Dropbox](/integrations/dropbox)
- [Desconecta una cuenta de importación de nube](/integrations/disconnect-cloud-account)
