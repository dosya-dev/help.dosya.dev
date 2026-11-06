---
{
  "articleId": "hc-sessions-secure-after-unknown",
  "locale": "es",
  "revision": 1,
  "title": "Protege tu cuenta tras una sesión desconocida",
  "summary": "Si no reconoces una sesión de dosya, conserva las pruebas, cambia la contraseña, revoca otras credenciales y revisa la seguridad de tu identidad.",
  "category": "account",
  "articleSlug": "sessions-secure-after-unknown",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local de código en apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts y apps/api/src/lib/notifications/catalog.ts. No se probó el comportamiento de sesiones en producción. Corrección puntual comprobada el 23/10/2026 en apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts y apps/api/src/lib/kv-cache.ts. Se precisó la contención al cambiar la contraseña: conserva credenciales vinculadas al solicitante y depende de la propagación de la caché. La fecha de revisión completa y las capturas mantienen su alcance original. No se actuó sobre cuentas de producción.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "proteger cuenta tras sesión desconocida",
    "Revisión de sesiones y seguridad de la cuenta",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "d65ccc711691b76c4ed20fee226683540b6b7f1764c4b2ca2a00dcfcce86e53b"
}
---
Una sesión desconocida puede indicar que alguien tiene una cookie o un token móvil de renovación válidos. Usa un dispositivo de confianza y conserva la notificación o los datos de la sesión antes de quitar el acceso.

<figure class="help-screenshot"><a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp" alt="Ante una sesión desconocida: guardar datos del dispositivo e IP, cambiar la contraseña, revocar otras sesiones y revisar la verificación en dos pasos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Guarda los datos de la fila sospechosa antes de revocar otras credenciales y revisar los cambios de identidad y del factor de verificación. <a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Captura la etiqueta del dispositivo, el navegador o la app, la ubicación o la IP si aparecen y la antigüedad de la fila desconocida. Guarda cualquier correo **New sign-in from …**: incluye la hora exacta y más contexto.
2. Comprueba si lo explica una VPN, un viaje, otro perfil del navegador o una app recién reinstalada. No descartes el evento solo porque conozcas la ciudad.
3. Abre **Perfil → Contraseña y 2FA → Cambiar contraseña** y elige una contraseña nueva de al menos 8 caracteres, distinta de la actual.
4. El cambio conserva la credencial actual y sus credenciales locales vinculadas directamente, revoca las demás credenciales web y móviles e inicia la invalidación de la caché. Verifica el aviso **Contraseña cambiada**. Otro entorno aislado de ejecución o caché perimetral puede conservar brevemente la autorización. Prueba una petición autenticada nueva en otro dispositivo que controles tras propagarse la invalidación.
5. Abre **Perfil → Sesiones** y usa **Revocar todas las demás sesiones** si queda una fila inesperada.
6. Revisa **Perfil → Identidad** en busca de avisos de cambio de correo y **Contraseña y 2FA** en busca de cambios de método o regeneraciones de códigos de recuperación que no reconozcas.
7. Contacta con soporte si cambió el correo de la cuenta, no puedes verificar tu dispositivo actual o sigue la actividad sospechosa.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones con dos filas Unknown device y Firefox, Brisbane, IP, active now y Actual en la fila inferior." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La lista capturada muestra navegador, ciudad, IP, texto de actividad y distintivo Actual para comparar ambas credenciales. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Cambiar la contraseña no borra datos ya descargados por un intruso ni revierte cambios de archivos o uso compartido. Revisa aparte la actividad del espacio de trabajo si la credencial tuvo tiempo de actuar.

## Resultado esperado

Tras propagarse la invalidación de la caché, solo siguen activas la credencial de confianza web/móvil y las locales vinculadas directamente. La contraseña y la verificación en dos pasos coinciden con lo elegido. El correo obligatorio de seguridad registra las medidas. Comunica problemas de control de datos con las pruebas guardadas del dispositivo, la IP y la fecha y hora.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Informa de actividad sospechosa](/account/suspicious-activity)
