---
{
  "articleId": "hc-mobile-notification-action",
  "locale": "es",
  "revision": 1,
  "title": "Abre un elemento desde una notificación móvil",
  "summary": "Usa una acción compatible de una notificación móvil, conoce qué destinos web tienen rutas móviles y qué hacer cuando una acción no está disponible.",
  "category": "account",
  "articleSlug": "mobile-notification-action",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local el 14/10/2026 en apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/remote.ts y pruebas de rutas de acción. No se ejecutaron acciones de notificación en producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "acción de notificación móvil",
    "actividad y notificaciones del móvil",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "150f0fb7094998f5dc14414f5e5ec7ce94b768cfa21413fbb624cac15720955c"
}
---
Una notificación móvil puede tener hasta dos acciones definidas en el catálogo. dosya solo muestra una acción si su función y destino tienen una implementación móvil segura.

<figure class="help-screenshot"><a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp" alt="Acciones de notificación móvil: navegación compatible, estado de lectura, descarte y bandeja como alternativa." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Solo se muestran acciones con una ruta móvil implementada. <a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la campana de la cabecera del espacio de trabajo y busca la notificación. La bandeja pertenece a la cuenta con sesión iniciada, aunque la cabecera muestre también el espacio activo.
2. Lee el título, el texto, el autor y el tiempo relativo antes de actuar. Las acciones permiten navegar o descartar. No modifican archivos, amplían enlaces ni revocan sesiones directamente.
3. Elige la etiqueta visible de la acción. Navegar marca la notificación como leída y abre su destino móvil equivalente. Descartar quita la fila de la bandeja de esta cuenta.
4. Confirma el destino y tu pertenencia al espacio de trabajo antes de cambiar el recurso enlazado.

El móvil admite destinos exactos para un elemento `/files/:id`, Archivos, Enlaces compartidos, Equipos, Mis espacios de trabajo, Perfil, Notificaciones y la raíz de Vault. No abre páginas arbitrarias solo web, destinos HTTPS, espacios anidados de Vault ni rutas sin equivalencia. Las acciones no compatibles se ocultan para evitar pantallas vacías.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia de la app móvil de dosya para las acciones de bandeja que admite el cliente nativo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Las acciones web no compatibles no aparecen en la fila móvil. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Tocar la propia fila también la marca como leída. Si el enlace no tiene ruta móvil equivalente, permanece en la bandeja. Tocar una notificación push del sistema con destino ausente o no compatible abre **Notificaciones** para que puedas leer el mensaje.

## Resultado esperado

Una acción compatible abre una vez la pantalla móvil correspondiente y desaparece el punto de no leído. Descartar solo quita de la vista el registro de notificación. No deshace el evento ni elimina su archivo, enlace, solicitud o pertenencia.

## Resolución de problemas

**Falta un botón de acción.** La ruta del servidor puede no tener equivalente móvil. Abre la web para destinos de facturación, mantenimiento o ajustes detallados solo web.

**No se abre el recurso.** La notificación puede durar más que el acceso. Puede que el archivo esté en la papelera, se haya revocado el enlace o haya cambiado tu pertenencia al espacio de trabajo. Revisa la cuenta y los permisos en lugar de tocar la fila repetidamente.

**Push solo abrió la bandeja.** Es la alternativa prevista para valores `link_path` no compatibles. Lee el aviso y usa la web o la app de escritorio correspondiente si no hay ruta móvil.

## Guías relacionadas

- [Comprueba el acceso de las acciones de notificación móvil](/account/mobile-permissions)
- [Resuelve problemas de una acción o aviso](/troubleshooting/notifications)
