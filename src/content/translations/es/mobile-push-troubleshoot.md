---
{
  "articleId": "hc-mobile-push-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve las notificaciones push que no llegan al móvil",
  "summary": "Comprueba el canal de dosya, el permiso del sistema, el registro del dispositivo físico, la cuenta activa y la ruta de notificación compatible para diagnosticar push.",
  "category": "account",
  "articleSlug": "mobile-push-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 14/10/2026 con apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx, apps/mobile/app.config.ts, apps/api/src/lib/notifications/push.ts, apps/api/src/lib/notifications/notify.ts y pruebas de push. No se registraron dispositivos físicos ni hubo envíos en producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "resolver problemas de notificaciones push móviles",
    "actividad y notificaciones del móvil",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc897c2a6d045ac68333d2aa79c94735da9ee0749b7ee98269a77f2793b923bb"
}
---
El envío push pasa por varios controles independientes: evento apto, preferencias de la cuenta, consulta de suscripciones del servidor, token Expo válido, transporte de Expo y reglas de presentación del sistema operativo.

<figure class="help-screenshot"><a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp" alt="Diagnóstico de push móvil: entrega En la app, preferencia push, permiso del sistema, registro de token y gestión de rutas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Distingue la creación en la bandeja de la presentación en el dispositivo para localizar dónde fallan las notificaciones push. <a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma el correo de la cuenta en **Ajustes** y abre **Notificaciones**. El registro push pertenece a esa cuenta e instalación.
2. Comprueba **En la app** por separado. Desactivarlo oculta las filas de la bandeja, aunque el planificador aún puede enviar por correo o push si están activos. El aviso móvil actual exagera esta relación.
3. Desactiva **Notificaciones push**, espera a que termine la petición y vuelve a activarlo. Activarlo guarda el canal y pide permiso al sistema antes de registrar el token Expo.
4. Si aparece el aviso, permite las notificaciones. Si ya no puede mostrarse, abre los ajustes de iOS o Android para dosya.dev y permite los avisos allí.
5. Prueba en un móvil físico con un evento inocuo cuyo grupo esté activo. Los simuladores indican **Push requiere un dispositivo físico.**
6. Abre la bandeja aunque no veas un aviso. Una fila prueba que se creó la notificación, pero push móvil aún puede fallar en la consulta de suscripciones, validación del token, envío de Expo o presentación del sistema.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia de disponibilidad móvil de dosya para diagnosticar push en dispositivos físicos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Las compilaciones de tienda y directas requieren una configuración push válida de la plataforma para registrarse. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Al iniciar sesión, dosya registra push con un único intento de pedir permiso por dispositivo. En inicios posteriores solo se registra sin aviso si ya hay permiso. Sin configuración EAS, indica **Push no está configurado en esta compilación (sin ID de proyecto de EAS).** En Android crea un canal de importancia alta llamado **Notificaciones**. Puedes silenciarlo en los ajustes del sistema.

En primer plano, push solicita mostrar un aviso, una entrada en la lista y reproducir sonido, pero no cambia la insignia. Los toques que arrancan la app esperan a que se restaure la sesión. Una ruta solo web abre la bandeja en lugar de una pantalla móvil inexistente.

## Resultado esperado

El evento apto aparece en la bandeja de la cuenta y, si el sistema lo permite, como notificación del dispositivo. Al elegirlo, abre un recurso móvil compatible o la bandeja como alternativa.

## Resolución de problemas

**Push está activo, pero el permiso está denegado.** Los ajustes se guardan antes de registrar el dispositivo. Cambia el permiso del sistema y desactiva y activa push para registrar el token.

**Push dejó de funcionar tras cambiar de cuenta.** Cerrar sesión intenta eliminar el registro mientras aún hay credenciales. Iniciar sesión reasigna el token. Confirma la cuenta nueva y repite el registro si el dispositivo estaba sin conexión en algún paso.

**El evento está en la bandeja, pero no llega a dispositivos.** El servidor consulta suscripciones activas de iOS y Android, descarta tokens con formato no admitido por Expo y envía los mensajes restantes mediante Expo. Primero repite el registro. Después, soporte puede distinguir entre fallo de consulta de suscripciones y fallo de transporte de Expo.

**Solo llegan algunos temas.** Revisa **Temas de notificación**. Un grupo silenciado bloquea los eventos opcionales. El correo obligatorio tiene otras reglas y no prueba que deba llegar una notificación push.

## Guías relacionadas

- [Revisa el permiso push en el sistema operativo](/account/mobile-permissions)
- [Sigue la lista general de comprobación de notificaciones](/troubleshooting/notifications)
