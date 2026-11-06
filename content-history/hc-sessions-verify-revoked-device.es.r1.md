---
{
  "articleId": "hc-sessions-verify-revoked-device",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba que una sesión revocada está cerrada",
  "summary": "Confirma que una credencial de navegador o móvil de dosya desaparece de la lista y se rechaza en una petición autenticada nueva tras propagarse la invalidación de la caché.",
  "category": "account",
  "articleSlug": "sessions-verify-revoked-device",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/sessions/index.ts y apps/api/src/lib/mobile-auth.ts. No se probó el comportamiento de sesiones en producción. Corrección específica del código comprobada el 23/10/2026 con apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts y apps/api/src/lib/kv-cache.ts. La verificación de revocación se condiciona a la propagación de la caché, sin prometer el rechazo de la petición inmediatamente siguiente. La fecha de revisión del artículo completo y las capturas conservan su alcance original. No se actuó sobre cuentas de producción.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "comprobar dispositivo de sesión revocada",
    "gestión de sesiones activas",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "bdfd6ad48d04b87c03cb6b3d06330b9d43b87c23ea0ce7b02eeea9f76f9e3959"
}
---
Revocar elimina la fila de sesión del navegador o marca como revocada la familia de tokens del móvil e inicia la invalidación de su caché de autenticación. Otro entorno aislado de ejecución activo o una caché perimetral puede conservar brevemente la autorización. No puedes revocar la credencial que hace la petición.

<figure class="help-screenshot"><a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp" alt="Comprobación de revocación: lista de sesiones actualizada, petición autenticada en el dispositivo eliminado y fallo de inicio de sesión." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba que falta la fila y se rechaza una petición al servidor: una pantalla ya cargada puede seguir visible. <a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el dispositivo de confianza, recarga **Perfil → Sesiones** tras revocar y comprueba que la fila ya no aparece.
2. Si usaste **Revocar todas las demás sesiones**, confirma que se conserva **Actual**. También pueden conservarse extensiones vinculadas a quien hace la petición, pues son el mismo dispositivo.
3. En el dispositivo revocado, actualiza una ruta privada o intenta otra acción autenticada. Una pantalla cargada puede seguir visible hasta contactar con el servidor. Verla no prueba que haya acceso.
4. Tras propagarse la invalidación de la caché, una petición nueva debe exigir iniciar sesión o rechazarse por un fallo de autenticación. Un móvil revocado pierde su familia de tokens, incluidas las credenciales de la extensión Archivos vinculadas.
5. Revisa el aviso en la app o push **A session was signed out**. Identifica el destino por navegador y sistema guardados, antigüedad y ubicación o IP como alternativa. Este evento rutinario no se envía por correo.
6. Si reaparece una fila tras iniciar sesión de nuevo, compara su nueva hora. Un inicio de sesión legítimo crea una credencial nueva.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones activas con dos filas de navegador Unknown device, insignia Actual y botón Revocar todas las demás sesiones." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La lista muestra dos credenciales de Firefox con ubicación, IP y actividad actual bajo el control de revocación conjunta. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Tras propagarse la invalidación de la caché, revocar impide futuros accesos al servidor. No recupera contenido ya descargado o en caché del equipo. Usa el borrado remoto del dispositivo si te preocupa el acceso a las copias locales.

## Resultado esperado

La entrada revocada no aparece al recargar la lista. Tras propagarse la invalidación de la caché, su credencial antigua no permite completar peticiones autenticadas nuevas y exige otro inicio de sesión. El aviso individual describe la credencial cerrada, no el dispositivo de confianza que la revocó. La revocación conjunta informa del número total de dispositivos.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Revoca otras sesiones](/account/revoke-other-sessions)
