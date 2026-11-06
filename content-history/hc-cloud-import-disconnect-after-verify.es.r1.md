---
{
  "articleId": "hc-cloud-import-disconnect-after-verify",
  "locale": "es",
  "revision": 1,
  "title": "Desconecta una cuenta en la nube tras verificar la importación",
  "summary": "Verifica el resultado antes de quitar el acceso al proveedor. Después, desconecta conservando las copias completas de dosya y el almacenamiento que ocupan.",
  "category": "integrations",
  "articleSlug": "cloud-import-disconnect-after-verify",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. No se probó en producción el comportamiento de «Desconecta una cuenta en la nube tras verificar la importación». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "desconectar cuenta en la nube tras verificar importación",
    "verificación de resultados de importación",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "24daef95b7f68269f789b8eadabed262a3eb9108bb0c219c8c16a710634c021c"
}
---
Desconecta solo tras ver un aviso de estado final del trabajo y abrir resultados representativos. Borrar una cuenta conectada elimina también sus registros de trabajos de importación. Pierdes el comprobante del servidor y cualquier trabajo sin finalizar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" alt="Cuatro pasos para desconectar una cuenta tras verificar: espera un resultado final de importación. Nunca desconectes durante una transferencia. Verifica nombres de carpetas, recuentos y un archivo. Abre Settings y confirma el correo exacto del proveedor. Tras quitar la cuenta, vuelve a abrir la copia verificada en dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Espera un resultado final de importación. Nunca desconectes durante una transferencia» y acaba en «Tras quitar la cuenta, vuelve a abrir la copia verificada en dosya». <a class="workflow-map-full" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Espera **Importación completada**, **No se pudo importar** o **Importación cancelada**. No desconectes si la tarjeta aún dice **Preparando importación** o **Importando**.
2. Abre la raíz del espacio de trabajo de la importación. Compara las carpetas superiores previstas, los nombres de archivo y el contenido de un archivo con el origen del proveedor.
3. Resuelve omisiones, fallos por nombres duplicados y rechazos de políticas antes de quitar la cuenta que necesitas para volver a explorarlos.
4. Abre **Settings → Integrations**, busca el grupo del proveedor e identifica el correo exacto usado en la importación.
5. Pulsa **Desconectar** en esa fila y espera **Cuenta desconectada — Se ha quitado la cuenta.**
6. Vuelve a **Archivos** y abre otra vez la muestra verificada para confirmar que la copia en dosya es independiente de la conexión del proveedor.

Desconectar por iniciativa propia borra la cuenta y los tokens guardados en dosya sin avisar de una desconexión involuntaria. No borra archivos completados, no libera el almacenamiento que ocupan ni quita la autorización de la aplicación en el panel de seguridad del proveedor. Reconecta si necesitas otra importación.

## Resultado esperado

El correo elegido desaparece de **Cuentas conectadas**, ya no se puede explorar desde esa fila y los archivos completados de dosya siguen abriéndose. El historial de importación anterior deja de estar disponible al borrar la fila de cuenta.

## Guías relacionadas

- [Consulta el progreso de importación](/integrations/import-progress)
- [Verifica la estructura de carpetas](/integrations/cloud-import-verify-folders)
