---
{
  "articleId": "hc-cloud-import-cancel",
  "locale": "es",
  "revision": 1,
  "title": "Cancela una importación desde la nube",
  "summary": "Detén una importación activa, distingue la cancelación de un trabajo que se completa a la vez y conoce qué archivos se conservan y qué trabajo se omite.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/durable-object.ts. No se probó en producción el comportamiento de «Cancela una importación desde la nube». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "cancelar importación desde la nube",
    "operaciones de importación desde la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d92287e71edcd7c8d38136d84d9f3cc61df3d9714f9cbe849f8640c3ddf3248c"
}
---
Solo puedes cancelar mientras la tarjeta dice **Preparando importación** o **Importando**. Cancelar detiene la exploración o transferencia posterior. No revierte los archivos y carpetas que ya llegaron al destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" alt="Cuatro pasos para cancelar una importación: identifica proveedor y correo de origen. Lee los recuentos de Preparando importación o Importando. Pulsa Cancelar una vez y espera la respuesta. Abre la raíz del espacio de trabajo y conserva los archivos que se completaron antes de cancelar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Identifica la importación activa por proveedor y correo de origen» y acaba en «Abre la raíz del espacio de trabajo y conserva los archivos que se completaron antes de cancelar». <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos** o la página del proveedor correspondiente. Identifica la tarjeta activa por proveedor y correo de origen.
2. Lee estado y recuentos. En **Preparando importación** aún no se conoce el total. **Importando X de Y archivos** indica que terminó la exploración.
3. Pulsa **Cancelar** una vez en esa tarjeta y espera la respuesta, sin pulsar repetidamente.
4. Busca el aviso **Importación cancelada** con **Desde account@example.com**. Si el trabajo terminó durante la petición, puede informar de su resultado final real.
5. Tras **Importación cancelada**, abre la raíz del espacio de trabajo de destino. Los archivos completados de importación se conservan deliberadamente.
6. Compara lo conservado con el árbol del proveedor antes de iniciar otra importación, para no volver a elegir archivos que ya llegaron.

El servidor marca como omitidos los elementos pendientes y en proceso restantes y aborta subidas multiparte sin completar. Conserva los archivos completados y su uso de almacenamiento. Volver a cancelar un trabajo completado, fallido o ya cancelado devuelve **Job is already …**. No se cambia su estado final por una pulsación tardía.

## Resultado esperado

La tarjeta activa desaparece y el aviso de cancelación identifica la cuenta del proveedor. No se siguen transfiriendo elementos nuevos. Los archivos importados por completo siguen disponibles en dosya. Si no los quieres, debes eliminarlos de forma normal.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Consulta una importación](/integrations/import-progress)
