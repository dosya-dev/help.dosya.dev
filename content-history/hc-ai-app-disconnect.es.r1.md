---
{
  "articleId": "hc-ai-app-disconnect",
  "locale": "es",
  "revision": 1,
  "title": "Desconecta una aplicación de IA",
  "summary": "Revoca una autorización guardada de IA, verifica el rechazo tras el minuto de caché del token y protege aparte claves, sesiones o copias conservadas.",
  "category": "integrations",
  "articleSlug": "disconnect-ai-app",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/profile/shared.tsx; apps/web/src/pages/profile/index.tsx; apps/web/src/pages/profile/ai-apps.tsx; apps/web/src/pages/profile/ai-apps.test.tsx; apps/api/src/pages/api/me/ai-connections/index.ts; apps/api/src/pages/api/me/ai-connections/[id].ts; apps/api/src/lib/oauth/connections.ts; apps/api/src/lib/oauth/connections.unit.test.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/token-cache.unit.test.ts; y apps/api/src/lib/oauth/server.ts. Se comprobaron listado, revocación y caché de un minuto de tokens validados en el código y pruebas del repositorio. No se revocó ninguna autorización de producción.",
  "related": [
    "hc-ai-app-connect",
    "hc-sessions"
  ],
  "keywords": [
    "desconectar aplicación de IA",
    "revocar acceso de aplicación",
    "aplicaciones conectadas",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "c54272846e7b04050cf6454deb2edd928e551d4909e424a1b55a048be2ecd0fd"
}
---
Desconectar elimina una autorización OAuth. Un token ya validado en un entorno aislado de ejecución activo del servidor puede funcionar hasta 60 segundos más. Al caducar esa caché, falla una nueva validación. No cierra sesiones del navegador ni revoca claves de API. Tampoco afecta a otras filas de IA ni borra material ya copiado fuera de dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" alt="Revoca el acceso de IA: identifica aplicación y espacio de trabajo, desconecta esa autorización y prueba la conexión anterior." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba aplicación y espacio de trabajo antes de elegir **Disconnect**. Deja caducar la caché de validación del token antes de la prueba final de acceso. <a class="workflow-map-full" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de revocar el acceso

- Pide al cliente que detenga el trabajo activo si una lectura incompleta causaría confusión. Un token ya validado en este entorno aislado de ejecución del servidor puede seguir aceptándose hasta 60 segundos tras revocar.
- Anota qué fila vas a retirar. La lista muestra nombre de aplicación y espacio de trabajo, tiempo relativo desde la conexión y ámbitos, con la más reciente primero.
- Guarda lo necesario desde el propio cliente. dosya controla la autorización, no historial de chats, caché local, exportaciones ni copias conservadas por la aplicación.
- Necesitas una sesión interactiva iniciada. Una clave de API o token de aplicación conectada no puede listar ni gestionar otras autorizaciones.

## Pasos

1. Abre el menú de cuenta y elige **Perfil**.
2. En la navegación del perfil, elige **Aplicaciones de IA conectadas**. La ruta directa es `/profile/ai-apps`.
3. Busca la fila cuya aplicación y espacio de trabajo correspondan a la conexión que vas a revocar. Revisa las etiquetas **Leer archivos** y la opcional **Plan y almacenamiento** si hay nombres parecidos.
4. Pulsa **Desconectar** en esa fila. No hay segundo diálogo de confirmación: pulsar revoca.
5. Espera **Aplicación desconectada**. El mensaje nombra al cliente y confirma que ya no puede leer el espacio de trabajo. Después se recarga la lista.
6. Espera al menos 60 segundos, vuelve al cliente de IA y prueba una lectura inocua. Debería pedir otra autorización o indicar que no hay acceso.
7. Si el cliente usa además una clave de API de dosya, abre **Perfil → Claves API** y gestiona esa credencial por separado. Revisa **Sesiones** aparte si también te preocupa un inicio de sesión no autorizado.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restricciones de claves de API: distingue las claves reutilizables de una autorización OAuth de IA desconectada." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Desconectar OAuth no revoca las credenciales creadas en esta sección de claves de API. Retira una clave aparte solo si ese cliente también estaba configurado con ella. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila elegida desaparece al actualizar la lista. Los otros clientes y espacios de trabajo siguen conectados. El servidor elimina la autorización y, al caducar la caché de validación aceptada en un máximo de 60 segundos, los tokens emitidos dejan de superar la validación. dosya registra además el evento de auditoría correcto `mcp_grant_revoked` en ese espacio de trabajo.

No puedes deshacer la revocación de esa autorización. Para recuperar acceso, empieza una conexión nueva en el cliente de IA y revisa otra pantalla de consentimiento. Puedes elegir otro acceso opcional, pero no recuperar ni restringir datos que recibió la conexión antigua.

## Si no se completa la desconexión

- **No se pudo desconectar · Not found** significa que la autorización no está en la lista de tu usuario actual. Puede haberse eliminado o la página estar desactualizada. Recarga antes de actuar en otra fila.
- **Could not disconnect right now. Try again in a moment.** aparece si falla el listado o la revocación del proveedor. Trata la fila como activa hasta reintentar con éxito y verla desaparecer.
- **Connected apps could not be loaded. Try again in a moment.** significa que dosya no pudo obtener la lista. En ese caso no muestra el texto de lista vacía.
- **No hay aplicaciones de IA conectadas.** solo aparece tras cargar correctamente cero autorizaciones. También muestra la dirección MCP para conectar en el futuro.
- Si el cliente anterior lee justo tras el aviso de éxito, espera a que pasen más de 60 segundos y prueba una lectura nueva. Si sigue leyendo, puede deberse a otra fila de conexión, una clave de API aparte, contenido de archivos ya en caché u otra cuenta de dosya.

## Guías relacionadas

- [Conecta una aplicación de IA](/integrations/ai-app-connect)
- [Revisa las sesiones](/account/sessions)
