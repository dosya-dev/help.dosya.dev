---
{
  "articleId": "hc-extension-popup-not-opening",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona el problema si la ventana de la extensión no se abre",
  "summary": "Recupera la ventana de Save to dosya revisando la activación en cada navegador y protege las capturas locales cuya subida aún no se ha completado.",
  "category": "extension",
  "articleSlug": "extension-popup-not-opening",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con src/lib/extension-stores.ts, apps/extension/README.md, apps/extension/wxt.config.ts, apps/extension/src/entrypoints/popup/App.tsx, apps/extension/src/lib/auth/sign-in.ts. No se probó en producción el comportamiento de «Soluciona el problema si la ventana de la extensión no se abre»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "no abre la ventana de la extensión",
    "solución de problemas de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d4337cd7126a3af71c4264dc82bfdb77b141ec60c5e403a40e94f8a934a01e5"
}
---
Una ventana que nunca llega a mostrarse no puede dar un diagnóstico de dosya. Comprueba primero la versión instalada para el navegador y el perfil. Protege las capturas locales pendientes antes de restablecer la extensión.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" alt="Cuatro paneles: confirmar el perfil, activar y fijar la extensión, cumplir los requisitos de Safari y proteger las capturas en cola antes de restablecer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recupera la ventana con los controles propios del navegador y anota el contexto antes de restablecer y perder las capturas locales. <a class="workflow-map-full" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma que el perfil activo tiene **Save to dosya** versión 0.1.3 desde su ficha publicada para Chrome, Edge, Firefox o Safari.
2. En Chrome, abre el menú de extensiones, actívala y fíjala. En Edge, actívala en las extensiones y fija el icono en la barra.
3. En Firefox, usa la versión 140 o posterior, activa el complemento y fíjalo. Chrome y Edge no declaran una versión mínima en el código local.
4. En Safari, usa macOS 13 o posterior, abre una vez la aplicación instalada que contiene la extensión y activa **Save to dosya** en los ajustes de extensiones de Safari.
5. Vuelve a una pestaña normal y pulsa el icono. Una instalación compatible abre la ventana configurada de 360 × 560 con **Save to dosya** arriba.
6. Si sigue sin aparecer, anota navegador, versión y perfil antes de desactivarla o reinstalarla. Evita restablecerla si la insignia o la ventana anterior indicaban guardados pendientes.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Página de conexión de dosya tras abrir correctamente el inicio de sesión desde la extensión del navegador." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Llegar a la página de conexión demuestra que la extensión instalada puede abrir el proceso de autorización compatible. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La acción de la barra abre la ventana en el perfil previsto. Los fallos se explican por la activación de la extensión o los requisitos de plataforma; una ventana que no llegó a abrirse no muestra un error propio.

Cerrar sesión borra las filas en cola y los datos de captura locales. Los archivos completados de dosya siguen disponibles en la web.

## Guías relacionadas

- [Reconecta la extensión del navegador](/extension/extension-reconnect)
- [Revisa los permisos de la extensión](/extension/extension-permissions)
