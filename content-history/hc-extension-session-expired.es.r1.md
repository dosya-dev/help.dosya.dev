---
{
  "articleId": "hc-extension-session-expired",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve una sesión caducada de Save to dosya",
  "summary": "Inicia sesión si falla la renovación del token, restaura el destino y reintenta la fila Signed out existente sin descartar capturas locales.",
  "category": "extension",
  "articleSlug": "extension-session-expired",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/lib/api/client.ts, apps/extension/src/lib/auth/refresh.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/entrypoints/popup/components/SignedOut.tsx, apps/web/src/pages/connect/extension.tsx. No se probó en producción el comportamiento de «Resuelve una sesión caducada de Save to dosya»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "sesión de extensión caducada",
    "solución de problemas de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 6,
  "sourceHash": "9788e478399dbeb2c2bbe328ab6ea4a7b6b86c6c1a35b547f11ecec974c56477"
}
---
La extensión reintenta una solicitud tras renovar un token de acceso caducado. Si se rechaza la renovación, borra los tokens guardados y vuelve a **Sign in with dosya**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" alt="Cuatro paneles: identificar Signed out, elegir Sign in with dosya, restaurar Account y Saving to y reintentar la fila original." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Restaura la autenticación sin descartar la captura fallida y usa Retry now en esa misma fila de la cola. <a class="workflow-map-full" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la extensión y distingue la pantalla sin sesión o una fila **Signed out** de estados temporales como **Waiting for network**.
2. Elige **Sign in with dosya**. El navegador abre la autenticación habitual de dosya. Las contraseñas, llaves de acceso y comprobaciones en dos pasos se quedan en la página de dosya.
3. En **Conectar la extensión de dosya para `<browser>`**, revisa los permisos de guardado, creación de carpetas y enlace de un archivo y elige **Permitir**.
4. Vuelve a la extensión y confirma el correo y el destino **Saving to**. No puede eliminar, renombrar ni mover archivos ni gestionar los ajustes de cuenta, equipo o facturación.
5. Busca la fila fallida original y elige **Retry now**. Un fallo previo **Signed out** no se reanuda automáticamente solo por autenticarte.
6. Abre la fila completada y confirma que lleva a un solo archivo en el destino previsto antes de borrar otros datos locales.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Autorización Connect Save to dosya con Allow, Cancel y las funciones limitadas de la extensión." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>La autenticación habitual de dosya se completa antes de aprobar la autorización limitada de la extensión del navegador. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La ventana muestra la cuenta y el destino previstos, y la fila original se completa tras **Retry now**. No se indica un plazo fijo de caducidad de la sesión ni existe un control **Reconnect**.

Evita cerrar sesión para restablecer la conexión: borra tokens, ajustes de destino, cachés, datos de inicio de sesión pendientes, filas en cola y datos binarios capturados. Los archivos subidos siguen en dosya.

## Guías relacionadas

- [Reconecta la extensión del navegador](/extension/extension-reconnect)
- [Revisa los permisos de la extensión](/extension/extension-permissions)
