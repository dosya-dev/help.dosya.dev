---
{
  "articleId": "hc-version-upload-replacement",
  "locale": "es",
  "revision": 1,
  "title": "Sube un reemplazo como nueva versión de archivo",
  "summary": "Usa Subir nueva versión, sigue el panel de subidas, confirma el mismo ID de archivo con una versión superior y conoce los límites actuales de cambios simultáneos.",
  "category": "files",
  "articleSlug": "version-upload-replacement",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/pages/files.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/upload/init.ts y apps/web/src/components/file-viewer.tsx el 2026-10-14. No se consultó producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "subir reemplazo de versión",
    "operaciones del historial de versiones",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "3181fad4f180153dc2db600034121cc973d0347c0e570af2b5da87da300c45ee"
}
---
**Subir nueva versión** envía el archivo local elegido mediante el proceso de subida compartido con el ID del archivo en la nube existente. Su nombre local no crea otro registro en este flujo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" alt="Mapa adaptado al tema: Subir nueva versión, elegir un archivo local, seguir el panel de subidas y comprobar la fila Última versión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El reemplazo conserva el registro en la nube y añade sus nuevos bytes. <a class="workflow-map-full" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos**, confirma el nombre, la ubicación, los detalles y la versión actual del archivo de destino. La acción exige `upload_files` para aparecer en el menú.
2. Abre el menú y pulsa **Subir nueva versión**. El selector oculto admite un archivo local para ese destino.
3. Elige el reemplazo. dosya indica al instante **Subiendo versión — Se está subiendo [nombre local]. Sigue el progreso en el panel de subidas.**
4. Mantén abierta la aplicación y usa el panel para ver progreso, cancelar o reanudar. El proceso usa transporte multiparte por encima del umbral configurado y aplica límites de plan, almacenamiento, extensión, miembro y concurrencia.
5. Al acabar, reabre el archivo y pulsa **Versiones**. La fila de mayor número debe ser **Última versión**; el archivo conserva su ID e identidad en la lista.
6. Previsualiza la fila nueva y compara el tamaño, el comportamiento según MIME y el contenido. Si falla la subida, revisa el panel antes de elegir otra vez el archivo local para evitar reintentos duplicados innecesarios.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Inspector de versiones de un archivo en la nube con v3 Última versión y dos filas anteriores conservadas." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Un reemplazo correcto añade otra fila numerada al historial del mismo archivo. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Límite ante cambios simultáneos.** La API admite `expected_version` para rechazar clientes desactualizados, pero esta acción solo pone en cola el ID del espacio de trabajo, el ID de archivo y el archivo elegido. No fija la versión que viste antes de abrir el selector: revisa Última versión al acabar si otras personas pueden estar subiendo a la vez.

## Resultado esperado

El registro existente incorpora una nueva Última versión, conserva las anteriores y sigue accesible por el mismo ID de archivo. No se añade otra fila con el mismo nombre.

## Guías relacionadas

- [Revisa todas las versiones del destino](/files/version-history)
- [Confirma la identidad en los detalles de archivo](/files/file-details)
