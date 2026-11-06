---
{
  "articleId": "hc-cloud-import-disconnect",
  "locale": "es",
  "revision": 1,
  "title": "Desconecta una cuenta de importación en la nube",
  "summary": "Quita una cuenta vinculada para importar archivos sin confundir la retirada del token con deshacer la importación. Antes, deja que terminen las transferencias activas o cancélalas.",
  "category": "integrations",
  "articleSlug": "disconnect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. No se probó en producción «Desconecta una cuenta de importación en la nube». Esta revisión está pendiente de publicación. Corrección puntual contrastada el 23/10/2026 con apps/api/src/pages/api/cloud/accounts/[id].ts y apps/api/migrations/0148_control_plane_fks_to_object_tables.sql: la retirada de la cuenta vinculada y el borrado en cascada de tareas y elementos se presentan expresamente como resultado de una desconexión correcta. La fecha de revisión integral y las capturas mantienen su alcance original. No se realizó ninguna acción en producción.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-sessions"
  ],
  "keywords": [
    "desconectar Google Drive",
    "desconectar OneDrive",
    "desconectar Dropbox",
    "quitar cuenta en la nube",
    "revocar acceso de importación",
    "cuentas conectadas",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "2586853984daea0c48a1bd3ce9abb6e23ded9390ea8dd67233b5eefe87b03704"
}
---
**Desconectar** quita una identidad vinculada del proveedor de inmediato, sin diálogo de confirmación. Las tareas de importación asociadas a esa cuenta se borran en cascada. Deja que termine el trabajo activo o cancélalo antes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" alt="Cuatro pasos: busca una importación activa asociada al correo de la cuenta. Deja que termine o cancélala y espera el aviso final. Pulsa Desconectar una vez y espera mientras esté desactivado. Comprueba que aparezca Cuenta desconectada y comprueba que desaparece la fila." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Busca una importación activa asociada al correo de la cuenta» y termina con «Comprueba que aparezca Cuenta desconectada y comprueba que desaparece la fila». <a class="workflow-map-full" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Revisa **Archivos** y la página del proveedor. Busca una tarjeta de importación activa asociada al correo que vas a quitar.
2. Deja que termine la tarea o pulsa **Cancelar** en su tarjeta de progreso y espera el aviso **Importación cancelada**.
3. Abre **Ajustes → Integraciones**, busca el grupo Google Drive, OneDrive o Dropbox y comprueba el correo completo.
4. Pulsa **Desconectar** una vez en su fila. Durante la solicitud, el control muestra un indicador y está desactivado.
5. Comprueba que aparezca el aviso correcto **Cuenta desconectada** con **Se ha quitado la cuenta.** y confirma que desaparece la fila.
6. Abre un archivo ya importado. Si también quieres revocar la autorización de la aplicación dosya en el proveedor, visita sus ajustes de seguridad por separado.

Si no se borra, dosya muestra **No se pudo desconectar** y el mensaje de la API o **No se pudo desconectar la cuenta.** El servidor devuelve **Account not found** si el ID está obsoleto o no es tuyo. Tras una desconexión correcta, los archivos completados siguen como objetos normales de dosya. Se quitan la cuenta vinculada, las filas de sus tareas de importación y los registros de elementos pendientes.

## Resultado esperado

El correo elegido ya no aparece en Ajustes ni en la página del proveedor. Las copias existentes siguen siendo legibles. Para importar de nuevo, tendrás que reconectar una cuenta.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Supervisa una importación](/integrations/import-progress)
- [Importa desde Google Drive](/integrations/google-drive)
- [Revisa las sesiones activas de dosya](/account/sessions)
