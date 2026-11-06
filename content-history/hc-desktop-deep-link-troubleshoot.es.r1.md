---
{
  "articleId": "hc-desktop-deep-link-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona problemas con un enlace directo de escritorio",
  "summary": "Diagnostica los enlaces de autenticación y carpetas de sincronización de dosya en macOS, Windows y Linux, y rechaza destinos no compatibles, caducados o inseguros.",
  "category": "desktop",
  "articleSlug": "desktop-deep-link-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en apps/desktop/src/main/deep-link.ts, apps/desktop/src/main/deep-link-path.ts, apps/desktop/src/main/index.ts, apps/desktop/build/installer.nsh y apps/desktop/tests/e2e/deep-link-protocol.spec.ts. No se probaron las URL de retorno de OAuth en producción ni el registro del protocolo en el sistema operativo.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "problemas con enlaces directos de escritorio",
    "navegación y notificaciones de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "33c143526e88f88c16fab0c7462e0bd5972a78b69949bb8076dd8a5c5492ab75"
}
---
Usa el enlace canónico `dosya://auth/callback` para autenticarte y `dosya://sync?path=…` para una carpeta local de sincronización. Los destinos no compatibles no se abren en el navegador como alternativa: identifica primero qué enlace falla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" alt="Cuatro paneles: identifica el enlace directo, reintenta su entrega al cliente instalado, reinicia un retorno caducado y valida una ruta absoluta segura de sincronización." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distingue entre la entrega del protocolo, el estado de autenticación de un solo uso y la validación estricta de la ruta de sincronización. <a class="workflow-map-full" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Mantén el enlace completo en privado: una URL de retorno de autenticación puede contener un token.
- Comprueba que dosya esté instalado. La actividad de sincronización requiere iniciar sesión; el retorno de autenticación forma parte del propio inicio de sesión.

## Pasos

1. Compara el enlace con las formas canónicas `dosya://auth/callback?token=…&state=…` y `dosya://sync?path=…`. El cliente admite destinos de autenticación y sincronización; usa estas formas documentadas al crear o reintentar un enlace.
2. Si no se abre nada, inicia dosya una vez y reintenta. Las versiones empaquetadas registran el esquema; Windows también repara el registro del cliente de protocolo al arrancar. macOS usa `open-url`; Windows y Linux reciben la URL como argumento.
3. Si falla un retorno de autenticación, reinicia el inicio de sesión en vez de reutilizar una URL antigua. Necesita el `state` pendiente de un solo uso; si falta o no coincide, se rechaza.
4. Tras un retorno válido, comprueba que el cliente llegue al panel con la sesión iniciada. La cookie de sesión resultante dura 30 días; no pegues el token de retorno en un informe.
5. En un enlace de sincronización, verifica que `path` indique un directorio absoluto existente. El valor decodificado no puede superar 1000 caracteres ni contener caracteres de control, NUL o segmentos `..`.
6. Reintenta el enlace de sincronización validado y comprueba que dosya abra `/sync?localPath=…`. Los enlaces que arrancan la aplicación esperan al proceso de renderizado. Si el destino no es compatible o está mal formado, no hay redirección alternativa al navegador.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista de dosya de escritorio tras un retorno de autenticación válido o antes de abrir un enlace de carpeta de sincronización compatible." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Comprueba el estado de la aplicación con la sesión iniciada, no la pestaña del navegador, para verificar un enlace directo compatible. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un retorno válido completa el inicio de sesión pendiente; un enlace de sincronización válido abre Sincronización con el directorio local comprobado. La codificación repetida de la ruta se decodifica como máximo cinco veces antes de rechazarse.

Si el sistema abre otro programa o no hace nada tras iniciar dosya una vez, repara o reinstala el cliente empaquetado para ese sistema operativo; la aplicación no ofrece la opción «open in browser» para recuperarlo.

## Guías relacionadas

- [Usa la bandeja del sistema de escritorio](/desktop/desktop-system-tray)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
