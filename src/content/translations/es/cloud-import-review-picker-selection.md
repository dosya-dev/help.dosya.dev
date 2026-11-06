---
{
  "articleId": "hc-cloud-import-review-picker-selection",
  "locale": "es",
  "revision": 1,
  "title": "Revisa la selección antes de importar de la nube",
  "summary": "Revisa cada raíz seleccionada antes de importar. Ten en cuenta páginas y exportaciones. No des por hecho que marcar una carpeta muestra todo su contenido.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-picker-selection",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts. No se probó en producción el comportamiento de «Revisa la selección antes de importar de la nube». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "revisar selección para importar de la nube",
    "controles del proveedor al importar de la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "de9fb5924b335e604f63d49c7aa3abd53956eb25bd4e766b19a356bdfd985269"
}
---
El selector conserva las raíces marcadas mientras navegas en una cuenta, pero no despliega una carpeta marcada en una lista previa de todo lo que se importará. La exploración recursiva empieza al importar. Revisa el contenido manualmente si necesitas controlar qué se incluye.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" alt="Cuatro pasos: confirma el correo del proveedor y empieza en Carpeta raíz. Carga todas las páginas y anota filas no compatibles o convertidas. Desmarca errores y observa el cambio inmediato del recuento. Importa solo si coinciden correo, raíces seleccionadas y destino en la raíz del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Confirma el correo del proveedor y empieza en Carpeta raíz» y termina en «Importa solo si coinciden correo, raíces seleccionadas y destino en la raíz del espacio de trabajo». <a class="workflow-map-full" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma el correo del proveedor sobre el navegador y empieza en **Carpeta raíz** de la ruta de navegación para revisar desde un punto conocido.
2. Visita cada carpeta que puedas seleccionar, usa **Cargar más** hasta ver todas las páginas y anota filas no compatibles o extensiones de exportación de archivos nativos.
3. Vuelve por la ruta de navegación de la importación y marca la carpeta raíz deseada. Esa casilla incluye toda su rama.
4. Desmarca cada archivo o carpeta elegido por error y observa cómo cambia al instante el recuento del pie.
5. Compara el recuento con tu lista de raíces y comprueba que el pie indique **Importando en raíz del espacio**.
6. Pulsa **Importar** solo si coinciden correo de origen, raíces elegidas y etiqueta de destino del espacio de trabajo. Si no, usa **Cancelar** y empieza de nuevo.

El servicio admite como máximo 500 raíces por solicitud y rechaza cero con **Select at least one file or folder**. Ese límite no restringe los elementos dentro de las carpetas marcadas. Reabrir el diálogo o cambiar de cuenta borra navegación y selección.

## Resultado esperado

Las raíces enviadas son las de la lista. Has previsto las conversiones de archivos nativos y no has pasado por alto zonas inesperadas de las carpetas recursivas. El aviso de inicio identifica la cuenta usada.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Explora archivos del proveedor](/integrations/cloud-import-browse-provider)
