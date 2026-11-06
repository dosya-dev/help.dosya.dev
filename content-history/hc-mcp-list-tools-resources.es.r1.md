---
{
  "articleId": "hc-mcp-list-tools-resources",
  "locale": "es",
  "revision": 1,
  "title": "Lista las herramientas y los recursos MCP de dosya",
  "summary": "Revisa las nueve herramientas MCP de solo lectura de dosya, sus esquemas y ámbitos. Consulta por qué el servidor no publica recursos MCP en esta versión.",
  "category": "developers",
  "articleSlug": "mcp-list-tools-resources",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/search-files.ts, apps/mcp/src/tools/read-file.ts, apps/mcp/src/tools/research.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts. No se probó en producción «Lista las herramientas y los recursos MCP de dosya». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "listar herramientas y recursos MCP",
    "funcionamiento del cliente MCP",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "172b56858dbb989f31d17305bf044de2a1eed10a93473d5efc5afdd63f72bbfd"
}
---
dosya ofrece herramientas MCP, no objetos de recurso MCP. La URL de recurso protegido `https://mcp.dosya.dev/mcp` identifica el destinatario OAuth. No implica que `resources/list` contenga archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" alt="Cuatro paneles: actualizar capacidades MCP de dosya, comprobar los nueve nombres de herramientas y sus anotaciones de solo lectura y confirmar que no se publican recursos MCP." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: actualizar capacidades MCP de dosya, comprobar los nueve nombres de herramientas y sus anotaciones de solo lectura y confirmar que no se publican recursos MCP. <a class="workflow-map-full" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre el servidor de dosya conectado en el cliente MCP y actualiza sus capacidades. Comprueba que se identifica como **dosya** y que la conexión está autenticada con el acceso obligatorio `files.read`.
2. Busca las herramientas de navegación básicas: `list_workspaces`, `list_folder`, `search_files` y `get_file_info`. `list_folder` permite omitir `folder_id` para el nivel superior y acepta el `workspace_id` opcional devuelto por `list_workspaces`.
3. Busca las de contenido: `read_file` y `get_download_link`. `read_file` devuelve texto limitado con cursor de continuación. `get_download_link` crea una URL Bearer nueva de cinco minutos: es de solo lectura, pero no idempotente.
4. Comprueba `get_account_info`. Es la única herramienta que exige el ámbito opcional `account.read`. El cliente puede pedir autorización OAuth de ese ámbito si no lo concediste al principio.
5. Comprueba los adaptadores de investigación `search` y `fetch`. Ofrecen búsqueda por nombre y texto de documentos con el formato que necesitan esos clientes. No añaden escritura a `search_files` ni `read_file`.
6. Revisa las anotaciones y la vista de recursos. Las nueve herramientas declaran `readOnlyHint: true` y `destructiveHint: false`. Es normal que la vista de recursos MCP esté vacía o no se admita: el servidor no registra recursos.

Los listados tienen límites por defecto. `list_folder` devuelve 25 entradas combinadas por defecto y acepta hasta 100. `search_files` pagina carpetas y archivos por separado: hasta 25 carpetas y 25 archivos por defecto, con un máximo de 100 carpetas y 100 archivos.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Lista las herramientas y los recursos MCP de dosya»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Lista las herramientas y los recursos MCP de dosya»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente muestra nueve herramientas de dosya con esquemas de entrada y anotaciones de solo lectura. Ninguna modifica contenido. La ausencia de objetos de recurso MCP corresponde al diseño actual del servidor, no a un fallo de conexión.

**Falta una herramienta.** Actualiza la definición del servidor o conecta de nuevo el cliente. Si solo falla `get_account_info`, autoriza **Ver tu plan y almacenamiento** sin sustituir toda la conexión a ciegas.

**No aparecen archivos en Resources.** Usa `list_folder` o `search_files`. En esta versión, dosya devuelve archivos mediante herramientas.

## Guías relacionadas

- [Conecta un cliente MCP](/developers/mcp-connect)
- [Resuelve problemas de MCP](/troubleshooting/mcp)
