---
{
  "articleId": "hc-n8n-list-files-node",
  "locale": "es",
  "revision": 1,
  "title": "Lista archivos de dosya en n8n",
  "summary": "Lista archivos de un espacio de trabajo o carpeta de dosya con opciones de orden, límite y subcarpetas. Verifica los IDs y campos de salida de la paginación.",
  "category": "integrations",
  "articleSlug": "n8n-list-files-node",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts y apps/n8n/test/actions.test.mts. No se consultaron archivos de producción.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "nodo n8n para listar archivos",
    "detalles de operaciones de flujos n8n",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "f37d61294622b5e5b235a1f7759375f48391c0f13411636d8657e11c790c216b"
}
---
**File → Get Many** del nodo dosya lista una raíz de espacio de trabajo o una carpeta. Devuelve una secuencia plana de archivos. Si incluyes subcarpetas, devuelve registros de carpetas sin listar recursivamente su contenido.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige File Get Many, limita los elementos devueltos, decide si incluir subcarpetas y comprueba muestras de los campos de salida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: elige File Get Many, limita los elementos devueltos, decide si incluir subcarpetas y comprueba muestras de los campos de salida. <a class="workflow-map-full" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Añade **dosya.dev**, elige **Resource: File** y **Operation: Get Many** y selecciona el **Workspace** previsto.
2. Elige **Folder** o deja **Workspace Root**. El selector muestra rutas completas como `Clients / Acme / Final` para distinguir nombres finales repetidos.
3. Deja **Return All** desactivado para limitar la prueba. Fija **Limit** en 1 o más; por defecto es 50. El nodo pide páginas API de hasta 500 entradas y se detiene en tu límite.
4. En **Options**, elige **Sort By**: **Newest First**, **Oldest First**, **Name**, **Largest First** o **Smallest First**.
5. Activa **Include Subfolders in Output** solo si los pasos posteriores esperan registros con `type: folder`. Esa opción no recorre el contenido de las subcarpetas.
6. Ejecuta una vez y compara muestras de `id`, `name`, `size`, `mime_type`, `extension`, `version`, `workspace_id`, `folder_id`, `created_at` y `updated_at` con dosya.

Con **Return All** activo, el nodo sigue la paginación de archivos hasta que la API indica la última página. Solo incorpora subcarpetas de la primera respuesta, porque la API repite su lista completa en cada página de archivos.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referencia de «Lista archivos de dosya en n8n»: página general de integración de n8n de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Lista archivos de dosya en n8n»: página general de integración de n8n de dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La salida contiene archivos de la raíz del espacio de trabajo o carpeta elegida, en el orden indicado. Se aplica el límite salvo que Return All esté activo. La salida incluye solo registros de subcarpetas inmediatas si lo has pedido.

Una salida vacía es válida si el alcance elegido no contiene archivos visibles. Si falta el espacio de trabajo, se rechaza antes de pedir datos. Ante errores de acceso, revisa la fijación de la credencial, su ámbito completo/lectura y el permiso del propietario de la clave para ver archivos.

## Guías relacionadas

- [Conecta dosya a n8n](/integrations/n8n-connect)
- [Crea un flujo de n8n](/integrations/n8n-workflow)
