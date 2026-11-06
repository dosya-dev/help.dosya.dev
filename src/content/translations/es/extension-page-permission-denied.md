---
{
  "articleId": "hc-extension-page-permission-denied",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un permiso de página denegado",
  "summary": "Distingue una página incompatible de imágenes bloqueadas, revisa todos los orígenes del aviso de permisos y reintenta con seguridad las filas fallidas correspondientes.",
  "category": "extension",
  "articleSlug": "extension-page-permission-denied",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/lib/permissions.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx, apps/extension/src/entrypoints/background.ts, apps/extension/wxt.config.ts. No se probó en producción el comportamiento de «Resuelve un permiso de página denegado»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "permiso de página denegado en extensión",
    "solución de problemas de extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "04326dc9061845992692949a72280339dd169a5510dbbe2bad4d57259afeb918"
}
---
Un fallo de captura de página y el bloqueo de acceso a una imagen son problemas distintos. Solo el proceso de imágenes HTTP o HTTPS bloqueadas permite solicitar permiso para el origen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" alt="Cuatro paneles: leer el fallo, revisar cada servidor bloqueado del aviso, permitir la lista completa y verificar las imágenes tras reintentar guardarlas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distingue las páginas incompatibles de las imágenes bloqueadas. Revisa la lista completa de servidores antes de que la extensión solicite juntos todos los orígenes HTTP mostrados. <a class="workflow-map-full" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Lee la fila fallida o la notificación. **This page cannot be captured** significa que el navegador o la página interna no pueden proporcionar contenido a la extensión.
2. Ante ese mensaje, ve a una página HTTP o HTTPS normal si procede. Cambiar el acceso general a sitios no permite capturar páginas propias del navegador.
3. Si se bloquea el guardado de una imagen con clic derecho, abre la extensión y busca **A site blocked saving an image. Allow dosya to read images from `<hosts>`?** El aviso puede incluir varios servidores guardados, separados por comas.
4. Confirma que cada servidor pertenece a una imagen que querías guardar. **Allow** solicita todos los orígenes del aviso en una sola operación de permisos del navegador. **Not now** descarta toda esa lista guardada y deja sus filas fallidas.
5. Tras conceder permiso, deja que la extensión reintente las filas bloqueadas cuyos orígenes coincidan con la lista aprobada. No recargues ni concedas acceso manual a todos los sitios salvo que el navegador lo exija expresamente para recuperar la operación.
6. Abre la fila completada y verifica la imagen prevista. Una URL `data:`, `blob:` o de extensión no puede recibir esta solicitud de permiso para orígenes HTTP.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Autorización de la extensión de dosya con las funciones para guardar y las acciones de cuenta excluidas." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>La autorización de la cuenta es independiente del permiso opcional para el origen del sitio que se solicita cuando se bloquea una imagen. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Solo se solicita la lista de orígenes HTTP(S) mostrada cuando eliges **Allow**; las filas correspondientes pueden reintentarse. Una página incompatible sigue identificada por **This page cannot be captured**.

La extensión ya dispone de `activeTab`, ejecución de scripts y acceso a los servidores de la API y la aplicación de dosya. No solicita acceso opcional a todos los sitios al instalarse.

## Guías relacionadas

- [Reconecta la extensión del navegador](/extension/extension-reconnect)
- [Revisa los permisos de la extensión](/extension/extension-permissions)
