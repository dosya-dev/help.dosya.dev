---
{
  "articleId": "hc-mcp-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve problemas de conexión MCP con dosya",
  "summary": "Distingue fallos de transporte MCP, OAuth, ámbito, visibilidad del espacio de trabajo, límites de solicitudes y conversión de archivos. Verifica con una llamada de solo lectura.",
  "category": "troubleshooting",
  "articleSlug": "mcp",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/mcp/src/index.ts; apps/mcp/src/server.ts; apps/mcp/src/tools/result.ts; apps/mcp/src/tools/read-file.ts; apps/mcp/src/tools/list-folder.ts; apps/api/src/mcp-gateway.ts; apps/api/src/mcp-principal.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/connections.ts; apps/web/src/pages/connect/ai.tsx; apps/web/src/pages/profile/ai-apps.tsx. No se conectó ningún cliente MCP externo. Solo pruebas del repositorio local; ninguna solicitud a producción.",
  "related": [
    "hc-mcp-connect",
    "hc-ai-app-disconnect",
    "hc-contact-support"
  ],
  "keywords": [
    "error MCP de dosya",
    "MCP OAuth sin autorización",
    "faltan herramientas MCP",
    "archivo no visible en MCP"
  ],
  "sourceRevision": 6,
  "sourceHash": "2f97b34c68469e20eb4172c5b31f7cbe2725319af10c5776a542566d17749fba"
}
---
Parte del error exacto y del primer punto que falla. Si no descubre el servidor, el fallo es de transporte. Si lista herramientas, pero no puede usarlas, revisa la autorización, el ámbito, el espacio de trabajo, la visibilidad, el uso o la conversión. Reconectar con cada error puede descartar estado útil y no resuelve un fallo temporal del servicio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-workflow-map-2026-10-14.webp" alt="Diagnóstico MCP: descubrimiento del servidor remoto, OAuth, lista de herramientas, visibilidad del espacio de trabajo y una comprobación con list_workspaces." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa una llamada inocua a list_workspaces para distinguir una autorización válida de un rechazo de un archivo concreto antes de pedir al cliente que lea contenido. <a class="workflow-map-full" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

La URL es `https://mcp.dosya.dev/mcp`, con HTTPS remoto **Streamable HTTP** y OAuth en el navegador. No configures `/sse`, un comando stdio local, una clave de API `dos_…`, un token móvil ni tu contraseña de dosya.

El cliente debe admitir descubrimiento OAuth, código de autorización con PKCE, registro dinámico y transporte remoto. Si solo acepta un comando local o una cabecera Bearer estática, ese modo no puede autorizar dosya. Confirma que el plan del cliente o el administrador de la organización permita conectores remotos.

Al abrir la autorización, revisa la cuenta, el destino de retorno y **Espacio de trabajo que puede leer**. **Leer archivos y carpetas** (`files.read`) es obligatorio. **Ver tu plan y almacenamiento** (`account.read`) es opcional y solo lo necesita `get_account_info`. La solicitud caduca a los 10 minutos. Si dejas la página abierta más tiempo, reiníciala desde el cliente.

## Elige la solución según el mensaje

