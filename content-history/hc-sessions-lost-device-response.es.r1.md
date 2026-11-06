---
{
  "articleId": "hc-sessions-lost-device-response",
  "locale": "es",
  "revision": 1,
  "title": "Protege dosya si pierdes un dispositivo con sesión",
  "summary": "Desde un dispositivo de confianza, cambia la contraseña, revoca credenciales y revisa la verificación en dos pasos enseguida si pierdes un móvil u ordenador.",
  "category": "account",
  "articleSlug": "sessions-lost-device-response",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local de código en apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts y apps/api/src/pages/api/me/sessions/[id].ts. No se probó el comportamiento de sesiones en producción. Corrección puntual comprobada el 23/10/2026 en apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts y apps/api/src/lib/kv-cache.ts. Se precisó la revocación al cambiar la contraseña: depende de la propagación de la caché y conserva credenciales vinculadas al solicitante. La fecha de revisión completa y las capturas mantienen su alcance original. No se actuó sobre cuentas de producción. Corrección puntual comprobada el 23/10/2026 en apps/api/src/pages/api/me/sessions/index.ts y apps/api/src/pages/api/me/password.ts. La verificación usa ahora la lista de sesiones actualizada del dispositivo de confianza. Solo se prueba el rechazo en otro dispositivo disponible que controles, sin necesitar acceso al perdido. La fecha de revisión completa y las capturas mantienen su alcance original. No se actuó en producción.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "sesiones respuesta ante dispositivo perdido",
    "Gestión de sesiones activas",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "6aa2bbde5c71c38f9dbd2effb69f02d909e909d81c1dfdabc4df1ad611b557a7"
}
---
Usa un dispositivo que aún controles. Cambiar la contraseña conserva la credencial solicitante y las vinculadas directamente del mismo dispositivo. Revoca las demás credenciales web y móviles e inicia la invalidación de la caché. Otro entorno aislado de ejecución o caché perimetral puede conservar brevemente la autorización. Actualiza **Perfil → Sesiones** desde el dispositivo de confianza y confirma que ya no aparezca la credencial del dispositivo perdido. Si se revocó otro dispositivo que aún controles, prueba allí una petición autenticada nueva tras propagarse la invalidación. No necesitas acceso al dispositivo perdido para comprobarlo.

<figure class="help-screenshot"><a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp" alt="Respuesta a la pérdida: cambiar la contraseña desde un navegador fiable, revocar sesiones, sustituir la verificación en dos pasos y borrar a distancia." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El orden conserva al solicitante de confianza, revoca otras credenciales de dosya, sustituye el factor perdido y trata aparte las copias locales. <a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión en un navegador de confianza. Si el dispositivo perdido tenía tu aplicación de autenticación, usa un código de recuperación sin usar.
2. Abre **Perfil → Contraseña y 2FA → Cambiar contraseña**. Introduce la contraseña actual y una nueva de al menos 8 caracteres, distinta de la actual.
3. Confirma **Contraseña cambiada — Se ha actualizado tu contraseña.** dosya elimina otras sesiones web, revoca otras credenciales móviles e inicia la invalidación de sus cachés. Conserva al solicitante y sus credenciales locales vinculadas.
4. Abre **Perfil → Sesiones**. Si queda más de una credencial, elige **Revocar todas las demás sesiones** y espera **Sesiones revocadas — Se ha cerrado tu sesión en todos los demás sitios.**
5. Si perdiste el móvil con la aplicación de autenticación, configúrala en el nuevo y regenera los códigos de recuperación tras confirmar el acceso.
6. Revisa las notificaciones de seguridad sobre cambios de contraseña, sesión, inicio de sesión o correo. Contacta con soporte si detectas un cambio de identidad que no hayas hecho.
7. Usa las herramientas del fabricante para bloquear y borrar a distancia los archivos locales. dosya no puede borrar el dispositivo.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones con dos filas Unknown device, datos Firefox y Brisbane, un distintivo Actual y Revocar todas las demás sesiones." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La página muestra un botón de revocación conjunta sobre dos credenciales de navegador y marca la inferior como Actual. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Revocar no retira archivos ya descargados al dispositivo perdido. Tras propagarse la invalidación de la caché, la cookie eliminada o el token revocado no pueden autorizar una petición autenticada nueva.

## Resultado esperado

El solicitante de confianza y sus credenciales locales vinculadas directamente conservan la sesión. Las demás credenciales web y móviles quedan revocadas y no aparecen al actualizar la lista en el dispositivo de confianza. Tras propagarse la invalidación, ya no autorizan peticiones nuevas. No hay que probar el dispositivo perdido. La nueva verificación en dos pasos funciona y los códigos antiguos dejan de dar acceso tras regenerarlos.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Revoca otras sesiones](/account/revoke-other-sessions)
