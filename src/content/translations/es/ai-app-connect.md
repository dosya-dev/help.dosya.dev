---
{
  "articleId": "hc-ai-app-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta una aplicación de IA con dosya",
  "summary": "Conecta un cliente de IA a un espacio de trabajo que pueda leer, revisa el destino verificado y los ámbitos y confirma la autorización guardada antes de usar archivos privados.",
  "category": "integrations",
  "articleSlug": "ai-app-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de código el 14/10/2026 en apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/authorize.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.unit.test.ts, apps/api/src/lib/oauth/consent.ts, apps/api/src/lib/oauth/consent.unit.test.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts y apps/api/src/lib/oauth/connections.ts. Se comprobaron interfaz, OAuth y contratos de permisos del repositorio, sin enviar solicitudes de autorización de producción ni usar credenciales reales.",
  "related": [
    "hc-ai-app-permissions",
    "hc-ai-app-disconnect",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "conectar aplicación de IA",
    "conexión de ChatGPT",
    "conexión de Claude",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "f45368bcff031d6289b9945c053429d53317fd0e5b2d36c5ad8f38de0858e5e5"
}
---
Un cliente de IA se conecta a dosya mediante OAuth en `https://mcp.dosya.dev/mcp`. Aprobar concede acceso de lectura de un espacio de trabajo. No entrega tu contraseña ni una clave de API.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" alt="Conexión de app de IA: petición del cliente, aprobación del espacio de trabajo y los ámbitos y autorización guardada en dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Empieza en el cliente de IA, aprueba un espacio de trabajo válido en dosya y revisa la fila creada en Aplicaciones de IA conectadas. <a class="workflow-map-full" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de conectar

- Empieza en el cliente previsto e introduce allí la URL del servidor MCP de dosya. Abrirla en el navegador por sí solo no solicita una conexión.
- Inicia sesión en la cuenta que pertenece al espacio de trabajo de destino. La solicitud de autorización dura **10 minutos**. Si caduca, empieza otra desde el cliente.
- Los tokens de acceso emitidos duran **1 hora**. La renovación solo mantiene la conexión si se usa al menos una vez cada **30 días**. Toda autorización exige reconectar en un máximo absoluto de **180 días**.
- Usa un archivo inocuo para la primera lectura. Desconectar no borra copias que una app externa ya haya leído.
- Se ofrece un espacio de trabajo normal si eres miembro. Los espacios con cifrado de extremo a extremo se excluyen porque el servidor no puede leerlos. Aprobar no exige un plan de pago ni elude la pertenencia.
- El catálogo de código asigna a cada conexión Free **100 lecturas de archivos de texto** y **25 conversiones de imagen** por día UTC. Los valores de pago actuales no limitan esos dos contadores. Un cambio de plan se consulta en la siguiente llamada.

## Pasos

1. En Claude, ChatGPT u otro cliente MCP, añade `https://mcp.dosya.dev/mcp` como servidor e inicia la conexión.
2. Inicia sesión en dosya si se pide. Si dice **Ese enlace no es válido.**, vuelve al cliente y empieza de nuevo. No reutilices ni edites la URL.
3. Lee el distintivo de identidad. Claude y ChatGPT solo figuran verificados si el código de autorización volverá a un host reconocido de Claude o ChatGPT. Otro cliente remoto muestra **Sin verificar · envía a _host_**. Una devolución local advierte **Esto concede acceso a una aplicación de tu ordenador.**
4. En **Espacio de trabajo que puede leer**, elige el espacio de trabajo previsto. Si solo hay uno válido, se selecciona automáticamente. Si hay varios, **Permitir** sigue desactivado hasta que elijas uno. Si ninguno es válido, aparece **No tienes ningún espacio de trabajo que esta aplicación pueda leer. Los espacios con cifrado de extremo a extremo no se pueden conectar.**
5. Revisa los ámbitos. **Buscar y leer archivos en _espacio de trabajo_** es obligatorio y no se puede desmarcar. Si el cliente pidió `account.read`, aparece **Ver tu plan y almacenamiento** como permiso opcional marcado que puedes quitar.
6. Confirma las exclusiones: no puede modificar, compartir ni borrar nada, ni abrir otros espacios de trabajo o Vault.
7. Elige **Permitir _nombre de la app_**. Para abandonar sin crear una autorización, elige **Denegar**. dosya devuelve el resultado de autorización al host indicado en la página.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restricciones de claves de API de dosya, un sistema de credenciales distinto del de apps de IA conectadas por OAuth." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Aprobar una app de IA no usa este formulario de claves de API. Gestiona la autorización OAuth en Aplicaciones de IA conectadas sin crear ni exponer un secreto de API reutilizable. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente continúa tras autorizar y solo busca y lee archivos del espacio de trabajo elegido. Abre el menú de cuenta, elige **Perfil** y **Aplicaciones de IA conectadas**. La fila muestra el cliente, el espacio de trabajo, la hora de conexión y los permisos como **Leer archivos** y, si lo concediste, **Plan y almacenamiento**.

Prueba una lectura de un elemento no confidencial. Deben seguir inaccesibles los archivos de otro espacio de trabajo, un espacio E2EE y Vault. El conector no tiene permiso para escribir, compartir ni borrar.

## Si falla la conexión

- **Esta solicitud ha caducado. Vuelve a tu aplicación de IA y conéctala de nuevo.** indica que el identificador de autorización de diez minutos ya no se puede usar.
- **No se pudo conectar la aplicación. Vuelve a intentarlo.** cubre fallos inesperados de cliente o red. Si reintentar no reanuda la misma solicitud, reinicia desde el cliente.
- **El servidor devolvió un destino inesperado.** indica que el host devuelto difiere del mostrado antes de aprobar. Detente e inicia otra conexión. No sigas a mano una dirección sustituta.
- Un `401` te envía a iniciar sesión en dosya. Debe aprobar el mismo usuario con la sesión iniciada que abrió la solicitud.
- Si no puedes revisar la fila, **No se pudieron cargar las aplicaciones conectadas.** indica un fallo del listado. No prueba que no haya autorización.

## Guías relacionadas

- [Revisa permisos de aplicaciones de IA](/integrations/ai-app-permissions)
- [Desconecta una aplicación de IA](/integrations/disconnect-ai-app)
- [Actúa ante actividad sospechosa](/account/suspicious-activity)
