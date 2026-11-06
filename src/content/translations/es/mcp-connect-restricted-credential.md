---
{
  "articleId": "hc-mcp-connect-restricted-credential",
  "locale": "es",
  "revision": 1,
  "title": "Conecta MCP con una credencial restringida",
  "summary": "Conecta un cliente de IA mediante OAuth de dosya, fíjalo a un espacio de trabajo que pueda leer, limita los datos de cuenta opcionales y verifica el acceso concedido.",
  "category": "developers",
  "articleSlug": "mcp-connect-restricted-credential",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/lib/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/mcp/src/tools/index.ts. No se probó en producción «Conecta MCP con una credencial restringida». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "conectar MCP con credencial restringida",
    "funcionamiento del cliente MCP",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1370e546737330a0c4ccf8e93f7416da4f1d05ee5ec05a1fc5d4a00e2e37f7c7"
}
---
MCP de dosya usa OAuth, no una clave de API pegada. La autorización se fija a un espacio de trabajo cuyos archivos puedas leer, exige permiso de lectura de archivos y no permite cambiar, compartir ni eliminar contenido guardado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" alt="Cuatro paneles: indicar la URL del servidor MCP de dosya, elegir un espacio de trabajo cuyos archivos puedas leer, limitar acceso opcional a la cuenta y permitir la conexión OAuth." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: indicar la URL del servidor MCP de dosya, elegir un espacio de trabajo cuyos archivos puedas leer, limitar acceso opcional a la cuenta y permitir la conexión OAuth. <a class="workflow-map-full" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Añade `https://mcp.dosya.dev/mcp` como URL del servidor en el cliente MCP. Sigue el inicio de sesión que abre el cliente en el navegador. No crees ni pegues una clave de API `dos_…`: dosya rechaza claves de API y tokens móviles como credenciales MCP.
2. En la pantalla de autorización, confirma la aplicación que pide acceso y su destino. Una dirección de retorno reconocida muestra **Verificado**. Un cliente local avisa de que el acceso va a una aplicación de tu ordenador. Otras aplicaciones que se registran por sí mismas muestran **Sin verificar** e indican el servidor de retorno.
3. En **Espacio de trabajo que puede leer**, elige el único espacio de trabajo necesario. Se excluyen los espacios con cifrado de extremo a extremo porque dosya no puede descifrar sus archivos. Esta versión no ofrece autorizaciones MCP por carpeta.
4. Mantén el permiso obligatorio **Buscar y leer archivos en _workspace_**. Desmarca **Ver tu plan y almacenamiento** salvo que el cliente necesite `get_account_info`. Marcarlo añade `account.read` al ámbito obligatorio `files.read`.
5. Selecciona **Permitir _app_** antes de que caduque la transacción de autorización de diez minutos. **Denegar** vuelve al cliente sin crear autorización. Una solicitud caducada muestra `Esta solicitud ha caducado. Vuelve a tu aplicación de IA y conéctala de nuevo.`
6. Vuelve al cliente y ejecuta `list_workspaces`. El resultado estructurado solo debe nombrar el espacio de trabajo elegido. Así compruebas que la conexión no puede enumerar otro espacio ni Vault.

El token de acceso OAuth queda en el cliente MCP. La página de autorización de dosya no muestra secretos reutilizables para guardarlos a mano. Los ámbitos desconocidos que envíe un cliente se descartan. No se conceden.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Conecta MCP con una credencial restringida»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Conecta MCP con una credencial restringida»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente conecta al recurso MCP de dosya con `files.read`, ve el único espacio de trabajo elegido sin cifrado y no puede modificarlo. `get_account_info` solo funciona si se autorizó **Ver tu plan y almacenamiento**.

**No hay espacios de trabajo.** `No tienes ningún espacio de trabajo que esta aplicación pueda leer. Los espacios con cifrado de extremo a extremo no se pueden conectar.` Únete a uno estándar o créalo antes de reiniciar desde el cliente de IA.

**No reconoces el destino de retorno.** Elige **Denegar**. Reinicia solo desde un cliente y un destino que reconozcas.

## Guías relacionadas

- [Conecta un cliente MCP](/developers/mcp-connect)
- [Resuelve problemas de MCP](/troubleshooting/mcp)
