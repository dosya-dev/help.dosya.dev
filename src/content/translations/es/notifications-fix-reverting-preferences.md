---
{
  "articleId": "hc-notifications-fix-reverting-preferences",
  "locale": "es",
  "revision": 1,
  "title": "Corrige las preferencias de notificación que no se mantienen",
  "summary": "Si un interruptor de notificación vuelve atrás, comprueba el guardado provisional, los errores de sesión y red, el registro del dispositivo y el valor confirmado por el servidor.",
  "category": "account",
  "articleSlug": "notifications-fix-reverting-preferences",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente el 14/10/2026 con apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts y pruebas del punto de conexión de preferencias. No se cambió ningún interruptor en producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "preferencias de notificación que vuelven atrás",
    "diagnóstico del envío de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "31f5c7f74720598140b479bad7b4c691ee2877edb087f15c8e10c947748a756a"
}
---
Los interruptores cambian de inmediato y dosya guarda después una clave en el servidor. Si falla la petición, el cliente restaura el valor anterior en lugar de dar el cambio por guardado.

<figure class="help-screenshot"><a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp" alt="Recuperación de preferencias: cambio provisional del interruptor, reversión al fallar y nueva consulta al servidor." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Recarga tras un cambio para distinguir una preferencia guardada de un estado visual temporal. <a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma el correo de la cuenta y abre los ajustes de notificación con conexión estable.
2. Cambia un solo grupo o canal. El móvil aplica un estado provisional. La web también mueve el interruptor antes de recibir la respuesta PUT.
3. Busca **No se guardó. Inténtalo de nuevo.** en el móvil o el aviso web **No se pudo guardar.** con el error del servidor.
4. Si no hay error, sal y reabre los ajustes para forzar un nuevo GET a `/api/me/notifications`.
5. Para push, comprueba también el permiso del dispositivo. El canal se guarda antes del registro móvil. Una denegación del sistema devuelve un resultado normal, muestra el aviso de ajustes y actualiza la consulta. No revierte el valor guardado en la cuenta ni quita expresamente el estado provisional.
6. Reintenta tras recuperar la sesión autenticada o la red. No cambies rápidamente varios valores mientras investigas un guardado fallido.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil de dosya para reabrir las preferencias de notificación tras fallar un guardado provisional." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Consultar de nuevo los ajustes de la cuenta muestra el estado guardado en el servidor. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El punto de conexión acepta mapas parciales y solo guarda canales reconocidos, 14 claves de grupo o activaciones compatibles `type:`. Una clave de API no puede cambiar estos ajustes: se requiere autenticación de sesión. Los clientes envían una sola clave modificada por petición para evitar sobrescribir cambios de otra sesión abierta.

## Resultado esperado

Al reabrir, aparece el valor previsto y confirmado por el servidor. Para push, el permiso del sistema y el registro del dispositivo también coinciden con el canal de la cuenta.

## Resolución de problemas

**El valor vuelve atrás de inmediato.** Falló el guardado y se revirtió el cambio provisional. Vuelve a autenticarte si hace falta, recupera la conexión y repite ese único cambio.

**Push aparece activo tras denegar el permiso.** Abre los ajustes del dispositivo, permite notificaciones y desactiva y activa push. Guardar el canal y registrar el dispositivo son operaciones distintas.

**Otro dispositivo cambió el ajuste.** Actualiza ambas sesiones. Los guardados parciales evitan enviar todo el mapa antiguo desde una pantalla desactualizada, pero gana el último guardado correcto de la misma clave.

## Guías relacionadas

- [Revisa el modelo de preferencias tras revertir un cambio](/account/notification-preferences)
- [Prueba el envío tras guardar un ajuste](/troubleshooting/notifications)
