---
{
  "articleId": "hc-cloud-import-cancel-before-transfer",
  "locale": "es",
  "revision": 1,
  "title": "Cancela una importación desde la nube antes de transferir",
  "summary": "Sal del selector del proveedor antes de crear un trabajo, conoce qué borra Cancelar y verifica que no se ha iniciado la búsqueda de archivos en la nube ni su transferencia.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel-before-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026 frente a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/stores/cloud-imports.ts, apps/api/src/pages/api/cloud/imports/index.ts. No se probó en producción «Cancela una importación desde la nube antes de transferir»; esta revisión está pendiente de publicación. Corrección puntual del límite de envío comprobada el 22/10/2026 frente a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/stores/cloud-imports.ts y apps/api/src/pages/api/cloud/imports/index.ts: el servidor inserta el trabajo antes de devolver éxito y el navegador solo muestra el aviso de inicio cuando se resuelve la promesa de creación. Tras enviar, la falta de aviso no prueba que no haya trabajo. También se verificaron los botones de importación específicos en las tres páginas de proveedores. No cambia la fecha lastReviewed de revisión completa.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "cancelar importación desde la nube antes de transferir",
    "controles de proveedores de importación desde la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "01c9b53253776c9319cec852b07e60555246f323cdc44b548ec2f576381c8d45"
}
---
Usa este procedimiento solo si aún no has enviado la selección del selector **Importar desde …**. Antes de pulsar **Importar**, las filas marcadas solo están en el estado del navegador. El servidor puede crear el trabajo antes de que llegue **Importación iniciada**: la ausencia del aviso no prueba por sí sola que no exista un trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" alt="Cuatro pasos para cancelar antes de transferir: confirma que no hay aviso Importación iniciada y mantén sin enviar la solicitud. Elige Cancelar en el selector; no pulses Importar mientras se cierra. Reábrelo y verifica Carpeta raíz y 0 seleccionados. Si apareció Importación iniciada, cancela el trabajo activo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Confirma que no hay aviso Importación iniciada y mantén sin enviar la solicitud» y acaba en «Si apareció Importación iniciada, cancela el trabajo activo». <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Antes de actuar, confirma que no has pulsado **Importar** para esta selección y que no hay una solicitud de inicio en curso. Que el botón esté activo o falte el aviso no prueba que una solicitud anterior no haya creado un trabajo.
2. En el selector de importación, anota los nombres remotos que quieras conservar: al cerrarlo se descartan la ruta de navegación y las filas marcadas.
3. Pulsa **Cancelar** al pie o cierra el diálogo. No pulses **Importar** mientras se cierra.
4. Reabre el selector con el botón de importación específico de esa página del proveedor. Confirma que la ruta empieza en **Carpeta raíz**, con `0 seleccionados`.
5. Revisa la página del proveedor y la barra lateral de Integraciones: ninguna debe indicar una importación en búsqueda de archivos o en ejecución procedente de esta selección abandonada.
6. Si pulsaste **Importar**, viste **Importación iniciada** o no sabes si se aceptó una solicitud, actualiza la página del proveedor e inspecciona los trabajos activos y el destino antes de reintentar. Si ya hay un trabajo activo, usa su guía de cancelación: cerrar el selector no lo cancela.

Si la selección no se ha enviado, cerrar el selector no llama a la API `/api/cloud/imports`: no crea carpetas, archivos, registro de trabajo ni cargo de almacenamiento. Solo se pierde de forma irreversible el estado de esa selección sin enviar: debes buscar y marcar otra vez los elementos remotos. **Cancelar** al pie es distinto de **Cancelar** en la tarjeta de progreso, que detiene un trabajo en el servidor.

## Resultado esperado

Al reabrir el selector ves **Carpeta raíz**, ninguna casilla marcada y `0 seleccionados`. No aparece una nueva tarjeta de progreso ni un aviso de importación completada. La cuenta del proveedor sigue conectada: cancelar el borrador no desconecta OAuth.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Explora archivos del proveedor](/integrations/cloud-import-browse-provider)
