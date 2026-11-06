---
{
  "articleId": "hc-mcp-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta un cliente MCP a dosya",
  "summary": "Conecta un cliente MCP con OAuth a dosya, autoriza un espacio de trabajo y verifica sus herramientas de solo lectura. Consulta ámbitos, límites, vigencia de los tokens y desconexión.",
  "category": "developers",
  "articleSlug": "mcp-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. No se usó una cuenta de producción ni se instaló un cliente nativo. Afirmaciones del producto contrastadas con src/pages/integration/mcp.astro; apps/mcp/src/index.ts; apps/mcp/src/server.ts; apps/mcp/src/tools/index.ts; apps/mcp/src/tools/simple-tools.ts; apps/mcp/src/tools/list-folder.ts; apps/mcp/src/tools/paging.ts; apps/mcp/src/tools/listing-tools.unit.test.ts; apps/mcp/src/tools/read-file.ts; apps/mcp/src/tools/result.ts; apps/mcp/src/cache.ts; apps/api/src/mcp-gateway.ts; apps/api/src/mcp-principal.ts; apps/api/src/lib/oauth/server.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/connections.ts; apps/api/src/lib/plans.ts; apps/web/src/pages/connect/ai.tsx; apps/web/src/pages/profile/ai-apps.tsx; apps/mcp/src/tools/research.ts; apps/mcp/src/tools/index.unit.test.ts; apps/mcp/src/cache.unit.test.ts; apps/api/src/mcp-principal.unit.test.ts; apps/api/src/mcp-gateway.meter.unit.test.ts; apps/api/src/lib/oauth/token-cache.unit.test.ts; apps/api/src/lib/download-ttl.ts. Procedimiento del cliente externo contrastado con https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization; https://modelcontextprotocol.io/specification/2025-06-18/basic/transports. Los diagramas claro y oscuro representan controles y resultados documentados, no capturas de la interfaz.",
  "related": [
    "hc-ai-app-permissions",
    "hc-mcp-test-read-only-operation"
  ],
  "keywords": [
    "conectar cliente MCP al almacenamiento en la nube",
    "transporte Streamable HTTP",
    "OAuth de MCP de dosya",
    "herramienta list_workspaces",
    "Aplicaciones de IA conectadas",
    "herramientas MCP de solo lectura"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4edf31f543bc93888f9799022b7c12a67f58ba7963b3075f2d8729561433ae4"
}
---
Conecta el cliente remoto **Model Context Protocol (MCP)** de tu aplicación de IA a **https://mcp.dosya.dev/mcp**. dosya usa **Streamable HTTP con autorización OAuth**, no una clave de API. El conector es de solo lectura: busca y lee archivos permitidos y genera enlaces de descarga. No puede subir, modificar, compartir ni eliminar archivos.

## Comprueba la compatibilidad del cliente y el acceso

El cliente necesita Streamable HTTP remoto por HTTPS, descubrimiento OAuth, código de autorización con PKCE y registro dinámico de clientes. Si solo ofrece servidores locales por comando/stdio o cabeceras estáticas con clave de API, no puede completar la conexión. El plan y los administradores del cliente pueden limitar los conectores remotos. Consulta sus instrucciones oficiales actuales. dosya reconoce los dominios de retorno de Claude y ChatGPT. Eso no certifica cada versión del cliente ni hace fiable un nombre que haya declarado por sí mismo.

Usa una cuenta de dosya que sea miembro del espacio de trabajo que quieras exponer. Los **espacios** con cifrado de extremo a extremo y **Vault** no se conectan. Cada autorización se fija a un espacio de trabajo. En cada llamada se comprueban tu pertenencia, restricción a carpetas, contenido oculto/bloqueado y rol. La conexión de IA no puede mostrar archivos que tu cuenta no pueda leer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-process-2026-10-14.webp" alt="OAuth de MCP de dosya: añadir servidor HTTPS remoto, revisar retorno, autorizar un espacio de trabajo y probar list_workspaces sin leer archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>OAuth fija el espacio de trabajo al autorizar. list_workspaces comprueba esa autorización sin clave de API ni cambios en archivos. <a class="workflow-map-full" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: autoriza el servidor remoto

1. En la configuración de servidor remoto/conector del cliente, pon un nombre reconocible e introduce la URL completa `https://mcp.dosya.dev/mcp`. Elige HTTP/Streamable HTTP si puedes elegir transporte. No configures un comando de shell ni cambies `/mcp` por `/sse`.
2. Inicia la conexión/autorización del cliente. Descubre el recurso protegido en el servidor MCP y el servidor de autorización en `https://api.dosya.dev`. El cliente gestiona registro dinámico, intercambio y renovación de tokens. No pegues claves de API `dos_…`, tokens móviles ni tu contraseña de cuenta en una cabecera Bearer.
3. En la pantalla de autorización de dosya, comprueba la cuenta y el destino de retorno. Un cliente alojado reconocido muestra **Verificado: …**. Un retorno local o desconocido muestra **Sin verificar · envía a …**. El retorno local no está verificado por ser local: autoriza solo si acabas de iniciar esa aplicación. El nombre registrado lo declara el propio cliente.
4. En **Espacio de trabajo que puede leer**, elige el espacio de trabajo previsto. **Leer archivos y carpetas** (`files.read`) es obligatorio. **Ver tu plan y almacenamiento** (`account.read`) es opcional si se solicita. Déjalo desmarcado salvo que necesite el uso de la cuenta. Se excluyen modificar, compartir, eliminar y abrir otros espacios de trabajo o Vault.
5. Elige **Permitir** (o **Permitir Claude/ChatGPT** si se reconoce), vuelve al cliente inicial y deja que complete el proceso. **Denegar** abandona la autorización. La solicitud caduca a los **10 minutos**. Reiníciala desde el cliente si caduca.

Estos son valores de conexión, no un esquema JSON universal para todos los clientes:

```text
Server URL: https://mcp.dosya.dev/mcp
Transport: Streamable HTTP
Authorization: OAuth through the browser
Required scope: files.read
Optional scope: account.read
Workspace: selected on the Dosya consent page
```

## Verifica el resultado con una llamada de solo lectura

Pide al cliente que ejecute **list_workspaces** con el objeto de argumentos vacío `{}` y muestre el ID y el nombre devueltos. `structuredContent.workspaces` solo debe identificar el espacio de trabajo autorizado. Así compruebas la conexión sin leer contenido de archivos. Si aparece otro espacio de trabajo, desconecta esa autorización y autoriza de nuevo. Añadir otro ID de espacio de trabajo a los argumentos no amplía el acceso.

Después, si quieres, ejecuta **list_folder** con `{"page":1,"per_page":5}`. Sin carpeta, usa la raíz accesible. Si tu pertenencia se restringe a una carpeta, usa esa carpeta de referencia permitida. Compara los nombres devueltos con Archivos de dosya. Los listados muestran **25 entradas** por página por defecto y admiten **1–100**. No pidas leer contenido confidencial solo para comprobar el inicio de sesión.

## Qué puede recibir el cliente

| Herramienta | Resultado o capacidad |
| --- | --- |
| `list_workspaces` | IDs y nombres del espacio de trabajo autorizado. |
| `list_folder`, `search_files` | Entradas permitidas de carpetas y archivos con paginación. Búsqueda por nombre/consulta, no rastreo libre de todas las cuentas. |
| `get_file_info` | Nombre, bytes, tipo, versión actual, carpeta/espacio de trabajo y URL web sin leer contenido. |
| `read_file` | Texto extraído o descripción de imagen, metadatos de origen/versión y cursor de continuación si se recorta. |
| `get_download_link` | URL para descargar el original válida **300 segundos** y `expires_in_seconds`. Quien la tenga puede usarla hasta que caduque. |
| `get_account_info` | Plan y uso de almacenamiento. Requiere el ámbito opcional account.read. |
| `search`, `fetch` | Búsqueda por nombre y texto de documentos compatibles con clientes de investigación, con enlaces al origen. |

Hay **9 herramientas**, ninguna para escribir, subir o eliminar. Generar enlaces de descarga y convertir texto registra actividad de acceso/uso aunque no cambie los archivos guardados. El cliente recibe el contenido legible que expones y puede incorporarlo al chat/historial según sus ajustes. Desconectar después no retira bytes ni transcripciones ya recibidos. No pongas URL de descarga firmadas en chats o registros públicos.

## Límites, plazos y nueva autorización

Free permite **100 lecturas de archivos** y **25 conversiones de imágenes por conexión y día UTC**. Los planes de pago no tienen ese tope diario de MCP. Siguen vigentes los límites de solicitudes, descarga y transferencia de salida y otros de la API según el plan. Listar o consultar metadatos no lee texto. Cada ventana de texto solicitada puede contar como lectura, incluso con extracción en caché. El recuento se reinicia a las **00:00 UTC**. Espera al reinicio indicado en la respuesta del límite, sin reintentar continuamente.

La ventana de texto por defecto es de **100.000 caracteres**. La conversión admite normalmente originales de hasta **26.214.400 bytes (25 MiB)** y tiene un plazo de **45 segundos**. Los ajustes del despliegue pueden cambiar estos límites. Si se permite, obtén la descarga original con get_download_link para tipos no admitidos o archivos mayores. `read_file` devuelve `truncated`, `cursor`, `offset`, `total_chars`, `file_version` e información de origen. Continúa con el cursor devuelto. Si cambia la versión, reinicia sin él: no se permite mezclar ventanas de versiones distintas.

Los tokens de acceso OAuth duran **1 hora** y el cliente los renueva. La conexión caduca tras **30 días sin uso** y, como máximo, a los **180 días**. Después exige nueva autorización. No hay una sesión MCP persistente que sustituya a la autorización OAuth. Cada llamada comprueba bloqueo/eliminación de cuenta y cambios de plan. Perder la pertenencia al espacio de trabajo bloquea el acceso posterior.

## Resuelve fallos de autorización y herramientas

| Respuesta o estado | Qué hacer |
| --- | --- |
| No se abre la autorización en el navegador | Comprueba HTTP remoto/OAuth/DCR y acceso de red a los servidores MCP y API. Una clave de API no es alternativa. |
| **No tienes ningún espacio de trabajo que esta aplicación pueda leer. Los espacios con cifrado de extremo a extremo no se pueden conectar.** | Usa una pertenencia permitida a un espacio de trabajo normal, no un espacio cifrado. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | Comprueba caducidad/revocación y reinicia la autorización del cliente. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Espera y reintenta. Un fallo de infraestructura no es una revocación. |
| Falta el permiso account.read | Autoriza ese ámbito opcional al renovar la autorización si necesitas get_account_info. Las herramientas de archivos usan files.read. |
| **Not visible to this connection.** | Revisa espacio de trabajo, restricción del miembro, rol y estado del archivo en dosya. No pruebes el ID de otra cuenta. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Reduce llamadas paralelas y espera al menos el minuto indicado. |
| Se rechaza conversión/tipo/tamaño | Usa el enlace de descarga original o un documento menor de tipo admitido. |
| Cursor de continuación inválido/caducado | Reinicia read_file sin el cursor antiguo con la versión actual. |

## Desconecta y cambia de espacio de trabajo

Abre **Settings → Connected AI apps** en dosya, identifica la fila exacta de cliente/espacio de trabajo y pulsa **Desconectar**. Quita también el conector del cliente de IA si ya no quieres que se ofrezca. La revocación bloquea nuevas comprobaciones de autorización. Un token ya validado puede funcionar hasta **60 segundos** porque se guarda su validación en caché. Desconectar no borra bytes descargados, texto expuesto ni URL de descarga ya emitidas.

Para cambiar el espacio de trabajo, revoca la autorización anterior y conecta de nuevo con la nueva selección. Autorizar, denegar o desconectar la aplicación de IA no cambia el almacenamiento de archivos.

## Resultado esperado

El cliente descubre las herramientas de solo lectura de dosya. list_workspaces identifica la autorización prevista y un listado permitido coincide con la web. Puedes revisar y revocar esa conexión en Aplicaciones de IA conectadas sin gestionar claves de API.

## Guías relacionadas

- [Revisa los permisos de aplicaciones de IA](/integrations/ai-app-permissions)
- [Prueba una operación MCP de solo lectura](/developers/mcp-test-read-only-operation)
