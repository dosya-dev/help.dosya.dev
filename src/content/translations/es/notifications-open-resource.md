---
{
  "articleId": "hc-notifications-open-resource",
  "locale": "es",
  "revision": 1,
  "title": "Abre el recurso enlazado desde una notificación",
  "summary": "Abre los destinos compatibles de las notificaciones móviles. Conoce cómo se marcan como leídas, qué acciones se ocultan y qué hacer si el recurso ya no está disponible.",
  "category": "account",
  "articleSlug": "notifications-open-resource",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 2026-10-14 con apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/remote.ts, apps/api/src/lib/notifications/logic.ts y pruebas de acciones de notificaciones. No se abrió ningún enlace ni recurso de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "abrir recurso desde notificaciones",
    "bandeja de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c6c1bd3e4117cfa76153ab71bebe81a7575bb3b07495d8a99d3d6818be99825"
}
---
Un enlace de notificación señala un recurso. No concede acceso. El móvil valida la correspondencia de rutas y el destino vuelve a comprobar los permisos actuales de cuenta y espacio de trabajo.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp" alt="Enlaces de notificaciones móviles: estado leído, correspondencia segura de rutas, autorización y alternativa para destinos no compatibles." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abrir un aviso nunca concede un acceso que la API del recurso rechazaría. <a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Notificaciones** y lee quién ha realizado la acción, el mensaje y la fecha y hora de la fila correspondiente.
2. Pulsa la fila. dosya la marca como leída de inmediato en el móvil y envía la actualización en segundo plano.
3. Si la ruta es compatible, comprueba el destino: un archivo, la raíz de **Archivos**, **Enlaces compartidos**, **Equipo**, **Mis espacios de trabajo**, **Perfil**, **Notificaciones** o la raíz de Vault.
4. Si hay una acción explícita, lee su etiqueta antes de usarla. Puede haber hasta dos acciones del catálogo. El móvil omite los destinos de navegación no compatibles.
5. Vuelve a la bandeja y comprueba que haya desaparecido el punto de no leído. Usa el icono de cerrar solo si también quieres descartar el aviso.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Área de cuenta de dosya para entrar en la bandeja de notificaciones y abrir una ruta de recurso compatible." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La bandeja conserva un mensaje legible cuando el móvil no admite su destino. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los destinos internos deben empezar por un solo `/`. Se rechazan los enlaces relativos al protocolo `//`. El catálogo del servidor puede admitir HTTPS para mensajes web o del sistema. El móvil no tiene rutas externas y, al pulsar una notificación push así, abre la bandeja. Si una fila no tiene una ruta equivalente, se marca como leída y permaneces en la bandeja.

Las acciones de leer y descartar se aplican de inmediato. Si la solicitud falla, el móvil revierte el estado local y vuelve a cargar el del servidor. Ninguna cambia el archivo, enlace para compartir, solicitud, factura ni pertenencia subyacentes.

## Resultado esperado

Un enlace válido y compatible abre el recurso con los permisos actuales y marca la notificación como leída. Los destinos no compatibles o caducados se bloquean sin abrir esquemas no fiables.

## Resolución de problemas

**No ocurre nada al pulsar la fila.** Es probable que el enlace no tenga equivalente móvil. Usa la web o el ordenador para ese aviso o abre a mano el área relacionada.

**La pantalla del archivo deniega el acceso.** El evento puede seguir tras eliminar el archivo o cambiar sus permisos. Comprueba tu pertenencia al espacio de trabajo y el estado actual del recurso.

**Vuelve el punto de no leído.** No se pudo marcar como leída en segundo plano. Recupera la conexión y pulsa de nuevo la fila. Prevalece el estado del servidor.

## Guías relacionadas

- [Controla los temas de notificaciones de recursos](/account/notification-preferences)
- [Recupera el destino de una notificación](/troubleshooting/notifications)
