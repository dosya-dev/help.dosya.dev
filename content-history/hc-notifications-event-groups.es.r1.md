---
{
  "articleId": "hc-notifications-event-groups",
  "locale": "es",
  "revision": 1,
  "title": "Elige qué grupos de eventos te envían notificaciones",
  "summary": "Configura los 14 grupos, las dos opciones de gran volumen, los valores por canal y los eventos obligatorios desde los ajustes de tu cuenta.",
  "category": "account",
  "articleSlug": "notifications-event-groups",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 14/10/2026 con apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/pages/api/me/notifications.ts y apps/web/src/pages/profile/notifications.tsx. No se generaron eventos en producción ni se escribieron preferencias de usuarios.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "grupos de eventos de notificaciones",
    "ajustes de envío de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc3a09c2e896ee3d7d07f4e5d8d6f6f3924405ecb38608880bce6ff860eefbef"
}
---
dosya agrupa unos 100 tipos de notificaciones en 14 interruptores para que los eventos relacionados compartan preferencia. La página muestra las etiquetas y valores efectivos del servidor. Cada clic guarda solo la clave modificada.

<figure class="help-screenshot"><a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp" alt="Selección de grupos de eventos: categoría principal, aviso obligatorio y opciones de actividad de archivos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Los grupos controlan eventos relacionados. Las dos opciones de gran volumen de File activity necesitan consentimiento propio. <a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Los 14 grupos

- **Security and sign-in**: accesos, intentos fallidos y cambios de contraseña, correo y verificación en dos pasos.
- **Account**: eliminación de cuentas o espacios de trabajo, transferencias de propiedad y ajustes de espacios.
- **Team and permissions**: invitaciones, pertenencia, roles y permisos.
- **Billing and storage**: pagos, planes, renovaciones y límites de almacenamiento.
- **File activity**: subidas, eliminación, versiones y bloqueos de tus archivos.
- **Share links**: visitas, descargas y caducidad de enlaces.
- **File requests**: subidas recibidas y plazos próximos.
- **Comments**: comentarios y respuestas en tus archivos.
- **Sync and backup**: fallos, dispositivos parados, conflictos y copia de seguridad móvil.
- **Imports and transfers**: importaciones en la nube, descargas remotas y problemas de conexión.
- **Integrations and API**: claves de API, credenciales S3 y estado de webhooks.
- **Support and legal**: respuestas de soporte, derechos de autor y moderación.
- **Product updates**: funciones, mejoras y consejos.
- **System**: mantenimiento programado e incidencias del servicio.

Todos los grupos permiten por defecto el envío en la app. El correo se activa inicialmente para seguridad, cuenta, equipo, facturación, solicitudes, sincronización, soporte y sistema. Push, para seguridad, facturación, sincronización, soporte y sistema. El catálogo del evento puede admitir menos canales. Los tres interruptores de **Canales de envío** pueden desactivar un método globalmente.

## Opciones de gran volumen

Dos tipos de **File activity** están desactivados hasta que los elijas:

- **Uploads to your workspace** envía como máximo un resumen por carpeta y hora cuando otras personas añaden archivos.
- **Daily activity summary** envía cada mañana el recuento de cambios de nombre y movimientos del día anterior.

Sus interruptores secundarios se desactivan con **File activity**. Reactivar el grupo no activa ninguna opción secundaria por sí solo.

## Pasos

1. Abre **Perfil → Notificaciones** y espera a que aparezcan los grupos del servidor.
2. Lee la descripción y el aviso en cursiva de envío obligatorio de la categoría.
3. Cambia el grupo. La interfaz responde de inmediato mientras una petición guarda esa única clave.
4. Activa **File activity** antes de elegir una de sus opciones.
5. Recarga la ruta y confirma los valores efectivos de la API de la cuenta.
6. Genera un evento inocuo de esa categoría y comprueba que solo lo recibe un canal permitido y activado.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Contexto de Perfil para comprobar la cuenta propietaria de los ajustes de eventos antes de cambiar sus categorías." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Son preferencias personales, independientes del plan del espacio de trabajo y del rol de miembro. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Envíos obligatorios y fallos al guardar

**Siempre activo** sustituye al interruptor si todos los tipos del grupo son obligatorios. Si solo lo son algunos, los opcionales siguen tu elección y se avisa de los que no puedes desactivar. El correo obligatorio se envía aunque desactives su grupo o canal. Push y los envíos en la app obligatorios sí respetan el interruptor de su canal.

Si se rechaza el cambio, dosya restaura el interruptor y muestra **No se pudo guardar.** Recupera la conexión y reintenta solo esa fila. Cambiar categorías no borra notificaciones existentes. Puedes revertir cualquier preferencia guardada.

## Resultado esperado

El grupo y sus opciones conservan sus valores al recargar. La actividad opcional nueva sigue los filtros de grupo, tipo, catálogo y canal. Los envíos obligatorios siguen indicados correctamente junto a la categoría.

## Guías relacionadas

- [Configura tus preferencias de notificaciones](/account/notification-preferences)
- [Gestiona las notificaciones por correo](/account/email-notifications)
- [Revisa las notificaciones de seguridad](/account/security-notifications)
