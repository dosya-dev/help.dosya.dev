---
{
  "articleId": "hc-notifications-preference-save-error",
  "locale": "es",
  "revision": 1,
  "title": "Corrige una preferencia de notificaciones que no se guarda",
  "summary": "Resuelve «No se pudo guardar.» reintentando un solo ajuste. Verifica la sesión y confirma el valor con una nueva lectura del servidor.",
  "category": "account",
  "articleSlug": "notifications-preference-save-error",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/groups.ts y pruebas de fallos de preferencias. No se escribieron ajustes de cuentas de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "error al guardar preferencias de notificaciones",
    "ajustes de envío de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "77a62530a5016bb41ca937a9c0a8b3674a6e2ee3c2a77aa54edc65008c557cb3"
}
---
Una preferencia solo se guarda cuando funciona el PUT autenticado. El error genérico móvil es **No se guardó. Inténtalo de nuevo.**. El aviso web se titula **No se pudo guardar.**

<figure class="help-screenshot"><a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp" alt="Error al guardar notificaciones: carga inicial, actualización parcial autenticada, reversión, lectura nueva y registro push." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El valor confirmado por el servidor es el que queda al reabrir la página. <a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma la cuenta con sesión y reabre los ajustes de notificaciones. Si aparece **Error al cargar los ajustes de notificaciones.**, pulsa **Reintentar** antes de editar.
2. Cambia un interruptor. No uses una clave de API: `/api/me/notifications` exige sesión porque modifica la cuenta, no el acceso a archivos.
3. Si se revierte, recupera la conexión y comprueba que la sesión siga vigente. Reintenta ese mismo interruptor una vez.
4. Sal y reabre la pantalla. GET devuelve el estado efectivo de los 14 grupos, opciones secundarias y tres canales.
5. Si falla push, verifica aparte el permiso del sistema y la compatibilidad del dispositivo físico. El registro nativo puede fallar después de guardarse el canal de la cuenta.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Ajustes de notificaciones del perfil de dosya para confirmar una preferencia con el servidor tras reintentar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Tras resolver el fallo de guardado, reabre el ajuste de la cuenta con sesión. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El punto de conexión ignora claves desconocidas. Agrupa filas válidas de preferencias y canales y registra un evento de actualización de perfil. Sin filas guardadas usa valores predeterminados: el valor recargado puede ser uno de ellos, pero es el que rige el envío.

## Resultado esperado

El interruptor conserva su valor tras recargar los ajustes y controla notificaciones posteriores permitidas. Guardarlo no modifica archivos, elementos compartidos, roles ni filas existentes de la bandeja.

## Solución de problemas

**La pantalla no sale del error de carga.** Autentícate otra vez o comprueba la conexión con la API y pulsa **Reintentar**. No puedes editar hasta que llegue la lista del servidor.

**Aparece un error concreto del servidor.** Resuelve primero esa condición. El móvil muestra un `Error.message` en lugar del error genérico.

**Solo falla push.** Guardar el ajuste no basta sin un token de la plataforma. Corrige el permiso del sistema y reactiva push en un dispositivo físico con una compilación configurada.

## Guías relacionadas

- [Configura las preferencias de notificaciones desde cero](/account/notification-preferences)
- [Revisa las notificaciones de seguridad](/account/security-notifications)
