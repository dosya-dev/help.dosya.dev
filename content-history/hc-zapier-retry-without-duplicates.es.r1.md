---
{
  "articleId": "hc-zapier-retry-without-duplicates",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta un Zap sin duplicar efectos",
  "summary": "Revisa dosya tras un fallo ambiguo de Zapier. Identifica reintentos de subida idempotentes y evita repetir acciones que puedan crear enlaces duplicados.",
  "category": "integrations",
  "articleSlug": "zapier-retry-without-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 23/10/2026, incluido el máximo de subida directa de 50 MiB (52.428.800 bytes), frente a apps/zapier/src/lib/files.js, apps/zapier/src/creates/upload-file.js, apps/zapier/src/creates/create-share-link.js, apps/api/src/pages/api/upload/file.ts, apps/zapier/test/acceptance.dedupe.test.js. No se probó en producción «Reintenta un Zap sin duplicar efectos». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "reintentar Zapier sin duplicados",
    "fiabilidad de procesos de Zapier",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "7389457efea6e524489fc92d3ca74412a09edc37ec5a86d98c8b388f00fc3f71"
}
---
Que falle una tarea de Zapier no siempre significa que dosya haya rechazado la escritura. Si la red falla después de aceptarla, repetir puede duplicar una acción no idempotente. La decisión segura depende de la operación concreta de dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" alt="Cuatro paneles: registra la ejecución fallida, busca un resultado existente, repite la misma ejecución de subida idempotente y evita duplicar enlaces para compartir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: registra la ejecución fallida, busca un resultado existente, repite la misma ejecución de subida idempotente y evita duplicar enlaces para compartir. <a class="workflow-map-full" href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la ejecución fallida y guarda su ID, paso de dosya, archivo de entrada o ID de destino, hora, estado y error sin secretos. Aún no repitas todo el Zap.
2. Busca el resultado previsto en el espacio de trabajo de destino. Contrasta ID estable del archivo, nombre, carpeta o URL de enlace devuelta dentro del periodo de la ejecución fallida. No te bases solo en el nombre.
3. En **Upload File**, repetir la misma ejecución del Zap está protegido por un UUID determinista en `Idempotency-Key`. La ruta de subida directa recupera el mismo resultado, sin crear otra versión.
4. Esto no se aplica a otra ejecución del Zap ni a **Create Share Link**. Crear enlaces no tiene una protección de idempotencia equivalente por ejecución: una primera solicitud ambigua puede haber creado ya un enlace activo.
5. Si el resultado existe, sigue con los pasos posteriores usando su ID o URL registrados. No repitas la creación. Si no existe y el error demuestra el rechazo, reintenta solo el paso fallido.
6. Tras recuperarlo, verifica un único resultado previsto y busca extras. Revoca enlaces para compartir no deseados. No borres un archivo duplicado sin confirmar antes que ningún paso posterior usa su ID.

**Upload File** admite hasta 50 MiB (52.428.800 bytes). Si los supera, falla e indica que uses **Upload File From URL**. Un rechazo por tamaño es definitivo y se puede corregir con seguridad. Agotar el tiempo de espera tras escribir sigue siendo ambiguo.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referencia de «Reintenta un Zap sin duplicar efectos»: página general de integración de dosya con Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Reintenta un Zap sin duplicar efectos»: página general de integración de dosya con Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El proceso recuperado produce un único efecto previsto. Reintentar Upload File en la misma ejecución reutiliza su clave de idempotencia. Antes de repetir manualmente, se comprueban en dosya creaciones ambiguas de enlaces y escrituras de ejecuciones nuevas.

## Guías relacionadas

- [Conecta dosya a Zapier](/integrations/zapier)
- [Resuelve problemas de Zapier](/troubleshooting/zapier)
