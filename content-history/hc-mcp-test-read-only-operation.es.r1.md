---
{
  "articleId": "hc-mcp-test-read-only-operation",
  "locale": "es",
  "revision": 1,
  "title": "Prueba una operación MCP de solo lectura en dosya",
  "summary": "Ejecuta list_workspaces y list_folder en el espacio de trabajo fijado, revisa carpetas y campos de paginación estructurados y confirma que no cambia el contenido guardado.",
  "category": "developers",
  "articleSlug": "mcp-test-read-only-operation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/tools/result.ts, apps/mcp/src/tools/index.unit.test.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts. No se probó en producción «Prueba una operación MCP de solo lectura en dosya». Revisión pendiente de publicación. Comprobación específica del código el 23/10/2026: verificados listFolder de apps/api/src/mcp-gateway.ts y sus llamadas folderListingCore/folderChildrenCore. Sin folder_id, un miembro restringido a una carpeta obtiene su carpeta de referencia permitida. Se precisaron los pasos de listado/comparación y el resultado esperado para esa raíz accesible. Se conserva la fecha original de revisión completa. No se usó un cliente externo ni se llamó a producción.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "prueba MCP de solo lectura",
    "funcionamiento del cliente MCP",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "c9bb894ebb4bd99f768b83a052ef8c4355cb8a74e238a350d8ea5618306c0d2b"
}
---
Empieza la prueba de MCP con un listado. Comprueba la autenticación, la restricción al espacio de trabajo, la salida estructurada y el acceso de solo lectura sin descargar bytes de archivos ni gastar la cuota diaria de lectura de contenido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" alt="Cuatro paneles: llamar a list_workspaces, listar la raíz del espacio de trabajo elegido, leer los campos de paginación estructurados y confirmar que los archivos guardados no cambian." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: llamar a list_workspaces, listar la raíz del espacio de trabajo elegido, leer los campos de paginación estructurados y confirmar que los archivos guardados no cambian. <a class="workflow-map-full" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el cliente MCP conectado, llama a `list_workspaces` sin argumentos. Anota el `workspace_id` devuelto. Una autorización válida solo lista el espacio de trabajo elegido en OAuth.
2. Llama a `list_folder` con ese `workspace_id` y omite `folder_id` para pedir la raíz accesible. Para un miembro restringido a una carpeta, es su carpeta de referencia permitida, no toda la raíz del espacio de trabajo. Omite también la paginación para usar la página 1 y una ventana de 25 entradas por defecto.
3. Revisa `structuredContent.entries`. Las filas de carpetas y archivos incluyen `kind`, `id`, `name`, `folder_id` y URL de la aplicación. Los archivos también indican bytes, tipo MIME y fecha de modificación si están disponibles.
4. Lee `page` y `next_page`. Si `next_page` es un número, llama a la misma herramienta con esa página. Detente cuando sea `null`. El cliente puede pedir de 1 a 100 entradas por página.
5. Abre dosya aparte con la misma cuenta y compara los nombres con la raíz accesible del espacio de trabajo elegido. Si estás restringido a una carpeta, compara su carpeta de referencia permitida. No se incluye contenido oculto ni eliminado. La conexión no debe revelar otros espacios de trabajo ni espacios con cifrado de extremo a extremo.
6. Actualiza el listado web y confirma que no cambió ningún archivo, carpeta, elemento compartido ni versión. El servidor MCP no ofrece herramientas de modificación. Todas las operaciones registradas se declaran de solo lectura y no destructivas.

`list_folder` consume capacidad de solicitudes de API, pero no cuenta como lectura de contenido. Si pruebas `read_file` después, los valores por defecto son: ventana de 100.000 caracteres, máximo de conversión de 25 MiB y plazo de 45 segundos. Free permite 100 lecturas de archivos y 25 conversiones de imágenes por día UTC. En planes de pago, estos recuentos no tienen límite por defecto.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Prueba una operación MCP de solo lectura en dosya»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Prueba una operación MCP de solo lectura en dosya»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

`list_workspaces` devuelve el espacio de trabajo fijado. `list_folder` devuelve una instantánea estructurada y paginada de la raíz accesible, incluida la carpeta de referencia si el miembro está restringido. Al revisar dosya, confirmas que la operación no creó, modificó, compartió ni eliminó nada.

**El resultado dice `Not visible to this connection.`** Confirma que el ID pertenece al espacio de trabajo elegido en OAuth y que el miembro con sesión iniciada aún tiene acceso.

**El servicio indica que no está disponible.** Reintenta en breve sin conectar de nuevo. Ante fallos temporales de la pasarela, se devuelve expresamente `dosya could not be reached just now`, sin invalidar la credencial.

## Guías relacionadas

- [Conecta un cliente MCP](/developers/mcp-connect)
- [Resuelve problemas de MCP](/troubleshooting/mcp)
