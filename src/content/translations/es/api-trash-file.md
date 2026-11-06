---
{
  "articleId": "hc-api-trash-file",
  "locale": "es",
  "revision": 1,
  "title": "Envía un archivo a la papelera por API",
  "summary": "Envía un archivo a la papelera con trash_only de forma idempotente, compruébalo en el listado y evita un segundo DELETE sin opciones que borraría definitivamente todas las versiones.",
  "category": "developers",
  "articleSlug": "api-trash-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/files/delete-mode.ts, apps/api/src/pages/api/files/index.ts y apps/api/src/lib/access/rest-scope.ts. No se eliminaron datos de producción.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "enviar archivo a la papelera por API",
    "precauciones al cambiar datos por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1ba14ae01cd0765e32799d982d1bdb1708684da9ba013e1bed867c77eafb6ecb"
}
---
Usa `DELETE /api/files/:id?trash_only=1` para una eliminación recuperable en la automatización. La protección hace inocua la repetición de la solicitud. Un DELETE sin opciones depende del estado: envía a la papelera un archivo activo y purga definitivamente uno ya eliminado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" alt="Cuatro paneles: lee el archivo activo, envía una eliminación recuperable, acepta el comprobante seguro y busca el mismo ID en la papelera." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo leer el archivo activo, enviar una eliminación recuperable, aceptar el comprobante seguro y buscar el mismo ID en la papelera. <a class="workflow-map-full" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa una clave de API de acceso completo. El rol del espacio de trabajo necesita `delete_own_files` para tus archivos o `delete_any_file` para los de otros propietarios.
- Anota ID de archivo, nombre, número de versiones y carpeta actual antes de eliminar.
- Los elementos de la papelera consumen almacenamiento hasta el purgado definitivo. El purgado definitivo no se puede deshacer.

## Pasos

1. Lee los metadatos del archivo y confirma que el ID pertenece al espacio de trabajo previsto. Detente si ya está eliminado, salvo que la tarea gestione ese estado expresamente.
2. Envía `DELETE /api/files/file_id?trash_only=1` con el token Bearer. Excluye `permanent=1`. Las dos opciones no se pueden combinar.
3. Acepta `{ "ok": true, "permanent": false }` para el primer envío a la papelera. Repetir la solicitud segura puede devolver `{ "ok": true, "already_trashed": true }`.
4. Consulta `GET /api/files?deleted=1` y busca el mismo ID. Que falte del listado normal no basta como prueba: filtros y paginación pueden ocultarlo.
5. Guarda el comprobante de envío a la papelera con la tarea. No repitas un DELETE sin opciones como reintento genérico: el servidor interpretaría el estado eliminado como permiso para purgar.
6. Si se aprueba expresamente la eliminación definitiva, envía `DELETE /api/files/file_id?permanent=1` y verifica que desaparezca del listado de eliminados. Trata esa acción y todas las versiones como irrecuperables.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página de dosya para desarrolladores con accesos a API y SDK para enviar un archivo a la papelera por API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página general para desarrolladores ofrece los accesos a API y SDK citados en «Envía un archivo a la papelera por API». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La solicitud segura envía un archivo activo a la papelera. Repetirla devuelve `already_trashed` en vez de purgarlo. El uso de almacenamiento solo baja tras una eliminación definitiva solicitada aparte.

## Problemas

**El archivo no aparece en el listado de eliminados.** Revisa paginación, espacio de trabajo y estado de respuesta antes de reintentar.

**La solicitud devuelve 403.** Confirma ámbito completo de clave, permiso según propietario y reglas de bloqueo.

**Se perdió la respuesta de un DELETE sin opciones.** Inspecciona el listado normal y el de eliminados antes de llamar de nuevo. Nunca reintentes sin opciones sobre un elemento que quizá ya esté en la papelera.

## Guías relacionadas

- [Usa operaciones de carpeta](/developers/api-folder-operations)
- [Empieza con la API REST](/developers/rest-api-quickstart)
