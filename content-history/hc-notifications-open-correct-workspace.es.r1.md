---
{
  "articleId": "hc-notifications-open-correct-workspace",
  "locale": "es",
  "revision": 1,
  "title": "Abre una notificación en el espacio de trabajo correcto",
  "summary": "Abre notificaciones cuando tengas varios espacios de trabajo. Comprueba el contexto activo y descubre qué hacer si cambió tu pertenencia o la visibilidad del recurso.",
  "category": "account",
  "articleSlug": "notifications-open-correct-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 2026-10-14 con apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/workspaceStore.ts, apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/api/src/lib/notifications/query.ts y pruebas de cambio de espacio de trabajo. No se abrió ningún recurso de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "abrir notificaciones en el espacio de trabajo correcto",
    "diagnóstico de entrega de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "16aec278f836ce00da611c570bb7df492def43999a4629fad2bf58f85f2a8891"
}
---
El historial de notificaciones pertenece a la cuenta. Los archivos, equipos, enlaces y permisos pertenecen a cada espacio de trabajo. Comprueba el contexto antes de actuar si se repiten nombres entre espacios.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp" alt="Recurso de notificación: comprueba identidad de cuenta, espacio de trabajo activo, pertenencia actual y ruta móvil compatible." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Los avisos de toda la cuenta también necesitan el contexto de espacio de trabajo correcto para abrir un recurso. <a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Comprueba el correo de la cuenta conectada en **Ajustes** o **Perfil** antes de abrir el aviso.
2. Busca el nombre del espacio o recurso en el título y mensaje. La bandeja no se filtra por el espacio de trabajo de la cabecera.
3. Pulsa el nombre del espacio y elige el previsto en **Tus espacios de trabajo**. El móvil muestra **Cambiando de espacio de trabajo…** durante dos segundos mientras actualiza las consultas.
4. Vuelve a la notificación y abre su acción compatible o el destino de la fila.
5. Compara el nombre del archivo, equipo o enlace con el espacio elegido antes de editar, descargar o descartar un aviso específico del recurso.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil de dosya para relacionar un aviso de toda la cuenta con la pertenencia al espacio de trabajo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La identidad y el espacio de trabajo deben corresponder al recurso enlazado antes de actuar sobre él. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El móvil convierte `/files/:id` en la pantalla de archivo y admite **Archivos**, **Enlaces compartidos**, **Equipo**, **Mis espacios de trabajo**, **Perfil**, **Notificaciones** y la raíz de Vault. La ruta no concede acceso. Las API de destino comprueban la pertenencia actual, los límites de acceso a carpetas, bloqueos, reglas de ocultación y permisos del rol.

Elegir el mismo espacio de trabajo no cambia nada ni muestra la pantalla de cambio. Si no hay uno activo guardado, la aplicación muestra y guarda el primero de la lista de pertenencias recibida. Puede no ser el del aviso, así que comprueba el nombre.

## Resultado esperado

El recurso se abre en la cuenta y espacio de trabajo previstos, o se deniega el acceso sin exponer contenido de un espacio al que no tienes acceso.

## Resolución de problemas

**La notificación abre una lista de archivos distinta.** Revisa la cabecera del espacio de trabajo. Un aviso de toda la cuenta puede referirse a otro espacio al que perteneces, distinto del activo.

**Falta el espacio de trabajo.** Puede que tu pertenencia haya finalizado o la cuenta sea incorrecta. Revisa **Mis espacios de trabajo** antes de pedir otra invitación.

**La ruta se abre, pero el elemento no está disponible.** Puede que se haya movido, enviado a la papelera, ocultado, bloqueado o purgado tras crear el aviso. Pide al propietario actual del espacio de trabajo que compruebe su estado.

## Guías relacionadas

- [Revisa los ajustes de avisos entre espacios de trabajo](/account/notification-preferences)
- [Resuelve un aviso de otro espacio de trabajo](/troubleshooting/notifications)
