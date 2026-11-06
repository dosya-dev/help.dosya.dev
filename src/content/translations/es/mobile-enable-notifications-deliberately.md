---
{
  "articleId": "hc-mobile-enable-notifications-deliberately",
  "locale": "es",
  "revision": 1,
  "title": "Activa las notificaciones móviles con los ajustes adecuados",
  "summary": "Activa push para la cuenta y el dispositivo físico previstos. Alinea los ajustes de dosya y del sistema y prueba el envío sin cambiar otros canales.",
  "category": "account",
  "articleSlug": "mobile-enable-notifications-deliberately",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en código local el 14/10/2026 con apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx y pruebas push. No se activaron avisos del sistema ni envíos push de producción.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "activar notificaciones móviles deliberadamente",
    "configuración móvil y detalles de permisos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "31753e553f3c0853ec8c3ea2d22829b356ec3c8f7604abb5a00b4de051eb6ef1"
}
---
Las notificaciones móviles exigen dos elecciones independientes: el canal **Notificaciones push** de la cuenta de dosya y el permiso de notificaciones de iOS o Android para esta instalación.

<figure class="help-screenshot"><a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp" alt="Configuración móvil: canal de la cuenta, permiso del sistema operativo y prueba controlada de envío." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Push solo funciona si coinciden la preferencia de la cuenta, el registro del dispositivo y la política de avisos del sistema. <a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Ajustes**, verifica el correo de la cuenta y abre **Notificaciones** en **Preferencias**.
2. Espera a que cargue **Ajustes de notificaciones**. En **Envío**, observa el aviso actual: **Si desactivas la entrega en la bandeja de entrada, no recibirás ninguna notificación, ni siquiera por correo o mediante notificaciones push.** El servidor evalúa correo y push por separado. Ese interruptor oculta las filas de la bandeja y desactiva solo el envío en la app.
3. Activa **Notificaciones push**. dosya guarda primero el canal de la cuenta, pide permiso al sistema y registra el token Expo de este dispositivo físico en la cuenta actual.
4. Permite notificaciones en el aviso del sistema. Configura banners, sonido, pantalla bloqueada o concentración en sus ajustes: dosya no puede anularlos.
5. Deja los grupos que quieras en **Temas de notificación**. Si puedes, genera un evento inocuo desde otro miembro de prueba y observa la campana y el aviso del dispositivo.

No exige plan ni rol de espacio de trabajo. Es un ajuste de toda la cuenta. Los archivos o equipos enlazados siguen comprobando la pertenencia. Los simuladores devuelven **Push requiere un dispositivo físico.** Una compilación sin identidad EAS devuelve **Push no está configurado en esta compilación (sin ID de proyecto de EAS).**

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilidad de dosya móvil para permiso y registro push por dispositivo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Push remoto exige una instalación compatible en un dispositivo físico. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Con dosya en primer plano, push pide al sistema mostrar un banner y una entrada en la lista con sonido, sin cambiar la insignia de la app. Android usa **Notificaciones** con importancia alta. La concentración, ajustes de sonido, controles de batería o permiso denegado pueden impedir que se muestre.

## Resultado esperado

Push sigue activado al recargar los ajustes. El dispositivo físico está registrado en la cuenta actual y un evento permitido puede aparecer en la bandeja y como aviso del sistema.

## Solución de problemas

**Aparece «Activa las notificaciones de dosya.dev en Ajustes.»** La preferencia puede haberse guardado aunque se deniegue el permiso. Abre los ajustes del dispositivo, permite notificaciones de dosya, vuelve y desactiva y reactiva **Notificaciones push** para registrarlo otra vez.

**No aparece el aviso de permiso.** Es por instalación. Si el sistema ya no deja pedirlo, cámbialo en los ajustes del dispositivo. El registro automático al acceder solo pregunta una vez y no interrumpe repetidamente.

**Otra cuenta recibe push de este móvil.** Al acceder se reasigna el token existente a la cuenta actual. El cierre explícito intenta darlo de baja antes de borrar tokens. Cierra sesión, reconecta y verifica la tarjeta si el enrutamiento parece desactualizado.

## Guías relacionadas

- [Elige la distribución de app compatible](/account/mobile-install)
- [Controla el permiso de notificaciones del móvil](/account/mobile-permissions)
