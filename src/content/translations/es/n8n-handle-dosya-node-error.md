---
{
  "articleId": "hc-n8n-handle-dosya-node-error",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve el fallo de un nodo dosya en n8n",
  "summary": "Interpreta el estado del nodo dosya, los reintentos limitados, la salida Continue On Fail y los rechazos por plan o permisos antes de repetir un elemento del proceso.",
  "category": "integrations",
  "articleSlug": "n8n-handle-dosya-node-error",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/transport.test.mts y apps/n8n/test/actions.test.mts. No se probó en producción «Resuelve el fallo de un nodo dosya en n8n». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "resolver error de nodo dosya en n8n",
    "operaciones de procesos de n8n",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0139bd98e7b3981c7480891bd78f91304a97d46b1d63c20519460333e78abd8"
}
---
Lee el mensaje y la descripción del error del nodo antes de repetir un elemento. El transporte conserva el rechazo legible de dosya cuando puede, añade una indicación para resolverlo y limita los reintentos automáticos a solicitudes que se puedan repetir con seguridad.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" alt="Cuatro pasos: registra el error del nodo, resuelve el rechazo 403, respeta Retry-After y decide si es seguro repetir la ejecución." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: registra el error del nodo, resuelve el rechazo 403, respeta Retry-After y decide si es seguro repetir la ejecución. <a class="workflow-map-full" href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la ejecución fallida y anota el nombre del nodo, índice del elemento, código HTTP, mensaje, descripción y hora de ejecución. Oculta la clave de API y las URL públicas antes de compartir el diagnóstico.
2. Ante **dosya.dev did not accept the API key** (`401`), sustituye la clave mal escrita, caducada o revocada. Repetir con la misma credencial no la recupera.
3. Para `403`, atiende al rechazo exacto: escribir exige ámbito de acceso completo, una carpeta de referencia impide usar REST y siguen aplicándose permisos del miembro y restricción a un espacio de trabajo.
4. Para `404`, comprueba el ID asignado y si el destino está en la papelera u oculto a la clave. Para `413`, compara el archivo con los límites por archivo del plan, espacio de trabajo y clave.
5. Para `429`, respeta Retry-After. El nodo hace como máximo tres intentos y solo espera si son 30 segundos o menos. Si son más, informa de la espera para un nodo Wait u otra ejecución.
6. Decide si repetir: las lecturas, la creación idempotente de carpetas y las subidas con clave de idempotencia admiten reintentos ante errores transitorios de transporte y 502/503/504. La creación de enlaces para compartir no.

Con **Continue On Fail**, cada entrada fallida genera un elemento `{ "error": "…" }` con el índice de su entrada asociada, y siguen las posteriores. Sin ello, el nodo lanza el error y se detiene. El éxito de un elemento anterior no se deshace si falla otro después.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referencia de «Resuelve el fallo de un nodo dosya en n8n»: página de integración de dosya con n8n." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve el fallo de un nodo dosya en n8n»: página de integración de dosya con n8n. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La ejecución corregida se completa o emite expresamente un elemento de error por entrada fallida. Los reintentos son limitados, se respetan las esperas largas del servidor y se revisa si las acciones no idempotentes ya se completaron antes de enviar otra solicitud.

**Could not reach dosya.dev** en un paso no idempotente advierte que el trabajo quizá ya exista. Los mensajes que empiezan por **You’ve used …** exigen liberar almacenamiento del plan o ampliarlo. Un límite de almacenamiento del espacio de trabajo exige que su administrador aumente ese tope aparte.

## Guías relacionadas

- [Conecta dosya a n8n](/integrations/n8n-connect)
- [Crea un proceso en n8n](/integrations/n8n-workflow)
