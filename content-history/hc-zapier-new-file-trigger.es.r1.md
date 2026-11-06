---
{
  "articleId": "hc-zapier-new-file-trigger",
  "locale": "es",
  "revision": 1,
  "title": "Usa el activador de archivos nuevos de dosya en Zapier",
  "summary": "Configura el activador New File de dosya en Zapier con la clave y el espacio de trabajo necesarios. Prueba una muestra actual y excluye subidas de versiones existentes.",
  "category": "integrations",
  "articleSlug": "zapier-new-file-trigger",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/zapier/src/authentication.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/hooks.js, apps/zapier/src/lib/file-row.js, apps/zapier/test/acceptance.dedupe.test.js. No se probó en producción «Usa el activador de archivos nuevos de dosya en Zapier». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "activador de archivo nuevo en Zapier",
    "automatización con Zapier y n8n",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8d1b509642f8e3327b71d72f60230554c72d29506b298bd8d8a972265df4678e"
}
---
**New File** suscribe un webhook de un Zap al evento `file.uploaded` de un espacio de trabajo obligatorio. Solo devuelve registros de archivos recién creados. Ignora a propósito las subidas que crean una versión de un archivo existente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" alt="Cuatro paneles: conecta una clave de acceso completo sin carpeta de referencia, crea el webhook del espacio de trabajo, sube un archivo nuevo y verifica los campos del activador antes de publicar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: conecta una clave de acceso completo sin carpeta de referencia, crea el webhook del espacio de trabajo, sube un archivo nuevo y verifica los campos del activador antes de publicar. <a class="workflow-map-full" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Crea una clave de API de dosya en `https://app.dosya.dev/profile/api` con ámbito **Acceso completo**. No le asignes una carpeta de referencia: REST rechaza esas claves. Para restringir el acceso, fija la clave a un solo espacio de trabajo.
2. En Zapier, añade el activador **New File** de dosya y conecta esa clave. La prueba de conexión consulta el punto de conexión del usuario actual y rechaza cualquier ámbito distinto de `full` antes de activar el Zap.
3. Elige **Workspace**. La suscripción crea un punto de conexión de webhook para este Zap y evento, llamado `Zapier (Zap <id>)` si Zapier facilita el ID.
4. Sube un archivo nuevo sin datos confidenciales al espacio de trabajo elegido. No sobrescribas uno existente: las entregas con `is_new_version: true` no devuelven elementos para el activador.
5. Carga una muestra con la prueba del activador de Zapier. Se lista la raíz del espacio de trabajo y luego hasta 12 carpetas hasta reunir unas 25 filas recientes. No se revisan por completo los espacios muy grandes.
6. Comprueba **File ID**, **File name**, **Size in bytes**, **Folder ID** y **Version**. Publica el Zap. Desactívalo correctamente para que Zapier pueda borrar el punto de conexión de webhook guardado.

Si al cancelar la suscripción aparece **Cannot unsubscribe: no dosya webhook endpoint id was stored for this Zap**, la aplicación no da la limpieza por completada. Resuelve la conexión obsoleta para no dejar un punto de conexión que siga contando para el límite de webhooks.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referencia de «Usa el activador de archivos nuevos de dosya en Zapier»: página de la integración de dosya con Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Usa el activador de archivos nuevos de dosya en Zapier»: página de la integración de dosya con Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada archivo recién creado en el espacio de trabajo elegido produce un elemento del activador. Sus campos `id` y `file_id` son el ID estable del archivo. Se ignoran nuevas versiones y, al repetir la entrega de un evento, se usa el mismo `id` para que Zapier elimine duplicados.

## Guías relacionadas

- [Conecta Zapier](/integrations/zapier)
- [Conecta n8n](/integrations/n8n-connect)