| Mensaje o síntoma | Significado y siguiente paso |
| --- | --- |
| No se abre la página de autorización | Revisa la URL exacta, la compatibilidad con HTTP remoto/OAuth y el acceso de red a `mcp.dosya.dev` y `api.dosya.dev`. Una clave de API no es un transporte alternativo. |
| **No tienes ningún espacio de trabajo que esta aplicación pueda leer. Los espacios con cifrado de extremo a extremo no se pueden conectar.** | Únete a un espacio de trabajo normal legible o selecciónalo. Vault y los espacios cifrados quedan fuera del conector a propósito. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | El token de acceso o la autorización no es válido, ha caducado o se revocó. Autoriza de nuevo desde el cliente. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Conserva la autorización y reintenta cuando se recupere el servicio. Reautorizar no arregla el fallo de dependencia. |
| Lista herramientas, pero rechaza `get_account_info` | Renueva con `account.read` solo si necesitas plan/almacenamiento. Las herramientas de archivos siguen usando `files.read`. |
| **Not visible to this connection.** | Revisa el espacio de trabajo, la pertenencia, la restricción de carpetas, el rol, el estado oculto/bloqueado y el ID actual del archivo en dosya. Otro ID de espacio en un argumento no amplía la autorización. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Detén las llamadas paralelas y espera al menos ese minuto. Reconectar no añade cuota. |
| Se agotó la cuota diaria de lectura/imágenes | Free permite 100 lecturas y 25 conversiones de imagen al día UTC. Espera a las 00:00 UTC o usa un plan de pago aplicable. Los metadatos y los listados se contabilizan aparte. |
| Cursor de continuación inválido o antiguo | Reinicia `read_file` sin cursor y usa la versión actual. No mezcles ventanas de versiones distintas. |

## Resultado esperado

Pide al cliente que ejecute `list_workspaces` con `{}`. Debe identificar exactamente el espacio de trabajo fijado al autorizar. Si no es el correcto, abre **Ajustes → Aplicaciones de IA conectadas** en dosya, desconecta esa fila exacta de cliente/espacio de trabajo y autoriza otra vez con la selección prevista.

Ejecuta `list_folder` con `{"page":1,"per_page":5}` y sin ID de carpeta. Por defecto devuelve 25 por página y admite de 1 a 100. Una pertenencia restringida empieza en su carpeta de referencia permitida. Compara los nombres con **Archivos** de la misma cuenta en dosya, sin pedir al modelo que lea un archivo confidencial.

dosya ofrece nueve herramientas de solo lectura. No tiene herramientas MCP para subir, editar, compartir o eliminar. Si no aparecen tras autorizar OAuth, elimina y vuelve a añadir la definición del conector o actualiza el descubrimiento de herramientas. Más permisos de archivos no crean herramientas de escritura inexistentes.

## Diagnostica fallos de lectura y enlaces de descarga de archivos

`read_file` devuelve ventanas de hasta 100.000 caracteres por defecto. La conversión suele admitir archivos de origen compatibles de hasta 26.214.400 bytes (25 MiB) y tiene un plazo de 45 segundos. Los ajustes del despliegue pueden reducir esos valores. Para tipos no admitidos o demasiado grandes, usa metadatos o `get_download_link` si tienes acceso.

La URL del archivo original dura 300 segundos. Quien la tenga puede descargar hasta su caducidad: no la pegues en registros públicos ni mensajes de soporte. Crear un enlace o convertir contenido puede generar actividad de acceso/uso, aunque el conector no altere archivos almacenados.

Los tokens OAuth duran una hora y el cliente debe renovarlos. Debes autorizar de nuevo tras 30 días sin uso o 180 días en total. Las llamadas revisan la pertenencia, el estado de la cuenta y los cambios de plan. La desconexión puede tardar hasta 60 segundos en alcanzar un token ya aceptado por la caché de validación. No retira contenido, transcripciones ni URL de descarga ya recibidos por la aplicación externa.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Diálogo de restricciones de clave de API de dosya para distinguir sus credenciales de la autorización OAuth que exige MCP." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>MCP no usa el formulario de claves de API mostrado. Quita cualquier clave de API pegada en el cliente y reinicia la conexión OAuth. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Contacta con soporte con pruebas seguras

Si sigue fallando `list_workspaces`, anota el cliente y la versión, la URL del servidor, la hora aproximada y la zona horaria, la fase alcanzada, el mensaje exacto sin secretos y si aparece la autorización en **Aplicaciones de IA conectadas**. Excluye tokens Bearer, códigos de autorización, URL firmadas de descarga y contenido de archivos.

## Guías relacionadas

- [Conecta MCP](/developers/mcp-connect)
- [Desconecta una aplicación de IA](/integrations/disconnect-ai-app)
- [Contacta con soporte](/troubleshooting/contact-support)
