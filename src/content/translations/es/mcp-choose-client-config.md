---
{
  "articleId": "hc-mcp-choose-client-config",
  "locale": "es",
  "revision": 1,
  "title": "Elige una configuración de cliente MCP de dosya",
  "summary": "Elige un cliente MCP remoto con OAuth, añade la URL de dosya, autoriza un espacio de trabajo y prueba herramientas de archivos de solo lectura sin claves de API.",
  "category": "developers",
  "articleSlug": "mcp-choose-client-config",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con src/lib/mcp-integration.ts, src/lib/mcp-integration.unit.test.ts, apps/web/src/pages/profile/ai-apps.tsx, apps/mcp/src/index.ts, apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/middleware.ts y apps/api/src/lib/oauth/token-shape.ts. No se autorizó OAuth en producción.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "configuración de cliente MCP",
    "funcionamiento del cliente MCP",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b307e7b022330179a0e05a6c90daf5404c0b001b766f9237376bd70e41f8b889"
}
---
MCP de dosya es un conector OAuth remoto alojado en `https://mcp.dosya.dev/mcp`. No es un servidor stdio local ni acepta una clave de API REST de dosya, una clave secreta de cliente ni un comando de shell en su configuración.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" alt="Cuatro paneles: elegir un cliente OAuth remoto, indicar la única URL MCP, autorizar un espacio de trabajo y probar una búsqueda de solo lectura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo elegir un cliente OAuth remoto, indicar la única URL MCP, autorizar un espacio de trabajo y probar una búsqueda de solo lectura. <a class="workflow-map-full" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Elige un cliente con servidores MCP HTTP remotos y OAuth. Claude ofrece **Settings → Connectors → Add custom connector**. ChatGPT usa conectores o aplicaciones personalizadas tras activar el modo de desarrollador, según el plan.
- La autorización fija un espacio de trabajo de dosya para la conexión.
- El conector ofrece nueve herramientas de solo lectura. Las operaciones básicas de archivos usan `files.read`. La información de cuenta requiere autorizar aparte `account.read`.

## Pasos

1. Abre los ajustes de conectores del cliente. Si solo acepta un comando local, ejecutable stdio o token Bearer estático, elige otro compatible con OAuth remoto.
2. Añade un conector personalizado con la URL exacta `https://mcp.dosya.dev/mcp`. Deja vacíos los campos de clave de API, clave secreta de cliente, comando y entorno.
3. Inicia OAuth e inicia sesión en dosya. Revisa los ámbitos solicitados y elige el espacio de trabajo previsto. No autorices uno por comodidad sin comprobar su nombre.
4. Vuelve al cliente y confirma que aparece conectado. Si muestra las herramientas, verifica el conjunto de solo lectura esperado antes de compartir contexto con un modelo.
5. Haz un listado o búsqueda de archivos de bajo impacto. Confirma que los resultados son del espacio de trabajo fijado y que no se ofrecen herramientas para crear, renombrar, mover, subir, compartir o eliminar.
6. Pide información de cuenta solo si hace falta y autoriza expresamente el acceso adicional `account.read`. Para cambiar el espacio de trabajo fijado, quita el conector y conéctalo de nuevo.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página para desarrolladores de dosya con accesos a API y SDK para elegir una configuración de cliente MCP." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página para desarrolladores ofrece los accesos a API y SDK citados en «Elige una configuración de cliente MCP de dosya». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente completa la autorización OAuth remota, lista las herramientas de solo lectura de dosya y solo devuelve datos del espacio de trabajo autorizado durante la conexión. No hay ninguna clave de API REST en su configuración.

## Resolución de problemas

**El cliente pide un comando o paquete stdio.** No admite el formato remoto de dosya. Usa uno con MCP HTTP remoto y OAuth.

**Falla la autenticación REST en la URL MCP.** Quita la clave de API. Los tokens MCP están vinculados al destinatario `mcp.dosya.dev`. El middleware de API REST también los rechaza en sentido inverso.

**Aparece otro espacio de trabajo.** Desconecta y autoriza de nuevo el correcto durante OAuth. Un argumento de herramienta no puede salir del ámbito de la autorización fijada.

## Guías relacionadas

- [Conecta un cliente MCP](/developers/mcp-connect)
- [Resuelve problemas de MCP](/troubleshooting/mcp)
