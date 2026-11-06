---
{
  "articleId": "hc-notification-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Diagnostica por qué faltan notificaciones de dosya",
  "summary": "Revisa qué eventos te corresponden, ajustes de grupos y canales, permisos del navegador, entrega de correo y bandeja de entrada para localizar un aviso ausente de dosya.",
  "category": "troubleshooting",
  "articleSlug": "notifications",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/web/src/pages/profile/notifications.tsx; apps/web/src/lib/web-push.ts; apps/web/src/pages/notifications.tsx; apps/api/src/pages/api/me/notifications.ts; apps/api/src/pages/api/notifications/index.ts; apps/api/src/lib/notifications/groups.ts; apps/api/src/lib/notifications/group-info.ts; apps/api/src/lib/notifications/logic.ts; apps/api/src/lib/notifications/query.ts. No se probaron envíos reales de correo ni notificaciones push. Solo pruebas del repositorio local; ninguna solicitud a producción.",
  "related": [
    "hc-notification-preferences",
    "hc-email-notifications",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "falta una notificación de dosya",
    "notificaciones push del navegador no funcionan",
    "no llega un aviso por correo",
    "bandeja de notificaciones vacía"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d18c3dac643b26cb2618d6b441c5843c23fdb16a92556810f09e5381872225"
}
---
Un aviso puede perderse en cuatro puntos: dosya no crea ese evento para tu cuenta, el grupo está silenciado, el canal está desactivado o el navegador/proveedor de correo bloquea el mensaje final. Revisa un evento esperado y un canal cada vez para que otro cambio no oculte la causa original.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notifications-workflow-map-2026-10-14.webp" alt="Diagnóstico de un aviso ausente: confirma el evento, revisa grupo y canal, consulta la bandeja y prueba la entrega por navegador o correo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sigue el aviso ausente desde la regla del evento hasta su canal de envío. Si no está en la bandeja, la causa es distinta de cuando está allí pero no llega por correo o push. <a class="workflow-map-full" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Anota el evento, el espacio de trabajo afectado, la hora aproximada y el canal previsto. Comprueba que estés en la cuenta destinataria. Las notificaciones del espacio de trabajo siguen las reglas de destinatarios del evento; observar una acción no convierte a todos los miembros en destinatarios.

Abre **Notificaciones** en la aplicación y busca la hora del evento. La primera página contiene hasta 30 elementos; **Cargar más** añade páginas antiguas, con un máximo de servidor de 50 por solicitud. Si está en la bandeja, dosya lo creó y el problema restante es de correo o push. Si no, revisa el grupo y los ajustes en la aplicación antes de cambiar permisos del navegador.

## Comprueba los ajustes guardados en dosya

1. Abre **Perfil → Notificaciones**.
2. En **Canales de envío**, confirma el interruptor general necesario: **En la app**, **Correo** o **Notificaciones del navegador**.
3. Busca el grupo del evento, como **Security and sign-in**, **File activity**, **Sync and backup** o **Integrations and API**. Activa solo el grupo que estés probando.
4. Si tiene un interruptor secundario, revísalo aparte. **Uploads to your workspace** y **Daily activity summary** están desactivados por defecto incluso con **File activity** activo.
5. Sal, vuelve a **Perfil → Notificaciones** y comprueba que se conserve el valor.

La página guarda cada cambio al instante. Si se rechaza, restaura el valor anterior y muestra **No se pudo guardar.** con **No se pudo guardar tu preferencia de notificación.** o **No se pudo guardar tu preferencia de canal.** Recupera la conexión, cambia solo ese interruptor otra vez y reabre la página. Repetir clics no hace que se guarde una preferencia pendiente.

Algunos grupos muestran **Siempre activo** o **Some messages in this group are always sent and cannot be switched off.** Los mensajes obligatorios se envían aunque desactives el grupo. El correo obligatorio también se envía aunque desactives **Correo**; los mensajes obligatorios en la aplicación y push respetan su canal. No pruebes la entrega con un mensaje de seguridad.

## Si faltan notificaciones del navegador

Las notificaciones push exigen todas estas condiciones: el evento admite push, su preferencia efectiva está activa, **Notificaciones del navegador** está activado, el navegador permite notificaciones y tiene una suscripción push registrada.

Selecciona **Activar notificaciones del navegador**. El resultado esperado es **Notificaciones del navegador activadas**. Elige el siguiente paso según el resultado:

- **Permiso denegado — Permite las notificaciones en los ajustes de tu navegador** indica que se bloqueó el permiso del sitio. Permite las notificaciones del origen de la aplicación dosya en los ajustes del navegador, recarga dosya y vuelve a pulsar.
- **No compatible — Este navegador no puede recibir notificaciones web** indica que ese contexto carece de la compatibilidad con scripts de servicio o PushManager que necesita dosya. Prueba un perfil compatible y no privado.
- El registro vale para ese perfil del navegador. Otro navegador o dispositivo necesita sus propios permisos y suscripción.

Un modo de concentración o una política del sistema pueden ocultar el aviso push después de que el navegador lo acepte. Revisa primero el permiso del navegador y luego la lista de notificaciones y los ajustes de concentración del sistema.

## Si falta el correo

Confirma el correo de tu cuenta en **Perfil → Identidad** y que estés consultando esa dirección. Busca por la hora del evento y el remitente dosya en todo el correo, spam, cuarentena y filtros de la organización. Los reenvíos y pasarelas corporativas pueden retrasar o rechazar el mensaje después de que dosya lo entregue.

Si el evento está en la bandeja de la aplicación pero no llega el correo, no repitas sin parar la acción original. Conserva la hora y el título. Para el correo opcional, revisa el grupo y el canal **Correo**. Si el correo es obligatorio, la causa no son las preferencias: revisa la dirección de destino y los filtros de correo.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Página Profile Identity de dosya para confirmar qué correo de cuenta debe recibir las notificaciones." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confirma la identidad con sesión iniciada antes de buscar en otro buzón o cambiar los ajustes de notificación de la cuenta. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Usa un evento seguro del mismo tipo cuando surja de forma natural. Anota su hora y comprueba que solo aparezca en los canales habilitados para él en ese momento. Reabre las preferencias tras la prueba para no confundir un cambio visual temporal con un ajuste confirmado por el servidor.

Si el aviso sigue sin aparecer, abre una solicitud privada de soporte e indica: evento, espacio de trabajo, correo de tu cuenta, hora local y zona horaria, canal esperado, versión del navegador o aplicación y si aparece en la bandeja. Excluye contraseñas, códigos de verificación en dos pasos, claves de API, enlaces privados y contenido confidencial de archivos.

## Guías relacionadas

- [Configura las preferencias de notificación](/account/notification-preferences)
- [Gestiona las notificaciones por correo](/account/email-notifications)
- [Gestiona los permisos del móvil](/account/mobile-permissions)
