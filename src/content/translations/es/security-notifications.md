---
{
  "articleId": "hc-security-notifications",
  "locale": "es",
  "revision": 1,
  "title": "Revisa las notificaciones de seguridad",
  "summary": "Interpreta los avisos obligatorios de dosya, compara dispositivo y ubicación y responde a cambios de contraseña, sesiones, verificación en dos pasos o códigos de recuperación.",
  "category": "account",
  "articleSlug": "security-notifications",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local: apps/api/src/lib/auth-login.ts, apps/api/src/lib/notifications/failed-attempts.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/security-login.ts y apps/api/src/lib/notifications/notify.ts. No se provocaron eventos de seguridad en producción.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "notificaciones de seguridad",
    "privacidad y acceso de la cuenta",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe5546a51a4a2bed968b76031e10b1f9bfcbcb945e142b7b3cc892094f0e336d"
}
---
Los avisos de seguridad cubren accesos desde nuevos dispositivos, umbrales de intentos fallidos, cambios de contraseña, correo y verificación en dos pasos, nuevos códigos de recuperación y revocación de sesiones. La mayoría son obligatorios: el correo se envía incluso con las preferencias desactivadas. La revocación individual es la excepción: usa la app y push, sin correo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/security-notifications-workflow-map-2026-10-14.webp" alt="Avisos en cuatro pasos: Notificaciones y seguridad del Perfil, comparar pruebas, reconocer la actividad o sospechar y recargar o reabrir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Las tarjetas comparan dispositivo, hora y ubicación antes de distinguir actividad conocida o sospechosa y comprobar el resultado guardado. <a class="workflow-map-full" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la notificación y compara su título y hora exactos con una acción tuya. El correo de un dispositivo nuevo incluye ciudad, país, IP, navegador, sistema operativo y fecha y hora absolutas.
2. Usa la ubicación como contexto, no como prueba. VPN, operadores móviles, pasarelas de empresa y bases de datos IP pueden situar un acceso legítimo en otro lugar.
3. Para **New sign-in from …**, usa **Review sessions**. Si no lo reconoces, usa **Change password** y comprueba la lista de sesiones restantes.
4. El aviso de intentos fallidos se emite al superar un umbral de bloqueo. El primer nivel de contraseña son 5 fallos para la misma cuenta e IP mientras siga vigente el contador de una hora. Bloquea ese par durante 15 minutos. El aviso informa del intervalo de fallos medido en la auditoría y solo usa **15 minutes** si la consulta no da una hora inicial. Afirma que nadie accedió. Activa la verificación en dos pasos si no eran tus intentos.
5. Los avisos de contraseña indican que se cerraron las demás sesiones. Los de correo distinguen solicitud y cambio completado. Este último dice que la dirección antigua ya no sirve para iniciar sesión.
6. Ante una activación o desactivación inesperada de verificación en dos pasos, nuevos códigos de recuperación o revocación de sesión, contacta con soporte tras proteger la contraseña y la sesión actual.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Página Identidad del perfil con Contraseña y 2FA, Sesiones y Notificaciones junto a los datos de la cuenta con sesión iniciada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra los destinos de seguridad en la navegación izquierda junto al nombre, correo verificado y datos de pertenencia de la cuenta. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Un aviso obligatorio puede aparecer en la app y por push según su entrada del catálogo, pero esos envíos no están garantizados. Las preferencias no pueden desactivar el correo de seguridad.

## Resultado esperado

Una acción conocida concuerda con el dispositivo, la hora y el cambio de cuenta indicados en el aviso. Ante un evento desconocido, cambia la contraseña, revoca otras credenciales, revisa la verificación en dos pasos y contacta con soporte si hace falta. Los correos obligatorios no permiten darse de baja y explican por qué se enviaron. La revocación rutinaria de una sola sesión sigue visible en sus canales activos distintos del correo.

## Guías relacionadas

- [Cambia el perfil y los ajustes de la cuenta](/account/profile-settings)
- [Revisa las sesiones activas](/account/sessions)
