---
{
  "articleId": "hc-cloud-import-browse-provider",
  "locale": "es",
  "revision": 1,
  "title": "Explora una cuenta en la nube conectada antes de importar",
  "summary": "Explora el proveedor conectado con seguridad, interpreta etiquetas y paginación y conserva una selección exacta al moverte entre carpetas remotas antes de la importación.",
  "category": "integrations",
  "articleSlug": "cloud-import-browse-provider",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/types.ts. No se probó en producción el comportamiento de «Explora una cuenta en la nube conectada antes de importar». Esta revisión está pendiente de publicación. Se revisaron solo las etiquetas de importación el 22/10/2026 frente a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx y apps/web/src/components/cloud-import/connected-accounts-card.tsx: las páginas usan etiquetas específicas del proveedor y las filas de cuentas, Importar. No cambia lastReviewed del artículo completo.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "explorar proveedor antes de importar",
    "operaciones de importación desde la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "c224d19c7a289553024a6f70dc1033ec71c10009b31a661dab929b3f409bb048"
}
---
El selector permite explorar Google Drive, OneDrive o Dropbox en modo de solo lectura. Abrir una carpeta cambia lo que puedes inspeccionar. Marcarla selecciona toda su rama para importar sin tener que abrir cada elemento hijo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" alt="Cuatro pasos para explorar antes de importar: abre Import files del proveedor y confirma el título. Identifica el correo y vuelve a Carpeta raíz al cambiar de cuenta. Selecciona solo filas importables y anota las etiquetas de conversión de documentos. Comprueba el recuento elegido y que el destino sea la raíz del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Abre Import files del proveedor y confirma el título» y acaba en «Comprueba el recuento elegido y que el destino sea la raíz del espacio de trabajo». <a class="workflow-map-full" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la página de integración del proveedor, pulsa su botón de importación y confirma que el título del diálogo dice **Importar desde Google Drive**, **OneDrive** o **Dropbox**, según lo previsto.
2. Si aparece un selector de cuentas, comprueba el correo antes de explorar. Cambiar de cuenta devuelve la ruta a **Carpeta raíz** y borra la selección anterior.
3. Pulsa el nombre de una carpeta para entrar. Usa la ruta de navegación para volver a **Carpeta raíz** sin perder las selecciones de esa cuenta.
4. Marca solo las filas que quieras. Deja desactivadas las que dicen **No se puede importar** y anota la extensión exacta de documentos del proveedor con **Se importará como …**.
5. Pulsa **Cargar más** siempre que aparezca: la lista actual solo es una página del proveedor. Una página vacía completada dice **Esta carpeta está vacía.**
6. Compara el recuento del pie con tu lista, confirma **Importando en raíz del espacio** y deja abierto el diálogo hasta acabar la revisión.

Un 429 del proveedor conserva la vista e indica que reintentará automáticamente en N segundos. Espera al reintento automático sin volver a conectar. **No se pudo listar el contenido de esa carpeta** tiene **Reintentar** manual. **Vuelve a conectar esta cuenta para poder importar.** indica que se ha rechazado el token guardado y requiere el proceso aparte de **Volver a conectar**.

## Resultado esperado

La ruta de navegación identifica la carpeta remota inspeccionada, cada fila marcada pertenece al correo elegido, se han cargado todas las páginas y el recuento coincide con las raíces que quieres importar. Una carpeta seleccionada cuenta como una raíz aunque después se descubran sus descendientes.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Consulta una importación](/integrations/import-progress)
