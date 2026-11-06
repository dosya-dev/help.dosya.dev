---
{
  "articleId": "hc-sessions-identify-current-session",
  "locale": "es",
  "revision": 1,
  "title": "Identifica la sesión actual de dosya",
  "summary": "Busca la insignia Actual de dosya, entiende cómo se identifican cookies y tokens móviles y evita revocar la credencial que estás usando en este dispositivo.",
  "category": "account",
  "articleSlug": "sessions-identify-current-session",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local: apps/web/src/pages/profile/sessions.tsx y apps/api/src/pages/api/me/sessions/index.ts. No se probaron sesiones en producción.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "identificar sesión actual",
    "gestión de sesiones activas",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b2adf15fa79bd4900366576e4bd0af7f752ef0dfc5a4bec70dca879f94168aac"
}
---
dosya marca la credencial que cargó **Sesiones activas** con la insignia verde **Actual**. El servidor comprueba por separado la cookie de sesión del navegador y el token Bearer móvil. La fila actual puede ser del navegador o de la app.

<figure class="help-screenshot"><a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp" alt="Identificación de sesión actual mediante Actual, datos active now, etiqueta del dispositivo y regla de cierre de sesión." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifica la credencial que cargó la página antes de revocar una sesión o todas las demás. <a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Sesiones** desde el dispositivo donde quieras conservar la sesión.
2. Busca **Actual** junto al dispositivo. Sus datos terminan en **active now**.
3. En navegador, compara su nombre y etiqueta derivada de la plataforma: **Mac**, **Windows PC**, **Linux**, **iPhone**, **iPad**, **Android Phone** o **Android Tablet**. Si no se reconoce el agente, indica **Unknown device**.
4. Una credencial de móvil nativo puede aparecer como **Mobile app** y **dosya.dev app** si su agente de usuario no identifica el modelo.
5. Si ninguna fila es actual, no supongas que la más reciente es tuya. Recarga e inicia sesión de nuevo. La revocación conjunta puede indicar **No active session** si ninguna credencial es válida.
6. Cierra sesión normalmente para finalizar la credencial actual. Revocarla directamente devuelve **Cannot revoke your current session. Use logout instead.**

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones activas con dos entradas de navegador: la segunda Unknown device lleva Actual en verde y ambas indican active now." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La segunda fila de navegador lleva Actual. Ambas muestran Firefox, Brisbane, una IP y active now. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Una credencial vinculada de iOS Archivos o macOS File Provider pertenece al dispositivo principal. La revocación conjunta conserva las vinculadas creadas por quien hace la petición y elimina las secundarias de otros dispositivos.

## Resultado esperado

La credencial que hace la petición lleva **Actual** e indica **active now**. Puedes elegir el dispositivo que conservar antes de usar **Revocar todas las demás sesiones**, sin adivinar por su antigüedad.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Revoca otras sesiones](/account/revoke-other-sessions)
