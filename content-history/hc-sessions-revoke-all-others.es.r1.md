---
{
  "articleId": "hc-sessions-revoke-all-others",
  "locale": "es",
  "revision": 1,
  "title": "Revoca todas las demás sesiones activas",
  "summary": "Conserva la credencial Actual de dosya y revoca las otras sesiones de navegador, móvil y dispositivos vinculados. Comprueba después la lista y el acceso.",
  "category": "account",
  "articleSlug": "sessions-revoke-all-others",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local: apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts y apps/api/src/lib/notifications/catalog.ts. No se probaron sesiones en producción. Corrección específica comprobada el 23/10/2026 con apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts y apps/api/src/lib/kv-cache.ts. Se matiza la revocación conjunta por las credenciales vinculadas al solicitante que se conservan y la propagación de la caché. La fecha de revisión del artículo completo y las capturas conservan su alcance original. No se actuó sobre cuentas de producción.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "revocar todas las demás sesiones",
    "gestión de sesiones activas",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "4850c04d558014106f4519ae2554543e6b7ff95dcfa10dac942c37d8ac834089"
}
---
**Revocar todas las demás sesiones** elimina las otras sesiones activas de navegador y credenciales móviles. Conserva la de quien hace la petición y sus credenciales directamente vinculadas del mismo dispositivo. El botón solo aparece si hay más de una fila en la lista cargada.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp" alt="Sesiones en cuatro pasos: Sesiones activas, control para revocar las demás, sesión prevista restante y comprobación al recargar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La secuencia abre Sesiones activas, lee y confirma el control conjunto, comprueba la sesión prevista restante y reabre la vista. <a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Desde el dispositivo que quieras conservar, abre **Perfil → Sesiones** y confirma su insignia verde **Actual**.
2. Revisa cuántas filas más hay. Si solo queda la de quien hace la petición, se oculta el botón de revocación conjunta.
3. Elige **Revocar todas las demás sesiones**. El control queda desactivado mientras se procesa la petición.
4. Si funciona, lee **Sesiones revocadas — Se ha cerrado tu sesión en todos los demás sitios.**. La página recarga la lista.
5. Si aparece **No se pudo revocar.**, conserva el mensaje del servidor. La alternativa es **No se pudieron revocar las demás sesiones.** Sin cookie o token Bearer vigente, se recibe **No active session**.
6. Confirma que siguen funcionando el dispositivo actual previsto y sus extensiones vinculadas. Se eliminan las otras cookies de sesión y se revocan los tokens móviles. Después empieza la invalidación de la caché. Otro entorno aislado de ejecución o caché perimetral puede conservar brevemente la autorización. Tras propagarse la invalidación, comprueba el rechazo con una petición autenticada nueva en un dispositivo revocado bajo tu control.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones activas con Revocar todas las demás sesiones, dos filas Unknown device y Actual en la segunda." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>La captura sitúa el botón de revocación conjunta sobre dos credenciales de navegador. La inferior lleva Actual. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Esta acción no elimina archivos de la nube, contenido de espacios de trabajo ni copias ya descargadas. Es irreversible para esas credenciales: cada dispositivo eliminado debe volver a iniciar sesión.

## Resultado esperado

El navegador o app móvil actual y sus credenciales locales directamente vinculadas siguen funcionando. Los demás dispositivos pierden el acceso autenticado tras propagarse la invalidación de la caché. dosya emite el aviso obligatorio **All sessions were signed out**, cuyo recuento incluye sesiones de navegador y tokens móviles.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Revoca otras sesiones](/account/revoke-other-sessions)
