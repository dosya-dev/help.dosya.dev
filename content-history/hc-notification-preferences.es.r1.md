---
{
  "articleId": "hc-notification-preferences",
  "locale": "es",
  "revision": 1,
  "title": "Configura las preferencias de notificaciones",
  "summary": "Controla los grupos y canales de toda la cuenta, conoce los avisos obligatorios y confirma que cada interruptor guarda la elección para toda tu cuenta.",
  "category": "account",
  "articleSlug": "notification-preferences",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de código el 14/10/2026 en apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts y apps/api/src/lib/notifications/query.ts. Se usaron pruebas del repositorio local. No se cambió ninguna preferencia de producción ni se envió ninguna notificación.",
  "related": [
    "hc-email-notifications",
    "hc-contact-support"
  ],
  "keywords": [
    "ajustes de notificaciones",
    "avisos",
    "notificaciones de cuenta",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "28b37716399e7179e9785f49dcef277857abc5876f0337a4f329685d3e0738ba"
}
---
Los ajustes pertenecen a tu cuenta de dosya y cubren eventos de todos sus espacios de trabajo. No exigen un plan de pago ni un rol del espacio de trabajo. Tres interruptores de canal fijan las vías generales de entrega. Catorce grupos deciden qué eventos compatibles pueden usarlas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" alt="Preferencias de cuenta: canales de entrega, interruptores de grupos de eventos y evento de prueba guardado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la fila del canal para elegir una vía y los grupos de eventos de abajo para concretar los avisos de la cuenta. <a class="workflow-map-full" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de cambiar nada

Abre `/profile/notifications` con la sesión iniciada en la cuenta cuyos ajustes quieres cambiar. Espera a que cargue la lista de grupos antes de usar un interruptor. No hay botón **Guardar**: cada interruptor guarda su preferencia de cuenta al instante.

Los controles de **Canales de envío** tienen estos efectos:

- **En la app** decide si las entradas personales y avisos generales que correspondan aparecen en la campana y la bandeja.
- **Correo** es el interruptor general de correo de la cuenta. Los mensajes obligatorios pueden enviarse igualmente porque el servicio siempre exige esos avisos.
- **Notificaciones del navegador** controla la entrega a navegadores registrados. Desactivarlo no borra la suscripción push existente del navegador.

El catálogo del evento y su grupo también deben permitirlo. **Siempre activo** indica que no se puede desactivar todo el grupo. «Some messages in this group are always sent and cannot be switched off.» indica que los eventos normales obedecen al interruptor y los obligatorios se envían independientemente de la elección del grupo. Las reglas del canal aún se aplican a mensajes obligatorios en la app y push. El correo obligatorio es la excepción documentada.

## Pasos

1. Abre **Perfil → Notificaciones** y comprueba la identidad de la cuenta en el perfil.
2. En **Canales de envío**, deja activa cada vía solo si quieres recibir allí los eventos que correspondan.
3. Revisa los grupos. Desactiva uno si no quieres sus eventos opcionales.
4. Si **File activity** está activo, configura aparte sus opciones **Uploads to your workspace** y **Daily activity summary**. Vienen desactivadas hasta que las elijas.
5. Tras cada clic, espera a que termine la petición. Si se guarda bien, el interruptor queda donde lo pusiste.
6. Recarga y confirma que el servidor devuelve los estados elegidos.
7. Crea un evento inocuo de un grupo activo, como un comentario de prueba en un archivo sin datos sensibles, y revisa solo los canales que admita ese evento.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil de dosya para verificar a qué cuenta pertenecen las preferencias de notificaciones." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confirma la cuenta en la que has iniciado sesión antes de editar preferencias que se mantienen al cambiar de espacio de trabajo. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si un interruptor vuelve atrás

La interfaz cambia antes de confirmar el guardado. Si el servidor rechaza un grupo, el interruptor vuelve al valor anterior y muestra **No se pudo guardar.** con el error del servidor o «No se pudo guardar tu preferencia de notificación.». Si falla un canal, usa el mismo título con «No se pudo guardar tu preferencia de canal.». Recupera la conexión, reintenta ese interruptor y recarga para confirmar el valor del servidor.

Cambiar estos ajustes no borra el historial de la bandeja ni revoca permisos del navegador. Puedes deshacer cada elección desde la misma página.

## Resultado esperado

Recargar **Perfil → Notificaciones** muestra los canales y grupos guardados. Un evento controlado que cumpla las condiciones solo llega por las vías admitidas y activas. La página sigue indicando qué mensajes obligatorios no se pueden silenciar por grupo.

## Guías relacionadas

- [Gestiona notificaciones por correo](/account/email-notifications)
- [Activa las notificaciones push del navegador](/account/notifications-enable-browser-push)
- [Contacta con soporte](/troubleshooting/contact-support)
