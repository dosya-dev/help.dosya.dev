---
{
  "articleId": "hc-mcp-disconnect-rotate-credential",
  "locale": "es",
  "revision": 1,
  "title": "Desconecta MCP y renueva su credencial",
  "summary": "Revoca la autorización OAuth de MCP en Aplicaciones de IA conectadas, deja que venza la breve caché de validación y vuelve a conectar con una autorización nueva.",
  "category": "developers",
  "articleSlug": "mcp-disconnect-rotate-credential",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/api/me/ai-connections/[id].ts, apps/api/src/lib/oauth/token-cache.ts, apps/mcp/src/tools/result.ts, apps/api/src/lib/oauth/connections.ts. No se probó en producción «Desconecta MCP y renueva su credencial». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "desconectar MCP y renovar credencial",
    "funcionamiento del cliente MCP",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "05147ff912aefe719ec74ba54930640bf6b47e10fa9aa6218bcea38f4ae33cd7"
}
---
Una conexión MCP es una autorización OAuth, no una clave de API. Borrar la entrada del cliente local no revoca el acceso a dosya. Usa **Aplicaciones de IA conectadas** para invalidar la autorización en el servidor y conecta de nuevo si necesitas mantener el acceso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" alt="Cuatro paneles: localizar la fila de Aplicaciones de IA conectadas, desconectar su autorización OAuth, esperar a que caduque la caché de validación y autorizar de nuevo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: localizar la fila de Aplicaciones de IA conectadas, desconectar su autorización OAuth, esperar a que caduque la caché de validación y autorizar de nuevo. <a class="workflow-map-full" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Settings → Connected AI apps** con una sesión interactiva del navegador. Las claves de API y aplicaciones de IA conectadas no pueden listar ni gestionar estas autorizaciones por ti.
2. Identifica la fila por nombre de cliente, espacio de trabajo, antigüedad y ámbitos como **Leer archivos** o **Plan y almacenamiento**. Cada fila es una autorización fijada a un espacio de trabajo.
3. Detén el trabajo del cliente de IA y selecciona **Desconectar** en esa fila exacta. dosya revoca la autorización e indica **Aplicación desconectada** con `_client_ ya no puede leer «_workspace_».`
4. Deja pasar hasta 60 segundos antes de probar el token retirado. Un proceso que lo validó hace poco puede seguir usando esa validación hasta que caduque la entrada de un minuto. Después, una llamada devuelve `This connection is not authenticated. Sign in to dosya again to reconnect.`
5. Si sigue haciendo falta acceso, inicia otra conexión desde el cliente MCP con `https://mcp.dosya.dev/mcp`. Vuelve a elegir el espacio de trabajo y el ámbito opcional de cuenta. No se puede renovar la credencial existente sin crear otra autorización.
6. Ejecuta `list_workspaces` por la conexión nueva y prueba la anterior tras vencer la caché. La nueva debe listar el espacio de trabajo elegido. La revocada debe seguir sin autenticación.

Solo puedes volver a conectar creando una autorización nueva. Desconectar no borra archivos ni cambia claves de API ajenas a la conexión. La autorización OAuth anterior no se puede restaurar.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Desconecta MCP y renueva su credencial»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Desconecta MCP y renueva su credencial»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La autorización elegida desaparece de **Aplicaciones de IA conectadas** y deja de autorizar llamadas MCP como máximo al vencer la caché de validación. La conexión de reemplazo tiene otra autorización, con espacio de trabajo y ámbitos elegidos de nuevo.

**No se pudo desconectar** indica que dosya no pudo revocar en ese momento. Mantén detenido el cliente, recarga **Aplicaciones de IA conectadas** y reintenta solo si la fila sigue presente.

**El cliente antiguo funciona un momento.** Espera los 60 segundos completos antes de dar por fallida la revocación. La implementación guarda validaciones correctas de tokens en caché durante un minuto.

## Guías relacionadas

- [Conecta un cliente MCP](/developers/mcp-connect)
- [Resuelve problemas de MCP](/troubleshooting/mcp)
